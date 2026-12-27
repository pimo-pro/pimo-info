# SYNC-MAP: pimo-criativo → pimo.info

Mapa operacional para sincronizar mudanças da aplicação **PIMO PRO** (repositório `pimo-criativo`) com o centro de ajuda `pimo.info`.

Fonte de entrada no criativo: `INFO-UPDATES.md` (campos: data, tipo `adicionado` / `alterado` / `removido`, área, onde, o que muda).

Este ficheiro diz, por área, **o que atualizar no pimo-info**. Não altera o código do criativo.

## Regras gerais

1. Ler só entradas novas ou ainda não sincronizadas em `INFO-UPDATES.md`.
2. Atualizar primeiro as fontes em `data/*.js` e as páginas MDX; depois regenerar artefactos.
3. Nome público da app: **PIMO PRO**. Não renomear sistemas (PIMO TRAK, PIMO PROJETOS, PIMO NESTING, PIMO INDUSTRIAL, PIMO DRILL) nem domínios (`pimo.pro`, etc.).
4. Sem travessão tipográfico (`—` / `–`) em texto público.
5. Após editar: `npm run check` (regenera `llms.txt`, `llms-full.txt`, `public/data/*`, `docs/COVERAGE.md`, sitemap, mini-sites) e, se for publicar, push para `main` (deploy FTPS).
6. **Só clientes e utilizadores (obrigatório):** o pimo.info publica apenas o que interessa a quem usa o PIMO PRO: novidades, melhorias e correções visíveis, em ajuda simples. Entradas do `INFO-UPDATES.md` só entram nessa perspetiva. **Nunca publicar** informação pessoal ou interna: dono/administrador da plataforma, agentes de IA, Cursor, bots, logins especiais, API, chaves, palavras-passe (exceto texto legítimo de «recuperar palavra-passe»), registos de trabalho interno, notas técnicas de desenvolvimento, servidor/infra/segurança interna, tokens, BFF, persistência, CI, PRs, batches de estabilidade, listagens privilegiadas, projetos órfãos/legado, rotas de gestão interna. Reescrever só a experiência do utilizador (ex.: entrar na conta, terminar sessão, Meus Projetos, mensagens de erro claras). O `npm run check` falha se o output público contiver termos proibidos (ver `scripts/check-no-internal-admin.cjs`).

### Artefactos sempre regenerados por `npm run kb:generate` / `npm run check`

Não editar à mão (são gerados):

- `public/llms.txt`
- `public/llms-full.txt`
- `public/sitemap.xml`
- `public/data/*.json` (inclui `buttons.json`, `systems.json`, `features.json`, `export-formats.json`, `pages.json`, `coverage.json`, …)
- `docs/COVERAGE.md` (via `scripts/generate-coverage.cjs`)
- `public/sub/*/index.html` (mini-sites)

Se a mudança afetar cobertura de rotas/conceitos, editar também `scripts/generate-coverage.cjs` antes de regenerar.

---

## Mapa por área (`INFO-UPDATES.md` → pimo.info)

### `botoes`

| O quê | Onde no pimo.info |
|---|---|
| Catálogo SSOT | `data/buttons.js` (e, se o fluxo do projeto usar rebuild a partir do criativo, `scripts/build-buttons-catalog.cjs`) |
| Página | `/pt-pt/referencia/botoes/` → `pages/pt-pt/referencia/botoes.mdx` |
| Índice referência | `pages/pt-pt/referencia/index.mdx`, `pages/pt-pt/referencia/_meta.js` |
| UI que lê o catálogo | `components/ButtonsCatalog.jsx` |
| Na app | Painel Info → separador **Botões** (descrição em português de cada controlo) |
| Novidades | `data/local-news.js` → `/pt-pt/novidades/` |
| Cobertura | `scripts/generate-coverage.cjs` (domínio `domain-buttons`) |
| Regenerar | `llms.txt`, `llms-full.txt`, `public/data/buttons.json`, sitemap se houver página nova |

