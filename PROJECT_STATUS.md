# Status do projeto

## Estado atual
- Aplicativo principal: index.html; PWA instalado preservado.
- Repositório: https://github.com/ediinst/IosHtml, branch main.
- Produção: https://edin-ioshtml.vercel.app.
- Último deployment de produção verificado: `dpl_CRQpKqvA9b3WPdCeQAgWA14QJjmc`, estado READY, commit `a8be9be7aa7a4bfd7c4bc6d6712f2f7f27b15669`.
- Alias oficial de produção: https://edin-ioshtml.vercel.app (único endereço de teste/uso a fornecer).
- Service worker: cache `ioshtml-shell-v25`.
- Manifesto, identidade, ícones, rotas de diagnóstico e esquema IndexedDB preservados.
- Correção anterior do cabeçalho fixo opaco permanece aplicada; validação visual no iPhone continua pendente.

## Importação implementada
- Arquivos-fonte: classificação ampliada para TS/TSX, JSX, Vue, Svelte, Astro e linguagens/configurações comuns.
- Scanner heurístico: contagem de HTML, TS, JSX, CSS, imagens e fontes; detecção de Next.js, Vite, React, Vue, Svelte e Angular; leitura de nome/scripts do package.json raiz.
- ZIP: validação de tamanho compactado, quantidade de entradas, tamanho individual e tamanho total declarado antes de extrair os conteúdos de cada arquivo.
- Pasta e HTML: validação de limites e consulta estimada de quota antes da leitura.
- URL: leitura progressiva do corpo, cancelamento acima de 5 MB, timeout de 12 segundos e verificação estimada de quota; continua importando somente HTML e depende de CORS.
- Backup: validação de formato, limites, IDs e caminhos do manifesto.
- Binários: conversão Base64 em blocos.
- Dados existentes: sem migração, limpeza ou exclusão; IndexedDB mantém o modelo anterior.

## Validação concluída
- Sintaxe do JavaScript principal e do service worker: compilação estática aprovada.
- Teste isolado do scanner: reconheceu Vite + React, scripts de build e arquivos TSX/JSX.
- Teste isolado de caminhos: rejeitou caminho com ../ e aceitou caminho de projeto válido.
- Teste isolado de classificação: TSX/JSX/Vue/SCSS/LESS/MDX/.env/.gitignore/Dockerfile/Makefile reconhecidos como texto; PNG mantido como binário.
- Teste isolado do leitor progressivo: resposta em blocos abaixo do limite lida corretamente; corpo acima do limite interrompido.
- Deployment Vercel READY e árvore completa de 15 arquivos.

## Validação pendente
- Testes reais com arquivos ZIP/pastas/HTML/backup fornecidos pelo usuário ou fixtures controladas.
- Teste de persistência e restauração no PWA instalado em iPhone.
- Confirmar que o service worker instalado atualizou para v14 após abrir com internet.
- Confirmar visualmente safe area, cabeçalho e preview fullscreen no dispositivo.
- Testar comportamento de quota real em Safari/iOS; os testes atuais de quota são apenas de lógica, não de quota do aparelho.

## Limitações técnicas ainda existentes
- JSZip ainda carrega a estrutura do ZIP em memória; não foi implementada extração streaming/cancelável.
- Persistência ainda armazena o projeto inteiro em p:ID; alterações podem regravar o projeto completo.
- Binários ainda são guardados em Base64; não houve migração para Blob/ArrayBuffer.
- Preview não é runtime de build: módulos JS, dependências npm, backends e scripts de build não são executados automaticamente.
- O scanner é heurístico e não comprova compatibilidade ou capacidade de execução.
- Importação por URL não baixa CSS/JS/imagens do site; importa apenas o HTML retornado.


- Classificação textual adicional cobre SCSS/SASS/LESS, MDX e dotfiles/configurações comuns (por exemplo, .gitignore, .env, Dockerfile e Makefile), evitando tratá-los como binários.
- Cache do service worker atualizado para v11 após esta correção.


