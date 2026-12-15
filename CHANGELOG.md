# Changelog

## 2026-12-12
- Movido `header#top` para filho direto de `body`, mantendo-o fixo, full-width, opaco e sem backdrop-filter.
- Adicionado conteúdo estático inicial ao cabeçalho para evitar que a região superior dependa do primeiro render JavaScript.
- Ajustado o padding superior do conteúdo para considerar cabeçalho e safe area em todos os modos de exibição.
- Ocultado o cabeçalho durante o preview fullscreen.
- Atualizado o cache do service worker de v7 para v8.
- Isoladas as rotas `/pwa-diagnostic/` do service worker e corrigido o cache de navegação para não gravar páginas arbitrárias sob a chave do shell principal.
- Corrigido o caractere literal `\n` no fechamento da página diagnóstica DEFAULT.
- Preservados manifesto, ícones, identidade do PWA e funcionalidades principais.


## 2026-12-12 — Importação e análise estrutural
- Ampliada a classificação de arquivos-fonte para TypeScript/TSX, JSX, Vue, Svelte, Astro e linguagens/configurações comuns.
- Adicionada pré-validação de tamanho compactado, quantidade de entradas, tamanho individual e tamanho total declarado de ZIPs antes da extração dos conteúdos.
- Adicionada verificação estimada de quota do navegador antes de importações de ZIP, pasta e HTML, quando a API está disponível.
- Adicionada análise heurística de tecnologias, contagem de tipos de arquivo e leitura de scripts do package.json raiz após a importação.
- Reforçada validação de restauração de backup: formato, limites, IDs e caminhos do manifesto.
- Atualizado cache do service worker de v8 para v9; identidade, manifesto, ícones e esquema IndexedDB preservados.

- Importação por URL passou a consumir a resposta em blocos e cancelar ao ultrapassar 5 MB, em vez de carregar o texto completo antes de verificar o limite.
- Conversão de binários para Base64 passou a usar blocos.
- Cache do service worker atualizado para v10.

- Corrigida classificação de SCSS/SASS/LESS, MDX e arquivos de configuração comuns/dotfiles para leitura como texto, não Base64.
- Cache do service worker atualizado para v11.


## 2026-12-12 — Workspace avançado e GitHub
- zip.js, Dexie.js, CodeMirror 6 e Sandpack adicionados sob demanda, com fallback e preservação do preview.
- GitHub App OAuth server-side com sessão cifrada, state assinado e API de importação somente leitura.
- Service worker atualizado para v12 e exclui rotas API do cache.

- Sandpack atualizado com seleção de templates Vite/React/Vue/Angular, consentimento para envio ao CodeSandbox e exclusão de arquivos sensíveis.

- Logout agora renova um token expirado antes de tentar revogá-lo, reduzindo a chance de deixar autorização ativa no GitHub.


## 2026-12-12 — GitHub fora do fluxo principal
- Removidos o cartão, o botão SVG e os controles de conexão/importação GitHub da interface.
- Removidas as chamadas OAuth, status, repositórios, branches e importação GitHub do módulo cliente.
- Preservada a API `api/github/[action].js` isolada, sem dependência no funcionamento do aplicativo.
- Mantida uma região de status genérica para feedback das ferramentas avançadas.
- Atualizado o cache do service worker para v13 para propagar o novo shell ao PWA instalado.


## 2026-12-12 — Redesign visual mobile v14
- Consolidado o sistema visual com tokens grafite, azul e violeta para temas claro/escuro.
- Refinados cabeçalho, navegação inferior, cartões, botões, campos, listas, estados e foco.
- Corrigida a ausência do token --panel usado pelos gutters do CodeMirror.
- Alinhada a tipografia do CodeMirror para 15 px.
- Aplicado 100dvh no modo compatível, mantendo fallback e safe areas.
- Mantidos o cabeçalho opaco como filho direto de body, as cinco abas e o preview fullscreen sem novos controles.
- Incrementado o cache PWA para v14.
- Sem alterações em dados locais, IndexedDB, importadores, editor funcional, Sandpack, Dexie, zip.js ou API GitHub isolada.