**Adicionado:** entrada em `data/buttons.js` + texto na página de botões se o rótulo/área for novo.  
**Alterado:** atualizar campos (label, location, action, effects, shortcut, icon, sourceFile).  
**Removido:** retirar a entrada do catálogo; se a área inteira desaparecer, limpar secção na página e referências em features/sistemas.  
**Ignorar (não publicar):** toggle interno `?btnids=1`, números `£N` sobre controlos, e notas sobre PDF/cutlist/exportações ligadas a esse modo de inventário.

---

### `sistemas/trak`

| O quê | Onde no pimo.info |
|---|---|
| SSOT sistema | `data/systems.js` (`id: pimo-trak`) |
| Página sistema | `/pt-pt/sistemas-pimo/pimo-trak/` → `pages/pt-pt/sistemas-pimo/pimo-trak.mdx` |
| Índice sistemas | `pages/pt-pt/sistemas-pimo/index.mdx`, `_meta.js` |
| Feature relacionada | `data/features.js` (`pimo-trak`), `/pt-pt/funcionalidades/pimo-trak/` |
| Estações / industrial | `/pt-pt/funcionalidades/estacoes-industriais/`, `/pt-pt/funcionalidades/modulo-industrial/` |
| Guia | `/pt-pt/guias-utilizador/pimo-trak/` |
| Docs técnicas | `/pt-pt/documentacao-tecnica/sistema-industrial/` (se a mudança for de runtime/fases) |
| Glossário | `data/glossary.js` + `/pt-pt/glossario/` (termos TRAK / work order / UEE) |
| Fluxo | `/pt-pt/como-funciona/` + `data/modules.js` se o fluxo mudar |
| Cobertura | `scripts/generate-coverage.cjs` (`sys-trak`, rotas `route-work-orders`, `route-tracking`, …) |
| UI | `components/SystemsSections.jsx` |

**Removido:** não apagar o sistema sem decisão explícita do produto; marcar `status` / `statusNotes` em `data/systems.js` e na página; retirar da navegação só se for descontinuado de forma definitiva.

---

### `sistemas/projetos`

| O quê | Onde no pimo.info |
|---|---|
| SSOT | `data/systems.js` (`id: pimo-projetos`) |
| Página | `/pt-pt/sistemas-pimo/pimo-projetos/` |
| Feature / análise | `/pt-pt/funcionalidades/analise-projetos/`, guia `/pt-pt/guias-utilizador/gerir-projetos/` |
| Conta / acesso (login gate) | `/pt-pt/funcionalidades/conta-e-acesso/` |
| Cobertura | `route-projetos`, `route-projetos-analise`, `sys-projetos` em `scripts/generate-coverage.cjs` |

---

### `sistemas/nesting`

| O quê | Onde no pimo.info |
|---|---|
| SSOT | `data/systems.js` (`id: pimo-nesting`) |
| Página sistema | `/pt-pt/sistemas-pimo/pimo-nesting/` |
| Feature Fast/PRO | `data/features.js` (`nesting-fast-pro`), `/pt-pt/funcionalidades/nesting-fast-pro/` |
| Guia | `/pt-pt/guias-utilizador/nesting-layout-corte/` |
| Exportação ligada | `/pt-pt/funcionalidades/exportacao-tcn-drill-xml/`, `/pt-pt/guias-utilizador/exportacao/` |
| Glossário | termos nesting / cutlist / chapa |
| Cobertura | `sys-nesting`, `route-nesting-v3`, `domain-nesting` |

---

### `sistemas/industrial`

| O quê | Onde no pimo.info |
|---|---|
| SSOT | `data/systems.js` (`id: pimo-industrial`) |
| Página | `/pt-pt/sistemas-pimo/pimo-industrial/` |
| Feature | `/pt-pt/funcionalidades/modulo-industrial/`, `/pt-pt/funcionalidades/estacoes-industriais/` |
| Docs | `/pt-pt/documentacao-tecnica/sistema-industrial/` |
| Fluxo / módulos | `data/modules.js`, `/pt-pt/como-funciona/` |
| Cobertura | `sys-industrial`, rotas `route-industrial`, `route-ops-*`, estações, quality/rework/time/events |

