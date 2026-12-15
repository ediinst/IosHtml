# Próximas etapas

## Validação imediata no iPhone
1. Abrir o PWA instalado com internet e aguardar atualização; fechar e reabrir normalmente. Não desinstalar nem limpar dados.
2. Confirmar que a versão atual do shell é v14 por meio do comportamento/diagnóstico disponível.
3. Importar um projeto de teste contendo HTML, CSS, JS, TSX, JSX, SVG, imagens e fontes; verificar se arquivos de código aparecem como texto.
4. Importar um ZIP de teste e uma pasta equivalente; conferir caminhos, contagem e ponto de entrada.
5. Criar um projeto de teste, exportar backup completo, importar em uma instalação/sessão de teste e comparar nomes, caminhos, conteúdo e quantidade. Não usar dados de produção como cobaia.
6. Testar URL com HTML pequeno, CORS negado, Content-Length acima de 5 MB e corpo sem Content-Length que ultrapasse o limite.
7. Verificar persistência após fechar/reabrir o PWA e funcionamento do backup. Não limpar IndexedDB.

## Testes de segurança e capacidade
- ZIP com caminho ../, nomes duplicados, mais de 5.000 entradas, arquivo acima de 50 MB e expansão total acima de 200 MB.
- Pasta com profundidade acima de 25 e arquivos binários grandes.
- Quota insuficiente/indisponível; a importação deve bloquear apenas quando a API informa espaço insuficiente com dados utilizáveis.
- Backup com manifesto inválido, IDs inválidos, caminhos adulterados e limites excedidos.

## Próximas etapas de arquitetura ainda não implementadas
1. Migrar IndexedDB para metadados por projeto e registros de arquivo/Blob, com migração transacional, backup e rollback.
2. Implementar extração/processamento em lotes com progresso, cancelamento e liberação de buffers.
3. Resolver CSS @import, srcset, fontes, mídia, imports JS relativos e dependências locais no preview.
4. Criar adaptadores separados para preview estático, módulos, build e backends; não prometer build universal no iOS WebKit.
6. Criar busca por arquivo/conteúdo, indexação, dependências e referências.
7. Adicionar versões/histórico e recuperação granular.
8. Executar testes de estresse e regressão no iPhone real.

## Proteção de dados
- Não desinstalar o PWA nem limpar dados para validar.
- Antes de qualquer migração de armazenamento, exportar e validar backup completo.
- Qualquer mudança de esquema deve preservar leitura do formato antigo e permitir rollback.

- Incluir SCSS, SASS, LESS, MDX, .env, .gitignore, Dockerfile e Makefile no teste de classificação textual.


## Integração GitHub (adiada)
A conexão GitHub está fora do fluxo ativo. A API serverless permanece isolada, sem configuração obrigatória. Não criar GitHub App nem cadastrar secrets enquanto a integração não for retomada.

## Próximas validações das ferramentas avançadas
1. Exportar e validar backup antes de testar Dexie; verificar migração e rollback no iPhone.
2. Testar CodeMirror com teclado iOS/IME, seleção, autocorreção, rolagem e autosave.
3. Testar Sandpack com projetos React/Vue/Angular e documentar incompatibilidades.
4. Avaliar empacotamento local de dependências para operação avançada offline.
5. Testar filtros de segredos e consentimento Sandpack; avaliar Safari iOS/Nodebox beta sem comprometer Preview HTML.


## Validação visual v14 no iPhone
1. Abrir o PWA instalado com internet, aguardar a atualização do shell v14, fechar e reabrir normalmente. Não desinstalar nem limpar dados.
2. Conferir a faixa superior e a área da Dynamic Island em tema claro e escuro; confirmar cabeçalho opaco, sem névoa/blur ou conteúdo encoberto.
3. Conferir o dock inferior, safe area inferior, cinco abas, indicador ativo e toque em cada área.
4. Abrir teclado nos campos e no editor; verificar se conteúdo, cabeçalho e dock não se sobrepõem nem ficam inacessíveis.
5. Testar CodeMirror e fallback: escala tipográfica, gutter, seleção, cursor, rolagem e autosave.
6. Abrir Preview e confirmar tela cheia, sem cabeçalho/abas, com apenas o botão de retorno discreto e funcional.
7. Regressão funcional: novo projeto, abrir arquivos, importar HTML/ZIP/pasta, exportar backup e restaurar em ambiente de teste.
8. Registrar separadamente resultado de inspeção estática, publicação Vercel e teste visual no iPhone. Não declarar o último concluído sem evidência no dispositivo.


