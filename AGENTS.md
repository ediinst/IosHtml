# Instruções para agentes — IosHtml

- Preserve todas as funcionalidades existentes e os dados locais do usuário.
- Não remova o PWA, não limpe IndexedDB e não altere o manifesto/identidade da instalação sem autorização explícita e plano de backup.
- Antes de qualquer alteração: inspecione HTML, CSS, JavaScript, manifesto, service worker e arquivos publicados.
- Não declare correção visual confirmada sem teste no iPhone com o PWA instalado.
- Diferencie validação estática, publicação Vercel e validação real no dispositivo.
- O cabeçalho superior deve permanecer fixo, opaco, sem filtros/backdrop-filter e como filho direto de `body`; não o aninhe novamente em `#app` sem evidência e teste.
- O `#app` permanece como contêiner de viewport para a área principal e navegação. Em preview fullscreen, o cabeçalho superior também deve ser ocultado.
- O service worker deve restringir cache de navegação ao shell raiz. Nunca gravar páginas de diagnóstico ou outras rotas sob a chave do `index.html`.
- Mantenha os limites de importação e os fluxos de backup descritos em README.md.
- Atualize README.md, AGENTS.md, PROJECT_STATUS.md, ARCHITECTURE.md, CHANGELOG.md e NEXT_STEPS.md após mudanças estruturais.
