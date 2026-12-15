# Arquitetura

## Shell
- `index.html`: aplicação principal, CSS e módulos JavaScript embutidos.
- `manifest.webmanifest`: identidade, escopo, modo standalone e ícones do PWA.
- `sw.js`: cache do shell e estratégia de navegação network-first.
- `icons/`: ícones 192, 512 e Apple Touch.

## Camadas de layout
- `body`: raiz do documento, sem rolagem externa.
- `#app`: contêiner fixo de viewport, coluna flex e clipping do shell.
- `header#top`: primeiro item flex não encolhível; altura base de 44 px mais safe area superior quando reportada.
- `main#view`: item flexível (`flex:1 1 0`, `min-height:0`), recebe apenas o espaço entre cabeçalho e dock e mantém rolagem vertical própria.
- `nav#tabs`: último item flex no fluxo; altura intrínseca mais padding inferior da safe area, aplicado uma única vez.
- `#fs`: camada de preview fullscreen; quando ativa, oculta `#app`.

## Persistência e importação
A aplicação mantém armazenamento em IndexedDB, com fallback em memória. Importadores suportam URL (CORS dependente), HTML/HTM, ZIP, pasta e código colado. Os limites operacionais estão documentados em README.md.

## Service worker
- Cache versionado: `ioshtml-shell-v25`.
- Instalação pré-carrega o shell e os ícones.
- Navegação do shell raiz usa network-first e fallback offline restrito ao shell principal.
- Rotas sob `/pwa-diagnostic/` passam sem interceptação pelo service worker.
- Recursos same-origin podem ser armazenados em cache após resposta válida.

## Diagnósticos
As quatro variantes de `pwa-diagnostic/` possuem manifestos próprios. Não compartilham IndexedDB da aplicação principal nem devem contaminar o cache offline do shell.


## Pipeline de importação — validação atualizada
1. Entrada ZIP/pasta/HTML selecionada pelo usuário.
2. Normalização e validação de caminho/extensão, limites de quantidade/profundidade/tamanho e duplicidade.
3. Para ZIP, leitura da estrutura central e validação de metadados antes de extrair conteúdo; para pasta/HTML, estimativa de quota antes de ler os arquivos.
4. Conversão para o modelo atual de projeto (texto UTF-8 ou Base64 para binários).
5. Scanner heurístico dos arquivos e do package.json raiz; identifica famílias de framework e scripts de build sem executar instalação/build.
6. Identificação do HTML principal e persistência no armazenamento existente.

## Limites e fronteiras
- Limites operacionais: 5.000 arquivos, 200 MB no total, 50 MB por arquivo e profundidade 25.
- A estimativa de quota depende da API Storage Estimate e não é garantia de alocação.
- A classificação de fontes inclui TS/TSX/JSX e linguagens/configurações comuns; binários continuam Base64 no modelo atual.
- Persistência ainda mantém projeto inteiro no registro p:ID; atualização de arquivo pode regravar o projeto inteiro. Migração para registros por arquivo/Blob exige plano de migração transacional e rollback.
- Preview atual não é runtime de build: imports de módulos, dependências npm, backend e scripts de build não são executados automaticamente.

- URL: leitura progressiva do corpo da resposta, limite de 5 MB aplicado durante o consumo, timeout de 12 segundos e dependência de CORS; o fluxo continua importando somente o HTML retornado, sem baixar o site completo.

- A classificação textual contempla também pré-processadores CSS, MDX e arquivos de configuração comuns/dotfiles; a extensão não reconhecida continua sendo tratada como binária por segurança.


