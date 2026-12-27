#!/usr/bin/env node
/**
 * Matriz de cobertura: conceitos/rotas do pimo-criativo → páginas pimo.info
 * Fonte: inventário estático verificado no código (READ-ONLY).
 */
const fs = require("fs")
const path = require("path")

const ROOT = path.resolve(__dirname, "..")
const OUT_JSON = path.join(ROOT, "public", "data", "coverage.json")
const OUT_MD = path.join(ROOT, "docs", "COVERAGE.md")

/** @typedef {{ id: string, kind: string, codeRef: string, name: string, purpose: string, page: string, status: 'coberto'|'parcial'|'planeado'|'em-desenvolvimento', notes?: string }} CoverageItem */

/** @type {CoverageItem[]} */
const items = [
  // --- Rotas principais ---
  { id: "route-login", kind: "route", codeRef: "App.tsx:/login", name: "Login", purpose: "Entrar na conta", page: "/pt-pt/funcionalidades/conta-e-acesso/", status: "coberto", notes: "Regresso ao ecrã anterior após entrar ou renovar sessão; sessão expirada encaminha ao login (out 2026)" },
  { id: "route-register", kind: "route", codeRef: "App.tsx:/register", name: "Registo", purpose: "Criação de conta", page: "/pt-pt/funcionalidades/conta-e-acesso/", status: "coberto" },
  { id: "route-forgot", kind: "route", codeRef: "App.tsx (recuperar palavra-passe)", name: "Recuperar palavra-passe", purpose: "Pedido de nova palavra-passe por email", page: "/pt-pt/funcionalidades/conta-e-acesso/", status: "coberto" },
  { id: "route-definicoes", kind: "route", codeRef: "App.tsx:/definicoes", name: "Definições", purpose: "Preferências do utilizador e projeto", page: "/pt-pt/funcionalidades/definicoes/", status: "coberto" },
  { id: "route-dashboard", kind: "route", codeRef: "App.tsx:/dashboard", name: "Dashboard", purpose: "Painel inicial com sessão iniciada", page: "/pt-pt/primeiros-passos/", status: "coberto", notes: "Painel documentado em primeiros passos; captura pública = home" },
  { id: "route-me", kind: "route", codeRef: "App.tsx:/me", name: "Perfil / Me", purpose: "Dados da conta", page: "/pt-pt/funcionalidades/conta-e-acesso/", status: "coberto" },
  { id: "route-meus-projetos", kind: "route", codeRef: "App.tsx:/meus-projetos", name: "Meus Projetos", purpose: "Lista de projetos da conta", page: "/pt-pt/guias-utilizador/gerir-projetos/", status: "coberto", notes: "Nome como título; criar/gravar sem apagar outro (dez 2026)" },
  { id: "route-projects", kind: "route", codeRef: "App.tsx:/projects", name: "Lista de projetos", purpose: "Gestão de projetos", page: "/pt-pt/guias-utilizador/gerir-projetos/", status: "coberto", notes: "Alinhado com Meus Projetos /meus-projetos; identificador estável (dez 2026)" },
  { id: "route-project-detail", kind: "route", codeRef: "App.tsx:/projects/:id", name: "Detalhe de projeto", purpose: "Projeto individual", page: "/pt-pt/guias-utilizador/gerir-projetos/", status: "coberto", notes: "Botão Abrir no editor 3D; renomear só o título (dez 2026)" },
  { id: "route-projects-viewer", kind: "route", codeRef: "App.tsx:/projects/viewer", name: "Showroom / viewer", purpose: "Visualização showroom", page: "/pt-pt/funcionalidades/configurador-3d/", status: "coberto", notes: "Rota + PermissionRoute canOpenProjectsShowroom documentados" },
  { id: "route-relatorio-final", kind: "route", codeRef: "App.tsx:/relatorio-final/:project", name: "Relatório final", purpose: "Vista de fecho com 3D, Abrir projeto 3D, caixas/etiquetas, PDF e produção após ordem de trabalho", page: "/pt-pt/funcionalidades/relatorio-final/", status: "coberto", notes: "Sync 2026-11-11: vista geométrica 3D, PDF alinhado, imagens online, painéis de produção após ordem de trabalho" },


  { id: "route-projetos", kind: "route", codeRef: "App.tsx:/PROJETOS", name: "PIMO PROJETOS", purpose: "Navegação projeto → caixa → peça", page: "/pt-pt/sistemas-pimo/pimo-projetos/", status: "coberto", notes: "Gravação sem apagar outro projeto com o mesmo nome (dez 2026)" },
  { id: "route-projetos-analise", kind: "route", codeRef: "App.tsx:/PROJETOS/:project/analise", name: "Análise de projeto", purpose: "Documentos de análise", page: "/pt-pt/funcionalidades/analise-projetos/", status: "coberto" },
  { id: "route-nesting-v3", kind: "route", codeRef: "App.tsx:/nesting_v3", name: "Nesting v3", purpose: "Motor de nesting Fast/PRO", page: "/pt-pt/sistemas-pimo/pimo-nesting/", status: "coberto", notes: "Lê projecto activo no arranque; já não grava automaticamente o editor nem substitui estado industrial (dez 2026)" },
  { id: "route-legacy-root", kind: "route", codeRef: "App.tsx:/ + /:projectSlug", name: "Configurador legado / projeto", purpose: "Editor 3D principal", page: "/pt-pt/funcionalidades/configurador-3d/", status: "coberto", notes: "Menu radial voltou: anel +, Notas no +, Portas em Abrir, ícone translúcido ancorado (repõe ao mudar de caixa); Início sem recarregar rota; zoom mais suave; altura corpo/pés/total; ajuda nas profundidades; aviso sem WebGL; memória local cheia; 404 real (dez 2026)" },
  { id: "route-arte", kind: "route", codeRef: "App.tsx:/arte", name: "PIMO Arte", purpose: "Texto árabe, pré-visualização e exportação laser", page: "/pt-pt/funcionalidades/pimo-arte/", status: "coberto", notes: "Formas, camadas, letras da grelha; PDF válido no ZIP; DXF separados; estimativa visual 3D; abre sem login (dez 2026)" },
  { id: "route-ajuda", kind: "route", codeRef: "ajudaRoutes:/ajuda", name: "Ajuda in-app", purpose: "Help embutido na app", page: "/pt-pt/guias-utilizador/", status: "coberto", notes: "Confirmação ao sair do editor para a Ajuda; guias espelhados no help center incl. Desenho Técnico (dez 2026)" },
  { id: "route-whats-new", kind: "route", codeRef: "ajudaRoutes:/ajuda/whats-new", name: "Novidades in-app", purpose: "Changelog na app", page: "/pt-pt/novidades/", status: "coberto" },

  // --- Industrial / TRAK ---
  { id: "route-industrial", kind: "route", codeRef: "App.tsx:/industrial", name: "Industrial home", purpose: "Hub industrial", page: "/pt-pt/sistemas-pimo/pimo-industrial/", status: "coberto", notes: "Peças do canvas = demonstração visual; páginas em preparação sem dados de produção reais; Ordens/Supervisor com dados reais (dez 2026)" },
  { id: "route-work-orders", kind: "route", codeRef: "App.tsx:/industrial/work-orders", name: "Ordens de fabrico", purpose: "PIMO TRAK work orders", page: "/pt-pt/sistemas-pimo/pimo-trak/", status: "coberto", notes: "Volta a listar ordens e tarefas reais (dez 2026)" },
  { id: "route-supervisor", kind: "route", codeRef: "App.tsx:/industrial/supervisor", name: "Supervisor", purpose: "Dashboard supervisor", page: "/pt-pt/funcionalidades/estacoes-industriais/", status: "coberto", notes: "Volta a listar ordens e tarefas reais; deixa de falhar (dez 2026)" },
  { id: "route-operador", kind: "route", codeRef: "App.tsx:/industrial/operador", name: "Operador", purpose: "Vista operador", page: "/pt-pt/funcionalidades/estacoes-industriais/", status: "coberto" },
  { id: "route-station-wh", kind: "route", codeRef: "App.tsx:/industrial/work-orders/warehouse", name: "Estação armazém", purpose: "Work order warehouse", page: "/pt-pt/funcionalidades/estacoes-industriais/", status: "coberto" },
  { id: "route-station-nest", kind: "route", codeRef: "App.tsx:/industrial/work-orders/nesting", name: "Estação nesting", purpose: "Work order nesting", page: "/pt-pt/funcionalidades/estacoes-industriais/", status: "coberto" },
  { id: "route-station-drill", kind: "route", codeRef: "App.tsx:/industrial/work-orders/drill", name: "Estação furação", purpose: "Work order drill", page: "/pt-pt/funcionalidades/estacoes-industriais/", status: "coberto" },
  { id: "route-station-orlar", kind: "route", codeRef: "App.tsx:/industrial/work-orders/orlar", name: "Estação orlar", purpose: "Work order orlar", page: "/pt-pt/funcionalidades/estacoes-industriais/", status: "coberto" },
  { id: "route-station-mont", kind: "route", codeRef: "App.tsx:/industrial/work-orders/montagem", name: "Estação montagem", purpose: "Work order montagem", page: "/pt-pt/funcionalidades/estacoes-industriais/", status: "coberto" },
  { id: "route-station-emb", kind: "route", codeRef: "App.tsx:/industrial/work-orders/embalagem", name: "Estação embalagem", purpose: "Work order embalagem", page: "/pt-pt/funcionalidades/estacoes-industriais/", status: "coberto" },
  { id: "route-tracking", kind: "route", codeRef: "App.tsx:/industrial/tracking", name: "Tracking industrial", purpose: "Rastreio de peças", page: "/pt-pt/funcionalidades/estacoes-industriais/", status: "coberto", notes: "Em preparação: aviso de não ligado a dados de produção reais (dez 2026)" },
  { id: "route-quality", kind: "route", codeRef: "App.tsx:/industrial/quality", name: "Qualidade", purpose: "Controlo de qualidade", page: "/pt-pt/funcionalidades/estacoes-industriais/", status: "coberto", notes: "Em preparação: aviso de não ligado a dados de produção reais (dez 2026)" },
  { id: "route-rework", kind: "route", codeRef: "App.tsx:/industrial/rework", name: "Retrabalho", purpose: "Rework industrial", page: "/pt-pt/funcionalidades/estacoes-industriais/", status: "coberto", notes: "Em preparação: aviso de não ligado a dados de produção reais (dez 2026)" },
  { id: "route-time", kind: "route", codeRef: "App.tsx:/industrial/time-tracking", name: "Time tracking", purpose: "Tempos de estação", page: "/pt-pt/funcionalidades/estacoes-industriais/", status: "coberto", notes: "Tempos reais no PIMO TRAK (ordens/supervisor); vista time-tracking pode ainda avisar estado (dez 2026)" },
  { id: "route-events", kind: "route", codeRef: "App.tsx:/industrial/events", name: "Eventos industriais", purpose: "Log de eventos", page: "/pt-pt/funcionalidades/estacoes-industriais/", status: "coberto", notes: "Em preparação: aviso de não ligado a dados de produção reais (dez 2026)" },
  { id: "route-pimo-drill", kind: "route", codeRef: "App.tsx:/industrial/pimo-drill", name: "PIMO DRILL", purpose: "Sistema de furação", page: "/pt-pt/sistemas-pimo/pimo-drill/", status: "em-desenvolvimento", notes: "Face do furo nas vistas 2D/3D; rasgos importados só leitura; edição de rasgos ainda não disponível (dez 2026)" },
  { id: "route-ops-cnc", kind: "route", codeRef: "App.tsx:/industrial/operations/cnc", name: "Operações CNC", purpose: "Vista CNC", page: "/pt-pt/funcionalidades/modulo-industrial/", status: "coberto", notes: "Redirect documentado para /industrial/work-orders/nesting" },

  // --- Domínios funcionais ---
  { id: "domain-auth", kind: "domain", codeRef: "auth / session + logout", name: "Autenticação e sessão", purpose: "Entrar na conta, terminar sessão, perfil, sessão expirada", page: "/pt-pt/funcionalidades/conta-e-acesso/", status: "coberto", notes: "Partilhas por convite sem conta; regresso ao ecrã anterior; sessão expirada como navegação normal (dez 2026)" },
  { id: "domain-error-ui", kind: "domain", codeRef: "error boundary / unexpected UI failure", name: "Erro inesperado na UI", purpose: "Mensagem Algo correu mal + Voltar ao início em vez de ecrã em branco", page: "/pt-pt/perguntas-frequentes/", status: "coberto", notes: "Aviso sem WebGL; memória local cheia; 404 real; cabeçalho mantém-se no workspace (dez 2026)" },
  { id: "domain-boxes", kind: "domain", codeRef: "LegacyApp / boxes", name: "Caixas / módulos", purpose: "Criar e editar caixas", page: "/pt-pt/guias-utilizador/criar-caixa/", status: "coberto", notes: "Painel da caixa: Altura corpo/pés/total e textos de ajuda nas profundidades; Início sem recarregar (dez 2026)" },
  { id: "domain-pieces", kind: "domain", codeRef: "piece models", name: "Peças", purpose: "Peças e cotas", page: "/pt-pt/guias-utilizador/medicoes-e-cotas/", status: "coberto" },
  { id: "domain-materials", kind: "domain", codeRef: "materials catalog", name: "Materiais", purpose: "Painéis, bordos, texturas", page: "/pt-pt/funcionalidades/materiais/", status: "coberto", notes: "Preset no painel direito indisponível até o visualizador 3D estar pronto (out 2026)" },
  { id: "domain-hardware", kind: "domain", codeRef: "ferragens / hardware", name: "Ferragens", purpose: "Dobradiças, corrediças, conectores", page: "/pt-pt/funcionalidades/ferragens/", status: "coberto" },
  { id: "domain-doors-drawers", kind: "domain", codeRef: "doors/drawers", name: "Portas e gavetas", purpose: "Frentes e exclusividade mútua", page: "/pt-pt/funcionalidades/portas-e-gavetas/", status: "coberto" },
  { id: "domain-shelves", kind: "domain", codeRef: "prateleiras / shelves", name: "Prateleiras", purpose: "Altura de cada prateleira; com DIV no painel DIVISÓRIOS (lado E/D)", page: "/pt-pt/funcionalidades/prateleiras/", status: "coberto", notes: "Sem DIV: ficha de prateleiras; com DIV: alturas exactas no painel DIVISÓRIOS (dez 2026)" },
  { id: "domain-div-sep", kind: "domain", codeRef: "div-sep / SEPARADOR", name: "Divisórias e separadores", purpose: "DIVISÓRIO e SEPARADOR; alturas de prateleiras no DIV; vão interno exacto; furos acompanham profundidade", page: "/pt-pt/funcionalidades/divisorias-e-separadores/", status: "coberto", notes: "Com DIV: alturas e lado E/D no painel DIVISÓRIOS; folga 1 mm só em prateleiras móveis; furos seguem profundidade (dez 2026)" },

  { id: "domain-cutlist", kind: "domain", codeRef: "cutlist", name: "Lista de corte", purpose: "Cutlist e fabrico", page: "/pt-pt/funcionalidades/lista-de-corte/", status: "coberto", notes: "SEPARADOR fixo com largura do vão interno (dez 2026)" },
  { id: "domain-nesting", kind: "domain", codeRef: "nesting Fast/PRO", name: "Nesting Fast/PRO", purpose: "Otimização de chapas", page: "/pt-pt/funcionalidades/nesting-fast-pro/", status: "coberto" },
  { id: "domain-exports", kind: "domain", codeRef: "exportFormats", name: "Exportações", purpose: "TCN, Drill XML, ZIP, PDF Técnico, Desenho Técnico", page: "/pt-pt/guias-utilizador/exportacao/", status: "coberto", notes: "Desenho Técnico (PDF) A4 horizontal; ZIP inclui-o por omissão com o PDF Técnico (nov 2026)" },
  { id: "domain-tcn", kind: "domain", codeRef: "TCN export", name: "Exportação TCN", purpose: "Ficheiros TCN CNC", page: "/pt-pt/funcionalidades/exportacao-tcn-drill-xml/", status: "coberto" },
  { id: "domain-pdf", kind: "domain", codeRef: "PDF técnico", name: "PDF técnico", purpose: "Documentação PDF industrial", page: "/pt-pt/funcionalidades/pdf-tecnico/", status: "coberto", notes: "Distinto do Desenho Técnico (PDF); aviso Erro ao gerar PDF técnico. se falhar; cutlist/etiquetas inalterados (nov 2026)" },
  { id: "domain-desenho-tecnico", kind: "domain", codeRef: "Desenho Técnico PDF A4", name: "Desenho Técnico (PDF)", purpose: "PDF A4 horizontal com vistas e cotas", page: "/pt-pt/guias-utilizador/desenho-tecnico/", status: "coberto", notes: "Guia completo na Ajuda/Exportação com tipologias, remates, cotas e símbolos; feature em /pt-pt/funcionalidades/desenho-tecnico-pdf/; ZIP inclui por omissão (nov 2026)" },
  { id: "domain-budget", kind: "domain", codeRef: "orçamentos P39", name: "Orçamentos", purpose: "Pedido de orçamento (Início e Export)", page: "/pt-pt/funcionalidades/orcamentos/", status: "coberto", notes: "Formulário com confirmação; sem preço automático; preços no resumo só com permissão (nov 2026)" },
  { id: "domain-photo", kind: "domain", codeRef: "photo mode", name: "Modo foto", purpose: "Capturas e renderização", page: "/pt-pt/funcionalidades/modo-foto/", status: "coberto" },
  { id: "domain-room", kind: "domain", codeRef: "room / sala", name: "Sala e ambiente", purpose: "Salão 3D: contorno fechado com mitre, HUD PIMO Info, presets, acabamentos, folgas, portas, colunas/vigas e instalações", page: "/pt-pt/funcionalidades/sala-e-ambiente/", status: "coberto", notes: "HUD; mitre; cutaway opaco; aberturas estáveis; piso em perspectiva; encolher traz caixas; X/Y/Z com limites; Bloquear sala desactiva paredes/zonas; acabamentos; folgas; só contextual" },
  { id: "domain-arte", kind: "domain", codeRef: "PIMO Arte /arte", name: "PIMO Arte", purpose: "Texto árabe e artefactos laser", page: "/pt-pt/funcionalidades/pimo-arte/", status: "coberto", notes: "Rectângulos/elipses; camadas; letras da grelha; PDF no ZIP; DXF separados; estimativa visual 3D (dez 2026)" },
  { id: "domain-remates", kind: "domain", codeRef: "remates / rodapés", name: "Remates e acabamentos", purpose: "Remates, rodapés, frisos", page: "/pt-pt/funcionalidades/remates/", status: "coberto", notes: "Tipo completo chama-se Remate Completo; marca Pimo casa na app e no PDF de nesting (nov 2026)" },
  { id: "domain-move", kind: "domain", codeRef: "move/position", name: "Mover e posicionar", purpose: "Manipulação no viewport", page: "/pt-pt/guias-utilizador/mover-e-posicionar/", status: "coberto", notes: "Menu radial da caixa (anel +, Notas, Portas em Abrir, ícone ancorado); limites da sala: encolher traz caixas; X/Y/Z; Bloquear sala desactiva paredes/zonas (dez 2026)" },
  { id: "domain-shortcuts", kind: "domain", codeRef: "keyboard shortcuts", name: "Atalhos de teclado", purpose: "Hotkeys", page: "/pt-pt/guias-utilizador/atalhos-teclado/", status: "coberto" },
  { id: "domain-buttons", kind: "domain", codeRef: "UI buttons catalog", name: "Botões / controlos UI", purpose: "Catálogo de ações", page: "/pt-pt/referencia/botoes/", status: "coberto", notes: "Menu radial voltou (anel +, Notas, Portas em Abrir, ícone translúcido ancorado); partilha por convite; Pedir Orçamento e Apagar módulo no Início (dez 2026)" },
  { id: "domain-architecture", kind: "domain", codeRef: "modules.js flow", name: "Arquitetura / fluxo", purpose: "Fluxo de módulos", page: "/pt-pt/como-funciona/", status: "coberto" },

  // --- Sistemas ---
  { id: "sys-trak", kind: "system", codeRef: "data/systems.js:pimo-trak", name: "PIMO TRAK", purpose: "Ordens e tracking", page: "/pt-pt/sistemas-pimo/pimo-trak/", status: "coberto", notes: "Ordens, tarefas e tempos reais em work-orders/supervisor; produto parcial nas vistas agregadas (dez 2026)" },
  { id: "sys-projetos", kind: "system", codeRef: "data/systems.js:pimo-projetos", name: "PIMO PROJETOS", purpose: "Hierarquia de projeto", page: "/pt-pt/sistemas-pimo/pimo-projetos/", status: "coberto", notes: "Identificador estável; nome só título (dez 2026)" },
  { id: "sys-nesting", kind: "system", codeRef: "data/systems.js:pimo-nesting", name: "PIMO NESTING", purpose: "Nesting dedicado", page: "/pt-pt/sistemas-pimo/pimo-nesting/", status: "coberto", notes: "Sem auto-gravação do editor ao abrir; lê projecto activo (dez 2026)" },
  { id: "sys-industrial", kind: "system", codeRef: "data/systems.js:pimo-industrial", name: "PIMO INDUSTRIAL", purpose: "Módulo industrial", page: "/pt-pt/sistemas-pimo/pimo-industrial/", status: "coberto", notes: "Ordens/Supervisor com dados reais; canvas demo; páginas em preparação avisam ausência de dados reais (dez 2026)" },
  { id: "sys-drill", kind: "system", codeRef: "data/systems.js:pimo-drill", name: "PIMO DRILL", purpose: "Furação", page: "/pt-pt/sistemas-pimo/pimo-drill/", status: "em-desenvolvimento", notes: "Face do furo; rasgos só leitura (dez 2026)" },

  // --- Ecossistema / mini-sites ---
  { id: "eco-pt", kind: "ecosystem", codeRef: "data/sites.js:pimo-pt", name: "pt.pimo.info / pimo.pt", purpose: "Landing loja", page: "/sub/pt/", status: "coberto" },
  { id: "eco-pro", kind: "ecosystem", codeRef: "data/sites.js:pimo-pro", purpose: "Landing app", name: "pro.pimo.info / pimo.pro", page: "/sub/pro/", status: "coberto" },
  { id: "eco-es", kind: "ecosystem", codeRef: "data/sites.js:pimo-es", name: "es.pimo.info / pimo.es", purpose: "Landing ES (redirect pimo.pt)", page: "/sub/es/", status: "coberto" },
  { id: "eco-casa", kind: "ecosystem", codeRef: "data/sites.js:pimo-casa", name: "casa.pimo.info / pimo.casa", purpose: "Landing casa", page: "/sub/casa/", status: "coberto" },
  { id: "eco-design", kind: "ecosystem", codeRef: "data/sites.js:pimo-design", name: "design.pimo.info / pimo.design", purpose: "Landing design", page: "/sub/design/", status: "coberto" },
  { id: "eco-blog", kind: "ecosystem", codeRef: "pages/pt-pt/blog", name: "Blog", purpose: "Infraestrutura de blog", page: "/pt-pt/blog/", status: "coberto" },
]

