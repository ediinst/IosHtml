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
