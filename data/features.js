/**
 * Catálogo de funcionalidades do PIMO Info (fonte de verdade por conceito).
 * Cada feature aponta para a página canónica; guias são how-to, não segunda fonte de factos.
 */

/**
 * @typedef {Object} Feature
 * @property {string} id
 * @property {string} name
 * @property {string} summary
 * @property {'implemented' | 'planned' | 'mixed'} status
 * @property {string} canonicalPath
 * @property {string} [guidePath]
 * @property {string[]} tags
 */

/** @type {Feature[]} */
export const features = [
  {
    id: "configurador-3d",
    name: "Configurador 3D",
    summary:
      "Modelação paramétrica no workspace 3D: voltou o menu radial de definições junto à caixa seleccionada (anel compacto com +, Notas no +, Portas no cartão Abrir, ícone translúcido sem círculo vermelho, posição ancorada que se repõe ao mudar de caixa); pés com mínimo 40 mm, cotas A pés/A corpo/A total, notas do projeto guardadas, caixas novas 600×720×560 mm, posição X/Y/Z em mm e Bloquear/Desbloquear guardado no projeto.",
    status: "implemented",
    canonicalPath: "/pt-pt/funcionalidades/configurador-3d/",
    guidePath: "/pt-pt/guias-utilizador/criar-caixa/",
    tags: ["modelacao", "modulos"],
  },
  {
    id: "materiais",
    name: "Materiais",
    summary:
      "Materiais de carcaça e frentes, incluindo Melamina Branco Mate 19 mm. No seletor rápido de espessura a opção 18 mm saiu. Presets no painel direito só quando o 3D está pronto.",
    status: "implemented",
    canonicalPath: "/pt-pt/funcionalidades/materiais/",
    guidePath: "/pt-pt/guias-utilizador/materiais/",
    tags: ["materiais", "espessura"],
  },
  {
    id: "portas-e-gavetas",
    name: "Portas e Gavetas",
    summary:
      "Frentes com regras industriais. Portas com abertura para cima ou para baixo mantêm a posição no 3D ao editar a altura. Porta dupla Esquerda/direita ou Cima e baixo. Gavetas embutidas na caixa. Dobradiças 2 a 7 ou Automático, com folga de 50 mm aos separadores.",
    status: "implemented",
    canonicalPath: "/pt-pt/funcionalidades/portas-e-gavetas/",
    guidePath: "/pt-pt/guias-utilizador/portas-e-gavetas/",
    tags: ["frentes", "regras", "dobradica"],
  },
  {
    id: "prateleiras",
    name: "Prateleiras",
    summary:
      "Altura editável de cada prateleira. Sem DIVISÓRIO define na ficha de prateleiras; com DIV as alturas exactas e o lado esquerdo/direito ficam no painel DIVISÓRIOS.",
    status: "implemented",
    canonicalPath: "/pt-pt/funcionalidades/prateleiras/",
    guidePath: "/pt-pt/guias-utilizador/criar-caixa/",
    tags: ["prateleiras", "altura", "divisoria"],
  },
  {
    id: "divisorias-e-separadores",
    name: "Divisórias e separadores",
    summary:
      "DIVISÓRIO e SEPARADOR na caixa. Em cada SEPARADOR pode «Inserir caixa nesta secção» (vão por baixo do SEP, ligada ao módulo base, sem pés, acompanha o módulo base). Com DIV, alturas exactas das prateleiras e lado no painel DIVISÓRIOS. SEPARADOR com vão interno exacto e furos que acompanham a profundidade.",
    status: "implemented",
    canonicalPath: "/pt-pt/funcionalidades/divisorias-e-separadores/",
    guidePath: "/pt-pt/guias-utilizador/lista-de-corte/",
    tags: ["divisoria", "separador", "cutlist", "furacao", "prateleiras"],
  },
  {
    id: "lista-de-corte",
    name: "Lista de Corte",
    summary:
      "Cutlist em mm gerada a partir do design 3D. O cabeçalho usa designer e cliente do projeto quando existirem. O SEPARADOR fixo entra com a largura exacta do vão interno; a profundidade de DIV/SEP mantém os furos alinhados na produção.",
    status: "implemented",
    canonicalPath: "/pt-pt/funcionalidades/lista-de-corte/",
    guidePath: "/pt-pt/guias-utilizador/lista-de-corte/",
    tags: ["cutlist", "producao"],
  },
  {
    id: "nesting-fast-pro",
    name: "Nesting Fast/PRO",
    summary: "Layout de corte em chapa: Fast (estimativa) e PRO (otimização).",
    status: "implemented",
    canonicalPath: "/pt-pt/funcionalidades/nesting-fast-pro/",
    guidePath: "/pt-pt/guias-utilizador/nesting-layout-corte/",
    tags: ["nesting", "producao"],
  },
  {
    id: "exportacao-tcn-drill-xml",
    name: "Exportação TCN / Drill XML",
    summary: "Ficheiros industriais `.tcn` e Drill XML via menu Arquivos CNC.",
    status: "implemented",
    canonicalPath: "/pt-pt/funcionalidades/exportacao-tcn-drill-xml/",
    guidePath: "/pt-pt/guias-utilizador/exportacao/",
    tags: ["exportacao", "cnc"],
  },
  {
    id: "pdf-tecnico",
    name: "PDF Técnico",
    summary:
      "Relatório industrial do projeto (lista, materiais, ferragens). Continua disponível à parte do Desenho Técnico (PDF).",
    status: "implemented",
    canonicalPath: "/pt-pt/funcionalidades/pdf-tecnico/",
    guidePath: "/pt-pt/guias-utilizador/exportacao/",
    tags: ["exportacao", "pdf"],
  },
  {
    id: "desenho-tecnico-pdf",
    name: "Desenho Técnico (PDF)",
    summary:
      "Vista de linhas no viewer, PDF A4 com arestas e cotas técnicas, e guia na Ajuda. Não substitui o PDF Técnico industrial.",
    status: "implemented",
    canonicalPath: "/pt-pt/funcionalidades/desenho-tecnico-pdf/",
    guidePath: "/pt-pt/guias-utilizador/desenho-tecnico/",
    tags: ["exportacao", "pdf", "cotas"],
  },
  {
    id: "pimo-trak",
    name: "PIMO-TRAK",
    summary:
      "Etiquetas QR (implementado) e rastreio industrial por peça. As Ordens de Trabalho e o Supervisor voltam a listar ordens e tarefas reais; o PIMO TRAK mostra também tempos reais e o Supervisor deixa de falhar.",
    status: "mixed",
    canonicalPath: "/pt-pt/funcionalidades/pimo-trak/",
    guidePath: "/pt-pt/guias-utilizador/pimo-trak/",
    tags: ["rastreio", "etiquetas"],
  },
  {
    id: "orcamentos",
    name: "Orçamentos",
    summary:
      "Pedido de orçamento a partir do Início ou da exportação (também para visitantes). Se houver demasiados pedidos seguidos, a app pede para tentar mais tarde.",
    status: "implemented",
    canonicalPath: "/pt-pt/funcionalidades/orcamentos/",
    guidePath: "/pt-pt/documentacao-tecnica/orcamentos-p39/",
    tags: ["custos", "pedido"],
  },
  {
    id: "relatorio-final",
    name: "Relatório final",
    summary:
      "Vista de fecho do projeto com geometria 3D, botão Abrir projeto 3D, lista de caixas alinhada às etiquetas, PDF profissional e painéis de produção após a ordem de trabalho.",
    status: "implemented",
    canonicalPath: "/pt-pt/funcionalidades/relatorio-final/",
    tags: ["relatorio", "entrega", "projeto"],
  },

  {
    id: "modulo-industrial",
    name: "Módulo Industrial",
    summary:
      "Camada industrial (estações, ordens de trabalho, documentação). Ordens de Trabalho e Supervisor voltam a listar ordens e tarefas reais; o PIMO TRAK mostra tempos reais. No hub as peças do canvas são demonstração visual; páginas ainda em preparação (Eventos, Operações, Qualidade, Retrabalho, Tracking e Definições industriais) indicam que não estão ligadas a dados de produção reais.",
    status: "mixed",
    canonicalPath: "/pt-pt/funcionalidades/modulo-industrial/",
    guidePath: "/pt-pt/documentacao-tecnica/sistema-industrial/",
    tags: ["industrial"],
  },
  {
    id: "conta-e-acesso",
    name: "Conta e acesso",
    summary:
      "Registo e sessão estável enquanto trabalha: sem pedidos inesperados para voltar a entrar a meio; mantém-se ao recarregar até terminar sessão. Partilhas por convite voltam a criar e abrir sem conta.",
    status: "implemented",
    canonicalPath: "/pt-pt/funcionalidades/conta-e-acesso/",
    guidePath: "/pt-pt/guias-utilizador/gerir-projetos/",
    tags: ["conta", "sessao"],
  },
  {
    id: "definicoes",
    name: "Definições",
    summary:
      "Preferências do utilizador e do projeto no PIMO PRO. O botão de idioma no cabeçalho fica desativado («Tradução em breve»); a interface permanece em português.",
    status: "implemented",
    canonicalPath: "/pt-pt/funcionalidades/definicoes/",
    tags: ["preferencias"],
  },
  {
    id: "ferragens",
    name: "Ferragens",
    summary:
      "Dobradiças, corrediças e conectores gerados a partir da configuração dos módulos.",
    status: "implemented",
    canonicalPath: "/pt-pt/funcionalidades/ferragens/",
    guidePath: "/pt-pt/guias-utilizador/portas-e-gavetas/",
    tags: ["ferragens", "producao"],
  },
  {
    id: "sala-e-ambiente",
    name: "Sala e ambiente",
    summary:
      "Sala 3D no Salão: contorno fechado com cantos em mitre, PIMO Info HUD, cutaway opaco, aberturas estáveis, piso visível em perspectiva, limites ao encolher (X/Y/Z), Bloquear sala desactiva paredes e zonas, acabamentos cosméticos, Enquadrar sala, folgas, portas, colunas, vigas e instalações. Só contextual (fora da lista de corte, CNC e PDF).",
    status: "implemented",
    canonicalPath: "/pt-pt/funcionalidades/sala-e-ambiente/",
    tags: ["sala", "ambiente"],
  },
  {
    id: "pimo-arte",
    name: "PIMO Arte",
    summary:
      "Módulo para criar texto árabe, rectângulos e elipses, gerir visibilidade e bloqueio de camadas, inserir letras da grelha na placa, pré-visualizar (estimativa visual) e exportar produção laser (PDF válido no ZIP, escala nas peças, DXF separados; bloqueia lotes incompletos ou geometria desactualizada após alterar texto). Abre em /arte pelo menu Projetos PIMO, sem exigir login, e fica isolado do editor de mobiliário.",
    status: "implemented",
    canonicalPath: "/pt-pt/funcionalidades/pimo-arte/",
    tags: ["arte", "laser", "texto"],
  },
  {
    id: "modo-foto",
    name: "Modo foto",
    summary:
      "Capturas do projeto 3D e Exportar linhas (PNG) com contornos técnicos de painéis, portas e frentes.",
    status: "implemented",
    canonicalPath: "/pt-pt/funcionalidades/modo-foto/",
    tags: ["apresentacao"],
  },
  {
    id: "remates",
    name: "Remates",
    summary:
      "Acabamentos associados aos módulos, incluindo o tipo Remate Completo. No Salão pode ver a folga até à parede e aplicá-la nos remates existentes.",
    status: "implemented",
    canonicalPath: "/pt-pt/funcionalidades/remates/",
    tags: ["acabamentos"],
  },
]
