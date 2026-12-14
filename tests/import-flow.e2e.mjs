import test from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium, webkit } from "playwright";
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const types={".html":"text/html; charset=utf-8",".js":"text/javascript; charset=utf-8",".mjs":"text/javascript; charset=utf-8",".css":"text/css",".json":"application/json",".webmanifest":"application/manifest+json",".png":"image/png"};
async function startServer(){
 const server=http.createServer(async(req,res)=>{try{const pathname=decodeURIComponent(new URL(req.url,"http://localhost").pathname),relative=pathname==="/"?"index.html":pathname.replace(/^\/+/,""),file=path.resolve(root,relative);if(!file.startsWith(root+path.sep)&&file!==path.join(root,"index.html"))throw new Error("bad path");const body=await readFile(file);res.writeHead(200,{"content-type":types[path.extname(file)]||"application/octet-stream","cache-control":"no-store"});res.end(body)}catch{res.writeHead(404);res.end("not found")}});
 await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));return {server,url:"http://127.0.0.1:"+server.address().port};
}
for(const [name,engine] of [["Chromium",chromium],["WebKit",webkit]]){
 test(name+" HTML import accepts generic MIME, creates project, and permits same-file retry",async()=>{
  const {server,url}=await startServer(),browser=await engine.launch({headless:true}),context=await browser.newContext({serviceWorkers:"block"}),page=await context.newPage(),pageErrors=[];page.on("pageerror",e=>pageErrors.push(e.message));page.on("console",m=>{if(m.type()==="error")pageErrors.push(m.text())});page.on("requestfailed",r=>pageErrors.push("REQUEST "+r.url()+" "+r.failure()?.errorText));
  try{
   await page.goto(url,{waitUntil:"domcontentloaded"});await page.waitForFunction(()=>window.IosHtmlAppReady instanceof Promise);await page.evaluate(()=>window.IosHtmlAppReady);
   let choose=page.waitForEvent("filechooser");await page.locator('[data-action="importHtml"]').click();let picker=await choose;await page.evaluate(()=>{window.__fileChanges=[];document.querySelector("#fHtml").addEventListener("change",e=>window.__fileChanges.push({count:e.target.files.length,name:e.target.files[0]?.name}),true)});
   await picker.setFiles({name:"Projeto.HTML",mimeType:"application/octet-stream",buffer:Buffer.from("<!doctype html><html><head><title>Projeto Importado</title></head><body><h1>OK</h1></body></html>")});
   await page.waitForFunction(()=>document.querySelector(".ipe-dialog")||document.querySelector(".notice"),null,{timeout:10000});const diagnostic=await page.evaluate(()=>({dialog:!!document.querySelector(".ipe-dialog"),notice:document.querySelector(".notice")?.innerText,files:document.querySelector("#fHtml")?.files?.length,active:window.IosHtmlBridge?.getActiveProject()?.name,changes:window.__fileChanges}));assert.ok(diagnostic.dialog,JSON.stringify({diagnostic,pageErrors}));assert.match(await page.locator(".ipe-dialog").innerText(),/Projeto Importado/);
   await page.getByRole("button",{name:"Aceitar projeto"}).click();await page.waitForFunction(()=>window.IosHtmlBridge.getActiveProject()?.name==="Projeto Importado");
   const imported=await page.evaluate(()=>{const p=window.IosHtmlBridge.getActiveProject();return {name:p.name,entry:p.entry,files:Object.keys(p.files),content:p.files[p.entry]?.content,input:document.querySelector("#fHtml").value}});
   assert.equal(imported.entry,"Projeto.HTML");assert.deepEqual(imported.files,["Projeto.HTML"]);assert.match(imported.content,/<h1>OK<\/h1>/);assert.equal(imported.input,"");const changeEvents=await page.evaluate(()=>window.__fileChanges);assert.equal(changeEvents.length,1);assert.equal(changeEvents[0].name,"Projeto.HTML");
   choose=page.waitForEvent("filechooser");await page.locator('[data-tab="home"]').click();await page.locator('[data-action="importHtml"]').click();picker=await choose;
   await picker.setFiles({name:"nao-html.txt",mimeType:"text/plain",buffer:Buffer.from("texto simples")});await page.getByText(/não parece ser HTML/i).waitFor();assert.equal(await page.locator("#fHtml").inputValue(),"");
   choose=page.waitForEvent("filechooser");await page.locator('[data-action="importHtml"]').click();picker=await choose;
   await picker.setFiles({name:"Projeto.HTML",mimeType:"application/octet-stream",buffer:Buffer.from("<html><title>Projeto Importado</title><body>segunda importação</body></html>")});
   await page.locator('[role="dialog"] #ipe-title').waitFor();await page.getByRole("button",{name:"Cancelar"}).click();
   choose=page.waitForEvent("filechooser");await page.locator('[data-action="importHtml"]').click();picker=await choose;
   await picker.setFiles({name:"Projeto.HTML",mimeType:"application/octet-stream",buffer:Buffer.from("<html><title>Projeto Importado</title><body>segunda importação</body></html>")});
   await page.locator('[role="dialog"] #ipe-title').waitFor();await page.getByRole("button",{name:"Aceitar projeto"}).click();
   await page.waitForFunction(()=>Object.values(window.IosHtmlBridge.getState().projects).filter(p=>p.name==="Projeto Importado").length===2);await page.locator('[data-tab="saved"]').click();await page.locator("#pi-library").waitFor();await page.locator('[data-tab="tools"]').click();await page.locator("#pi-graph").waitFor();assert.deepEqual(pageErrors,[]);
  }finally{await browser.close();await new Promise(resolve=>server.close(resolve))}
 });
}
test("browser backup round-trip preserves metadata and local file history",async()=>{
 const {server,url}=await startServer(),browser=await chromium.launch({headless:true}),context=await browser.newContext({serviceWorkers:"block"}),page=await context.newPage();
 try{
  await page.goto(url,{waitUntil:"domcontentloaded"});await page.waitForFunction(()=>window.IosHtmlAppReady instanceof Promise);await page.evaluate(()=>window.IosHtmlAppReady);
  await page.evaluate(async()=>{window.IosHtmlBridge.dispatch({type:"project/create",id:"backup-test",name:"Backup Test"});window.IosHtmlBridge.dispatch({type:"file/write",projectId:"backup-test",path:"index.html",content:"<html><body>atual</body></html>"});window.IosHtmlBridge.dispatch({type:"project/setEntry",id:"backup-test",path:"index.html"});window.IosHtmlBridge.dispatch({type:"project/meta",id:"backup-test",meta:{category:"Jogo",tags:["tag-a"],description:"Descrição preservada",analysis:{score:91}}});await window.IosHtmlBridge.saveVersion("backup-test","index.html","<html><body>versão anterior</body></html>")});
  const bytes=await page.evaluate(async()=>Array.from(await window.IosHtmlBridge.exportBackup()));await page.evaluate(async data=>window.IosHtmlBridge.restoreBackup(new Uint8Array(data)),bytes);
  const restored=await page.evaluate(()=>Object.values(window.IosHtmlBridge.getState().projects).find(p=>p.id!=="backup-test"&&p.name==="Backup Test"));
  assert.equal(restored.meta.category,"Jogo");assert.deepEqual(restored.meta.tags,["tag-a"]);assert.equal(restored.meta.description,"Descrição preservada");assert.equal(restored.meta.analysis.score,91);
  const versions=await page.evaluate(async id=>window.IosHtmlBridge.getVersions(id,"index.html"),restored.id);assert.equal(versions.length,1);assert.equal(versions[0].content,"<html><body>versão anterior</body></html>");
 }finally{await browser.close();await new Promise(resolve=>server.close(resolve))}
});

