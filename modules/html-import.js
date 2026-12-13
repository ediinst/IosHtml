const DEFAULT_MAX_HTML_BYTES=50*1024*1024;
const HTML_EXTENSION=/\.html?$/i;
const HTML_CONTENT=/(?:<!doctype\s+html\b|<html\b|<(?:head|body|title|meta|script|style|div|main|section|article|header|footer|nav|p|h[1-6]|form|table|svg|canvas)\b)/i;
function basename(value){return String(value||"").trim().split(/[\\/]/).filter(Boolean).pop()||"index.html"}
async function readText(file){
 if(typeof file.text==="function")return await file.text();
 if(typeof file.arrayBuffer==="function")return new TextDecoder("utf-8").decode(await file.arrayBuffer());
 if(typeof FileReader!=="undefined")return await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(String(reader.result??""));reader.onerror=()=>reject(reader.error||new Error("Falha ao ler o arquivo."));reader.readAsText(file)});
 throw new Error("Este navegador não oferece leitura de arquivos compatível.");
}
export async function readHtmlFile(file,{maxBytes=DEFAULT_MAX_HTML_BYTES}={}){
 if(!file||typeof file!=="object")throw new Error("Nenhum arquivo foi selecionado.");
 const size=Number(file.size);if(!Number.isFinite(size)||size<0)throw new Error("Não foi possível identificar o tamanho do arquivo.");
 if(size>maxBytes)throw new Error("HTML acima do limite de "+Math.round(maxBytes/1048576)+" MB.");
 const originalName=basename(file.name),hasExtension=HTML_EXTENSION.test(originalName),mime=String(file.type||"").toLowerCase().split(";")[0].trim(),content=await readText(file);
 if(!hasExtension&&mime!=="text/html"&&mime!=="application/xhtml+xml"&&!HTML_CONTENT.test(content.replace(/^\uFEFF/,"").trimStart()))throw new Error("O arquivo selecionado não parece ser HTML. Selecione um arquivo .html ou .htm.");
 const path=hasExtension?originalName:"index.html",title=/<title\b[^>]*>([\s\S]{1,160}?)<\/title>/i.exec(content)?.[1]?.replace(/\s+/g," ").trim(),fallback=originalName.replace(/\.[^.]+$/,"").trim()||"Projeto HTML";
 return {path,content,projectName:(title||fallback).slice(0,120),size,originalName,mime};
}
export {DEFAULT_MAX_HTML_BYTES};