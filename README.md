# IosHtml — Developer Studio

Aplicativo web/PWA de edição e inspeção de projetos HTML, direcionado a dispositivos móveis.

## Execução
- Produção: https://edin-ioshtml.vercel.app
- Repositório: https://github.com/ediinst/IosHtml
- Entrada: `index.html`
- Manifesto: `manifest.webmanifest`
- Service worker: `sw.js`

## Recursos existentes
- Importação por URL (HTML, leitura progressiva, limite de 5 MB, CORS e timeout de 12 s).
- Importação de arquivos HTML/HTM, ZIP via JSZip, pastas via `webkitdirectory` e código colado.
- Persistência em IndexedDB, com fallback em memória.
- Backup completo pela área Salvos → Backup → Exportar backup completo.

## Limites de importação
- Até 5.000 entradas.
- Até 200 MB no total.
- Até 50 MB por arquivo.
- Profundidade máxima de diretório: 25.

## PWA iOS
O shell usa `#app` como coluna flex de altura correspondente ao viewport útil. `header#top`, `main#view` e `nav#tabs` são filhos no fluxo: o cabeçalho não encolhe, o conteúdo ocupa o espaço restante com rolagem própria e a navegação inferior permanece no fluxo. A safe area superior é contabilizada no cabeçalho quando fornecida pelo iOS; a inferior é aplicada uma única vez no padding interno do dock. O documento principal não declara `apple-mobile-web-app-status-bar-style`.

O service worker usa cache versionado e não intercepta as rotas `/pwa-diagnostic/`.

## Diagnóstico
As rotas `/pwa-diagnostic/default/`, `/pwa-diagnostic/no-meta/`, `/pwa-diagnostic/arrival/` e `/pwa-diagnostic/sticky/` são páginas independentes de teste. Elas não devem compartilhar cache com o shell principal.

## Dados locais
Não remova o PWA instalado nem limpe dados do Safari para solucionar problemas visuais sem antes exportar e validar um backup completo. IndexedDB pode conter projetos do usuário.


## Importação — melhorias estruturais (2026-12-12)
- Classificação de arquivos-fonte ampliada para TypeScript/TSX, JSX, Vue, Svelte, Astro, PHP, Python, shell, TOML, INI, YAML, GraphQL e SQL, além dos formatos já suportados.
- Pré-validação de ZIP: tamanho do arquivo compactado, quantidade de entradas, tamanho individual e tamanho total declarado após extração, antes de materializar os conteúdos de cada arquivo.
- Pré-validação de pasta e HTML antes da leitura dos conteúdos; consulta estimativa de quota do navegador quando navigator.storage.estimate() estiver disponível.
- Análise inicial do projeto importado: contagem de HTML, TS, JSX, CSS, imagens e fontes; detecção heurística de Next.js, Vite, React, Vue, Svelte e Angular; leitura de nome e scripts do package.json raiz.
- Restauração de backup valida formato, limites, identificadores e caminhos declarados no manifesto.

A análise de tecnologia é heurística: detectar uma dependência ou script não significa que o runtime correspondente esteja disponível. Projetos React/Vite/Next e backends podem exigir instalação de dependências, build ou servidor externo. A consulta de quota é uma estimativa do navegador, não uma garantia de espaço futuro. O armazenamento permanece no esquema atual do IndexedDB; migração para armazenamento por arquivo/Blob ainda não foi executada.

- Importação por URL agora lê o corpo da resposta progressivamente e interrompe a leitura ao atingir 5 MB; continua limitada a HTML e sujeita a CORS/timeout.
- Conversão binária para Base64 usa blocos para reduzir o custo de concatenação de strings grandes.

- Reconhecimento de texto também cobre SCSS/SASS/LESS, MDX e arquivos de configuração comuns sem extensão (por exemplo, .gitignore, .env, Dockerfile e Makefile).