## Integrações avançadas (2026-12-12)
- zip.js 2.25.1: BlobReader/ZipReader, metadados validados antes da extração, leitura sequencial; backups IosHtml preservam o importador legado.
- Dexie.js 4.4.7: banco `ioshtml-dexie-v1`, tabelas projects/files/meta. Arquivos binários armazenados como Blob. Adaptador compatível com get/put/del/keys; migração manual, transacional, verificada e com dual-write para o banco legado.
- CodeMirror 6.0.2: substitui visualmente textarea por editor avançado e sincroniza input para manter autosave existente. Fallback original em caso de falha.
- Sandpack 2.20.0: execução sob demanda para React/Vue/Angular detectados em package.json; não substitui runtime backend.
- GitHub: integração desativada na interface e no cliente; API OAuth preservada isoladamente em `api/github/[action].js` para possível ativação futura. Não é dependência dos fluxos ativos.
- PWA: cache `ioshtml-shell-v14`; endpoints `/api/` ignorados pelo service worker.

A API isolada conserva os limites e verificações de segurança implementados anteriormente, mas não há fluxo cliente ativo nem validação end-to-end configurada.


Sandpack filtra segredos e arquivos de configuração sensíveis antes de enviar código ao bundler externo CodeSandbox; solicita consentimento na primeira execução, limita a 500 arquivos/5 MB de texto e mantém o preview local. Vite/Nodebox em Safari iOS é beta e requer confirmação explícita.


## Camada visual mobile — v14
- CSS de identidade visual em style#visual-system-v14, sem biblioteca de interface externa.
- Tokens semânticos definem superfícies, painel, texto, bordas, acento azul/violeta, sombras e estados em tema claro/escuro.
- header#top continua fixo, opaco, sem filtros e diretamente sob body; main#view mantém o espaçamento superior da safe area.
- #app usa 100dvh sob @supports, preservando o fallback de viewport para WebKit.
- nav#tabs mantém cinco áreas e incorpora safe area inferior, indicador ativo e alvos de toque.
- CodeMirror usa escala tipográfica de 15 px e --panel definido para gutters.
- #fs, #pv e #back não tiveram comportamento, sandbox ou estrutura alterados.
- Service worker atualizado para ioshtml-shell-v14; manifesto, ícones e IndexedDB permanecem intactos.


## Shell e home — v15
- CSS principal consolidado em um único bloco de estilo no head.
- #app usa posicionamento fixo com limites de inset e layout flex; main é a região rolável e nav.tabs permanece no fluxo flexível inferior.
- Em standalone/fullscreen, o bottom do shell compensa env(safe-area-inset-bottom) sem atribuir simultaneamente uma altura rígida 100vh/100dvh.
- nav.tabs mantém seu próprio padding inferior seguro; a composição do shell e do dock deve ser validada em iOS real.
- Gs() organiza Novo projeto, quatro ações de entrada, slot [data-advanced-slot], disclosures de URL/colagem, pesquisa, favoritos e projetos recentes.
- advanced-workspace.js monta o botão ZIP avançado no slot dedicado após a renderização da home.
- data-action=paste abre #pasteDetails e foca #pasteArea; pasteCreate e importUrl continuam usando os handlers existentes.
- Nenhuma alteração no esquema de persistência, nos dados ou no sandbox de preview.
- Service worker: ioshtml-shell-v15.

## Sistema visual Native Minimal v16
- Tokens semânticos definem superfícies planas, texto, divisórias, painel de entrada, acento azul e cores de estado; existe variante dark por media query.
- Cartões funcionam como agrupadores sem elevação; listas usam divisórias discretas; controles usam contornos finos e raios menores.
- Ações da Home são uma lista vertical; URL/colagem permanecem em disclosure e ZIP avançado em [data-advanced-slot].
- Navegação mantém cinco colunas, safe-area inferior/laterais e estado ativo com acento/traço superior.
- Editor, CodeMirror, Sandpack e Preview mantêm estrutura funcional, com contornos discretos.
- Service worker: ioshtml-shell-v16.

