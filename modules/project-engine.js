const MAX_FILES=5000,MAX_FILE=50*1024*1024,MAX_TOTAL=200*1024*1024;
const TEXT_EXT=/\.(html?|css|m?js|c?js|jsx|tsx?|json|md|mdx|txt|xml|svg|ya?ml|toml|ini|py|sh|sql|graphql|vue|svelte|astro|php|scss|sass|less|env)$/i;
const MIME_EXT=/\.(png|jpe?g|gif|webp|avif|svg|ico|woff2?|ttf|otf|mp3|wav|ogg|m4a|mp4|webm|mov|glb|gltf|obj|stl|fbx|hdr|exr|wasm|pdf|zip)$/i;
const SECRET_PATH=/(^|\/)(\.env(?:\.[^/]*)?|id_rsa|id_ed25519|credentials?(?:\.[^/]*)?|secrets?(?:\.[^/]*)?|firebase-adminsdk[^/]*|service-account[^/]*)$/i;
const BLOCKED_SEGMENT=/(^|\/)(node_modules|\.git|\.svn|\.hg)(\/|$)/i;
const normalizePath=value=>{const raw=String(value??"").replace(/\\/g,"/");if(!raw||raw.startsWith("/")||/^[a-z]:/i.test(raw)||raw.includes("\0"))return null;const out=[];for(const part of raw.split("/")){if(!part||part===".")continue;if(part===".."){if(!out.length)return null;out.pop();continue}if(part.length>255)return null;out.push(part)}return out.length?out.join("/"):null};
function normalizeFolderFiles(fileList){
 const files={},sources=new Map(),rejected=[],seen=new Map();
 for(const file of Array.from(fileList||[])){
  const relative=typeof file.webkitRelativePath==="string"&&file.webkitRelativePath.trim()?file.webkitRelativePath:file.name;
  const parts=String(relative||"").split("/").filter(Boolean);
  const candidate=parts.length>1?parts.slice(1).join("/"):parts[0]||"";
  if(candidate.split("/").some(part=>part==="..")){rejected.push({name:relative,reason:"caminho com traversal"});continue}
  const path=normalizePath(candidate);
  if(!path){rejected.push({name:relative,reason:"caminho inválido"});continue}
  const key=path.toLowerCase();
  if(seen.has(key)){rejected.push({name:relative,reason:"caminho duplicado de "+seen.get(key)});continue}
  seen.set(key,path);files[path]={dir:false,_data:{uncompressedSize:Number(file.size)||0}};sources.set(path,file);
 }
 return {files,sources,rejected};
}
const byteLength=f=>{if(!f)return 0;if(f.encoding==="base64"){const s=String(f.content||"");return Math.max(0,Math.floor(s.length*3/4)-(s.endsWith("==")?2:s.endsWith("=")?1:0))}return new TextEncoder().encode(String(f.content??"")).byteLength};
const readText=f=>!f||f.encoding==="base64"?"":String(f.content??"");
const dirname=p=>p.includes("/")?p.slice(0,p.lastIndexOf("/")):"";
function resolveRef(from,ref){let r=String(ref||"").trim().replace(/&amp;/g,"&");if(!r||/^(?:[a-z]+:|\/\/|#|data:|blob:|mailto:|tel:|javascript:)/i.test(r))return null;r=r.split(/[?#]/,1)[0];if(!r)return null;const base=r.startsWith("/")?[]:dirname(from).split("/").filter(Boolean);for(const seg of r.replace(/^\/+/,"").split("/")){if(!seg||seg===".")continue;if(seg===".."){if(!base.length)return null;base.pop()}else base.push(seg)}return base.join("/")||null}
function analyzeProject(input){
 const files=input&&typeof input==="object"?input:{},paths=Object.keys(files),issues=[],warnings=[],frameworks=new Set(),deps={},scripts={},resolved=[];
 let totalBytes=0,textCount=0,binaryCount=0,html=0,css=0,js=0,images=0,fonts=0,audio=0,video=0,models=0,documents=0,unsafe=0;
 const lower=new Map();
 for(const raw of paths){
  const p=normalizePath(raw);if(!p){issues.push({level:"block",code:"unsafe-path",path:raw,message:"Caminho absoluto ou traversal inválido"});continue}
  const key=p.toLowerCase();if(lower.has(key))issues.push({level:"block",code:"case-collision",path:p,message:"Colide com "+lower.get(key)+" por diferença de maiúsculas/minúsculas"});else lower.set(key,p);
  const f=files[raw]||{},size=byteLength(f);totalBytes+=size;
  if(size>MAX_FILE)issues.push({level:"block",code:"file-limit",path:p,message:"Arquivo ultrapassa 50 MB"});
  if(SECRET_PATH.test(p)){unsafe++;warnings.push({level:"security",code:"sensitive-file",path:p,message:"Arquivo potencialmente sensível; não compartilhar com runtimes externos"})}
  if(BLOCKED_SEGMENT.test(p))warnings.push({level:"security",code:"vendor-directory",path:p,message:"Diretório de dependências/versionamento: pode aumentar o custo de importação"});
  if(f.encoding==="base64"||MIME_EXT.test(p)){binaryCount++;if(/\.(png|jpe?g|gif|webp|avif|svg|ico)$/i.test(p))images++;else if(/\.(woff2?|ttf|otf)$/i.test(p))fonts++;else if(/\.(mp3|wav|ogg|m4a)$/i.test(p))audio++;else if(/\.(mp4|webm|mov)$/i.test(p))video++;else if(/\.(glb|gltf|obj|stl|fbx|hdr|exr)$/i.test(p))models++;else if(/\.pdf$/i.test(p))documents++}else textCount++;
  if(/\.html?$/i.test(p))html++;if(/\.css$/i.test(p))css++;if(/\.(m?js|c?js|jsx|tsx?)$/i.test(p))js++;
 }
 if(paths.length>MAX_FILES)issues.push({level:"block",code:"entry-limit",message:"Projeto ultrapassa 5.000 arquivos"});
 if(totalBytes>MAX_TOTAL)issues.push({level:"block",code:"total-limit",message:"Projeto ultrapassa 200 MB descompactados"});
 const pkgFile=paths.find(p=>p.toLowerCase()==="package.json"),pkgText=pkgFile?readText(files[pkgFile]):"";
 let pkg={};if(pkgFile){try{pkg=JSON.parse(pkgText)}catch(e){issues.push({level:"error",code:"package-json",path:pkgFile,message:"package.json inválido: "+e.message})}}
 Object.assign(scripts,pkg.scripts||{});Object.assign(deps,pkg.dependencies||{},pkg.devDependencies||{});
 const has=name=>Object.prototype.hasOwnProperty.call(deps,name);
 if(has("react"))frameworks.add("React");if(has("vue"))frameworks.add("Vue");if(has("svelte"))frameworks.add("Svelte");if(has("@angular/core"))frameworks.add("Angular");if(has("next"))frameworks.add("Next.js");if(has("nuxt"))frameworks.add("Nuxt");if(has("astro"))frameworks.add("Astro");if(has("vite")||String(scripts.dev||"").includes("vite"))frameworks.add("Vite");if(has("three"))frameworks.add("Three.js");if(has("babylonjs")||has("@babylonjs/core"))frameworks.add("Babylon.js");if(has("phaser"))frameworks.add("Phaser");if(has("pixi.js"))frameworks.add("PixiJS");
 const lockfiles=paths.filter(p=>/(^|\/)(package-lock\.json|pnpm-lock\.yaml|yarn\.lock|bun\.lockb?|npm-shrinkwrap\.json)$/i.test(p));
 const configs=paths.filter(p=>/(^|\/)(vite|webpack|rollup|next|nuxt|astro|angular|svelte|postcss|tailwind|tsconfig|babel|metro|capacitor|ionic)\.config\./i.test(p)||/^(vite|webpack|rollup|next|nuxt|astro|angular|svelte|postcss|tailwind|tsconfig|babel|metro)\.config\./i.test(p));
 const htmlFiles=paths.filter(p=>/\.html?$/i.test(p)),entryCandidates=["index.html","src/index.html","public/index.html","app.html"].filter(p=>files[p]);
 let entry=entryCandidates[0]||htmlFiles[0]||null;const missing=[],known=new Set(paths.map(p=>normalizePath(p)).filter(Boolean));
 for(const p of paths){const f=files[p];if(!f||f.encoding==="base64")continue;const content=readText(f);if(content.length>2*1024*1024)continue;let matches=[];
  if(/\.html?$/i.test(p)){
   const re=/(?:src|href|poster|data-src|srcset|imagesrcset)\s*=\s*["']([^"'<>]+)["']/gi;let m;
   while((m=re.exec(content))){if(/srcset$/i.test(m[0].split("=")[0]))for(const item of m[1].split(",")){const candidate=item.trim().split(/\s+/)[0];if(candidate)matches.push(candidate)}else matches.push(m[1])}
  }
  if(/\.css$/i.test(p)){
   const re=/url\(\s*["']?([^"')]+)["']?\s*\)/gi;let m;while((m=re.exec(content)))matches.push(m[1]);
   const im=/@import\s+(?:url\(\s*)?["']([^"']+)["']\s*\)?/gi;while((m=im.exec(content)))matches.push(m[1])
  }
  if(/\.(m?js|c?js|jsx|tsx?)$/i.test(p)){
   const re=/(?:\bfrom\s*|\bimport\s*\(\s*|\brequire\s*\(\s*|\bimport\s+)["'](\.{1,2}\/[^"']+)["']/g;let m;
   while((m=re.exec(content)))matches.push(m[1])
  }
  for(const ref of matches){const target=resolveRef(p,ref);if(!target)continue;const candidates=[target,target+".js",target+".ts",target+".jsx",target+".tsx",target+".css",target+".json",target+"/index.html",target+"/index.js",target+"/index.ts"];const resolvedTarget=candidates.find(x=>known.has(x));if(!resolvedTarget)missing.push({from:p,ref,target});else resolved.push({from:p,ref,target:resolvedTarget})}
  if(/\.html?$/i.test(p)&&!entry)entry=p;
 }
 for(const name of Object.keys(deps)){if(/^(file:|link:|workspace:|git\+|https?:)/i.test(String(deps[name])))warnings.push({level:"dependency",code:"non-registry-dependency",message:name+" usa uma origem que não é pacote de registry"})}
 const externalServices=paths.some(p=>/\.(?:html?|[cm]?js|tsx?)$/i.test(p)&&/https?:\/\/(?:api\.|cdn\.|fonts\.|www\.)/i.test(readText(files[p])));
 const hasBackend=paths.some(p=>/(^|\/)(api|server|functions|supabase|prisma|drizzle|migrations)(\/|$)/i.test(p))||has("express")||has("fastify")||has("hono")||has("next");
 const needsBuild=!!(pkgFile&&(Object.keys(scripts).length||configs.length||Object.keys(deps).length))||paths.some(p=>/\.(tsx?|jsx|vue|svelte|astro|scss|sass|less)$/i.test(p));
 const runtime=hasBackend?"backend/build":needsBuild?"build/framework":entry?"static/module":"unknown";
 return {version:1,fileList:paths.slice(0,100),counts:{files:paths.length,text:textCount,binary:binaryCount,bytes:totalBytes,html,css,js,images,fonts,audio,video,models,documents},package:{present:!!pkgFile,name:pkg.name||null,version:pkg.version||null,packageManager:pkg.packageManager||null,dependencies:Object.keys(deps).length,scripts,lockfiles,configs},frameworks:[...frameworks],entry,runtime,needsBuild,hasBackend,externalServices,missingReferences:missing.slice(0,250),missingReferenceCount:missing.length,resolvedReferences:resolved.slice(0,500),resolvedReferenceCount:resolved.length,security:{sensitiveFiles:unsafe},issues,warnings};
}
const fmt=n=>n<1024?n+" B":n<1048576?(n/1024).toFixed(1)+" KB":(n/1048576).toFixed(1)+" MB";
function ensureStyles(){if(document.getElementById("ipe-style"))return;const s=document.createElement("style");s.id="ipe-style";s.textContent=".ipe-backdrop{position:fixed;inset:0;z-index:10000;background:rgba(8,12,22,.62);display:grid;place-items:center;padding:16px}.ipe-dialog{width:min(100%,560px);max-height:min(88dvh,820px);overflow:auto;background:var(--surface,#fff);color:var(--ink,#111827);border:1px solid var(--line,#e5e7eb);border-radius:20px;padding:20px;box-shadow:0 24px 80px #0005;font:inherit}.ipe-dialog h2{font-size:20px;margin:0 0 6px}.ipe-muted{color:var(--muted,#667085);font-size:13px;line-height:1.45}.ipe-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:16px 0}.ipe-stat{padding:11px;border-radius:12px;background:var(--panel,#f3f4f6);min-width:0}.ipe-stat b{display:block;font-size:18px}.ipe-stat span{font-size:11px;color:var(--muted,#667085)}.ipe-section{border-top:1px solid var(--line,#e5e7eb);padding-top:12px;margin-top:12px}.ipe-section h3{font-size:13px;margin:0 0 7px}.ipe-list{font-size:12px;line-height:1.5;margin:0;padding-left:18px;overflow-wrap:anywhere}.ipe-actions{display:flex;gap:10px;margin-top:18px;position:sticky;bottom:-20px;background:var(--surface,#fff);padding:12px 0 0}.ipe-actions button{min-height:46px;border-radius:12px;border:1px solid var(--line,#d0d5dd);padding:0 16px;font:inherit;font-weight:600;flex:1;background:transparent;color:inherit}.ipe-actions .ipe-primary{background:var(--accent,#111827);color:white;border-color:transparent}.ipe-warning{color:#b54708}.ipe-error{color:#b42318}";
document.head.append(s)}
function reviewImport({name,report=analyzeProject({})}){
 ensureStyles();return new Promise(resolve=>{
  const back=document.createElement("div");back.className="ipe-backdrop";
  const dialog=document.createElement("section");dialog.className="ipe-dialog";dialog.setAttribute("role","dialog");dialog.setAttribute("aria-modal","true");dialog.setAttribute("aria-labelledby","ipe-title");
  const title=document.createElement("h2");title.id="ipe-title";title.textContent="Revisar importação";
  const subtitle=document.createElement("p");subtitle.className="ipe-muted";subtitle.textContent=name+" · Confira a estrutura antes de adicionar aos projetos.";dialog.append(title,subtitle);
  const grid=document.createElement("div");grid.className="ipe-grid";
  for(const [label,value] of [["Arquivos",report.counts.files],["Tamanho",fmt(report.counts.bytes)],["Assets binários",report.counts.binary],["Referências ausentes",report.missingReferenceCount]]){const box=document.createElement("div");box.className="ipe-stat";const b=document.createElement("b");b.textContent=String(value);const span=document.createElement("span");span.textContent=label;box.append(b,span);grid.append(box)}dialog.append(grid);
  const addSection=(heading,items,cls="")=>{if(!items.length)return;const sec=document.createElement("div");sec.className="ipe-section";const h=document.createElement("h3");h.textContent=heading;sec.append(h);const ul=document.createElement("ul");ul.className="ipe-list "+cls;for(const item of items.slice(0,12)){const li=document.createElement("li");li.textContent=item;ul.append(li)}sec.append(ul);dialog.append(sec)};
  addSection("Estrutura inicial do projeto",report.fileList||[],"ipe-file");
  addSection("Tecnologias detectadas",[...(report.frameworks.length?report.frameworks:["Tecnologia não identificada"]),"Runtime sugerido: "+report.runtime,"Ponto de entrada: "+(report.entry||"não encontrado"),"package.json: "+(report.package.present?"encontrado":"ausente"),"Scripts: "+(Object.keys(report.package.scripts).join(", ")||"nenhum")]);
  addSection("Recursos identificados",["HTML "+report.counts.html+" · CSS "+report.counts.css+" · JS/TS "+report.counts.js,"Imagens "+report.counts.images+" · Fontes "+report.counts.fonts+" · Áudio "+report.counts.audio+" · Vídeo "+report.counts.video,"Modelos 3D "+report.counts.models+" · Documentos "+report.counts.documents,"Lockfiles: "+(report.package.lockfiles.join(", ")||"não encontrados")]);
  addSection("Problemas que impedem a importação",report.issues.map(x=>(x.path?x.path+": ":"")+x.message),"ipe-error");
  addSection("Referências locais não resolvidas",report.missingReferences.slice(0,8).map(x=>x.from+" → "+x.ref),"ipe-warning");
  addSection("Avisos de segurança",report.warnings.map(x=>(x.path?x.path+": ":"")+x.message),"ipe-warning");
  const note=document.createElement("p");note.className="ipe-muted ipe-section";note.textContent=report.hasBackend?"Este projeto parece exigir backend ou build. A importação preserva os arquivos, mas não significa que o runtime local consiga executá-lo.":report.needsBuild?"Este projeto parece exigir build ou runtime de framework. A importação preserva a estrutura; o preview estático pode não ser suficiente.":"A importação preserva os arquivos; a execução ainda depende da compatibilidade do preview e de recursos externos.";dialog.append(note);
  const actions=document.createElement("div");actions.className="ipe-actions";const cancel=document.createElement("button");cancel.type="button";cancel.textContent="Cancelar";const accept=document.createElement("button");accept.type="button";accept.className="ipe-primary";accept.textContent=report.issues.some(x=>x.level==="block")?"Importação bloqueada":"Aceitar projeto";accept.disabled=report.issues.some(x=>x.level==="block");actions.append(cancel,accept);dialog.append(actions);back.append(dialog);document.body.append(back);
  const finish=value=>{back.remove();document.removeEventListener("keydown",onKey);resolve(value)};const onKey=e=>{if(e.key==="Escape"){e.preventDefault();finish(false)}};document.addEventListener("keydown",onKey);back.addEventListener("click",e=>{if(e.target===back)finish(false)});cancel.addEventListener("click",()=>finish(false));accept.addEventListener("click",()=>finish(true));accept.focus();
 });
}
async function reviewAndImport(name,files,entry){const report=analyzeProject(files);const ok=await reviewImport({name,report});if(!ok)return false;window.IosHtmlBridge.importProject(name,files,entry||report.entry);return true}
export {analyzeProject,reviewImport,reviewAndImport,normalizePath,normalizeFolderFiles};