## Workspace avançado (2026-12-12)
- zip.js 2.25.1: leitura Blob/intervalos, validação de caminhos e metadados e extração sequencial. Backup IosHtml continua no importador legado.
- Dexie.js 4.4.7: tabelas por projeto/arquivo, Blob para binários, migração explícita com comparação integral de conteúdo e IndexedDB antigo sincronizado para rollback. A migração duplica temporariamente os dados e exige backup validado pelo usuário.
- CodeMirror 6.0.2: editor aprimorado sob demanda; textarea atual permanece como fallback offline e para arquivos acima de 1 MB.
- Sandpack 2.20.0: runtime no navegador para projetos React, Vue e Angular compatíveis. Não substitui runtime Node/backend nem o preview HTML atual.
- Integração GitHub: mantida fora da interface e do fluxo principal. A API serverless em `api/github/[action].js` permanece isolada para eventual ativação futura; o IosHtml não exige GitHub App nem variáveis GitHub para funcionar.

zip.js, Dexie, CodeMirror e Sandpack são carregados sob demanda de esm.sh e exigem rede na primeira carga. O shell e os fluxos antigos permanecem disponíveis offline.


### Sandpack — segurança e compatibilidade
A execução Sandpack envia arquivos de código selecionados ao serviço CodeSandbox. Antes da primeira execução, o usuário confirma o envio. O adaptador exclui .env, credenciais, chaves, package.json, lockfiles e diretórios privados; transfere no máximo 500 arquivos e 5 MB de texto. Projetos Vite usam Nodebox e o suporte Safari/iOS é beta, por isso o PWA pede confirmação adicional. O preview HTML local continua como fallback.


### Integração GitHub (fora do escopo ativo)
A conexão/importação GitHub foi retirada da interface e do módulo cliente. A API serverless `api/github/[action].js` foi preservada isoladamente, sem chamadas pelo aplicativo. Não configure GitHub App nem variáveis de ambiente para usar os recursos atuais.


## Sistema visual mobile v14
- Tokens visuais centralizados para superfícies, texto, bordas, estados e acentos azul/violeta, com adaptação automática ao tema claro/escuro.
- Cabeçalho fixo permanece opaco, sem blur/backdrop-filter e diretamente sob body; o conteúdo mantém o afastamento da safe area superior.
- Viewport dinâmico 100dvh é aplicado quando suportado, sem remover o fallback anterior.
- Navegação inferior mantém cinco áreas, alvos de toque, indicador de aba ativa e safe area inferior.
- Editor CodeMirror foi alinhado visualmente a 15 px; o token --panel agora está definido para gutters e superfícies de edição.
- Preview continua imersivo, em tela cheia, com apenas o botão de retorno já existente; não foram alterados iframe, sandbox ou fluxo de navegação.
- Nenhuma dependência visual externa foi adicionada; os SVGs continuam inline e usam currentColor quando aplicável.


## Layout e tela inicial v15
- CSS consolidado em um único bloco principal; removida a camada visual v14 sobreposta.
- Shell flexível com correção específica para PWA standalone: o contêiner considera o safe area inferior no limite físico, enquanto a navegação mantém seu próprio padding seguro.
- Tela inicial reorganizada: ação principal Novo projeto; grade de quatro ações de importação/entrada; ZIP avançado em slot próprio; URL e colagem sob demanda.
- O botão Colar código agora abre a área de colagem e posiciona o foco no campo. O campo não ocupa mais a tela inicial por padrão.
- O módulo avançado injeta ZIP avançado em [data-advanced-slot], sem acrescentar um sexto botão dentro da grade de duas colunas.
- Cache PWA: ioshtml-shell-v15.

## Identidade visual Native Minimal — v16
- Reformulação visual para uma linguagem nativa minimalista: superfícies planas, fundo neutro, tipografia hierárquica e acento azul reservado às ações/seleção.
- Cartões genéricos foram achatados em seções; removidos sombras decorativas, bordas arredondadas excessivas e gradientes do CTA.
- A Home usa lista vertical compacta para as ações de entrada, com separadores discretos; URL e colagem permanecem sob demanda.
- Navegação inferior mantém cinco abas, safe areas e estado ativo indicado por cor e traço superior.
- Editor, CodeMirror, Sandpack e Preview mantêm contornos funcionais discretos; Preview fullscreen continua preservado.
- Tema escuro continua suportado por tokens separados.
- Cache PWA atualizado para ioshtml-shell-v16.