## Diagnóstico de viewport iOS/PWA — v17
- A aba Ferramentas renderiza um relatório de leitura do viewport e do layout: screen, layout viewport, visualViewport, safe-area env(), bounding boxes e estilos computados dos quatro elementos estruturais.
- O relatório é acionado pelo usuário e pode ser copiado. Não há compensação de altura automática nesta versão.
- A correção do dock depende da comparação das medidas reais do PWA instalado com o Safari; não assumir que screen.height é diretamente intercambiável com innerHeight.

## Diagnóstico de viewport — localização v18
- O painel é renderizado pelo template da aba Ferramentas (ea). Não deve aparecer na tela de Arquivos (Pr/Qs).
- A delegação de eventos global trata os data-action viewportRefresh e viewportCopy.

## Geometria do shell iOS/PWA — v19
- #app é fixado ao viewport com inset:0, sem extensão negativa em modo standalone/fullscreen.
- nav.tabs reserva a safe area inferior internamente por padding-bottom: calc(env(safe-area-inset-bottom, 0px) + 5px).
- A safe area inferior deve ser contabilizada uma única vez; não replicar compensação no bottom de #app.

## Viewport iOS standalone — experimento cover/auto
O shell de produção ainda usa `viewport-fit=cover` e safe areas CSS. Existe um teste isolado em `/pwa-diagnostic/auto/` que omite `viewport-fit`, comparável a `/pwa-diagnostic/default/` que usa `cover`. O teste mede a geometria do viewport e os insets retornados pelo WebKit. A remoção de `cover` pode fazer `env(safe-area-inset-top/bottom)` retornar zero; portanto, uma eventual migração precisa adaptar explicitamente o espaço do cabeçalho e do dock e ser validada no aparelho. O Service Worker ignora as rotas diagnósticas, mantendo-as fora do cache do shell principal.



## Diagnóstico do efeito de faixa superior no iOS
- A configuração de status bar no HTML (`apple-mobile-web-app-status-bar-style`) não permite ler o valor que o iOS pode ter associado ao ícone na instalação inicial.
- Histórico: versão anterior usava `black-translucent`; alteração para `default` registrada no commit `ecb687a0602caa67ce85da3a433ace5636d683e9`.
- `pwa-diagnostic/inspect.js` estima o hit-test superior central e a elegibilidade do ancestral fixed/sticky; não acessa render tree nem compositor nativo.
- `pwa-diagnostic/no-meta/` tem manifesto/escopo independentes e não declara meta de status bar; serve para uma instalação PWA de teste sem tocar no armazenamento do shell principal.


## Status bar iOS/PWA — shell v20
- O documento principal não declara mais `apple-mobile-web-app-status-bar-style`; não há valor substituto explícito.
- O service worker usa o cache `ioshtml-shell-v20` para invalidar o shell anterior.
- A correção não modifica o viewport (`viewport-fit=cover`), geometria do shell, CSS do cabeçalho, safe areas, manifesto, persistência ou módulos funcionais.
- O iOS pode manter metadados associados ao ícone instalado anteriormente; a mudança no HTML não prova atualização desse estado. Migração exige backup validado e novo teste físico.

## Geometria do shell flex — v21
O shell principal é uma coluna flex única: `#app` contém cabeçalho, `#view` e `#tabs`. O cabeçalho é um item não encolhível do fluxo, com altura base de 44 px acrescida da safe area superior. `#view` recebe `flex:1 1 0`, `min-height:0` e rolagem vertical; portanto, sua caixa começa abaixo do cabeçalho e termina acima do dock. `#tabs` permanece no fluxo e aplica a safe area inferior em seu padding, sem extensão negativa do shell. O padding do conteúdo não replica a altura do cabeçalho nem o inset superior. O Service Worker usa `ioshtml-shell-v21`. Essa arquitetura remove a sobreposição de caixas observada nas medições anteriores, mas a geometria efetiva do standalone, teclado e rotação precisa ser confirmada no iPhone.