## Validação v15 no iPhone
1. Abrir o PWA com internet, aguardar atualização v15, fechar completamente e reabrir; não desinstalar nem limpar dados.
2. Conferir se o dock chega ao fim físico da tela e se não existe faixa vazia abaixo dele.
3. Conferir se os ícones e rótulos das cinco abas ficam acima do indicador de início e se a área segura inferior continua limpa.
4. Testar orientação vertical, rolagem longa e teclado aberto em URL e editor; confirmar que o shell não cobre o conteúdo.
5. Na home, testar Novo projeto, ZIP comum, HTML, pasta e ZIP avançado. Confirmar que o ZIP avançado aparece fora da grade principal.
6. Tocar em Colar código: o disclosure deve abrir e o cursor deve ir para #pasteArea; criar um projeto de teste e verificar o conteúdo.
7. Abrir Importar de URL, validar o campo e testar URL com CORS permitido/negado.
8. Verificar pesquisa, favoritos, projetos recentes e Preview fullscreen com o botão de retorno.
9. Confirmar dados e backups existentes sem migração, exclusão ou limpeza.
10. Enviar captura de tela após a atualização para validar o posicionamento real; a análise estática não substitui o teste no dispositivo.

## Validação visual Native Minimal v16
1. Atualizar o PWA com internet, fechar completamente e reabrir; não desinstalar nem limpar dados.
2. Conferir a hierarquia do cabeçalho, fundo, lista de ações e ausência de cartões/sombras excessivos.
3. Conferir seleção das cinco abas, ícones, rótulos e safe-area inferior.
4. Testar rolagem longa, teclado aberto e orientação no Safari/PWA.
5. Testar Novo projeto, ZIP comum/avançado, HTML, pasta, URL e colagem.
6. Testar pesquisa, favoritos, projetos recentes, editor, CodeMirror, backup e Preview fullscreen.
7. Validar tema claro e escuro e estados de foco/erro/desabilitado.
8. Solicitar captura do PWA instalado para validação visual no iPhone; HTTP 200 e validação estática não comprovam o layout físico.

## Diagnóstico de viewport iOS/PWA v17
1. Atualizar o PWA instalado com internet, fechar e reabrir normalmente; não desinstalar nem limpar dados.
2. Abrir Ferramentas > Diagnóstico da tela (iPhone/PWA) > Atualizar medições > Copiar diagnóstico.
3. Colar o JSON completo na conversa.
4. Se possível, abrir o mesmo site no Safari e coletar o relatório novamente para comparar os dois contextos.
5. Só então definir se a correção será no viewport, safe area ou contêiner CSS; não aplicar deslocamento fixo especulativo.

## Verificação da localização do diagnóstico v18
1. Atualizar e reabrir o PWA com internet, sem desinstalar ou limpar dados.
2. Abrir a aba Ferramentas; o cartão Diagnóstico da tela (iPhone/PWA) deve aparecer nessa tela.
3. Atualizar medições e copiar o JSON para continuar o diagnóstico da faixa inferior.

## Validação da correção do dock iOS/PWA v19
1. Atualizar o PWA com internet e reabrir; não desinstalar nem limpar dados.
2. Executar novamente Diagnóstico da tela (iPhone/PWA).
3. Confirmar #app.bottom = innerHeight e #tabs.bottom = innerHeight (873 px no relatório anterior).
4. Confirmar #tabs permanece com safe area inferior interna de 34 px e que os cinco botões estão visíveis e funcionais.
5. Enviar novo relatório e uma captura da parte inferior do PWA para validação visual final.

