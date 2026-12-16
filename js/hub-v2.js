/* Cacao English — hub v2: route /train2 "Hôm nay luyện gì?". Reuses js/hub.js data (no copy). */
(function(){
"use strict";
const A = window.App; if (!A || !A.route) return;
const {route,view,$,$$,esc} = A, ic = A.ic, ic3 = (n,sz)=>A.ic3?A.ic3(n,sz):ic(n);
const MAX = 6, SK = "h2.exp";

if (!document.getElementById("h2-style")){
  const s = document.createElement("style"); s.id = "h2-style";
  s.textContent = `
.h2{max-width:720px;margin:0 auto;overflow-x:hidden}.h2 *{box-sizing:border-box}
.h2-head h1{margin:6px 0 2px;font-size:clamp(26px,7vw,36px)}
.h2-pick{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:12px 0 4px}
.h2-pick a{display:flex;flex-direction:column;gap:2px;min-width:0;padding:10px 10px;border-radius:18px;color:var(--ink);text-decoration:none;position:relative}
.h2-pick b{font-size:13.5px;line-height:1.2}.h2-pick small{font-size:12px;color:var(--ink2);line-height:1.25}
.h2-pick .due{color:var(--terra);font-weight:700}
.h2-pick a.hot{outline:2px solid color-mix(in srgb,var(--terra) 55%,transparent)}
.h2-bar{position:sticky;top:60px;z-index:19;margin:10px -4px 0;padding:8px 4px;border-radius:22px;background:color-mix(in srgb,var(--bg,#ECE3D4) 88%,transparent);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px)}
.h2-search{display:flex;align-items:center;gap:8px;padding:0 14px;border-radius:999px;border:1px solid var(--stroke);background:rgba(255,255,255,.85);min-height:46px}
.h2-search input{flex:1;min-width:0;border:0;background:transparent;font:inherit;font-size:16px;color:var(--ink);outline:0;padding:10px 0}
.h2-search button{border:0;background:transparent;color:var(--ink2);font-size:20px;line-height:1;min-width:32px;min-height:32px;cursor:pointer}
.h2-chips{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;padding:8px 0 0}.h2-chips::-webkit-scrollbar{display:none}
.h2-chips a{flex:none;display:inline-flex;align-items:center;gap:6px;min-height:36px;padding:0 12px;border-radius:999px;font-size:13px;font-weight:600;background:rgba(255,251,244,.8);border:1px solid var(--stroke);color:var(--ink);text-decoration:none}
.h2-chips i{width:10px;height:10px;border-radius:50%;background:var(--c)}
.h2-more{display:flex;width:100%;justify-content:center;margin-top:10px;min-height:44px;align-items:center;gap:6px;border:1px dashed color-mix(in srgb,var(--c) 45%,transparent);border-radius:16px;background:transparent;color:color-mix(in srgb,var(--c) 70%,var(--ink));font:inherit;font-weight:700;font-size:14px;cursor:pointer}
.h2-res .sk-item{margin-bottom:8px}.h2-tag{font-size:11px;font-weight:700;padding:2px 8px;border-radius:999px;background:color-mix(in srgb,var(--c) 18%,transparent);color:color-mix(in srgb,var(--c) 75%,var(--ink));white-space:nowrap}
.h2-empty{padding:24px 8px;text-align:center;color:var(--ink2)}
.h2 .skill-sec{margin-top:16px;padding:14px}
.h2 .sk-item .t b,.h2 .sk-item .t span{overflow-wrap:anywhere}
[data-theme="dark"] .h2-search{background:rgba(58,46,38,.85)}
[data-theme="dark"] .h2-chips a{background:rgba(58,46,38,.82);color:#F3E9DC;border-color:rgba(255,235,210,.12)}
[data-theme="dark"] .h2-pick a{color:#F3E9DC}
`;
  document.head.appendChild(s);
}

/* ---- data: reuse hub.js. Priority: App.hub / window.HUB → parse hub.js source (cached by the browser, same URL as the <script>). ---- */
let cache = null;
function extract(src){
  const i = src.indexOf("const GROUPS"); if (i<0) return null;
  const a = src.indexOf("[", i); let d=0, q=null, j=a;
  for (; j<src.length; j++){ const c=src[j];
    if (q){ if (c==="\\") j++; else if (c===q) q=null; continue; }
    if (c==='"'||c==="'"||c==="`"){ q=c; continue; }
    if (c==="[") d++; else if (c==="]" && --d===0) break; }
  return new Function("A","return "+src.slice(a,j+1))(A);
}
async function groups(){
  if (cache) return cache;
  const ex = A.hub || window.HUB; if (Array.isArray(ex)) return (cache=ex); if (ex&&ex.GROUPS) return (cache=ex.GROUPS);
  const tag = $$("script[src]").map(s=>s.getAttribute("src")).find(u=>/(^|\/)hub\.js(\?|$)/.test(u)) || "js/hub.js";
  const r = await fetch(tag); if (!r.ok) throw new Error("hub.js "+r.status);
  const g = extract(await r.text()); if (!Array.isArray(g)||!g.length) throw new Error("GROUPS not found");
  return (cache=g);
}
const norm = s => String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").replace(/Đ/g,"D").toLowerCase();
const getExp = () => { try{ return JSON.parse(sessionStorage.getItem(SK)||"{}"); }catch(e){ return {}; } };
const setExp = o => { try{ sessionStorage.setItem(SK, JSON.stringify(o)); }catch(e){} };

function itemHTML([h,t,s,i,f], tag){
  let extra=""; try{ extra = f?f():""; }catch(e){}
  return `<a class="sk-item" href="#${h}"><span class="sk-ic">${ic3(i,32)}</span><span class="t"><b>${t}</b><span>${s}</span></span>${tag?`<span class="h2-tag">${tag}</span>`:""}${extra?`<span class="badge">${extra}</span>`:""}<span class="go">${ic("chev",'width="18" height="18"')}</span></a>`;
}

route(/^\/train2$/, async ()=>{
  const v = view(); v.innerHTML = `<div class="h2"><p class="muted" style="padding:20px">Đang tải…</p></div>`;
  let G; try{ G = await groups(); }catch(e){ v.innerHTML=`<div class="h2 glass card"><p>Không tải được danh sách bài luyện.</p><a class="btn primary" href="#/train">Mở bản cũ</a></div>`; return; }
  if (location.hash.slice(1)!=="/train2") return;
  const last=(A.state.tests||[]).filter(t=>t.type==="4skill").slice(-1)[0];
  const weak = last ? ["L","R","W","S"].filter(k=>last[k]!=null).sort((a,b)=>last[a]-last[b])[0] : null;
  const order = weak ? [...G].sort((a,b)=>(b.k===weak)-(a.k===weak)) : G;
  let due=0; try{ due=A.SRS.due().length; }catch(e){}
  // flat index for search (dedupe by href, remember every group that holds it)
  const idx=[], seen={};
  G.forEach(g=>g.items.forEach(it=>{ const o=seen[it[0]]; if(o){ o.gs.push(g); return; } const e={it,gs:[g],n:norm(it[1]+" "+it[2]+" "+(g.name||""))}; seen[it[0]]=e; idx.push(e); }));
  const exp = getExp();
  v.innerHTML = `<div class="h2">
   <header class="h2-head"><div class="eyebrow">Luyện tập</div><h1 class="display">Hôm nay luyện gì?</h1></header>
   <nav class="h2-pick" aria-label="Gợi ý hôm nay">
     <a class="glass" href="#/today-pick"><b>⭐ Gợi ý</b><small>Cacao chọn 3 việc</small></a>
     <a class="glass" href="#/daily-mix"><b>🎯 Thử thách</b><small>12 câu mỗi ngày</small></a>
     <a class="glass ${due?"hot":""}" href="#/review"><b>🃏 Ôn thẻ</b><small class="${due?"due":""}">${due?due+" thẻ đến hạn":"Hết thẻ đến hạn"}</small></a>
   </nav>
   <div class="h2-bar"><label class="h2-search"><span aria-hidden="true">🔎</span><input id="h2q" type="text" inputmode="search" enterkeyhint="search" placeholder="Tìm bài luyện: ielts, phát âm, email…" autocomplete="off" aria-label="Tìm bài luyện"><button type="button" id="h2x" aria-label="Xoá" hidden>×</button></label>
     <div class="h2-chips" id="h2c">${order.map(g=>`<a href="#g2-${g.k}" style="--c:${g.col}"><i></i>${g.name}</a>`).join("")}</div></div>
   <div id="h2r" class="h2-res" hidden aria-live="polite"></div>
   <div id="h2g">${order.map(g=>{ const open=!!exp[g.k], n=g.items.length, hid=n-MAX;
     return `<section class="skill-sec" id="g2-${g.k}" style="--c:${g.col}"><div class="skill-head"><span class="sk-e">${window.Art?Art.img(g.e,46):g.e}</span><div><h2>${g.name}${weak===g.k?' <span class="badge">Ưu tiên cho bạn</span>':""}</h2><p class="muted small">${g.why}</p></div></div>
      <div class="skill-items">${g.items.map((it,i)=>i<MAX||open?itemHTML(it):"").join("")}</div>
      ${hid>0?`<button class="h2-more" data-k="${g.k}" aria-expanded="${open}">${open?"Thu gọn":`Xem thêm ${hid} mục`}</button>`:""}</section>`; }).join("")}</div></div>`;

  const q=$("#h2q",v), x=$("#h2x",v), R=$("#h2r",v), Gx=$("#h2g",v), C=$("#h2c",v);
  const bar=$(".h2-bar",v);
  function search(){
    const t=norm(q.value).trim(); x.hidden=!q.value;
    if(!t){ R.hidden=true; Gx.hidden=false; C.hidden=false; return; }
    const words=t.split(/\s+/); const hits=idx.map(e=>{ const toks=(e.tk=e.tk||e.n.split(/[^a-z0-9]+/).filter(Boolean)); const tn=norm(e.it[1]); let sc=0; for(const w of words){ const ok=toks.some(t=>t.startsWith(w)); if(!ok) return null; if(tn.includes(w)) sc+=2; else sc+=1; } if(tn.includes(t)) sc+=3; return {e,sc}; }).filter(Boolean).sort((a,b)=>b.sc-a.sc).map(x=>x.e);
    Gx.hidden=true; C.hidden=true; R.hidden=false;
    R.innerHTML = hits.length ? `<p class="small muted" style="margin:10px 4px">${hits.length} kết quả</p>`+hits.map(e=>`<div style="--c:${e.gs[0].col}">${itemHTML(e.it,e.gs.map(g=>g.name).join(" · "))}</div>`).join("")
      : `<div class="h2-empty">Không thấy bài nào cho “${esc(q.value)}”.<br><button class="btn sm" id="h2clr" style="margin-top:10px">Xoá tìm kiếm</button></div>`;
    const c=$("#h2clr",R); if(c) c.onclick=()=>{ q.value=""; search(); q.focus(); };
  }
  q.addEventListener("input",search);
  x.onclick=()=>{ q.value=""; search(); q.focus(); };
  $$(".h2-more",v).forEach(b=>b.onclick=()=>{
    const g=G.find(z=>z.k===b.dataset.k), sec=b.closest(".skill-sec"), open=b.getAttribute("aria-expanded")!=="true";
    $(".skill-items",sec).innerHTML=g.items.map((it,i)=>i<MAX||open?itemHTML(it):"").join("");
    b.setAttribute("aria-expanded",open); b.textContent=open?"Thu gọn":`Xem thêm ${g.items.length-MAX} mục`;
    const e=getExp(); if(open) e[g.k]=1; else delete e[g.k]; setExp(e);
    if(!open) sec.scrollIntoView({block:"nearest"});
  });
  $$("a",C).forEach(a=>a.onclick=e=>{ e.preventDefault(); const s=document.getElementById(a.getAttribute("href").slice(1)); s&&s.scrollIntoView({behavior:"smooth",block:"start"}); });
  const tb=$(".topbar"); const fit=()=>{ const o=tb?Math.round(tb.getBoundingClientRect().height+14):0; bar.style.top=o+"px"; $$(".skill-sec",v).forEach(e=>e.style.scrollMarginTop=(o+110)+"px"); }; fit(); addEventListener("resize",fit);
});
})();