test("cancelling dependency-protected file deletion keeps the file and editor state",async()=>{
 const {server,url}=await startServer(),browser=await chromium.launch({headless:true}),context=await browser.newContext({serviceWorkers:"block"}),page=await context.newPage();
 try{
  await page.goto(url,{waitUntil:"domcontentloaded"});await page.waitForFunction(()=>window.IosHtmlAppReady instanceof Promise);await page.evaluate(()=>window.IosHtmlAppReady);
  await page.evaluate(()=>{const b=window.IosHtmlBridge;b.dispatch({type:"project/create",id:"delete-protection",name:"Delete Protection"});b.dispatch({type:"file/write",projectId:"delete-protection",path:"index.html",content:'<html><script src="./app.js"></script></html>'});b.dispatch({type:"file/write",projectId:"delete-protection",path:"app.js",content:"console.log('keep me')"});b.dispatch({type:"project/setEntry",id:"delete-protection",path:"index.html"});b.openFile("delete-protection","app.js")});
  const remove=page.locator('[data-action="deleteFile"]');await remove.waitFor();await remove.click();page.once("dialog",dialog=>dialog.dismiss());await remove.click();
  const state=await page.evaluate(()=>({file:window.IosHtmlBridge.getActiveProject()?.files["app.js"]?.content,active:window.IosHtmlBridge.getActiveProject()?.name}));
  assert.equal(state.file,"console.log('keep me')");assert.equal(state.active,"Delete Protection");await page.waitForFunction(()=>document.querySelector('[data-action="deleteFile"]')?.textContent?.trim()==="Excluir arquivo");assert.equal(await remove.innerText(),"Excluir arquivo");assert.doesNotMatch(await page.locator("#view").innerText(),/Arquivo excluído/);
 }finally{await browser.close();await new Promise(resolve=>server.close(resolve))}
});

for(const [name,engine] of [["Chromium",chromium],["WebKit",webkit]]){test(name+" isolated preview resolves local ES modules and import maps",async()=>{const {server,url}=await startServer(),browser=await engine.launch({headless:true}),context=await browser.newContext({serviceWorkers:"block"}),page=await context.newPage(),errors=[];page.on("pageerror",error=>errors.push(error.message));try{await page.goto(url,{waitUntil:"domcontentloaded"});await page.waitForFunction(()=>window.IosHtmlAppReady instanceof Promise);await page.evaluate(()=>window.IosHtmlAppReady);await page.evaluate(()=>{const b=window.IosHtmlBridge,id="module-preview-test";b.dispatch({type:"project/create",id,name:"Module Preview"});const files={"index.html":'<html><head><script type="importmap">{"imports":{"three":"./vendor/three.js"}}</script></head><body><div id="status">waiting</div><script type="module" src="./src/main.js"></script></body></html>',"src/main.js":'import {label} from "./nested/label.js"; import * as THREE from "three"; document.getElementById("status").textContent=label+THREE.REVISION;',"src/nested/label.js":'export const label="local-module:";',"vendor/three.js":'export const REVISION="170";'};for(const [path,content] of Object.entries(files))b.dispatch({type:"file/write",projectId:id,path,content});b.dispatch({type:"project/setEntry",id,path:"index.html"});b.openProject(id)});await page.locator('[data-tab="preview"]').click();const frame=page.frameLocator("#pv");await frame.locator("#status").waitFor({state:"visible",timeout:15000});await page.waitForTimeout(250);assert.equal(await frame.locator("#status").innerText(),"local-module:170");assert.deepEqual(errors,[])}finally{await browser.close();await new Promise(resolve=>server.close(resolve))}})}
