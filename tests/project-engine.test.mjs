import test from "node:test";
import assert from "node:assert/strict";
import { analyzeProject, normalizePath } from "../modules/project-engine.js";

test("normaliza caminhos relativos sem permitir traversal", () => {
  assert.equal(normalizePath("src\\components\\App.jsx"), "src/components/App.jsx");
  assert.equal(normalizePath("./src/index.html"), "src/index.html");
  assert.equal(normalizePath("../secret.txt"), null);
  assert.equal(normalizePath("/etc/passwd"), null);
  assert.equal(normalizePath("C:\\secret.txt"), null);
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