## Diagnóstico de viewport iOS/PWA — v17
- A aba Ferramentas inclui diagnóstico não invasivo de viewport, visualViewport, safe areas e retângulos reais de #top, #app, #view e #tabs.
- O relatório pode ser atualizado e copiado no próprio PWA para comparar Safari e modo standalone.
- O diagnóstico não altera CSS, geometria, IndexedDB, projetos ou preferências; a correção final do dock depende das medidas coletadas no aparelho.

## Correção de localização do diagnóstico — v18
- O painel de viewport foi movido para o template da aba Ferramentas (ea), não para a tela Arquivos de um projeto.
- As ações viewportRefresh e viewportCopy permanecem no listener global delegado.
- Cache PWA incrementado para ioshtml-shell-v18.

## Correção da safe area inferior do PWA — v19
- Removida a regra standalone/fullscreen que estendia #app por `-env(safe-area-inset-bottom)`.
- #app permanece limitado ao viewport por `inset:0`; nav.tabs continua reservando a safe area inferior no próprio padding.
- Não foram alterados IndexedDB, projetos, importadores, editor ou preview.

## Diagnóstico iOS PWA — comparação viewport `cover` × padrão
Foi criada a rota isolada `/pwa-diagnostic/auto/`, com manifesto próprio, sem `viewport-fit=cover`, para comparar no iPhone com `/pwa-diagnostic/default/` (que mantém `cover`). A rota de teste não compartilha armazenamento com o aplicativo e o service worker ignora `/pwa-diagnostic/`. Não alterar a metatag de produção até validar a variante instalada no iOS real: ao omitir `cover`, os valores `env(safe-area-inset-*)` podem mudar e exigem recalcular manualmente o espaço do cabeçalho e do dock.



## Diagnóstico WebKit da faixa superior (2026-12-12)
- `pwa-diagnostic/inspect.js` executa uma estimativa do hit-test superior central e dos critérios públicos `fixedContainerEdges` do WebKit (posição fixed/sticky, largura mínima de 90%, altura, visibilidade e fundo).
- O verificador é adaptado do projeto MIT https://github.com/rexdotsh/ios-pwa-top-blur; atribuição e licença estão em `pwa-diagnostic/ios-top-edge-check-LICENSE.txt`.
- A rota `/pwa-diagnostic/no-meta/` não declara `apple-mobile-web-app-status-bar-style`; pode ser instalada como PWA de teste separado, sem remover nem substituir o IosHtml principal. Ela ajuda a comparar o estado de instalação sem apagar dados do app principal.
- O diagnóstico DOM não lê o estilo de status bar capturado pelo iOS na instalação, o render tree nativo nem o compositor; resultado `candidate` é estimativa, não prova de remoção do blur.
- Histórico Git confirma que versões antigas do IosHtml serviam `black-translucent` e depois mudaram para `default` no commit `ecb687a0602caa67ce85da3a433ace5636d683e9`. Um ícone instalado na versão antiga pode continuar usando configuração de instalação anterior; confirmar por comparação com o PWA de teste recém-instalado, sem desinstalar o app principal.


## Correção da faixa superior do PWA — v20 (2026-12-12)
- Removida do shell principal a meta `apple-mobile-web-app-status-bar-style`; o PWA deixa o iOS aplicar o comportamento padrão, como na variante de teste sem meta que ficou visualmente nítida no iPhone.
- Service worker atualizado para `ioshtml-shell-v20` para invalidar o shell antigo em cache.
- Mantidos `viewport-fit=cover`, CSS do cabeçalho, safe areas, manifesto, IndexedDB e funcionalidades do app.
- A mudança do HTML não altera retroativamente metadados que o iOS possa ter capturado no ícone já instalado. Uma migração/reinstalação só deve ocorrer após exportar e validar backup dos projetos.
- Preview deve ser validado antes de qualquer publicação em produção; teste físico da nova instalação ainda depende do iPhone.

## Shell de tela inteira e alinhamento iOS/PWA — v21
- O cabeçalho agora participa do fluxo flexível de `#app`, em vez de ficar fixo sobre a área rolável.
- A área principal ocupa somente o espaço entre cabeçalho e navegação inferior; o padding superior não repete a altura do cabeçalho nem a safe area superior.
- A navegação inferior permanece no fluxo, com a safe area inferior contabilizada uma única vez.
- O cache do Service Worker foi atualizado para `ioshtml-shell-v21`.
- A alteração não modifica IndexedDB, projetos, arquivos importados, manifesto ou identidade do PWA.
- A validação em iPhone real ainda é necessária para confirmar geometria física, teclado e rotação.


