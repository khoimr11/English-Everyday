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
  if (lv==="A1") out.push({k:"sound", t:"Phòng khám phát âm", s:"9 lỗi người Việt hay mắc", e:"👄", href:"#/clinic", done:Object.keys(st.flags.clinic||{}).length>=(window.CLINIC||[]).length, part:Object.keys(st.flags.clinic||{}).length/((window.CLINIC||[]).length||9)});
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

/* Discovery strip: the standout features, shown on Today and Train */
(function(){
const A=window.App;
A.featureStrip=function(title){
  const V=window.VOCAB; let nx=null; try{ nx=V&&V.next&&V.next(); }catch(e){}
  const nid=nx&&(nx.id||nx[0]); const fr=window.Story?Story.FRIENDS.filter(f=>Story.rarity(f[0])>0).length:0;
  const items=[
    ["#/smart","🧠","Ôn tập thông minh",((A.SRS.due().length+((A.state.flags||{}).miss||[]).length)||"Vài")+" từ cần ôn · 5 phút","#2F6F6A"],
    ["#/grammar","📐","Ngữ pháp A1 → C1","70 bài + phát âm đuôi -s/-ed","#6B5BA8"],
    ["#/knowledge","📚","Bản đồ kiến thức","Từ vựng, ngữ pháp, phát âm…","#6B5BA8"],
    ["#/roadmap","🗺️","Bản đồ A1 → B2","Xem bạn đang ở đâu","#5B7FA6"],
    ["#/friends","🃏","Bạn bè của Cacao",fr+"/12 thẻ · truyện 3 chương","#C2566E"],
    ["#/clinic","👄","Phòng khám phát âm","10 lỗi: th, s cuối, -ed, chữ câm…","#5E8A5A"],
    [nid?`#/mindmap/${nid}/audio`:"#/mindmap","🎧","Nghe rảnh tay","Học khi đi xe, nấu ăn","#8B5CA8"],
    ["#/reflex","🗣️","Phản xạ nói","Nói câu tiếng Anh trong 6 giây","#E8833A"],
    ["#/speedmatch","⚡","Đấu nhanh 60 giây","Kỷ lục: "+((A.state.flags||{}).speedBest||0)+" cặp","#D49A2E"],
    ["#/league","🏆","Giải đấu tuần","Leo hạng cùng bạn bè","#B8654A"]];
  return `<section class="fs reveal"><div class="fs-h"><h2>${title||"Khám phá"}</h2><span class="small muted">Vuốt để xem thêm →</span></div><div class="fs-row">${items.map(([h,e,t,s,c],k)=>`<a class="fs-card" href="${h}" style="--c:${c};--k:${k}"><span class="fs-art">${window.Art?Art.img(e,64,"floaty"):e}</span><b>${t}</b><small>${s}</small></a>`).join("")}</div></section>`;
};
})();

/* Me tab: progress per vocabulary world + light haptics on buttons */
(function(){
const A=window.App;
A.worldStats=function(){ const W=window.VOCAB_WORLDS||[]; const cards=Object.values(A.state.cards||{});
  const rows=W.map(w=>{ const ids=w.topics.map(t=>t[0]); const learned=cards.filter(c=>ids.some(id=>c.deck==="mm-"+id)&&c.reps>=1).length; const cr=ids.reduce((a,id)=>a+(A.crowns?A.crowns(id):0),0); return {w,learned,cr,max:ids.length*5}; });
  const top=Math.max(1,...rows.map(r=>r.learned));
  return `<section class="section"><div class="section-head reveal"><h2>Tiến độ 12 vùng từ vựng</h2><a class="small" href="#/mindmap">Mở bản đồ</a></div><div class="glass card reveal ws-box">${rows.map(r=>`<a class="ws-row" href="#/mindmap/w/${r.w.id}" style="--c:${r.w.color}"><span class="ws-e">${window.Art?Art.img(r.w.e,30):r.w.e}</span><span class="ws-n"><b>${r.w.name}</b><small>${r.learned} từ · ${r.cr}/${r.max} 👑</small></span><span class="ws-bar"><i style="width:${Math.max(r.learned?4:0,r.learned/top*100)}%"></i><i class="cr" style="width:${r.cr/r.max*100}%"></i></span></a>`).join("")}</div></section>`; };
document.addEventListener("pointerdown",e=>{ const b=e.target.closest&&e.target.closest(".btn,.ls-opt,.fs-card,.chip,.hf-b,.tabbar a"); if(b&&navigator.vibrate&&((A.state.settings||{}).haptics!==false)) try{navigator.vibrate(6)}catch(_){} },{passive:true});
})();
