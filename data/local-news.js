/**
 * Novidades sincronizadas no pimo.info a partir do produto (INFO-UPDATES),
 * em linguagem para utilizadores finais. Sem detalhes internos.
 */

/** @type {{ version: string, title: string, description: string, publishedAt: string, type: string, author?: string }[]} */
export const localNewsEntries = [
  {
    version: "2026-12-27a",
    title: "Menu radial da caixa voltou com anel compacto",
    description:
      "Volta o menu radial de definições junto à caixa seleccionada no editor 3D. Inclui anel compacto com +, Notas dentro do +, Portas no cartão Abrir, ícone principal translúcido sem círculo vermelho, e posição ancorada que se repõe ao mudar de caixa.",
    publishedAt: "2026-12-27T12:00:00.000Z",
    type: "feature",
    author: "Equipa PIMO",
  },
  {
    version: "2026-12-26a",
    title: "Ordens de Trabalho e Supervisor com dados reais",
    description:
      "As páginas de Ordens de Trabalho e Supervisor voltam a listar as ordens e tarefas reais do PIMO PRO.",
    publishedAt: "2026-12-26T12:00:00.000Z",
    type: "fix",
    author: "Equipa PIMO",
  },
  {
    version: "2026-12-26b",
    title: "PIMO TRAK com ordens, tarefas e tempos reais",
    description:
      "O PIMO TRAK volta a mostrar as ordens, tarefas e tempos reais. As páginas de Supervisor deixam de falhar.",
    publishedAt: "2026-12-26T13:00:00.000Z",
    type: "fix",
    author: "Equipa PIMO",
  },
  {
    version: "2026-12-18a",
    title: "Menu radial ao seleccionar uma caixa",
    description:
      "Ao seleccionar uma caixa no editor 3D aparece um ícone flutuante de definições (pode arrastar) com um menu radial de atalhos: Mover, Rodar, Dimensões, Porta, Material e outras. Os botões originais continuam no sítio habitual.",
    publishedAt: "2026-12-18T12:00:00.000Z",
    type: "feature",
    author: "Equipa PIMO",
  },
  {
    version: "2026-12-17a",
    title: "Partilhas por convite sem conta",
    description:
      "Voltou a ser possível criar e abrir partilhas por convite sem conta. Antes podia aparecer um erro ao criar ou ao usar um convite.",
    publishedAt: "2026-12-17T12:00:00.000Z",
    type: "fix",
    author: "Equipa PIMO",
  },
  {
    version: "2026-12-10e",
    title: "PIMO Arte: formas, camadas e exportação de produção",
    description:
      "No editor do PIMO Arte pode adicionar rectângulos e elipses, gerir a visibilidade e o bloqueio de camadas, e inserir letras da grelha na placa. A pré-visualização 3D continua a ser uma estimativa visual, não um modelo industrial. A exportação de produção gera um PDF válido dentro do ZIP, aplica a escala às peças, mantém os contornos DXF separados e bloqueia lotes incompletos ou geometria desactualizada depois de alterar texto.",
    publishedAt: "2026-12-10T16:00:00.000Z",
    type: "feature",
    author: "Equipa PIMO",
  },
  {
    version: "2026-12-10d",
    title: "PIMO DRILL: face do furo e rasgos só leitura",
    description:
      "No PIMO DRILL a face de cada furo (face ou espessura) passa a ser considerada na vista 2D/3D. Os rasgos importados aparecem só para leitura no painel e no visualizador 2D; a edição de rasgos ainda não está disponível.",
    publishedAt: "2026-12-10T15:00:00.000Z",
    type: "fix",
    author: "Equipa PIMO",
  },
  {
    version: "2026-12-10c",
    title: "Industrial: páginas em preparação bem identificadas",
    description:
      "As páginas ainda em preparação (Eventos, Operações, Qualidade, Retrabalho, Tempos, Tracking e Definições industriais) passam a indicar claramente que não estão ligadas a dados de produção reais. A página principal do Industrial identifica as peças do canvas como demonstração visual.",
    publishedAt: "2026-12-10T14:00:00.000Z",
    type: "fix",
    author: "Equipa PIMO",
  },
  {
    version: "2026-12-10b",
    title: "Nesting V3 deixa de gravar o projecto ao abrir",
    description:
      "A estação Nesting V3 deixa de gravar automaticamente o projecto do editor e de substituir o estado industrial ao abrir essa página. Continua a poder ler o projecto activo no arranque.",
    publishedAt: "2026-12-10T13:00:00.000Z",
    type: "fix",
    author: "Equipa PIMO",
  },
  {
    version: "2026-12-08g",
    title: "PIMO Arte: texto árabe e exportação laser",
    description:
      "Passa a existir o módulo PIMO Arte, aberto pelo menu Projetos PIMO no cabeçalho (✦ PIMO Arte). Permite criar texto árabe, pré-visualizar e exportar artefactos de produção laser, isolado do editor de mobiliário. A página /arte abre sem exigir login, como o editor.",
    publishedAt: "2026-12-08T20:00:00.000Z",
    type: "feature",
    author: "Equipa PIMO",
  },
  {
    version: "2026-12-08f",
    title: "Salão: aberturas estáveis, piso em perspectiva e limites ao encolher",
    description:
      "Ao editar a distância da porta ou janela, a posição deixa de saltar; mudar dobradiça, direcção ou arco já não desloca a abertura. O piso com acabamento fica visível em perspectiva. Ao encolher a sala, as caixas são trazidas para dentro do espaço útil; as posições X/Y/Z no painel também respeitam os limites. Com Bloquear sala, a edição de paredes no viewer e as zonas ficam desactivadas.",
    publishedAt: "2026-12-08T19:00:00.000Z",
    type: "fix",
    author: "Equipa PIMO",
  },
  {
    version: "2026-12-08e",
    title: "Salão: HUD PIMO Info, contorno fechado e cartão limpo",
    description:
      "As medidas da sala passam para o painel PIMO Info HUD no canto inferior esquerdo do viewer (só com o cartão Salão aberto); o rótulo 3D da zona desaparece. O atalho Salão fica na barra de ícones à esquerda. O cartão fica mais limpo (ajuda com ?, fechar com × na mesma linha do ícone, cartões de forma mais pequenos). As formas Retangular, Aberta, Em L e Em U são um único contorno fechado com cantos em mitre limpo; piso e tecto seguem o mesmo contorno. Projectos antigos abrem com o mesmo aspeto.",
    publishedAt: "2026-12-08T18:00:00.000Z",
    type: "fix",
    author: "Equipa PIMO",
  },
  {
    version: "2026-12-08d",
    title: "Salão: cutaway opaco, formas com diagrama e cotas",
    description:
      "O cutaway da sala esconde por completo (já não translúcidas) as paredes e o tecto entre a câmara e o interior, em qualquer ângulo. As formas Retangular, Aberta, Em L e Em U passam a cartões visuais com diagrama. A lista de paredes e aberturas mostra cotas e selecção mais clara.",
    publishedAt: "2026-12-08T16:00:00.000Z",
    type: "fix",
    author: "Equipa PIMO",
  },
  {
    version: "2026-12-08c",
    title: "Salão: acabamentos cosméticos e Tecto visível",
    description:
      "No Salão pode pintar paredes (cor e presets), aplicar papéis de parede leves e escolher acabamento do tecto e do piso (madeira, azulejo, betão, vinil). Vigas e colunas têm cor e as vigas podem ir ao longo da largura ou da profundidade. O tecto esconde-se na vista superior e o interruptor «Tecto visível» passa a funcionar de verdade. Tudo cosmético, sem afectar a lista de corte nem o CNC.",
    publishedAt: "2026-12-08T15:00:00.000Z",
    type: "feature",
    author: "Equipa PIMO",
  },
  {
    version: "2026-12-08b",
    title: "Salão: folgas para remate, portas e instalações",
    description:
      "O Salão mostra a folga para remate (por exemplo, faltam 23 mm) e permite aplicar essa medida nos remates existentes. Há auto-ocultar paredes à frente da câmara, controlo completo de portas (lado, direcção, arco), colunas e vigas, e marcadores de instalações (tomada, interruptor, água, esgoto). A sala continua só contextual e não altera a lista de corte, os ficheiros CNC nem o PDF.",
    publishedAt: "2026-12-08T14:00:00.000Z",
    type: "feature",
    author: "Equipa PIMO",
  },
  {
    version: "2026-12-08a",
    title: "Salão: presets de forma, Enquadrar sala e limites",
    description:
      "No Salão a edição fica mais estável: as medidas confirmam ao sair do campo. Há presets Retangular, Aberta, Em L e Em U, botão Enquadrar sala, e com o bloqueio activo as caixas respeitam os limites da sala. Portas e janelas já não podem ser maiores do que a parede. Textos da câmara e vários rótulos ficaram em português.",
    publishedAt: "2026-12-08T13:00:00.000Z",
    type: "feature",
    author: "Equipa PIMO",
  },
  {
    version: "2026-12-07y",
    title: "Separador Botões no painel Info",
    description:
      "No painel Info do PIMO PRO existe agora o separador «Botões», com a descrição em português de cada botão e ícone.",
    publishedAt: "2026-12-08T12:00:00.000Z",
    type: "feature",
    author: "Equipa PIMO",
  },
  {
    version: "2026-12-07x",
    title: "Inserir caixa nesta secção sob o SEPARADOR",
    description:
      "Em cada SEPARADOR pode usar «Inserir caixa nesta secção». A caixa nova fica no vão por baixo do SEP, ligada ao módulo base, sem pés, e acompanha o módulo base se o mover.",
    publishedAt: "2026-12-08T11:00:00.000Z",
    type: "feature",
    author: "Equipa PIMO",
  },
  {
    version: "2026-12-07w",
    title: "Portas com abertura para cima ou para baixo no 3D",
    description:
      "As portas com abertura para cima ou para baixo mantêm a posição correcta no visualizador 3D ao editar a altura. Já não passam a abrir sempre à esquerda depois de alterar a medida.",
    publishedAt: "2026-12-08T10:00:00.000Z",
    type: "fix",
    author: "Equipa PIMO",
  },
  {
    version: "2026-12-07v",
    title: "Altura de cada prateleira e lado no DIV",
    description:
      "Pode editar a altura de cada prateleira. Sem DIVISÓRIO, define na ficha de prateleiras. Com DIVISÓRIO, as alturas exactas e o lado esquerdo ou direito ficam no painel DIVISÓRIOS.",
    publishedAt: "2026-12-08T09:00:00.000Z",
    type: "feature",
    author: "Equipa PIMO",
  },
  {
    version: "2026-12-07u",
    title: "Pés: mínimo 40 mm, avisos e cotas A pés / A corpo",
    description:
      "A altura mínima dos pés continua a ser 40 mm. Caixas ligadas a uma secção de outra caixa ficam sem pés. O aviso de pés altos deixa de aparecer com pés padrão (100 mm) em gavetas típicas e só propõe reduzir quando faz sentido. Nas cotas do conjunto, com pés homogéneos, vê A pés e A corpo além de A total.",
    publishedAt: "2026-12-08T08:00:00.000Z",
    type: "fix",
    author: "Equipa PIMO",
  },

  {
    version: "2026-12-07t",
    title: "Gavetas embutidas na caixa",
    description:
      "No painel Gavetas pode ativar «Gavetas embutidas na caixa» para ter gavetas, porta e prateleiras no mesmo módulo. Com SEPARADOR, as gavetas ficam na secção de baixo e a porta começa logo acima; pode pôr várias gavetas nessa zona.",
    publishedAt: "2026-12-08T07:00:00.000Z",
    type: "feature",
    author: "Equipa PIMO",
  },
  {
    version: "2026-12-07s",
    title: "Porta dupla também em cima e baixo",
    description:
      "Na Porta dupla pode escolher Esquerda/direita (como antes) ou Cima e baixo. No modo cima/baixo, cada folha tem a sua altura editável e as folgas ficam correctas. Projetos antigos sem esta opção continuam com esquerda/direita.",
    publishedAt: "2026-12-08T06:00:00.000Z",
    type: "feature",
    author: "Equipa PIMO",
  },
  {
    version: "2026-12-07r",
    title: "Documentação usa o termo caixa",
    description:
      "Na ajuda e na documentação visível do PIMO PRO o termo é caixa (já não caixote). O botão de idioma no cabeçalho continua desativado, com a indicação Tradução em breve.",
    publishedAt: "2026-12-08T05:00:00.000Z",
    type: "fix",
    author: "Equipa PIMO",
  },
  {
    version: "2026-12-07q",
    title: "Partilhar mostra o nome do projeto",
    description:
      "Em Meus Projetos, o botão Partilhar mostra o nome do projeto. Assim evita partilhar o cartão errado quando há vários projetos parecidos.",
    publishedAt: "2026-12-08T04:00:00.000Z",
    type: "fix",
    author: "Equipa PIMO",
  },
  {
    version: "2026-12-07p",
    title: "Notas, caixas novas e Melamina Branco Mate",
    description:
      "As notas do projeto ficam guardadas com o projeto (já não são só locais) e continuam visíveis com uma caixa selecionada. Esc limpa a seleção. Cada caixa nova aparece com 600×720×560 mm ao lado da anterior, com estrutura de 19 mm. Novo material Melamina Branco Mate 19 mm. O cabeçalho da lista de corte e do PDF usa designer e cliente quando existirem. A opção 18 mm saiu do seletor rápido de espessura.",
    publishedAt: "2026-12-08T03:00:00.000Z",
    type: "update",
    author: "Equipa PIMO",
  },
  {
    version: "2026-12-07o",
    title: "Posição X, Y e Z em mm e Bloquear guardado",
    description:
      "Na caixa selecionada, Dimensões da caixa passa a ter campos de posição X, Y e Z em milímetros para colocar a caixa com precisão. O estado Desbloquear/Bloquear da toolbar 3D fica guardado no projeto e mantém-se depois de recarregar a página.",
    publishedAt: "2026-12-08T02:00:00.000Z",
    type: "feature",
    author: "Equipa PIMO",
  },
  {
    version: "2026-12-07n",
    title: "Medidas da porta só atualizam ao confirmar",
    description:
      "No painel Portas, a largura e a altura só são atualizadas quando confirma o valor (Enter ou ao sair do campo). Já não salta para 40 mm a cada tecla enquanto escreve medidas como 278.",
    publishedAt: "2026-12-08T01:00:00.000Z",
    type: "fix",
    author: "Equipa PIMO",
  },
  {
    version: "2026-12-07m",
    title: "Escolha o número de dobradiças por porta",
    description:
      "No card Portas, no detalhe de cada porta, pode escolher de 2 a 7 dobradiças ou Automático (Regras da Porta). A distribuição evita os separadores, com folga de 50 mm.",
    publishedAt: "2026-12-08T00:00:00.000Z",
    type: "feature",
    author: "Equipa PIMO",
  },
  {
    version: "2026-12-07l",
    title: "Sessão estável enquanto trabalha",
    description:
      "A sessão do PIMO PRO mantém-se ativa enquanto trabalha. Já não aparecem pedidos inesperados para voltar a entrar a meio do trabalho.",
    publishedAt: "2026-12-07T23:30:00.000Z",
    type: "fix",
    author: "Equipa PIMO",
  },
  {
    version: "2026-12-07k",
    title: "Dobradiças afastam-se do SEPARADOR",
    description:
      "Quando uma dobradiça da porta coincide com um SEPARADOR, sobe ou desce automaticamente para ficar pelo menos a 50 mm do separador. Aplica-se ao que vê no ecrã e à furação CNC de produção.",
    publishedAt: "2026-12-07T23:00:00.000Z",
    type: "fix",
    author: "Equipa PIMO",
  },
  {
    version: "2026-12-07j",
    title: "Furos de SEPARADOR e DIVISÓRIO acompanham a profundidade",
    description:
      "Ao alterar a profundidade de um SEPARADOR ou DIVISÓRIO, os furos nas laterais (ou no cima e no fundo) acompanham a nova profundidade da peça. A mudança aparece no ecrã 3D e nos ficheiros de produção.",
    publishedAt: "2026-12-07T22:00:00.000Z",
    type: "fix",
    author: "Equipa PIMO",
  },
  {
    version: "2026-12-07i",
    title: "SEPARADOR com a largura exacta do vão interno",
    description:
      "O SEPARADOR fixo passa a ter a largura exacta do vão interno. Exemplo: numa caixa de 650 mm com chapa de 19 mm, o separador fica com 612 mm (antes 610 mm). A folga de 1 mm por lado continua só nas prateleiras móveis. Vê-se na vista 3D e na lista de corte.",
    publishedAt: "2026-12-07T21:00:00.000Z",
    type: "fix",
    author: "Equipa PIMO",
  },
  {
    version: "2026-12-07h",
    title: "Sessão estável e orçamento para visitantes",
    description:
      "A sessão mantém-se ao recarregar o browser até terminar sessão; falhas de rede passageiras já não a cortam. Se a sessão deixar de ser válida, aparece uma mensagem clara e o trabalho local fica guardado. Visitantes continuam a poder pedir orçamento; se houver demasiados pedidos seguidos, a app pede para tentar mais tarde.",
    publishedAt: "2026-12-07T20:00:00.000Z",
    type: "update",
    author: "Equipa PIMO",
  },
  {
    version: "2026-12-07g",
    title: "Alinhamento em mm, menu com várias peças e arranque mais rápido",
    description:
      "Ao alinhar peças no editor 3D, a distância aparece em milímetros. Com várias peças selecionadas, o menu de contexto oferece alinhar. Endereços inexistentes mostram uma página «não encontrada» em vez de voltar ao início sem aviso. O editor arranca mais leve e rápido.",
    publishedAt: "2026-12-07T19:00:00.000Z",
    type: "update",
    author: "Equipa PIMO",
  },
  {
    version: "2026-12-07f",
    title: "Importar envio, painéis estreitos, sombras e permissão ao gravar",
    description:
      "A importação a partir do ficheiro de envio (pimo-envio) volta a funcionar com mensagem clara de sucesso ou de erro. Em ecrãs estreitos os painéis laterais fecham sozinhos para dar espaço ao desenho. As sombras do visualizador 3D ficam mais leves e a vista mais fluida. Sem permissão para alterar um projeto, a gravação mostra essa mensagem em vez de «projeto não encontrado».",
    publishedAt: "2026-12-07T18:00:00.000Z",
    type: "update",
    author: "Equipa PIMO",
  },
  {
    version: "2026-12-07e",
    title: "Ícone, imagem de partilha e rodapé mais acessíveis",
    description:
      "O ícone do PIMO PRO no browser e a imagem que aparece ao partilhar um link ficaram mais leves, por isso carregam mais depressa. Os links do rodapé passaram a ter nomes acessíveis, o que facilita a navegação só com teclado e com leitores de ecrã.",
    publishedAt: "2026-12-07T17:00:00.000Z",
    type: "update",
    author: "Equipa PIMO",
  },
  {
    version: "2026-12-07d",
    title: "Editor mais estável: Início, zoom, WebGL e Ajuda",
    description:
      "O botão Início já não recarrega a rota. O zoom no visualizador 3D fica mais suave. No painel da caixa, a Altura mostra corpo, pés e total, e as profundidades têm texto de ajuda. Sem WebGL aparece uma mensagem clara. O idioma fica desativado até haver tradução. Ao ir à Ajuda pede confirmação. Se a memória local encher, surge um aviso. Páginas em falta mostram um 404 real.",
    publishedAt: "2026-12-07T16:00:00.000Z",
    type: "update",
    author: "Equipa PIMO",
  },
  {
    version: "2026-12-07c",
    title: "Janela Projetos, botão NOVO e partilhas mais claras",
    description:
      "A janela de projetos cabe no ecrã com botões sempre visíveis e fecha com Escape depois de criar. O botão NOVO deixa claro que só limpa o trabalho local neste browser. Nas partilhas aparece uma confirmação e o nome da conta quando é conhecido.",
    publishedAt: "2026-12-07T15:00:00.000Z",
    type: "update",
    author: "Equipa PIMO",
  },
  {
    version: "2026-12-07b",
    title: "Nome do projeto sem apagar outro",
    description:
      "Criar ou gravar um projeto deixa de poder apagar outro com o mesmo nome. Cada projeto fica ligado a um identificador estável; o nome é só o título. Renomear atualiza o título sem substituir ficheiros de outros projetos.",
    publishedAt: "2026-12-07T14:00:00.000Z",
    type: "fix",
    author: "Equipa PIMO",
  },
  {
    version: "2026-12-07",
    title: "Seta Y do gizmo eleva caixas no viewer",
    description:
      "Com Mover ativo, a seta Y eleva caixas sem pés ou já libertadas do chão (armários de parede e empilhamento). Caixas de chão com pés continuam assentes por omissão; ao arrastar Y libertam a altura e guardam a posição. Desativar os pés no cartão da caixa continua a funcionar.",
    publishedAt: "2026-12-07T13:00:00.000Z",
    type: "update",
    author: "Equipa PIMO",
  },
  {
    version: "2026-12-07",
    title: "Gravação online e indicador de estado",
    description:
      "Visitantes e contas pendentes passam a gravar os projetos online. Há um indicador claro de gravação (local, online ou falha) com o botão Tentar novamente. Se a conta não tiver acesso a um projeto, o rascunho local deixa de abrir automaticamente (a cópia local mantém-se).",
    publishedAt: "2026-12-07T12:00:00.000Z",
    type: "update",
    author: "Equipa PIMO",
  },
  {
    version: "2026-11-11",
    title: "Relatório final com vista 3D e PDF profissional",
    description:
      "O Relatório final passa a ter visualização geométrica 3D do projeto, botão Abrir projeto 3D, lista de caixas com os mesmos identificadores das etiquetas, PDF profissional alinhado com a vista, imagens atualizadas quando está online, e painéis de produção só depois de emitida a ordem de trabalho.",
    publishedAt: "2026-11-11T12:00:00.000Z",
    type: "feature",
    author: "Equipa PIMO",
  },
  {
    version: "2026-11-10",
    title: "Botão Desenho Técnico no viewer",
    description:
      "Na barra de ferramentas do espaço 3D, a seguir a Design Industrial, o botão Desenho Técnico alterna uma vista de linhas do mobiliário no mesmo viewer, sem alterar o projeto.",
    publishedAt: "2026-11-10T12:00:00.000Z",
    type: "feature",
    author: "Equipa PIMO",
  },

  {
    version: "2026-11-10",
    title: "Medidas do Conjunto com cotas estáveis",
    description:
      "As cotas de Medidas do Conjunto no ecrã ficam legíveis e estáveis ao aproximar ou afastar a câmara. A escala das etiquetas foi corrigida.",
    publishedAt: "2026-11-10T12:01:00.000Z",
    type: "fix",
    author: "Equipa PIMO",
  },
  {
    version: "2026-11-08",
    title: "PDF de Desenho Técnico com arestas e cotas mais claras",
    description:
      "O PDF mostra arestas de painéis, portas, gavetas e remates com cotas técnicas (setas e linhas auxiliares). Vistas ortográficas mais limpas, cotas gerais mantidas e cotas de componentes só quando ativadas; cotas internas um pouco afastadas do contorno.",
    publishedAt: "2026-11-08T12:00:00.000Z",
    type: "update",
    author: "Equipa PIMO",
  },
  {
    version: "2026-11-08",
    title: "Portas: vistas sem prateleiras através das frentes",
    description:
      "Com portas, a vista frontal e a isométrica deixam de mostrar prateleiras através das frentes. A isométrica mostra menos arestas traseiras; arestas atrás de faces opacas são cortadas.",
    publishedAt: "2026-11-08T12:01:00.000Z",
    type: "fix",
    author: "Equipa PIMO",
  },
  {
    version: "2026-11-05",
    title: "Exportar linhas com contornos técnicos",
    description:
      "No modo foto, Exportar linhas (PNG) mostra contornos técnicos de painéis, prateleiras, portas e frentes, em vez da caixa envolvente vazia.",
    publishedAt: "2026-11-05T12:00:00.000Z",
    type: "update",
    author: "Equipa PIMO",
  },
  {
    version: "2026-11-03",
    title: "Guia completo do Desenho Técnico na Ajuda",
    description:
      "Na Ajuda do PIMO PRO há um guia do Desenho Técnico com imagens e PDFs reais, exemplos de tipologias (caixa de forno, módulo clássico, canto, divisória, gavetas, portas duplas, remates múltiplos, roupeiro), explicação de remates, cotas e símbolos. Abre a partir da Ajuda e da Exportação.",
    publishedAt: "2026-11-03T20:00:00.000Z",
    type: "feature",
    author: "Equipa PIMO",
  },
  {
    version: "2026-11-03",
    title: "Desenho Técnico (PDF) na exportação",
    description:
      "Em Salvar e Gerar Design há a opção Desenho Técnico (PDF): documento A4 horizontal com vistas e cotas do móvel. Não substitui o PDF Técnico industrial, que continua disponível.",
    publishedAt: "2026-11-03T18:00:00.000Z",
    type: "feature",
    author: "Equipa PIMO",
  },
  {
    version: "2026-11-03",
    title: "Arquivo completo inclui o Desenho Técnico",
    description:
      "O ZIP do arquivo completo passa a incluir por omissão o Desenho Técnico (PDF) com vistas e cotas, além do PDF Técnico da lista industrial.",
    publishedAt: "2026-11-03T18:01:00.000Z",
    type: "update",
    author: "Equipa PIMO",
  },
  {
    version: "2026-11-02",
    title: "Pedir Orçamento no painel Início",
    description:
      "O botão Pedir Orçamento abre um formulário de contacto. O pedido só é enviado depois de confirmar os dados. Abrir o formulário não inicia fabrico nem grava o projeto.",
    publishedAt: "2026-11-02T12:00:00.000Z",
    type: "feature",
    author: "Equipa PIMO",
  },
  {
    version: "2026-11-02",
    title: "Pedido de orçamento sem preço automático",
    description:
      "O pedido enviado (Início ou Exportação) inclui contacto, projeto, módulos e notas. A equipa confirma os preços na resposta. Os valores do resumo só aparecem a contas com permissão para ver preços.",
    publishedAt: "2026-11-02T12:01:00.000Z",
    type: "update",
    author: "Equipa PIMO",
  },
  {
    version: "2026-11-02",
    title: "Apagar módulo no painel Início",
    description:
      "Com um módulo selecionado, o ícone de lixo remove-o do projeto. Pode recuperar a ação com Desfazer, como nas outras formas de apagar.",
    publishedAt: "2026-11-02T12:02:00.000Z",
    type: "feature",
    author: "Equipa PIMO",
  },
  {
    version: "2026-11-02",
    title: "Configuração do módulo alinhada ao catálogo",
    description:
      "Na janela de configuração do painel Móveis, os valores iniciais coincidem com o modelo do catálogo. Ao adicionar, a configuração confirmada aplica-se só a esse módulo, incluindo zero gavetas ou sem porta.",
    publishedAt: "2026-11-02T12:03:00.000Z",
    type: "fix",
    author: "Equipa PIMO",
  },
  {
    version: "2026-11-02",
    title: "Configuração de módulos no telemóvel",
    description:
      "Em ecrãs estreitos, a janela de configuração abre como folha inferior com scroll e o botão Adicionar ao projeto fica sempre acessível. Em ecrãs largos mantém-se ao lado do painel.",
    publishedAt: "2026-11-02T12:04:00.000Z",
    type: "update",
    author: "Equipa PIMO",
  },
  {
    version: "2026-11-02",
    title: "Novos módulos alinhados ao lado",
    description:
      "Ao adicionar um módulo sem outro selecionado, o novo fica alinhado ao lado dos existentes em vez de aparecer por cima.",
    publishedAt: "2026-11-02T12:05:00.000Z",
    type: "fix",
    author: "Equipa PIMO",
  },
  {
    version: "2026-11-02",
    title: "Caixas novas sem aviso de rotação inválida",
    description:
      "Depois de criar uma caixa, as rotações X, Y e Z começam com valor neutro. Deixa de aparecer o aviso de rotação inválida logo após criar.",
    publishedAt: "2026-11-02T12:06:00.000Z",
    type: "fix",
    author: "Equipa PIMO",
  },
  {
    version: "2026-11-02",
    title: "Nomes únicos em projetos novos",
    description:
      "Cada projeto novo recebe automaticamente um nome diferente dos já existentes. Projetos com o mesmo nome escrito à mão continuam separados e a lista deixa de mostrar duplicados.",
    publishedAt: "2026-11-02T12:07:00.000Z",
    type: "update",
    author: "Equipa PIMO",
  },
  {
    version: "2026-11-02",
    title: "Marca Pimo casa e Remate Completo",
    description:
      "A aplicação PIMO PRO mostra a marca Pimo casa no cabeçalho, rodapé (© 2026 Pimo casa), página de apresentação, textos de ajuda e no PDF de nesting. O remate do tipo completo chama-se Remate Completo.",
    publishedAt: "2026-11-02T12:08:00.000Z",
    type: "update",
    author: "Equipa PIMO",
  },
]
