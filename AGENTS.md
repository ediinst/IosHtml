# Instruções para agentes — IosHtml

- Preserve todas as funcionalidades existentes e os dados locais do usuário.
- Não remova o PWA, não limpe IndexedDB e não altere o manifesto/identidade da instalação sem autorização explícita e plano de backup.
- Antes de qualquer alteração: inspecione HTML, CSS, JavaScript, manifesto, service worker e arquivos publicados.
- Não declare correção visual confirmada sem teste no iPhone com o PWA instalado.
- Diferencie validação estática, publicação Vercel e validação real no dispositivo.
- O shell principal usa `#app` como coluna flex única contendo `header#top`, `main#view` e `nav#tabs`. Não retirar o cabeçalho de `#app` nem sobrepor o conteúdo com posicionamento fixo.
- `#view` ocupa o espaço restante (`flex:1 1 0`, `min-height:0`) e mantém rolagem própria; `#tabs` permanece no fluxo e inclui a safe area inferior uma única vez. Em preview fullscreen, `#app` é ocultado.
- O service worker deve restringir cache de navegação ao shell raiz. Nunca gravar páginas de diagnóstico ou outras rotas sob a chave do `index.html`.
- Mantenha os limites de importação e os fluxos de backup descritos em README.md.
- Atualize README.md, AGENTS.md, PROJECT_STATUS.md, ARCHITECTURE.md, CHANGELOG.md e NEXT_STEPS.md após mudanças estruturais.

- Ao alterar importação, preserve os limites de 5.000 entradas, 200 MB totais, 50 MB por arquivo e profundidade 25; não os aumente sem arquitetura e testes de estresse.
- Faça pré-validação de metadados antes de extrair ZIP ou ler arquivos de pasta; nunca confie no manifesto de um backup sem validar formato, caminhos e IDs.
- A classificação de arquivos-fonte deve reconhecer TS/TSX/JSX e linguagens/configurações comuns; não converter arquivos de código em Base64 por engano.
- Quota via Storage Estimate é apenas estimativa; trate API ausente/falha sem bloquear importações válidas, mas interrompa quando a estimativa disponível for insuficiente.
- Não declare que React/Vite/Next executam apenas por terem sido reconhecidos. Separe importação, análise, preview estático e build/runtime real.
- Ao atualizar o shell PWA, incremente o cache versionado do service worker para que instalações existentes recebam o HTML novo; preserve manifesto, ícones e IndexedDB.
- Importação remota deve aplicar limite de bytes durante a leitura do stream, não somente depois de materializar a resposta inteira; manter timeout e explicar que CORS continua sendo uma limitação externa.


## Integrações avançadas e segurança
- Nunca colocar tokens GitHub, client secrets ou chaves de sessão no frontend, Git ou service worker.
- Integração GitHub está fora da interface e do fluxo ativo; preservar `api/github/[action].js` isolada. Não reintroduzir controles, chamadas cliente ou dependência de credenciais sem autorização explícita.
- Não aumentar limites sem revisar memória, resposta de Functions e quota IndexedDB iOS.
- Dexie só ativa após confirmação de backup; transação e verificação de conteúdo obrigatórias. Manter IndexedDB legado sincronizado para rollback; não apagá-lo sem nova autorização.
- Sandpack é opcional para React/Vue/Angular; preservar preview HTML e não prometer backend/Node completo.
- Bibliotecas ESM são externas sob demanda; preservar fallback offline.
- Service worker deve excluir rotas `/api/` do cache.

- Sandpack executa via CodeSandbox externo: solicitar consentimento antes do primeiro envio, excluir .env/credenciais/chaves/package.json/lockfiles e binários, limitar a 500 arquivos/5 MB e preservar Preview HTML local. Em Safari iOS, templates Vite/Nodebox exigem aviso de suporte beta.