## 2026-12-12 — Correção estrutural e home v15
- Substituída a sobreposição de CSS v14 por uma folha principal consolidada.
- Refeito o shell flexível para evitar altura explícita conflitante com os insets; compensação inferior condicionada a standalone/fullscreen.
- Reorganizada a home com Novo projeto em destaque, quatro ações em grade, ZIP avançado em slot próprio e URL/colagem recolhidas.
- Corrigido o handler ausente de data-action=paste.
- Atualizada a injeção de ZIP avançado no módulo workspace para usar [data-advanced-slot].
- Atualizado o cache PWA para v15.
- Preservados IndexedDB, importadores, arquivos de usuário, cinco abas, preview fullscreen e integração GitHub isolada.

## 2026-12-12 — Native Minimal v16
- Reformulado CSS para identidade nativa minimalista, com superfícies planas, divisórias finas e sem sombras/gradientes decorativos.
- Home convertida para lista vertical compacta de ações; disclosures URL/colagem e slot ZIP avançado preservados.
- Navegação inferior refinada com indicador ativo discreto e safe areas preservadas.
- Tema escuro mantido; editor, CodeMirror, Sandpack e Preview preservados.
- Cache do service worker atualizado para ioshtml-shell-v16.

## 2026-12-12 — Diagnóstico de viewport iOS/PWA v17
- Adicionado painel de diagnóstico copiável em Ferramentas para medir viewport, visualViewport, safe areas e limites dos elementos estruturais.
- Incrementado o cache PWA para ioshtml-shell-v17.
- Nenhuma alteração de geometria/layout ou persistência; correção do dock fica condicionada aos dados reais do iPhone.

## 2026-12-12 — Correção de localização do diagnóstico v18
- Movido painel de diagnóstico do template Arquivos para Ferramentas.
- Mantidos os handlers de atualização/cópia; cache PWA incrementado para v18.

## 2026-12-12 — Correção da safe area inferior v19
- Removida extensão de -safe-area-inset-bottom aplicada ao #app no PWA standalone/fullscreen.
- Mantido padding da safe area dentro da navegação inferior.
- Cache do Service Worker incrementado para ioshtml-shell-v19.

## 2026-12-12 — Experimento isolado viewport iOS/PWA
- Adicionada rota `/pwa-diagnostic/auto/` sem `viewport-fit=cover`, com manifesto independente e medição de viewport, safe areas, cabeçalho e dock.
- Mantida a rota `/pwa-diagnostic/default/` como controle com `viewport-fit=cover`.
- Publicado deployment Preview para validação no iPhone; produção permanece inalterada até obter evidência do aparelho.



## 2026-12-12 — Diagnóstico WebKit da faixa superior
- Instrumentado o hit-test superior central e a elegibilidade estimada de elementos fixed/sticky nas rotas de diagnóstico.
- Incluída atribuição/licença MIT do verificador adaptado de rexdotsh/ios-pwa-top-blur.
- Registrada evidência histórica de que o IosHtml já serviu `black-translucent` antes de mudar para `default`; a configuração capturada pelo ícone instalado não pode ser consultada pelo DOM.
- Nenhuma alteração no shell de produção, manifesto principal, service worker ou armazenamento local.


## 2026-12-12 — Correção da faixa superior PWA v20
- Removida a meta `apple-mobile-web-app-status-bar-style` do shell principal, seguindo o resultado comparativo no iPhone da variante sem meta.
- Atualizado o cache do service worker para `ioshtml-shell-v20`.
- Preservados viewport-fit, cabeçalho, safe areas, manifesto, IndexedDB e funcionalidades.
- Preview e validação física da instalação principal permanecem pendentes; nenhuma publicação em produção nesta etapa.

## 2026-12-12 — Shell flex de tela inteira v21
- Movido `header#top` para dentro de `#app`; cabeçalho agora participa do fluxo flex em vez de sobrepor `#view`.
- Ajustado `#view` para ocupar exclusivamente o espaço restante entre cabeçalho e navegação.
- Removido do padding principal o cálculo repetido da altura do cabeçalho e da safe area superior.
- Mantida a safe area inferior somente no padding interno de `#tabs`.
- Atualizado o cache PWA para `ioshtml-shell-v21`.
- Preservados manifesto, ícones, armazenamento local, projetos e funcionalidades.
- Pendente validação física no iPhone com teclado, rolagem e orientação.


