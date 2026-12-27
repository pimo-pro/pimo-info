/**
 * Catálogo de botões e controlos do PIMO PRO, em linguagem para quem usa a app.
 * Campos: o que faz (action), onde aparece (location), o que acontece a seguir (effects).
 * Sem caminhos de código nem nomes técnicos de ficheiros.
 */

/**
 * @typedef {Object} UiButton
 * @property {string} id
 * @property {string} label
 * @property {string|null} [iconName]
 * @property {string|null} [icon]
 * @property {string} location
 * @property {string} area
 * @property {string} action
 * @property {string} effects
 * @property {string|null} [shortcut]
 * @property {string[]} featureIds
 */

/** @type {{ id: string, name: string }[]} */
export const buttonAreas = [
  {
    "id": "header",
    "name": "Cabeçalho"
  },
  {
    "id": "navegacao-lateral",
    "name": "Navegação lateral"
  },
  {
    "id": "barra-superior",
    "name": "Barra superior"
  },
  {
    "id": "ferramentas-3d",
    "name": "Ferramentas 3D"
  },
  {
    "id": "paineis-laterais",
    "name": "Painéis laterais"
  },
  {
    "id": "menu-contexto",
    "name": "Menu de contexto"
  },
  {
    "id": "exportacao",
    "name": "Exportação e gravação"
  },
  {
    "id": "barra-inferior",
    "name": "Barra inferior"
  },
  {
    "id": "design-industrial",
    "name": "Design industrial"
  },
  {
    "id": "nesting-v3",
    "name": "Nesting"
  },
  {
    "id": "pimo-drill",
    "name": "PIMO DRILL"
  },
  {
    "id": "pimo-trak",
    "name": "PIMO-TRAK"
  },
  {
    "id": "showroom",
    "name": "Showroom"
  },
  {
    "id": "relatorio-final",
    "name": "Relatório final"
  },
  {
    "id": "atalhos",
    "name": "Atalhos de teclado"
  }
]

