import test from "node:test";
import assert from "node:assert/strict";
import { analyzeProject, normalizePath, normalizeFolderFiles } from "../modules/project-engine.js";

test("normaliza caminhos relativos sem permitir traversal", () => {
  assert.equal(normalizePath("src\\components\\App.jsx"), "src/components/App.jsx");
  assert.equal(normalizePath("./src/index.html"), "src/index.html");
  assert.equal(normalizePath("../secret.txt"), null);
  assert.equal(normalizePath("/etc/passwd"), null);
  assert.equal(normalizePath("C:\secret.txt"), null);
});

test("identifica stack Vite/React e scripts de build", () => {
  const report = analyzeProject({
    "package.json": { encoding: "utf8", content: JSON.stringify({ name: "demo", scripts: { dev: "vite", build: "vite build" }, dependencies: { react: "^18", vite: "^5" } }) },
    "index.html": { encoding: "utf8", content: '<div id="root"></div><script type="module" src="/src/main.jsx"></script>' },
    "src/main.jsx": { encoding: "utf8", content: 'import App from "./App.jsx";' },
    "src/App.jsx": { encoding: "utf8", content: "export default function App(){return null}" }
  });
  assert.deepEqual(report.frameworks.sort(), ["React", "Vite"]);
  assert.equal(report.entry, "index.html");
  assert.equal(report.runtime, "build/framework");
  assert.equal(report.package.scripts.build, "vite build");
  assert.equal(report.missingReferenceCount, 0);
});

test("detecta referência local ausente em HTML", () => {
  const report = analyzeProject({
    "index.html": { encoding: "utf8", content: '<img src="./assets/missing.png"><script src="./app.js"></script>' },
    "app.js": { encoding: "utf8", content: "console.log('ok')" }
  });
  assert.equal(report.missingReferenceCount, 1);
  assert.equal(report.missingReferences[0].ref, "./assets/missing.png");
});

test("classifica assets de mídia e modelos 3D", () => {
  const report = analyzeProject({
    "public/hero.webp": { encoding: "base64", content: "AAAA" },
    "public/model.glb": { encoding: "base64", content: "AAAA" },
    "public/brand.woff2": { encoding: "base64", content: "AAAA" },
    "public/intro.mp4": { encoding: "base64", content: "AAAA" }
  });
  assert.equal(report.counts.images, 1);
  assert.equal(report.counts.models, 1);
  assert.equal(report.counts.fonts, 1);
  assert.equal(report.counts.video, 1);
});

test("sinaliza arquivos potencialmente sensíveis", () => {
  const report = analyzeProject({
    ".env.production": { encoding: "utf8", content: "API_KEY=not-a-real-secret" },
    "index.html": { encoding: "utf8", content: "<h1>Demo</h1>" }
  });
  assert.equal(report.security.sensitiveFiles, 1);
  assert.ok(report.warnings.some(x => x.code === "sensitive-file"));
});

test("rejeita colisões de caminhos sem diferenciar caixa", () => {
  const report = analyzeProject({
    "Assets/logo.png": { encoding: "base64", content: "AAAA" },
    "assets/Logo.png": { encoding: "base64", content: "BBBB" }
  });
  assert.ok(report.issues.some(x => x.code === "case-collision"));
});

test("identifica package.json inválido sem descartar arquivos", () => {
  const report = analyzeProject({
    "package.json": { encoding: "utf8", content: "{" },
    "index.html": { encoding: "utf8", content: "<h1>Projeto</h1>" }
  });
  assert.ok(report.issues.some(x => x.code === "package-json"));
  assert.equal(report.counts.files, 2);
});


test("detecta srcset, @import CSS e imports laterais de módulos", () => {
  const report = analyzeProject({
    "index.html": { encoding: "utf8", content: '<img srcset="./img/a.webp 1x, ./img/b.webp 2x"><link rel="stylesheet" href="./css/site.css">' },
    "css/site.css": { encoding: "utf8", content: '@import url("../css/theme.css"); .hero{background:url("../img/a.webp")}' },
    "js/main.js": { encoding: "utf8", content: 'import "./modules/start.js"; import App from "./App.js";' },
    "img/a.webp": { encoding: "base64", content: "AAAA" },
    "img/b.webp": { encoding: "base64", content: "AAAA" },
    "css/theme.css": { encoding: "utf8", content: ":root{}" },
    "img/other.webp": { encoding: "base64", content: "AAAA" },
    "js/modules/start.js": { encoding: "utf8", content: "console.log('start')" },
    "js/App.js": { encoding: "utf8", content: "export default {}" }
  });
  assert.equal(report.missingReferenceCount, 0);
});