## Experimento iOS PWA — viewport-fit cover × padrão
1. Abrir no iPhone o teste `https://edin-ioshtml-7mjbc1krk-py4c24fgpg-8471.vercel.app/pwa-diagnostic/auto/` no Safari e adicionar à Tela de Início como app de teste separado.
2. Abrir o app instalado e registrar a aparência da faixa superior e do dock inferior, além do relatório exibido na página.
3. Para o controle, adicionar também `https://edin-ioshtml-7mjbc1krk-py4c24fgpg-8471.vercel.app/pwa-diagnostic/default/` à Tela de Início e coletar as mesmas medições. Essa variante usa `viewport-fit=cover`.
4. Comparar `screen.height`, `innerHeight`, `visualViewport.height`, `env(safe-area-inset-top/bottom)`, header e dock. Enviar ambos os relatórios e capturas de tela.
5. Se `auto` resolver a faixa, adaptar o shell principal para a geometria observada e validar teclado, rotação, preview fullscreen e safe areas antes de publicar produção. Se não resolver, inspecionar a pintura nativa/status bar e o hit-test do topo sem alterar o shell por tentativa.
6. Não desinstalar o IosHtml principal, não limpar dados e não apagar IndexedDB. Os apps de diagnóstico são isolados e não contêm projetos do usuário.



## Diagnóstico final do topo iOS
1. Abrir `/pwa-diagnostic/no-meta/` no Safari do mesmo iPhone e conferir o relatório de candidato/hit-test.
2. Adicionar essa rota como um PWA de teste separado (Open as Web App); não remover o IosHtml principal.
3. Comparar a faixa superior do PWA principal e do PWA sem meta de status bar, no mesmo aparelho, sem alterar acessibilidade entre os testes.
4. Se o teste sem meta ficar nítido e o principal continuar desfocado, a hipótese de metadado antigo capturado na instalação ganha forte suporte; só então planejar migração segura, preservando/exportando os projetos antes de qualquer ação de reinstalação.
5. Se ambos desfocarem, coletar o relatório completo e screenshot; avançar para Web Inspector/render tree e inspeção do estado standalone do iOS. Não alterar CSS de produção sem essa evidência.


## Migração segura da faixa superior PWA — v20
1. Validar o Preview em Safari e como PWA de teste no iPhone; confirmar faixa superior sem névoa, HTML servido sem `apple-mobile-web-app-status-bar-style` e cache v20.
2. No IosHtml principal, antes de remover o ícone, abrir a área de backup e exportar o ZIP completo de todos os projetos.
3. Validar o ZIP em ambiente separado: abrir o arquivo, conferir manifesto, quantidade de projetos/arquivos, nomes, caminhos e conteúdo de arquivos representativos; não sobrescrever nem apagar os dados originais.
4. Só depois do backup validado, planejar a remoção e reinstalação do ícone principal como etapa separada, com confirmação explícita do usuário. Não limpar dados do Safari nem IndexedDB.
5. Reabrir a nova instalação e testar faixa superior, dock/safe areas, cinco abas, editor, importação HTML/ZIP/pasta, exportação/importação de backup e Preview fullscreen.
6. Confirmar que os projetos existentes continuam presentes. Se não estiverem, restaurar a partir do backup validado sem apagar a origem até concluir a comparação.
7. Produção só poderá ser atualizada após aprovação específica; o Preview não altera o domínio principal.

## Validação do shell flex v21 no iPhone
1. Abrir o PWA principal com internet, aguardar a atualização e fechar/reabrir normalmente; não desinstalar nem limpar dados.
2. Na aba Ferramentas, executar Diagnóstico da tela e conferir `#top`, `#app`, `#view` e `#tabs`.
3. Confirmar que `#top.top` está dentro de `#app`, que o topo de `#view` coincide com o fim do cabeçalho e que o fim de `#view` coincide com o início de `#tabs`.
4. Confirmar que o fim de `#tabs` coincide com o fim do viewport e que os cinco botões ficam acima do indicador de início, com a safe area inferior dentro do dock.
5. Testar rolagem longa em todas as abas e teclado aberto nos campos e no editor; confirmar que o dock não cobre o conteúdo e que o conteúdo não fica preso sob o cabeçalho.
6. Testar Preview fullscreen, retorno, orientação vertical/horizontal e tema claro/escuro.
7. Regressão: abrir projetos existentes, editar/salvar arquivo, importar HTML/ZIP/pasta e exportar backup. Não usar limpeza de dados ou reinstalação como teste.
8. Enviar o JSON do diagnóstico e uma captura completa da tela para validar o posicionamento físico. HTTP 200 e inspeção de código não comprovam o resultado visual no aparelho.


