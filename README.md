# IosHtml — Developer Studio

Aplicativo web/PWA de edição e inspeção de projetos HTML, direcionado a dispositivos móveis.

## Execução
- Produção: https://edin-ioshtml.vercel.app
- Repositório: https://github.com/ediinst/IosHtml
- Entrada: `index.html`
- Manifesto: `manifest.webmanifest`
- Service worker: `sw.js`

## Recursos existentes
- Importação por URL (sujeita a CORS, limite de 5 MB e timeout de 12 s).
- Importação de arquivos HTML/HTM, ZIP via JSZip, pastas via `webkitdirectory` e código colado.
- Persistência em IndexedDB, com fallback em memória.
- Backup completo pela área Salvos → Backup → Exportar backup completo.

## Limites de importação
- Até 5.000 entradas.
- Até 200 MB no total.
- Até 50 MB por arquivo.
- Profundidade máxima de diretório: 25.

## PWA iOS
O cabeçalho visual é um elemento fixo opaco, filho direto de `body`, fora do contêiner de viewport `#app`. O conteúdo principal recebe espaçamento superior equivalente à altura do cabeçalho e à safe area. A metatag de status bar permanece em `default`; não a altere sem planejar o impacto em instalações existentes.

O service worker usa cache versionado e não intercepta as rotas `/pwa-diagnostic/`.

## Diagnóstico
As rotas `/pwa-diagnostic/default/`, `/pwa-diagnostic/no-meta/`, `/pwa-diagnostic/arrival/` e `/pwa-diagnostic/sticky/` são páginas independentes de teste. Elas não devem compartilhar cache com o shell principal.

## Dados locais
Não remova o PWA instalado nem limpe dados do Safari para solucionar problemas visuais sem antes exportar e validar um backup completo. IndexedDB pode conter projetos do usuário.