## Validação do shell iOS/PWA — 2026-12-12
- Confirmado no PWA instalado em iPhone 16 / iOS 18.7: viewport útil 430 × 873 px; `#app` termina em 873 px; cabeçalho 44 px; conteúdo 734 px; dock 95 px e termina em 873 px.
- `innerMinusTabsBottom = 0`: a navegação inferior termina exatamente no limite do viewport, sem faixa excedente abaixo. Safe area inferior reportada: 34 px, contida no dock.
- A diferença entre `screen.height` (932 px) e `innerHeight` (873 px) é 59 px; não deve ser compensada manualmente. A referência de alinhamento é o viewport útil.
- Resultado comprova a geometria vertical do shell no modo standalone/portrait. Teclado, rolagem longa, orientação horizontal e fluxos funcionais continuam sendo regressões separadas.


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

## Atualização — robustez de importação (12/12/2026)

- HTML individual e pastas passam pela mesma revisão estrutural antes da criação do projeto.
- ZIP comum usa o leitor ZIP progressivo já utilizado pelo fluxo avançado; backups próprios continuam compatíveis com o leitor legado.
- O importador de pastas normaliza caminhos relativos, preserva subpastas e rejeita traversal e colisões de nomes.
- A revisão estrutural agora reconhece referências em `srcset`, imports laterais de JavaScript e imports CSS.
- O ZIP avançado exibe progresso e permite cancelar antes da criação do projeto.
- O preview local agora tenta incorporar recursos `src`, `poster`, `srcset`, fontes de mídia e `@import` CSS.
- O painel e os experimentos de diagnóstico de viewport foram removidos; o cache do PWA foi atualizado para v25.

**Limitações atuais:** o preview `srcdoc` continua não sendo um servidor de desenvolvimento. Imports de módulos complexos, builds/frameworks, backend, CORS e APIs externas podem exigir um runtime específico. A persistência principal ainda mantém conteúdo binário em Base64 no estado legado; o adaptador Dexie existente grava Blob, mas converte na fronteira com o estado da aplicação.

- O explorador de arquivos também ganhou busca incremental por nome e caminho, sem reconstruir a tela inteira a cada tecla.

**Validação da entrega (12/12/2026):** CI aprovado com 15 testes; publicação READY na URL oficial `https://edin-ioshtml.vercel.app`. Os testes automatizados não substituem a validação física no Safari/PWA do iPhone.


## Biblioteca e inteligência de projetos — 2026-12-13
- A área **Salvos** agora funciona como biblioteca: filtro por categoria, ordenação por atualização/nome/tamanho/saúde, busca por nome/descrição/tags e metadados persistidos no próprio registro de projeto.
- Busca textual percorre arquivos textuais locais (até 1 MiB por arquivo) e retorna caminho, linha e trecho; binários são ignorados. A busca é local e não envia conteúdo a serviços externos.
- Análise estrutural sob demanda reaproveita `project-engine.js` e grava um resumo de saúde, frameworks, referências ausentes, problemas e assets no metadado do projeto.
- A versão atual não migra o IndexedDB nem altera a representação Base64; o esquema antigo continua legível. Histórico restaurável e armazenamento Blob nativo permanecem etapas separadas.

- A busca textual percorre os arquivos em lotes assíncronos, interrompe consultas substituídas e limita resultados a 80 ocorrências para reduzir bloqueios da interface em projetos grandes.


**Validação automatizada da biblioteca (13/12/2026):** GitHub Actions run 44 aprovou 17 testes (0 falhas), incluindo sintaxe dos dois módulos de inteligência, inventário, busca local, cancelamento em lotes e preservação do objeto de projeto. A validação física no iPhone ainda depende de teste no dispositivo.


**Publicação de produção (13/12/2026):** build Vercel `dpl_B7cxgqkfdu9Q1iBVQPE8agMqMoeQ` concluído em READY e alias oficial `https://edin-ioshtml.vercel.app` apontando para essa implantação. O CI da camada de inteligência aprovou 17 testes; a validação física do PWA instalado permanece pendente.