## 2026-12-12 — Validação física do shell flex v21
- Confirmado no PWA instalado em iPhone: viewport útil 430 × 873 px; cabeçalho 44 px, conteúdo 734 px e dock 95 px.
- `#app` e `#tabs` terminam em 873 px; `innerMinusTabsBottom = 0`.
- Safe area inferior de 34 px contida no dock, sem extensão negativa nem compensação manual.
- O shell v21 já está publicado no domínio oficial `https://edin-ioshtml.vercel.app`; nenhuma alteração de código ou novo deployment foi necessário para esta validação.
- Permanecem como regressões pendentes: teclado, landscape, rolagem longa, preview fullscreen e fluxos de edição/importação/backup.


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

## 2026-12-12 — Importação e limpeza

- Corrigida a ordem dos dispatches de importação para impedir renderização intermediária com seleção anterior.
- Unificados HTML individual e pasta no fluxo de revisão e criação do projeto.
- ZIP comum reutiliza o leitor ZIP avançado; backup próprio permanece compatível com o leitor legado.
- Adicionada normalização segura de arquivos de pasta, preservando hierarquia e rejeitando colisões/traversal.
- Ampliada a análise de referências para `srcset`, imports CSS e imports laterais/dinâmicos de JavaScript.
- Adicionados progresso e cancelamento ao ZIP avançado.
- Ampliado o preview local para recursos de mídia e CSS importado.
- Removidos o diagnóstico de viewport e os arquivos experimentais de PWA; service worker atualizado para v23.
- Adicionados testes de regressão do fluxo, scanner, pasta e remoção do diagnóstico.

- Adicionada busca incremental por nome/caminho no explorador de arquivos.

- Validação automatizada: 15 testes aprovados; publicação de produção concluída em `edin-ioshtml.vercel.app`.


## 2026-12-13 — Biblioteca e inteligência de projetos
- Adicionada biblioteca de projetos em Salvos com categorias, tags, descrição, filtros e ordenação.
- Adicionada busca local no conteúdo textual com arquivo, linha e trecho de contexto.
- Adicionada análise estrutural sob demanda com resumo de saúde, frameworks, referências ausentes, problemas e assets.
- Metadados e atividade são persistidos no registro existente do projeto; compatibilidade com projetos antigos sem metadados preservada.
- Adicionados módulos puros de inteligência e testes de inventário, busca e imutabilidade; service worker atualizado para v24.
- Nenhuma migração de armazenamento, exclusão de projetos ou alteração dos limites de importação foi realizada.

- Otimizada a biblioteca para pré-calcular inventários por renderização e pesquisar conteúdo em lotes assíncronos canceláveis, com limite de resultados.


### Validação — 2026-12-13
- GitHub Actions run 44: 17 testes aprovados, 0 falhas; verificação de sintaxe dos módulos de inteligência adicionada ao workflow.


### Publicação — 2026-12-13
- Publicada a biblioteca de projetos na implantação de produção `dpl_B7cxgqkfdu9Q1iBVQPE8agMqMoeQ` (READY), com o domínio oficial `edin-ioshtml.vercel.app` apontando para a versão publicada.


## 2026-12-13 — Explorador e inteligência ampliada
- Adicionada paginação de 250 arquivos por página e filtros por tipo ao explorador hierárquico.
- Adicionada biblioteca local de assets e atividade recente na área Salvos.
- Ampliado o analisador para expor referências locais resolvidas; Ferramentas exibe o grafo estático e referências ausentes.
- Eventos de salvamento são registrados com limite de 40 por projeto.

### Testes de integração — 2026-12-13
- GitHub Actions run 77: 19 testes aprovados, 0 falhas, com verificações de sintaxe dos módulos e testes de catálogo, busca, árvore e grafo.

### Produção — 2026-12-13
- Deployment ativo atualizado para `dpl_CRQpKqvA9b3WPdCeQAgWA14QJjmc` (READY), com alias oficial `edin-ioshtml.vercel.app`.


## 2026-12-13 — Histórico e proteção de dados
- Adicionados pontos de restauração manuais para arquivos de texto (até cinco versões de 256 KB por arquivo), com snapshot automático antes da restauração.
- A exclusão permanente de projetos agora exige confirmação e remove o histórico associado; enviar para a Lixeira mantém o histórico.
- Service worker atualizado para cache v25. Nenhuma migração ou limpeza do IndexedDB foi executada.

- Service worker atualizado para `ioshtml-shell-v25`; CI run 91 aprovou 20 testes, 0 falhas.

- Implantação de produção final após o cache v25 e histórico local: `dpl_CRQpKqvA9b3WPdCeQAgWA14QJjmc` READY; alias oficial confirmado.