## Regras de interface e CSS
- Preserve a arquitetura do cabeçalho: header#top é filho direto de body, fixo, opaco e sem backdrop-filter; não o mova para #app.
- Use tokens CSS semânticos (--bg, --surface, --panel, --ink, --muted, --line, --accent, --violet) em vez de cores isoladas repetidas.
- O layout deve priorizar iPhone/WebKit: viewport-fit=cover, safe areas superior/inferior e 100dvh com fallback; não introduza barras fixas que cubram conteúdo ou teclado.
- Preserve as cinco abas e o preview imersivo. O preview deve continuar ocultando #app e o cabeçalho, sem acrescentar controles sobre a tela.
- SVGs devem permanecer inline, escaláveis e acessíveis; prefira currentColor, viewBox consistente e traços uniformes. Não adicionar bibliotecas de ícones.
- Componentes interativos devem manter alvo de toque mínimo de 44 px, foco visível, estado ativo e suporte a prefers-reduced-motion.
- Antes de criar overrides, verifique regras existentes e evite duplicações/conflitos de especificidade. Não declare validação visual no iPhone sem teste no dispositivo.


## Layout mobile consolidado — v15
- Não reintroduzir múltiplos blocos de CSS para sobrescrever a interface. O CSS principal deve permanecer em um único bloco e regras por componente devem ser consolidadas.
- O shell #app é flexível, com main como única região de rolagem e nav.tabs como item inferior do fluxo. O cabeçalho permanece filho direto de body, fixo e opaco.
- Em display-mode standalone/fullscreen, considerar a divergência do viewport iOS com env(safe-area-inset-bottom); não voltar a fixar altura rígida de #app em 100vh ou 100dvh junto com inset:0.
- Manter a safe area inferior no padding interno de nav.tabs e testar a soma entre altura do shell e safe area para evitar lacunas ou corte.
- Tela inicial: botão principal Novo projeto, grade de quatro ações, slot dedicado [data-advanced-slot], URL e colagem sob demanda.
- O módulo advanced-workspace deve inserir ZIP avançado no slot dedicado; não anexar botões diretamente ao pai da grade.
- A ação data-action=paste deve abrir #pasteDetails e focar #pasteArea. Preservar pasteCreate e importUrl.
- Não alterar o modelo de dados, IndexedDB, contratos de importação, preview ou navegação ao trabalhar no CSS.

## Native Minimal v16
- A linguagem visual padrão é Native Minimal: fundo neutro, superfícies planas, sem sombras decorativas, sem gradientes em botões, divisórias discretas e acento azul seletivo.
- Não reintroduzir cartões arredondados em todas as seções nem grades de ações com grandes botões. A Home usa uma lista vertical de ações compactas; recursos URL e colagem continuam recolhidos.
- A navegação inferior conserva cinco abas, alvos de toque, safe-area e indicador ativo por cor/traço superior.
- Tema escuro permanece funcional via tokens CSS. Manter contraste e foco visível.
- Não alterar persistência, importadores, Sandpack, CodeMirror, preview ou fluxos de projeto ao ajustar estilos.
- Cache atual do shell: ioshtml-shell-v20.

## Diagnóstico de viewport iOS/PWA — v17
- Antes de corrigir lacunas no dock do PWA, coletar screen, innerHeight, documentElement.clientHeight, visualViewport, safe-area-inset e getBoundingClientRect de #top/#app/#view/#tabs.
- A aba Ferramentas contém diagnóstico copiável. Não aplicar compensações fixas de 62 px nem alterar viewport-fit/altura sem comparar medições no Safari e no PWA instalado.
- Diagnóstico é somente leitura; não acessar nem modificar IndexedDB ou dados dos projetos.

## Localização do diagnóstico PWA
- O painel de medições de viewport deve existir exclusivamente no template Ferramentas (ea), não em Arquivos (Pr/Qs).
- Ao mover cartões de tela, validar template que gera a aba, listener delegado e produção HTTP.

## Regra de viewport e safe area inferior
- Não estender #app abaixo do viewport com bottom negativo em standalone/fullscreen.
- #app deve respeitar inset:0. A safe area inferior deve ser aplicada uma única vez no padding inferior de nav.tabs.
- Antes de qualquer ajuste de dock, comparar screen, innerHeight, visualViewport, env(safe-area-inset-bottom) e bounding boxes no PWA real.

