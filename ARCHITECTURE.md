# Arquitetura

## Shell
- `index.html`: aplicação principal, CSS e módulos JavaScript embutidos.
- `manifest.webmanifest`: identidade, escopo, modo standalone e ícones do PWA.
- `sw.js`: cache do shell e estratégia de navegação network-first.
- `icons/`: ícones 192, 512 e Apple Touch.

## Camadas de layout
- `body`: raiz do documento.
- `header#top`: cabeçalho fixo opaco, full-width, diretamente sob `body`; sua posição facilita o reconhecimento do elemento superior pela composição do WebKit.
- `#app`: contêiner fixo de viewport com a área de conteúdo e navegação.
- `main#view`: conteúdo rolável; possui padding superior para não ficar sob o cabeçalho.
- `nav#tabs`: navegação inferior.
- `#fs`: camada de preview fullscreen; quando ativa, oculta `#app` e `header#top`.

## Persistência e importação
A aplicação mantém armazenamento em IndexedDB, com fallback em memória. Importadores suportam URL (CORS dependente), HTML/HTM, ZIP, pasta e código colado. Os limites operacionais estão documentados em README.md.

## Service worker
- Cache versionado: `ioshtml-shell-v8`.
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