## Explorador, assets e dependências — 2026-12-13
- A árvore hierárquica de Arquivos agora carrega até 250 arquivos por página e permite carregar lotes seguintes, preservando a hierarquia e o recolhimento de diretórios.
- Filtros por código, estilos, marcação/documentos, assets/mídia e configuração complementam a busca por caminho.
- Salvos inclui inventário de assets, atividade recente e resumo do grafo estático de dependências.
- Ferramentas mostra ligações locais resolvidas e referências ausentes identificadas pelo analisador. A resolução continua heurística e não representa um grafo completo de runtime.

**CI ampliado (13/12/2026):** run 77 aprovou 19 testes (0 falhas), incluindo referências locais resolvidas, paginação/filtros do explorador e integração do catálogo de assets/atividade/grafo. A inspeção visual real no iPhone continua pendente.

**Versão de produção atualizada (13/12/2026):** deployment `dpl_CRQpKqvA9b3WPdCeQAgWA14QJjmc` READY, commit `a8be9be7aa7a4bfd7c4bc6d6712f2f7f27b15669`; o domínio oficial `https://edin-ioshtml.vercel.app` foi verificado apontando para essa implantação.


## Recuperação e histórico local — 2026-12-13
- Arquivos de texto podem receber até cinco pontos de restauração manuais por arquivo, limitados a 256 KB por versão. O estado atual é salvo antes de restaurar uma versão anterior.
- O histórico usa chaves adicionais no adaptador de armazenamento já existente; não altera a versão/esquema do IndexedDB e não migra projetos automaticamente.
- O histórico é local e não é incluído no ZIP de backup completo nesta versão. Exporte o backup do projeto antes de alterações importantes.
- A exclusão permanente na Lixeira agora exige confirmação; os pontos de restauração do projeto são limpos junto com a exclusão permanente.

**Histórico e proteção:** o shell atual usa cache v25. CI run 91 aprovou 20 testes (0 falhas), incluindo histórico local limitado e confirmação de exclusão permanente.

## Importação HTML e confiabilidade funcional (2026-12-13)
- O seletor HTML aceita `.html`/`.htm` mesmo quando iOS fornece MIME genérico; validação combina nome/extensão e conteúdo, com mensagem explícita para arquivos incompatíveis.
- O campo de seleção é limpo antes da leitura assíncrona, permitindo tentar novamente o mesmo arquivo após erro ou cancelamento.
- Busca textual assíncrona retorna linha e trecho normalizados; inventário de assets não descarta itens após 500 e oferece paginação.
- Backup v2 preserva categoria, tags, descrição, atividade, análise e até cinco versões locais por arquivo de texto. A restauração continua aceitando backup v1.
- Renomear/excluir arquivos com referências locais identificadas apresenta aviso antes de continuar; referências não são reescritas automaticamente.
- Testes funcionais de navegador usam Chromium e WebKit no GitHub Actions; isso não substitui validação física no Safari/PWA do iPhone.

- Proteção adicional: cancelar o aviso de exclusão de arquivo referenciado mantém o arquivo e o editor abertos; não exibe confirmação falsa de exclusão.

- Corrigido módulo de inteligência que usava `$` e `el` sem declará-los no próprio escopo ESM; as funções de biblioteca e grafo agora têm helpers locais.

## Causa raiz e validação do importador — 2026-12-13
- A falha `this.options.locations` foi causada pela colisão do helper global `qi` do preflight de armazenamento com o helper `qi` interno do Acorn no script clássico. O preflight do aplicativo agora se chama `checkStorageSpace`; HTML, pasta e ZIP usam esse nome.
- O módulo ESM de inteligência declara `$` e `el` localmente.
- Testes estáticos comprovam o helper `checkStorageSpace` e sua separação do identificador interno do Acorn; E2E comprova evento `change`, revisão, gravação, cancelamento e re-tentativa em Chromium/WebKit. Execução final CI 49162098074: 4 E2E aprovados, 0 falhas.

- A importação por URL também usa `checkStorageSpace`; os quatro fluxos de importação (ZIP, HTML, pasta e URL) não chamam o identificador interno `qi` do Acorn.

- Cache do shell PWA atualizado para `ioshtml-shell-v28`, incluindo o leitor HTML, para que a correção chegue aos PWA instalados após a atualização do service worker.