## Integrações avançadas — implementação inicial
- [x] zip.js com fallback JSZip e compatibilidade de backup legado.
- [x] Dexie com migração explícita, verificação de conteúdo e rollback via IndexedDB legado sincronizado.
- [x] CodeMirror lazy-loaded com fallback textarea.
- [x] Sandpack lazy-loaded para React/Vue/Angular, preview HTML preservado.
- [x] Integração GitHub retirada da interface e do módulo cliente.
- [x] API OAuth preservada isoladamente em `api/github/[action].js`; não é requisito de uso.
- [x] Service worker v13 atualiza o shell e continua ignorando rotas API.
- [ ] GitHub permanece desativado até decisão futura.
- [ ] Testar iPhone/iOS PWA, teclado, quota, ZIPs grandes e Sandpack.
- [ ] Avaliar hospedagem local das bibliotecas para remover dependência de CDN.

Limitação: bibliotecas ESM avançadas dependem de esm.sh na primeira carga; fallback legado permanece disponível offline.

- [x] Sandpack solicita consentimento antes de transferir código e filtra arquivos de segredo; Vite/Nodebox em Safari iOS exige confirmação adicional.
- [ ] Validar runtime Sandpack real no iPhone; suporte iOS para templates Vite permanece beta.


## Redesign visual mobile — v14
- Produção: HTTP 200 em https://edin-ioshtml.vercel.app; o HTML servido contém o CSS visual v14 e o service worker servido anuncia ioshtml-shell-v14.
- [x] Tokens de tema claro/escuro refinados para grafite, azul e violeta.
- [x] Cabeçalho refinado sem alterar sua posição estrutural, opacidade ou ausência de blur.
- [x] Viewport standalone passa a preferir 100dvh quando suportado; o fallback existente permanece.
- [x] Navegação inferior refinada com indicador da aba ativa e respeito às safe areas.
- [x] Cartões, botões, campos, listas, estados vazios e foco visual refinados.
- [x] Corrigido token --panel ausente e alinhada a escala do CodeMirror para 15 px.
- [x] Mantido o preview fullscreen e o botão de retorno existente.
- [x] Cache do service worker atualizado para ioshtml-shell-v14.
- [x] Nenhuma alteração no IndexedDB, nos projetos, importadores, módulos avançados ou API GitHub isolada.
- [x] JavaScript principal, módulo avançado e service worker passaram na compilação estática; CSS passou na verificação estrutural de chaves.
- [ ] Validar visualmente no PWA instalado em iPhone: Dynamic Island, faixa superior, dock inferior, teclado, rolagem e preview fullscreen.
- [ ] Confirmar atualização do service worker v14 no dispositivo e executar regressão de navegação/editor/importação/backup.


## Correção estrutural mobile — v15
- [x] Consolidado o CSS em um único bloco principal e removida a camada visual v14 separada.
- [x] Removida a combinação conflitante de inset:0 com altura explícita 100vh/100dvh no shell.
- [x] Em PWA standalone/fullscreen, o limite inferior do shell considera env(safe-area-inset-bottom); nav.tabs mantém o padding seguro interno.
- [x] Tela inicial reconstruída com CTA principal, grade regular de quatro ações e recursos secundários sob demanda.
- [x] ZIP avançado agora é montado no slot dedicado, sem criar uma linha órfã na grade.
- [x] Corrigido o botão Colar código, que antes não tinha tratamento para data-action=paste.
- [x] URL e colagem permanecem funcionais, mas recolhidas inicialmente para reduzir altura da tela.
- [x] Sintaxe estática do script principal, módulo avançado e service worker aprovada; CSS com chaves balanceadas.
- [x] Cache do service worker atualizado para ioshtml-shell-v15.
- [ ] Validar visualmente no PWA instalado em iPhone: faixa inferior, safe area, teclado, rolagem e dock.
- [ ] Executar regressão manual no iPhone para ZIP comum/avançado, HTML, pasta, URL, colagem, favoritos, pesquisa, projetos recentes e Preview fullscreen.