## Evidência de geometria standalone — 2026-12-12
No iPhone em portrait, o viewport útil medido é 430 × 873 px. O shell medido ocupa essa altura integral: cabeçalho 44 px (y=0–44), conteúdo 734 px (y=44–778) e dock 95 px (y=778–873). `#app.bottom` e `#tabs.bottom` coincidem com `innerHeight` (873 px). A safe area inferior de 34 px está dentro do padding do dock. A diferença `screen.height - innerHeight = 59 px` representa área fora do viewport web útil e não deve ser adicionada ao shell. Essa evidência valida a geometria vertical do PWA standalone, não os estados de teclado, landscape ou todas as telas internas.


## Importação e análise de projetos — 2026-12-12
- Criado `modules/project-engine.js` como núcleo inicial de análise prévia: normalização de caminhos, detecção de colisões por caixa, contagem de arquivos/tamanho, leitura de `package.json`, detecção inicial de frameworks/build/backend, inventário de assets, busca heurística de referências locais e alertas de arquivos potencialmente sensíveis.
- Importações HTML, ZIP legado e pastas passam por uma tela de revisão antes da criação do projeto. O ZIP avançado também usa a mesma revisão. Cancelar não cria projeto; bloqueios estruturais impedem aceitar a importação.
- O relatório identifica tecnologias e recursos, mas a detecção de referências é heurística e não substitui um parser completo nem prova de execução. Ainda não há runtime universal, servidor virtual de assets, build local ou backend integrado.
- `sw.js` atualizado para cache `ioshtml-shell-v22`, incluindo `project-engine.js` e `advanced-workspace.js` no app shell.
- Testes Node em `tests/project-engine.test.mjs`: GitHub Actions executou 7 testes em Node 22; 7 passaram, 0 falharam (runs 1 e 2).
- Limites atuais de importação permanecem 5.000 arquivos, 50 MB por arquivo e 200 MB total. Armazenamento legado ainda serializa binários em Base64; migração incremental para blobs/Dexie permanece pendente e não foi ativada.


### Evidência de testes automatizados — 2026-12-12
- Workflow `Project Engine Tests`, Node.js 22.23.5.
- Execução: `node --experimental-default-type=module --test tests/project-engine.test.mjs`.
- Resultado no commit `4210f556cab8da39c93413e774e45112fe66840a`: 7 testes aprovados, 0 falhas, 0 ignorados.
- Cobertura: normalização/traversal de caminhos, identificação Vite/React e scripts, referência ausente em HTML, classificação de assets, arquivos sensíveis, colisões de caminhos e `package.json` inválido.

## Pipeline de importação — atualização 12/12/2026

Fluxos HTML e pasta:
1. Leitura/normalização sem persistência.
2. Análise pelo `project-engine`.
3. Revisão e aceite explícito.
4. `IosHtmlBridge.importProject` → `Br`.
5. Estado de navegação atualizado antes dos dispatches; `P.quiet` evita render intermediário; um único `wt()` após a transação.

ZIP comum:
- Reutiliza `IosHtmlAdvanced.importZip` e o leitor `zip.js`.
- Verifica contagem, caminhos, colisões, tamanho individual e tamanho total.
- Extrai com progresso; cancelamento ocorre antes da chamada de revisão/criação.
- ZIP de backup `ioshtml-backup-*.zip` mantém o caminho legado para restauração de múltiplos projetos.

Resolução de recursos no preview:
- Reescrita local de `src`, `poster`, `srcset`, CSS `url()` e `@import`.
- Recursos binários são convertidos em data URLs no documento `srcdoc`.
- Não é um servidor de módulos: imports de módulos, resolução completa de dependências e builds continuam limitados.

Diagnóstico de viewport e páginas experimentais foram removidos. O service worker agora usa `ioshtml-shell-v23`.

- A busca do explorador mantém o campo montado e atualiza apenas `#fileTree`; a filtragem é por nome/caminho, não por conteúdo.