## Regra de alteração do viewport iOS/PWA
Antes de mudar `viewport-fit`, safe areas, `100vh/100dvh`, `position:fixed` ou o shell, consultar os registros WebKit relacionados e comparar a rota isolada `/pwa-diagnostic/auto/` com `/pwa-diagnostic/default/` no mesmo iPhone. Não inferir o comportamento físico a partir de `screen.height` ou de simulação desktop. Não publicar mudança no shell de produção sem medição real do PWA instalado, incluindo cabeçalho, dock e safe area inferior. Preservar IndexedDB e o PWA instalado.



## Diagnóstico do topo iOS
- Não tratar `meta apple-mobile-web-app-status-bar-style=default` no HTML atual como prova do valor capturado pelo ícone já instalado.
- O histórico do repositório contém versão com `black-translucent` (commit `ecb687a0602caa67ce85da3a433ace5636d683e9`); o estado armazenado no shell do PWA não é legível via DOM.
- Usar `/pwa-diagnostic/no-meta/` como instalação de teste separada; nunca orientar remoção do PWA principal ou limpeza do IndexedDB para este diagnóstico.
- Interpretar o checker como estimativa do algoritmo público WebKit, não como confirmação do compositor iOS. Exigir comparação real no iPhone e, se disponível, Web Inspector.


## Status bar PWA — correção v20
- Não declarar `apple-mobile-web-app-status-bar-style` no shell principal. A comparação real no iPhone mostrou a variante sem essa meta com faixa superior nítida, enquanto o PWA original continuou com névoa.
- Não reintroduzir `black-translucent` nem `default` sem evidência e aprovação explícita.
- Cache atual do shell: `ioshtml-shell-v20` em `sw.js`.
- Preservar `viewport-fit=cover`, safe areas e CSS do cabeçalho; a correção é deliberadamente restrita à meta e à invalidação de cache.
- Nunca orientar remoção/reinstalação do PWA principal antes de exportar e validar backup integral dos projetos. Não limpar IndexedDB como procedimento de correção.
- Diferenciar Preview validado por HTTP da confirmação visual no iPhone; não declarar a névoa resolvida no app principal até o usuário testar a nova instalação.

## Shell e viewport — v21
- O cabeçalho `#top` deve permanecer dentro de `#app` e participar do layout flex; não o reposicionar como camada fixa sobre `#view`.
- `#view` deve ocupar apenas o espaço flexível entre cabeçalho e `#tabs`, com `min-height:0` e rolagem própria.
- Não somar a altura do cabeçalho/safe area superior ao padding do conteúdo quando o cabeçalho já participa do fluxo.
- `#tabs` permanece no fluxo flex e inclui a safe area inferior uma única vez.
- Não alterar IndexedDB, arquivos de projetos, manifesto ou dados locais ao corrigir viewport.
- Cache atual do shell: `ioshtml-shell-v21`.
- Diferenciar verificação estática/build/HTTP de validação visual no iPhone; não declarar geometria física validada sem captura/medição do aparelho.


## Geometria iOS/PWA validada em 2026-12-12
- Evidência do PWA standalone em iPhone: viewport 430 × 873 px; cabeçalho 44 px; conteúdo 734 px; dock 95 px; `#app.bottom` e `#tabs.bottom` = 873 px.
- Safe area inferior = 34 px, aplicada no padding interno do dock; não adicionar compensação negativa ao shell nem deslocamento manual de 59 px.
- `screen.height - innerHeight = 59 px` não é espaço útil adicional para o app. Use `innerHeight`/`visualViewport` e os limites medidos dos elementos como referência.
- Geometria vertical em portrait/standalone validada pelo diagnóstico do aparelho. Não extrapolar essa confirmação para teclado, landscape ou todas as telas internas sem testes próprios.
- Cache atual do shell: `ioshtml-shell-v21`.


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

## Regras adicionais de importação — 12/12/2026

- Todos os fluxos comuns devem passar por `engine.reviewImport` e por `IosHtmlBridge.importProject`; não duplicar a criação do projeto em handlers individuais.
- Antes de despachar a importação, definir o estado de navegação (`projectId`, `file`, `tab`) e suprimir renders intermediários com `P.quiet`; renderizar uma única vez após a transação.
- ZIP comum deve reutilizar o leitor ZIP avançado. A importação de backup `ioshtml-backup-*.zip` permanece no leitor legado por compatibilidade.
- Pasta deve usar `normalizeFolderFiles`, validar duplicatas e caminhos e preservar hierarquia; não assumir `webkitRelativePath` sempre preenchido.
- Não criar projeto antes da extração, análise e aceite; cancelamento não pode deixar projeto parcial.
- Não reintroduzir diagnósticos de viewport nem a árvore `pwa-diagnostic/`.
- Alterações no pipeline exigem testes de scanner, normalização de pasta, compilação dos scripts inline, fluxo de importação e ZIP progressivo.

