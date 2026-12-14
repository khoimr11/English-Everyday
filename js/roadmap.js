/* Cacao English — Unified A1→B2 roadmap: grammar units, vocabulary worlds, readings, chats and a level checkpoint on one path */
(function(){
const A = window.App, {route,view,$,$$,esc} = A;
const LV = [
  {id:"A1", name:"Khởi hành", e:"🌱", color:"#6FA05A", sky:"#EAF4DF", can:"Chào hỏi, giới thiệu bản thân, nói về một ngày của mình bằng câu ngắn.", words:"~600 từ"},
  {id:"A2", name:"Tự đi lại", e:"🧭", color:"#D49A2E", sky:"#FBF0D9", can:"Mua sắm, gọi món, hỏi đường, kể chuyện đã qua bằng câu đơn giản.", words:"~1.500 từ"},
  {id:"B1", name:"Tự tin giao tiếp", e:"🚀", color:"#5B7FA6", sky:"#E3ECF6", can:"Họp ngắn, viết email công việc, nêu ý kiến và giải thích lý do.", words:"~3.000 từ"},
  {id:"B2", name:"Trôi chảy", e:"🏆", color:"#8B5CA8", sky:"#EFE5F5", can:"Thảo luận chủ đề trừu tượng, thuyết trình, đàm phán, đọc báo không cần dịch.", words:"~5.000 từ"}
];
const lvOf = s => (s||"").slice(0,2).toUpperCase();
function nodes(lv){
  const st=A.state, out=[];
  (window.UNITS||[]).filter(u=>lvOf(u.level)===lv).forEach(u=>out.push({k:"unit", t:u.title, s:"Bài "+u.id+" · ngữ pháp & 4 kỹ năng", e:"📘", href:"#/unit/"+u.id, done: A.unitDone? A.unitDone(u.id):false}));
  (window.VOCAB_WORLDS||[]).filter(w=>w.level===lv).forEach(w=>{ const ids=w.topics.map(t=>t[0]); const c=ids.filter(id=>A.crowns&&A.crowns(id)>0).length;
    out.push({k:"world", t:"Thế giới "+w.name, s:`${c}/${ids.length} chủ đề có vương miện`, e:w.e, href:"#/mindmap/w/"+w.id, done:c>=ids.length, part:c/ids.length}); });
  const reads=(window.LIBRARY||[]).filter(r=>lvOf(r.level)===lv), rd=reads.filter(r=>st.library&&st.library[r.id]!=null).length;
  if (reads.length) out.push({k:"read", t:"Thư viện đọc "+lv, s:`${rd}/${reads.length} bài đã đọc`, e:"📚", href:"#/library", done:rd>=reads.length, part:rd/reads.length});
  const chats=(window.CHATS||[]).filter(c=>lvOf(c.level)===lv), cd=chats.filter(c=>(st.chats||[]).some(r=>r.id===c.id)).length;
  if (chats.length) out.push({k:"chat", t:"Hội thoại nhập vai "+lv, s:`${cd}/${chats.length} cuộc trò chuyện`, e:"💬", href:"#/speak", done:cd>=chats.length, part:cd/chats.length});
  if (lv==="A1") out.push({k:"sound", t:"Phòng khám phát âm", s:"6 lỗi người Việt hay mắc", e:"👄", href:"#/clinic", done:Object.keys(st.flags.clinic||{}).length>=6, part:Object.keys(st.flags.clinic||{}).length/6});
  out.push({k:"boss", t:"Cửa ải "+lv, s:"Bài kiểm tra trình độ để mở cấp tiếp theo", e:"🏰", href:"#/test", done:(st.tests||[]).some(t=>t.overall!=null&&LV.findIndex(l=>l.id===lvOf(A.lvName?A.lvName(t.overall):""))>LV.findIndex(l=>l.id===lv))});
  return out;
}
const pct = ns => Math.round(ns.reduce((a,n)=>a+(n.done?1:(n.part||0)),0)/ns.length*100);
route(/^\/roadmap$/, ()=>{
  const v=view(); const all=LV.map(l=>({l, ns:nodes(l.id)})); all.forEach(x=>x.p=pct(x.ns));
  const curI=Math.max(0,all.findIndex(x=>x.p<100)); let first=true;
  v.innerHTML=`<section class="rm-hero reveal"><div class="eyebrow">Lộ trình A1 → B2</div><h1 class="display">Một con đường, <span class="hl">bốn cột mốc.</span></h1>
    <p class="sub">Bài học ngữ pháp, thế giới từ vựng, bài đọc và hội thoại được xếp theo đúng trình độ. Cứ đi lần lượt, mỗi trạm sáng lên khi bạn hoàn thành.</p>
    <div class="rm-sum">${all.map((x,i)=>`<a href="#rm-${x.l.id}" class="rm-pill ${i===curI?"cur":""}" style="--c:${x.l.color}"><b>${x.l.id}</b><i style="--p:${x.p}"></i><small>${x.p}%</small></a>`).join("")}</div></section>
  ${all.map((x,i)=>`<section class="rm-lv reveal" id="rm-${x.l.id}" style="--c:${x.l.color};--sky:${x.l.sky}">
    <header class="rm-head"><span class="rm-badge">${Art.img(x.l.e,64)}</span><div><div class="eyebrow">Cấp ${x.l.id} · ${x.l.words}</div><h2>${esc(x.l.name)}</h2><p>${esc(x.l.can)}</p></div><div class="rm-ring" style="--p:${x.p}"><b>${x.p}%</b></div></header>
    <ol class="rm-path">${x.ns.map((n,j)=>{ const here = i===curI && !n.done && first; if(here) first=false;
      return `<li class="rm-n rm-${n.k} ${n.done?"done":""} ${here?"here":""}" style="--k:${j};--x:${[0,1,2,1][j%4]}"><a href="${n.href}"><span class="rm-dot">${n.done?"✓":Art.img(n.e,40)}</span><span class="rm-t"><b>${esc(n.t)}</b><small>${esc(n.s)}</small></span>${here?`<span class="rm-cat">${Fun.mascot("happy",56,"float")}<em>Bạn ở đây</em></span>`:""}</a></li>`; }).join("")}</ol>
  </section>`).join("")}`;
  const h=$(".rm-n.here",v); if(h) setTimeout(()=>h.scrollIntoView({behavior:"smooth",block:"center"}),500);
  $$(".rm-pill",v).forEach(a=>a.onclick=e=>{ e.preventDefault(); $(a.getAttribute("href"),v).scrollIntoView({behavior:"smooth"}); });
});
window.ROADMAP_LV = LV;
})();
