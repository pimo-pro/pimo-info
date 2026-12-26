/**
 * Sistemas PIMO (módulos de produto na app pimo.pro).
 * Estado alinhado ao produto PIMO PRO.
 * status: 'disponivel' | 'parcial' | 'em-desenvolvimento' | 'planeado'
 */

/**
 * @typedef {Object} PimoSystem
 * @property {string} id
 * @property {string} name
 * @property {string} menuLabel
 * @property {string} route
 * @property {string} [appUrl]
 * @property {'disponivel' | 'parcial' | 'em-desenvolvimento' | 'planeado'} status
 * @property {string} definition
 * @property {string} purpose
 * @property {string} howItWorks
 * @property {string[]} features
 * @property {string[]} inputs
 * @property {string[]} outputs
 * @property {string[]} relatedSystemIds
 * @property {string[]} relatedFeatureIds
 * @property {string[]} relatedButtonAreas
 * @property {string} statusNotes
 * @property {string} canonicalPath
 */

/** @type {PimoSystem[]} */
export const pimoSystems = [
  {
    id: "pimo-trak",
    name: "PIMO TRAK",
    menuLabel: "PIMO TRAK",
    route: "/industrial/work-orders",
    status: "parcial",
    definition:
      "Sistema de ordens de trabalho e rastreamento na fábrica, incluindo etiquetas QR por peça (UEE v5).",
    purpose:
      "Ligar cada peça física ao projeto digital: gerar etiquetas, criar e executar ordens de trabalho por estação e acompanhar o progresso (operador, tracking, supervisor).",
    howItWorks:
      "A partir do projeto industrial (cutlist + artefactos), o fluxo cria ordens por estação (CNC, nesting, drill, orlar, montagem, embalagem). As páginas de Ordens de Trabalho (/industrial/work-orders) e Supervisor (/industrial/supervisor) voltam a listar as ordens e tarefas reais; o PIMO TRAK mostra também os tempos reais e as páginas de Supervisor deixam de falhar. O operador lê QR (câmara/USB); as etiquetas UEE v5 saem do menu «Salvar e Gerar Design». O menu header «PIMO TRAK» aponta para /industrial/work-orders e rotas industriais associadas.",
    features: [
      "Ordens de Trabalho com ordens e tarefas reais (/industrial/work-orders)",
      "Supervisor com ordens e tarefas reais (/industrial/supervisor)",
      "Tempos reais no acompanhamento PIMO TRAK",
      "Etiquetas QR UEE v5 (exportação no configurador)",
      "Operador com leitura QR (câmara / USB)",
      "Menu industrial: Tracking, Supervisor, Quality, Rework, Time Tracking, Operations",
      "Envio de ordem para fábrica (hub Industriais)",
    ],
    inputs: [
      "ProjectState / cutlist com números de etiqueta",
      "Artefactos industriais (ZIP / arquivo completo)",
      "Leitura QR na estação",
    ],
    outputs: [
      "Work orders por estação",
      "PDFs de etiquetas UEE v5",
      "Estados de tarefa (iniciar / concluir / rejeitar)",
      "Envio de ordem para fábrica quando aplicável",
    ],
    relatedSystemIds: ["pimo-industrial", "pimo-nesting", "pimo-drill", "pimo-projetos"],
    relatedFeatureIds: ["pimo-trak", "lista-de-corte", "modulo-industrial"],
    relatedButtonAreas: ["pimo-trak", "exportacao", "barra-inferior"],

    statusNotes:
      "Ordens de Trabalho e Supervisor voltam a listar ordens e tarefas reais; o PIMO TRAK mostra também tempos reais e o Supervisor deixa de falhar. Etiquetas UEE e ecrãs de operador/estações estão disponíveis. Algumas vistas agregadas (Eventos, Qualidade, Retrabalho, Tracking e Definições industriais) podem ainda estar em preparação (estado «parcial»).",
    canonicalPath: "/pt-pt/sistemas-pimo/pimo-trak/",
  },
  {
    id: "pimo-projetos",
    name: "PIMO PROJETOS",
    menuLabel: "PIMO PROJETOS",
    route: "/PROJETOS",
    status: "disponivel",
    definition:
      "Área para listar e abrir projetos da conta no PIMO PRO, com showroom e análise quando aplicável.",
    purpose:
      "Listar, abrir e apresentar projetos guardados, separados do workspace de edição do configurador.",
    howItWorks:
      "A rota /PROJETOS lista os projetos da conta com sessão iniciada. Cartões abrem o projeto. Em Meus Projetos, o botão Partilhar mostra o nome do projeto para evitar o cartão errado. No editor, a janela Projetos cabe no ecrã e fecha com Escape após criar. NOVO só limpa o trabalho local. Nas partilhas aparece confirmação e o nome da conta quando conhecido. Voltou a ser possível criar e abrir partilhas por convite sem conta. A gravação mostra estado local, online ou falha (com Tentar novamente). Cada projeto tem um identificador estável; o nome é só o título, por isso criar, gravar ou renomear não apaga outro projeto com o mesmo título. Rascunhos locais de projetos sem acesso na conta atual não abrem automaticamente.",
    features: [
      "Índice de projetos da conta",
      "Acesso com sessão iniciada",
      "Cartões de projeto com navegação",
      "Showroom de projetos",
      "Análise industrial online (quando disponível)",
      "Gravação online também para visitantes e contas pendentes",
      "Indicador de gravação local / online / falha",
      "Nome como título; criar ou gravar sem apagar outro projeto",
      "Janela Projetos com botões sempre visíveis e Escape",
      "Partilhas com confirmação e nome da conta",
      "Partilhas por convite sem conta (/convite)",
      "Botão Partilhar com o nome do projeto em Meus Projetos",
    ],
    inputs: [
      "Projetos da conta",
      "Sessão iniciada ou modo visitante / conta pendente",
    ],
    outputs: [
      "Lista e abertura de projetos",
      "Vista showroom",
      "Entrada para análise industrial",
    ],
    relatedSystemIds: ["pimo-trak", "pimo-industrial", "pimo-nesting"],
    relatedFeatureIds: ["configurador-3d", "modulo-industrial", "conta-e-acesso"],
    relatedButtonAreas: ["header", "barra-superior", "paineis-laterais"],

    statusNotes:
      "Listagem, abertura, janela Projetos, partilhas (incluindo convite sem conta) e gravação online disponíveis. Estado «disponível».",
    canonicalPath: "/pt-pt/sistemas-pimo/pimo-projetos/",
  },
  {
    id: "pimo-nesting",
    name: "PIMO NESTING",
    menuLabel: "PIMO NESTING",
    route: "/nesting_v3",
    status: "disponivel",
    definition:
      "Motor e UI próprios de otimização da distribuição das peças nas chapas (Nesting V3), com redução de desperdício via auto-layout e colocação manual.",
    purpose:
      "Permitir layout de corte interativo (drag/drop, rotação, multi-folha) e exportar PDF, TCN e etiquetas a partir do nesting, sem substituir o pipeline industrial automático Fast/PRO do configurador.",
    howItWorks:
      "As peças vêm da lista de corte do projeto ou de entrada manual. Ao abrir Nesting V3, a estação pode ler o projecto activo no arranque, mas deixa de gravar automaticamente o projecto do editor e de substituir o estado industrial. O nesting calcula a utilização das chapas; o Auto Layout organiza o aproveitamento. Exporta PDF técnico, ficheiros de máquina e etiquetas oficiais. O PDF de nesting mostra a marca Pimo casa no cabeçalho e no rodapé. Acessível no ecrã de nesting ou pela opção de nesting manual na exportação. O nesting dedicado não altera o pipeline industrial Fast/PRO.",
    features: [
      "Canvas SVG 2D com zoom/pan",
      "Drag & drop e rotação 0/90/180/270°",
      "Auto Layout (shelf-packing)",
      "Multi-folha",
      "Lê o projecto activo no arranque sem gravar nem substituir o estado industrial",
      "Export PDF + TCN + etiquetas UEE",
      "Atalhos: R, Delete, +/-, 0, Escape",
    ],
    inputs: [
      "Peças da cutlist do projeto",
      "Peças manuais",
      "Definições de chapa / settings V3",
    ],
    outputs: [
      "Layout de folhas com utilização",
      "PDF de layout",
      "Ficheiros TCN",
      "Etiquetas oficiais",
    ],
    relatedSystemIds: ["pimo-trak", "pimo-industrial", "pimo-drill"],
    relatedFeatureIds: ["nesting-fast-pro", "lista-de-corte", "exportacao-tcn-drill-xml"],
    relatedButtonAreas: ["nesting-v3", "exportacao"],

    statusNotes:
      "Nesting V3 está implementado como sistema próprio. Distinto do nesting Fast/PRO embutido no pipeline de exportação do configurador. Ao abrir /nesting_v3 já não grava automaticamente o projecto do editor nem substitui o estado industrial; pode ler o projecto activo no arranque. Estado «disponível».",
    canonicalPath: "/pt-pt/sistemas-pimo/pimo-nesting/",
  },
  {
    id: "pimo-industrial",
    name: "PIMO INDUSTRIAL",
    menuLabel: "PIMO Industrial",
    route: "/industrial",
    status: "parcial",
    definition:
      "Camada industrial completa da app: hub de estações, operações (CNC, nesting, drill, orlar, montagem, embalagem), operador/supervisor e integrações de fabrico.",
    purpose:
      "Concentrar a visão de fábrica, da entrada do projeto exportado até às estações de produção, com UI industrial partilhada (layout de 3 colunas, station toolbar, ferragens 3D).",
    howItWorks:
      "O hub industrial mostra as estações (armazém, nesting, furação, orlagem, montagem, embalagem e supervisão) e um quadro de peças. As peças do canvas na página principal são demonstração visual. As páginas de Ordens de Trabalho e Supervisor voltam a listar as ordens e tarefas reais; o PIMO TRAK mostra também os tempos reais e o Supervisor deixa de falhar. As páginas ainda em preparação (Eventos, Operações, Qualidade, Retrabalho, Tracking e Definições industriais) indicam claramente que não estão ligadas a dados de produção reais. Liga-se ao PIMO TRAK, ao nesting e à furação.",
    features: [
      "Hub industrial /industrial com peças de demonstração visual",
      "Ordens de Trabalho e Supervisor com ordens e tarefas reais",
      "Tempos reais no PIMO TRAK",
      "Aviso claro nas páginas ainda em preparação (sem dados de produção reais)",
      "Operações por estação (CNC, Nesting, Drill, Orlar, Montagem, Embalagem)",
      "Station toolbar (Mover, Rodar, Snap, Histórico)",
      "Ferragens 3D overlay",
      "Perfis operador / supervisor / quality",
      "Bridge SGPI / arquivo completo",
    ],
    inputs: [
      "Projeto / cutlist exportados",
      "Work orders e estados de operação",
      "Opções industriais da conta e do projeto",
    ],
    outputs: [
      "Vista de estações e operações",
      "Conclusão de operações",
      "Integração com TRAK e exportações",
    ],
    relatedSystemIds: ["pimo-trak", "pimo-nesting", "pimo-drill", "pimo-projetos"],
    relatedFeatureIds: ["modulo-industrial", "pimo-trak", "exportacao-tcn-drill-xml"],
    relatedButtonAreas: ["pimo-trak", "design-industrial", "barra-inferior"],

    statusNotes:
      "Os ecrãs industriais existem; Ordens de Trabalho e Supervisor voltam a listar ordens e tarefas reais, com tempos reais no PIMO TRAK. O hub identifica as peças do canvas como demonstração visual. Páginas ainda em preparação (Eventos, Operações, Qualidade, Retrabalho, Tracking e Definições industriais) avisam que não estão ligadas a dados de produção reais. Estado «parcial».",
    canonicalPath: "/pt-pt/sistemas-pimo/pimo-industrial/",
  },
  {
    id: "pimo-drill",
    name: "PIMO DRILL",
    menuLabel: "PIMO DRILL",
    route: "/industrial/pimo-drill",
    appUrl: "https://pimo.pro/industrial/pimo-drill",
    status: "em-desenvolvimento",
    definition:
      "Sistema próprio de furação (UI 2D/3D) acessível na app para desenhar e trabalhar planos de furação; liga-se ao fluxo TCN / Drill XML.",
    purpose:
      "Oferecer um workspace dedicado de furação (buraco, entalhe, rectângulo, círculo, arco, caminho) separado do configurador 3D, complementar à exportação Drill XML do menu Arquivos CNC.",
    howItWorks:
      "O PIMO DRILL (em pimo.pro, área industrial) oferece barra de ferramentas, painel lateral e vistas 2D/3D. A face de cada furo (face ou espessura) passa a ser considerada na vista 2D/3D. Os rasgos importados aparecem só para leitura no painel e no visualizador 2D; a edição de rasgos ainda não está disponível. Há ligação ao Design industrial e importação KDT XML. A geração de ficheiros de furação a partir do configurador já está disponível em paralelo.",
    features: [
      "Rota e UI acessíveis em pimo.pro",
      "Vistas 2D/3D com face do furo (face ou espessura)",
      "Rasgos importados só para leitura (painel e vista 2D)",
      "Toolbar de ferramentas de furação",
      "Importação de ficheiros KDT XML",
      "Exportação Drill XML via configurador (sistema à parte, disponível)",
    ],
    inputs: [
      "Modelo de peça",
      "Import KDT XML",
      "Cutlist / furos do projeto (via exportação CNC do configurador)",
    ],
    outputs: [
      "Plano de furação no workspace DRILL (em evolução)",
      "Drill XML / TCN via fluxo «Arquivos CNC» do configurador (já disponível)",
    ],
    relatedSystemIds: ["pimo-industrial", "pimo-trak", "pimo-nesting"],
    relatedFeatureIds: ["exportacao-tcn-drill-xml", "modulo-industrial"],
    relatedButtonAreas: ["pimo-drill", "exportacao"],

    statusNotes:
      "Acessível em https://pimo.pro/industrial/pimo-drill. Estado «em desenvolvimento»: face do furo nas vistas 2D/3D; rasgos importados só leitura; edição de rasgos ainda não disponível. A exportação Drill XML do configurador continua disponível.",
    canonicalPath: "/pt-pt/sistemas-pimo/pimo-drill/",
  },
]

export function getSystemById(id) {
  return pimoSystems.find((s) => s.id === id) || null
}
