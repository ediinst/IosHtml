/* Diagnóstico derivado do algoritmo público de fixedContainerEdges do WebKit.
 * Verificador adaptado de https://github.com/rexdotsh/ios-pwa-top-blur (MIT).
 * Não altera o shell principal, armazenamento ou service worker.
 */
/* Adapted diagnostic implementation based on ios-pwa-top-blur.
 * Original project: https://github.com/rexdotsh/ios-pwa-top-blur
 * Copyright (c) 2026 rexdotsh — MIT License; see LICENSE at the original project.
 * Estimates WebKit fixedContainerEdges rules; it is not an iOS-native measurement.
 */
(() => {
  const $ = (id) => document.getElementById(id);
  const describe = (el) => {
    if (!el) return "(nenhum)";
    let s = el.tagName.toLowerCase();
    if (el.id) s += "#" + el.id;
    if (typeof el.className === "string" && el.className.trim()) s += "." + el.className.trim().split(/\\s+/).join(".");
    return s;
  };
  const color = (value) => {
    if (!value || value === "transparent") return null;
    const m = value.match(/^rgba?\\(\\s*([\\d.]+)[,\\s]+([\\d.]+)[,\\s]+([\\d.]+)(?:\\s*[,/]\\s*([\\d.]+%?))?\\s*\\)$/);
    if (!m) return value !== "rgba(0, 0, 0, 0)" ? value : null;
    const a = m[4] === undefined ? 1 : m[4].endsWith("%") ? parseFloat(m[4]) / 100 : parseFloat(m[4]);
    return a > 0 ? { r:+m[1], g:+m[2], b:+m[3], a } : null;
  };
  const inspect = () => {
    const root = document.documentElement;
    const x = root.clientWidth / 2, y = 4;
    const width = Math.min(root.clientWidth - 8, innerWidth);
    const height = Math.min(root.clientHeight - 8, innerHeight);
    const vv = visualViewport;
    const inconclusive = [];
    if ((vv && (vv.offsetTop < 0 || vv.pageTop < 0)) || scrollY < 0) inconclusive.push("Página puxada para baixo: WebKit pode manter a borda anterior.");
    if (vv && (Math.abs(vv.scale - 1) > .01 || vv.offsetTop || vv.offsetLeft)) inconclusive.push("VisualViewport deslocado/zoom; geometria aproximada.");
    if (root.scrollWidth > root.clientWidth + 1) inconclusive.push("Existe overflow horizontal; ponto pode não corresponder ao viewport simples.");
    const hitAt = (forcePointer) => {
      if (!forcePointer) return document.elementsFromPoint(x,y);
      const style = document.createElement("style");
      style.textContent = "*,*::before,*::after{pointer-events:auto!important}";
      (document.head || root).append(style);
      try { return document.elementsFromPoint(x,y); } finally { style.remove(); }
    };
    const isLayerRelevant = (el) => {
      for (let n=el; n && n!==root; n=n.parentElement) {
        const s=getComputedStyle(n);
        if (s.position==="fixed" || s.position==="sticky") return true;
        if (s.transform!=="none" || s.filter!=="none" || s.opacity!=="1" || s.overflowX!=="visible" || s.overflowY!=="visible") {
          const descendants=n.querySelectorAll("*");
          for (const d of descendants) { const p=getComputedStyle(d).position; if(p==="fixed"||p==="sticky") return true; }
        }
      }
      return el===root;
    };
    const hits = hitAt(false).filter(isLayerRelevant);
    const first = hits[0] || null;
    const steps = [];
    let candidate = null, backdrop = false;
    for(let el=first;el;el=el.parentElement){
      const s=getComputedStyle(el), r=el.getBoundingClientRect();
      const w=Math.ceil(r.right)-Math.floor(r.left), h=Math.ceil(r.bottom)-Math.floor(r.top);
      const ratio=Math.round(w/Math.max(1,width)*100);
      const bg=color(s.backgroundColor);
      const hasBg=!!bg || (s.backgroundImage && s.backgroundImage!=="none");
      const content=!!el.textContent?.trim() || [...el.children].some(n=>getComputedStyle(n).display!=="none");
      const fixed=s.position==="fixed"||s.position==="sticky";
      const visible=s.visibility!=="hidden" && s.visibility!=="collapse" && Number(s.opacity)>=.1;
      const enoughWidth=w>=width*.9, validHeight=h<height*1.05;
      const qualifies=fixed&&visible&&enoughWidth&&validHeight&&(hasBg||s.backdropFilter!=="none"||s.webkitBackdropFilter!=="none"||content);
      const bf=(s.backdropFilter&&s.backdropFilter!=="none")||(s.webkitBackdropFilter&&s.webkitBackdropFilter!=="none");
      if(bf) backdrop=true;
      let reason="não é fixed/sticky";
      if(fixed) reason=!visible?"invisível/opacidade < 0,1":!enoughWidth?"largura inferior a 90%":!validHeight?"altura ≥105% do viewport":!hasBg&&!content&&!bf?"sem fundo/conteúdo": "candidato pelas regras geométricas";
      steps.push({el,label:describe(el),position:s.position,width:w,height:h,ratio,bg:s.backgroundColor,opacity:s.opacity,backdrop:bf,qualifies,reason});
      if(qualifies){candidate=el;break;}
    }
    const forced = hitAt(true).filter(isLayerRelevant)[0] || null;
    const meta=document.querySelector('meta[name="apple-mobile-web-app-status-bar-style"]')?.content?.trim() || "(ausente)";
    const lines=[];
    lines.push("VEREDITO DOM: "+(inconclusive.length?"INCONCLUSIVO":candidate?"CANDIDATO ENCONTRADO":"NENHUM CANDIDATO"));
    lines.push("Ponto WebKit estimado: ("+Math.round(x)+", 4) CSS px; largura de referência "+Math.round(width)+"px.");
    lines.push("Standalone: "+(navigator.standalone===true||matchMedia("(display-mode: standalone)").matches));
    lines.push("Meta status-bar servida agora: "+meta);
    lines.push("IMPORTANTE: a página não consegue ler o valor capturado pelo iOS quando o ícone PWA foi instalado.");
    lines.push("Hit-test principal: "+describe(first));
    lines.push("Hit-test com pointer-events forçado: "+describe(forced));
    lines.push("Candidato final: "+describe(candidate));
    if(candidate){
      const s=getComputedStyle(candidate);
      lines.push("Fundo calculado: "+s.backgroundColor+"; opacidade: "+s.opacity+"; posição: "+s.position+"; largura: "+Math.round(candidate.getBoundingClientRect().width)+"px.");
      if(backdrop) lines.push("ALERTA: backdrop-filter encontrado no caminho entre o hit e o candidato; a cor pode cair no caminho de amostragem.");
    }
    lines.push("");
    lines.push("CAMINHO DO HIT ATÉ O TOPO:");
    for(const st of steps) lines.push("• "+st.label+" | "+st.position+" | "+st.width+"×"+st.height+" | "+st.ratio+"% | fundo "+st.bg+" | "+st.reason);
    for(const item of inconclusive) lines.push("RESSALVA: "+item);
    lines.push("");
    lines.push("GEOMETRIA: screen "+screen.width+"×"+screen.height+"; inner "+innerWidth+"×"+innerHeight+"; client "+root.clientWidth+"×"+root.clientHeight+"; visualViewport "+(vv?vv.width+"×"+vv.height+" offsetTop="+vv.offsetTop+" scale="+vv.scale:"indisponível"));
    lines.push("Safe area: "+(()=>{const p=document.createElement("i");p.style.cssText="position:absolute;visibility:hidden;padding:env(safe-area-inset-top) env(safe-area-inset-bottom)";document.body.append(p);const s=getComputedStyle(p);const v=s.paddingTop+" / "+s.paddingBottom;p.remove();return v;})());
    lines.push("");
    lines.push("HISTÓRICO DO IosHtml: versões anteriores serviram apple-mobile-web-app-status-bar-style=black-translucent; o código atual serve default. O iOS pode preservar o estilo associado ao ícone já instalado. Esta página não consegue inspecionar esse estado interno.");
    lines.push("Limite: estimativa baseada no código público do WebKit, não prova o resultado do compositor nativo nem substitui Web Inspector.");
    const out=$("top-edge-report"); if(out) out.textContent=lines.join("\\n");
    return {candidate:describe(candidate),hit:describe(first),forced:describe(forced),meta,steps};
  };
  const panel=document.createElement("section");
  panel.className="panel"; panel.id="top-edge-inspection"; panel.style.cssText="margin-top:20px;white-space:normal";
  panel.innerHTML='<h2>Diagnóstico da borda superior</h2><pre id="top-edge-report" style="white-space:pre-wrap;overflow-wrap:anywhere;font:12px/1.45 ui-monospace,Menlo,monospace;margin:0"></pre>';
  (document.querySelector("main")||document.body).append(panel);
  const run=()=>{try{inspect()}catch(e){$("top-edge-report").textContent="Falha no diagnóstico: "+(e?.stack||e)}};
  run(); addEventListener("resize",run); visualViewport?.addEventListener("resize",run); addEventListener("scroll",run,{passive:true});
})();
