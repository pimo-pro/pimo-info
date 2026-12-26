/**
 * Glossário técnico único do PIMO Info (fonte de verdade terminológica).
 * Termos alinhados com a interface do PIMO PRO.
 */

/**
 * @typedef {Object} GlossaryTerm
 * @property {string} id
 * @property {string} term
 * @property {string[]} aliases
 * @property {string} definition
 * @property {string} [unit]
 * @property {'implemented' | 'planned' | 'mixed'} status
 * @property {string[]} relatedPaths
 */

/** @type {GlossaryTerm[]} */
export const glossaryTerms = [
  {
    id: "modulo-caixa",
    term: "Módulo / Caixa",
    aliases: ["módulo", "caixa", "box"],
    definition:
      "Unidade de mobiliário no projeto (ex.: base de cozinha, roupeiro). Na aplicação e na documentação o termo visível é caixa (já não caixote); módulo refere o mesmo conceito.",
    status: "implemented",
    relatedPaths: ["/pt-pt/guias-utilizador/criar-caixa/"],
  },
  {
    id: "peca",
    term: "Peça",
    aliases: ["peça", "painel", "piece", "cutlist item"],
    definition:
      "Painel ou elemento fabricável derivado do módulo (lateral, cima, fundo, frente, etc.), com dimensões em milímetros na lista de corte.",
    unit: "mm",
    status: "implemented",
    relatedPaths: ["/pt-pt/funcionalidades/lista-de-corte/"],
  },
  {
    id: "material",
    term: "Material",
    aliases: ["chapa", "materialId"],
    definition:
      "Material de painel aplicado à carcaça e/ou frentes. Inclui espessura e custo; frentes (portas/gavetas) podem ter material diferente da carcaça.",
    status: "implemented",
    relatedPaths: [
      "/pt-pt/funcionalidades/materiais/",
      "/pt-pt/guias-utilizador/materiais/",
    ],
  },
  {
    id: "espessura",
    term: "Espessura",
    aliases: ["thickness", "espessura_mm"],
    definition:
      "Espessura do painel em milímetros. No seletor rápido, valores comuns incluem 16 mm e 19 mm; a opção 18 mm saiu desse seletor. A cutlist e o nesting agrupam por espessura.",
    unit: "mm",
    status: "implemented",
    relatedPaths: ["/pt-pt/funcionalidades/lista-de-corte/"],
  },
  {
    id: "orla",
    term: "Orla",
    aliases: ["edge banding", "ferragemOrla", "orlaPresets"],
    definition:
      "Rebordo/fita de orla aplicada a arestas de painéis. O projeto guarda presets e peças com orla; entra no cálculo industrial e documental.",
    status: "implemented",
    relatedPaths: ["/pt-pt/guias-utilizador/materiais/"],
  },
  {
    id: "dimensoes",
    term: "Dimensões (L×A×P)",
    aliases: ["largura", "altura", "profundidade", "altura corpo", "pés", "profundidade externa", "profundidade útil"],
    definition:
      "Dimensões do módulo: largura, altura e profundidade. No painel Dimensões da caixa também há posição X, Y e Z em milímetros. A altura mostra o corpo e, com pés, também pés e total (mínimo dos pés 40 mm). Nas cotas do conjunto, com pés homogéneos, vê A pés, A corpo e A total. As profundidades externa e útil interna têm texto de ajuda. Na UI de cotas (tecla D) aparecem em centímetros; a lista de corte e o fabrico usam milímetros.",
    unit: "cm (viewport) / mm (cutlist)",
    status: "implemented",
    relatedPaths: [
      "/pt-pt/guias-utilizador/medicoes-e-cotas/",
      "/pt-pt/guias-utilizador/criar-caixa/",
      "/pt-pt/funcionalidades/configurador-3d/",
    ],
  },
  {
    id: "lista-de-corte",
    term: "Lista de corte (cutlist)",
    aliases: ["cutlist", "lista de corte"],
    definition:
      "Lista de peças fabricáveis gerada após «Gerar Design 3D», com dimensões em mm, material, espessura e quantidades. Inclui DIVISÓRIO e SEPARADOR quando existem na caixa.",
    unit: "mm",
    status: "implemented",
    relatedPaths: [
      "/pt-pt/funcionalidades/lista-de-corte/",
      "/pt-pt/guias-utilizador/lista-de-corte/",
      "/pt-pt/funcionalidades/divisorias-e-separadores/",
    ],
  },
  {
    id: "separador",
    term: "SEPARADOR",
    aliases: ["separador", "SEP", "div-sep"],
    definition:
      "Painel horizontal fixo no interior da caixa. A largura é a do vão interno exacto (exemplo: caixa 650 mm com chapa 19 mm, separador 612 mm). Em cada SEPARADOR pode «Inserir caixa nesta secção»: a caixa fica no vão por baixo do SEP, ligada ao módulo base, sem pés, e acompanha o módulo base se o mover. A folga de 1 mm por lado aplica-se só às prateleiras móveis. Se alterar a profundidade, os furos nas laterais acompanham a nova medida. Com porta, as dobradiças ficam pelo menos a 50 mm do SEPARADOR (ecrã e furação CNC).",
    unit: "mm",
    status: "implemented",
    relatedPaths: [
      "/pt-pt/funcionalidades/divisorias-e-separadores/",
      "/pt-pt/funcionalidades/portas-e-gavetas/",
      "/pt-pt/funcionalidades/lista-de-corte/",
      "/pt-pt/guias-utilizador/criar-caixa/",
    ],
  },
  {
    id: "divisorio",
    term: "DIVISÓRIO",
    aliases: ["divisório", "divisoria", "DIV"],
    definition:
      "Painel vertical no interior da caixa que divide o vão. Adiciona-se pelos painéis laterais da caixa, em conjunto com o SEPARADOR quando o projeto o pede. Com DIVISÓRIO, as alturas exactas das prateleiras e o lado esquerdo/direito editam-se no painel DIVISÓRIOS. Se alterar a profundidade, os furos no cima e no fundo acompanham a nova medida no 3D e nos ficheiros de produção.",
    status: "implemented",
    relatedPaths: [
      "/pt-pt/funcionalidades/divisorias-e-separadores/",
      "/pt-pt/funcionalidades/prateleiras/",
      "/pt-pt/guias-utilizador/criar-caixa/",
    ],
  },
  {
    id: "prateleira",
    term: "Prateleira",
    aliases: ["prateleiras", "prateleira móvel"],
    definition:
      "Painel horizontal no interior da caixa. Pode editar a altura (centro vertical) de cada uma. Sem DIVISÓRIO, a ficha de prateleiras define essas alturas; com DIVISÓRIO, as alturas exactas e o lado esquerdo/direito ficam no painel DIVISÓRIOS. Às prateleiras móveis aplica-se folga de 1 mm por lado.",
    unit: "mm",
    status: "implemented",
    relatedPaths: [
      "/pt-pt/funcionalidades/prateleiras/",
      "/pt-pt/funcionalidades/divisorias-e-separadores/",
      "/pt-pt/guias-utilizador/criar-caixa/",
    ],
  },

  {
    id: "nesting",
    term: "Nesting / Layout de Corte",
    aliases: ["nesting", "layout de corte", "Fast", "PRO"],
    definition:
      "Distribuição das peças nas chapas. Modo Fast: estimativa rápida. Modo PRO: otimização com rotação quando aplicável (pode afetar orientação de furação, validar TCN/Drill XML).",
    status: "implemented",
    relatedPaths: [
      "/pt-pt/funcionalidades/nesting-fast-pro/",
      "/pt-pt/guias-utilizador/nesting-layout-corte/",
    ],
  },
  {
    id: "tcn",
    term: "TCN",
    aliases: [".tcn", "Arquivos CNC", "CNC/TCN"],
    definition:
      "Formato de ficheiro industrial `.tcn` para centros CNC. No menu de exportação aparece como «Arquivos CNC»; o ficheiro gerado é TCN.",
    status: "implemented",
    relatedPaths: ["/pt-pt/funcionalidades/exportacao-tcn-drill-xml/"],
  },
  {
    id: "drill-xml",
    term: "Drill XML",
    aliases: ["Furação XML", ".xml"],
    definition:
      "Representação XML do plano de furação por painel (posição, diâmetro, profundidade), gerada no fluxo de Arquivos CNC.",
    status: "implemented",
    relatedPaths: ["/pt-pt/funcionalidades/exportacao-tcn-drill-xml/"],
  },
  {
    id: "pdf-tecnico",
    term: "PDF Técnico",
    aliases: ["pdf técnico"],
    definition:
      "Relatório industrial do projeto (vista 3D, lista de corte, materiais, ferragens, preço). Continua disponível à parte do Desenho Técnico (PDF). Não substitui TCN nem Drill XML. Se a geração falhar, surge o aviso «Erro ao gerar PDF técnico.»",
    status: "implemented",
    relatedPaths: ["/pt-pt/funcionalidades/pdf-tecnico/", "/pt-pt/guias-utilizador/exportacao/"],
  },
  {
    id: "relatorio-final",
    term: "Relatório final",
    aliases: ["relatório final", "vista de fecho"],
    definition:
      "Vista de fecho do projeto no PIMO PRO: geometria 3D, botão Abrir projeto 3D, lista de caixas com os mesmos identificadores das etiquetas, PDF profissional alinhado com a vista, imagens atualizadas quando está online, e painéis de produção só depois da ordem de trabalho. Não substitui a análise documental em PIMO PROJETOS nem o PDF Técnico industrial.",
    status: "implemented",
    relatedPaths: [
      "/pt-pt/funcionalidades/relatorio-final/",
      "/pt-pt/funcionalidades/analise-projetos/",
      "/pt-pt/funcionalidades/pdf-tecnico/",
    ],
  },

  {
    id: "desenho-tecnico-pdf",
    term: "Desenho Técnico (PDF)",
    aliases: ["desenho técnico", "PDF A4 cotas", "vistas e cotas"],
    definition:
      "Documento A4 horizontal com vistas, arestas de painéis, portas, gavetas e remates, e cotas técnicas. No viewer há o botão Desenho Técnico (vista de linhas sem alterar o projeto). Guia na Ajuda. Não substitui o PDF Técnico industrial. Entra por omissão no ZIP.",
    status: "implemented",
    relatedPaths: [
      "/pt-pt/funcionalidades/desenho-tecnico-pdf/",
      "/pt-pt/guias-utilizador/desenho-tecnico/",
      "/pt-pt/guias-utilizador/exportacao/",
    ],
  },
  {
    id: "pimo-trak",
    term: "PIMO TRAK",
    aliases: ["PIMO-TRAK", "etiquetas QR", "UEE v5", "rastreio", "work orders"],
    definition:
      "Sistema de ordens de trabalho e rastreamento na fábrica, incluindo etiquetas QR UEE v5. As Ordens de Trabalho e o Supervisor voltam a listar ordens e tarefas reais; o PIMO TRAK mostra também tempos reais e o Supervisor deixa de falhar. Estado parcial: algumas vistas agregadas (Eventos, Qualidade, Retrabalho, Tracking) podem ainda estar em preparação.",
    status: "mixed",
    relatedPaths: [
      "/pt-pt/sistemas-pimo/pimo-trak/",
      "/pt-pt/funcionalidades/pimo-trak/",
      "/pt-pt/guias-utilizador/pimo-trak/",
    ],
  },
  {
    id: "pimo-projetos",
    term: "PIMO PROJETOS",
    aliases: ["PROJETOS", "/PROJETOS"],
    definition:
      "Área da app para listar e abrir projetos da conta. Em Meus Projetos, o botão Partilhar mostra o nome do projeto. No editor, a janela Projetos cabe no ecrã e fecha com Escape; NOVO só limpa o trabalho local; nas partilhas aparece confirmação e o nome da conta quando conhecido. Voltou a ser possível criar e abrir partilhas por convite sem conta. A gravação mostra estado local, online ou falha (com Tentar novamente). Cada projeto tem um identificador estável; o nome é só o título, e criar ou gravar não apaga outro projeto com o mesmo nome.",
    status: "implemented",
    relatedPaths: [
      "/pt-pt/sistemas-pimo/pimo-projetos/",
      "/pt-pt/guias-utilizador/gerir-projetos/",
    ],
  },
  {
    id: "pimo-nesting-sistema",
    term: "PIMO NESTING",
    aliases: ["Nesting V3", "/nesting_v3"],
    definition:
      "Sistema próprio de nesting (Nesting V3): layout manual/automático de peças em chapas com exportação PDF, TCN e etiquetas. Ao abrir a estação, pode ler o projecto activo no arranque, mas já não grava automaticamente o projecto do editor nem substitui o estado industrial. Distinto do nesting Fast/PRO do pipeline de exportação do configurador.",
    status: "implemented",
    relatedPaths: [
      "/pt-pt/sistemas-pimo/pimo-nesting/",
      "/pt-pt/funcionalidades/nesting-fast-pro/",
    ],
  },
  {
    id: "pimo-industrial-sistema",
    term: "PIMO INDUSTRIAL",
    aliases: ["PIMO Industrial", "/industrial"],
    definition:
      "Camada industrial da app: hub de estações, operações de fábrica e UI partilhada. Estado parcial. Ordens de Trabalho e Supervisor voltam a listar ordens e tarefas reais; o PIMO TRAK mostra tempos reais. Na página principal as peças do canvas são demonstração visual; páginas ainda em preparação (Eventos, Operações, Qualidade, Retrabalho, Tracking e Definições industriais) avisam que não estão ligadas a dados de produção reais.",
    status: "mixed",
    relatedPaths: [
      "/pt-pt/sistemas-pimo/pimo-industrial/",
      "/pt-pt/funcionalidades/modulo-industrial/",
    ],
  },
  {
    id: "pimo-drill-sistema",
    term: "PIMO DRILL",
    aliases: ["Drill", "/industrial/pimo-drill"],
    definition:
      "Sistema dedicado de furação (UI 2D/3D), acessível em https://pimo.pro/industrial/pimo-drill. A face de cada furo (face ou espessura) entra nas vistas 2D/3D; rasgos importados aparecem só para leitura. Estado: em desenvolvimento. A exportação Drill XML pelo configurador («Arquivos CNC») está disponível à parte.",
    status: "mixed",
    relatedPaths: [
      "/pt-pt/sistemas-pimo/pimo-drill/",
      "/pt-pt/funcionalidades/exportacao-tcn-drill-xml/",
    ],
  },
  {
    id: "arquivo-completo",
    term: "Arquivo completo (ZIP)",
    aliases: ["pacote completo", "ZIP"],
    definition:
      "ZIP com os principais artefactos de produção (PDFs, XLSX de ferragens, TCN, Drill XML, etiquetas, layouts). Conteúdo exacto definido pelo gerador na app, ver formatos de exportação.",
    status: "implemented",
    relatedPaths: ["/pt-pt/guias-utilizador/exportacao/"],
  },
  {
    id: "ficheiro-envio",
    term: "Ficheiro de envio (pimo-envio)",
    aliases: ["pimo-envio", "ficheiro de envio"],
    definition:
      "Ficheiro para importar um projeto no PIMO PRO. A importação mostra uma mensagem clara de sucesso ou de erro.",
    status: "implemented",
    relatedPaths: ["/pt-pt/guias-utilizador/gerir-projetos/"],
  },
  {
    id: "analise-online",
    term: "Análise arquivo completo (online)",
    aliases: ["análise documental"],
    definition:
      "Edição documental online de PDFs industriais em PIMO PROJETOS (análise do projeto). Não substitui o ZIP de produção.",
    status: "implemented",
    relatedPaths: ["/pt-pt/guias-utilizador/exportacao/", "/pt-pt/sistemas-pimo/pimo-projetos/"],
  },
  {
    id: "orcamentos",
    term: "Pedido de orçamento",
    aliases: ["orçamento", "pedir orçamento", "Orçamentos"],
    definition:
      "Pedido enviado à equipa a partir do painel Início ou da exportação. Inclui contacto, projeto, módulos e notas. Não calcula preço automático: a equipa confirma os valores na resposta. Os valores do resumo só aparecem a contas com permissão para ver preços.",
    status: "implemented",
    relatedPaths: [
      "/pt-pt/funcionalidades/orcamentos/",
      "/pt-pt/referencia/botoes/",
    ],
  },
  {
    id: "remate-completo",
    term: "Remate Completo",
    aliases: ["remate completo", "remate tipo completo"],
    definition:
      "Nome do remate do tipo completo na aplicação PIMO PRO. Completa a caixa para fabrico e apresentação, em conjunto com rodapés e outros acabamentos.",
    status: "implemented",
    relatedPaths: ["/pt-pt/funcionalidades/remates/", "/pt-pt/guias-utilizador/criar-caixa/"],
  },
  {
    id: "pimo-casa",
    term: "Pimo casa",
    aliases: ["marca Pimo casa"],
    definition:
      "Marca apresentada no cabeçalho, rodapé (© 2026 Pimo casa), página de apresentação, textos de ajuda e no cabeçalho/rodapé do PDF de nesting da aplicação PIMO PRO.",
    status: "implemented",
    relatedPaths: ["/about/", "/pt-pt/legal/", "/pt-pt/sistemas-pimo/pimo-nesting/"],
  },
  {
    id: "sessao",
    term: "Sessão / terminar sessão",
    aliases: ["logout", "sair", "sessão"],
    definition:
      "Estado da conta depois de entrar. Ao terminar sessão, a app envia o utilizador para o ecrã de login. Se a sessão expirar, é pedido para entrar de novo.",
    status: "implemented",
    relatedPaths: ["/pt-pt/funcionalidades/conta-e-acesso/"],
  },
  {
    id: "sala-salao",
    term: "Sala / Salão",
    aliases: ["sala", "salão", "ambiente 3D", "painel Sala"],
    definition:
      "Ambiente 3D do projecto (paredes, chão, aberturas) aberto pelo Salão na barra de ícones à esquerda. Serve para apresentar e validar o mobiliário no espaço. As formas (Retangular, Aberta, Em L, Em U) são um contorno fechado com cantos em mitre; piso e tecto seguem o mesmo contorno. As medidas aparecem no PIMO Info HUD (canto inferior esquerdo), só com o cartão aberto; o rótulo 3D da zona já não existe. Tem cutaway opaco, cotas nas paredes, aberturas estáveis, acabamentos cosméticos (piso visível em perspectiva), Enquadrar sala, Tecto visível, folgas, portas, colunas, vigas e marcadores. Com Bloquear sala as caixas respeitam os limites (também ao encolher e em X/Y/Z) e a edição de paredes/zonas fica desactivada. Não entra no Desenho Técnico, na lista de corte nem nos ficheiros CNC.",
    status: "implemented",
    relatedPaths: [
      "/pt-pt/funcionalidades/sala-e-ambiente/",
      "/pt-pt/funcionalidades/modo-foto/",
      "/pt-pt/funcionalidades/remates/",
    ],
  },
  {
    id: "pimo-arte",
    term: "PIMO Arte",
    aliases: ["arte", "/arte", "texto árabe", "laser"],
    definition:
      "Módulo do PIMO PRO para criar texto árabe, rectângulos e elipses, gerir visibilidade e bloqueio de camadas, inserir letras da grelha na placa, pré-visualizar (estimativa visual, não modelo industrial) e exportar produção laser (PDF válido no ZIP, escala nas peças, DXF separados; bloqueia lotes incompletos ou geometria desactualizada após alterar texto). Abre pelo menu Projetos PIMO (✦ PIMO Arte) na página /arte, sem exigir login, e fica isolado do editor de mobiliário.",
    status: "implemented",
    relatedPaths: [
      "/pt-pt/funcionalidades/pimo-arte/",
      "/pt-pt/funcionalidades/configurador-3d/",
      "/pt-pt/funcionalidades/conta-e-acesso/",
    ],
  },
]