## Native Minimal v16 — 2026-12-12
- [x] Aplicada identidade Native Minimal: superfícies planas, sem sombras decorativas, sem gradientes e com acento azul controlado.
- [x] Reduzido o raio de controles e superfícies; cartões genéricos passam a se comportar como seções sem caixas elevadas.
- [x] Ações da Home reorganizadas em lista vertical com divisórias; ZIP avançado continua em slot próprio.
- [x] URL e colagem permanecem sob demanda.
- [x] Navegação inferior com cinco abas, safe-area e indicador ativo discreto.
- [x] Tema escuro mantido por tokens; CodeMirror e Sandpack preservados.
- [x] Cache PWA atualizado para v16.
- [ ] Validar visualmente no PWA instalado em iPhone, incluindo safe areas, teclado e dock.
- [ ] Regressão manual de todos os importadores, salvamento, backup, editor e Preview no aparelho.

## Diagnóstico de viewport iOS/PWA — v17
- [x] Adicionado painel somente leitura em Ferramentas para registrar screen, innerHeight, clientHeight, visualViewport, safe areas, retângulos do shell/conteúdo/dock e deltas.
- [x] Relatório pode ser atualizado e copiado pelo PWA.
- [x] Service worker atualizado para ioshtml-shell-v17.
- [x] Publicado em produção: deployment `dpl_6vyYbFruYdt7tzjyuXpodsas7F39`, commit `c69035d4c032b14e2f84afde0f246b3f036dfd2f`; shell e service worker verificados no domínio de produção.
- [ ] Coletar relatório no PWA instalado no iPhone e comparar com Safari para identificar se a faixa inferior vem do viewport WebKit, safe area ou geometria CSS.
- [ ] Aplicar correção estrutural somente após analisar as medidas reais; não há confirmação ainda da causa raiz no dispositivo.
- Nenhuma regra de layout, armazenamento, IndexedDB, projetos ou importadores foi alterada nesta etapa.

## Correção de localização do diagnóstico — v18
- [x] Identificado erro: o cartão de diagnóstico havia sido inserido no template Arquivos (Pr), apesar da instrução de acesso pela aba Ferramentas.
- [x] Cartão removido de Arquivos e inserido no template Ferramentas (ea).
- [x] Listener global já continha os handlers viewportRefresh e viewportCopy; mantidos.
- [x] Cache atualizado para ioshtml-shell-v18.
- [ ] Validar a visualização no PWA instalado no iPhone; depende de confirmação do usuário.

## Correção do dock iOS/PWA — v19
- [x] Causa confirmada pelo relatório: #app e #tabs terminavam 34 px abaixo de innerHeight=873 px.
- [x] Removida a regra standalone/fullscreen que definia bottom negativo de -safe-area-inset-bottom.
- [x] Preservado o padding inferior de nav.tabs com env(safe-area-inset-bottom) + 5 px; a safe area fica dentro do dock.
- [x] Nenhuma alteração em dados, IndexedDB, projetos ou funcionalidades.
- [ ] Validar novamente no PWA instalado: #app.bottom e #tabs.bottom devem coincidir com innerHeight; #tabs.height continua incluindo os 34 px da safe area.
- [ ] Verificar visualmente no iPhone a faixa inferior e o toque nas cinco abas.

## Diagnóstico iOS/PWA — experimento `viewport-fit` (2026-12-12)
- Hipótese técnica forte: `viewport-fit=cover` está associado a inconsistências de altura e área útil em PWAs standalone do WebKit; há relatos públicos com medições semelhantes e regressões no iOS 18.x.
- Criada rota isolada `/pwa-diagnostic/auto/` sem `viewport-fit=cover`, com manifesto independente e leitura de `screen`, `innerHeight`, `visualViewport`, `env(safe-area-inset-*)`, cabeçalho e dock.
- `/pwa-diagnostic/default/` permanece como controle com `viewport-fit=cover`.
- Preview Vercel: `https://edin-ioshtml-7mjbc1krk-py4c24fgpg-8471.vercel.app/pwa-diagnostic/auto/` (deployment `dpl_4mggv3CZ6G6ocPzpmAZ5X7gg25Wi`, READY).
- Produção não foi alterada. A decisão final depende da comparação em PWA instalado no iPhone; sem essa medição, não afirmar que a hipótese está confirmada no dispositivo.



