const CATEGORIES=["Geral","Web","Jogo","Ferramenta","Experimento","Biblioteca","Arquivado"];
const TEXT=/\\.(html?|css|m?js|c?js|jsx|tsx?|json|md|mdx|txt|xml|svg|ya?ml|toml|ini|py|sh|sql|graphql|vue|svelte|astro|php|scss|sass|less)$/i;
const $=(root,sel)=>root.querySelector(sel);
const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n};
const bytes=s=>new TextEncoder().encode(String(s||"")).length;
function projectStats(p){const files=Object.entries(p.files||{});let total=0,binary=0,assets=0;for(const[path,f]of files){total+=f.encoding==="base64"?Math.floor(String(f.content||"").length*.75):bytes(f.content);if(f.encoding==="base64")binary++;if(/\\.(png|jpe?g|gif|webp|avif|svg|ico|woff2?|ttf|otf|mp3|wav|ogg|m4a|mp4|webm|mov|glb|gltf|pdf)$/i.test(path))assets++}return{files:files.length,bytes:total,binary,assets}};
function health(report){let score=100;score-=Math.min(50,report.issues.filter(x=>x.level==="block"||x.level==="error").length*25);score-=Math.min(25,report.missingReferenceCount*2);score-=Math.min(15,report.warnings.length);return Math.max(0,score)};
function scanText(project,query){const q=query.trim().toLocaleLowerCase();if(q.length<2)return[];const hits=[];for(const[path,file]of Object.entries(project.files||{})){if(file.encoding==="base64"||!TEXT.test(path))continue;const content=String(file.content||"");if(content.length>1024*1024)continue;const lower=content.toLocaleLowerCase();let at=0;while((at=lower.indexOf(q,at))!==-1&&hits.length<80){const line=content.slice(0,at).split("\\n").length;hits.push({path,line,excerpt:content.slice(Math.max(0,at-55),Math.min(content.length,at+q.length+70)).replace(/\\s+/g," ").trim()});at+=q.length}if(hits.length>=80)break}return hits};
function addStyles(){if($("#pi-style"))return;const s=el("style");s.id="pi-style";s.textContent=`
.pi-wrap{padding:0;margin:0 0 20px}.pi-head{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;margin-bottom:12px}.pi-head h2{margin:0;font-size:17px}.pi-sub{font-size:12px;color:var(--muted);margin-top:3px}.pi-controls{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:10px 0}.pi-controls input,.pi-controls select,.pi-search{min-width:0;width:100%;min-height:43px;border:1px solid var(--line);border-radius:9px;background:var(--surface);color:var(--ink);padding:9px 10px;font:inherit;font-size:14px}.pi-search{margin:0 0 10px}.pi-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;margin:10px 0 14px}.pi-stat{background:var(--panel);border:1px solid var(--line);border-radius:10px;padding:10px;min-width:0}.pi-stat b{display:block;font-size:17px;font-variant-numeric:tabular-nums}.pi-stat span{display:block;font-size:11px;color:var(--muted)}.pi-project{border-top:1px solid var(--line);padding:12px 0}.pi-project-head{display:flex;align-items:center;gap:8px}.pi-project-name{font-size:14px;font-weight:650;min-width:0;flex:1;overflow-wrap:anywhere}.pi-pill{font-size:10px;color:var(--muted);border:1px solid var(--line);padding:3px 7px;border-radius:20px;white-space:nowrap}.pi-meta{font-size:12px;color:var(--muted);margin:5px 0 9px;line-height:1.4}.pi-actions{display:flex;gap:7px;flex-wrap:wrap}.pi-btn{min-height:38px;border:1px solid var(--line);border-radius:8px;background:transparent;color:var(--ink);padding:7px 10px;font:inherit;font-size:12px}.pi-btn.primary{background:var(--accent);color:white;border-color:var(--accent)}.pi-results{max-height:38vh;overflow:auto;border-top:1px solid var(--line);margin-top:8px}.pi-hit{display:block;width:100%;text-align:left;padding:9px 2px;border:0;border-bottom:1px solid var(--line);background:transparent;color:var(--ink);font:inherit;font-size:12px}.pi-hit b{display:block;font-size:12px}.pi-hit span{display:block;color:var(--muted);margin-top:3px;overflow-wrap:anywhere}.pi-report{padding:10px;border:1px solid var(--line);border-radius:10px;background:var(--panel);font-size:12px;line-height:1.5;margin-top:9px}.pi-empty{padding:16px 4px;color:var(--muted);font-size:13px}.pi-progress{height:5px;background:var(--line);border-radius:9px;overflow:hidden;margin:7px 0}.pi-progress i{display:block;height:100%;background:var(--accent)}.pi-tags{display:flex;gap:5px;flex-wrap:wrap;margin-top:5px}.pi-tag{font-size:10px;padding:3px 7px;border-radius:20px;background:var(--accent-soft);color:var(--accent-strong)}`;
document.head.append(s)}
let mounted=null,searchToken=0;
function renderLibrary(){
 const bridge=window.IosHtmlBridge;if(!bridge)return;
 const view=$("#view");if(!view||document.querySelector('[data-tab="saved"]')?.getAttribute("aria-current")!=="page")return;
 addStyles();
 const state=bridge.getState(),projects=state.order.map(id=>state.projects[id]).filter(p=>p&&!p.trashedAt);
 let root=$("#pi-library");if(!root){const first=[...view.querySelectorAll(":scope > .card")].find(n=>n.querySelector("h2")?.textContent.trim()==="Projetos");first?.remove();root=el("section","pi-wrap");root.id="pi-library";view.prepend(root)}
 const total=projects.reduce((n,p)=>n+projectStats(p).files,0),allBytes=projects.reduce((n,p)=>n+projectStats(p).bytes,0);
 root.replaceChildren();
 const head=el("div","pi-head"),heading=el("div");heading.append(el("h2","","Biblioteca de projetos"),el("div","pi-sub","Organização, busca interna e saúde estrutural"));head.append(heading);root.append(head);
 const stats=el("div","pi-stats");for(const [n,l]of [[projects.length,"Projetos"],[total,"Arquivos"],[formatBytes(allBytes),"Armazenado"]]){const b=el("div","pi-stat");b.append(el("b","",String(n)),el("span","",l));stats.append(b)}root.append(stats);
 const controls=el("div","pi-controls"),cat=el("select"),sort=el("select");cat.id="pi-category";cat.setAttribute("aria-label","Filtrar categoria");for(const c of ["Todas",...CATEGORIES]){const o=el("option","",c);o.value=c;cat.append(o)}sort.id="pi-sort";sort.setAttribute("aria-label","Ordenar projetos");for(const [v,l]of [["updated","Atualizados"],["name","Nome"],["size","Tamanho"],["health","Saúde"]] ){const o=el("option","",l);o.value=v;sort.append(o)}controls.append(cat,sort);root.append(controls);
 const search=el("input","pi-search");search.id="pi-project-search";search.placeholder="Buscar projeto por nome, tag ou descrição";search.type="search";root.append(search);
 const contentSearch=el("input","pi-search");contentSearch.id="pi-content-search";contentSearch.placeholder="Buscar texto dentro dos arquivos (mín. 2 caracteres)";contentSearch.type="search";root.append(contentSearch);
 const contentResults=el("div","pi-results");contentResults.id="pi-content-results";root.append(contentResults);
 const list=el("div");list.id="pi-project-list";root.append(list);
 function draw(){
  const q=search.value.trim().toLocaleLowerCase(),category=cat.value,order=sort.value;
  let rows=projects.filter(p=>(category==="Todas"||(p.meta?.category||"Geral")===category)&&(!q||[p.name,p.meta?.description,...(p.meta?.tags||[])].join(" ").toLocaleLowerCase().includes(q)));
  rows.sort((a,b)=>order==="name"?a.name.localeCompare(b.name,"pt-BR",{numeric:true}):order==="size"?projectStats(b).bytes-projectStats(a).bytes:order==="health"?(Number(a.meta?.analysis?.score??-1)-Number(b.meta?.analysis?.score??-1)):b.updatedAt-a.updatedAt);
  list.replaceChildren();
  if(!rows.length){list.append(el("div","pi-empty","Nenhum projeto corresponde aos filtros."));return}
  for(const p of rows){
   const st=projectStats(p),meta=p.meta||{},card=el("article","pi-project"),top=el("div","pi-project-head"),name=el("div","pi-project-name",(p.favorite?"★ ":"")+p.name),pill=el("span","pi-pill",meta.category||"Geral");
   top.append(name,pill);card.append(top);
   const desc=meta.description||"Sem descrição";card.append(el("div","pi-meta",desc+" · "+st.files+" arquivos · "+formatBytes(st.bytes)+(meta.analysis?.score!=null?" · Saúde "+meta.analysis.score+"/100":"")));
   if(meta.tags?.length){const tags=el("div","pi-tags");meta.tags.forEach(t=>tags.append(el("span","pi-tag",t)));card.append(tags)}
   const actions=el("div","pi-actions");
   for(const [act,label,primary]of [["open","Abrir",true],["meta","Organizar",false],["analyze","Analisar",false]]){const b=el("button","pi-btn"+(primary?" primary":""),label);b.type="button";b.dataset.piAction=act;b.dataset.projectId=p.id;actions.append(b)}
   card.append(actions);
   if(meta.analysis){const report=el("div","pi-report");const line=el("div","","Saúde estrutural: "+meta.analysis.score+"/100 · "+(meta.analysis.frameworks||[]).join(", "));report.append(line);const bar=el("div","pi-progress"),fill=el("i");fill.style.width=meta.analysis.score+"%";bar.append(fill);report.append(bar,el("div","",meta.analysis.missing+" referência(s) ausente(s) · "+meta.analysis.issues+" problema(s) · "+meta.analysis.assets+" assets"));card.append(report)}
   list.append(card);
  }
 }
 search.addEventListener("input",draw);cat.addEventListener("change",draw);sort.addEventListener("change",draw);draw();
 contentSearch.addEventListener("input",async()=>{const token=++searchToken,q=contentSearch.value.trim();contentResults.replaceChildren();if(q.length<2)return;contentResults.append(el("div","pi-empty","Pesquisando conteúdo…"));await new Promise(r=>setTimeout(r,90));if(token!==searchToken)return;const hits=[];for(const p of projects){for(const hit of scanText(p,q)){hits.push({...hit,projectId:p.id,projectName:p.name});if(hits.length>=80)break}if(hits.length>=80)break}if(token!==searchToken)return;contentResults.replaceChildren();if(!hits.length){contentResults.append(el("div","pi-empty","Nenhuma ocorrência encontrada."));return}for(const hit of hits){const b=el("button","pi-hit"),strong=el("b","",hit.projectName+" · "+hit.path+":"+hit.line),span=el("span","",hit.excerpt);b.append(strong,span);b.dataset.piAction="hit";b.dataset.projectId=hit.projectId;b.dataset.path=hit.path;contentResults.append(b)}});
}
function formatBytes(n){return n<1024?n+" B":n<1048576?(n/1024).toFixed(1)+" KB":(n/1048576).toFixed(1)+" MB"}
function metaEditor(p){
 const category=prompt("Categoria do projeto: "+CATEGORIES.join(", "),p.meta?.category||"Geral");if(category===null)return;
 const tags=prompt("Tags separadas por vírgula:",(p.meta?.tags||[]).join(", "));if(tags===null)return;
 const description=prompt("Descrição curta:",p.meta?.description||"");if(description===null)return;
 window.IosHtmlBridge.dispatch({type:"project/meta",id:p.id,meta:{...(p.meta||{}),category:CATEGORIES.includes(category.trim())?category.trim():"Geral",tags:tags.split(",").map(x=>x.trim()).filter(Boolean).slice(0,12),description},activity:"organized",label:"Metadados atualizados"});
 renderLibrary();
}
async function analyze(p){
 const engine=await import("./project-engine.js"),r=engine.analyzeProject(p.files||{}),score=health(r);
 const meta={...(p.meta||{}),analysis:{at:Date.now(),score,frameworks:r.frameworks,missing:r.missingReferenceCount,issues:r.issues.length,warnings:r.warnings.length,assets:r.counts.images+r.counts.fonts+r.counts.audio+r.counts.video+r.counts.models,entry:r.entry,runtime:r.runtime}};
 window.IosHtmlBridge.dispatch({type:"project/meta",id:p.id,meta,activity:"analyzed",label:"Análise estrutural executada"});
 renderLibrary();
}
document.addEventListener("click",e=>{
 const b=e.target.closest("[data-pi-action]");if(!b)return;
 const bridge=window.IosHtmlBridge,p=bridge?.getState().projects[b.dataset.projectId];if(!p)return;
 if(b.dataset.piAction==="open")bridge.openProject(p.id);
 if(b.dataset.piAction==="meta")metaEditor(p);
 if(b.dataset.piAction==="analyze")analyze(p).catch(err=>alert("Falha na análise: "+err.message));
 if(b.dataset.piAction==="hit")bridge.openFile(p.id,b.dataset.path);
});
const observer=new MutationObserver(()=>{const active=document.querySelector('[data-tab="saved"]')?.getAttribute("aria-current")==="page";if(active){if(!$("#pi-library"))renderLibrary()}else if($("#pi-library")){mounted=null}});
observer.observe(document.getElementById("view")||document.body,{childList:true,subtree:true});
window.IosHtmlProjectIntelligence={projectStats,health,scanText,render:renderLibrary};
window.IosHtmlAppReady?.then(()=>{if(document.querySelector('[data-tab="saved"]')?.getAttribute("aria-current")==="page")renderLibrary()});