test("normaliza pasta com raiz, aceita seleção sem webkitRelativePath e rejeita colisões", () => {
  const a = { name: "index.html", size: 20, webkitRelativePath: "site/index.html" };
  const b = { name: "app.js", size: 10, webkitRelativePath: "site/src/app.js" };
  const c = { name: "style.css", size: 5 };
  const d = { name: "APP.js", size: 10, webkitRelativePath: "site/src/APP.js" };
  const result = normalizeFolderFiles([a,b,c,d]);
  assert.deepEqual(Object.keys(result.files).sort(), ["index.html","src/app.js","style.css"]);
  assert.equal(result.sources.get("index.html"), a);
  assert.equal(result.sources.get("src/app.js"), b);
  assert.equal(result.rejected.length, 1);
});

test("rejeita traversal vindo de caminho relativo de pasta", () => {
  const result = normalizeFolderFiles([{ name: "bad.js", size: 1, webkitRelativePath: "site/../bad.js" }]);
  assert.equal(Object.keys(result.files).length, 0);
  assert.equal(result.rejected.length, 1);
});

import { readFileSync, existsSync } from "node:fs";
import vm from "node:vm";

test("shell de importação compila e não mantém diagnóstico de viewport", () => {
  const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  const inline = [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)]
    .filter(match => !/type=["\']importmap["\']/i.test(match[0])).map(match => match[1]).filter(source => source.trim());
  assert.ok(inline.length > 0, "script principal encontrado");
  for (const source of inline) assert.doesNotThrow(() => new vm.Script(source));
  assert.doesNotMatch(html, /viewportDiagnostic|viewportRefresh|viewportCopy|Diagnóstico da tela/i);
  assert.equal(existsSync(new URL("../pwa-diagnostic", import.meta.url)), false);
});

test("fluxo comum usa a importação revisada e evita render intermediário", () => {
  const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  assert.match(html, /P\.projectId=r;P\.file=null;P\.draft=null;P\.dirty=!1/);
  assert.match(html, /P\.quiet=!0[\s\S]*?ct\.dispatch/);
  assert.match(html, /engine\.reviewImport\(\{name:i,report\}\)/);
  assert.match(html, /window\.IosHtmlBridge\.importProject\(i,t,selected\.primary\)/);
  assert.match(html, /window\.IosHtmlAdvanced\?\.importZip/);
});

test("ZIP avançado informa progresso e permite cancelar antes de criar projeto", () => {
  const source = readFileSync(new URL("../modules/advanced-workspace.js", import.meta.url), "utf8");
  assert.match(source, /S\.cancelImport/);
  assert.match(source, /Cancelar importação/);
  assert.match(source, /Importação cancelada; nenhum projeto foi criado/);
});

test("preview local reescreve srcset, fontes de mídia e imports CSS", () => {
  const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  assert.match(html, /rewriteSet/);
  assert.match(html, /i\.startsWith\("\/"\)\?\[\]:\[\.\.\.t\.split\("\/"\)\.slice\(0,-1\)\]/);
  assert.match(html, /@import/);
  assert.match(html, /source\|video\|audio/);
  assert.match(html, /model\/gltf-binary/);
});

test("explorador de arquivos filtra caminhos sem reconstruir a tela inteira", () => {
  const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  assert.match(html, /id="fileSearch"/);
  assert.match(html, /id="fileTree"/);
  assert.match(html, /P\.fileQuery=t\.target\.value/);
  assert.match(html, /paths=Object\.keys\(t\)\.filter/);
});

import { projectStats, health, scanText, scanTextAsync } from "../modules/project-intelligence-core.js";
test("project intelligence calcula inventário, pesquisa textual e saúde sem alterar arquivos", () => {
  const project = { files: {
    "index.html": { encoding: "utf8", content: "<h1>Projeto alfa</h1><script src='app.js'></script>" },
    "app.js": { encoding: "utf8", content: "const title = 'Projeto alfa';" },
    "asset.png": { encoding: "base64", content: "AAAA" }
  }};
  const before = JSON.stringify(project);
  const stats = projectStats(project);
  assert.equal(stats.files, 3);
  assert.equal(stats.binary, 1);
  assert.equal(scanText(project, "projeto").length, 2);
  assert.ok(health({issues:[],missingReferenceCount:0,warnings:[]}) === 100);
  assert.equal(JSON.stringify(project), before);
});

test("busca textual assíncrona permite cancelamento e limita resultados", async () => {
  const project = { files: Object.fromEntries(Array.from({length:250},(_,i)=>["src/file"+i+".js",{encoding:"utf8",content:"const value = 'needle';"}])) };
  const cancelled = await scanTextAsync(project,"needle",{shouldCancel:()=>true});
  assert.deepEqual(cancelled,[]);
  const hits = await scanTextAsync(project,"needle");
  assert.equal(hits.length,80);
});

test("file tree uses bounded pagination and type filters", () => {
  const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  assert.match(html, /fileLimit:250/);
  assert.match(html, /data-tree-more/);
  assert.match(html, /id="fileType"/);
  assert.match(html, /P\.fileLimit\+=250/);
});

test("project intelligence UI includes local asset catalog, recent activity, and dependency graph", () => {
  const moduleSource = readFileSync(new URL("../modules/project-intelligence.js", import.meta.url), "utf8");
  const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  assert.match(moduleSource, /Biblioteca de assets/);
  assert.match(moduleSource, /Atividade recente/);
  assert.match(moduleSource, /Grafo de dependências/);
  assert.match(html, /Arquivo salvo:/);
});

test("manual file history is bounded, local, and permanent purge requires confirmation", () => {
  const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  assert.match(html, /slice\(0,5\)/);
  assert.match(html, /256 KB/);
  assert.match(html, /getVersions:async/);
  assert.match(html, /saveVersion:async/);
  assert.match(html, /confirm\("Excluir permanentemente o projeto/);
  assert.match(html, /key\.startsWith\("v:"\+s\+":"\)/);
});

import { readHtmlFile } from "../modules/html-import.js";
test("HTML import accepts extension even when iOS reports an octet-stream MIME", async () => {
  const file = { name: "Minha Página.HTML", type: "application/octet-stream", size: 35, text: async () => "<!doctype html><title>Teste</title>" };
  const result = await readHtmlFile(file);
  assert.equal(result.path, "Minha Página.HTML");
  assert.equal(result.projectName, "Teste");
  assert.match(result.content, /doctype html/i);
});
test("HTML import recognizes HTML content when extension and MIME are missing", async () => {
  const file = { name: "documento.bin", type: "application/octet-stream", size: 28, text: async () => "<html><body>conteúdo</body></html>" };
  const result = await readHtmlFile(file);
  assert.equal(result.path, "index.html");
});
test("HTML import rejects unrelated files with an actionable message", async () => {
  const file = { name: "not-html.txt", type: "text/plain", size: 9, text: async () => "just text" };
  await assert.rejects(readHtmlFile(file), /não parece ser HTML/i);
});
test("HTML import enforces size before reading", async () => {
  let read = false;
  const file = { name: "large.html", size: 100, text: async () => { read = true; return "<html/>"; } };
  await assert.rejects(readHtmlFile(file, { maxBytes: 10 }), /acima do limite/i);
  assert.equal(read, false);
});
test("async content search reports real line numbers and normalized excerpts", async () => {
  const project = { files: { "index.html": { encoding: "utf8", content: "linha 1\nALVO\nlinha 3" } } };
  const hits = await scanTextAsync(project, "alvo");
  assert.equal(hits.length, 1);
  assert.equal(hits[0].line, 2);
  assert.equal(hits[0].excerpt, "linha 1 ALVO linha 3");
});
test("asset catalog no longer truncates its source inventory at 500 entries", () => {
  const source = readFileSync(new URL("../modules/project-intelligence.js", import.meta.url), "utf8");
  assert.doesNotMatch(source, /assetRows=projects\.flatMap\([\s\S]{0,1200}\.slice\(0,500\)/);
  assert.match(source, /Mostrar mais assets/);
});
test("HTML import clears file input before asynchronous processing and permits MIME fallback", () => {
  const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  assert.match(html, /else if\(e==="fHtml"\)\{const file=t\.target\.files\?\.\[0\];t\.target\.value="";if\(file\)await la\(file\)\}/);
  assert.match(html, /accept="\.html,\.htm,text\/html,application\/xhtml\+xml,\*\/\*"/);
});
test("backup format v2 stores metadata and file histories while retaining v1 compatibility", () => {
  const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  assert.match(html, /format:vr,version:2/);
  assert.match(html, /historyPath/);
  assert.match(html, /\[1,2\]\.includes\(manifest\.version\)/);
  assert.match(html, /backup-restore/);
});
test("rename and delete warn when static local references point to the file", () => {
  const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  assert.match(html, /Renomear não reescreve automaticamente essas referências/);
  assert.match(html, /Excluí-lo pode quebrar o projeto/);
});

test("storage preflight helper has a unique name, separate from Acorn's qi helper", () => {
  const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  assert.match(html, /async function checkStorageSpace\(t,e="importação"\)/);
  assert.match(html, /await checkStorageSpace\(file\.size,"importação HTML"\)/);
  assert.equal((html.match(/await checkStorageSpace\(/g) || []).length, 4);
  assert.doesNotMatch(html, /async function qi\(t,e="importação"\)/);
});
test("project intelligence module owns its DOM query and element helpers", () => {
  const source = readFileSync(new URL("../modules/project-intelligence.js", import.meta.url), "utf8");
  assert.match(source, /const \$\s*=\s*selector\s*=>\s*document\.querySelector\(selector\)/);
  assert.match(source, /const el\s*=/);
});

test("service worker precaches the HTML importer under a fresh shell version", () => {
  const sw = readFileSync(new URL("../sw.js", import.meta.url), "utf8");
  assert.match(sw, /ioshtml-shell-v32/);
  assert.match(sw, /\.\/modules\/cloud-repository\.js/);
  assert.match(sw, /"\.\/modules\/html-import\.js"/);
});

test("every declared primary action has a delegated click-handler branch", () => {
  const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  const handler = html.slice(html.indexOf('document.addEventListener("click"'), html.indexOf("function ga("));
  const actions = [...new Set([...html.matchAll(/data-action=["']([^"']+)["']/g)].map(match => match[1]))];
  const missing = actions.filter(action => !handler.includes('p==="' + action + '"'));
  assert.deepEqual(missing, []);
});
test("advanced and project-intelligence actions have module handlers", () => {
  const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  const advanced = readFileSync(new URL("../modules/advanced-workspace.js", import.meta.url), "utf8");
  const intelligence = readFileSync(new URL("../modules/project-intelligence.js", import.meta.url), "utf8");
  for (const action of ["dexie-migrate", "dexie-rollback"]) assert.ok(html.includes('data-advanced-action="' + action + '"'));
  for (const action of ["dexie-migrate", "dexie-rollback", "zip", "sandpack"]) assert.ok(advanced.includes('"' + action + '"'));
  for (const action of ["open", "meta", "analyze", "hit", "asset"]) assert.ok(intelligence.includes('b.dataset.piAction==="'+action+'"'));
});
test("cancelled dependency warning disarms the delete button without deleting the file", () => {
  const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  assert.match(html, /if\(refs\.length&&!confirm\([\s\S]{0,300}P\.confirm=null;wt\(\);return\}/);
});

import { buildModuleGraph as buildPreviewModuleGraph } from "../modules/preview-runtime.js";
test("preview module runtime resolves local modules and keeps the iframe isolated",()=>{const files={"index.html":{encoding:"utf8",content:'<script type="importmap">{"imports":{"three":"./vendor/three.js"}}</script>'},"src/main.js":{encoding:"utf8",content:'import {value} from "./value.js"; import * as THREE from "three";'},"src/value.js":{encoding:"utf8",content:'export const value=1;'},"vendor/three.js":{encoding:"utf8",content:'export const REVISION="170";'}};const graph=buildPreviewModuleGraph(files,"index.html",["src/main.js"]);assert.equal(Object.keys(graph.modules).length,3);assert.match(graph.modules["src/main.js"],/__IOSHTML_MODULE:vendor\/three\.js__/)});

test("external script permission only preserves real remote URLs and does not log them as blocked",()=>{const html=readFileSync(new URL("../index.html",import.meta.url),"utf8");assert.ok(html.includes("if(r&&/^(?:https?:)?\\/\\//i.test(ref))return tag;"));assert.ok(html.includes("return r&&/^(?:https?:)?\\/\\//i.test(ref)?tag:"));});