## Diagnóstico da faixa superior — 2026-12-12
- Confirmado no histórico Git: o IosHtml já foi publicado com `apple-mobile-web-app-status-bar-style=black-translucent`; commit que mudou para `default`: `ecb687a0602caa67ce85da3a433ace5636d683e9`.
- A página atual serve `default`, mas o DOM não revela o estilo capturado pelo ícone PWA quando foi adicionado à Tela de Início.
- Instrumentação adicionada às rotas diagnósticas para estimar hit-test/candidato superior conforme regras públicas `fixedContainerEdges` do WebKit.
- Pendente: comparar a instalação principal com uma instalação diagnóstica nova em `/pwa-diagnostic/no-meta/` no mesmo iPhone; não desinstalar o app principal.
- Pendente: resultado visual e métricas reais do iPhone; nenhum ajuste de produção aplicado nesta etapa.


## Correção da faixa superior PWA — v20 (2026-12-12)
- [x] Comparação no mesmo iPhone: PWA de teste sem meta de status bar ficou visualmente muito mais nítido; PWA principal antigo manteve névoa.
- [x] Removida a meta `apple-mobile-web-app-status-bar-style=default` de `index.html`; nenhuma meta substituta foi adicionada.
- [x] Service worker atualizado de `ioshtml-shell-v19` para `ioshtml-shell-v20` para invalidar o shell em cache.
- [x] Preservados `viewport-fit=cover`, CSS/estrutura do cabeçalho, safe areas, manifesto, IndexedDB, projetos e funcionalidades.
- [ ] Validar Preview no iPhone e confirmar que o HTML servido não contém a meta.
- [ ] Antes de migrar o PWA principal, exportar backup completo e validar quantidade, nomes, caminhos e conteúdo dos projetos.
- [ ] Após backup validado e procedimento de migração aprovado, testar nova instalação do PWA principal no iPhone; não considerar a correção visual concluída antes desse teste.
- Produção permanece inalterada nesta etapa.

## Shell de tela inteira — v21 (2026-12-12)
- [x] Identificada sobreposição estrutural: `header#top` era `position:fixed` fora de `#app`, enquanto `#view` ocupava também a faixa vertical do cabeçalho e tentava compensá-la com padding superior.
- [x] Movido `header#top` para dentro de `#app` e integrado ao fluxo flex.
- [x] Removida a compensação duplicada de altura/safe area superior do padding de `#view`.
- [x] Mantido `#tabs` no fluxo flex, reservando a safe area inferior internamente.
- [x] Atualizado o cache do Service Worker para `ioshtml-shell-v21`.
- [x] Preservados manifesto, ícones, IndexedDB, projetos e módulos funcionais.
- [ ] Validar no iPhone instalado: limites reais de cabeçalho/conteúdo/dock, safe area inferior, teclado, rolagem e orientação.
- [ ] Confirmar no dispositivo que a parte inferior fica integralmente visível; inspeção estática não substitui teste físico.


