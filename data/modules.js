/**
 * Módulos e fluxo do PIMO PRO (verificado no código, só leitura).
 * Fontes: projectState, cutlist, nesting-v3, useGerarArquivoHandlers, industrial/PIMO-TRAK.
 */

/**
 * @typedef {Object} AppModule
 * @property {string} id
 * @property {string} name
 * @property {string} summary
 * @property {string[]} inputs
 * @property {string[]} outputs
 * @property {string[]} dependsOn
 * @property {string[]} [featureIds]
 */

/** @type {AppModule[]} */
export const appModules = [
  {
    id: "projeto",
    name: "Projeto",
    summary:
      "Estado central do design: caixas, materiais, sala, preferências de visualização e operações industriais.",
    inputs: ["Nome do projeto", "Import JSON/ZIP", "Projetos salvos"],
    outputs: ["Projeto guardado", "Vista 3D e sala"],
    dependsOn: [],

    featureIds: ["configurador-3d"],
  },
  {
    id: "modulos-caixas",
    name: "Módulos / Caixas",
    summary:
      "Entidades workspaceBoxes: geometria, posição, portas/gavetas, materiais, lock. UI chama-lhes caixas; produto fala em módulos.",
    inputs: ["Catálogo Móveis", "Criar Caixa", "Duplicar / importar"],
    outputs: ["workspaceBoxes[]", "seleção ativa"],
    dependsOn: ["projeto"],

    featureIds: ["configurador-3d", "portas-e-gavetas"],
  },
  {
    id: "pecas",
    name: "Peças / painéis",
    summary:
      "Painéis derivados da caixa (laterais, fundo, prateleiras, frentes). Alimentam cutlist e nesting.",
    inputs: ["Geometria da caixa", "Espessuras", "Divisórias/separadores"],
    outputs: ["Lista de peças com medidas mm", "Observações por peça"],
    dependsOn: ["modulos-caixas"],

    featureIds: ["lista-de-corte", "configurador-3d", "divisorias-e-separadores"],
  },
  {
    id: "materiais-orlas",
    name: "Materiais e orlas",
    summary:
      "Materiais de carcaça/frentes e regras visuais/industriais de orla aplicados às peças.",
    inputs: ["Catálogo de materiais", "Menu de contexto Alterar material", "Painel Materiais"],
    outputs: ["materialId por peça/frente", "regras de orla"],
    dependsOn: ["pecas"],

    featureIds: ["materiais"],
  },
  {
    id: "lista-corte",
    name: "Lista de corte (Cutlist)",
    summary: "Cutlist em mm gerada a partir do design 3D; base para nesting e CNC.",
    inputs: ["Peças", "Materiais", "Espessuras"],
    outputs: ["Cutlist PDF/dados", "Etiquetas UEE v5", "Totais de peças"],
    dependsOn: ["pecas", "materiais-orlas"],

    featureIds: ["lista-de-corte"],
  },
  {
    id: "nesting",
    name: "Nesting Fast / PRO / V3",
    summary:
      "Layout de corte em chapa: estimativa Fast, otimização PRO, e Nesting V3 manual (/nesting_v3).",
    inputs: ["Cutlist / peças do projeto", "Dimensões de chapa"],
    outputs: ["Layout de Corte PRO", "Layout manual", "Sessão Nesting V3"],
    dependsOn: ["lista-corte"],

    featureIds: ["nesting-fast-pro"],
  },
  {
    id: "exportacoes",
    name: "Exportações (TCN / Drill XML / PDF / ZIP)",
    summary:
      "Janela «Salvar e Gerar Design»: Desenho Técnico (PDF) com vistas e cotas, PDF Técnico industrial, cutlist, CNC (TCN e Drill XML), layouts e arquivo completo (ZIP com Desenho Técnico por omissão).",
    inputs: ["Projeto", "Lista de corte", "Nesting (quando aplicável)"],
    outputs: [
      "TCN",
      "Drill XML",
      "Desenho Técnico (PDF)",
      "PDF Técnico",
      "XLSX ferragens",
      "ZIP / arquivo completo",
    ],
    dependsOn: ["lista-corte", "nesting", "materiais-orlas"],

    featureIds: ["exportacao-tcn-drill-xml", "pdf-tecnico", "desenho-tecnico-pdf"],
  },
  {
    id: "orcamento",
    name: "Orçamento",
    summary:
      "Pedido de orçamento a partir do painel Início ou da exportação: contacto, projeto, módulos e notas; a equipa confirma os preços. O resumo com valores só aparece a quem tem permissão para ver preços.",
    inputs: ["Peças e materiais", "Dados de contacto", "Notas do pedido"],
    outputs: ["Pedido de orçamento enviado", "Resumo financeiro (se a conta puder ver preços)"],
    dependsOn: ["pecas", "materiais-orlas", "projeto"],

    featureIds: ["orcamentos"],
  },
  {
    id: "pimo-trak",
    name: "PIMO-TRAK / Industrial",
    summary:
      "Work orders, operações (CNC, nesting, drill, orlar, montagem, embalagem), tracking e análise online.",
    inputs: ["Projeto exportado / live project", "Operações industriais no estado"],
    outputs: ["Work orders", "Estados de operação", "Análise industrial online"],
    dependsOn: ["exportacoes", "projeto"],

    featureIds: ["pimo-trak", "modulo-industrial"],
  },
]

/** Ordem canónica do fluxo ponta a ponta (para diagramas). */
export const flowOrder = [
  "projeto",
  "modulos-caixas",
  "pecas",
  "materiais-orlas",
  "lista-corte",
  "nesting",
  "exportacoes",
  "orcamento",
  "pimo-trak",
]