function summarize(list) {
  const by = {}
  for (const i of list) by[i.status] = (by[i.status] || 0) + 1
  return by
}

function main() {
  const pagesRoot = path.join(ROOT, "pages")
  const pageFiles = []
  function walk(dir) {
    for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, ent.name)
      if (ent.isDirectory()) walk(p)
      else if (/\.mdx?$/.test(ent.name)) pageFiles.push(p)
    }
  }
  walk(pagesRoot)

  const existing = new Set()
  for (const f of pageFiles) {
    let rel = path.relative(pagesRoot, f).replace(/\\/g, "/")
    rel = rel.replace(/\.mdx?$/, "")
    if (rel.endsWith("/index")) rel = rel.slice(0, -"/index".length)
    if (rel === "index") existing.add("/")
    else existing.add(`/${rel}/`)
  }
  // JSX pages (ex.: novidades.jsx)
  function walkJsx(dir) {
    for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, ent.name)
      if (ent.isDirectory()) walkJsx(p)
      else if (/\.jsx?$/.test(ent.name) && !ent.name.startsWith("_")) {
        let rel = path.relative(pagesRoot, p).replace(/\\/g, "/")
        rel = rel.replace(/\.jsx?$/, "")
        if (rel.endsWith("/index")) rel = rel.slice(0, -"/index".length)
        existing.add(rel === "index" ? "/" : `/${rel}/`)
      }
    }
  }
  walkJsx(pagesRoot)
  // public mini-sites
  for (const name of ["pt", "pro", "es", "casa", "design"]) {
    if (fs.existsSync(path.join(ROOT, "public", "sub", name, "index.html"))) {
      existing.add(`/sub/${name}/`)
    }
  }

  const enriched = items.map((i) => {
    const pageExists = existing.has(i.page) || i.page.startsWith("/sub/")
    let status = i.status
    if (!pageExists && status === "coberto") status = "planeado"
    return { ...i, pageExists: !!pageExists, status }
  })

  const byStatus = summarize(enriched)
  const publicItems = enriched.map(({ codeRef, ...rest }) => rest)
  const payload = {
    generatedAt: new Date().toISOString(),
    totals: { items: publicItems.length, byStatus },
    items: publicItems,
  }

  fs.mkdirSync(path.dirname(OUT_JSON), { recursive: true })
  fs.writeFileSync(OUT_JSON, JSON.stringify(payload, null, 2) + "\n", "utf8")

  const md = [
    "# Matriz de cobertura PIMO PRO → pimo.info",
    "",
    `Gerado: ${payload.generatedAt}`,
    "",
    `Total de itens: **${enriched.length}**`,
    "",
    "| Estado | Quantidade |",
    "|---|---|",
    ...Object.entries(byStatus).map(([k, v]) => `| ${k} | ${v} |`),
    "",
    "| ID | Tipo | Nome | Página | Estado |",
    "|---|---|---|---|---|",
    ...enriched.map(
      (i) =>
        `| ${i.id} | ${i.kind} | ${i.name} | [${i.page}](${i.page}) | ${i.status} |`
    ),
    "",
    "## Notas",
    "",
    "- Documentação alinhada ao que a app PIMO PRO permite descrever.",
    "- `coberto` = página suficiente para o utilizador.",
    "- `em-desenvolvimento` quando o produto ainda evolui de forma material (ex.: PIMO DRILL).",
    "- Capturas públicas em `/visual/pimo-pro/`.",
    "",
  ].join("\n")
  fs.mkdirSync(path.dirname(OUT_MD), { recursive: true })
  fs.writeFileSync(OUT_MD, md, "utf8")
  console.log(`Coverage: ${enriched.length} items → docs/COVERAGE.md + public/data/coverage.json`, byStatus)
}

main()