## Validação física do shell — 2026-12-12
- [x] PWA instalado em modo standalone no iPhone, orientação portrait; viewport/layout viewport/visual viewport: 430 × 873 px, escala 1.
- [x] `#app`: top 0, bottom 873, height 873 px; posição fixed, sem overflow externo vertical.
- [x] Cabeçalho: top 0, bottom 44, height 44 px.
- [x] Conteúdo: top 44, bottom 778, height 734 px, `overflow-y:auto`.
- [x] Navegação: top 778, bottom 873, height 95 px, posição relative e `flex: 0 0 auto`.
- [x] Safe area inferior reportada: 34 px; incluída no dock. `innerMinusTabsBottom = 0` e `screenMinusTabsBottom = 59`.
- [x] O relatório confirma o encaixe vertical do shell no viewport útil; a diferença física de 59 px entre screen e viewport não deve ser compensada por CSS.
- [ ] Testar teclado aberto, rolagem longa em telas internas, landscape, preview fullscreen e regressão funcional de importação/edição/backup.
- Limite da evidência: diagnóstico DOM/viewport fornecido pelo aparelho; não representa teste exaustivo de todas as telas nem de todos os estados interativos.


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

## Estado — hardening do importador (12/12/2026)

**Implementado no código**
- Corrigida a ordem de atualização em `Br`: o projeto/aba/arquivo ativos são definidos antes dos dispatches e os renders intermediários são suprimidos.
- HTML individual e pasta usam o mesmo diálogo de revisão e a mesma ponte de criação de projeto.
- ZIP comum encaminhado ao leitor ZIP avançado; backups próprios preservam compatibilidade com o leitor legado.
- Normalização de caminhos de pasta com detecção de duplicatas e rejeição de traversal.
- Scanner estrutural ampliado para `srcset`, imports CSS e imports laterais/dinâmicos de JavaScript.
- ZIP avançado com progresso e cancelamento antes de persistir.
- Preview local ampliado para imagens, fontes de mídia, `srcset`, atributos `poster` e imports CSS locais.
- Removidos painel/ações de diagnóstico de viewport e todos os arquivos experimentais `pwa-diagnostic/`.
- Service worker atualizado para cache v23.

**Validação concluída no código e publicação**
- GitHub Actions no commit `e3881486f56647b93914d854743185222db5cc96`: sintaxe dos módulos validada; 15 testes passaram, 0 falharam.
- Vercel: deployment de produção `dpl_ExAL72u7g11QGSKq1M8Nm8QDFuyD` em estado `READY`; alias oficial `edin-ioshtml.vercel.app` associado.
- Verificação HTTP no alias oficial: `/`, `/modules/project-engine.js`, `/modules/advanced-workspace.js` e `/sw.js` retornaram 200; shell v23 e código novo foram encontrados; referências ao diagnóstico e à pasta `pwa-diagnostic/` ausentes.
- Não foi realizado teste físico no iPhone nesta execução.
- A exceção original `this.options.locations` não foi reproduzida com stack trace. A auditoria localiza essa expressão no parser Acorn, chamado pelo comando explícito Validar em arquivos JS, mas não encontrou chamada desse parser nos handlers de importação HTML, pasta ou ZIP. Portanto, não atribuir a exceção original a esse parser nem declarar a causa raiz comprovada. Foram corrigidas falhas reais no pipeline de importação e na ordem de renderização; a confirmação final depende de repetir os três imports no PWA.

**Limitações preservadas**
- O estado legado ainda representa binários em Base64; o adaptador Dexie existente grava Blob, mas converte para Base64 ao entregar dados ao estado central.
- Preview `srcdoc` não equivale a Vite/Next/servidor real; ambientes de build/backend continuam limitados ao runtime disponível.

- O explorador agora filtra nomes e caminhos incrementalmente no projeto aberto, sem renderizar novamente a tela inteira.

## Validação e publicação — 12/12/2026

- GitHub Actions: commit `e3881486f56647b93914d854743185222db5cc96`, execução `49038053284`, concluída com sucesso.
- Testes: 15 aprovados, 0 falhas; sintaxe de `project-engine.js` e `advanced-workspace.js` verificada.
- Vercel: deploy `dpl_8rWeaLE8HdWA5LoBvsoV8L5jCzze`, estado READY, target production, commit exato acima.
- Alias oficial `edin-ioshtml.vercel.app` confirmado no novo deploy.
- HTTP: raiz, `modules/project-engine.js`, `modules/advanced-workspace.js` e `sw.js` retornaram 200; rota experimental `/pwa-diagnostic/default/` retornou 404.
- A raiz publicada contém a busca de arquivos e não contém o painel/ações de diagnóstico de viewport.
- Não foi executado teste físico no iPhone. A exceção original ainda precisa de confirmação funcional nos fluxos reais após atualização do PWA.