## Evidência final da correção HTML — 2026-12-13
- O teste E2E passou em Chromium e WebKit para `.HTML` com MIME `application/octet-stream`, incluindo evento `change`, janela Revisar importação, aceitar, criação do projeto, conteúdo e ponto de entrada, rejeição de `.txt`, cancelamento e re-tentativa do mesmo arquivo.
- CI `49162098074`: sucesso; 4/4 testes E2E aprovados, 0 falhas. Deployment de produção READY no commit `3890d0c1b50b9715fc5ecaef36b1cd9914eb1f05`.
- Limitação explícita: ainda falta validar o seletor Arquivos e o PWA instalado em um iPhone físico.

- Cache PWA incrementado para `ioshtml-shell-v29` após ajustes de confirmação de exclusão e mensagens do editor.

## Validação final publicada — 2026-12-13
- Causa raiz do HTML: colisão de declaração `qi` entre o preflight de quota e o parser Acorn no mesmo IIFE. Corrigido com `checkStorageSpace` nos quatro fluxos: HTML, ZIP, pasta e URL.
- CI `49162744762`: sucesso; 35 testes unitários e 4/4 testes E2E aprovados. Chromium e WebKit validaram `.HTML` com MIME genérico, revisão, aceitação, rejeição de `.txt`, cancelamento e nova seleção do mesmo arquivo.
- Produção: deployment `dpl_J3yLSyiknHC8HXMCv49qUc4uoraw` READY, commit `05c10136bef77fc7dec9bf8cec6edda815fad5c6`, alias oficial `https://edin-ioshtml.vercel.app`, cache PWA `ioshtml-shell-v29`.
- A auditoria estática mapeia 28 ações primárias e confirma branches para todas; ações avançadas e de inteligência também têm handlers. E2E não clica individualmente em todos os controles.
- Pendente: teste físico no iPhone pelo app Arquivos e PWA instalado. WebKit em CI não equivale a Safari iOS.


## Preview de módulos e dependências externas — 2026-12-14
- O preview preserva o isolamento do iframe (`sandbox=allow-scripts allow-forms`); não habilitar `allow-same-origin` para projetos importados.
- Módulos ES locais são resolvidos como grafo a partir dos scripts `type=module`, com suporte a imports relativos, reexports, `import()` literal, import maps locais e CSS importado por side effect. Os módulos são executados por Blob URLs criadas dentro do iframe isolado.
- Dependências externas (scripts, estilos e imports remotos) são listadas e exigem consentimento explícito antes da execução. Recusar impede iniciar o preview, em vez de deixar o projeto preso em uma tela de carregamento.
- O preview registra erros de carregamento/rejeições e apresenta diagnóstico quando uma tela de inicialização permanece ativa por 60 segundos.
- Limitação: projetos que exigem Node/npm, build de framework, imports dinâmicos calculados ou ciclos de módulos precisam de bundle/runtime próprio; não são tratados como HTML estático.

## Repositório remoto MCP
- Área Ferramentas → Repositório na nuvem · MCP: conectar, listar projetos, importar para Arquivos, enviar projeto aberto e criar/revogar tokens.
- Endpoint: `https://lwzydideaahmhjhopbnr.supabase.co/functions/v1/ioshtml-mcp`. Use `Authorization: Bearer <token MCP>`.
- Tokens armazenados como SHA-256, escopos read/write/admin, revogação e auditoria. O segredo é exibido uma única vez e não é persistido no navegador.
- Upload integral: até 1.000 arquivos, 200 MB total e 50 MB por arquivo; staging e publicação do manifesto após verificar todos os objetos. Revisões anteriores são preservadas.
- Escritas pontuais: texto até 2 MB e assets Base64 até 5 MB. Painel baixa assets assinados até 50 MB por arquivo, respeitando limite local total de 200 MB.

### MCP tools and limits
- Tools: `list_projects`, `create_project`, `get_project_tree`, `read_file`, `get_file_download_url`, `write_file`, `upload_asset`, `move_file`, `delete_file`, `get_file_history`, `list_project_revisions`, `commit_project`, `begin_project_upload`, `commit_project_upload`, `abort_project_upload`, `restore_project_revision`, `get_preview_url`, and token administration.
- Existing cloud project is replaced only after confirmation in the app; the prior manifest is retained as a revision.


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