- A busca do explorador deve atualizar somente a árvore de arquivos; não substituir o campo de busca a cada tecla nem provocar perda de foco.


## Biblioteca e inteligência de projetos — 13/12/2026
- Metadados de organização vivem em `project.meta` dentro do registro existente: categoria, tags, descrição, atividade limitada a 40 eventos e resumo de análise. Mantenha compatibilidade com projetos antigos sem `meta`.
- Não faça migração de IndexedDB nem reescreva arquivos para atualizar metadados. Use a ação `project/meta` e preserve todos os campos de arquivos.
- `modules/project-intelligence-core.js` contém funções puras; `modules/project-intelligence.js` é a camada DOM. Busca textual deve ignorar Base64 e limitar a leitura por arquivo; não transmitir conteúdo para fora do dispositivo.
- Alterações no catálogo exigem testes de inventário, busca textual, saúde e preservação imutável do objeto de projeto.

- A busca em lote deve ceder o event loop periodicamente e interromper trabalho obsoleto por token de cancelamento; preserve o limite de 80 ocorrências.


- Evidência de CI da biblioteca em 13/12/2026: run 44 aprovou 17 testes e verificou sintaxe de `project-intelligence.js` e `project-intelligence-core.js`. Não confundir esse resultado com teste visual no iPhone.


## Explorador e grafo — 13/12/2026
- A árvore hierárquica deve preservar diretórios recolhíveis, busca e seleção; a paginação limita a 250 arquivos por render e o botão de continuação não pode apagar o filtro atual.
- Filtros por tipo devem operar por extensão sem converter conteúdo nem alterar caminhos.
- O inventário de assets e o grafo são locais. Referências resolvidas são heurísticas estáticas, não garantem execução nem resolução de aliases/build.
- Eventos de arquivo ficam limitados aos 40 mais recentes no próprio metadado do projeto.

- GitHub Actions run 77 validou os módulos e aprovou 19 testes; inclui a paginação/filtros do explorador, ligações estáticas do grafo e integração de assets/atividade. Ainda exigir teste real do PWA no iPhone.


## Histórico local e exclusão — 13/12/2026
- Histórico manual é limitado a cinco versões por arquivo e 256 KB por versão; apenas arquivos UTF-8 editáveis são elegíveis. Não aumentar limites sem testes de quota/memória.
- Antes de restaurar, preservar automaticamente o conteúdo atual como ponto de retorno. Histórico usa chaves `v:<projectId>:<encodedPath>` no adaptador KV atual, sem mudar o schema do IndexedDB.
- O histórico não faz parte do backup ZIP atual; documentar isso claramente. Migração Blob/ArrayBuffer continua bloqueada até backup completo real exportado e validado.
- Exclusão permanente de projeto requer confirmação explícita e deve limpar chaves de histórico associadas; lixeira/restauração não deve apagar histórico.

- Cache do shell atual: `ioshtml-shell-v25`. O histórico manual de arquivos não integra o ZIP de backup; nunca afirmar o contrário.

## Importação e recuperação — regras adicionais
- Não confiar exclusivamente em `File.type`: Safari/iOS pode entregar MIME genérico. Validar extensão e conteúdo com fallback de leitura; limpar o input antes de qualquer `await` para permitir re-seleção do mesmo arquivo.
- Nunca descartar metadados ou histórico durante backup/restauração. Backup v2 preserva metadados e versões, mantendo leitura compatível com v1.
- Mudanças de caminho/exclusão precisam alertar sobre referências locais detectáveis; não prometer reescrita automática.
- Validar busca por conteúdo com linhas LF/CRLF e trechos normalizados; inventários grandes devem paginar sem truncamento silencioso.
- Executar testes Node e E2E Chromium/WebKit antes de publicar.