## Biblioteca e inteligência — 2026-12-13
- Implementado catálogo na área Salvos: categoria, tags, descrição, busca de metadados, ordenação por data/nome/tamanho/saúde e estatísticas agregadas.
- Implementada busca local no conteúdo de arquivos textuais, com localização por arquivo/linha e limite de 1 MiB por arquivo; binários são excluídos.
- Implementada análise estrutural manual por projeto, reutilizando `project-engine.js`; o resumo é persistido em `project.meta.analysis`.
- Metadados são compatíveis com registros antigos e persistidos no registro de projeto já existente. Nenhuma migração, exclusão ou limpeza do IndexedDB foi executada.
- Armazenamento Blob nativo, histórico restaurável, virtualização do explorador e testes físicos iOS continuam pendentes; não declarar essas etapas como concluídas.

- Busca textual otimizada em lotes assíncronos com cancelamento de consultas substituídas e teto de 80 ocorrências; estatísticas de projeto pré-calculadas por renderização para evitar múltiplas varreduras repetidas.


## CI da biblioteca — 2026-12-13
- GitHub Actions run 44, commit `1d05ab60b5bb3606750546adcd4e3633f152a908`: 17 testes aprovados, 0 falhas.
- O workflow verificou sintaxe de `project-engine.js`, `advanced-workspace.js`, `project-intelligence.js` e `project-intelligence-core.js`.
- Testes adicionais cobrem busca assíncrona cancelável, limite de 80 resultados e imutabilidade dos dados do projeto.
- Ainda não há teste de navegador automatizado nem confirmação visual/funcional no PWA instalado após a nova versão.


## Publicação da biblioteca — 2026-12-13
- Vercel deployment `dpl_B7cxgqkfdu9Q1iBVQPE8agMqMoeQ`, target production, estado READY, commit `bc502e6f456c00e0f8c2e4df407310859ba28689`.
- Alias único de produção verificado: `https://edin-ioshtml.vercel.app`; consulta Vercel confirmou que o alias aponta para a nova implantação.
- Runtime errors agregados no projeto: nenhum encontrado na janela consultada de 1 hora.
- A validação HTTP externa direta não foi concluída neste ambiente; o deployment READY e o vínculo do alias foram confirmados pela API Vercel.
- O PWA instalado não foi manipulado e não houve teste visual físico nesta etapa.


## Explorador e inteligência ampliada — 2026-12-13
- Árvore de arquivos paginada em lotes de 250 arquivos, com filtro por tipo e busca de caminho; mantém árvore hierárquica e diretórios recolhíveis.
- Biblioteca de assets por categoria (imagem, fonte, áudio, vídeo, modelo 3D e documento), com busca e navegação até o arquivo.
- Atividade recente agrega organização, análise e salvamentos de arquivo, com retenção de 40 eventos por projeto.
- Analisador agora expõe referências locais resolvidas além das ausentes; Ferramentas mostra uma visão textual do grafo (arquivos e ligações).
- Grafo estático é heurístico; não resolve integralmente aliases, módulos dinâmicos, dependências npm ou comportamento de runtime.

## CI do explorador e grafo — 2026-12-13
- GitHub Actions run 77: 19 testes aprovados, 0 falhas; sintaxe dos quatro módulos verificada.
- Cobertura adicional: arestas locais resolvidas, árvore paginada, filtros por tipo, assets, atividade e integração do painel de grafo.
- Não foram executados testes de navegador/DOM real, stress de 5.000 arquivos ou teste físico no iPhone nesta execução.