---

### `sistemas/drill`

| O quê | Onde no pimo.info |
|---|---|
| SSOT | `data/systems.js` (`id: pimo-drill`) |
| Página | `/pt-pt/sistemas-pimo/pimo-drill/` |
| Exportação relacionada | `/pt-pt/funcionalidades/exportacao-tcn-drill-xml/`, `data/exportFormats.js` (Drill XML) |
| Glossário | termos Drill XML / furação |
| Cobertura | `sys-drill`, `route-pimo-drill` (muitas vezes `em-desenvolvimento`) |

Manter `status` alinhado com o criativo (`em-desenvolvimento` / `parcial` / `disponivel`).

---

### `funcionalidades`

| O quê | Onde no pimo.info |
|---|---|
| SSOT | `data/features.js` |
| Páginas | `/pt-pt/funcionalidades/<slug>/` → `pages/pt-pt/funcionalidades/<slug>.mdx` |
| Índice / nav | `pages/pt-pt/funcionalidades/index.mdx`, `_meta.js` |
| Guias espelho (se existirem) | `pages/pt-pt/guias-utilizador/` |
| Botões ligados | `data/buttons.js` (`featureIds`) |
| Sistemas ligados | `data/systems.js` (`relatedFeatureIds`) |
| Hub | `/pt-pt/`, `/pt-pt/primeiros-passos/` se o fluxo de onboarding mudar |
| Cobertura | itens `domain-*` / `route-*` em `scripts/generate-coverage.cjs` |

