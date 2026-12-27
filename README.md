# pimo-info

Centro de ajuda e informação público do **PIMO PRO**, preparado para publicação estática em `https://pimo.info`.

## Stack

- Next.js 14
- Nextra 3 (tema docs)
- Export estático para `/out`

## Desenvolvimento local

```bash
npm install
npm run dev
```

## Build de produção

```bash
npm run build    # build normal
npm run export   # build estático (gera /out)
```

## Deploy via GitHub Actions + SSH/rsync (Hostinger)

O workflow `.github/workflows/deploy-hostinger-ssh.yml` faz:

1. `npm ci`
2. `npm run check`
3. `npm run export` (gera `./out/`)
4. upload incremental de `./out/` por SSH + rsync (checksum, sem `--delete`) para `/home/u100505900/domains/pimo.info/public_html/`
5. ping IndexNow (não falha o deploy se o ping falhar; salta em `dry_run`)

Também pode ser disparado manualmente (`workflow_dispatch`) a partir do separador Actions, com input `dry_run` (boolean, default `false`) para simular o rsync sem escrever no remoto.

O script `scripts/deploy/rsyncUploadNoDelete.sh` só aceita o docroot de `pimo.info`, usa lock remoto em `/tmp/pimo-info-deploy.lock` (expira aos 1800 s) e nunca apaga ficheiros no servidor.

### Secrets obrigatórios

Configure estes secrets no repositório GitHub:

- `PRODUCTION_SSH_HOST`: hostname SSH da Hostinger
- `PRODUCTION_SSH_PORT`: porta SSH (opcional; default `65002`)
- `PRODUCTION_SSH_USER`: utilizador SSH
- `PRODUCTION_SSH_KEY`: chave privada SSH (PEM)
- `PRODUCTION_SSH_KNOWN_HOSTS`: entrada `known_hosts` do servidor

> Sem `PRODUCTION_SSH_HOST`, `PRODUCTION_SSH_USER`, `PRODUCTION_SSH_KEY` e `PRODUCTION_SSH_KNOWN_HOSTS` o deploy falha cedo, sem imprimir valores dos secrets.

## Notas de conteúdo

- Idioma atual: **pt-PT**
- Estrutura preparada para expansão futura a novas línguas.
- Feed de novidades carregado em build-time de `https://pimo.pro/updates/news.json` com fallback seguro caso a fonte esteja indisponível.