## Resultado da validação do shell v21 — 2026-12-12
- [x] PWA standalone no iPhone: viewport 430 × 873 px.
- [x] Cabeçalho 44 px, conteúdo 734 px, dock 95 px.
- [x] `#app.bottom = #tabs.bottom = innerHeight = 873 px`; sem espaço residual abaixo do dock.
- [x] Safe area inferior de 34 px está dentro do dock; não compensar os 59 px de diferença entre screen e viewport.
- [x] Deployment de produção READY no commit `423fccd59d74d28c283f88dd42524b70bd6e81b2`, alias oficial `https://edin-ioshtml.vercel.app`.

### Regressões ainda necessárias (não bloqueiam a confirmação da geometria portrait)
1. Testar rolagem longa nas cinco abas e em telas internas extensas.
2. Abrir teclado em campos, importação e editor; verificar viewport, foco e dock.
3. Testar orientação landscape e retorno a portrait.
4. Abrir Preview fullscreen e testar retorno.
5. Regressão funcional com projeto de teste: criar, editar/salvar, importar HTML/ZIP/pasta e exportar backup. Não usar projetos pessoais como cobaia e não limpar IndexedDB.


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

## Próximas etapas após o hardening de importação (12/12/2026)

1. Validar no iPhone/PWA os fluxos HTML individual, pasta com subpastas/ativos binários e ZIP comum; confirmar também ZIP avançado e backup completo.
2. Concluir armazenamento Blob/ArrayBuffer sem converter todo o projeto para Base64 no estado em memória; exige desenho de migração por arquivo, backup verificado, rollback e compatibilidade com projetos existentes.
3. Implementar indexação incremental do conteúdo textual dos arquivos; a busca por nome/caminho já está disponível no explorador.
4. Evoluir o preview para grafo de recursos completo, incluindo módulos ES, CSS encadeado, `srcset`, fontes e recursos de mídia; diferenciar claramente preview estático de runtime/build.
5. Expandir runtimes por compatibilidade real, sem prometer execução de backend ou frameworks não suportados.
6. Adicionar histórico de versões por arquivo/projeto com restauração seletiva, sem alterar o comportamento atual de salvamento.
7. Fazer testes de estresse em iOS/WebKit para limite de memória, ZIP grande, cancelamento, falta de quota, retomada e preservação do IndexedDB.

Não aumentar limites de tamanho antes de concluir o armazenamento por arquivo e os testes de pressão de memória.

- A busca por caminho/nome já foi adicionada; ainda falta indexação incremental do conteúdo textual dos arquivos e testes de desempenho em projetos grandes.


## Biblioteca e inteligência — próximos incrementos (13/12/2026)
1. Validar no iPhone/PWA categorias, tags, descrição, filtros, ordenação e persistência após fechar/reabrir, sem limpar IndexedDB.
2. Testar busca textual em projetos pequenos e próximos de 5.000 arquivos; medir latência, consumo de memória e comportamento ao cancelar/trocar rapidamente a consulta.
3. Evoluir a busca para índice incremental persistente somente após definir invalidação por arquivo e limites de armazenamento.
4. Implementar paginação/virtualização real da árvore hierárquica sem quebrar diretórios recolhíveis, seleção e busca existente.
5. Implementar histórico por arquivo e restauração seletiva em armazenamento isolado, com limites de quota e testes de rollback.
6. Planejar migração Blob/ArrayBuffer apenas após backup exportado e validado; manter leitura do formato legado e rollback transacional.
7. Completar grafo de dependências com resolução de módulos/aliases e distinguir referências heurísticas de dependências confirmadas.
8. Executar teste físico no iPhone: teclado, rolagem, troca de abas, projetos grandes, modo offline e atualização do shell v24.