- Ao cancelar confirmação de exclusão de arquivo com referências, interromper a ação antes de limpar estado ou emitir mensagem de sucesso; cobrir por teste E2E.

- Módulos ESM não herdam variáveis locais do script inline; declarar helpers DOM (`$`, `el`) no próprio módulo e testar renderização de biblioteca/grafo.

## Colisões globais e módulos ESM
- Evitar nomes globais curtos em scripts clássicos que incorporam bibliotecas. Não reutilizar nomes internos de parsers/compactadores; usar nomes explícitos e testar o binding global real.
- Módulos ESM devem declarar seus próprios helpers DOM (`$`, `el`) e nunca depender de bindings locais do script inline.
- O E2E deve validar a seleção real, o evento `change`, a revisão e renderização das áreas Salvos/Ferramentas nos motores Chromium e WebKit.

- Garantir que o preflight `checkStorageSpace` seja usado por todos os fluxos: ZIP, HTML, pasta e URL. Não testar helper privado por `window`; provar o binding por teste de fonte e pelo fluxo real no navegador.

- Sempre incrementar a versão do cache do service worker quando `index.html` ou módulos pré-cacheados mudarem; o teste verifica a versão e a inclusão do leitor HTML.


## Evidência final da correção HTML — 2026-12-13
- O teste E2E passou em Chromium e WebKit para `.HTML` com MIME `application/octet-stream`, incluindo evento `change`, janela Revisar importação, aceitar, criação do projeto, conteúdo e ponto de entrada, rejeição de `.txt`, cancelamento e re-tentativa do mesmo arquivo.
- CI `49162098074`: sucesso; 4/4 testes E2E aprovados, 0 falhas. Deployment de produção READY no commit `3890d0c1b50b9715fc5ecaef36b1cd9914eb1f05`.
- Limitação explícita: ainda falta validar o seletor Arquivos e o PWA instalado em um iPhone físico.

- Ao cancelar confirmação de exclusão com dependências, limpar o estado de confirmação e rerenderizar; o botão deve voltar a dizer `Excluir arquivo` e o arquivo permanece intacto.
- Cada `data-action` declarado deve ter branch no listener delegado; ações avançadas e de inteligência devem ter handlers nos módulos próprios.

## Regra de validação final
- O helper de quota é `checkStorageSpace`; o identificador `qi` pertence ao parser Acorn e não deve ser reutilizado no IIFE.
- Cobertura final CI `49162744762`: 35 testes unitários + 4 E2E Chromium/WebKit; deployment de produção `dpl_J3yLSyiknHC8HXMCv49qUc4uoraw` READY no domínio oficial.
- Nunca declarar teste físico Safari iOS sem execução em iPhone real; WebKit Linux é apenas evidência complementar.


## Preview seguro de projetos importados
- Preservar o iframe sandbox sem `allow-same-origin`; nunca remover o isolamento para resolver imports.
- Resolver módulos ES locais dentro do contexto isolado, com import maps e dependências locais. Não afirmar suporte universal a Node/npm, build Vite/Next ou backend.
- Scripts, módulos e folhas de estilo externos exigem consentimento explícito por preview; a recusa deve cancelar a execução e explicar a dependência.
- Manter tratamento visível de falha de carregamento e timeout da tela de inicialização. Atualizar `sw.js` e os testes sempre que o módulo de preview mudar.

## Repositório remoto MCP
- Preserve bucket privado `ioshtml-projects`; `ioshtml-mcp` compartilha manifestos e objetos com a infraestrutura de nuvem existente.
- Nunca incluir service_role ou tokens privados no HTML, Git ou service worker.
- Tokens armazenados como SHA-256, escopos mínimos, revogação e auditoria; não persistir segredo no navegador.
- Upload integral usa staging e publica manifesto somente após validar objetos; preserve revisões anteriores.
- Validar traversal, caminhos e limites; não executar arquivos recebidos automaticamente.

## Supabase MCP function source
- The deployed source is versioned at `supabase/functions/ioshtml-mcp/index.ts`.
- `supabase/config.toml` sets `verify_jwt = false` only for this function because it validates its own 256-bit Bearer tokens; never disable token validation.
- Migration files must match the remote migration history names/versions. Do not merge or rename already-applied migrations.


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