## Catálogo e inteligência de projetos — 2026-12-13
- `modules/project-intelligence-core.js`: funções puras para inventário, estimativa de tamanho, busca textual local e cálculo de saúde estrutural.
- `modules/project-intelligence.js`: interface da biblioteca Salvos, filtros, ordenação, ações de metadados, análise e navegação para arquivos encontrados.
- A ação `project/meta` persiste categoria, tags, descrição, atividade limitada e resumo de análise dentro de `project.meta`; não altera o esquema IndexedDB nem exige migração.
- A busca textual percorre arquivos UTF-8 reconhecidos por extensão, ignora binários e arquivos acima de 1 MiB, e limita os resultados a 80 ocorrências. O índice é calculado sob demanda, não armazenado permanentemente.
- Service worker v24 pré-carrega ambos os módulos de inteligência. A estratégia de navegação e o banco legado permanecem inalterados.

- A busca textual assíncrona percorre arquivos em lotes de 80, cede o event loop e cancela consultas substituídas; o catálogo calcula as estatísticas uma vez por renderização e reutiliza o resultado na ordenação.


## Verificação da camada de inteligência — 2026-12-13
GitHub Actions run 44 validou a sintaxe dos quatro módulos principais e executou 17 testes (0 falhas). Essa cobertura é de Node.js/source-level; não comprova renderização DOM, IndexedDB real, Safari/WebKit ou comportamento do PWA instalado.


## Explorador, assets e grafo — 2026-12-13
- `Js()` constrói a árvore hierárquica usando `P.fileLimit` (250 por página) e `P.fileType`; o botão de continuação mantém filtro e recolhimento existentes. A busca por caminho continua atualizando somente `#fileTree`.
- A biblioteca de Salvos agrega assets de projetos e eventos recentes a partir dos registros locais.
- `project-engine.js` retorna até 500 arestas de referência resolvidas e até 250 referências ausentes. Ferramentas exibe uma visão textual limitada a 40 arestas e 30 ausências.
- O grafo é uma análise estática heurística; não é um grafo de runtime e não resolve todos os aliases ou módulos de frameworks.

## CI de integração — 2026-12-13
GitHub Actions run 77 aprovou 19 testes e validou sintaxe dos quatro módulos. Cobertura source-level; não substitui DOM real, IndexedDB, stress test ou Safari iOS.


## Histórico de arquivos e recuperação — 2026-12-13
- O histórico manual usa chaves `v:<projectId>:<encodeURIComponent(path)>` no adaptador KV já usado pelo app; não cria object store nem altera `schemaVersion`.
- Cada chave mantém até cinco snapshots UTF-8 de no máximo 256 KB cada. Antes de restaurar, o conteúdo atual é inserido como snapshot de retorno.
- O ZIP de backup exporta registros de projeto, não as chaves de histórico; o histórico permanece local nesta versão.
- A exclusão permanente exige confirmação e a persistência remove as chaves de histórico quando um projeto é purgado. Enviar à lixeira mantém os snapshots.
- A conversão do armazenamento Base64 para Blob/ArrayBuffer segue adiada até backup real validado, migração transacional e rollback comprovados.

- Cache ativo do service worker: `ioshtml-shell-v25`, incluindo os módulos de catálogo e inteligência.

## Fluxo de importação HTML
1. O input `#fHtml` usa aceitação ampla para não excluir arquivos cujo MIME seja genérico no seletor iOS.
2. O listener captura o `File` e limpa imediatamente o input, antes da leitura assíncrona.
3. `modules/html-import.js` valida tamanho, nome/extensão, MIME e assinatura textual HTML; MIME genérico não bloqueia arquivo `.html`/`.htm`.
4. O conteúdo segue para `ye()` → `analyzeProject()` → `reviewImport()` → `IosHtmlBridge.importProject()`.
5. O ponto de entrada é selecionado entre os arquivos HTML; cancelamento não cria projeto.