9. Medir no iPhone a responsividade da busca assíncrona em bibliotecas com múltiplos projetos grandes e ajustar o tamanho do lote com evidência.


## Evidência de CI — 2026-12-13
- [x] Run 44: 17 testes aprovados, 0 falhas; sintaxe dos módulos de inteligência validada.
- [ ] Validar a biblioteca, busca, análise e persistência no PWA instalado no iPhone; o CI não substitui essa etapa.


## Pós-publicação — 2026-12-13
1. Abrir somente `https://edin-ioshtml.vercel.app` no PWA instalado; aguardar o shell v24 atualizar e fechar/reabrir normalmente, sem desinstalar nem limpar dados.
2. Em Salvos, criar metadados de um projeto de teste (categoria, tags e descrição), navegar para outra aba e voltar; confirmar persistência.
3. Testar filtros, ordenação e busca por texto em arquivos; tocar num resultado e confirmar abertura do arquivo/linha.
4. Executar Analisar em um projeto de teste e confirmar que o resumo permanece após fechar/reabrir o PWA.
5. Enviar uma captura da área Salvos e o resultado dos fluxos para validar a camada visual real no iPhone.


## Validação do explorador e grafo — 2026-12-13
1. Testar projeto com mais de 250 arquivos: filtros, busca, carregar mais, recolher diretórios e abrir arquivo sem perda de seleção.
2. Conferir classificação de assets por extensão e navegação para arquivos binários/textuais.
3. Comparar o grafo com projetos contendo imports relativos, CSS encadeado, aliases, imports dinâmicos e caminhos com maiúsculas/minúsculas; registrar falsos positivos/negativos.
4. Avaliar virtualização por viewport somente se a paginação ainda causar pressão de memória em projetos grandes.

## CI atualizado — 2026-12-13
- [x] Run 77: 19 testes aprovados, 0 falhas; sintaxe dos módulos e integração de árvore, assets e grafo validadas.
- [ ] Validar os fluxos completos e a apresentação visual no PWA instalado no iPhone.

## Implantação de produção atual
- Deployment `dpl_CRQpKqvA9b3WPdCeQAgWA14QJjmc` READY; alias oficial `https://edin-ioshtml.vercel.app` apontando para a versão publicada.


## Validação de histórico e recuperação — 2026-12-13
1. Criar três versões de um arquivo de teste, alterar o conteúdo e restaurar cada versão; confirmar que o conteúdo atual também ficou disponível como ponto de retorno.
2. Confirmar bloqueio de arquivos binários e de texto acima de 256 KB; verificar limite de cinco versões por arquivo.
3. Enviar um projeto à Lixeira e restaurá-lo; confirmar que os pontos de restauração continuam disponíveis.
4. Em um projeto de teste descartável, confirmar que a exclusão permanente exige confirmação e remove as chaves de histórico associadas.
5. Exportar backup e confirmar/documentar que o histórico não está incluído no ZIP atual.
6. Só planejar migração Blob/ArrayBuffer depois de backup real exportado e validado no PWA do usuário, com rollback testado.

- [x] CI run 91: 20 testes aprovados, 0 falhas; cache do shell atualizado para v25.

## Validação pendente após correções funcionais (2026-12-13)
1. Confirmar GitHub Actions com testes unitários e E2E Chromium/WebKit aprovados.
2. Confirmar implantação READY no projeto existente e verificar apenas https://edin-ioshtml.vercel.app.
3. No iPhone, testar seleção de `.html` no app Arquivos, MIME genérico, cancelamento, erro e nova seleção do mesmo arquivo.
4. Testar backup/restauração de projeto com categoria, tags, descrição, análise e versões anteriores; conferir contagem e conteúdo.
5. Testar busca em arquivos LF/CRLF, inventário acima de 500 assets e avisos ao renomear/excluir dependências.
6. Não limpar cache/dados nem executar migração de armazenamento nesses testes.

