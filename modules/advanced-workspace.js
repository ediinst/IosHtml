const CDN="https://esm.sh/",S={db:null,Dexie:null,cm:null,zip:null,root:null,view:null,viewHost:null,cancelImport:false};
const textExt=/\.(html?|css|mjs|cjs|js|jsx|ts|tsx|json|md|mdx|txt|xml|svg|yml|yaml|toml|ini|py|sh|sql|graphql|vue|svelte|astro|php|scss|sass|less|env|gitignore|gitattributes)$/i;
const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n};
const status=(m,bad=false,cancellable=false)=>{const n=document.getElementById("advancedStatus"),slot=document.getElementById("advancedCancelSlot");if(n){n.hidden=!m;n.textContent=m||"";n.style.color=bad?"#b42318":""}if(slot){slot.replaceChildren();if(cancellable){const b=el("button","btn small","Cancelar importação");b.type="button";b.addEventListener("click",()=>{S.cancelImport=true;b.disabled=true;b.textContent="Cancelando…"});slot.append(b)}}};
const safePath=p=>{p=String(p).replace(/\\/g,"/");return!p.startsWith("/")&&!/^[A-Za-z]:/.test(p)&&p.split("/").every(x=>x&&x!=="."&&x!=="..")?p:null};
function base64(bytes){let s="";for(let i=0;i<bytes.length;i+=32768)s+=String.fromCharCode(...bytes.subarray(i,i+32768));return btoa(s)}
async function importZip(file){
 if(/^ioshtml-backup-/i.test(file.name))return window.IosHtmlBridge.importZipLegacy(file);
 let reader;
 S.cancelImport=false;
 try{
  status("Abrindo ZIP e verificando limites…",false,true);
  if(!S.zip)S.zip=await import(CDN+"@zip.js/zip.js@2.25.1?bundle");
  const z=S.zip;reader=new z.ZipReader(new z.BlobReader(file),{useWebWorkers:false});
  const entries=await reader.getEntries();
  if(entries.length>5000)throw Error("ZIP excede 5.000 entradas.");
  let total=0;
  for(const e of entries){
   if(e.directory)continue;
   if(!safePath(e.filename))throw Error("Caminho inseguro: "+e.filename);
   const n=Number(e.uncompressedSize)||0;
   if(n>50*1024*1024)throw Error("Arquivo acima de 50 MB: "+e.filename);
   total+=n;if(total>200*1024*1024)throw Error("ZIP excede 200 MB após extração.");
  }
  const files={},seen=new Set();let done=0,bytes=0;
  for(const e of entries){
   if(S.cancelImport)throw Object.assign(new Error("Importação cancelada pelo usuário."),{name:"AbortError"});
   if(e.directory)continue;
   const p=safePath(e.filename),key=p.toLowerCase();
   if(seen.has(key))throw Error("Caminho duplicado no ZIP: "+p);
   seen.add(key);
   if(textExt.test(p)||/(^|\/)(\.env[^/]*|\.gitignore|\.gitattributes|\.gitmodules|\.npmrc|\.nvmrc|\.editorconfig|\.dockerignore|\.prettierignore|\.eslintignore|\.browserslistrc|\.npmignore|\.yarnrc|Dockerfile|Makefile|Procfile|Gemfile|Rakefile|Justfile)$/i.test(p)){
    files[p]={content:await e.getData(new z.TextWriter()),encoding:"utf8"};
   }else{
    const blob=await e.getData(new z.BlobWriter());
    files[p]={content:base64(new Uint8Array(await blob.arrayBuffer())),encoding:"base64"};
   }
   done++;bytes+=Number(e.uncompressedSize)||0;
   status("Extraindo "+done+"/"+entries.filter(x=>!x.directory).length+" arquivos · "+Math.round(total?bytes/total*100:100)+"%",false,true);
  }
  if(S.cancelImport)throw Object.assign(new Error("Importação cancelada pelo usuário."),{name:"AbortError"});
  const names=Object.keys(files),entry=names.includes("index.html")?"index.html":names.find(x=>/index\.html?$/i.test(x))||names.find(x=>/\.html?$/i.test(x))||null;
  status("Analisando estrutura do projeto…");
  const engine=await import("./project-engine.js");
  const accepted=await engine.reviewAndImport(file.name.replace(/\.zip$/i,""),files,entry);
  status(accepted?"ZIP importado: "+done+" arquivos":"Importação cancelada; nenhum projeto foi criado.");
 }catch(e){
  if(e?.name==="AbortError"||S.cancelImport)status("Importação cancelada; nenhum projeto foi criado.");
  else if(/module|fetch/i.test(e.message)){status("zip.js indisponível; usando leitor compatível.");return window.IosHtmlBridge.importZipLegacy(file)}
  else status(e.message,true);
 }finally{
  S.cancelImport=false;
  const slot=document.getElementById("advancedCancelSlot");if(slot)slot.replaceChildren();
  if(reader)try{await reader.close()}catch{}
 }
}async function getDexie(){if(!S.Dexie){const m=await import(CDN+"dexie@4.4.7?bundle");S.Dexie=m.default||m.Dexie}if(!S.db){S.db=new S.Dexie("ioshtml-dexie-v1");S.db.version(1).stores({projects:"&id,name,updatedAt",files:"&[projectId+path],projectId,path,encoding,size",meta:"&key"});await S.db.open()}return S.db}
const from64=s=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u};
async function contentOf(f){return f.encoding==="base64"&&f.content instanceof Blob?base64(new Uint8Array(await f.content.arrayBuffer())):f.content}
async function readDexie(db){const idx=await db.meta.get("index");if(!idx)throw Error("Índice Dexie ausente");const s={schemaVersion:idx.value.schemaVersion,order:idx.value.order,projects:{},updatedAt:Date.now()};for(const id of s.order){const m=await db.projects.get(id);if(!m)continue;const rows=await db.files.where("projectId").equals(id).toArray(),files={};for(const f of rows)files[f.path]={content:await contentOf(f),encoding:f.encoding,updatedAt:f.updatedAt};s.projects[id]={...m.data,files}}return s}
async function makeAdapter(db,legacy){return{kind:"dexie",async get(k){if(k==="index")return(await db.meta.get("index"))?.value;if(!String(k).startsWith("p:"))return legacy.get(k);const id=String(k).slice(2),m=await db.projects.get(id);if(!m)return;const rows=await db.files.where("projectId").equals(id).toArray(),files={};for(const f of rows)files[f.path]={content:await contentOf(f),encoding:f.encoding,updatedAt:f.updatedAt};return{...m.data,files}},async put(k,v){if(k==="index"){await legacy.put(k,v);try{await db.meta.put({key:"index",value:v})}catch(e){await db.meta.put({key:"migration",status:"rolled-back"}).catch(()=>{});await legacy.put("dexieMigration",{status:"rolled-back",at:Date.now()}).catch(()=>{});window.IosHtmlBridge.activateStorage(legacy,window.IosHtmlBridge.getState());throw e}return k}const id=String(k).slice(2),meta={...v};delete meta.files;await legacy.put(k,v);try{await db.transaction("rw",db.projects,db.files,async()=>{await db.projects.put({id,name:v.name,updatedAt:v.updatedAt,data:meta});await db.files.where("projectId").equals(id).delete();const rows=[];for(const[path,f]of Object.entries(v.files||{})){const c=f.encoding==="base64"?new Blob([from64(f.content)]):f.content;rows.push({projectId:id,path,encoding:f.encoding,content:c,size:c instanceof Blob?c.size:new TextEncoder().encode(c).length,updatedAt:f.updatedAt})}if(rows.length)await db.files.bulkPut(rows)})}catch(e){await db.meta.put({key:"migration",status:"rolled-back"}).catch(()=>{});await legacy.put("dexieMigration",{status:"rolled-back",at:Date.now()}).catch(()=>{});window.IosHtmlBridge.activateStorage(legacy,window.IosHtmlBridge.getState());throw e}return k},async del(k){await legacy.del(k);try{if(k==="index")await db.meta.delete(k);else if(String(k).startsWith("p:")){const id=String(k).slice(2);await db.transaction("rw",db.projects,db.files,async()=>{await db.projects.delete(id);await db.files.where("projectId").equals(id).delete()})}}catch(e){await db.meta.put({key:"migration",status:"rolled-back"}).catch(()=>{});await legacy.put("dexieMigration",{status:"rolled-back",at:Date.now()}).catch(()=>{});window.IosHtmlBridge.activateStorage(legacy,window.IosHtmlBridge.getState());throw e}},async keys(){const ids=await db.projects.toCollection().primaryKeys();return["index",...ids.map(x=>"p:"+x)]}}}
async function migrateDexie(){if(!confirm("Exporte e valide o backup completo primeiro. A migração cria uma segunda cópia local, pode consumir espaço adicional e mantém o banco antigo sincronizado para rollback. Continuar?"))return;const label=document.getElementById("dexieStatus");try{label.textContent="Migrando…";const db=await getDexie(),src=window.IosHtmlBridge.getState();let count=0;await db.transaction("rw",db.projects,db.files,db.meta,async()=>{await db.projects.clear();await db.files.clear();await db.meta.clear();await db.meta.put({key:"index",value:{schemaVersion:src.schemaVersion,order:src.order}});for(const id of src.order){const p=src.projects[id];if(!p)continue;const meta={...p};delete meta.files;await db.projects.put({id,name:p.name,updatedAt:p.updatedAt,data:meta});const rows=[];for(const[path,f]of Object.entries(p.files||{})){const c=f.encoding==="base64"?new Blob([from64(f.content)]):f.content;rows.push({projectId:id,path,encoding:f.encoding,content:c,size:c instanceof Blob?c.size:new TextEncoder().encode(c).length,updatedAt:f.updatedAt})}if(rows.length){await db.files.bulkPut(rows);count+=rows.length}}});if(await db.projects.count()!==src.order.length||await db.files.count()!==count)throw Error("Contagem divergente");const copy=await readDexie(db);for(const id of src.order){const a=src.projects[id],b=copy.projects[id];if(!b||Object.keys(a.files).length!==Object.keys(b.files).length)throw Error("Estrutura divergente em "+id);for(const[path,f]of Object.entries(a.files))if(!b.files[path]||b.files[path].encoding!==f.encoding||b.files[path].content!==f.content)throw Error("Conteúdo divergente em "+path)}const old=window.IosHtmlBridge.getLegacyStorage();await old.put("dexieMigration",{status:"complete",at:Date.now()});await db.meta.put({key:"migration",status:"complete",projects:src.order.length,files:count,verifiedAt:Date.now()});window.IosHtmlBridge.activateStorage(await makeAdapter(db,old),copy);label.textContent="Dexie ativo e verificado · "+src.order.length+" projetos · "+count+" arquivos. Banco anterior sincronizado."}catch(e){label.textContent="Migração não ativada: "+e.message+" Banco original preservado.";console.error(e)}}
async function rollbackDexie(){try{const old=window.IosHtmlBridge.getLegacyStorage();await old.put("dexieMigration",{status:"rolled-back",at:Date.now()});const db=await getDexie();await db.meta.put({key:"migration",status:"rolled-back",at:Date.now()});window.IosHtmlBridge.activateStorage(old,window.IosHtmlBridge.getState());document.getElementById("dexieStatus").textContent="Armazenamento anterior reativado; Dexie preservado."}catch(e){alert(e.message)}}
async function restoreDexie(){try{const legacy=window.IosHtmlBridge.getLegacyStorage(),flag=await legacy.get("dexieMigration");if(!flag||flag.status!=="complete")return;const db=await getDexie(),m=await db.meta.get("migration");if(!m||m.status!=="complete")return;const s=await readDexie(db);window.IosHtmlBridge.activateStorage(await makeAdapter(db,legacy),s);const n=document.getElementById("dexieStatus");if(n)n.textContent="Dexie ativo · "+m.projects+" projetos · "+m.files+" arquivos. Rollback disponível."}catch(e){console.warn("Dexie indisponível; IndexedDB legado preservado.",e)}}
async function loadCM(){if(S.cm)return S.cm;const [c,j,h,css,json]=await Promise.all([import(CDN+"codemirror@6.0.2"),import(CDN+"@codemirror/lang-javascript@6.2.5"),import(CDN+"@codemirror/lang-html@6.4.12"),import(CDN+"@codemirror/lang-css@6.3.1"),import(CDN+"@codemirror/lang-json@6.0.2")]);return S.cm={c,j,h,css,json}}
async function mountEditor(t){if(!t||t.dataset.cm==="1"||!t.isConnected||t.value.length>1048576)return;try{const m=await loadCM(),box=el("div","cm-host");t.dataset.cm="1";t.hidden=true;t.parentElement.append(box);S.view=new m.c.EditorView({doc:t.value,parent:box,extensions:[m.c.basicSetup,(function(){const p=document.getElementById("edPath")?.value||"";if(/\.(js|jsx|ts|tsx|mjs)$/i.test(p))return m.j.javascript({jsx:true,typescript:/tsx?$/i.test(p)});if(/\.(html?|svg|vue|svelte)$/i.test(p))return m.h.html();if(/\.css$/i.test(p))return m.css.css();if(/\.json$/i.test(p))return m.json.json();return[]})(),m.c.EditorView.updateListener.of(u=>{if(u.docChanged){t.value=u.state.doc.toString();t.dispatchEvent(new Event("input",{bubbles:true}))}})]});S.viewHost=box}catch(e){t.hidden=false;t.dataset.cm="0";console.warn("CodeMirror fallback",e)}}
async function openSandpack(){
  window.IosHtmlBridge.flush?.();
  const p=window.IosHtmlBridge.getActiveProject();
  if(!p)return alert("Abra um projeto antes de iniciar o ambiente.");
  let pkg={};try{pkg=JSON.parse(p.files["package.json"]?.content||"{}")}catch{}
  const deps={...(pkg.dependencies||{}),...(pkg.devDependencies||{})};
  if(deps.next)return alert("Next.js não está habilitado neste adaptador. Use o Preview HTML ou importe um projeto compatível.");
  const isVite=!!deps.vite||String(pkg.scripts?.dev||"").includes("vite");
  const isTs=Object.keys(p.files||{}).some(x=>/(\.tsx?|\.mts)$/i.test(x))||!!deps.typescript;
  const framework=deps.vue&&!deps.react?"vue":deps.react?"react":deps["@angular/core"]?"angular":null;
  if(!framework)return alert("Sandpack aceita projetos React, Vue ou Angular nesta integração. Backends e projetos sem framework compatível exigem outro runtime.");
  const template=framework==="angular"?"angular":framework==="vue"?(isVite?(isTs?"vite-vue-ts":"vite-vue"):"vue"):(isVite?(isTs?"vite-react-ts":"vite-react"):(isTs?"react-ts":"react"));
  if(!S.sandpackConsent){
    if(!confirm("O Sandpack executa o projeto no ambiente do CodeSandbox. Os arquivos de código selecionados serão enviados ao serviço externo. Arquivos .env, credenciais, chaves, package.json e lockfiles serão excluídos. Continuar?"))return;
    S.sandpackConsent=true;
  }
  const ios=/iPhone|iPad|iPod/i.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
  if(ios&&template.startsWith("vite-")&&!confirm("Este projeto usa o runtime Vite/Nodebox do Sandpack. O suporte ao Safari iOS é beta e algumas combinações podem encerrar a aba. O Preview HTML original continuará preservado. Tentar mesmo assim?"))return;
  const host=document.getElementById("sandpackRoot");
  if(!host)return alert("Abra a área Arquivos do projeto para carregar o runtime.");
  host.textContent="Preparando arquivos seguros para o Sandpack…";
  try{
    const [R,D,M]=await Promise.all([
      import(CDN+"react@18.3.1"),
      import(CDN+"react-dom@18.3.1/client?external=react"),
      import(CDN+"@codesandbox/sandpack-react@2.20.0?external=react,react-dom&bundle")
    ]);
    const files={},blocked=/(^|\/)(\.env(?:\.[^/]*)?|\.npmrc|\.yarnrc|\.netrc|\.pypirc|\.gitconfig|\.vercel|\.supabase|\.ssh|\.git|node_modules|package-lock\.json|pnpm-lock\.yaml|yarn\.lock|bun\.lockb?|npm-shrinkwrap\.json)(\/|$)/i;
    const secrets=/(^|\/)(credentials?|secrets?|firebase-adminsdk[^/]*)(\.[^/]*)?$/i;
    const keyFiles=/\.(pem|key|p12|pfx|jks|keystore|crt|cer|der|sqlite|db)$/i;
    let bytes=0,skipped=0;
    for(const[path,file]of Object.entries(p.files||{})){
      if(file.encoding==="base64"||blocked.test(path)||secrets.test(path)||keyFiles.test(path)){skipped++;continue}
      const size=new TextEncoder().encode(file.content).byteLength;
      if(size>512*1024||bytes+size>5*1024*1024||Object.keys(files).length>=500){skipped++;continue}
      files["/"+path.replace(/^\/+/,"")]={code:file.content};bytes+=size;
    }
    if(!Object.keys(files).length)throw Error("Nenhum arquivo de código permitido dentro dos limites do runtime.");
    const safeDeps=Object.fromEntries(Object.entries(deps).filter(([name,version])=>typeof version==="string"&&!/^(workspace:|file:|link:|git\+|https?:)/i.test(version)));
    host.textContent="";
    const root=D.createRoot(host);S.root?.unmount?.();S.root=root;
    root.render(R.createElement(M.Sandpack,{template,files,customSetup:{dependencies:safeDeps},theme:"dark",options:{showNavigator:true,showTabs:true,showLineNumbers:true,editorHeight:420,showConsole:true,showConsoleButton:true}}));
    if(skipped)console.info("Sandpack: "+skipped+" arquivos omitidos por segurança, tipo binário ou limite.");
    host.scrollIntoView({behavior:"smooth",block:"start"});
  }catch(e){host.textContent="Sandpack indisponível: "+e.message+". O Preview HTML original continua disponível.";console.error("IosHtml Sandpack:",e)}
}
document.addEventListener("click",async e=>{const a=e.target.closest("[data-advanced-action]");if(!a)return;const v=a.dataset.advancedAction;if(v==="zip")document.getElementById("fZipAdvanced").click();if(v==="dexie-migrate")await migrateDexie();if(v==="dexie-rollback")await rollbackDexie();if(v==="sandpack")await openSandpack()});
document.addEventListener("change",e=>{if(e.target.id==="fZipAdvanced"&&e.target.files[0]){const f=e.target.files[0];e.target.value="";importZip(f)}});
function init(){const obs=new MutationObserver(()=>{const t=document.getElementById("edText");if(t&&!t.dataset.cm)mountEditor(t);if(S.viewHost&&!S.viewHost.isConnected){S.view?.destroy();S.view=null;S.viewHost=null}});obs.observe(document.getElementById("view")||document.body,{childList:true,subtree:true});const addZip=()=>{const slot=document.querySelector("[data-advanced-slot]");if(slot&&!slot.querySelector('[data-advanced-action="zip"]')){const b=el("button","btn advanced-action","Importar ZIP avançado");b.dataset.advancedAction="zip";slot.append(b)}};new MutationObserver(addZip).observe(document.getElementById("view")||document.body,{childList:true,subtree:true});addZip();window.IosHtmlAppReady?.then(()=>{restoreDexie()})}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
window.IosHtmlAdvanced={migrateDexie,importZip,openSandpack};
