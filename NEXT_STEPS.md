# Próximas etapas

1. Abrir o PWA instalado no iPhone com conexão à internet e aguardar a atualização do service worker.
2. Fechar e reabrir o PWA; não desinstalar nem limpar dados.
3. Verificar se a faixa de blur superior desapareceu e se os ícones/textos do cabeçalho permanecem nítidos.
4. Verificar safe area superior, navegação inferior, troca de abas e preview fullscreen.
5. Se o blur persistir, enviar captura de tela do PWA após a atualização e informar se o cabeçalho está nítido ou ainda desfocado.
6. Não aplicar workaround experimental de drawer/transformação ou alteração de metatag sem um teste isolado e aprovação.
7. Antes de qualquer operação que possa afetar IndexedDB, exportar e validar backup completo.


## Importação — validação e próximos incrementos
1. Publicar a alteração e confirmar o deployment READY; verificar se a árvore inclui todos os assets atuais.
2. Testar ZIP pequeno, ZIP com 5.001 entradas, arquivo individual acima de 50 MB, expansão acima de 200 MB e caminho ZIP malformado.
3. Testar pasta com HTML/CSS/JS, TS/TSX/JSX, imagens, fontes e diretórios aninhados; confirmar que arquivos-fonte aparecem como texto editável.
4. Testar backup completo: exportar, importar, comparar nomes, caminhos, conteúdo e quantidade de arquivos; testar manifesto inválido e IDs/caminhos adulterados.
5. Testar quota estimada em navegadores que oferecem e que não oferecem navigator.storage.estimate().
6. Validar no iPhone instalado: importação, progresso/responsividade, persistência após fechar/abrir e backup restaurável.
7. Próximas etapas ainda não implementadas: armazenamento por arquivo/Blob com migração segura; processamento streaming e cancelável; resolver completo de assets/srcset/@import/módulos; importação GitHub; adaptadores de build/runtime; busca e indexação; histórico/versionamento.
8. Não desinstalar o PWA nem limpar IndexedDB para validar. Antes de qualquer migração de armazenamento, exportar e validar backup completo.

- Adicionar teste de URL com corpo abaixo do limite, Content-Length acima do limite, corpo sem Content-Length que ultrapassa 5 MB, resposta interrompida e erro CORS.
