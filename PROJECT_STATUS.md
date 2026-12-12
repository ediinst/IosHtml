# Status do projeto

## Estado atual
- Aplicativo principal preservado em `index.html`.
- PWA em produção em https://edin-ioshtml.vercel.app.
- Manifesto de instalação mantido sem alteração.
- Service worker atualizado para cache `ioshtml-shell-v8`.
- Correção estrutural do topo publicada: cabeçalho fixo opaco movido para filho direto de `body`, fora de `#app`.
- Rotas de diagnóstico excluídas da interceptação/cache do service worker.
- As seis funcionalidades de importação e persistência permanecem no arquivo principal; esta alteração não modificou seus módulos.

## Validação concluída
- GitHub atualizado na branch `main`.
- Deployment Vercel de produção: `dpl_7vessiFtAbgMFJ66ZW8Rpqt6jXFy`, estado READY.
- Árvore do deployment conferida: 15/15 arquivos esperados.
- Alias de produção confirmado: https://edin-ioshtml.vercel.app.
- Arquivos de ícone, manifesto, páginas diagnósticas e shell principal mantidos no deployment.

## Validação pendente
- Confirmar no iPhone 16 com iOS 27.2.1 se a faixa de blur desapareceu.
- Confirmar safe area, cabeçalho, navegação inferior e preview fullscreen no PWA instalado.
- Confirmar atualização do service worker para v8 após abrir o app conectado à internet.

## Limitação conhecida
O blur é associado ao efeito de composição/scroll-edge do WebKit em PWAs instalados. Não existe API web oficial para desativar esse efeito. A publicação foi validada no Vercel, mas o resultado visual final depende de teste no dispositivo.