## Produção atual — 2026-12-13
- Deployment ativo: `dpl_CRQpKqvA9b3WPdCeQAgWA14QJjmc`, READY, target production, commit `a8be9be7aa7a4bfd7c4bc6d6712f2f7f27b15669`.
- Alias oficial `edin-ioshtml.vercel.app` confirmado no deployment ativo; nenhum endereço paralelo deve ser usado como link principal.
- GitHub Actions run 77: 19 testes aprovados, 0 falhas.


## Histórico e recuperação — 2026-12-13
- Implementados pontos de restauração manuais para arquivos de texto de até 256 KB, com retenção de cinco versões por arquivo e restauração com snapshot automático do conteúdo atual.
- Histórico armazenado em chaves KV adicionais no adaptador atual; nenhum upgrade de schema IndexedDB, migração automática ou limpeza de dados foi executado.
- Histórico local não é exportado no backup ZIP completo nesta versão.
- Exclusão permanente da Lixeira agora exige confirmação; ao purgar projeto, chaves de histórico do projeto são removidas.
- Migração de binários Base64 para Blob/ArrayBuffer e histórico completo de projeto continuam pendentes até existir backup real validado e teste de quota/rollback.

## Histórico local — CI run 91
- 20 testes aprovados, 0 falhas; sintaxe dos módulos principais validada.
- Histórico manual local limitado a cinco snapshots por arquivo UTF-8 de até 256 KB; snapshot de retorno automático antes da restauração.

## Auditoria e correções funcionais — 2026-12-13
- Corrigido o fluxo de seleção HTML para não depender de MIME específico, reconhecer conteúdo HTML, aceitar `.html`/`.htm` sem diferenciar caixa e permitir nova seleção do mesmo arquivo após falha/cancelamento.
- Busca assíncrona corrigida para linha real e trecho normalizado.
- Inventário de assets sem truncamento fixo de 500; resultados paginados em blocos de 80.
- Backup v2 preserva metadados e até cinco versões por arquivo; restauração mantém compatibilidade com backup v1.
- Renomeio e exclusão avisam quando há referências estáticas identificadas; atividades de organização e arquivos passam a ser registradas.
- CI ampliado para testes de navegador Chromium/WebKit. Resultado de CI e deployment ainda deve ser confirmado.
- Não foi executado teste físico no iPhone; WebKit de CI não equivale ao Safari iOS instalado.

- Corrigido o ramo de cancelamento ao excluir arquivo referenciado: cancelamento não limpa o editor nem mostra sucesso indevido; teste E2E adicionado.

- Corrigido erro de escopo ESM no módulo de inteligência (`$`/`el` indefinidos), que impedia renderização confiável das áreas Salvos/Ferramentas. O importador HTML agora identifica a etapa de falha no log técnico.

## Causa raiz do importador HTML — 2026-12-13
- Reproduzido em Chromium e WebKit: o preflight do aplicativo chamava `qi`, mas o binding global havia sido substituído pelo helper interno `qi` do Acorn, resultando em acesso a `this.options.locations` sem contexto.
- Renomeado o helper do aplicativo para `checkStorageSpace` em importação HTML, pasta e ZIP.
- Helpers DOM `$` e `el` declarados no módulo ESM de inteligência.
- A suíte E2E verifica evento `change`, importação `.HTML` com MIME genérico, revisão, gravação, rejeição de texto, cancelamento, re-tentativa e renderização da Biblioteca/Grafo. CI 49162098074 aprovado; deployment de produção READY no commit `3890d0c1b50b9715fc5ecaef36b1cd9914eb1f05`, alias oficial atribuído.

- Corrigida a última chamada residual do helper `qi` na importação por URL. Agora ZIP, HTML, pasta e URL usam `checkStorageSpace`; o teste de regressão exige exatamente quatro call sites e o E2E valida o fluxo real sem presumir que helper privado seja global.

- Service worker atualizado para `ioshtml-shell-v28` após a correção do importador. E2E também valida a renderização das áreas Biblioteca/Salvos e Grafo/Ferramentas em Chromium e WebKit.