## Backup v2
- `ioshtml-backup.json` versiona o manifesto e preserva metadados do projeto.
- Conteúdo fica em `projects/<id>/...`; histórico de até cinco versões de texto por arquivo fica em `history/<id>/...`.
- Restauração valida caminhos, arquivos e histórico, gera novos IDs e aceita também manifesto v1.
- Limites de importação permanecem; nenhuma limpeza/migração de IndexedDB é executada.

- Exclusão de arquivo referenciado é em duas etapas; se o usuário rejeitar o segundo diálogo, o fluxo termina sem mutação de estado nem toast de sucesso.

- `project-intelligence.js` define seus próprios helpers DOM; módulos ESM não compartilham os bindings locais do script inline. Importação HTML registra etapa e stack para diagnóstico de falhas.

## Preflight de armazenamento e escopo global
- O preflight chama-se `checkStorageSpace`; não reutiliza `qi`, identificador interno do Acorn embutido no script clássico.
- Testes estáticos verificam a declaração e os quatro call sites de `checkStorageSpace`; o E2E confirma o fluxo real em Chromium e WebKit sem exigir que o helper privado do IIFE seja exposto em `window`.
- `project-intelligence.js` define `$` e `el` no próprio escopo de módulo ES.

- O preflight de armazenamento `checkStorageSpace` é usado nos quatro fluxos (ZIP, HTML, pasta e URL); permanece privado ao IIFE e é validado por teste de fonte e E2E.

- O service worker usa cache `ioshtml-shell-v28`; o módulo `html-import.js` deve estar na lista `APP_SHELL`. Cada alteração do shell exige incremento de versão para atualizar o PWA.


## Evidência final da correção HTML — 2026-12-13
- O teste E2E passou em Chromium e WebKit para `.HTML` com MIME `application/octet-stream`, incluindo evento `change`, janela Revisar importação, aceitar, criação do projeto, conteúdo e ponto de entrada, rejeição de `.txt`, cancelamento e re-tentativa do mesmo arquivo.
- CI `49162098074`: sucesso; 4/4 testes E2E aprovados, 0 falhas. Deployment de produção READY no commit `3890d0c1b50b9715fc5ecaef36b1cd9914eb1f05`.
- Limitação explícita: ainda falta validar o seletor Arquivos e o PWA instalado em um iPhone físico.

- Todos os `data-action` primários são tratados pelo listener delegado; ações de Dexie/Sandpack/ZIP avançado e ações de inteligência têm listeners nos módulos. Cancelamento de exclusão limpa o estado de confirmação sem mutar o projeto.

## Cache e fluxos de importação — estado atual
- Cache ativo: `ioshtml-shell-v29`; `modules/html-import.js` está incluído no `APP_SHELL`.
- `checkStorageSpace` é o preflight privado do IIFE e é usado por HTML, ZIP, pasta e URL. O `qi` interno do Acorn permanece exclusivo do parser.
- O módulo ESM `project-intelligence.js` declara `$` e `el` localmente; não depende de bindings privados do script inline.


## Preview de módulos e dependências externas — 2026-12-14
- O preview preserva o isolamento do iframe (`sandbox=allow-scripts allow-forms`); não habilitar `allow-same-origin` para projetos importados.
- Módulos ES locais são resolvidos como grafo a partir dos scripts `type=module`, com suporte a imports relativos, reexports, `import()` literal, import maps locais e CSS importado por side effect. Os módulos são executados por Blob URLs criadas dentro do iframe isolado.
- Dependências externas (scripts, estilos e imports remotos) são listadas e exigem consentimento explícito antes da execução. Recusar impede iniciar o preview, em vez de deixar o projeto preso em uma tela de carregamento.
- O preview registra erros de carregamento/rejeições e apresenta diagnóstico quando uma tela de inicialização permanece ativa por 60 segundos.
- Limitação: projetos que exigem Node/npm, build de framework, imports dinâmicos calculados ou ciclos de módulos precisam de bundle/runtime próprio; não são tratados como HTML estático.