- [x] Confirmado no CI E2E: cancelar exclusão de arquivo referenciado mantém arquivo e estado do editor.

- [x] Validada a renderização de Salvos/Ferramentas; causa raiz do leitor confirmada pelo stack `this.options.locations` no preflight.

## Validação após correção da colisão global
1. [x] CI 49162098074: verificações de sintaxe, testes de engine e 4 E2E aprovados em Chromium/WebKit.
2. [x] Biblioteca/Salvos e Grafo/Ferramentas renderizados no E2E.
3. [x] Deployment `dpl_BnWF38JVmN14MoGjPexMgScxBNi3` READY e alias oficial `https://edin-ioshtml.vercel.app` atribuído.
4. [ ] Testar no iPhone/PWA a seleção pelo app Arquivos, importação, edição e Preview; WebKit Linux não substitui Safari iOS.

- [x] Removida a asserção incorreta sobre expor o helper privado em `window`; os testes verificam fonte e comportamento real.

- [x] CI Chromium/WebKit aprovado; produção publicada com `ioshtml-shell-v28`.
- [ ] Confirmar a atualização do service worker no PWA instalado após reabrir o app.


## Evidência final da correção HTML — 2026-12-13
- O teste E2E passou em Chromium e WebKit para `.HTML` com MIME `application/octet-stream`, incluindo evento `change`, janela Revisar importação, aceitar, criação do projeto, conteúdo e ponto de entrada, rejeição de `.txt`, cancelamento e re-tentativa do mesmo arquivo.
- CI `49162098074`: sucesso; 4/4 testes E2E aprovados, 0 falhas. Deployment de produção READY no commit `3890d0c1b50b9715fc5ecaef36b1cd9914eb1f05`.
- Limitação explícita: ainda falta validar o seletor Arquivos e o PWA instalado em um iPhone físico.

- [ ] Confirmar CI com cobertura estática de todos os botões e E2E do cancelamento que verifica desarme do botão, além de verificar produção com cache v29.

## Validação concluída — 2026-12-13
- [x] CI `49162744762`: 35 testes unitários aprovados.
- [x] E2E Chromium e WebKit: 4/4 aprovados (importação HTML com MIME genérico, revisão/aceitação, rejeição `.txt`, cancelamento/re-tentativa, backup/histórico e cancelamento de exclusão).
- [x] Cobertura estática confirma branch para as 28 ações primárias e handlers para ações avançadas/inteligência.
- [x] Produção `dpl_J3yLSyiknHC8HXMCv49qUc4uoraw` READY; alias oficial `https://edin-ioshtml.vercel.app`; cache `ioshtml-shell-v29`.
- [ ] Testar no iPhone físico: Arquivos → importar `.html` → aceitar revisão → abrir/editar → Preview; WebKit Linux não substitui Safari iOS.


## Validação do preview de módulos (v30)
1. Confirmar no iPhone físico que o preview do Rancho 3D resolve `three` e `three/addons/` a partir de `vendor/three/`, sem CDN.
2. Testar scripts CDN antigos com consentimento explícito e verificar o comportamento quando a rede/CDN falhar.
3. Validar assets GLB/glTF referenciados por módulos, imports CSS complexos e ciclos de módulos; esses casos ainda não devem ser considerados cobertos sem teste próprio.
4. Manter testes WebKit/Chromium e diferenciar essa evidência de execução no Safari iOS instalado.

## Repositório MCP — validação
1. Conectar painel com token proprietário e conferir projetos/tokens.
2. Enviar projeto com HTML/CSS/JS/PNG/GLB; validar paths e tamanhos.
3. Importar remoto em Arquivos e executar Preview.
4. Testar cliente MCP com Bearer token, initialize, tools/list, read_file e write_file.
5. Interromper upload e confirmar manifesto anterior; completar e confirmar revisão.
6. Revogar token e testar bloqueio; testar rollback, Safari/PWA e WebKit.
7. Painel usa URLs assinadas para importar assets grandes; validar quota IndexedDB e memória no iPhone.

- [ ] Validar que a confirmação impede substituição acidental e que `list_project_revisions` enumera snapshots.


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