## 2026-12-13 — confiabilidade dos fluxos
- Corrigida leitura/identificação de arquivos HTML com MIME genérico, detecção de conteúdo e limpeza antecipada do input para nova tentativa.
- Corrigida linha e normalização de trechos na busca textual assíncrona.
- Removido truncamento silencioso do inventário de assets; paginação incremental.
- Backup v2 preserva metadados, atividade, análise e histórico local; compatibilidade de leitura v1 mantida.
- Renomeio/exclusão alerta sobre referências locais estáticas; eventos de arquivo e organização registrados na atividade.
- CI passa a executar fluxos E2E em Chromium e WebKit.

- Corrigida a confirmação de exclusão de arquivo referenciado: cancelar preserva arquivo e contexto do editor.

- Corrigido escopo dos helpers DOM no módulo de inteligência; adicionada identificação por etapa e stack no fluxo de importação HTML.

## 2026-12-13 — correção final da colisão `qi`
- Renomeado o preflight de armazenamento para `checkStorageSpace` nos fluxos HTML, pasta e ZIP, eliminando colisão com o helper global `qi` do Acorn.
- Testes estáticos verificam o helper privado; E2E confirma evento `change`, importação HTML com MIME genérico, revisão, gravação, rejeição, cancelamento e re-tentativa em Chromium/WebKit. CI final: 4 E2E aprovados, 0 falhas.

- Corrigida a chamada residual do preflight na importação por URL; os quatro fluxos usam o helper com nome exclusivo.

- Incrementado cache PWA para `ioshtml-shell-v28`; testes de navegador cobrem renderização da biblioteca e do grafo após importação.


## Evidência final da correção HTML — 2026-12-13
- O teste E2E passou em Chromium e WebKit para `.HTML` com MIME `application/octet-stream`, incluindo evento `change`, janela Revisar importação, aceitar, criação do projeto, conteúdo e ponto de entrada, rejeição de `.txt`, cancelamento e re-tentativa do mesmo arquivo.
- CI `49162098074`: sucesso; 4/4 testes E2E aprovados, 0 falhas. Deployment de produção READY no commit `3890d0c1b50b9715fc5ecaef36b1cd9914eb1f05`.
- Limitação explícita: ainda falta validar o seletor Arquivos e o PWA instalado em um iPhone físico.

- Corrigido o estado visual após cancelar exclusão referenciada; substituição em lote agora informa que o salvamento automático será executado. Cache PWA v29.

## 2026-12-13 — release v29 e auditoria de ações
- Cache PWA incrementado para `ioshtml-shell-v29`.
- Corrigida a colisão `qi`/Acorn que impedia a verificação de armazenamento e bloqueava importações; os quatro fluxos usam `checkStorageSpace`.
- Cobertura estática adicionada para as 28 ações primárias, handlers avançados e handlers de inteligência.
- Cancelar exclusão com referência não remove o arquivo nem mostra sucesso; o estado de confirmação é limpo. Mensagem de substituição em lote alinhada ao autosave.
- CI `49162744762`: 35 testes unitários e 4 E2E Chromium/WebKit aprovados. Produção READY em `dpl_J3yLSyiknHC8HXMCv49qUc4uoraw`.


## 2026-12-14 — preview seguro de módulos ES (v30)
- Corrigida a conversão incorreta de scripts `type=module` em scripts inline sem resolução dos imports locais.
- Adicionado grafo de módulos locais com import maps, imports relativos, reexports, imports dinâmicos literais e CSS importado.
- Scripts/estilos/imports remotos agora exigem consentimento explícito. O iframe permanece isolado e sem `allow-same-origin`.
- Adicionados relatórios de erro de carregamento e watchdog de 60 segundos para telas de inicialização persistentes.
- Service worker atualizado para `ioshtml-shell-v30` e pré-carrega `modules/preview-runtime.js`.

## 2026-12-14 — Repositório MCP
- Painel de nuvem/MCP na aba Ferramentas.
- Cliente para listar, enviar e importar projetos e gerenciar tokens.
- Servidor MCP Streamable HTTP no Supabase para projetos, arquivos, assets, histórico e upload transacional.
- Tabelas privadas de tokens hash, sessões de upload e auditoria com RLS.
- Upload staging e manifesto publicado somente após verificação; snapshots de revisão para rollback.
- Service worker atualizado para `ioshtml-shell-v32`.

- Versão 7 do MCP: listagem de revisões e confirmação antes de substituir um projeto remoto.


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