## Repositório remoto MCP
- `modules/cloud-repository.js`: painel de conexão, listagem, sincronização e gestão de tokens; segredo privado mantido somente em memória.
- Supabase Edge Function `ioshtml-mcp`: Streamable HTTP/JSON-RPC, operações de projeto/arquivo, upload assinado, tokens e rollback. Autenticação por Bearer token privado.
- Tabelas `ioshtml_mcp_tokens`, `ioshtml_mcp_uploads`, `ioshtml_mcp_audit`: hashes, sessões e auditoria; RLS e acesso service_role.
- Bucket `ioshtml-projects` privado. Manifesto aponta para objetos imutáveis; upload staging só atualiza manifesto após validação; snapshots permitem rollback.
- Limites: 1.000 arquivos/lote, 200 MB total, 50 MB por arquivo. O MCP não executa projetos; importe no IosHtml para Preview completo. A interface usa URLs assinadas para baixar assets binários sem limitar a leitura ao tamanho de resposta JSON.

- Source of truth for the server: `supabase/functions/ioshtml-mcp/index.ts`; CLI deployment settings live in `supabase/config.toml`. The function is deployed with gateway JWT verification disabled and performs its own SHA-256 token lookup, scope checks, expiration and revocation checks.


## Repositório MCP remoto — 2026-12-14
- Endpoint MCP remoto em Supabase Edge Functions (`/functions/v1/ioshtml-mcp`) com JSON-RPC, leitura/escrita de projetos, histórico de revisões, tokens revogáveis e auditoria.
- Bucket `ioshtml-projects` privado; manifestos no Storage e metadados de tokens, auditoria e sessões de upload em tabelas próprias com RLS e acesso restrito a `service_role`.
- Upload completo usa sessões temporárias, URLs assinadas, verificação de todos os objetos e publicação do manifesto somente após a transferência integral. Limites: 1.000 arquivos por lote, 50 MB por arquivo e 200 MB por projeto.
- `modules/cloud-repository.js` conecta, lista projetos, sincroniza o projeto aberto e importa projetos remotos para Arquivos. O token proprietário deve permanecer privado; emitir tokens separados com escopos mínimos para agentes.
- Upload assinado do Supabase exige HTTP PUT. `uploadSignedObject` centraliza esse método e o teste unitário confirma método, Content-Type e preservação de bytes binários.
- Cache PWA atualizado para `ioshtml-shell-v33` para invalidar o módulo atualizado.
- Limitação: o lote usa requisições concorrentes individuais, não TUS/resumable; uma falha de rede pode exigir reiniciar a sessão. Teste físico no iPhone permanece separado do CI.


## Correção de autenticação MCP — 2026-12-14
- Chamadas do painel enviam a chave pública Supabase no cabeçalho `apikey` e mantêm o token proprietário MCP separado em `Authorization: Bearer ...`.
- A Edge Function mantém `verify_jwt=false` e valida o token MCP por SHA-256 no banco; erros de consulta ao banco agora retornam 503, enquanto token malformado, ausente, não localizado, revogado ou expirado têm diagnóstico distinto, sem registrar o segredo.
- CORS permite `apikey`; respostas de upload assinado anunciam PUT, alinhado ao cliente.
- O cliente apresenta mensagens HTTP/JSON-RPC e exceções com tipo/nome, sem reduzir tudo a `TypeError`.
- Clientes MCP externos também devem enviar `apikey` com a chave publishable ativa do projeto e `Authorization: Bearer <token MCP>`; nunca colocar a chave publishable no lugar do token MCP.


## Cache do shell após correção MCP — 2026-12-14
- Atualizado o service worker para `ioshtml-shell-v34` para invalidar o módulo de conexão MCP publicado; o teste de cache acompanha a versão atual.
- A validação do teste anterior encontrou uma expectativa de cache obsoleta (`v32`), não uma falha no módulo MCP. O teste foi alinhado ao shell publicado.
