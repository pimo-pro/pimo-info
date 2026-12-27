#!/usr/bin/env bash
# Upload incremental SSH/rsync para pimo.info, sem eliminação remota.
# Compara conteúdos por checksum (não por mtime do build).
# Uma ligação reutilizada, concorrência 1, sem --delete.
#
# Uso: scripts/deploy/rsyncUploadNoDelete.sh <local_dir> [remote_dir]
# Env obrigatório: SSH_HOST SSH_USER
# Env opcional: SSH_PORT (65002), SSH_IDENTITY, SSH_KNOWN_HOSTS,
#               SSH_REMOTE_DIR, RSYNC_DRY_RUN=1
#
# Destino remoto permitido exclusivamente:
#   /home/u100505900/domains/pimo.info/public_html
set -euo pipefail

ALLOWED_REMOTE_DIR="/home/u100505900/domains/pimo.info/public_html"
LOCK_PATH="/tmp/pimo-info-deploy.lock"

LOCAL_DIR="${1:-}"
if [[ -z "${LOCAL_DIR}" || ! -d "${LOCAL_DIR}" ]]; then
  echo "::error::local_dir inválido: ${LOCAL_DIR:-<vazio>}"
  exit 1
fi

: "${SSH_HOST:?SSH_HOST em falta}"
: "${SSH_USER:?SSH_USER em falta}"

SSH_PORT="${SSH_PORT:-65002}"
REMOTE_CANDIDATE="${2:-${SSH_REMOTE_DIR:-${ALLOWED_REMOTE_DIR}}}"
REMOTE_DIR="${REMOTE_CANDIDATE%/}"

if [[ "${REMOTE_DIR}" != "${ALLOWED_REMOTE_DIR}" ]]; then
  echo "::error::destino remoto recusado (só ${ALLOWED_REMOTE_DIR}): ${REMOTE_CANDIDATE}"
  exit 1
fi

LOCAL_ABS="$(cd "${LOCAL_DIR}" && pwd)"

CTRL_DIR="${TMPDIR:-/tmp}/pimo-info-ssh-mux"
mkdir -p "${CTRL_DIR}"
chmod 700 "${CTRL_DIR}"
CTRL_PATH="${CTRL_DIR}/%r@%h:%p"

SSH_BASE=(ssh -p "${SSH_PORT}"
  -o IdentitiesOnly=yes
  -o BatchMode=yes
  -o StrictHostKeyChecking=yes
  -o ConnectionAttempts=1
  -o ConnectTimeout=20
  -o ServerAliveInterval=15
  -o ServerAliveCountMax=2
  -o ControlMaster=auto
  -o ControlPersist=120
  -o "ControlPath=${CTRL_PATH}"
)
if [[ -n "${SSH_IDENTITY:-}" ]]; then
  SSH_BASE+=(-i "${SSH_IDENTITY}")
fi
if [[ -n "${SSH_KNOWN_HOSTS:-}" ]]; then
  SSH_BASE+=(-o "UserKnownHostsFile=${SSH_KNOWN_HOSTS}")
fi

ssh_cmd() {
  "${SSH_BASE[@]}" "${SSH_USER}@${SSH_HOST}" "$@"
}

cleanup_mux() {
  "${SSH_BASE[@]}" -O exit "${SSH_USER}@${SSH_HOST}" >/dev/null 2>&1 || true
}

echo "rsync incremental no-delete: ${LOCAL_ABS} -> ${SSH_USER}@${SSH_HOST}:${REMOTE_DIR}/"
echo "Transporte: SSH porta ${SSH_PORT}; checksum; concorrência 1; sem --delete."

# Confirma docroot de pimo.info e que config/uploads de orçamentos não estão dentro de public_html.
ssh_cmd "bash -s" <<EOF
set -euo pipefail
if [[ ! -d "${ALLOWED_REMOTE_DIR}" ]]; then
  echo "destino remoto inexistente: ${ALLOWED_REMOTE_DIR}" >&2
  exit 1
fi
if [[ -e "${ALLOWED_REMOTE_DIR}/orcamentos-config.php" ]]; then
  echo "orcamentos-config.php não pode existir dentro de public_html" >&2
  exit 1
fi
if [[ -e "${ALLOWED_REMOTE_DIR}/orcamentos-uploads" ]]; then
  echo "orcamentos-uploads não pode existir dentro de public_html" >&2
  exit 1
fi
echo "Destino confirmado: ${ALLOWED_REMOTE_DIR} (sem orcamentos-config.php / orcamentos-uploads no docroot)."
EOF

LOCK_TOKEN="$$-$(date +%s)"
DRY_RUN="${RSYNC_DRY_RUN:-0}"

if [[ "${DRY_RUN}" != "1" ]]; then
  ssh_cmd "bash -s" <<EOF
set -euo pipefail
LOCK="${LOCK_PATH}"
NOW=\$(date +%s)
if [[ -f "\$LOCK" ]]; then
  OLD_TS=\$(awk '{print \$2}' "\$LOCK" 2>/dev/null || echo 0)
  AGE=\$((NOW - OLD_TS))
  if [[ "\$AGE" -lt 1800 ]]; then
    echo "publicação já em curso (lock activo)" >&2
    exit 75
  fi
fi
echo "${LOCK_TOKEN} \$NOW" > "\$LOCK"
EOF
fi

release_lock() {
  if [[ "${DRY_RUN}" == "1" ]]; then
    return 0
  fi
  ssh_cmd "bash -s" <<EOF || true
set -euo pipefail
LOCK="${LOCK_PATH}"
if [[ -f "\$LOCK" ]] && grep -q "^${LOCK_TOKEN} " "\$LOCK"; then
  rm -f "\$LOCK"
fi
EOF
}
trap 'release_lock; cleanup_mux' EXIT

RSH_FILE="$(mktemp)"
{
  echo '#!/usr/bin/env bash'
  echo -n 'exec'
  for arg in "${SSH_BASE[@]}"; do
    printf ' %q' "$arg"
  done
  echo ' "$@"'
} > "${RSH_FILE}"
chmod 700 "${RSH_FILE}"
STATS_FILE="$(mktemp)"
START_TS="$(date +%s)"

RSYNC_FLAGS=(-rlpt --checksum --partial --stats --human-readable --no-owner --no-group --no-perms)
if [[ "${DRY_RUN}" == "1" ]]; then
  RSYNC_FLAGS+=(--dry-run)
  echo "RSYNC_DRY_RUN=1: nenhuma escrita remota."
fi

set +e
rsync "${RSYNC_FLAGS[@]}" \
  -e "${RSH_FILE}" \
  --exclude '.ftp-deploy-sync-state*' \
  --exclude 'default.php' \
  --exclude 'default.php.old.php' \
  --exclude '.well-known/' \
  "${LOCAL_ABS}/" "${SSH_USER}@${SSH_HOST}:${REMOTE_DIR}/" | tee "${STATS_FILE}"
RSYNC_RC=${PIPESTATUS[0]}
set -e

END_TS="$(date +%s)"
DURATION=$((END_TS - START_TS))

if [[ "${RSYNC_RC}" -ne 0 ]]; then
  echo "::error::rsync falhou com código ${RSYNC_RC} após ${DURATION}s (interrupção controlada)."
  rm -f "${STATS_FILE}" "${RSH_FILE}"
  exit "${RSYNC_RC}"
fi

echo "----- rsync stats -----"
cat "${STATS_FILE}"
echo "duration_sec=${DURATION}"
echo "connections=1"
rm -f "${STATS_FILE}" "${RSH_FILE}"
echo "rsync incremental no-delete concluído."
