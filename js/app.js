(() => {
"use strict";
const $ = s => document.querySelector(s);
const viewport = $("#viewport"), world = $("#world"), svg = $("#edges");
const panel = $("#panel"), pBody = $("#pBody"), pop = $("#pop");
const SVGNS = "http://www.w3.org/2000/svg";
const STATIC = /static/.test(location.search);   // ?static desactiva animaciones (capturas)
const MQ = matchMedia("(max-width: 760px)");      // celular: mapa vertical con scroll nativo
let MOBILE = MQ.matches;
const M_TOP = 72;                                  // desplazamiento del mapa bajo la barra superior (celular)

/* ================= Model ================= */
const N = {};                 // id -> record
const nodeThemes = {};        // id -> [theme]
THEMES.forEach(t => t.chain.forEach(id => (nodeThemes[id] ||= []).push(t)));
const expanded = new Set();
let selected = null, activeTheme = null;

function el(tag, cls, html){ const e=document.createElement(tag); if(cls) e.className=cls; if(html!=null) e.innerHTML=html; return e; }
function rec(id, type, elm, extra){ N[id] = Object.assign({id,type,el:elm,x:0,y:0,o:1,s:1,tx:0,ty:0,to:1,ts:1,w:0,h:0}, extra); world.appendChild(elm); return N[id]; }

/* Root */
const rootEl = el("div","node root",`
  <div class="r-kicker">Grupo 2 · Investigación</div>
  <div class="r-title">${CENTER.label}</div>
  <div class="r-sub">${CENTER.sub}</div>
  <div class="r-dots">${QUESTIONS.map(q=>`<i style="background:${q.color}"></i>`).join("")}</div>`);
rec("root","root",rootEl);
rootEl.addEventListener("click", e => { if(moved) return; select("root"); });

/* Questions + children */
QUESTIONS.forEach(q => {
  const qe = el("div","node q",`
    <div class="q-num">P${q.n}</div>
    <div class="q-body"><div class="q-label">${q.label}</div><div class="q-verdict">${q.verdict}</div></div>
    <div class="q-toggle"><span>+</span></div>`);
  qe.style.setProperty("--c", q.color);
  rec(q.id,"q",qe,{data:q, side: q.side==="right"?1:-1});
  qe.addEventListener("click", e => { if(moved) return;
    if(MOBILE){                                     // 1er toque despliega; 2º abre el resumen; "+" pliega
      const open = expanded.has(q.id);
      if(e.target.closest(".q-toggle") || !open) toggle(q.id, !open); else select(q.id);
      return;
    }
    if(expanded.has(q.id) && selected===q.id){ toggle(q.id,false); }
    else { toggle(q.id,true); select(q.id); }
  });
  q.children.forEach(c => {
    const th = nodeThemes[c.id] || [];
    const ce = el("div","node c"+(c.readings?" readings":""),`
      <div class="c-label">${c.label}</div>
      <div class="c-desc">${c.desc||c.hint}</div>
      <div class="c-foot">${th.map(t=>`<i title="${t.label}" style="background:${t.color}"></i>`).join("")}
        ${c.readings?'<span class="tag">Lecturas de clase</span>':''}</div>`);
    ce.style.setProperty("--c", q.color);
    rec(c.id,"c",ce,{data:c, q, parent:q.id, o:0, to:0, s:.6, ts:.6});
    ce.addEventListener("click", () => { if(moved) return; select(c.id); });
    ce.addEventListener("mouseenter", () => hoverNode(c.id,true));
    ce.addEventListener("mouseleave", () => hoverNode(c.id,false));
  });
});

/* Edges */
function path(cls, color){ const p=document.createElementNS(SVGNS,"path"); p.setAttribute("class",cls); p.setAttribute("stroke",color); svg.appendChild(p); return p; }
const E_ROOT = QUESTIONS.map(q => ({q, p: path("e-root", q.color)}));
const E_CHILD = [];
QUESTIONS.forEach(q => q.children.forEach(c => E_CHILD.push({q, c, p: path("e-child", q.color)})));
const E_THEME = [];
THEMES.forEach(t => { for(let i=0;i<t.chain.length-1;i++){ const p=path("e-theme", t.color); p.dataset.t=t.id; E_THEME.push({t,a:t.chain[i],b:t.chain[i+1],p}); } });


/* ================= Layout ================= */
const ROOT_GAP = 120, CHILD_GAP = 70, V_GAP = 14, BLOCK_GAP = 44;
function measure(){ Object.values(N).forEach(n => { n.w = n.el.offsetWidth; n.h = n.el.offsetHeight; }); }

function layoutMobile(){
  const R = N.root; R.tx=0; R.ty=R.h/2;
  let y = R.h + 26;
  QUESTIONS.forEach(q => {
    const Q = N[q.id], open = expanded.has(q.id);
    Q.el.classList.toggle("open", open);
    Q.h = Q.el.offsetHeight;                        // abierta crece ("Toca otra vez…"): medir de nuevo
    Q.tx = 0; Q.ty = y + Q.h/2; y += Q.h;
    if(open) y += 12;
    q.children.forEach(c => { const k = N[c.id];
      if(open){ k.tx = (Q.w - k.w)/2; k.ty = y + k.h/2; y += k.h + 10; k.to = 1; k.ts = 1; }
      else { k.tx = Q.tx; k.ty = Q.ty; k.to = 0; k.ts = .6; }
    });
    y += open ? 22 : 16;
  });
  world.style.height = (y + M_TOP + 60) + "px";
}
function layout(){
  document.body.classList.toggle("has-open", expanded.size > 0);   // celular: botón + / − según el estado
  if(MOBILE) return layoutMobile();
  const R = N.root; R.tx=0; R.ty=0;
  [1,-1].forEach(side => {
    let qs = QUESTIONS.filter(q => (q.side==="right"?1:-1)===side);
    if(side===-1) qs = qs.slice().reverse();               // izquierda: P5 arriba, P4 abajo
    const blocks = qs.map(q => {
      const kids = q.children.map(c => N[c.id]);
      const kh = expanded.has(q.id) ? kids.reduce((a,k)=>a+k.h,0) + V_GAP*(kids.length-1) : 0;
      return {q, kids, h: Math.max(N[q.id].h, kh), kh};
    });
    const total = blocks.reduce((a,b)=>a+b.h,0) + BLOCK_GAP*(blocks.length-1);
    let y = -total/2;
    blocks.forEach(b => {
      const Q = N[b.q.id];
      Q.ty = y + b.h/2;
      Q.tx = side*(R.w/2 + ROOT_GAP + Q.w/2);
      let cy = Q.ty - b.kh/2;
      const open = expanded.has(b.q.id);
      b.kids.forEach(k => {
        if(open){
          k.tx = Q.tx + side*(Q.w/2 + CHILD_GAP + k.w/2);
          k.ty = cy + k.h/2; cy += k.h + V_GAP;
          k.to = 1; k.ts = 1;
        } else { k.tx = Q.tx; k.ty = Q.ty; k.to = 0; k.ts = .6; }
      });
      Q.el.classList.toggle("open", open);
      y += b.h + BLOCK_GAP;
    });
  });
}

/* ---- tween ---- */
let nodeAnim = 0;
const ease = t => 1 - Math.pow(1-t, 3);
function animateNodes(dur=520){
  if(STATIC){ nodeAnim++; Object.values(N).forEach(n=>{n.x=n.tx;n.y=n.ty;n.o=n.to;n.s=n.ts;}); paint(); return; }
  const all = Object.values(N);
  all.forEach(n => { n.fx=n.x; n.fy=n.y; n.fo=n.o; n.fs=n.s; });
  const t0 = performance.now(), id = ++nodeAnim;
  const step = now => {
    if(id!==nodeAnim) return;
    const k = Math.min(1,(now-t0)/dur), e = ease(k);
    all.forEach(n => { n.x=n.fx+(n.tx-n.fx)*e; n.y=n.fy+(n.ty-n.fy)*e; n.o=n.fo+(n.to-n.fo)*e; n.s=n.fs+(n.ts-n.fs)*e; });
    paint();
    if(k<1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
function paint(){
  Object.values(N).forEach(n => {
    n.el.style.transform = `translate(${n.x-n.w/2}px,${n.y-n.h/2}px) scale(${n.s})`;
    if(n.type==="c"){ n.el.style.opacity = n.o; n.el.style.pointerEvents = n.to>0.5 ? "auto":"none"; n.el.style.visibility = n.o<0.02?"hidden":"visible"; }
  });
  drawEdges();
}
function curveH(x1,y1,x2,y2){ const dx=(x2-x1)*.5; return `M${x1},${y1} C${x1+dx},${y1} ${x2-dx},${y2} ${x2},${y2}`; }
function drawEdgesMobile(){
  const L = n => n.x - n.w/2;
  const elbow = (x,y0,y1,xe) => `M${x},${y0} V${y1-6} Q${x},${y1} ${x+6},${y1} H${xe}`;
  E_ROOT.forEach(({q,p},i) => { const Q=N[q.id], prev = i ? N[QUESTIONS[i-1].id] : N.root;
    p.setAttribute("d", elbow(L(Q)-7, prev.y, Q.y, L(Q))); });
  E_CHILD.forEach(({q,c,p}) => { const Q=N[q.id], C=N[c.id];
    p.setAttribute("d", elbow(L(Q)+11, Q.y+Q.h/2, C.y, L(C))); p.style.opacity = C.o; });
  E_THEME.forEach(({p}) => p.setAttribute("d",""));
}
function drawEdges(){
  if(MOBILE) return drawEdgesMobile();
  const R = N.root;
  E_ROOT.forEach(({q,p}) => { const Q=N[q.id], s=Q.side; p.setAttribute("d", curveH(R.x+s*R.w/2*.82, R.y, Q.x - s*Q.w/2, Q.y)); });
  E_CHILD.forEach(({q,c,p}) => { const Q=N[q.id], C=N[c.id], s=Q.side;
    p.setAttribute("d", curveH(Q.x + s*Q.w/2, Q.y, C.x - s*C.w/2*C.s, C.y)); p.style.opacity = C.o; });
  E_THEME.forEach(({a,b,p}) => {
    const A = vis(a), B = vis(b);
    if(A===B){ p.setAttribute("d",""); return; }
    const sa = sideOf(A), sb = sideOf(B);
    let d;
    if(sa===sb){
      const ax = A.x + sa*A.w/2*A.s, bx = B.x + sb*B.w/2*B.s;
      const out = sa*(70 + Math.abs(A.y-B.y)*0.12);
      const mx = sa>0 ? Math.max(ax,bx) : Math.min(ax,bx);
      d = `M${ax},${A.y} C${mx+out},${A.y} ${mx+out},${B.y} ${bx},${B.y}`;
    } else {
      const ax = A.x - sa*A.w/2*A.s, bx = B.x - sb*B.w/2*B.s;
      const lift = (A.y + B.y)/2 < 0 ? -1 : 1;
      d = `M${ax},${A.y} C${ax - sa*160},${A.y + lift*60} ${bx - sb*160},${B.y + lift*60} ${bx},${B.y}`;
    }
    p.setAttribute("d", d);
    const o = Math.min(N[a].o, N[b].o);
    p.style.visibility = o < 0.05 ? "hidden" : "visible";
  });
}
function vis(id){ const n=N[id]; return (n.type==="c" && n.o<0.5) ? N[n.parent] : n; }
function sideOf(n){ return n.type==="c" ? N[n.parent].side : n.side; }

/* ================= Camera ================= */
const cam = {x:0,y:0,s:1}; let camAnim = 0;
function applyCam(){ world.style.transform = `translate(${cam.x}px,${cam.y}px) scale(${cam.s})`; }
function mobileCam(){ camAnim++; cam.x = innerWidth/2; cam.y = M_TOP; cam.s = 1; applyCam(); }
function camTo(x,y,s,dur=620){
  if(STATIC){ camAnim++; cam.x=x; cam.y=y; cam.s=s; applyCam(); return; }
  const f={...cam}, t0=performance.now(), id=++camAnim;
  const step = now => { if(id!==camAnim) return; const k=Math.min(1,(now-t0)/dur), e=ease(k);
    cam.x=f.x+(x-f.x)*e; cam.y=f.y+(y-f.y)*e; cam.s=f.s+(s-f.s)*e; applyCam(); if(k<1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}
function viewArea(){
  const W = innerWidth, H = innerHeight, mobile = W<=760;
  const panelW = panel.classList.contains("open") && !mobile ? panel.offsetWidth : 0;
  const panelH = panel.classList.contains("open") && mobile ? panel.offsetHeight : 0;
  return {l:16, t: mobile?64:70, w: W - panelW - 32, h: H - (mobile?64:70) - (mobile?60:64) - panelH};
}
function fitTo(ids, maxS=1.15, pad=40, dur){
  if(MOBILE){                                       // en celular: desplazar hasta el primer nodo
    let top = Infinity;
    ids.forEach(id => { const n=N[id]; if(n.type==="c" && n.to<0.5) return; top = Math.min(top, n.ty-n.h/2); });
    viewport.scrollTo({top: Math.max(0, top), behavior: STATIC ? "auto" : "smooth"});
    return;
  }
  let x1=Infinity,y1=Infinity,x2=-Infinity,y2=-Infinity;
  ids.forEach(id => { const n=N[id]; if(n.type==="c" && n.to<0.5) return;
    x1=Math.min(x1,n.tx-n.w/2); x2=Math.max(x2,n.tx+n.w/2); y1=Math.min(y1,n.ty-n.h/2); y2=Math.max(y2,n.ty+n.h/2); });
  const A = viewArea(), bw=x2-x1+pad*2, bh=y2-y1+pad*2;
  const s = Math.max(.2, Math.min(maxS, A.w/bw, A.h/bh));
  camTo(A.l + A.w/2 - (x1+x2)/2*s, A.t + A.h/2 - (y1+y2)/2*s, s, dur);
}
const fitAll = (d) => fitTo(Object.keys(N), 1.1, 50, d);
function fitQ(qid){ const q=N[qid].data; fitTo([qid, ...q.children.map(c=>c.id)], 1.15, 40); }

/* pan / zoom */
let drag=null, moved=false; const pointers=new Map(); let pinch=null;
viewport.addEventListener("pointerdown", e => {
  if(MOBILE) return;                                // en celular se usa el scroll nativo
  pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(pointers.size===2){ const [a,b]=[...pointers.values()]; pinch={d:Math.hypot(a.x-b.x,a.y-b.y), s:cam.s, cx:(a.x+b.x)/2, cy:(a.y+b.y)/2, x:cam.x, y:cam.y}; drag=null; return; }
  drag={x:e.clientX,y:e.clientY,cx:cam.x,cy:cam.y}; moved=false;
});
addEventListener("pointermove", e => {
  if(pointers.has(e.pointerId)) pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(pinch && pointers.size===2){ const [a,b]=[...pointers.values()]; const d=Math.hypot(a.x-b.x,a.y-b.y);
    const s=Math.max(.2,Math.min(2.4,pinch.s*d/pinch.d)); camAnim++;
    cam.x = pinch.cx - (pinch.cx-pinch.x)*(s/pinch.s); cam.y = pinch.cy - (pinch.cy-pinch.y)*(s/pinch.s); cam.s=s; applyCam(); moved=true; return; }
  if(!drag) return;
  const dx=e.clientX-drag.x, dy=e.clientY-drag.y;
  if(!moved && Math.hypot(dx,dy)>4){ moved=true; viewport.classList.add("dragging"); }
  if(moved){ camAnim++; cam.x=drag.cx+dx; cam.y=drag.cy+dy; applyCam(); }
});
const endPtr = e => { pointers.delete(e.pointerId); if(pointers.size<2) pinch=null; drag=null; viewport.classList.remove("dragging"); setTimeout(()=>moved=false,0); };
addEventListener("pointerup", endPtr); addEventListener("pointercancel", endPtr);
function zoomAt(px,py,f){ camAnim++; const s=Math.max(.2,Math.min(2.4,cam.s*f)); cam.x=px-(px-cam.x)*(s/cam.s); cam.y=py-(py-cam.y)*(s/cam.s); cam.s=s; applyCam(); }
viewport.addEventListener("wheel", e => {
  if(MOBILE) return;
  e.preventDefault();
  const mouseWheel = e.deltaMode===1 || (e.deltaX===0 && Math.abs(e.deltaY)>=60 && Number.isInteger(e.deltaY));
  if(e.ctrlKey || mouseWheel){ zoomAt(e.clientX,e.clientY, Math.exp(-e.deltaY*(e.ctrlKey?0.012:0.0018))); }
  else { camAnim++; cam.x-=e.deltaX; cam.y-=e.deltaY; applyCam(); }
},{passive:false});
$("#zIn").onclick = () => zoomAt(innerWidth/2, innerHeight/2, 1.25);
$("#zOut").onclick = () => zoomAt(innerWidth/2, innerHeight/2, 0.8);
$("#zFit").onclick = () => fitAll();
viewport.addEventListener("click", e => {          // celular: tocar el fondo cierra el panel
  if(MOBILE && !e.target.closest(".node") && panel.classList.contains("open")){ closePanel(); if(activeTheme) setTheme(null); }
});

/* ================= Actions ================= */
function toggle(qid, open){
  open ? expanded.add(qid) : expanded.delete(qid);
  hideHint(); layout(); animateNodes();
  if(open) fitQ(qid); else if(!MOBILE) fitAll();
}
function expandAll(){ QUESTIONS.forEach(q=>expanded.add(q.id)); layout(); animateNodes(); fitAll(); hideHint(); }
function collapseAll(){ expanded.clear(); setTheme(null); layout(); animateNodes(); closePanel(); setTimeout(()=>fitAll(),10); }
$("#bExpand").onclick = expandAll;
$("#bCollapse").onclick = collapseAll;

function setSel(id){
  if(selected && N[selected]) N[selected].el.classList.remove("sel");
  selected = id;
  if(id && N[id]) N[id].el.classList.add("sel");
}
function select(id, opts={}){
  hideHint();
  const n = N[id]; setSel(id);
  if(n.type==="c") expanded.add(n.parent);
  layout(); animateNodes();
  if(n.type==="root") openRoot();
  else if(n.type==="q") openQ(n.data);
  else openChild(n.data, n.q);
  if(opts.focus!==false){
    requestAnimationFrame(() => {
      if(n.type==="c") fitTo(MOBILE ? [id] : [n.parent, ...n.q.children.map(c=>c.id)], 1.15, 40);
      else if(n.type==="q") fitQ(id);
      else fitAll();
    });
  }
}
function focusNode(id){ select(id); }

function setTheme(tid){
  if(tid) hideHint();
  activeTheme = tid;
  document.body.classList.toggle("theme-on", !!tid);
  document.querySelectorAll(".chip").forEach(c => c.classList.toggle("on", c.dataset.t===tid));
  E_THEME.forEach(e => e.p.classList.toggle("on", e.t.id===tid));
  const t = THEMES.find(x=>x.id===tid);
  Object.values(N).forEach(n => {
    let dim = false;
    if(t){ if(n.type==="c") dim = !t.chain.includes(n.id);
           else if(n.type==="q") dim = !n.data.children.some(c=>t.chain.includes(c.id)); }
    n.el.classList.toggle("dim", dim);
  });
  if(t){
    t.chain.forEach(id => expanded.add(N[id].parent));
    layout(); animateNodes();
    requestAnimationFrame(() => fitTo(t.chain.flatMap(id=>[id, N[id].parent]), 1.1, 60));
  }
}
function hoverNode(id,on){
  E_THEME.forEach(e => { if(e.a===id || e.b===id) e.p.classList.toggle("hl", on); });
}

/* ================= Panel ================= */
function cite(key){
  const r = REFS[key]; if(!r) return `<span class="cite">${key}</span>`;
  return `<button class="cite${r.reading?" reading":""}" data-ref="${key}">${r.s}</button>`;
}
const rich = s => s.replace(/\{(\w+)\}/g, (_,k)=>cite(k));
function openPanel(html, color){
  pBody.innerHTML = html; pBody.scrollTop = 0;
  panel.style.setProperty("--c", color || "var(--ink)");
  panel.classList.add("open");
}
function closePanel(){ panel.classList.remove("open"); setSel(null); hidePop(); }
$("#pClose").onclick = () => { closePanel(); if(activeTheme) setTheme(null); };

function refList(keys){
  const uniq = [...new Set(keys)].filter(k=>REFS[k]);
  if(!uniq.length) return "";
  return `<h3>Referencias</h3>` + uniq.map(refHTML).join("");
}
function refHTML(k){
  const r = REFS[k];
  return `<div class="ref${r.reading?" read":""}">${r.a} (${r.y}). <b>${r.t}</b>. <i>${r.j}</i>.${r.doi?` <a href="https://doi.org/${r.doi}" target="_blank" rel="noopener">doi.org/${r.doi}</a>`:""}</div>`;
}
function meterHTML(m){
  const segs = [["Sí",m.yes,"var(--ok)"],["Posiblemente",m.possibly,"var(--lime)"],["Mixto",m.mixed,"var(--mid)"],["No",m.no,"var(--bad)"]];
  return `<div class="meter"><div class="m-q">«${m.q}» · <b>N = ${m.N}</b> estudios</div>
    <div class="m-bar">${segs.map(([l,v,c])=>v?`<i style="width:${v}%;background:${c}" title="${l} ${v}%"></i>`:"").join("")}</div>
    <div class="m-leg">${segs.map(([l,v,c])=>`<span><i style="background:${c}"></i>${l} <b>${v}%</b></span>`).join("")}</div></div>`;
}
function connHTML(id){
  const th = nodeThemes[id] || []; if(!th.length) return "";
  return `<h3>Se conecta con</h3>` + th.map(t => `
    <div class="conn"><div class="cn-h" data-theme="${t.id}"><i style="background:${t.color}"></i>${t.label}</div>
      <div class="cn-l">${t.chain.filter(x=>x!==id).map(x => { const n=N[x];
        return `<button data-go="${x}" style="--qc:${n.q.color}"><em>P${n.q.n}</em>${n.data.label}</button>`; }).join("")}</div></div>`).join("");
}

function openRoot(){
  const html = `
    <span class="p-kicker">Idea central</span>
    <h2>${CENTER.label}: ${CENTER.sub.toLowerCase()}</h2>
    <p class="thesis">${CENTER.thesis}</p>
    <h3>Las 5 respuestas en una línea</h3>
    ${CENTER.answers.map(([qid,t]) => { const q=N[qid].data;
      return `<button class="list-btn" data-go="${qid}" style="--c:${q.color}"><span class="lb-num">P${q.n}</span><span><span class="lb-t">${q.label}</span><span class="lb-s" style="display:block">${t}</span></span></button>`; }).join("")}
    <h3>Ideas que conectan las preguntas</h3>
    ${THEMES.map(t => `<button class="list-btn" data-theme="${t.id}" style="--c:${t.color}"><span class="lb-dot"></span><span><span class="lb-t">${t.label}</span><span class="lb-s" style="display:block">Une ${[...new Set(t.chain.map(id=>"P"+N[id].q.n))].join(" · ")}</span></span></button>`).join("")}
    <h3>Lo que todavía no sabemos</h3>
    <ul class="gaps">${CENTER.unknown.map(g=>`<li>${g}</li>`).join("")}</ul>
    <h3>Cómo se construyó</h3>
    <div class="method">Partimos de <b>3 lecturas de clase</b>, que respondían las preguntas 1 y 2 pero no la 3. Para profundizar usamos <b>Consensus</b>, que generó un informe por pregunta. En total, <b>350 artículos científicos</b> incluidos, seleccionados entre 1.902 elegibles.</div>
    ${refList(["Royce","GonzalezCano","Lorenzo2026"])}`;
  openPanel(html, "var(--ink)");
}
function openQ(q){
  const html = `
    <span class="p-kicker">Pregunta ${q.n}</span>
    <h2>${q.full}</h2>
    <div class="answer"><small>Respuesta corta</small>${q.answer}</div>
    <h3>¿Qué dice la evidencia?</h3>
    <p>${rich(q.summary)}</p>
    ${meterHTML(q.meter)}
    <h3>Ideas principales</h3>
    ${q.children.map(c => `<button class="list-btn" data-go="${c.id}"><span class="lb-dot"></span><span><span class="lb-t">${c.label}</span><span class="lb-s" style="display:block">${c.hint}</span></span></button>`).join("")}
    <h3>Conclusión</h3>
    <blockquote>${q.conclusion}</blockquote>
    <p class="keyline">“${q.keyline}”</p>
    <h3>Vacíos de investigación</h3>
    <ul class="gaps">${q.gaps.map(g=>`<li>${rich(g)}</li>`).join("")}</ul>
    <h3>Búsqueda en Consensus</h3>
    <div class="funnel"><span><b>${q.search.retrieved}</b> recuperados</span><span class="arr">→</span><span><b>${q.search.eligible}</b> elegibles</span><span class="arr">→</span><span><b>${q.search.included}</b> incluidos</span></div>`;
  openPanel(html, q.color);
}
function openChild(c, q){
  const strength = c.strength ? `<span class="badge s-${c.strength.split(" ")[0].replace("é","e")}">Solidez: ${c.strength}</span>` : "";
  const reading = c.readings ? `<span class="badge read">Lecturas de clase</span>` : `<span class="badge">Informe Consensus · P${q.n}</span>`;
  const body = c.html ? rich(c.html) : c.text.map(t=>`<p>${rich(t)}</p>`).join("");
  const stats = c.stats ? `<div class="stats">${c.stats.map(([b,s])=>`<div class="stat"><b>${b}</b><span>${s}</span></div>`).join("")}</div>` : "";
  const html = `
    <span class="p-kicker">P${q.n} · ${q.label}</span>
    <h2>${c.label}</h2>
    <div class="badges">${reading}${strength}</div>
    ${stats}${body}
    ${connHTML(c.id)}
    ${refList(c.cites.concat((c.html||c.text.join(" ")).match(/\{(\w+)\}/g)?.map(s=>s.slice(1,-1))||[]))}`;
  openPanel(html, q.color);
}
function openTheme(t){
  setSel(null);
  const html = `
    <span class="p-kicker" style="--c:${t.color}">Idea que conecta</span>
    <h2>${t.label}</h2>
    <p>${t.desc}</p>
    <h3>Recorrido por el mapa</h3>
    ${t.chain.map((id,i) => { const n=N[id];
      return `<button class="list-btn" data-go="${id}" style="--c:${n.q.color}"><span class="lb-num">P${n.q.n}</span><span><span class="lb-t">${n.data.label}</span><span class="lb-s" style="display:block">${n.data.hint}</span></span></button>`; }).join("")}`;
  openPanel(html, t.color);
}
function openAllThemes(){
  setSel(null);
  const html = `
    <span class="p-kicker">Síntesis</span>
    <h2>Lo que une a las cinco preguntas</h2>
    <p class="thesis">${CENTER.thesis}</p>
    <h3>Seis hilos conductores</h3>
    ${THEMES.map(t => `<button class="list-btn" data-theme="${t.id}" style="--c:${t.color}"><span class="lb-dot"></span><span><span class="lb-t">${t.label}</span><span class="lb-s" style="display:block">${t.desc.replace(/<[^>]+>/g,"").split(". ")[0]}.</span></span></button>`).join("")}`;
  openPanel(html, "var(--ink)");
}
function openRefs(){
  setSel(null);
  const keys = Object.keys(REFS);
  const reads = keys.filter(k=>REFS[k].reading), rest = keys.filter(k=>!REFS[k].reading).sort((a,b)=>REFS[a].a.localeCompare(REFS[b].a,"es"));
  openPanel(`<span class="p-kicker">Bibliografía</span><h2>Referencias</h2>
    <p>${keys.length} fuentes citadas en el mapa: ${reads.length} lecturas de clase y ${rest.length} artículos de los informes Consensus.</p>
    <h3>Lecturas de clase</h3>${reads.map(refHTML).join("")}
    <h3>Artículos (informes Consensus)</h3>${rest.map(refHTML).join("")}`, "var(--ink)");
}
$("#bRefs").onclick = openRefs;

/* Panel delegation */
pBody.addEventListener("click", e => {
  const c = e.target.closest(".cite"); if(c){ e.stopPropagation(); showPop(c); return; }
  const g = e.target.closest("[data-go]"); if(g){ const id=g.dataset.go; if(N[id].type==="q") expanded.add(id); select(id); return; }
  const t = e.target.closest("[data-theme]"); if(t){ const th=THEMES.find(x=>x.id===t.dataset.theme); setTheme(th.id); openTheme(th); }
});

/* Cite popover */
function showPop(btn){
  const r = REFS[btn.dataset.ref];
  pop.innerHTML = `<div class="pp-k">${r.reading?"Lectura de clase":"Referencia"}</div>
    <div class="pp-t">${r.t}</div><div class="pp-a">${r.a} (${r.y})</div><div class="pp-j">${r.j}</div>
    ${r.doi?`<a href="https://doi.org/${r.doi}" target="_blank" rel="noopener">Abrir DOI ↗</a>`:""}`;
  const b = btn.getBoundingClientRect(); pop.classList.add("show");
  const pw = pop.offsetWidth, ph = pop.offsetHeight;
  let x = Math.min(innerWidth - pw - 12, Math.max(12, b.left + b.width/2 - pw/2));
  let y = b.bottom + 8; if(y + ph > innerHeight - 12) y = b.top - ph - 8;
  pop.style.left = x+"px"; pop.style.top = y+"px";
}
function hidePop(){ pop.classList.remove("show"); }
document.addEventListener("click", e => { if(!e.target.closest(".pop") && !e.target.closest(".cite")) hidePop(); });
pBody.addEventListener("scroll", hidePop);

/* ================= Presentation ================= */
const STEPS = [
  {name:"Introducción", run(){ expanded.clear(); setTheme(null); layout(); animateNodes(); setSel("root"); openRoot(); requestAnimationFrame(()=>fitAll()); }},
  ...QUESTIONS.map(q => ({name:`P${q.n} · ${q.label}`, run(){ setTheme(null); expanded.add(q.id); layout(); animateNodes(); setSel(q.id); openQ(q); requestAnimationFrame(()=>fitQ(q.id)); }})),
  {name:"Conexiones", run(){ setTheme(null); QUESTIONS.forEach(q=>expanded.add(q.id)); layout(); animateNodes(); openAllThemes(); document.body.classList.add("theme-on"); E_THEME.forEach(e=>e.p.classList.add("on")); requestAnimationFrame(()=>fitAll()); }}
];
let step = -1;
const presenter = $("#presenter");
function goStep(i){ step = Math.max(0, Math.min(STEPS.length-1, i)); hideHint(); STEPS[step].run(); $("#pStep").textContent = `${step+1}/${STEPS.length} · ${STEPS[step].name}`; }
function startPresent(){ presenter.classList.add("show"); goStep(0); }
function stopPresent(){ presenter.classList.remove("show"); step=-1; setTheme(null); }
$("#bPresent").onclick = () => presenter.classList.contains("show") ? stopPresent() : startPresent();
$("#pPrev").onclick = () => goStep(step-1);
$("#pNext").onclick = () => goStep(step+1);
$("#pExit").onclick = stopPresent;
addEventListener("keydown", e => {
  if(e.key==="Escape"){ if(pop.classList.contains("show")) return hidePop(); if(presenter.classList.contains("show")) return stopPresent(); closePanel(); setTheme(null); }
  if(presenter.classList.contains("show")){
    if(e.key==="ArrowRight"||e.key===" "||e.key==="PageDown"){ e.preventDefault(); goStep(step+1); }
    if(e.key==="ArrowLeft"||e.key==="PageUp"){ e.preventDefault(); goStep(step-1); }
  }
});

/* ================= Theme toggle ================= */
const rootH = document.documentElement;
if(!rootH.dataset.theme) rootH.dataset.theme = "dark";   // por defecto: modo oscuro
$("#bTheme").onclick = () => {
  rootH.dataset.theme = rootH.dataset.theme==="dark" ? "light" : "dark";
  try { localStorage.setItem("mm-theme", rootH.dataset.theme); } catch(_){}
};

/* Hint */
let hintT = setTimeout(hideHint, 9000);
function hideHint(){ $("#hint").classList.add("hide"); clearTimeout(hintT); }

/* ================= Init ================= */
function init(){
  measure(); layout();
  Object.values(N).forEach(n => { n.x=n.tx; n.y=n.ty; n.o=n.to; n.s=n.ts; });
  // entrada: preguntas salen desde el centro
  QUESTIONS.forEach(q => { const Q=N[q.id]; Q.x=0; Q.y=0; Q.s=.5; });
  paint();
  if(MOBILE){ mobileCam(); $("#hint").textContent = "Toca una pregunta para ver sus ideas"; }
  else { const A = viewArea(); cam.s=.9; cam.x=A.l+A.w/2; cam.y=A.t+A.h/2; applyCam(); }
  animateNodes(900); fitAll(900);
  const h = location.hash.slice(1), D = STATIC ? 0 : 950;
  if(h==="todo") setTimeout(expandAll, D);
  else if(/^p[1-5]$/.test(h)) setTimeout(()=>{ expanded.add("q"+h[1]); select("q"+h[1]); }, D);
  else if(/^t[1-6]$/.test(h)) setTimeout(()=>{ const t=THEMES.find(x=>x.id===h); setTheme(t.id); openTheme(t); }, D);
  else if(N[h]) setTimeout(()=>select(h), D);
}
(document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(init);
let rT, lastW = innerWidth;
addEventListener("resize", () => { clearTimeout(rT); rT=setTimeout(()=>{
  const was = MOBILE; MOBILE = MQ.matches;
  if(MOBILE && was && innerWidth===lastW) return;   // en celular la barra del navegador cambia el alto: ignorar
  lastW = innerWidth; measure(); layout();
  if(MOBILE) mobileCam();
  else if(was){ world.style.height = ""; viewport.scrollTop = 0; fitAll(300); }
  animateNodes(250);
}, 120); });
})();
