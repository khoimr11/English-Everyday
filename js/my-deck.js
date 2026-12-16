/* Cacao English: "Sổ từ của tôi" — quản lý bộ thẻ từ (tìm, lọc, sắp xếp, xoá, xuất CSV, in). Route /my-deck */
(function(){
const A=window.App; if(!A||!A.route) return;
const {route,view,$,$$,esc}=A;
const PER=50, DAY=864e5;
if(!document.getElementById("md-style")){
  const s=document.createElement("style"); s.id="md-style";
  s.textContent=`
.md-wrap{padding-bottom:110px}
.md-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:12px 0}
.md-stat{padding:10px 8px;border-radius:var(--r-md);border:1px solid var(--stroke);background:var(--surface-hi);text-align:center;min-width:0}
.md-stat b{display:block;font-size:24px;line-height:1.2}
.md-stat span{font-size:12px;color:var(--ink3)}
.md-tools{display:grid;gap:8px;margin-bottom:10px}
.md-q,.md-sort{width:100%;box-sizing:border-box;font-size:16px;padding:11px 14px;border-radius:var(--r-md);border:1px solid var(--stroke);background:var(--surface-hi);color:var(--ink)}
.md-chips{display:flex;gap:6px;overflow-x:auto;padding-bottom:4px;scrollbar-width:none}
.md-chips::-webkit-scrollbar{display:none}
.md-chip{flex:none;border:1px solid var(--stroke);background:var(--surface-hi);color:var(--ink2);border-radius:999px;padding:7px 12px;font-size:13px;font-weight:600;cursor:pointer;max-width:70vw;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.md-chip.on{background:var(--accent);color:var(--accent-ink);border-color:transparent}
.md-acts{display:flex;gap:8px;flex-wrap:wrap}
.md-count{font-size:13px;color:var(--ink3);margin:8px 2px}
.md-list{display:grid;gap:8px}
.md-row{display:grid;grid-template-columns:1fr auto;gap:6px 10px;padding:12px;border-radius:var(--r-md);border:1px solid var(--stroke);background:var(--surface-hi);min-width:0}
.md-main{min-width:0}
.md-w{font-weight:750;font-size:17px;overflow-wrap:anywhere}
.md-vi{color:var(--ink2);font-size:14px;overflow-wrap:anywhere}
.md-meta{display:flex;flex-wrap:wrap;gap:4px 10px;font-size:12px;color:var(--ink3);margin-top:4px}
.md-meta span{overflow-wrap:anywhere}
.md-bar{height:6px;border-radius:99px;background:var(--surface-lo);overflow:hidden;margin-top:8px}
.md-bar i{display:block;height:100%;border-radius:99px;background:var(--good)}
.md-bar.low i{background:var(--bad)}.md-bar.mid i{background:var(--warn)}
.md-btns{display:flex;flex-direction:column;gap:6px;align-items:stretch}
.md-btns .btn{min-height:40px}
.md-del.arm{background:var(--bad);color:#fff;border-color:transparent}
.md-pg{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:12px}
.md-empty{text-align:center;padding:36px 16px;border:1px dashed var(--stroke);border-radius:var(--r-lg);color:var(--ink2)}
.md-empty .md-links{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:12px}
.md-print{display:none}
@media print{
  body.md-print .topbar,body.md-print .tabbar,body.md-print .toast,body.md-print .md-screen,body.md-print .backlink,body.md-print #view>a.btn{display:none!important}
  body.md-print,body.md-print #view,body.md-print .app{background:#fff!important;color:#000!important}
  body.md-print .md-print{display:block!important}
  body.md-print .md-print h1{font-size:18pt;margin:0 0 8pt}
  body.md-print .md-print table{width:100%;border-collapse:collapse;font-size:11pt}
  body.md-print .md-print th,body.md-print .md-print td{border:1px solid #888;padding:4pt 6pt;text-align:left;vertical-align:top;width:50%;overflow-wrap:anywhere;color:#000}
  body.md-print .md-print tr{break-inside:avoid}
}`;
  document.head.appendChild(s);
}
const KEYS="english-everyday.v1";
let S={q:"",deck:"",sort:"due",page:0,armed:null,armT:0};
const strength=c=>c.isNew?0:Math.max(0,Math.min(100,Math.round((c.ivl||0)/21*100-(c.lapses||0)*8)));
const meaning=c=>{ const d=A.DICT&&A.DICT[String(c.w).toLowerCase()]; return (d&&d.vi)||c.vi||""; };
const norm=s=>String(s||"").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/đ/g,"d");
function dueText(c){
  if(c.isNew) return "thẻ mới";
  const d=c.due-Date.now(); if(d<=0) return "hôm nay";
  const n=Math.ceil(d/DAY); if(n<=1) return "ngày mai";
  return n<30?n+" ngày nữa":Math.round(n/30)+" tháng nữa";
}
const ymdOf=t=>{ const d=new Date(t); return new Date(d.getTime()-d.getTimezoneOffset()*6e4).toISOString().slice(0,10); };
function all(){ return Object.entries(A.state.cards||{}).map(([k,c])=>({k,c,vi:meaning(c),n:norm(c.w+" "+meaning(c))})); }
function filtered(rows){
  const q=norm(S.q.trim());
  let r=rows.filter(x=>(!S.deck||x.c.deck===S.deck)&&(!q||x.n.includes(q)));
  if(S.sort==="az") r.sort((a,b)=>String(a.c.w).localeCompare(String(b.c.w),"en",{sensitivity:"base"}));
  else if(S.sort==="weak") r.sort((a,b)=>strength(a.c)-strength(b.c)||a.c.due-b.c.due);
  else r.sort((a,b)=>(a.c.due||0)-(b.c.due||0));
  return r;
}
function csvCell(v){ v=String(v??""); if(/^[=+\-@\t\r]/.test(v)) v="'"+v; return /[",\n\r]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v; }
function exportCsv(){
  const lines=[["word","meaning","deck","due","interval"].join(",")];
  all().forEach(x=>lines.push([x.c.w,x.vi,x.c.deck||"",x.c.due?ymdOf(x.c.due):"",x.c.ivl||0].map(csvCell).join(",")));
  const blob=new Blob(["﻿"+lines.join("\r\n")],{type:"text/csv;charset=utf-8"});
  const a=document.createElement("a"); a.href=URL.createObjectURL(blob); a.download="cacao-so-tu.csv"; document.body.appendChild(a); a.click();
  setTimeout(()=>{ URL.revokeObjectURL(a.href); a.remove(); },1500); A.toast("Đã xuất CSV");
}
function doPrint(root){
  const rows=filtered(all()); const box=$(".md-print",root);
  box.innerHTML=`<h1>Sổ từ của tôi (${rows.length} từ)</h1><table><thead><tr><th>Từ</th><th>Nghĩa</th></tr></thead><tbody>${rows.map(x=>`<tr><td>${esc(x.c.w)}</td><td>${esc(x.vi)}</td></tr>`).join("")}</tbody></table>`;
  document.body.classList.add("md-print");
  const done=()=>{ document.body.classList.remove("md-print"); removeEventListener("afterprint",done); };
  addEventListener("afterprint",done);
  try{ window.print(); } finally { document.body.classList.remove("md-print"); }
}
route(/^\/my-deck$/,()=>{
  const v=view(); document.title="Sổ từ của tôi"; S={q:"",deck:"",sort:"due",page:0,armed:null,armT:0};
  const rows0=all();
  if(!rows0.length){
    v.innerHTML=`<div class="md-wrap">${A.backLink("/train","Luyện tập")}<h1 style="font-size:clamp(28px,5vw,44px)">Sổ từ của tôi</h1>
      <div class="md-empty"><div style="font-size:40px">📒</div><p><b>Chưa có thẻ từ nào.</b></p><p class="small">Thêm từ từ bản đồ từ vựng hoặc bắt đầu ôn tập để sổ từ đầy dần.</p>
      <div class="md-links"><a class="btn primary" href="#/mindmap">Khám phá từ vựng</a><a class="btn" href="#/review">Ôn tập</a></div></div></div>`; return;
  }
  v.innerHTML=`<div class="md-wrap">
    <div class="md-screen">${A.backLink("/train","Luyện tập")}<h1 style="font-size:clamp(28px,5vw,44px)">Sổ từ của tôi</h1>
    <div class="md-stats" id="mdStats"></div>
    <div class="md-tools"><input class="md-q" id="mdQ" type="search" placeholder="Tìm từ hoặc nghĩa…" aria-label="Tìm từ" autocomplete="off">
      <div class="md-chips" id="mdChips"></div>
      <select class="md-sort" id="mdSort" aria-label="Sắp xếp"><option value="due">Đến hạn trước</option><option value="az">A–Z</option><option value="weak">Yếu nhất</option></select>
      <div class="md-acts"><button class="btn sm" id="mdCsv">Xuất CSV</button><button class="btn sm" id="mdPrint">In</button></div></div>
    <div class="md-count" id="mdCount"></div><div class="md-list" id="mdList"></div><div class="md-pg" id="mdPg"></div></div>
    <div class="md-print"></div></div>`;
  const root=v.firstElementChild;
  function stats(){ const r=all(), now=Date.now();
    $("#mdStats",root).innerHTML=[[r.length,"tổng số thẻ"],[r.filter(x=>!x.c.isNew&&x.c.due<=now).length,"đến hạn hôm nay"],[r.filter(x=>x.c.ivl>=21).length,"đã thuộc"]].map(([n,l])=>`<div class="md-stat"><b>${n}</b><span>${l}</span></div>`).join("");
    const decks=[...new Set(r.map(x=>x.c.deck).filter(Boolean))].sort((a,b)=>a.localeCompare(b));
    if(S.deck&&!decks.includes(S.deck)) S.deck="";
    $("#mdChips",root).innerHTML=[["","Tất cả"],...decks.map(d=>[d,d])].map(([d,l])=>`<button class="md-chip${S.deck===d?" on":""}" data-deck="${esc(d)}">${esc(l)}</button>`).join(""); }
  function list(){
    const rows=filtered(all()), pages=Math.max(1,Math.ceil(rows.length/PER)); S.page=Math.min(S.page,pages-1);
    const slice=rows.slice(S.page*PER,S.page*PER+PER);
    $("#mdCount",root).textContent=`${rows.length} từ`+(rows.length?` · trang ${S.page+1}/${pages}`:"");
    $("#mdList",root).innerHTML=slice.length?slice.map(({k,c,vi})=>{ const s=strength(c);
      return `<div class="md-row" data-k="${esc(k)}"><div class="md-main"><div class="md-w">${esc(c.w)}</div><div class="md-vi">${esc(vi)||"—"}</div>
      <div class="md-meta"><span>Bộ: ${esc(c.deck||"—")}</span><span>Hạn: ${dueText(c)}</span><span>${s}%</span></div>
      <div class="md-bar ${s<34?"low":s<67?"mid":""}"><i style="width:${s}%"></i></div></div>
      <div class="md-btns"><button class="btn sm" data-say="${esc(c.w)}" aria-label="Nghe ${esc(c.w)}">🔊</button><button class="btn sm md-del${S.armed===k?" arm":""}" data-del="${esc(k)}">${S.armed===k?"Chắc chắn?":"Xoá"}</button></div></div>`; }).join(""):`<div class="md-empty">Không có thẻ khớp bộ lọc.</div>`;
    $("#mdPg",root).innerHTML=pages>1?`<button class="btn sm" data-pg="-1" ${S.page===0?"disabled":""}>‹ Trước</button><span class="small">${S.page+1} / ${pages}</span><button class="btn sm" data-pg="1" ${S.page>=pages-1?"disabled":""}>Sau ›</button>`:"";
  }
  stats(); list();
  $("#mdQ",root).oninput=e=>{ S.q=e.target.value; S.page=0; list(); };
  $("#mdSort",root).onchange=e=>{ S.sort=e.target.value; S.page=0; list(); };
  $("#mdCsv",root).onclick=exportCsv; $("#mdPrint",root).onclick=()=>doPrint(root);
  root.addEventListener("click",e=>{
    const t=e.target.closest("button"); if(!t) return;
    if(t.dataset.deck!==undefined&&t.classList.contains("md-chip")){ S.deck=t.dataset.deck; S.page=0; stats(); list(); }
    else if(t.dataset.pg){ S.page+=+t.dataset.pg; list(); window.scrollTo({top:0}); }
    else if(t.dataset.say){ e.stopPropagation(); window.Speech&&Speech.speak(t.dataset.say); }
    else if(t.dataset.del){ const k=t.dataset.del; clearTimeout(S.armT);
      if(S.armed===k){ S.armed=null;
        if(A.SRS&&typeof A.SRS.remove==="function") A.SRS.remove(k); else delete A.state.cards[k]; (A.state.delCards=A.state.delCards||{})[k]=Date.now();
        A.save(); A.toast("Đã xoá thẻ"); stats(); list(); }
      else{ S.armed=k; S.armT=setTimeout(()=>{ S.armed=null; list(); },3000); list(); } }
  },true);
});
if(/^#\/my-deck$/.test(location.hash)&&A.render) A.render();
})();
