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