/** @type {UiButton[]} */
export const buttons = [
  {
    "id": "kbd-history-h",
    "label": "Abrir/fechar Histórico",
    "iconName": "keyboard",
    "icon": null,
    "shortcut": "H",
    "area": "atalhos",
    "location": "Atalho de teclado (barra inferior)",
    "action": "Abre ou fecha o histórico de alterações.",
    "effects": "Abre/fecha histórico se o foco não estiver num campo editável.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "kbd-multi-select",
    "label": "Adicionar/remover da seleção",
    "iconName": "keyboard",
    "icon": null,
    "shortcut": "Ctrl+Click",
    "area": "atalhos",
    "location": "Atalho de teclado no espaço de trabalho 3D",
    "action": "Adiciona ou remove o objeto da seleção múltipla.",
    "effects": "O ecrã e o projeto atualizam-se conforme a ação.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "kbd-undo",
    "label": "Desfazer",
    "iconName": "keyboard",
    "icon": null,
    "shortcut": "Ctrl+Z",
    "area": "atalhos",
    "location": "Atalho de teclado no espaço de trabalho 3D",
    "action": "Desfaz (a última alteração).",
    "effects": "O projeto volta ao estado anterior.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "kbd-delete",
    "label": "Excluir seleção",
    "iconName": "keyboard",
    "icon": null,
    "shortcut": "Delete / Backspace",
    "area": "atalhos",
    "location": "Atalho de teclado no espaço de trabalho 3D",
    "action": "Remove as caixas ou remates selecionados.",
    "effects": "A seleção no modelo 3D atualiza-se de imediato.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "kbd-alt-help",
    "label": "Mostrar/ocultar ajuda de atalhos",
    "iconName": "keyboard",
    "icon": null,
    "shortcut": "Alt",
    "area": "atalhos",
    "location": "Atalho de teclado no espaço de trabalho 3D",
    "action": "Mostra ou oculta a ajuda de atalhos no ecrã.",
    "effects": "O ecrã e o projeto atualizam-se conforme a ação.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "kbd-arrows",
    "label": "Mover caixa selecionada",
    "iconName": "keyboard",
    "icon": null,
    "shortcut": "Setas",
    "area": "atalhos",
    "location": "Atalho de teclado no espaço de trabalho 3D",
    "action": "Move a caixa selecionada no plano, em passos em milímetros.",
    "effects": "A seleção no modelo 3D atualiza-se de imediato.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "kbd-nesting-esc",
    "label": "Nesting: Limpa seleção/arrasto no Nesting V3.",
    "iconName": "keyboard",
    "icon": null,
    "shortcut": "Escape",
    "area": "atalhos",
    "location": "Atalho de teclado no ecrã de nesting",
    "action": "Limpa seleção/arrasto no Nesting V3.",
    "effects": "O ecrã e o projeto atualizam-se conforme a ação.",
    "featureIds": [
      "nesting-fast-pro"
    ]
  },
  {
    "id": "kbd-nesting-del",
    "label": "Nesting: Remove a peça selecionada.",
    "iconName": "keyboard",
    "icon": null,
    "shortcut": "Delete / Backspace",
    "area": "atalhos",
    "location": "Atalho de teclado no ecrã de nesting",
    "action": "Remove a peça selecionada.",
    "effects": "A seleção no modelo 3D atualiza-se de imediato.",
    "featureIds": [
      "nesting-fast-pro"
    ]
  },
  {
    "id": "kbd-nesting-zoom-reset",
    "label": "Nesting: Repõe zoom/pan.",
    "iconName": "keyboard",
    "icon": null,
    "shortcut": "0",
    "area": "atalhos",
    "location": "Atalho de teclado no ecrã de nesting",
    "action": "Repõe zoom/pan.",
    "effects": "O ecrã e o projeto atualizam-se conforme a ação.",
    "featureIds": [
      "nesting-fast-pro"
    ]
  },
  {
    "id": "kbd-nesting-r",
    "label": "Nesting: Roda a peça selecionada.",
    "iconName": "keyboard",
    "icon": null,
    "shortcut": "R",
    "area": "atalhos",
    "location": "Atalho de teclado no ecrã de nesting",
    "action": "Roda a peça selecionada.",
    "effects": "A seleção no modelo 3D atualiza-se de imediato.",
    "featureIds": [
      "nesting-fast-pro"
    ]
  },
  {
    "id": "kbd-nesting-zoom-in",
    "label": "Nesting: Zoom in.",
    "iconName": "keyboard",
    "icon": null,
    "shortcut": "+ / =",
    "area": "atalhos",
    "location": "Atalho de teclado no ecrã de nesting",
    "action": "Zoom in.",
    "effects": "O ecrã e o projeto atualizam-se conforme a ação.",
    "featureIds": [
      "nesting-fast-pro"
    ]
  },
  {
    "id": "kbd-nesting-zoom-out",
    "label": "Nesting: Zoom out.",
    "iconName": "keyboard",
    "icon": null,
    "shortcut": "-",
    "area": "atalhos",
    "location": "Atalho de teclado no ecrã de nesting",
    "action": "Zoom out.",
    "effects": "O ecrã e o projeto atualizam-se conforme a ação.",
    "featureIds": [
      "nesting-fast-pro"
    ]
  },
  {
    "id": "kbd-redo-y",
    "label": "Refazer",
    "iconName": "keyboard",
    "icon": null,
    "shortcut": "Ctrl+Y",
    "area": "atalhos",
    "location": "Atalho de teclado no espaço de trabalho 3D",
    "action": "Refaz (a alteração desfeita).",
    "effects": "A alteração desfeita volta a aplicar-se.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "kbd-redo-shift-z",
    "label": "Refazer",
    "iconName": "keyboard",
    "icon": null,
    "shortcut": "Ctrl+Shift+Z",
    "area": "atalhos",
    "location": "Atalho de teclado no espaço de trabalho 3D",
    "action": "Refaz (a alteração desfeita).",
    "effects": "A alteração desfeita volta a aplicar-se.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "history-filter-add",
    "label": "Adições",
    "iconName": "undo",
    "icon": null,
    "shortcut": null,
    "area": "barra-inferior",
    "location": "Na barra inferior, painel Histórico",
    "action": "Filtra o histórico para «Adições».",
    "effects": "Filtra entradas do histórico de alterações.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "history-filter-height",
    "label": "Alterações de altura",
    "iconName": "undo",
    "icon": null,
    "shortcut": null,
    "area": "barra-inferior",
    "location": "Na barra inferior, painel Histórico",
    "action": "Filtra o histórico para «Alterações de altura».",
    "effects": "Filtra entradas do histórico de alterações.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "hub-industriais-chapasReal",
    "label": "Chapas Real",
    "iconName": "adminChecklist",
    "icon": null,
    "shortcut": null,
    "area": "barra-inferior",
    "location": "Na barra inferior, área Industriais",
    "action": "Mostra o separador «Chapas Real» no hub Industriais.",
    "effects": "Altera o conteúdo do painel industrial inferior.",
    "featureIds": [
      "lista-de-corte",
      "modulo-industrial"
    ]
  },
  {
    "id": "bottom-componentes",
    "label": "componentes",
    "iconName": "grid",
    "icon": null,
    "shortcut": null,
    "area": "barra-inferior",
    "location": "Na barra inferior do ecrã",
    "action": "Abre o menu de componentes (peças e painéis).",
    "effects": "O ecrã e o projeto atualizam-se conforme a ação.",
    "featureIds": [
      "lista-de-corte",
      "configurador-3d"
    ]
  },
  {
    "id": "hub-industriais-consumoMateriais",
    "label": "Consumo Materiais",
    "iconName": "adminChecklist",
    "icon": null,
    "shortcut": null,
    "area": "barra-inferior",
    "location": "Na barra inferior, área Industriais",
    "action": "Mostra o separador «Consumo Materiais» no hub Industriais.",
    "effects": "Altera o conteúdo do painel industrial inferior.",
    "featureIds": [
      "lista-de-corte",
      "modulo-industrial"
    ]
  },
  {
    "id": "hub-financeiro-editar",
    "label": "Editar",
    "iconName": "adminChart",
    "icon": null,
    "shortcut": null,
    "area": "barra-inferior",
    "location": "Na barra inferior, área Financeiro",
    "action": "Mostra o separador «Editar» no hub Financeiro.",
    "effects": "Visível apenas para admin.",
    "featureIds": [
      "orcamentos"
    ]
  },
  {
    "id": "hub-enviar-fabrica-btn",
    "label": "Enviar ordem para fábrica",
    "iconName": "send",
    "icon": null,
    "shortcut": null,
    "area": "barra-inferior",
    "location": "Na barra inferior, área Industriais (Enviar para Fábrica)",
    "action": "Envia a ordem industrial para a fábrica.",
    "effects": "Depende de artefactos industriais válidos / PIMO-TRAK.",
    "featureIds": [
      "pimo-trak",
      "modulo-industrial"
    ]
  },
  {
    "id": "hub-industriais-enviarFabrica",
    "label": "Enviar para Fábrica",
    "iconName": "adminChecklist",
    "icon": null,
    "shortcut": null,
    "area": "barra-inferior",
    "location": "Na barra inferior, área Industriais",
    "action": "Mostra o separador «Enviar para Fábrica» no hub Industriais.",
    "effects": "Altera o conteúdo do painel industrial inferior.",
    "featureIds": [
      "lista-de-corte",
      "modulo-industrial"
    ]
  },
  {
    "id": "hub-industriais-ferragensTotais",
    "label": "Ferragens Totais",
    "iconName": "adminChecklist",
    "icon": null,
    "shortcut": null,
    "area": "barra-inferior",
    "location": "Na barra inferior, área Industriais",
    "action": "Mostra o separador «Ferragens Totais» no hub Industriais.",
    "effects": "Altera o conteúdo do painel industrial inferior.",
    "featureIds": [
      "lista-de-corte",
      "modulo-industrial"
    ]
  },
  {
    "id": "bottom-financeiro",
    "label": "Financeiro",
    "iconName": "finance",
    "icon": null,
    "shortcut": null,
    "area": "barra-inferior",
    "location": "Na barra inferior do ecrã",
    "action": "Abre/fecha o hub Financeiro (orçamento/peças).",
    "effects": "O painel ou menu correspondente abre ou fecha.",
    "featureIds": [
      "orcamentos"
    ]
  },
  {
    "id": "hub-financeiro-pecas",
    "label": "Financeiro peças",
    "iconName": "adminChart",
    "icon": null,
    "shortcut": null,
    "area": "barra-inferior",
    "location": "Na barra inferior, área Financeiro",
    "action": "Mostra o separador «Financeiro peças» no hub Financeiro.",
    "effects": "Altera o painel financeiro.",
    "featureIds": [
      "orcamentos"
    ]
  },
  {
    "id": "bottom-historico",
    "label": "Histórico",
    "iconName": "undo",
    "icon": null,
    "shortcut": null,
    "area": "barra-inferior",
    "location": "Na barra inferior do ecrã",
    "action": "Abre o painel de histórico de alterações.",
    "effects": "O ecrã e o projeto atualizam-se conforme a ação.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "bottom-industriais",
    "label": "Industriais",
    "iconName": "industrial",
    "icon": null,
    "shortcut": null,
    "area": "barra-inferior",
    "location": "Na barra inferior do ecrã",
    "action": "Abre/fecha o hub Industriais (peças, chapas, envio fábrica).",
    "effects": "O painel ou menu correspondente abre ou fecha.",
    "featureIds": [
      "lista-de-corte",
      "modulo-industrial"
    ]
  },
  {
    "id": "history-filter-move",
    "label": "Movimentações",
    "iconName": "undo",
    "icon": null,
    "shortcut": null,
    "area": "barra-inferior",
    "location": "Na barra inferior, painel Histórico",
    "action": "Filtra o histórico para «Movimentações».",
    "effects": "Filtra entradas do histórico de alterações.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "hub-industriais-resumoIndustriais",
    "label": "Observações Industriais",
    "iconName": "adminChecklist",
    "icon": null,
    "shortcut": null,
    "area": "barra-inferior",
    "location": "Na barra inferior, área Industriais",
    "action": "Mostra o separador «Observações Industriais» no hub Industriais.",
    "effects": "Altera o conteúdo do painel industrial inferior.",
    "featureIds": [
      "lista-de-corte",
      "modulo-industrial"
    ]
  },
  {
    "id": "bottom-operacoes",
    "label": "Operações",
    "iconName": "operations",
    "icon": null,
    "shortcut": null,
    "area": "barra-inferior",
    "location": "Na barra inferior do ecrã",
    "action": "Abre/fecha o hub Operações industriais.",
    "effects": "O painel ou menu correspondente abre ou fecha.",
    "featureIds": [
      "pimo-trak",
      "modulo-industrial"
    ]
  },
  {
    "id": "history-filter-other",
    "label": "Outras ações",
    "iconName": "undo",
    "icon": null,
    "shortcut": null,
    "area": "barra-inferior",
    "location": "Na barra inferior, painel Histórico",
    "action": "Filtra o histórico para «Outras ações».",
    "effects": "Filtra entradas do histórico de alterações.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "hub-financeiro-unificado",
    "label": "Painel Unificado",
    "iconName": "adminChart",
    "icon": null,
    "shortcut": null,
    "area": "barra-inferior",
    "location": "Na barra inferior, área Financeiro",
    "action": "Mostra o separador «Painel Unificado» no hub Financeiro.",
    "effects": "Altera o painel financeiro.",
    "featureIds": [
      "orcamentos"
    ]
  },
  {
    "id": "hub-industriais-pecasTotais",
    "label": "Peças Totais",
    "iconName": "adminChecklist",
    "icon": null,
    "shortcut": null,
    "area": "barra-inferior",
    "location": "Na barra inferior, área Industriais",
    "action": "Mostra o separador «Peças Totais» no hub Industriais.",
    "effects": "Altera o conteúdo do painel industrial inferior.",
    "featureIds": [
      "lista-de-corte",
      "modulo-industrial"
    ]
  },
  {
    "id": "history-filter-resize",
    "label": "Redimensionamentos",
    "iconName": "undo",
    "icon": null,
    "shortcut": null,
    "area": "barra-inferior",
    "location": "Na barra inferior, painel Histórico",
    "action": "Filtra o histórico para «Redimensionamentos».",
    "effects": "Filtra entradas do histórico de alterações.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "history-filter-remove",
    "label": "Remoções",
    "iconName": "undo",
    "icon": null,
    "shortcut": null,
    "area": "barra-inferior",
    "location": "Na barra inferior, painel Histórico",
    "action": "Filtra o histórico para «Remoções».",
    "effects": "Filtra entradas do histórico de alterações.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "history-filter-all",
    "label": "Todas as ações",
    "iconName": "undo",
    "icon": null,
    "shortcut": null,
    "area": "barra-inferior",
    "location": "Na barra inferior, painel Histórico",
    "action": "Filtra o histórico para «Todas as ações».",
    "effects": "Filtra entradas do histórico de alterações.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "utt-rotate-90",
    "label": "90° direita",
    "iconName": "displayCheck",
    "icon": null,
    "shortcut": null,
    "area": "barra-superior",
    "location": "Na barra superior, opções de visualização e rotação",
    "action": "Adiciona π/2 à rotação Y da caixa ou remate selecionado.",
    "effects": "A seleção no modelo 3D atualiza-se de imediato.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "utt-lock-collision",
    "label": "Bloquear / Desbloquear",
    "iconName": "lock3D",
    "icon": null,
    "shortcut": null,
    "area": "barra-superior",
    "location": "Na toolbar 3D da página inicial",
    "action": "Alterna Desbloquear e Bloquear na toolbar 3D.",
    "effects": "O estado fica guardado no projeto e mantém-se depois de recarregar a página.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "caixa-posicao-xyz",
    "label": "Posição X, Y e Z",
    "iconName": "furniture",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "Na página inicial, Dimensões da caixa (caixa selecionada)",
    "action": "Define a posição da caixa em milímetros nos eixos X, Y e Z.",
    "effects": "A caixa selecionada coloca-se com precisão nos valores indicados.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "utt-display-quality",
    "label": "Configurações de Qualidade de Exibição",
    "iconName": "displayMenu",
    "icon": null,
    "shortcut": null,
    "area": "barra-superior",
    "location": "Na barra superior do espaço de trabalho 3D",
    "action": "Abre presets de qualidade (Baixa / Média / Alta).",
    "effects": "O ecrã e o projeto atualizam-se conforme a ação.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "confirm-descartar-novo",
    "label": "Descartar e criar novo",
    "iconName": "adminDocs",
    "icon": null,
    "shortcut": null,
    "area": "barra-superior",
    "location": "Na janela de confirmação de novo projeto",
    "action": "Descarta alterações locais e inicia um projeto novo neste browser.",
    "effects": "O trabalho local atual é descartado. Os projetos guardados na conta mantêm-se.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "confirm-cancelar-novo",
    "label": "Cancelar",
    "iconName": "adminDocs",
    "icon": null,
    "shortcut": "Escape",
    "area": "barra-superior",
    "location": "Na janela de confirmação de novo projeto",
    "action": "Fecha a confirmação sem criar projeto novo.",
    "effects": "Mantém o trabalho atual. Escape faz o mesmo.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "toolbar-desfazer",
    "label": "DESFAZER",
    "iconName": "undo",
    "icon": null,
    "shortcut": "Ctrl+Z",
    "area": "barra-superior",
    "location": "No topo, ações de projeto",
    "action": "Desfaz a última alteração do projeto (a última alteração).",
    "effects": "Desfazer (Ctrl+Z).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "utt-industrial-design",
    "label": "Design Industrial",
    "iconName": "industrialDesign",
    "icon": null,
    "shortcut": null,
    "area": "barra-superior",
    "location": "Na barra superior do espaço de trabalho 3D",
    "action": "Ativa/desativa o workspace de Design Industrial e o painel associado.",
    "effects": "O ecrã e o projeto atualizam-se conforme a ação.",
    "featureIds": [
      "modulo-industrial"
    ]
  },
  {
    "id": "utt-desenho-tecnico",
    "label": "Desenho Técnico",
    "iconName": "blueprint",
    "icon": null,
    "shortcut": null,
    "area": "barra-superior",
    "location": "Na barra superior do espaço de trabalho 3D, a seguir a Design Industrial",
    "action": "Alterna a vista de linhas técnicas do mobiliário no mesmo viewer.",
    "effects": "Mostra ou oculta contornos técnicos no ecrã sem alterar o projeto. Útil para rever arestas antes de exportar o PDF.",
    "featureIds": [
      "desenho-tecnico-pdf",
      "configurador-3d"
    ]
  },
  {
    "id": "toolbar-enviar",
    "label": "ENVIAR",
    "iconName": "send",
    "icon": null,
    "shortcut": null,
    "area": "barra-superior",
    "location": "No topo, ações de projeto",
    "action": "Abre o fluxo de envio de pacote do projeto.",
    "effects": "Enviar pacote.",
    "featureIds": [
      "pdf-tecnico"
    ]
  },
  {
    "id": "utt-hide-all-panels",
    "label": "Esconder todos os painéis",
    "iconName": "displayCheck",
    "icon": null,
    "shortcut": null,
    "area": "barra-superior",
    "location": "Na barra superior, opções de visualização e rotação",
    "action": "Mostra ou oculta todos os painéis na vista.",
    "effects": "O ecrã e o projeto atualizam-se conforme a ação.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "utt-exploded",
    "label": "Exploded View",
    "iconName": "exploded",
    "icon": null,
    "shortcut": null,
    "area": "barra-superior",
    "location": "Na barra superior do espaço de trabalho 3D",
    "action": "Abre controlos de vista explodida (ativar + intensidade).",
    "effects": "O ecrã e o projeto atualizam-se conforme a ação.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "confirm-guardar-novo",
    "label": "Guardar e criar novo",
    "iconName": "adminDocs",
    "icon": null,
    "shortcut": null,
    "area": "barra-superior",
    "location": "Na janela de confirmação de novo projeto",
    "action": "Guarda o projeto atual e inicia um projeto novo neste browser.",
    "effects": "O projeto atual fica guardado. Depois abre um projeto novo local.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "utt-highlight",
    "label": "Highlight",
    "iconName": "highlight",
    "icon": null,
    "shortcut": null,
    "area": "barra-superior",
    "location": "Na barra superior do espaço de trabalho 3D",
    "action": "Alterna highlight de seleção no viewer.",
    "effects": "O ecrã e o projeto atualizam-se conforme a ação.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "utt-dimensions",
    "label": "Medidas do Conjunto",
    "iconName": "dimensions",
    "icon": null,
    "shortcut": null,
    "area": "barra-superior",
    "location": "Na barra superior do espaço de trabalho 3D",
    "action": "Alterna as cotas de medidas do conjunto no ecrã.",
    "effects": "As cotas ficam legíveis e estáveis ao aproximar ou afastar a câmara (escala corrigida). Não altera o projeto.",
    "featureIds": [
      "configurador-3d",
      "desenho-tecnico-pdf"
    ]
  },
  {
    "id": "utt-show-panel-edges",
    "label": "Mostrar arestas dos painéis",
    "iconName": "displayCheck",
    "icon": null,
    "shortcut": null,
    "area": "barra-superior",
    "location": "Na barra superior, opções de visualização e rotação",
    "action": "Mostra ou oculta as arestas dos painéis.",
    "effects": "O ecrã e o projeto atualizam-se conforme a ação.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "toolbar-novo",
    "label": "NOVO",
    "iconName": "adminDocs",
    "icon": null,
    "shortcut": null,
    "area": "barra-superior",
    "location": "No topo, ações de projeto",
    "action": "Limpa o trabalho local neste browser e inicia um projeto novo.",
    "effects": "Só afeta o trabalho local. Os projetos guardados na conta mantêm-se.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "utt-pieces-visibility",
    "label": "Peças / painéis (visibilidade)",
    "iconName": "pieces",
    "icon": null,
    "shortcut": null,
    "area": "barra-superior",
    "location": "Na barra superior do espaço de trabalho 3D",
    "action": "Abre o menu de opções de visualização de peças/painéis.",
    "effects": "O ecrã e o projeto atualizam-se conforme a ação.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "toolbar-photo",
    "label": "PHOTO",
    "iconName": "photoMode",
    "icon": null,
    "shortcut": null,
    "area": "barra-superior",
    "location": "No topo, ações de projeto",
    "action": "Alterna o painel Photo Mode e.",
    "effects": "Photo Mode.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "toolbar-projeto",
    "label": "PROJETO",
    "iconName": "projects",
    "icon": null,
    "shortcut": null,
    "area": "barra-superior",
    "location": "No topo, ações de projeto",
    "action": "Abre a janela de projetos guardados.",
    "effects": "A janela cabe no ecrã, com botões sempre visíveis. Escape fecha a janela.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "display-quality-alta",
    "label": "Qualidade: Alta",
    "iconName": "displayCheck",
    "icon": null,
    "shortcut": null,
    "area": "barra-superior",
    "location": "No menu Qualidade de Exibição (barra superior)",
    "action": "Aplica o preset de qualidade «Alta» (Bloom e reflexos moderados).",
    "effects": "Bloom e reflexos moderados.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "display-quality-baixa",
    "label": "Qualidade: Baixa",
    "iconName": "displayCheck",
    "icon": null,
    "shortcut": null,
    "area": "barra-superior",
    "location": "No menu Qualidade de Exibição (barra superior)",
    "action": "Aplica o preset de qualidade «Baixa» (Luz simples, sem efeitos).",
    "effects": "Luz simples, sem efeitos.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "display-quality-media",
    "label": "Qualidade: Média",
    "iconName": "displayCheck",
    "icon": null,
    "shortcut": null,
    "area": "barra-superior",
    "location": "No menu Qualidade de Exibição (barra superior)",
    "action": "Aplica o preset de qualidade «Média» (Bloom leve).",
    "effects": "Bloom leve.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "toolbar-refazer",
    "label": "REFAZER",
    "iconName": "redo",
    "icon": null,
    "shortcut": "Ctrl+Shift+Z / Ctrl+Y",
    "area": "barra-superior",
    "location": "No topo, ações de projeto",
    "action": "Refaz a alteração desfeita (a alteração desfeita).",
    "effects": "Refazer (Ctrl+Shift+Z).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "utt-reflections",
    "label": "Reflexos dinâmicos (probe)",
    "iconName": "displayCheck",
    "icon": null,
    "shortcut": null,
    "area": "barra-superior",
    "location": "Na barra superior, opções de visualização e rotação",
    "action": "Ativa ou desativa reflexos na vista.",
    "effects": "O ecrã e o projeto atualizam-se conforme a ação.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "utt-ruler",
    "label": "Régua",
    "iconName": "ruler",
    "icon": null,
    "shortcut": null,
    "area": "barra-superior",
    "location": "Na barra superior do espaço de trabalho 3D",
    "action": "Alterna a régua no viewer.",
    "effects": "O ecrã e o projeto atualizam-se conforme a ação.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "toolbar-reset-camera",
    "label": "RESET",
    "iconName": "resetCamera",
    "icon": null,
    "shortcut": null,
    "area": "barra-superior",
    "location": "No topo, ações de projeto",
    "action": "Repõe a câmara na vista frontal centralizada.",
    "effects": "Repõe a vista frontal centralizada da câmara.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "utt-room",
    "label": "Salão, configurar sala",
    "iconName": "room",
    "icon": null,
    "shortcut": null,
    "area": "navegacao-lateral",
    "location": "Na barra de ícones à esquerda do espaço de trabalho 3D",
    "action": "Abre/fecha o cartão Salão de configuração da sala.",
    "effects": "Abre o cartão limpo (ajuda com ?, fechar com ×) com formas em cartões compactos, contorno fechado com cantos em mitre, PIMO Info HUD com medidas, cutaway opaco, cotas, acabamentos, Enquadrar sala, folgas, portas, colunas, vigas e marcadores.",
    "featureIds": [
      "sala-e-ambiente",
      "configurador-3d"
    ]
  },
  {
    "id": "utt-salvar-gerar",
    "label": "Salvar e Gerar Design",
    "iconName": "send",
    "icon": null,
    "shortcut": null,
    "area": "barra-superior",
    "location": "Na barra superior do espaço de trabalho 3D",
    "action": "Guarda o projeto e abre a janela Salvar e Gerar Design, onde gera PDFs, listas, ficheiros de máquina e o arquivo completo.",
    "effects": "Fica disponível o menu de exportação, incluindo Desenho Técnico (PDF) e PDF Técnico.",
    "featureIds": [
      "exportacao-tcn-drill-xml",
      "pdf-tecnico",
      "lista-de-corte",
      "nesting-fast-pro",
      "desenho-tecnico-pdf"
    ]
  },
  {
    "id": "utt-camera-views",
    "label": "Selecionar vista da câmara",
    "iconName": "camera",
    "icon": null,
    "shortcut": null,
    "area": "barra-superior",
    "location": "Na barra superior do espaço de trabalho 3D",
    "action": "Abre o menu de vistas da câmara em português (superior, inferior, frontal, traseira, laterais, isométrica).",
    "effects": "Com sala activa, as vistas preferem enquadrar a sala e as caixas.",
    "featureIds": [
      "configurador-3d",
      "sala-e-ambiente"
    ]
  },
  {
    "id": "utt-ver-pecas",
    "label": "Ver Peças / Ocultar peças individuais",
    "iconName": "pieces",
    "icon": null,
    "shortcut": null,
    "area": "barra-superior",
    "location": "Na barra superior, opções de visualização e rotação",
    "action": "Alterna.",
    "effects": "O ecrã e o projeto atualizam-se conforme a ação.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "camera-view-front",
    "label": "Vista frontal",
    "iconName": "camera",
    "icon": null,
    "shortcut": null,
    "area": "barra-superior",
    "location": "No menu de vistas da câmara (barra superior)",
    "action": "Define a vista da câmara para a frente.",
    "effects": "Altera a orientação da câmara no viewer 3D.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "camera-view-bottom",
    "label": "Vista inferior",
    "iconName": "camera",
    "icon": null,
    "shortcut": null,
    "area": "barra-superior",
    "location": "No menu de vistas da câmara (barra superior)",
    "action": "Define a vista da câmara de baixo para cima.",
    "effects": "Altera a orientação da câmara no viewer 3D.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "camera-view-isometric",
    "label": "Vista isométrica (3D)",
    "iconName": "camera",
    "icon": null,
    "shortcut": null,
    "area": "barra-superior",
    "location": "No menu de vistas da câmara (barra superior)",
    "action": "Define a vista isométrica 3D da câmara.",
    "effects": "Altera a orientação da câmara no viewer 3D. O botão Enquadrar sala usa esta vista.",
    "featureIds": [
      "configurador-3d",
      "sala-e-ambiente"
    ]
  },
  {
    "id": "camera-view-right",
    "label": "Vista lateral direita",
    "iconName": "camera",
    "icon": null,
    "shortcut": null,
    "area": "barra-superior",
    "location": "No menu de vistas da câmara (barra superior)",
    "action": "Define a vista da câmara pelo lado direito.",
    "effects": "Altera a orientação da câmara no viewer 3D.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "camera-view-left",
    "label": "Vista lateral esquerda",
    "iconName": "camera",
    "icon": null,
    "shortcut": null,
    "area": "barra-superior",
    "location": "No menu de vistas da câmara (barra superior)",
    "action": "Define a vista da câmara pelo lado esquerdo.",
    "effects": "Altera a orientação da câmara no viewer 3D.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "camera-view-top",
    "label": "Vista superior (planta)",
    "iconName": "camera",
    "icon": null,
    "shortcut": null,
    "area": "barra-superior",
    "location": "No menu de vistas da câmara (barra superior)",
    "action": "Define a vista da câmara em planta (de cima).",
    "effects": "Altera a orientação da câmara no viewer 3D.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "camera-view-back",
    "label": "Vista traseira",
    "iconName": "camera",
    "icon": null,
    "shortcut": null,
    "area": "barra-superior",
    "location": "No menu de vistas da câmara (barra superior)",
    "action": "Define a vista da câmara pela traseira.",
    "effects": "Altera a orientação da câmara no viewer 3D.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "industrial-cavilha-10x40",
    "label": "Cavilha 10×40",
    "iconName": "adminScrew",
    "icon": null,
    "shortcut": null,
    "area": "design-industrial",
    "location": "No painel Design industrial",
    "action": "Cria furação de cavilha Ø10×30 na espessura e Ø10×13 na peça oposta (tooltip verificado no código).",
    "effects": "Adiciona operação de cavilha no design industrial.",
    "featureIds": [
      "modulo-industrial",
      "exportacao-tcn-drill-xml"
    ]
  },
  {
    "id": "industrial-design-close",
    "label": "Fechar",
    "iconName": "close",
    "icon": null,
    "shortcut": null,
    "area": "design-industrial",
    "location": "No painel Design industrial",
    "action": "Fecha o painel Industrial de Design.",
    "effects": "Define a false.",
    "featureIds": [
      "modulo-industrial"
    ]
  },
  {
    "id": "export-analise-completo",
    "label": "Análise arquivo completo",
    "iconName": "adminChecklist",
    "icon": null,
    "shortcut": null,
    "area": "exportacao",
    "location": "Na janela «Salvar e Gerar Design»",
    "action": "Publica o projeto na análise industrial online e navega para o índice (flag).",
    "effects": "O ecrã e o projeto atualizam-se conforme a ação.",
    "featureIds": [
      "modulo-industrial"
    ]
  },
  {
    "id": "export-unificado",
    "label": "Arquivo Unificado",
    "iconName": "adminFolder",
    "icon": null,
    "shortcut": null,
    "area": "exportacao",
    "location": "Na janela «Salvar e Gerar Design»",
    "action": "Gera o arquivo unificado.",
    "effects": "Requer pelo menos uma caixa no projeto (exceto ações finais de download/orçamento).",
    "featureIds": [
      "exportacao-tcn-drill-xml",
      "pdf-tecnico"
    ]
  },
  {
    "id": "export-arquivos-cnc",
    "label": "Arquivos CNC",
    "iconName": "adminTools",
    "icon": null,
    "shortcut": null,
    "area": "exportacao",
    "location": "Na janela «Salvar e Gerar Design»",
    "action": "Gera ficheiros CNC e Drill XML.",
    "effects": "Requer pelo menos uma caixa no projeto (exceto ações finais de download/orçamento).",
    "featureIds": [
      "exportacao-tcn-drill-xml"
    ]
  },
  {
    "id": "export-capturar-foto",
    "label": "Capturar agora",
    "iconName": "camera",
    "icon": null,
    "shortcut": null,
    "area": "exportacao",
    "location": "Na janela «Salvar e Gerar Design»",
    "action": "Captura imagem do viewer para o pacote de envio.",
    "effects": "O ecrã e o projeto atualizam-se conforme a ação.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "export-cutlist",
    "label": "Cutlist",
    "iconName": "adminChecklist",
    "icon": null,
    "shortcut": null,
    "area": "exportacao",
    "location": "Na janela «Salvar e Gerar Design»",
    "action": "Gera a lista de corte / cutlist.",
    "effects": "Requer pelo menos uma caixa no projeto (exceto ações finais de download/orçamento).",
    "featureIds": [
      "lista-de-corte"
    ]
  },
  {
    "id": "export-ambos",
    "label": "Cutlist + PDF + Unificado",
    "iconName": "adminArchive",
    "icon": null,
    "shortcut": null,
    "area": "exportacao",
    "location": "Na janela «Salvar e Gerar Design»",
    "action": "Gera cutlist, PDF técnico e arquivo unificado.",
    "effects": "Requer pelo menos uma caixa no projeto (exceto ações finais de download/orçamento).",
    "featureIds": [
      "lista-de-corte",
      "pdf-tecnico"
    ]
  },
  {
    "id": "export-download-json",
    "label": "Download local (JSON)",
    "iconName": "adminSave",
    "icon": null,
    "shortcut": null,
    "area": "exportacao",
    "location": "Na janela «Salvar e Gerar Design»",
    "action": "Descarrega o pacote/projeto em JSON localmente.",
    "effects": "Requer pelo menos uma caixa no projeto (exceto ações finais de download/orçamento).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "export-email",
    "label": "Email",
    "iconName": "send",
    "icon": null,
    "shortcut": null,
    "area": "exportacao",
    "location": "Na janela «Salvar e Gerar Design»",
    "action": "Selecciona método de envio Email no pacote.",
    "effects": "A seleção no modelo 3D atualiza-se de imediato.",
    "featureIds": [
      "pdf-tecnico"
    ]
  },
  {
    "id": "export-etiquetas",
    "label": "Etiquetas (UEE v5)",
    "iconName": "adminTag",
    "icon": null,
    "shortcut": null,
    "area": "exportacao",
    "location": "Na janela «Salvar e Gerar Design»",
    "action": "Gera etiquetas UEE v5.",
    "effects": "Requer pelo menos uma caixa no projeto (exceto ações finais de download/orçamento).",
    "featureIds": [
      "lista-de-corte",
      "pimo-trak"
    ]
  },
  {
    "id": "export-ferragens",
    "label": "Ferragens Industriais",
    "iconName": "adminTools",
    "icon": null,
    "shortcut": null,
    "area": "exportacao",
    "location": "Na janela «Salvar e Gerar Design»",
    "action": "Gera relatório de ferragens industriais.",
    "effects": "Requer pelo menos uma caixa no projeto (exceto ações finais de download/orçamento).",
    "featureIds": [
      "lista-de-corte"
    ]
  },
  {
    "id": "export-ferragens-xlsx",
    "label": "Ferragens XLSX",
    "iconName": "adminChecklist",
    "icon": null,
    "shortcut": null,
    "area": "exportacao",
    "location": "Na janela «Salvar e Gerar Design»",
    "action": "Exporta ferragens em XLSX.",
    "effects": "Requer pelo menos uma caixa no projeto (exceto ações finais de download/orçamento).",
    "featureIds": [
      "lista-de-corte"
    ]
  },
  {
    "id": "export-arquivo-completo",
    "label": "Gerar arquivo completo",
    "iconName": "adminFolder",
    "icon": null,
    "shortcut": null,
    "area": "exportacao",
    "location": "Na janela «Salvar e Gerar Design»",
    "action": "Gera o pacote ZIP completo do projeto para produção e arquivo.",
    "effects": "O ZIP inclui por omissão o Desenho Técnico (PDF) com vistas e cotas, além do PDF Técnico industrial, lista de corte, etiquetas, layouts e ficheiros de máquina quando aplicável.",
    "featureIds": [
      "exportacao-tcn-drill-xml",
      "pdf-tecnico",
      "lista-de-corte",
      "desenho-tecnico-pdf"
    ]
  },
  {
    "id": "export-layout-manual",
    "label": "Layout de Corte manual",
    "iconName": "grid",
    "icon": null,
    "shortcut": null,
    "area": "exportacao",
    "location": "Na janela «Salvar e Gerar Design»",
    "action": "Gera layout de corte manual.",
    "effects": "Requer pelo menos uma caixa no projeto (exceto ações finais de download/orçamento).",
    "featureIds": [
      "nesting-fast-pro"
    ]
  },
  {
    "id": "export-layout-pro",
    "label": "Layout de Corte PRO",
    "iconName": "blueprint",
    "icon": null,
    "shortcut": null,
    "area": "exportacao",
    "location": "Na janela «Salvar e Gerar Design»",
    "action": "Gera layout de corte PRO.",
    "effects": "Requer pelo menos uma caixa no projeto (exceto ações finais de download/orçamento).",
    "featureIds": [
      "nesting-fast-pro"
    ]
  },
  {
    "id": "export-marcar-lidos",
    "label": "Marcar lidos",
    "iconName": "check",
    "icon": null,
    "shortcut": null,
    "area": "exportacao",
    "location": "Na janela «Salvar e Gerar Design»",
    "action": "Marca avisos do painel de exportação como lidos.",
    "effects": "O ficheiro ou relatório fica pronto para descarregar ou enviar.",
    "featureIds": [
      "exportacao-tcn-drill-xml"
    ]
  },
  {
    "id": "export-nesting-v3",
    "label": "Nesting V3 (Manual)",
    "iconName": "grid",
    "icon": null,
    "shortcut": null,
    "area": "exportacao",
    "location": "Na janela «Salvar e Gerar Design»",
    "action": "Fecha a bolha e abre Nesting V3 manual.",
    "effects": "Requer pelo menos uma caixa no projeto (exceto ações finais de download/orçamento).",
    "featureIds": [
      "nesting-fast-pro"
    ]
  },
  {
    "id": "export-pdf-tecnico",
    "label": "PDF Técnico",
    "iconName": "adminDocs",
    "icon": null,
    "shortcut": null,
    "area": "exportacao",
    "location": "Na janela «Salvar e Gerar Design»",
    "action": "Gera o PDF Técnico industrial do projeto (lista, materiais, ferragens e resumo).",
    "effects": "Descarrega o relatório industrial. Continua disponível à parte do Desenho Técnico (PDF). Se falhar, surge o aviso «Erro ao gerar PDF técnico.»",
    "featureIds": [
      "pdf-tecnico"
    ]
  },
  {
    "id": "export-pedir-orcamento",
    "label": "Salvar e pedir orçamento",
    "iconName": "send",
    "icon": null,
    "shortcut": null,
    "area": "exportacao",
    "location": "Na janela «Salvar e Gerar Design»",
    "action": "Guarda o projeto e abre o pedido de orçamento a partir da exportação.",
    "effects": "O pedido inclui contacto, projeto, módulos e notas. Não calcula preço automático: a equipa confirma os valores na resposta. Abrir o pedido não inicia fabrico.",
    "featureIds": [
      "orcamentos"
    ]
  },
  {
    "id": "export-secoes-pdfs",
    "label": "Secções Industriais (4 PDFs)",
    "iconName": "adminChecklist",
    "icon": null,
    "shortcut": null,
    "area": "exportacao",
    "location": "Na janela «Salvar e Gerar Design»",
    "action": "Gera os 4 PDFs das secções industriais.",
    "effects": "Requer pelo menos uma caixa no projeto (exceto ações finais de download/orçamento).",
    "featureIds": [
      "modulo-industrial",
      "pdf-tecnico"
    ]
  },
  {
    "id": "export-whatsapp",
    "label": "WhatsApp",
    "iconName": "send",
    "icon": null,
    "shortcut": null,
    "area": "exportacao",
    "location": "Na janela «Salvar e Gerar Design»",
    "action": "Selecciona método de envio WhatsApp no pacote.",
    "effects": "A seleção no modelo 3D atualiza-se de imediato.",
    "featureIds": [
      "pdf-tecnico"
    ]
  },
  {
    "id": "tool-3d-scale",
    "label": "Escalar",
    "iconName": "scale",
    "icon": null,
    "shortcut": null,
    "area": "ferramentas-3d",
    "location": "Na barra superior, ferramentas 3D",
    "action": "Ativa a ferramenta 3D «Escalar» (evento).",
    "effects": "Disponível para modelos GLB/externos não industriais e não bloqueados.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "tool-3d-move",
    "label": "Mover",
    "iconName": "move",
    "icon": null,
    "shortcut": "M",
    "area": "ferramentas-3d",
    "location": "Na barra superior, ferramentas 3D",
    "action": "Ativa a ferramenta 3D «Mover» e o gizmo de translação (incluindo a seta Y).",
    "effects": "Move no plano e em altura. A seta Y eleva caixas sem pés ou já libertadas do chão; caixas de chão com pés ficam assentes até arrastar Y (a posição fica guardada). Desativar os pés no cartão da caixa continua a funcionar.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "tool-3d-rotate",
    "label": "Rodar",
    "iconName": "rotate",
    "icon": null,
    "shortcut": null,
    "area": "ferramentas-3d",
    "location": "Na barra superior, ferramentas 3D",
    "action": "Ativa a ferramenta 3D «Rodar» (evento).",
    "effects": "Define a ferramenta ativa do viewer para rotate.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "tool-3d-select",
    "label": "Selecionar",
    "iconName": "select",
    "icon": null,
    "shortcut": null,
    "area": "ferramentas-3d",
    "location": "Na barra superior, ferramentas 3D",
    "action": "Ativa a ferramenta 3D «Selecionar» (evento).",
    "effects": "Define a ferramenta ativa do viewer para select.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "box-floating-settings",
    "label": "Definições da caixa (menu radial)",
    "iconName": "settings",
    "icon": null,
    "shortcut": null,
    "area": "ferramentas-3d",
    "location": "No editor 3D, junto à caixa seleccionada (ícone translúcido ancorado; repõe ao mudar de caixa)",
    "action": "Abre o menu radial de definições da caixa seleccionada.",
    "effects": "Anel compacto com + (Notas dentro do +), Portas no cartão Abrir, e atalhos como Mover, Rodar, Dimensões e Material. Os botões originais continuam no sítio habitual.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "header-definicoes",
    "label": "Abrir definições",
    "iconName": "settings",
    "icon": null,
    "shortcut": null,
    "area": "header",
    "location": "No topo do ecrã",
    "action": "Navega para.",
    "effects": "O ecrã e o projeto atualizam-se conforme a ação.",
    "featureIds": [
      "definicoes"
    ]
  },
  {
    "id": "header-meus-projetos",
    "label": "Abrir meus projetos",
    "iconName": "projects",
    "icon": null,
    "shortcut": null,
    "area": "header",
    "location": "No topo do ecrã",
    "action": "Navega para.",
    "effects": "O ecrã e o projeto atualizam-se conforme a ação.",
    "featureIds": [
      "conta-e-acesso"
    ]
  },
  {
    "id": "header-login",
    "label": "Abrir página de login",
    "iconName": "user",
    "icon": null,
    "shortcut": null,
    "area": "header",
    "location": "No topo do ecrã",
    "action": "Navega para.",
    "effects": "O ecrã e o projeto atualizam-se conforme a ação.",
    "featureIds": [
      "conta-e-acesso"
    ]
  },
  {
    "id": "header-theme",
    "label": "Alternar tema claro/escuro",
    "iconName": "themeSun",
    "icon": null,
    "shortcut": null,
    "area": "header",
    "location": "No topo do ecrã",
    "action": "Alterna tema claro/escuro.",
    "effects": "O ecrã e o projeto atualizam-se conforme a ação.",
    "featureIds": [
      "definicoes"
    ]
  },
  {
    "id": "header-lang",
    "label": "Idioma (Tradução em breve)",
    "iconName": "globe",
    "icon": null,
    "shortcut": null,
    "area": "header",
    "location": "No topo do ecrã",
    "action": "Botão de idioma desativado; mostra Tradução em breve.",
    "effects": "Não altera o idioma. A interface permanece em português.",
    "featureIds": [
      "definicoes"
    ]
  },
  {
    "id": "nav-app-arte",
    "label": "✦ PIMO Arte",
    "iconName": "projects",
    "icon": null,
    "shortcut": null,
    "area": "header",
    "location": "No topo, menu Projetos PIMO",
    "action": "Abre o módulo PIMO Arte (/arte).",
    "effects": "Entra na área de texto árabe e exportação laser, isolada do editor de mobiliário. Abre sem exigir login.",
    "featureIds": [
      "pimo-arte"
    ]
  },
  {
    "id": "nav-app-drill",
    "label": "PIMO DRILL",
    "iconName": "projects",
    "icon": null,
    "shortcut": null,
    "area": "header",
    "location": "No topo, menu Projetos PIMO",
    "action": "Navega para.",
    "effects": "Muda a área da aplicação para PIMO DRILL.",
    "featureIds": [
      "exportacao-tcn-drill-xml",
      "modulo-industrial"
    ]
  },
  {
    "id": "nav-app-industrial",
    "label": "PIMO Industrial",
    "iconName": "projects",
    "icon": null,
    "shortcut": null,
    "area": "header",
    "location": "No topo, menu Projetos PIMO",
    "action": "Navega para.",
    "effects": "Muda a área da aplicação para PIMO Industrial.",
    "featureIds": [
      "pimo-trak"
    ]
  },
  {
    "id": "nav-app-nesting",
    "label": "PIMO NESTING",
    "iconName": "projects",
    "icon": null,
    "shortcut": null,
    "area": "header",
    "location": "No topo, menu Projetos PIMO",
    "action": "Navega para.",
    "effects": "Muda a área da aplicação para PIMO NESTING.",
    "featureIds": [
      "nesting-fast-pro"
    ]
  },
  {
    "id": "nav-app-pro",
    "label": "PIMO PRO",
    "iconName": "projects",
    "icon": null,
    "shortcut": null,
    "area": "header",
    "location": "No topo, menu Projetos PIMO",
    "action": "Navega para.",
    "effects": "Muda a área da aplicação para PIMO PRO.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "nav-app-projetos",
    "label": "PIMO PROJETOS",
    "iconName": "projects",
    "icon": null,
    "shortcut": null,
    "area": "header",
    "location": "No topo, menu Projetos PIMO",
    "action": "Navega para.",
    "effects": "Muda a área da aplicação para PIMO PROJETOS.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "nav-app-trak",
    "label": "PIMO TRAK",
    "iconName": "projects",
    "icon": null,
    "shortcut": null,
    "area": "header",
    "location": "No topo, menu Projetos PIMO",
    "action": "Navega para.",
    "effects": "Muda a área da aplicação para PIMO TRAK.",
    "featureIds": [
      "pimo-trak"
    ]
  },
  {
    "id": "header-industrial-menu",
    "label": "PIMO-TRAK Industrial",
    "iconName": "adminTools",
    "icon": null,
    "shortcut": null,
    "area": "header",
    "location": "No topo do ecrã",
    "action": "Abre o menu industrial (Operador, Tracking, Work Orders, Operations, etc.).",
    "effects": "O ecrã e o projeto atualizam-se conforme a ação.",
    "featureIds": [
      "pimo-trak",
      "modulo-industrial"
    ]
  },
  {
    "id": "header-projects-switcher",
    "label": "Projetos PIMO",
    "iconName": "projects",
    "icon": null,
    "shortcut": null,
    "area": "header",
    "location": "No topo do ecrã",
    "action": "Abre o menu de troca entre PIMO PRO / Arte / TRAK / PROJETOS / NESTING / Industrial / DRILL.",
    "effects": "O ecrã e o projeto atualizam-se conforme a ação. PIMO Arte abre /arte sem exigir login.",
    "featureIds": [
      "configurador-3d",
      "pimo-arte",
      "conta-e-acesso"
    ]
  },
  {
    "id": "header-upload",
    "label": "Selecionar ficheiro de projeto",
    "iconName": "upload",
    "icon": null,
    "shortcut": null,
    "area": "header",
    "location": "No topo do ecrã",
    "action": "Importa projeto a partir de ficheiro JSON/ZIP ou ficheiro de envio (pimo-envio). Shift+clique: pasta.",
    "effects": "Carrega o projeto e mostra uma mensagem clara de sucesso ou de erro.",
    "featureIds": [
      "conta-e-acesso",
      "configurador-3d"
    ]
  },
  {
    "id": "save-retry",
    "label": "Tentar novamente",
    "iconName": "refresh",
    "icon": null,
    "shortcut": null,
    "area": "barra-superior",
    "location": "Junto ao indicador de estado da gravação",
    "action": "Repete a gravação online quando o estado mostra falha.",
    "effects": "Tenta gravar de novo na conta. O rascunho local mantém-se.",
    "featureIds": [
      "conta-e-acesso",
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-cutlist-open",
    "label": "Abrir / consultar cutlist",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "lista-de-corte"
    ]
  },
  {
    "id": "ctx-smartLayout-applyPredictive",
    "label": "Aceitar layout sugerido",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-multi-addAnchor",
    "label": "Adicionar Âncora",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-alignment",
    "label": "Alinhamento",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Abre as opções de alinhamento. Também disponível com várias peças selecionadas.",
    "effects": "Alinha as peças escolhidas e mostra a distância em milímetros.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-smartAlignSnap",
    "label": "Alinhamento e Encaixe Inteligente (Smart Align & Snap)",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Alinha e encaixa peças com feedback da distância em milímetros.",
    "effects": "Com seleção múltipla, o menu oferece alinhar. A distância entre peças aparece em mm.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-alignment-right",
    "label": "Alinhar à Direita",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-alignment-left",
    "label": "Alinhar à Esquerda",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-remate-snapFrente",
    "label": "Alinhar à Frente",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-alignment-front",
    "label": "Alinhar à Frente",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-alignment-bottom",
    "label": "Alinhar Abaixo",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-alignment-top",
    "label": "Alinhar Acima",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-alignment-back",
    "label": "Alinhar Atrás",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-box-alignBottom",
    "label": "Alinhar baixo",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-smartAlignSnap-alignDrawer",
    "label": "Alinhar com Gaveta",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-smartAlignSnap-alignDoor",
    "label": "Alinhar com Porta",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-smartAlignSnap-right",
    "label": "Alinhar pela Direita (Right Align)",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-smartAlignSnap-left",
    "label": "Alinhar pela Esquerda (Left Align)",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-box-alignFront",
    "label": "Alinhar pela frente",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-smartAlignSnap-front",
    "label": "Alinhar pela Frente (Front Align)",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-remate-snapFundo",
    "label": "Alinhar por Baixo",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-smartAlignSnap-bottom",
    "label": "Alinhar por Baixo (Bottom Align)",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-remate-snapCima",
    "label": "Alinhar por Cima",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-smartAlignSnap-top",
    "label": "Alinhar por Cima (Top Align)",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-smartAlignSnap-back",
    "label": "Alinhar por Trás (Back Align)",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-porta-material",
    "label": "Alterar material",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "materiais",
      "portas-e-gavetas"
    ]
  },
  {
    "id": "ctx-peca-material",
    "label": "Alterar material",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "materiais",
      "portas-e-gavetas"
    ]
  },
  {
    "id": "ctx-remate-material",
    "label": "Alterar material",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "materiais",
      "portas-e-gavetas"
    ]
  },
  {
    "id": "ctx-multi-changeMaterial",
    "label": "Alterar Material",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-gaveta-material",
    "label": "Alterar material da frente",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "materiais",
      "portas-e-gavetas"
    ]
  },
  {
    "id": "ctx-multi-changeDimensions",
    "label": "Alterar Medidas",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-multi-changeDimensionsAdditive",
    "label": "Alterar medidas (aditivo)",
    "iconName": "adminRuler",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto, Alterar medidas",
    "action": "Executa no menu de contexto (scaling preview).",
    "effects": "Redimensiona objetos selecionados após preview.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-multi-changeDimensionsRatio",
    "label": "Alterar medidas (proporcional)",
    "iconName": "adminRuler",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto, Alterar medidas",
    "action": "Executa no menu de contexto (scaling preview).",
    "effects": "Redimensiona objetos selecionados após preview.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-multi-delete",
    "label": "Apagar",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-intelligentDesigner-applyA",
    "label": "Aplicar Design A",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-intelligentDesigner-applyB",
    "label": "Aplicar Design B",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-intelligentDesigner-applyC",
    "label": "Aplicar Design C",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-intelligentDesigner-learnPreferences",
    "label": "Aprender Preferências",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-smartAlignSnap-toggle",
    "label": "Ativar Smart Align & Snap",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-smartAlignSnap-auto",
    "label": "Auto Balance (automático)",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-smartLayout-autoStackShelves",
    "label": "Auto-Stack Shelves",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-box-lockToggle",
    "label": "Bloquear / desbloquear",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-box",
    "label": "Box",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-designerStyles-classic",
    "label": "Clássico",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-smartAlignSnap-continueLine",
    "label": "Continuar Linha (Remate ↔ Rodapé)",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-multi-copy",
    "label": "Copiar",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-multi-createGroup",
    "label": "Criar Grupo",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-alignment-ctrlClickHint",
    "label": "Ctrl+Click para selecionar múltiplas caixas",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-cutlist",
    "label": "Cutlist",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "lista-de-corte"
    ]
  },
  {
    "id": "ctx-intelligentDesigner",
    "label": "Designer Inteligente (AI Layout Generator)",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-smartLayout-autoDistribute",
    "label": "Distribuição Inteligente",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-box-duplicate",
    "label": "Duplicar",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-designerStyles-scandinavian",
    "label": "Escandinavo",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-designerStyles",
    "label": "Estilos (Designer Inteligente)",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-box-delete",
    "label": "Excluir",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-ferramentas",
    "label": "Ferramentas",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-smartAlignSnap-flushFront",
    "label": "Flush Frontal",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-smartAlignSnap-flushRight",
    "label": "Flush Lateral (Direita)",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-smartAlignSnap-flushLeft",
    "label": "Flush Lateral (Esquerda)",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-smartAlignSnap-flushBack",
    "label": "Flush Traseiro",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-intelligentDesigner-generateABC",
    "label": "Gerar Layouts (A/B/C)",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-intelligentDesigner-generateVariations",
    "label": "Gerar Variações",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-designerStyles-industrial",
    "label": "Industrial",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-smartAlignSnap-inverse",
    "label": "Inverter alinhamento",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-designerStyles-japandi",
    "label": "Japandi",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-designerStyles-luxury",
    "label": "Luxo",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-materiais",
    "label": "Materiais",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-designerStyles-minimalist",
    "label": "Minimalista",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-designerStyles-modern",
    "label": "Moderno",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-materiais-mousePreset",
    "label": "Modo do mouse",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-ferramentas-snapModeToggle",
    "label": "Modo snapping",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-multi-showMcDimensions",
    "label": "Mostrar Medidas MC",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "mouse-preset-cad",
    "label": "Mouse CAD",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto, Modo do rato",
    "action": "Define o preset de rato do viewer para «cad».",
    "effects": "Altera.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "mouse-preset-classic",
    "label": "Mouse Classic",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto, Modo do rato",
    "action": "Define o preset de rato do viewer para «classic».",
    "effects": "Altera.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "mouse-preset-mouseCentric",
    "label": "Mouse-Centric",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto, Modo do rato",
    "action": "Define o preset de rato do viewer para «mouseCentric».",
    "effects": "Altera.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-multi-move",
    "label": "Mover",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-designerStyles-nordic",
    "label": "Nórdico",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "mouse-preset-orbitFriendly",
    "label": "Orbit-Friendly",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto, Modo do rato",
    "action": "Define o preset de rato do viewer para «orbitFriendly».",
    "effects": "Altera.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-peca",
    "label": "Peça",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-porta",
    "label": "Porta",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-smartLayout-autoWallFill",
    "label": "Preencher Parede (Auto-Wall-Fill)",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-smartLayout-autoRoomFill",
    "label": "Preencher Sala (Auto-Room-Fill)",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-intelligentDesigner-refine",
    "label": "Refinar Layout",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-smartLayout-rejectPredictive",
    "label": "Rejeitar layout sugerido",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-remate",
    "label": "Remate",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-remate-remove",
    "label": "Remover remate",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-box-rename",
    "label": "Renomear",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-smartAlignSnap-repeatLast",
    "label": "Repetir último alinhamento",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-multi-rotate",
    "label": "Rodar",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Ação de menu de contexto (label canónica no ContextMenuEngine).",
    "effects": "Depende do alvo (caixa, porta, gaveta, remate, sala, multi-seleção).",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-sala-roomSnappingToggle",
    "label": "Encaixe à sala",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Activa ou desactiva o encaixe das caixas às paredes e limites da sala.",
    "effects": "Com encaixe activo, as caixas alinham-se melhor à divisão.",
    "featureIds": [
      "sala-e-ambiente",
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-sala",
    "label": "Sala",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Abre as acções de menu ligadas à sala.",
    "effects": "Mostra opções como encaixe à sala quando aplicável.",
    "featureIds": [
      "sala-e-ambiente",
      "configurador-3d"
    ]
  },
  {
    "id": "ctx-ferramentas-snappingToggle",
    "label": "Encaixe magnético",
    "iconName": "mouse",
    "icon": null,
    "shortcut": null,
    "area": "menu-contexto",
    "location": "No menu de contexto (clique direito no modelo 3D)",
    "action": "Activa ou desactiva o encaixe magnético geral no editor 3D.",
    "effects": "Ajuda a alinhar peças e elementos com mais precisão.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "left-acessorios",
    "label": "Acessórios",
    "iconName": "accessories",
    "icon": null,
    "shortcut": null,
    "area": "navegacao-lateral",
    "location": "Na barra lateral esquerda",
    "action": "Abre o painel Acessórios.",
    "effects": "O painel do lado esquerdo muda para a secção escolhida.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "left-calculadora",
    "label": "Calculadora",
    "iconName": "calculator",
    "icon": null,
    "shortcut": null,
    "area": "navegacao-lateral",
    "location": "Na barra lateral esquerda",
    "action": "Abre o painel Calculadora (resumo e lista de caixas).",
    "effects": "O painel do lado esquerdo muda para a secção escolhida.",
    "featureIds": [
      "orcamentos"
    ]
  },
  {
    "id": "left-eletro",
    "label": "Eletro",
    "iconName": "electro",
    "icon": null,
    "shortcut": null,
    "area": "navegacao-lateral",
    "location": "Na barra lateral esquerda",
    "action": "Abre o painel Eletro.",
    "effects": "O painel do lado esquerdo muda para a secção escolhida.",
    "featureIds": [
      "sala-e-ambiente"
    ]
  },
  {
    "id": "left-info",
    "label": "Info",
    "iconName": "info",
    "icon": null,
    "shortcut": null,
    "area": "navegacao-lateral",
    "location": "Na barra lateral esquerda",
    "action": "Abre o painel Info (ajuda rápida no app, com o separador Botões).",
    "effects": "O painel do lado esquerdo muda para Info. No separador Botões encontra a descrição em português de cada botão e ícone.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "info-tab-botoes",
    "label": "Botões",
    "iconName": "info",
    "icon": null,
    "shortcut": null,
    "area": "navegacao-lateral",
    "location": "No painel Info (barra lateral esquerda)",
    "action": "Mostra o inventário de botões e ícones com descrição em português.",
    "effects": "Lista os controlos da interface para consulta rápida dentro da app.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "left-home",
    "label": "Início",
    "iconName": "home",
    "icon": null,
    "shortcut": null,
    "area": "navegacao-lateral",
    "location": "Na barra lateral esquerda",
    "action": "Abre o painel Início sem recarregar a rota nem a página.",
    "effects": "O painel do lado esquerdo muda para Início; o espaço 3D mantém-se.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "left-modelos",
    "label": "Modelos",
    "iconName": "models",
    "icon": null,
    "shortcut": null,
    "area": "navegacao-lateral",
    "location": "Na barra lateral esquerda",
    "action": "Abre o painel Modelos (modelos CAD/GLB).",
    "effects": "O painel do lado esquerdo muda para a secção escolhida.",
    "featureIds": [
      "configurador-3d",
      "materiais"
    ]
  },
  {
    "id": "left-moveis",
    "label": "Móveis",
    "iconName": "furniture",
    "icon": null,
    "shortcut": null,
    "area": "navegacao-lateral",
    "location": "Na barra lateral esquerda",
    "action": "Abre o painel lateral Móveis (catálogo de caixas/módulos).",
    "effects": "O painel do lado esquerdo muda para a secção escolhida.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "nesting-auto-layout",
    "label": "Auto Layout",
    "iconName": "grid",
    "icon": null,
    "shortcut": null,
    "area": "nesting-v3",
    "location": "Na barra de ferramentas do nesting",
    "action": "Executa no Nesting V3.",
    "effects": "O ecrã e o projeto atualizam-se conforme a ação.",
    "featureIds": [
      "nesting-fast-pro"
    ]
  },
  {
    "id": "nesting-etiquetas",
    "label": "Etiquetas",
    "iconName": "adminTag",
    "icon": null,
    "shortcut": null,
    "area": "nesting-v3",
    "location": "Na barra de ferramentas do nesting",
    "action": "Exporta etiquetas oficiais UEE / LabelSystemV5.",
    "effects": "O ficheiro ou relatório fica pronto para descarregar ou enviar.",
    "featureIds": [
      "nesting-fast-pro"
    ]
  },
  {
    "id": "nesting-gerar-tudo",
    "label": "Gerar Tudo",
    "iconName": "send",
    "icon": null,
    "shortcut": null,
    "area": "nesting-v3",
    "location": "Na barra de ferramentas do nesting",
    "action": "Gera todos os artefactos de nesting.",
    "effects": "O ficheiro ou relatório fica pronto para descarregar ou enviar.",
    "featureIds": [
      "nesting-fast-pro"
    ]
  },
  {
    "id": "nesting-limpar",
    "label": "Limpar",
    "iconName": "delete",
    "icon": null,
    "shortcut": null,
    "area": "nesting-v3",
    "location": "Na barra de ferramentas do nesting",
    "action": "Limpa todas as colocações.",
    "effects": "O ecrã e o projeto atualizam-se conforme a ação.",
    "featureIds": [
      "nesting-fast-pro"
    ]
  },
  {
    "id": "nesting-pdf",
    "label": "PDF",
    "iconName": "adminDocs",
    "icon": null,
    "shortcut": null,
    "area": "nesting-v3",
    "location": "Na barra de ferramentas do nesting",
    "action": "Exporta Layout PRO em PDF.",
    "effects": "O ficheiro ou relatório fica pronto para descarregar ou enviar.",
    "featureIds": [
      "nesting-fast-pro"
    ]
  },
  {
    "id": "nesting-tcn",
    "label": "TCN",
    "iconName": "adminTools",
    "icon": null,
    "shortcut": null,
    "area": "nesting-v3",
    "location": "Na barra de ferramentas do nesting",
    "action": "Exporta ficheiros TCN.",
    "effects": "O ficheiro ou relatório fica pronto para descarregar ou enviar.",
    "featureIds": [
      "nesting-fast-pro"
    ]
  },
  {
    "id": "nesting-vista-toggle",
    "label": "Vista folha / Vista chão",
    "iconName": "grid",
    "icon": null,
    "shortcut": null,
    "area": "nesting-v3",
    "location": "Na barra de ferramentas do nesting",
    "action": "Alterna vista do canvas entre folha e overview.",
    "effects": "O ecrã e o projeto atualizam-se conforme a ação.",
    "featureIds": [
      "nesting-fast-pro"
    ]
  },
  {
    "id": "nesting-voltar",
    "label": "Voltar ao Projeto",
    "iconName": "chevronRight",
    "icon": null,
    "shortcut": null,
    "area": "nesting-v3",
    "location": "Na barra de ferramentas do nesting",
    "action": "Navega de volta ao viewer/projeto (ou).",
    "effects": "O ecrã e o projeto atualizam-se conforme a ação.",
    "featureIds": [
      "nesting-fast-pro"
    ]
  },
  {
    "id": "moveis-adicionar",
    "label": "+ Adicionar ao projeto",
    "iconName": "furniture",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "No painel Móveis (lado esquerdo)",
    "action": "Adiciona ao projeto o módulo com a configuração confirmada na janela (incluindo zero gavetas ou sem porta).",
    "effects": "O módulo entra no projeto com os valores escolhidos. Se não houver outro módulo selecionado, alinha-se ao lado dos existentes. Em telemóvel, o botão fica sempre acessível na folha inferior.",
    "featureIds": [
      "configurador-3d",
      "portas-e-gavetas"
    ]
  },
  {
    "id": "modelos-abrir-industrial",
    "label": "Abrir Design Industrial",
    "iconName": "furniture",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "Nos painéis laterais (caixa e camadas)",
    "action": "Abre o painel Design Industrial.",
    "effects": "O ecrã e o projeto atualizam-se conforme a ação.",
    "featureIds": [
      "modulo-industrial"
    ]
  },
  {
    "id": "home-adicionar-caixote",
    "label": "Adicionar Caixa",
    "iconName": "furniture",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "Nos painéis laterais (caixa e camadas)",
    "action": "Adiciona uma nova caixa.",
    "effects": "Na documentação e na interface o termo é caixa (já não caixote). O ecrã e o projeto atualizam-se conforme a ação.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "divsep-add-div",
    "label": "Adicionar DIVISÓRIO",
    "iconName": "furniture",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "Nos painéis laterais (caixa e camadas)",
    "action": "Adiciona um divisório à caixa.",
    "effects": "O ecrã e o projeto atualizam-se. Se mudar a profundidade depois, os furos no cima e no fundo acompanham a peça no 3D e nos ficheiros de produção.",
    "featureIds": [
      "configurador-3d",
      "divisorias-e-separadores"
    ]
  },
  {
    "id": "divsep-add-sep",
    "label": "Adicionar SEPARADOR",
    "iconName": "furniture",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "Nos painéis laterais (caixa e camadas)",
    "action": "Adiciona um separador à caixa com a largura exacta do vão interno.",
    "effects": "Na vista 3D e na lista de corte o SEPARADOR fixo usa o vão interno; a folga de 1 mm por lado aplica-se só às prateleiras móveis. Ao mudar a profundidade, os furos acompanham a peça. Com porta, as dobradiças ficam pelo menos a 50 mm do SEPARADOR (ecrã e furação CNC).",
    "featureIds": [
      "configurador-3d",
      "divisorias-e-separadores",
      "lista-de-corte",
      "portas-e-gavetas"
    ]
  },
  {
    "id": "divsep-inserir-caixa-seccao",
    "label": "Inserir caixa nesta secção",
    "iconName": "furniture",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "Em cada SEPARADOR (painéis laterais / camadas)",
    "action": "Insere uma caixa nova no vão por baixo do SEPARADOR.",
    "effects": "A caixa fica ligada ao módulo base, sem pés, e acompanha o módulo base se o mover.",
    "featureIds": [
      "configurador-3d",
      "divisorias-e-separadores"
    ]
  },
  {
    "id": "calc-apagar-caixa",
    "label": "Apagar caixa",
    "iconName": "furniture",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "No painel Calculadora (lado esquerdo)",
    "action": "Remove a caixa listada na Calculadora.",
    "effects": "O ecrã e o projeto atualizam-se conforme a ação.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "sala-aplicar-dims",
    "label": "Aplicar dimensões",
    "iconName": "room",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "No cartão Salão",
    "action": "Aplica as dimensões da sala. Os valores numéricos confirmam ao sair do campo ou com Enter. As medidas também aparecem no PIMO Info HUD.",
    "effects": "Actualiza a divisão em milímetros (contorno fechado). Com bloqueio activo, a acção fica desactivada até desbloquear.",
    "featureIds": [
      "sala-e-ambiente",
      "configurador-3d"
    ]
  },
  {
    "id": "sala-enquadrar",
    "label": "Enquadrar sala",
    "iconName": "room",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "No cartão Salão, com a sala criada",
    "action": "Enquadra a câmara para mostrar toda a sala.",
    "effects": "Passa a vista isométrica e mostra a divisão completa no ecrã.",
    "featureIds": [
      "sala-e-ambiente",
      "configurador-3d"
    ]
  },
  {
    "id": "sala-preset-retangular",
    "label": "Retangular",
    "iconName": "room",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "No cartão Salão, Forma da sala (cartão compacto com diagrama)",
    "action": "Aplica a planta retangular da sala (quatro paredes).",
    "effects": "Substitui a forma actual por um contorno fechado Retangular com cantos em mitre; piso e tecto seguem o mesmo contorno. Indisponível com a sala bloqueada.",
    "featureIds": [
      "sala-e-ambiente"
    ]
  },
  {
    "id": "sala-preset-aberta",
    "label": "Aberta",
    "iconName": "room",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "No cartão Salão, Forma da sala (cartão compacto com diagrama)",
    "action": "Aplica a planta aberta (sem parede norte).",
    "effects": "Deixa a frente da sala aberta; as pontas livres ficam cortadas a esquadro. Indisponível com a sala bloqueada.",
    "featureIds": [
      "sala-e-ambiente"
    ]
  },
  {
    "id": "sala-preset-l",
    "label": "Em L",
    "iconName": "room",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "No cartão Salão, Forma da sala (cartão compacto com diagrama)",
    "action": "Aplica a planta em L como único contorno fechado.",
    "effects": "Cria uma divisão em L com cantos em mitre limpo, sem paredes a mais no interior; piso e tecto seguem o contorno. Indisponível com a sala bloqueada.",
    "featureIds": [
      "sala-e-ambiente"
    ]
  },
  {
    "id": "sala-preset-u",
    "label": "Em U",
    "iconName": "room",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "No cartão Salão, Forma da sala (cartão compacto com diagrama)",
    "action": "Aplica a planta em U como único contorno fechado.",
    "effects": "Cria uma divisão em U com cantos em mitre limpo, sem paredes a mais no interior; piso e tecto seguem o contorno. Indisponível com a sala bloqueada.",
    "featureIds": [
      "sala-e-ambiente"
    ]
  },
  {
    "id": "sala-ajuda",
    "label": "Ajuda do Salão",
    "iconName": "info",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "No cabeçalho do cartão Salão (?)",
    "action": "Abre a ajuda rápida do cartão Salão.",
    "effects": "Mostra ajuda contextual sobre a sala, sem alterar o projecto.",
    "featureIds": [
      "sala-e-ambiente"
    ]
  },
  {
    "id": "sala-fechar",
    "label": "Fechar Salão",
    "iconName": "room",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "No cabeçalho do cartão Salão (×), na mesma linha do ícone da sala",
    "action": "Fecha o cartão Salão.",
    "effects": "Fecha o cartão; o PIMO Info HUD com as medidas da sala deixa de aparecer.",
    "featureIds": [
      "sala-e-ambiente"
    ]
  },
  {
    "id": "sala-lista-paredes-aberturas",
    "label": "Lista de paredes e aberturas",
    "iconName": "room",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "No painel Sala (Salão)",
    "action": "Mostra paredes e aberturas com cotas e selecção clara.",
    "effects": "Facilita identificar cada parede ou abertura e ver as medidas no Salão.",
    "featureIds": [
      "sala-e-ambiente"
    ]
  },
  {
    "id": "gavetas-aplicar-preset",
    "label": "Aplicar preset",
    "iconName": "furniture",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "Nos painéis laterais (caixa e camadas)",
    "action": "Aplica um preset de gavetas à caixa.",
    "effects": "O ecrã e o projeto atualizam-se conforme a ação.",
    "featureIds": [
      "portas-e-gavetas"
    ]
  },
  {
    "id": "materiais-preset",
    "label": "Preset de material",
    "iconName": "furniture",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "No painel de materiais (lado direito)",
    "action": "Escolhe e aplica um preset de material no painel Materiais.",
    "effects": "Aplica um preset de material. Fica indisponível até o visualizador 3D estar pronto, para evitar cliques sem efeito.",
    "featureIds": [
      "materiais"
    ]
  },
  {
    "id": "sala-auto-arrange",
    "label": "Organizar automaticamente",
    "iconName": "room",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "No painel Sala (Salão)",
    "action": "Organiza automaticamente o layout das caixas na sala.",
    "effects": "Reorganiza o mobiliário no espaço da divisão.",
    "featureIds": [
      "sala-e-ambiente",
      "configurador-3d"
    ]
  },
  {
    "id": "sala-auto-design",
    "label": "Desenho automático",
    "iconName": "room",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "No painel Sala (Salão)",
    "action": "Sugere um desenho automático do layout na sala.",
    "effects": "Actualiza o layout com a sugestão automática.",
    "featureIds": [
      "sala-e-ambiente",
      "configurador-3d"
    ]
  },
  {
    "id": "projects-carregar",
    "label": "Carregar",
    "iconName": "projects",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "Na janela Projetos guardados",
    "action": "Carrega snapshot do projeto selecionado.",
    "effects": "A seleção no modelo 3D atualiza-se de imediato.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "designer-styleClassic",
    "label": "Clássico",
    "iconName": "adminLab",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "Painel Designer Inteligente, Conversação",
    "action": "Dispara a ação de designer «Clássico».",
    "effects": "Ajusta/refina o layout via designer conversacional.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "home-criar-caixa",
    "label": "Criar Caixa",
    "iconName": "furniture",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "Painel Início (sem seleção)",
    "action": "Inicia a criação de uma nova caixa/módulo no projeto.",
    "effects": "O ecrã e o projeto atualizam-se conforme a ação.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "projects-criar-novo",
    "label": "Criar novo projeto",
    "iconName": "projects",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "Na janela Projetos guardados (botão sempre visível)",
    "action": "Cria um projeto novo e guarda-o.",
    "effects": "Após criar com sucesso, a janela fecha. Escape também fecha a janela.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "shares-partilhar-conta",
    "label": "Partilhar com conta",
    "iconName": "projects",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "Nas partilhas do projeto",
    "action": "Partilha o projeto com uma conta escolhida.",
    "effects": "Aparece uma confirmação. Quando o nome da conta é conhecido, esse nome é mostrado.",
    "featureIds": [
      "configurador-3d",
      "conta-e-acesso"
    ]
  },
  {
    "id": "shares-convite-guest",
    "label": "Partilhar por convite",
    "iconName": "projects",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "Nas partilhas do projeto e na página /convite",
    "action": "Cria ou abre uma partilha por convite, também sem conta.",
    "effects": "Quem recebe o link pode abrir a partilha sem ter conta. Criar e abrir voltaram a funcionar de forma estável.",
    "featureIds": [
      "conta-e-acesso",
      "configurador-3d"
    ]
  },
  {
    "id": "meus-projetos-partilhar",
    "label": "Partilhar",
    "iconName": "projects",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "Em Meus Projetos, no cartão do projeto",
    "action": "Abre a partilha do projeto desse cartão.",
    "effects": "O botão mostra o nome do projeto, para não partilhar o cartão errado quando há vários parecidos.",
    "featureIds": [
      "conta-e-acesso",
      "configurador-3d"
    ]
  },
  {
    "id": "projeto-notas",
    "label": "Notas do projeto",
    "iconName": "projects",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "No editor, notas do projeto",
    "action": "Escreve ou lê as notas do projeto.",
    "effects": "As notas ficam guardadas com o projeto (já não são só locais) e continuam visíveis mesmo com uma caixa selecionada.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "materiais-espessura-rapida",
    "label": "Espessura rápida",
    "iconName": "furniture",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "No seletor rápido de espessura (materiais / caixa)",
    "action": "Escolhe uma espessura rápida para a estrutura.",
    "effects": "A opção 18 mm saiu do seletor rápido. Use as espessuras disponíveis (por exemplo 16 mm e 19 mm).",
    "featureIds": [
      "materiais",
      "configurador-3d"
    ]
  },
  {
    "id": "materiais-melamina-branco-mate-19",
    "label": "Melamina Branco Mate 19 mm",
    "iconName": "furniture",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "No painel Materiais / biblioteca de materiais",
    "action": "Aplica o material Melamina Branco Mate 19 mm.",
    "effects": "Fica disponível como material de estrutura ou frente com 19 mm.",
    "featureIds": [
      "materiais"
    ]
  },
  {
    "id": "sala-criar",
    "label": "Criar sala",
    "iconName": "room",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "No painel Sala (Salão)",
    "action": "Cria a sala com as dimensões definidas no painel.",
    "effects": "A divisão passa a aparecer no viewer 3D com paredes e ambiente.",
    "featureIds": [
      "sala-e-ambiente",
      "configurador-3d"
    ]
  },
  {
    "id": "photo-descarregar",
    "label": "Descarregar",
    "iconName": "photoMode",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "Painel Photo Mode",
    "action": "Descarrega a captura do Photo Mode.",
    "effects": "O ecrã e o projeto atualizam-se conforme a ação.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "home-duplicar-caixa",
    "label": "Duplicar Caixa",
    "iconName": "furniture",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "Nos painéis laterais (caixa e camadas)",
    "action": "Duplica a caixa selecionada.",
    "effects": "A seleção no modelo 3D atualiza-se de imediato.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "projects-excluir",
    "label": "Excluir",
    "iconName": "projects",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "Na janela Projetos guardados",
    "action": "Apaga o projeto da lista.",
    "effects": "O ecrã e o projeto atualizam-se conforme a ação.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "photo-export-linhas",
    "label": "Exportar linhas",
    "iconName": "photoMode",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "Painel Photo Mode (modo foto)",
    "action": "Exporta uma imagem PNG com contornos técnicos do mobiliário.",
    "effects": "Mostra arestas de painéis, prateleiras, portas e frentes (não só a caixa envolvente vazia). Útil para apresentação técnica rápida.",
    "featureIds": [
      "modo-foto",
      "desenho-tecnico-pdf",
      "configurador-3d"
    ]
  },
  {
    "id": "moveis-gavetas",
    "label": "Gavetas",
    "iconName": "furniture",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "No painel Móveis (lado esquerdo)",
    "action": "Abre configuração de gavetas.",
    "effects": "O ecrã e o projeto atualizam-se conforme a ação.",
    "featureIds": [
      "portas-e-gavetas"
    ]
  },
  {
    "id": "gavetas-embutidas-caixa",
    "label": "Gavetas embutidas na caixa",
    "iconName": "furniture",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "Na página principal, painel Gavetas",
    "action": "Ativa gavetas embutidas na caixa, com porta e prateleiras no mesmo módulo.",
    "effects": "Com SEPARADOR, as gavetas ficam na secção de baixo e a porta começa logo acima. Pode pôr várias gavetas nessa zona.",
    "featureIds": [
      "portas-e-gavetas",
      "divisorias-e-separadores"
    ]
  },
  {
    "id": "portas-num-dobradicas",
    "label": "Número de dobradiças",
    "iconName": "furniture",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "Na página principal, no card Portas, no detalhe de cada porta",
    "action": "Escolhe o número de dobradiças (2 a 7) ou Automático.",
    "effects": "Com Automático, seguem as Regras da Porta. A distribuição evita os separadores com folga de 50 mm.",
    "featureIds": [
      "portas-e-gavetas",
      "ferragens",
      "divisorias-e-separadores"
    ]
  },
  {
    "id": "portas-largura-altura",
    "label": "Largura e altura da porta",
    "iconName": "furniture",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "Na página principal, no painel Portas (camadas)",
    "action": "Edita a largura e a altura da porta.",
    "effects": "A medida só atualiza quando confirma com Enter ou ao sair do campo. Portas com abertura para cima ou para baixo mantêm a posição e o sentido de abertura no visualizador 3D ao mudar a altura (já não passam a abrir à esquerda).",
    "featureIds": [
      "portas-e-gavetas"
    ]
  },
  {
    "id": "portas-dupla-distribuicao",
    "label": "Distribuição da porta dupla",
    "iconName": "furniture",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "Na página principal, Tipo de porta, cartão Portas",
    "action": "Na Porta dupla, escolhe Esquerda/direita ou Cima e baixo.",
    "effects": "Com Cima e baixo, cada folha tem a sua altura editável e as folgas ficam correctas. Projetos antigos sem esta opção continuam com Esquerda/direita.",
    "featureIds": [
      "portas-e-gavetas"
    ]
  },
  {
    "id": "projects-guardar-nome",
    "label": "Guardar",
    "iconName": "projects",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "Na janela Projetos guardados",
    "action": "Confirma o novo nome.",
    "effects": "O ecrã e o projeto atualizam-se conforme a ação.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "gavetas-guardar-preset",
    "label": "Guardar como preset",
    "iconName": "furniture",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "Nos painéis laterais (caixa e camadas)",
    "action": "Guarda a configuração de gavetas como preset.",
    "effects": "O ecrã e o projeto atualizam-se conforme a ação.",
    "featureIds": [
      "portas-e-gavetas"
    ]
  },
  {
    "id": "designer-styleIndustrial",
    "label": "Industrial",
    "iconName": "adminLab",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "Painel Designer Inteligente, Conversação",
    "action": "Dispara a ação de designer «Industrial».",
    "effects": "Ajusta/refina o layout via designer conversacional.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "sala-add-janela",
    "label": "Janela",
    "iconName": "roomWindow",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "No painel Sala, aberturas da parede activa",
    "action": "Adiciona uma janela (ou janela de correr) na parede activa.",
    "effects": "A abertura não pode ficar maior do que a parede. Com bloqueio activo, fica desactivada.",
    "featureIds": [
      "sala-e-ambiente",
      "configurador-3d"
    ]
  },
  {
    "id": "designer-styleJapandi",
    "label": "Japandi",
    "iconName": "adminLab",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "Painel Designer Inteligente, Conversação",
    "action": "Dispara a ação de designer «Japandi».",
    "effects": "Ajusta/refina o layout via designer conversacional.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "designer-styleLuxury",
    "label": "Luxo",
    "iconName": "adminLab",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "Painel Designer Inteligente, Conversação",
    "action": "Dispara a ação de designer «Luxo».",
    "effects": "Ajusta/refina o layout via designer conversacional.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "designer-moreSpace",
    "label": "Mais espaço",
    "iconName": "adminLab",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "Painel Designer Inteligente, Conversação",
    "action": "Dispara a ação de designer «Mais espaço».",
    "effects": "Ajusta/refina o layout via designer conversacional.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "designer-moreSymmetry",
    "label": "Mais simetria",
    "iconName": "adminLab",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "Painel Designer Inteligente, Conversação",
    "action": "Dispara a ação de designer «Mais simetria».",
    "effects": "Ajusta/refina o layout via designer conversacional.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "photo-watermark",
    "label": "Marca d’água",
    "iconName": "photoMode",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "Painel Photo Mode",
    "action": "Alterna marca d'água no Photo Mode.",
    "effects": "O ecrã e o projeto atualizam-se conforme a ação.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "designer-minimal",
    "label": "Minimalista",
    "iconName": "adminLab",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "Painel Designer Inteligente, Conversação",
    "action": "Dispara a ação de designer «Minimalista».",
    "effects": "Ajusta/refina o layout via designer conversacional.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "designer-styleModern",
    "label": "Moderno",
    "iconName": "adminLab",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "Painel Designer Inteligente, Conversação",
    "action": "Dispara a ação de designer «Moderno».",
    "effects": "Ajusta/refina o layout via designer conversacional.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "sala-walkthrough",
    "label": "Visita virtual (1.ª pessoa)",
    "iconName": "room",
    "icon": null,
    "shortcut": "WASD",
    "area": "paineis-laterais",
    "location": "No painel Sala, Níveis e visita virtual",
    "action": "Entra ou sai da visita virtual em 1.ª pessoa (WASD + rato).",
    "effects": "Permite percorrer a sala como se estivesse lá dentro.",
    "featureIds": [
      "sala-e-ambiente",
      "configurador-3d"
    ]
  },
  {
    "id": "designer-styleNordic",
    "label": "Nórdico",
    "iconName": "adminLab",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "Painel Designer Inteligente, Conversação",
    "action": "Dispara a ação de designer «Nórdico».",
    "effects": "Ajusta/refina o layout via designer conversacional.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "designer-optimizeWall",
    "label": "Otimizar parede",
    "iconName": "adminLab",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "Painel Designer Inteligente, Conversação",
    "action": "Dispara a ação de designer «Otimizar parede».",
    "effects": "Ajusta/refina o layout via designer conversacional.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "moveis-pes",
    "label": "Pés",
    "iconName": "furniture",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "No painel Móveis (lado esquerdo) e opções da caixa",
    "action": "Configura os pés da caixa (altura mínima 40 mm).",
    "effects": "Caixas ligadas a uma secção de outra caixa ficam sem pés. O aviso de pés altos não aparece com pés padrão (100 mm) em gavetas típicas; só propõe reduzir quando faz sentido.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "sala-add-porta",
    "label": "Porta",
    "iconName": "roomDoor",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "No painel Sala, aberturas da parede activa",
    "action": "Adiciona uma porta (ou porta de correr) na parede activa e controla lado, direcção e arco de abertura.",
    "effects": "A abertura não pode ficar maior do que a parede. Pode definir lado, direcção e arco sem deslocar a posição. Com bloqueio activo, fica desactivada.",
    "featureIds": [
      "sala-e-ambiente",
      "configurador-3d"
    ]
  },
  {
    "id": "sala-bloquear",
    "label": "Bloquear sala",
    "iconName": "room",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "No cartão Salão",
    "action": "Activa ou desactiva o bloqueio da sala.",
    "effects": "Com bloqueio activo, as caixas respeitam os limites (inclui encolher a sala e posições X/Y/Z). A edição de paredes no viewer e as zonas ficam desactivadas.",
    "featureIds": [
      "sala-e-ambiente",
      "configurador-3d"
    ]
  },
  {
    "id": "sala-folga-remate",
    "label": "Folga para remate",
    "iconName": "room",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "No painel Sala (Salão), com sala e móveis",
    "action": "Mostra a folga entre o móvel e a parede (por exemplo, faltam 23 mm).",
    "effects": "Apresenta a medida em milímetros. Não altera por si a lista de corte, o CNC nem o PDF.",
    "featureIds": [
      "sala-e-ambiente",
      "remates"
    ]
  },
  {
    "id": "sala-aplicar-folga-remate",
    "label": "Aplicar folga nos remates",
    "iconName": "room",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "No painel Sala (Salão), com folga calculada",
    "action": "Aplica a folga mostrada nos remates existentes do projecto.",
    "effects": "Actualiza a medida dos remates existentes com a folga da sala. A sala continua contextual face à lista de corte e ao CNC.",
    "featureIds": [
      "sala-e-ambiente",
      "remates"
    ]
  },
  {
    "id": "sala-auto-ocultar-paredes",
    "label": "Cutaway da sala",
    "iconName": "room",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "No painel Sala (Salão) e vistas da câmara",
    "action": "Esconde por completo paredes e tecto entre a câmara e o interior.",
    "effects": "Já não ficam translúcidas: ocultam-se de todo, em qualquer ângulo, para o mobiliário não ficar tapado.",
    "featureIds": [
      "sala-e-ambiente",
      "configurador-3d"
    ]
  },
  {
    "id": "sala-add-coluna",
    "label": "Coluna",
    "iconName": "room",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "No painel Sala (Salão)",
    "action": "Adiciona uma coluna na divisão e permite definir a cor.",
    "effects": "Marca uma coluna no ambiente 3D para contexto de layout. A cor é só cosmética. Não entra na lista de corte nem no PDF técnico.",
    "featureIds": [
      "sala-e-ambiente"
    ]
  },
  {
    "id": "sala-add-viga",
    "label": "Viga",
    "iconName": "room",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "No painel Sala (Salão)",
    "action": "Adiciona uma viga na divisão, com orientação e cor.",
    "effects": "Marca uma viga no ambiente 3D para contexto de layout. Pode ir ao longo da largura ou da profundidade. Não entra na lista de corte nem no PDF técnico.",
    "featureIds": [
      "sala-e-ambiente"
    ]
  },
  {
    "id": "sala-viga-x",
    "label": "Viga ao longo da largura",
    "iconName": "room",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "No painel Sala, obstáculos",
    "action": "Adiciona uma viga ao longo da largura da sala.",
    "effects": "Coloca a viga no sentido da largura. Só cosmética; não afecta fabrico.",
    "featureIds": [
      "sala-e-ambiente"
    ]
  },
  {
    "id": "sala-viga-z",
    "label": "Viga ao longo da profundidade",
    "iconName": "room",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "No painel Sala, obstáculos",
    "action": "Adiciona uma viga ao longo da profundidade da sala.",
    "effects": "Coloca a viga no sentido da profundidade. Só cosmética; não afecta fabrico.",
    "featureIds": [
      "sala-e-ambiente"
    ]
  },
  {
    "id": "sala-obstaculo-cor",
    "label": "Cor da coluna/viga",
    "iconName": "room",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "No painel Sala, obstáculos",
    "action": "Define a cor da coluna ou viga seleccionada.",
    "effects": "Actualiza a cor no ambiente 3D. Cosmético; não altera lista de corte nem CNC.",
    "featureIds": [
      "sala-e-ambiente"
    ]
  },
  {
    "id": "sala-marcador-tomada",
    "label": "Tomada",
    "iconName": "room",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "No painel Sala, marcadores de instalações",
    "action": "Coloca um marcador de tomada na parede ou zona activa.",
    "effects": "Mostra a posição da tomada no ambiente. Só contextual; não altera fabrico nem exportação.",
    "featureIds": [
      "sala-e-ambiente"
    ]
  },
  {
    "id": "sala-marcador-interruptor",
    "label": "Interruptor",
    "iconName": "room",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "No painel Sala, marcadores de instalações",
    "action": "Coloca um marcador de interruptor na parede ou zona activa.",
    "effects": "Mostra a posição do interruptor no ambiente. Só contextual; não altera fabrico nem exportação.",
    "featureIds": [
      "sala-e-ambiente"
    ]
  },
  {
    "id": "sala-marcador-agua",
    "label": "Água",
    "iconName": "room",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "No painel Sala, marcadores de instalações",
    "action": "Coloca um marcador de ponto de água na divisão.",
    "effects": "Mostra a posição da água no ambiente. Só contextual; não altera fabrico nem exportação.",
    "featureIds": [
      "sala-e-ambiente"
    ]
  },
  {
    "id": "sala-marcador-esgoto",
    "label": "Esgoto",
    "iconName": "room",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "No painel Sala, marcadores de instalações",
    "action": "Coloca um marcador de esgoto na divisão.",
    "effects": "Mostra a posição do esgoto no ambiente. Só contextual; não altera fabrico nem exportação.",
    "featureIds": [
      "sala-e-ambiente"
    ]
  },
  {
    "id": "sala-tecto-visivel",
    "label": "Tecto visível",
    "iconName": "room",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "No painel Sala (Salão)",
    "action": "Mostra ou oculta o tecto da sala.",
    "effects": "O tecto aparece ou desaparece no viewer. Na vista superior o tecto esconde-se automaticamente.",
    "featureIds": [
      "sala-e-ambiente",
      "configurador-3d"
    ]
  },
  {
    "id": "sala-finish-wall-color",
    "label": "Cor da parede",
    "iconName": "room",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "No painel Sala, Acabamentos",
    "action": "Escolhe a cor da parede (picker ou presets de tinta e papel).",
    "effects": "Actualiza a cor ou o papel de parede no ambiente 3D. Cosmético; não afecta lista de corte nem CNC.",
    "featureIds": [
      "sala-e-ambiente"
    ]
  },
  {
    "id": "sala-finish-ceiling-color",
    "label": "Cor do tecto",
    "iconName": "room",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "No painel Sala, Acabamentos",
    "action": "Escolhe a cor e o acabamento do tecto.",
    "effects": "Actualiza o aspeto do tecto no ambiente 3D. Cosmético; não afecta fabrico.",
    "featureIds": [
      "sala-e-ambiente"
    ]
  },
  {
    "id": "sala-finish-floor-color",
    "label": "Cor do piso",
    "iconName": "room",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "No painel Sala, Acabamentos",
    "action": "Escolhe a cor e o acabamento do piso (madeira, azulejo, betão, vinil).",
    "effects": "Actualiza o aspeto do piso no ambiente 3D. Cosmético; não afecta fabrico.",
    "featureIds": [
      "sala-e-ambiente"
    ]
  },
  {
    "id": "sala-finish-walls-all",
    "label": "Aplicar a todas as paredes",
    "iconName": "room",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "No painel Sala, Acabamentos",
    "action": "Aplica o acabamento da parede activa a todas as paredes.",
    "effects": "Replica tinta ou papel de parede a toda a divisão. Cosmético; não afecta fabrico.",
    "featureIds": [
      "sala-e-ambiente"
    ]
  },
  {
    "id": "moveis-prateleiras",
    "label": "Prateleiras",
    "iconName": "furniture",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "No painel Móveis (lado esquerdo)",
    "action": "Abre a ficha de prateleiras para definir quantidade e altura de cada uma.",
    "effects": "Sem DIVISÓRIO, a altura de cada prateleira edita-se nesta ficha. Com DIVISÓRIO, as alturas exactas e o lado esquerdo/direito ficam no painel DIVISÓRIOS.",
    "featureIds": [
      "prateleiras",
      "configurador-3d",
      "divisorias-e-separadores"
    ]
  },

  {
    "id": "photo-realismo",
    "label": "Realismo avançado",
    "iconName": "photoMode",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "Painel Photo Mode",
    "action": "Alterna realismo avançado.",
    "effects": "O ecrã e o projeto atualizam-se conforme a ação.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "layers-regenerar",
    "label": "Regenerar Camadas",
    "iconName": "furniture",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "Nos painéis laterais (caixa e camadas)",
    "action": "Regenera as camadas da caixa selecionada.",
    "effects": "A seleção no modelo 3D atualiza-se de imediato.",
    "featureIds": [
      "portas-e-gavetas"
    ]
  },
  {
    "id": "sala-remover",
    "label": "Remover sala",
    "iconName": "room",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "No painel Sala (Salão)",
    "action": "Remove a sala do projeto.",
    "effects": "A divisão deixa de aparecer no viewer 3D; o mobiliário mantém-se.",
    "featureIds": [
      "sala-e-ambiente",
      "configurador-3d"
    ]
  },
  {
    "id": "projects-renomear",
    "label": "Renomear",
    "iconName": "projects",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "Na janela Projetos guardados",
    "action": "Entra em modo de renomeação do título do projeto.",
    "effects": "Atualiza o título sem substituir ficheiros de outros projetos.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "photo-ultra",
    "label": "Ultra",
    "iconName": "photoMode",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "Painel Photo Mode",
    "action": "Alterna modo Ultra.",
    "effects": "O ecrã e o projeto atualizam-se conforme a ação.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "designer-variations",
    "label": "Variações",
    "iconName": "adminLab",
    "icon": null,
    "shortcut": null,
    "area": "paineis-laterais",
    "location": "Painel Designer Inteligente, Conversação",
    "action": "Dispara a ação de designer «Variações».",
    "effects": "Ajusta/refina o layout via designer conversacional.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "drill-arco",
    "label": "Arco",
    "iconName": "adminTools",
    "icon": null,
    "shortcut": null,
    "area": "pimo-drill",
    "location": "PIMO DRILL, toolbar",
    "action": "OnSelectFeature(\"arc\").",
    "effects": "A seleção no modelo 3D atualiza-se de imediato.",
    "featureIds": [
      "exportacao-tcn-drill-xml",
      "modulo-industrial"
    ]
  },
  {
    "id": "drill-buraco",
    "label": "Buraco",
    "iconName": "adminTools",
    "icon": null,
    "shortcut": null,
    "area": "pimo-drill",
    "location": "PIMO DRILL, toolbar",
    "action": "OnSelectFeature(\"hole\").",
    "effects": "A seleção no modelo 3D atualiza-se de imediato.",
    "featureIds": [
      "exportacao-tcn-drill-xml",
      "modulo-industrial"
    ]
  },
  {
    "id": "drill-caminho",
    "label": "Caminho",
    "iconName": "adminTools",
    "icon": null,
    "shortcut": null,
    "area": "pimo-drill",
    "location": "PIMO DRILL, toolbar",
    "action": "OnSelectFeature(\"path\").",
    "effects": "A seleção no modelo 3D atualiza-se de imediato.",
    "featureIds": [
      "exportacao-tcn-drill-xml",
      "modulo-industrial"
    ]
  },
  {
    "id": "drill-circulo",
    "label": "Círculo",
    "iconName": "adminTools",
    "icon": null,
    "shortcut": null,
    "area": "pimo-drill",
    "location": "PIMO DRILL, toolbar",
    "action": "OnSelectFeature(\"circle\").",
    "effects": "A seleção no modelo 3D atualiza-se de imediato.",
    "featureIds": [
      "exportacao-tcn-drill-xml",
      "modulo-industrial"
    ]
  },
  {
    "id": "drill-entalhe",
    "label": "Entalhe",
    "iconName": "adminTools",
    "icon": null,
    "shortcut": null,
    "area": "pimo-drill",
    "location": "PIMO DRILL, toolbar",
    "action": "OnSelectFeature(\"slot\").",
    "effects": "A seleção no modelo 3D atualiza-se de imediato.",
    "featureIds": [
      "exportacao-tcn-drill-xml",
      "modulo-industrial"
    ]
  },
  {
    "id": "drill-rect",
    "label": "Rect",
    "iconName": "adminTools",
    "icon": null,
    "shortcut": null,
    "area": "pimo-drill",
    "location": "PIMO DRILL, toolbar",
    "action": "OnSelectFeature(\"rect\").",
    "effects": "A seleção no modelo 3D atualiza-se de imediato.",
    "featureIds": [
      "exportacao-tcn-drill-xml",
      "modulo-industrial"
    ]
  },
  {
    "id": "drill-vista-2d",
    "label": "Vista 2D",
    "iconName": "adminTools",
    "icon": null,
    "shortcut": null,
    "area": "pimo-drill",
    "location": "PIMO DRILL, toolbar",
    "action": "OnSelectView(\"2d\").",
    "effects": "A seleção no modelo 3D atualiza-se de imediato.",
    "featureIds": [
      "exportacao-tcn-drill-xml",
      "modulo-industrial"
    ]
  },
  {
    "id": "drill-vista-3d",
    "label": "Vista 3D",
    "iconName": "adminTools",
    "icon": null,
    "shortcut": null,
    "area": "pimo-drill",
    "location": "PIMO DRILL, toolbar",
    "action": "OnSelectView(\"3d\").",
    "effects": "A seleção no modelo 3D atualiza-se de imediato.",
    "featureIds": [
      "exportacao-tcn-drill-xml",
      "modulo-industrial"
    ]
  },
  {
    "id": "station-actualizar",
    "label": "Actualizar",
    "iconName": "adminTools",
    "icon": null,
    "shortcut": null,
    "area": "pimo-trak",
    "location": "StationToolbar (estações industriais)",
    "action": "OnReload?",
    "effects": "O ecrã e o projeto atualizam-se conforme a ação.",
    "featureIds": [
      "pimo-trak",
      "modulo-industrial"
    ]
  },
  {
    "id": "industrial-nav-cnc",
    "label": "CNC",
    "iconName": "adminTools",
    "icon": null,
    "shortcut": null,
    "area": "pimo-trak",
    "location": "Menu PIMO-TRAK Industrial (header)",
    "action": "Navega para.",
    "effects": "Abre a vista industrial correspondente.",
    "featureIds": [
      "pimo-trak",
      "modulo-industrial"
    ]
  },
  {
    "id": "industrial-nav-drill",
    "label": "Drill",
    "iconName": "adminTools",
    "icon": null,
    "shortcut": null,
    "area": "pimo-trak",
    "location": "Menu PIMO-TRAK Industrial (header)",
    "action": "Navega para.",
    "effects": "Abre a vista industrial correspondente.",
    "featureIds": [
      "pimo-trak",
      "modulo-industrial"
    ]
  },
  {
    "id": "industrial-nav-embalagem",
    "label": "Embalagem",
    "iconName": "adminTools",
    "icon": null,
    "shortcut": null,
    "area": "pimo-trak",
    "location": "Menu PIMO-TRAK Industrial (header)",
    "action": "Navega para.",
    "effects": "Abre a vista industrial correspondente.",
    "featureIds": [
      "pimo-trak",
      "modulo-industrial"
    ]
  },
  {
    "id": "station-historico",
    "label": "Histórico",
    "iconName": "adminTools",
    "icon": null,
    "shortcut": null,
    "area": "pimo-trak",
    "location": "StationToolbar (estações industriais)",
    "action": "OnToggleSidebar?",
    "effects": "O ecrã e o projeto atualizam-se conforme a ação.",
    "featureIds": [
      "pimo-trak",
      "modulo-industrial"
    ]
  },
  {
    "id": "industrial-nav-montagem",
    "label": "Montagem",
    "iconName": "adminTools",
    "icon": null,
    "shortcut": null,
    "area": "pimo-trak",
    "location": "Menu PIMO-TRAK Industrial (header)",
    "action": "Navega para.",
    "effects": "Abre a vista industrial correspondente.",
    "featureIds": [
      "pimo-trak",
      "modulo-industrial"
    ]
  },
  {
    "id": "station-mover",
    "label": "Mover",
    "iconName": "adminTools",
    "icon": null,
    "shortcut": null,
    "area": "pimo-trak",
    "location": "StationToolbar (estações industriais)",
    "action": "OnToolMode(\"move\").",
    "effects": "O ecrã e o projeto atualizam-se conforme a ação.",
    "featureIds": [
      "pimo-trak",
      "modulo-industrial"
    ]
  },
  {
    "id": "industrial-nav-nesting",
    "label": "Nesting",
    "iconName": "adminTools",
    "icon": null,
    "shortcut": null,
    "area": "pimo-trak",
    "location": "Menu PIMO-TRAK Industrial (header)",
    "action": "Navega para.",
    "effects": "Abre a vista industrial correspondente.",
    "featureIds": [
      "pimo-trak",
      "modulo-industrial"
    ]
  },
  {
    "id": "industrial-nav-operador",
    "label": "Operador",
    "iconName": "adminTools",
    "icon": null,
    "shortcut": null,
    "area": "pimo-trak",
    "location": "Menu PIMO-TRAK Industrial (header)",
    "action": "Navega para.",
    "effects": "Abre a vista industrial correspondente.",
    "featureIds": [
      "pimo-trak",
      "modulo-industrial"
    ]
  },
  {
    "id": "industrial-nav-orlar",
    "label": "Orlar",
    "iconName": "adminTools",
    "icon": null,
    "shortcut": null,
    "area": "pimo-trak",
    "location": "Menu PIMO-TRAK Industrial (header)",
    "action": "Navega para.",
    "effects": "Abre a vista industrial correspondente.",
    "featureIds": [
      "pimo-trak",
      "modulo-industrial"
    ]
  },
  {
    "id": "industrial-nav-quality",
    "label": "Quality",
    "iconName": "adminTools",
    "icon": null,
    "shortcut": null,
    "area": "pimo-trak",
    "location": "Menu PIMO-TRAK Industrial (header)",
    "action": "Navega para.",
    "effects": "Abre a vista industrial correspondente.",
    "featureIds": [
      "pimo-trak",
      "modulo-industrial"
    ]
  },
  {
    "id": "industrial-nav-rework",
    "label": "Rework",
    "iconName": "adminTools",
    "icon": null,
    "shortcut": null,
    "area": "pimo-trak",
    "location": "Menu PIMO-TRAK Industrial (header)",
    "action": "Navega para.",
    "effects": "Abre a vista industrial correspondente.",
    "featureIds": [
      "pimo-trak",
      "modulo-industrial"
    ]
  },
  {
    "id": "station-rodar",
    "label": "Rodar",
    "iconName": "adminTools",
    "icon": null,
    "shortcut": null,
    "area": "pimo-trak",
    "location": "StationToolbar (estações industriais)",
    "action": "OnToolMode(\"rotate\").",
    "effects": "O ecrã e o projeto atualizam-se conforme a ação.",
    "featureIds": [
      "pimo-trak",
      "modulo-industrial"
    ]
  },
  {
    "id": "industrial-nav-settings-industrial",
    "label": "Settings Industrial",
    "iconName": "adminTools",
    "icon": null,
    "shortcut": null,
    "area": "pimo-trak",
    "location": "Menu PIMO-TRAK Industrial (header)",
    "action": "Abre as definições industriais na aplicação.",
    "effects": "Abre a vista industrial correspondente.",
    "featureIds": [
      "pimo-trak",
      "modulo-industrial"
    ]
  },
  {
    "id": "station-snap",
    "label": "Snap",
    "iconName": "adminTools",
    "icon": null,
    "shortcut": null,
    "area": "pimo-trak",
    "location": "StationToolbar (estações industriais)",
    "action": "OnToggleSnap.",
    "effects": "O ecrã e o projeto atualizam-se conforme a ação.",
    "featureIds": [
      "pimo-trak",
      "modulo-industrial"
    ]
  },
  {
    "id": "industrial-nav-supervisor",
    "label": "Supervisor",
    "iconName": "adminTools",
    "icon": null,
    "shortcut": null,
    "area": "pimo-trak",
    "location": "Menu PIMO-TRAK Industrial (header)",
    "action": "Navega para.",
    "effects": "Abre a vista industrial correspondente.",
    "featureIds": [
      "pimo-trak",
      "modulo-industrial"
    ]
  },
  {
    "id": "industrial-nav-time-tracking",
    "label": "Time Tracking",
    "iconName": "adminTools",
    "icon": null,
    "shortcut": null,
    "area": "pimo-trak",
    "location": "Menu PIMO-TRAK Industrial (header)",
    "action": "Navega para.",
    "effects": "Abre a vista industrial correspondente.",
    "featureIds": [
      "pimo-trak",
      "modulo-industrial"
    ]
  },
  {
    "id": "industrial-nav-todas-as-operacoes",
    "label": "Todas as operações",
    "iconName": "adminTools",
    "icon": null,
    "shortcut": null,
    "area": "pimo-trak",
    "location": "Menu PIMO-TRAK Industrial (header)",
    "action": "Navega para.",
    "effects": "Abre a vista industrial correspondente.",
    "featureIds": [
      "pimo-trak",
      "modulo-industrial"
    ]
  },
  {
    "id": "industrial-nav-tracking",
    "label": "Tracking",
    "iconName": "adminTools",
    "icon": null,
    "shortcut": null,
    "area": "pimo-trak",
    "location": "Menu PIMO-TRAK Industrial (header)",
    "action": "Navega para.",
    "effects": "Abre a vista industrial correspondente.",
    "featureIds": [
      "pimo-trak",
      "modulo-industrial"
    ]
  },
  {
    "id": "industrial-nav-work-orders",
    "label": "Work Orders",
    "iconName": "adminTools",
    "icon": null,
    "shortcut": null,
    "area": "pimo-trak",
    "location": "Menu PIMO-TRAK Industrial (header)",
    "action": "Navega para.",
    "effects": "Abre a vista industrial correspondente.",
    "featureIds": [
      "pimo-trak",
      "modulo-industrial"
    ]
  },
  {
    "id": "showroom-mover",
    "label": "Mover",
    "iconName": "move",
    "icon": null,
    "shortcut": null,
    "area": "showroom",
    "location": "Showroom toolbar / top bar",
    "action": "SetActiveTool(\"move\").",
    "effects": "O ecrã e o projeto atualizam-se conforme a ação.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "showroom-regua",
    "label": "Régua",
    "iconName": "move",
    "icon": null,
    "shortcut": null,
    "area": "showroom",
    "location": "Showroom toolbar / top bar",
    "action": "SetActiveTool(\"measure\").",
    "effects": "O ecrã e o projeto atualizam-se conforme a ação.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "showroom-reset",
    "label": "Reset câmara",
    "iconName": "move",
    "icon": null,
    "shortcut": null,
    "area": "showroom",
    "location": "Showroom toolbar / top bar",
    "action": "ResetCamera.",
    "effects": "O ecrã e o projeto atualizam-se conforme a ação.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "showroom-rodar",
    "label": "Rodar",
    "iconName": "move",
    "icon": null,
    "shortcut": null,
    "area": "showroom",
    "location": "Showroom toolbar / top bar",
    "action": "SetActiveTool(\"rotate\").",
    "effects": "O ecrã e o projeto atualizam-se conforme a ação.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "showroom-separar-caixas",
    "label": "Separar caixas / Reunir caixas",
    "iconName": "move",
    "icon": null,
    "shortcut": null,
    "area": "showroom",
    "location": "Showroom toolbar / top bar",
    "action": "OnBoxExplodeToggle.",
    "effects": "O ecrã e o projeto atualizam-se conforme a ação.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "showroom-separar-pecas",
    "label": "Separar peças / Reunir peças",
    "iconName": "move",
    "icon": null,
    "shortcut": null,
    "area": "showroom",
    "location": "Showroom toolbar / top bar",
    "action": "OnPieceExplodeToggle.",
    "effects": "O ecrã e o projeto atualizam-se conforme a ação.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "showroom-zoom-in",
    "label": "Zoom +",
    "iconName": "move",
    "icon": null,
    "shortcut": null,
    "area": "showroom",
    "location": "Showroom toolbar / top bar",
    "action": "AdjustCameraZoom(0.9).",
    "effects": "O ecrã e o projeto atualizam-se conforme a ação.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "showroom-zoom-out",
    "label": "Zoom −",
    "iconName": "move",
    "icon": null,
    "shortcut": null,
    "area": "showroom",
    "location": "Showroom toolbar / top bar",
    "action": "AdjustCameraZoom(1.1).",
    "effects": "O ecrã e o projeto atualizam-se conforme a ação.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "home-pedir-orcamento",
    "label": "Pedir Orçamento",
    "iconName": "finance",
    "icon": null,
    "shortcut": null,
    "area": "navegacao-lateral",
    "location": "No painel Início (lado esquerdo)",
    "action": "Abre o formulário de contacto para pedir um orçamento do projeto.",
    "effects": "O pedido só é enviado depois de confirmar os dados. Abrir o formulário não inicia fabrico nem grava o projeto.",
    "featureIds": [
      "orcamentos",
      "configurador-3d"
    ]
  },
  {
    "id": "home-apagar-modulo",
    "label": "Apagar módulo",
    "iconName": "delete",
    "icon": null,
    "shortcut": null,
    "area": "navegacao-lateral",
    "location": "No painel Início, quando há um módulo selecionado",
    "action": "Remove o módulo selecionado do projeto (ícone de lixo).",
    "effects": "O módulo sai do projeto. Pode recuperar a ação com Desfazer, como nas outras formas de apagar.",
    "featureIds": [
      "configurador-3d"
    ]
  },
  {
    "id": "export-desenho-tecnico",
    "label": "Desenho Técnico (PDF)",
    "iconName": "adminDocs",
    "icon": null,
    "shortcut": null,
    "area": "exportacao",
    "location": "Na janela «Salvar e Gerar Design», em Gerar arquivo",
    "action": "Gera um PDF A4 horizontal com vistas e cotas do móvel.",
    "effects": "Descarrega o Desenho Técnico. Não substitui o PDF Técnico da lista industrial, que continua no mesmo menu. Também entra por omissão no arquivo completo (ZIP).",
    "featureIds": [
      "desenho-tecnico-pdf",
      "pdf-tecnico"
    ]
  },
  {
    "id": "relatorio-abrir-projeto-3d",
    "label": "Abrir projeto 3D",
    "iconName": "projects",
    "icon": null,
    "shortcut": null,
    "area": "relatorio-final",
    "location": "No Relatório final do projeto",
    "action": "Abre o projeto no espaço de trabalho 3D a partir do relatório.",
    "effects": "Sai da vista de fecho e entra no configurador 3D do mesmo projeto, para continuar a editar ou rever a geometria.",
    "featureIds": [
      "relatorio-final",
      "configurador-3d"
    ]
  }
]