## Evidência final da correção HTML — 2026-12-13
- O teste E2E passou em Chromium e WebKit para `.HTML` com MIME `application/octet-stream`, incluindo evento `change`, janela Revisar importação, aceitar, criação do projeto, conteúdo e ponto de entrada, rejeição de `.txt`, cancelamento e re-tentativa do mesmo arquivo.
- CI `49162098074`: sucesso; 4/4 testes E2E aprovados, 0 falhas. Deployment de produção READY no commit `3890d0c1b50b9715fc5ecaef36b1cd9914eb1f05`.
- Limitação explícita: ainda falta validar o seletor Arquivos e o PWA instalado em um iPhone físico.

- Auditoria de ações: teste estático confirma que todos os `data-action` primários têm branch delegado e que ações avançadas/inteligência têm handlers. Cancelar aviso de exclusão agora desarma o botão sem remover arquivo. Cache PWA v29.

## Estado atual — 2026-12-13
- Raiz da falha HTML identificada e corrigida: `qi` duplicado no IIFE sobrescrevia o preflight de armazenamento e acionava o parser Acorn com argumentos incorretos. `checkStorageSpace` agora é usado em HTML, ZIP, pasta e URL.
- Corrigidos helpers ESM ausentes (`$`, `el`), estado visual do cancelamento de exclusão e mensagem de substituição em lote.
- Testes: CI `49162744762` aprovado; 35/35 unitários e 4/4 E2E em Chromium/WebKit. E2E confirma importação `.HTML` com `application/octet-stream`, projeto, conteúdo e entry; rejeição de `.txt`; cancelamento e nova seleção do mesmo arquivo; backup e histórico; cancelamento seguro da exclusão; renderização Biblioteca/Grafo.
- Produção: `dpl_J3yLSyiknHC8HXMCv49qUc4uoraw` READY, commit `05c10136bef77fc7dec9bf8cec6edda815fad5c6`, domínio `https://edin-ioshtml.vercel.app`, cache `ioshtml-shell-v29`.
- Limitação pendente: nenhuma execução física no iPhone/Safari instalado foi realizada.


## Preview de módulos e dependências externas — 2026-12-14
- O preview preserva o isolamento do iframe (`sandbox=allow-scripts allow-forms`); não habilitar `allow-same-origin` para projetos importados.
- Módulos ES locais são resolvidos como grafo a partir dos scripts `type=module`, com suporte a imports relativos, reexports, `import()` literal, import maps locais e CSS importado por side effect. Os módulos são executados por Blob URLs criadas dentro do iframe isolado.
- Dependências externas (scripts, estilos e imports remotos) são listadas e exigem consentimento explícito antes da execução. Recusar impede iniciar o preview, em vez de deixar o projeto preso em uma tela de carregamento.
- O preview registra erros de carregamento/rejeições e apresenta diagnóstico quando uma tela de inicialização permanece ativa por 60 segundos.
- Limitação: projetos que exigem Node/npm, build de framework, imports dinâmicos calculados ou ciclos de módulos precisam de bundle/runtime próprio; não são tratados como HTML estático.

## Repositório MCP — 2026-12-14
- [x] Tabelas de tokens, upload e auditoria criadas com RLS no Supabase.
- [x] Edge Function `ioshtml-mcp` ACTIVE, versão 7, com autenticação Bearer própria.
- [x] Ferramentas de projeto/arquivo, download assinado, upload transacional, listagem de revisões, rollback e gestão de tokens.
- [x] Painel integrado à aba Ferramentas; token proprietário mantido apenas em memória. Cache PWA atualizado para v32 para invalidar o módulo cliente.
- [ ] Validar chamadas JSON-RPC, upload assinado, importação e uso físico no iPhone.
- Painel usa download assinado para importar assets até 50 MB por arquivo e 200 MB por projeto; teste físico no iPhone pendente.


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
