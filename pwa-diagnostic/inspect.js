(() => {
  const panel = document.createElement("section");
  panel.className = "panel";
  panel.id = "top-edge-inspection";
  panel.style.cssText = "margin-top:20px;white-space:normal";
  panel.innerHTML = '<h2>Inspeção do topo (execução no aparelho)</h2><pre id="top-edge-report" style="white-space:pre-wrap;overflow-wrap:anywhere;font:12px/1.45 ui-monospace,Menlo,monospace;margin:0"></pre>';
  const main = document.querySelector("main");
  (main || document.body).appendChild(panel);
  const out = panel.querySelector("#top-edge-report");
  const describe = (el) => {
    if (!el) return "(nenhum)";
    let s = el.tagName.toLowerCase();
    if (el.id) s += "#" + el.id;
    if (typeof el.className === "string" && el.className.trim()) s += "." + el.className.trim().split(/\s+/).join(".");
    return s;
  };
  const inspect = () => {
    const x = Math.round(document.documentElement.clientWidth / 2);
    const y = 4;
    const hits = document.elementsFromPoint(x, y);
    const vw = Math.min(document.documentElement.clientWidth - 8, innerWidth);
    const vh = Math.min(document.documentElement.clientHeight - 8, innerHeight);
    const lines = [];
    lines.push("Ponto consultado: (" + x + ", " + y + ") CSS px");
    lines.push("Modo standalone: " + (navigator.standalone === true || matchMedia("(display-mode: standalone)").matches));
    lines.push("Service Worker controller: " + (navigator.serviceWorker?.controller?.scriptURL || "(nenhum nesta sessão)"));
    lines.push("Viewport: inner " + innerWidth + "x" + innerHeight + " | client " + document.documentElement.clientWidth + "x" + document.documentElement.clientHeight);
    lines.push("VisualViewport: " + (visualViewport ? visualViewport.width.toFixed(1) + "x" + visualViewport.height.toFixed(1) + " offsetTop=" + visualViewport.offsetTop.toFixed(1) + " scale=" + visualViewport.scale : "indisponível"));
    lines.push("Meta status bar atual: " + (document.querySelector('meta[name="apple-mobile-web-app-status-bar-style"]')?.content || "(ausente)"));
    lines.push("Primeiro filho do body: " + (document.body.firstChild ? "nodeType=" + document.body.firstChild.nodeType + " valor=" + JSON.stringify((document.body.firstChild.textContent || "").slice(0,80)) : "(vazio)"));
    lines.push("");
    lines.push("ELEMENTOS NO HIT-TEST (ordem superior → inferior):");
    if (!hits.length) lines.push("  nenhum");
    hits.slice(0, 8).forEach((el, i) => {
      const s = getComputedStyle(el), r = el.getBoundingClientRect();
      lines.push("  " + (i+1) + ". " + describe(el) + " | pos=" + s.position + " z=" + s.zIndex + " | rect=" + [r.x,r.y,r.width,r.height].map(n=>Math.round(n*10)/10).join(",") + " | bg=" + s.backgroundColor + " | opacity=" + s.opacity + " | backdrop=" + (s.backdropFilter || s.webkitBackdropFilter || "none"));
    });
    lines.push("");
    lines.push("ANCESTRAIS DO PRIMEIRO HIT:");
    let el = hits[0], depth = 0, candidate = null;
    while (el && depth < 12) {
      const s = getComputedStyle(el), r = el.getBoundingClientRect();
      const fixed = s.position === "fixed" || s.position === "sticky";
      const wide = r.width >= vw * 0.9;
      const visible = s.visibility !== "hidden" && Number(s.opacity) >= 0.1;
      const bg = s.backgroundColor !== "rgba(0, 0, 0, 0)" && s.backgroundColor !== "transparent";
      const heightOK = r.height < vh * 1.05;
      const qualifies = fixed && wide && visible && bg && heightOK;
      lines.push("  " + describe(el) + " | pos=" + s.position + " | largura=" + r.width.toFixed(1) + "/" + vw.toFixed(1) + " (" + Math.round(r.width/Math.max(1,vw)*100) + "%) | altura=" + r.height.toFixed(1) + " | bg=" + s.backgroundColor + " | opacity=" + s.opacity + " | backdrop=" + (s.backdropFilter || s.webkitBackdropFilter || "none") + " | " + (qualifies ? "CANDIDATO PROVÁVEL" : "não qualifica por esta checagem"));
      if (!candidate && qualifies) candidate = el;
      el = el.parentElement;
      depth++;
    }
    lines.push("");
    lines.push("ELEMENTOS FIXED/STICKY QUE COBREM O PONTO:");
    const covering = [...document.querySelectorAll("body *")].filter(node => {
      const s = getComputedStyle(node), r = node.getBoundingClientRect();
      return (s.position === "fixed" || s.position === "sticky") && r.left <= x && r.right > x && r.top <= y && r.bottom > y;
    });
    if (!covering.length) lines.push("  nenhum");
    covering.forEach(node => {
      const s = getComputedStyle(node), r = node.getBoundingClientRect();
      lines.push("  " + describe(node) + " | " + r.width.toFixed(1) + "x" + r.height.toFixed(1) + " | z=" + s.zIndex + " | bg=" + s.backgroundColor);
    });
    lines.push("");
    lines.push("RESULTADO ESTIMADO: " + (candidate ? describe(candidate) + " parece atender às regras básicas de largura/posição/cor." : "nenhum candidato básico encontrado; o desfoque pode permanecer."));
    lines.push("Limite: esta checagem não acessa o render tree interno nem o estado do shell iOS; não substitui inspeção Web Inspector.");
    out.textContent = lines.join("\n");
  };
  inspect();
  addEventListener("resize", inspect);
  visualViewport?.addEventListener("resize", inspect);
  addEventListener("scroll", inspect, {passive:true});
  addEventListener("topedgechange", inspect);
})();