**Página nova:** ver secção [Criar página nova](#criar-página-nova).

Para **PIMO Arte** (`/arte`, menu Projetos PIMO): ver [`funcionalidades` (PIMO Arte)](#funcionalidades-pimo-arte).

---

### `funcionalidades` (PIMO Arte)

Módulo de texto árabe e exportação laser (rota `/arte`), isolado do editor de mobiliário. Só o que o utilizador final vê.

| O quê | Onde no pimo.info |
|---|---|
| Página canónica | `/pt-pt/funcionalidades/pimo-arte/` → `pages/pt-pt/funcionalidades/pimo-arte.mdx` |
| Feature | `data/features.js` (`id: pimo-arte`) |
| Índice funcionalidades | `pages/pt-pt/funcionalidades/index.mdx`, `_meta.js` |
| Conta / acesso (abre sem login) | `/pt-pt/funcionalidades/conta-e-acesso/` |
| Botões | `data/buttons.js` (`nav-app-arte`, `header-projects-switcher`) |
| Glossário | `data/glossary.js` (PIMO Arte) |
| Novidades | `data/local-news.js` → `/pt-pt/novidades/` |
| Cobertura | `route-arte`, `domain-arte` em `scripts/generate-coverage.cjs` |

**Adicionado / alterado:** actualizar texto árabe, pré-visualização, exportação laser, abertura sem login e isolamento do editor; regenerar artefactos.  
**Removido:** marcar na página se o módulo ou o atalho do menu deixar de existir; actualizar botões e cobertura.  
**Ignorar:** detalhe interno de fontes/rotas SPA, caminhos de código, painéis de administração, inventário £N / btnids.

---

### `exportacao`

| O quê | Onde no pimo.info |
|---|---|
| SSOT formatos | `data/exportFormats.js` |
| Feature canónica | `/pt-pt/funcionalidades/exportacao-tcn-drill-xml/` (+ redirect antigo `exportacao-cnc-tcn-drill-xml` no `.htaccess`, não reintroduzir no sitemap) |
| PDF técnico (Workspace) | `/pt-pt/funcionalidades/pdf-tecnico/` + secção no guia; aviso **Erro ao gerar PDF técnico.** se a geração falhar (cutlist/etiquetas inalterados) |
| Guia | `/pt-pt/guias-utilizador/exportacao/` |
| Glossário | TCN, Drill XML, ZIP, cutlist, etiquetas UEE |
| Lista de corte / nesting | páginas e features relacionadas |
| FAQ | `/pt-pt/perguntas-frequentes/` se a pergunta mudar |
| Cobertura | `domain-exports`, `domain-tcn`, `domain-pdf`, … |

**Removido (formato):** marcar `status` no `exportFormats.js` (não inventar disponibilidade); retirar da tabela do guia e do glossário se deixou de existir; não deixar URL canónica a apontar para página morta.

---

### `projetos`

Área da gestão de projetos na app (lista, detalhe, showroom, guardar/abrir), distinta do sistema **PIMO PROJETOS**. Só o que o utilizador da conta vê (Meus Projetos, abrir no editor 3D). Ignorar entradas só de gestão interna.

| O quê | Onde no pimo.info |
|---|---|
| Guia | `/pt-pt/guias-utilizador/gerir-projetos/` |
| Conta / painel | `/pt-pt/funcionalidades/conta-e-acesso/`, `/pt-pt/primeiros-passos/` |
| Preferências | `/pt-pt/funcionalidades/definicoes/` |
| Showroom / viewer / editor 3D | `/pt-pt/funcionalidades/configurador-3d/` (secção showroom; botão Abrir no editor 3D) |
| Sistema relacionado | `/pt-pt/sistemas-pimo/pimo-projetos/` se a mudança for do módulo PROJETOS |
| Relatório | ver [`sistemas/relatorio-final`](#sistemasrelatorio-final) |
| Cobertura | `route-meus-projetos`, `route-projects`, `route-project-detail`, `route-projects-viewer`, `route-dashboard` |

---

### `sistemas/partilhas`

Partilhas de projecto (conta a conta e convite). Só o que o utilizador final vê. Rota típica `/convite` e fluxos em Meus Projetos.

| O quê | Onde no pimo.info |
|---|---|
| Página canónica | `/pt-pt/funcionalidades/conta-e-acesso/` (secção Partilhas) |
| Guia | `/pt-pt/guias-utilizador/gerir-projetos/` (secção Partilhas) |
| Sistema | `/pt-pt/sistemas-pimo/pimo-projetos/` + `data/systems.js` (`pimo-projetos`) |
| Botões | `data/buttons.js` (`shares-*`, `meus-projetos-partilhar`) |
| FAQ | `/pt-pt/perguntas-frequentes/` |
| Novidades | `data/local-news.js` → `/pt-pt/novidades/` |
| Glossário | `data/glossary.js` (PIMO PROJETOS / partilhas) |
| Cobertura | `domain-auth`, `sys-projetos` em `scripts/generate-coverage.cjs` |

**Adicionado / alterado:** actualizar partilha com conta, convite sem conta, confirmações e nomes visíveis; regenerar artefactos.  
**Removido:** marcar na página se o convite ou a partilha deixar de existir; actualizar botões e FAQ.  
**Ignorar:** detalhe interno de tokens, permissões privilegiadas, caminhos de código.

---

### `sistemas/relatorio-final`

Vista de fecho do projeto (Relatório final). Só o que o utilizador vê na app.

| O quê | Onde no pimo.info |
|---|---|
| SSOT feature | `data/features.js` (`id: relatorio-final`) |
| Página canónica | `/pt-pt/funcionalidades/relatorio-final/` → `pages/pt-pt/funcionalidades/relatorio-final.mdx` |
| Botões | `data/buttons.js` (área `relatorio-final`, ex.: Abrir projeto 3D) |
| Contraste documental | `/pt-pt/funcionalidades/analise-projetos/` |
| Configurador / abrir 3D | `/pt-pt/funcionalidades/configurador-3d/` |
| Novidades | `data/local-news.js` → `/pt-pt/novidades/` |
| Glossário | `data/glossary.js` (termo Relatório final) |
| Cobertura | `route-relatorio-final` em `scripts/generate-coverage.cjs` |

**Adicionado / alterado:** atualizar a página existente (vista 3D, Abrir projeto 3D, lista de caixas/etiquetas, PDF, imagens online, painéis de produção após ordem de trabalho); regenerar artefactos.  
**Removido:** marcar na página se um bloco deixar de existir; atualizar botões e cobertura.  
**Ignorar:** detalhe interno de sincronização, painéis só de gestão, caminhos de código.

---

### `sistemas/autenticacao`

Entrar na conta, terminar sessão e perfil (não é um sistema de produto como TRAK/PROJETOS). Só perspetiva utilizador final.

| O quê | Onde no pimo.info |
|---|---|
| Página canónica | `/pt-pt/funcionalidades/conta-e-acesso/` → `pages/pt-pt/funcionalidades/conta-e-acesso.mdx` |
| Preferências | `/pt-pt/funcionalidades/definicoes/` |
| Onboarding | `/pt-pt/primeiros-passos/` |
| FAQ | `/pt-pt/perguntas-frequentes/` (entrar, terminar sessão, sessão expirada) |
| Cobertura | `route-login`, `route-me`, `domain-auth` em `scripts/generate-coverage.cjs` |

**Adicionado / alterado:** atualizar fluxos públicos (entrar, sair, perfil, sessão estável enquanto trabalha, sessão expirada).  
**Removido:** marcar na página se um fluxo deixar de existir; atualizar FAQ e cobertura.  
**Ignorar:** detalhe interno de autenticação, gestão privilegiada, infra.

---

### `sistemas/sala`

Sala / Salão no editor 3D (rota `/`, painel Sala). Só o que o utilizador final vê.

| O quê | Onde no pimo.info |
|---|---|
| Página canónica | `/pt-pt/funcionalidades/sala-e-ambiente/` → `pages/pt-pt/funcionalidades/sala-e-ambiente.mdx` |
| Feature | `data/features.js` (`id: sala-e-ambiente`) |
| Índice funcionalidades | `pages/pt-pt/funcionalidades/index.mdx`, `_meta.js` |
| Modo foto / definições | `/pt-pt/funcionalidades/modo-foto/`, `/pt-pt/funcionalidades/definicoes/` |
| Mover / posicionar | `/pt-pt/guias-utilizador/mover-e-posicionar/` (limites com bloqueio) |
| Botões | `data/buttons.js` (`utt-room`, `sala-*`, vistas da câmara, Enquadrar sala, presets) |
| Glossário | `data/glossary.js` (Sala / Salão) |
| Novidades | `data/local-news.js` → `/pt-pt/novidades/` |
| Cobertura | `domain-room` em `scripts/generate-coverage.cjs` |

**Adicionado / alterado:** actualizar **PIMO Info HUD**, atalho na **barra de ícones à esquerda**, cartão limpo (**?** / **×**), **contorno fechado** com **mitre**, **cutaway opaco**, cotas, **aberturas estáveis** (distância sem saltos; dobradiça/direcção/arco sem deslocar), **piso visível em perspectiva**, **Enquadrar sala**, limites ao **encolher** (caixas para dentro; X/Y/Z), **Bloquear sala** (paredes no viewer e zonas desactivadas), acabamentos, **Tecto visível**, folgas, portas, colunas/vigas, marcadores, e a nota de que a sala é só contextual; regenerar artefactos.  
**Removido:** marcar o **rótulo 3D da zona** (deixou de existir); marcar se o painel ou um preset deixar de existir; actualizar botões e cobertura.  
**Ignorar:** detalhe interno do motor de sala, footprints AABB, inventário interno de botões (£N / btnids), caminhos de código, painéis de administração.

---

### `sistemas/div-sep`

DIVISÓRIO e SEPARADOR no editor (lista de corte e vista 3D). Só o que o utilizador final vê.

| O quê | Onde no pimo.info |
|---|---|
| Página canónica | `/pt-pt/funcionalidades/divisorias-e-separadores/` → `pages/pt-pt/funcionalidades/divisorias-e-separadores.mdx` |
| Feature | `data/features.js` (`id: divisorias-e-separadores`) |
| Lista de corte | `/pt-pt/funcionalidades/lista-de-corte/`, guia `/pt-pt/guias-utilizador/lista-de-corte/` |
| Criar caixa / editor | `/pt-pt/guias-utilizador/criar-caixa/`, `/pt-pt/funcionalidades/configurador-3d/` |
| Desenho Técnico | `/pt-pt/guias-utilizador/desenho-tecnico/` (secção Divisória / separador) |
| Botões | `data/buttons.js` (`divsep-add-div`, `divsep-add-sep`) |
| Glossário | `data/glossary.js` (SEPARADOR, DIVISÓRIO, Prateleira) |
| Prateleiras | `/pt-pt/funcionalidades/prateleiras/` |
| Novidades | `data/local-news.js` → `/pt-pt/novidades/` |
| Cobertura | `domain-div-sep` em `scripts/generate-coverage.cjs` |

**Adicionado / alterado:** actualizar largura do SEPARADOR fixo (vão interno exacto), folga só em prateleiras móveis, furos que acompanham a profundidade, dobradiças da porta a pelo menos 50 mm do SEPARADOR (ecrã e CNC), alturas de prateleiras / lado E-D no painel DIVISÓRIOS, e **«Inserir caixa nesta secção»** em cada SEPARADOR (vão sob o SEP, sem pés, acompanha o módulo); regenerar artefactos.  
**Removido:** marcar na página se DIV ou SEP deixar de existir; actualizar botões e cobertura.  
**Ignorar:** detalhe interno de geometria DIV/SEP, IDs de host, caminhos de código, painéis de administração.

---

### `funcionalidades` (prateleiras)

| O quê | Onde no pimo.info |
|---|---|
| Página canónica | `/pt-pt/funcionalidades/prateleiras/` → `pages/pt-pt/funcionalidades/prateleiras.mdx` |
| Feature | `data/features.js` (`id: prateleiras`) |
| DIVISÓRIOS (alturas com DIV) | `/pt-pt/funcionalidades/divisorias-e-separadores/` |
| Criar caixa | `/pt-pt/guias-utilizador/criar-caixa/` |
| Botões | `data/buttons.js` (`moveis-prateleiras`) |
| Glossário | `data/glossary.js` (Prateleira, DIVISÓRIO) |
| Novidades | `data/local-news.js` → `/pt-pt/novidades/` |
| Cobertura | `domain-shelves` em `scripts/generate-coverage.cjs` |

**Adicionado / alterado:** altura editável de cada prateleira; sem DIV na ficha, com DIV no painel DIVISÓRIOS (inclui lado esquerdo/direito); regenerar artefactos.  
**Removido:** marcar na página se a ficha ou o painel deixar de expor alturas; actualizar botões e cobertura.  
**Ignorar:** detalhe interno de grelha/furação, caminhos de código.

---

### `sistemas/editor` (também `sistemas/workspace`)

Editor / workspace 3D (rota `/`, painel da caixa, viewer, menu radial da caixa seleccionada, navegação Início, idioma no cabeçalho). Só o que o utilizador final vê.

| O quê | Onde no pimo.info |
|---|---|
| Página canónica | `/pt-pt/funcionalidades/configurador-3d/` → `pages/pt-pt/funcionalidades/configurador-3d.mdx` |
| Guia criar caixa / painel | `/pt-pt/guias-utilizador/criar-caixa/` |
| Mover / zoom / atalhos | `/pt-pt/guias-utilizador/mover-e-posicionar/`, `/pt-pt/guias-utilizador/atalhos-teclado/` |
| Idioma / preferências | `/pt-pt/funcionalidades/definicoes/` |
| FAQ (WebGL, Ajuda, memória local, 404) | `/pt-pt/perguntas-frequentes/` |
| Botões | `data/buttons.js` (Início, idioma, controlos do viewer) |
| Feature | `data/features.js` (`configurador-3d`) |
| Glossário | `data/glossary.js` (dimensões L×A×P) |
| Novidades | `data/local-news.js` → `/pt-pt/novidades/` |
| Cobertura | `route-legacy-root`, `route-ajuda`, `domain-error-ui`, `domain-boxes` em `scripts/generate-coverage.cjs` |

**Adicionado / alterado:** atualizar a página do configurador e os guias ligados; no menu radial, reflectir anel compacto com +, Notas no +, Portas no cartão Abrir, ícone translúcido sem círculo vermelho e posição ancorada que se repõe ao mudar de caixa; regenerar artefactos.  
**Removido:** marcar na página se um controlo ou aviso deixar de existir; atualizar botões e cobertura.  
**Ignorar:** detalhe interno de WebGL/engine, caminhos de código, SEO técnico da app, IDs internos de botões / `?btnids`.

---

### `sistemas/ajuda`

Ajuda embutida na app (secções do help center in-app) e o espelho em pimo.info. Só conteúdo para utilizador final.

| O quê | Onde no pimo.info |
|---|---|
| Índice de guias | `/pt-pt/guias-utilizador/` → `pages/pt-pt/guias-utilizador/` |
| Guia Desenho Técnico | `/pt-pt/guias-utilizador/desenho-tecnico/` (+ feature `/pt-pt/funcionalidades/desenho-tecnico-pdf/`) |
| Guia Exportação | `/pt-pt/guias-utilizador/exportacao/` |
| Imagens / PDFs de exemplo do guia | `public/visual/desenho-tecnico/` (cópias públicas; sem nomes internos de código) |
| Onboarding | `/pt-pt/primeiros-passos/` |
| FAQ | `/pt-pt/perguntas-frequentes/` |
| Novidades | `data/local-news.js` → `/pt-pt/novidades/` |
| Cobertura | `route-ajuda`, `domain-desenho-tecnico`, … em `scripts/generate-coverage.cjs` |

**Adicionado / alterado:** atualizar o guia correspondente; ligar a partir de Ajuda/Exportação nas páginas públicas; regenerar artefactos.  
**Ignorar:** painéis de administração, opções só de dono, caminhos de código.

---

### `outro`

Usar quando a área do `INFO-UPDATES.md` não encaixa acima (UI global, tema, performance, legal da app, etc.). Auth recorrente: ver [`sistemas/autenticacao`](#sistemasautenticacao).

| Tipo de mudança | Destinos típicos no pimo.info |
|---|---|
| Auth / registo / login / logout | ver `sistemas/autenticacao` → `/pt-pt/funcionalidades/conta-e-acesso/`, FAQ |
| Erro inesperado / ecrã em branco / recovery UI | `/pt-pt/perguntas-frequentes/` (+ cobertura `domain-error-ui`) |
| Definições do utilizador | `/pt-pt/funcionalidades/definicoes/` (só preferências; sem gestão interna) |
| Arquitetura / fluxo | `data/modules.js`, `/pt-pt/como-funciona/` |
| Glossário só de termo | `data/glossary.js`, `/pt-pt/glossario/` |
| Ecossistema / sites | `data/sites.js`, `/pt-pt/ecossistema/`, Sobre |
| Novidades in-app | `/pt-pt/novidades/` (feed gerado; alinhar texto se a copy pública mudar) |
| Sem página óbvia | criar página em `funcionalidades` ou `documentacao-tecnica`, ou documentar só em `como-funciona` + cobertura |

Se `outro` for recorrente, propor nova área estável neste SYNC-MAP.

---

## Criar página nova

Quando a área/conceito **não existe** no pimo.info:

1. Escolher secção: `funcionalidades`, `sistemas-pimo`, `guias-utilizador`, `documentacao-tecnica` ou `referencia`.
2. Criar `pages/pt-pt/<secção>/<slug>.mdx` com frontmatter (`title`, `description`, `category`, `related`, `lastUpdated`, sem travessões).
3. Registar em `pages/pt-pt/<secção>/_meta.js`.
4. Se for feature: entrada em `data/features.js` com `canonicalPath`.
5. Se for sistema: entrada em `data/systems.js` + card no índice.
6. Ligar related (features ↔ systems ↔ buttons ↔ glossário).
7. Atualizar `scripts/generate-coverage.cjs` (novo item ou status).
8. Correr `npm run check` (sitemap e llms passam a incluir a página).
9. Não meter no sitemap caminhos que só redirecionam.

Modelo mínimo MDX (funcionalidade):

```mdx
---
title: "Nome da funcionalidade"
description: "Uma frase clara sobre o que faz no PIMO PRO."
category: funcionalidade
tags:
  - funcionalidade
related:
  - /pt-pt/funcionalidades/
lastUpdated: YYYY-MM-DD
---

# Nome da funcionalidade

Texto curto alinhado com o código / INFO-UPDATES.
```

---

## Removidos (`tipo: removido`)

| Situação | Ação no pimo.info |
|---|---|
| Controlo/botão removido | Apagar de `data/buttons.js`; limpar menções na página de botões |
| Formato de exportação removido | `status` deixou de `implemented` (ou remover entrada) + atualizar guia/glossário |
| Feature descontinuada | Marcar na feature/página (`status` / nota); 301 no `public/.htaccess` para sucessor se houver; excluir do sitemap se a página for só redirect |
| Sistema descontinuado | Atualizar `status` / `statusNotes`; retirar do menu `_meta` só com confirmação; manter redirect para `/pt-pt/sistemas-pimo/` se a URL antiga existir |
| Rota app removida | Atualizar tabelas de rotas nas páginas; cobertura → remover item ou marcar `planeado`/`em-desenvolvimento` conforme o caso |

Nunca deixar links internos para URLs que só fazem 301 (usar o URL final com barra).

---

## Procedimento passo a passo

1. Abrir `INFO-UPDATES.md` no pimo-criativo (só leitura) e listar entradas pendentes.
2. Para cada entrada, identificar a **área** neste SYNC-MAP.
3. Aplicar as alterações nos ficheiros da coluna “Onde no pimo.info”.
4. Se for página nova, seguir [Criar página nova](#criar-página-nova).
5. Se for remoção, seguir [Removidos](#removidos-tipo-removido).
6. Correr `npm run check` (e `npm run export` se quiser validar sitemap/canonical localmente).
7. Commit claro (ex.: `Sync INFO-UPDATES: <área> <resumo>`).
8. Push para `main` (deploy Hostinger + IndexNow).
9. Marcar no processo da equipa que essas linhas do `INFO-UPDATES.md` ficaram sincronizadas (nota na PR/commit ou checklist interno).

---

## Exemplo

Entrada no criativo (`INFO-UPDATES.md`):

```text
data: 2026-10-12
tipo: alterado
área: botoes
onde: UnifiedExportBubble / exportar TCN
o que muda: rótulo do botão passou a "Exportar TCN" e o atalho deixou de existir
```

Ações no pimo.info:

1. Em `data/buttons.js`, localizar o botão de exportação TCN; atualizar `label` e `shortcut` (vazio ou `-`).
2. Confirmar texto em `/pt-pt/referencia/botoes/` (se houver prosa além do catálogo).
3. Se o guia de exportação citar o rótulo antigo, atualizar `/pt-pt/guias-utilizador/exportacao/`.
4. `npm run check` → regenera `public/data/buttons.json`, `llms-full.txt`, etc.
5. Commit + push `main`.

---

## Referência rápida de caminhos

| Recurso | Caminho |
|---|---|
| Botões | `data/buttons.js` → `/pt-pt/referencia/botoes/` |
| Sistemas | `data/systems.js` → `/pt-pt/sistemas-pimo/<id>/` |
| Features | `data/features.js` → `/pt-pt/funcionalidades/<slug>/` |
| Exportação | `data/exportFormats.js` → funcionalidade + guia exportação |
| Glossário | `data/glossary.js` → `/pt-pt/glossario/` |
| Fluxo | `data/modules.js` → `/pt-pt/como-funciona/` |
| Cobertura | `scripts/generate-coverage.cjs` → `docs/COVERAGE.md` + `public/data/coverage.json` |
| LLMs / sitemap | gerados: `public/llms.txt`, `public/llms-full.txt`, `public/sitemap.xml` |
