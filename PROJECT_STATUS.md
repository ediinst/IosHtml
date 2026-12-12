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


## Importação — implementação no código-fonte
- index.html atualizado na branch main com classificação de arquivos-fonte modernos, análise heurística de tecnologias e scripts, pré-validação de ZIP/pasta/HTML e verificação estimada de quota antes da leitura ou extração de conteúdo.
- Restauração de backup passou a validar limite de arquivos, tamanho por arquivo, tamanho total, ID do projeto e caminhos declarados no manifesto.
- Cache do service worker atualizado para ioshtml-shell-v9 para invalidar o shell anterior.
- O esquema do IndexedDB não foi alterado; projetos existentes não foram migrados, apagados ou regravados em lote.

## Validação pendente desta alteração
- Confirmar sintaxe JavaScript estática após o commit.
- Executar testes funcionais de ZIP, pasta, HTML, backup e análise de tecnologia.
- Publicar todos os arquivos atuais no Vercel e verificar estado READY e árvore do deployment.
- Validar importação e persistência no PWA instalado em iPhone; não há confirmação de dispositivo nesta etapa.
- Limitações preservadas: importação por URL continua limitada a HTML e CORS; armazenamento por arquivo/Blob, runtime de módulos e build de frameworks não fazem parte desta alteração.

- Importação por URL também passou a consumir o corpo progressivamente com limite rígido de 5 MB e consulta de quota antes de criar o projeto; continua limitada a HTML, CORS e timeout.
- Conversão de arquivos binários para Base64 passou a construir a string em blocos, reduzindo concatenação caractere a caractere.
