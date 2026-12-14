/* Cacao English — vocabulary roadmap + mind maps */
(function(){
const A = window.App, {route,view,$,$$,esc} = A, ic = A.ic;
const MM = window.MINDMAPS || [];
const ROAD = [
 ["me","Bản thân & gia đình","A1","👨‍👩‍👧"],["home","Nhà cửa & sinh hoạt","A1","🏠"],["food","Ăn uống","A1","🍜"],
 ["shopping","Mua sắm & tiền bạc","A2","🛍️"],["travel","Đi lại & du lịch","A2","✈️"],["health","Sức khoẻ & cơ thể","A2","🩺"],
 ["work","Công việc & văn phòng","B1","💼"],["feelings","Cảm xúc","B1","💗"],["tech","Công nghệ & mạng xã hội","B1","📱"],
 ["nature","Môi trường & thời tiết","B1","🌿"],["study","Giáo dục & học tập","B2","🎓"],["economy","Kinh doanh & kinh tế","B2","📈"]];
const POS = {n:["Danh từ","#5B7FA6"],v:["Động từ","#B8654A"],adj:["Tính từ","#5E8A5A"],adv:["Trạng từ","#8C6BA8"]};
const T = id => MM.find(m=>m.id===id);
const allWords = t => t.branches.flatMap(b=>b.words);
const st = w => { const c=A.state.cards[w.toLowerCase()]; return !c?"none":c.ivl>=21?"master":(c.reps>=1?"learned":"added"); };
const prog = t => { const ws=allWords(t); return {n:ws.length, done:ws.filter(w=>["learned","master"].includes(st(w[0]))).length, added:ws.filter(w=>st(w[0])!=="none").length}; };
// make words known to the dictionary/flashcards
MM.forEach(t=>t.branches.forEach(b=>b.words.forEach(([w,p,vi,fam])=>{ const k=w.toLowerCase(); if(!A.DICT[k]) A.DICT[k]={w,ipa:"",vi:vi+(fam?` · họ từ: ${fam}`:""),ex:"",src:"Sơ đồ "+t.name}; })));

/* ---------------- ROADMAP ---------------- */
route(/^\/mindmap$/, ()=>{
  const v=view();
  v.innerHTML=`${A.backLink("/train","Luyện tập")}<section class="mm-hero reveal"><div><div class="eyebrow">Lộ trình từ vựng</div><h1 class="display" style="margin:6px 0">Học từ theo sơ đồ tư duy</h1>
    <p class="sub">12 chủ đề từ A1 đến B2. Mỗi chủ đề có 30–50 từ chia thành các nhánh nhỏ, mỗi từ kèm cả họ từ (danh từ, động từ, tính từ, trạng từ) để bạn dùng linh hoạt.</p>
    <div class="row wrap" style="gap:6px;margin-top:8px">${Object.values(POS).map(([n,c])=>`<span class="skt" style="--c:${c};font-size:12px;padding:3px 10px">${n}</span>`).join("")}</div></div><div class="mm-hero-art">🧠</div></section>
  <div class="road">${ROAD.map(([id,name,lv,e],i)=>{ const t=T(id); const p=t?prog(t):null; const pct=p?Math.round(p.done/p.n*100):0;
    return `<a class="road-node ${t?"":"soon"} ${i%2?"r":"l"}" ${t?`href="#/mindmap/${id}"`:""} style="--c:${t?t.color:"#B9A994"}">
      <span class="rn-dot"><span>${e}</span><svg viewBox="0 0 36 36" class="rn-ring"><circle cx="18" cy="18" r="16" pathLength="100" stroke-dasharray="${pct} 100"/></svg></span>
      <span class="rn-t"><small>Chặng ${i+1} · ${lv}</small><b>${esc(name)}</b><small>${t?`${p.n} từ · đã học ${p.done}`:"Đang biên soạn"}</small></span></a>`; }).join("")}</div>`;
});

/* ---------------- MIND MAP ---------------- */
function mapSVG(t){
  const W=1100,H=860,cx=W/2,cy=H/2,B=t.branches.length,R1=230,R2=120;
  let out=`<svg class="mmsvg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Sơ đồ tư duy ${esc(t.name)}">`;
  let lines="", nodes="";
  const leaves=[], brs=[];
  t.branches.forEach((b,bi)=>{
    const a=-Math.PI/2+bi*2*Math.PI/B; const bx=cx+Math.cos(a)*R1, by=cy+Math.sin(a)*R1*0.82; brs.push({b,bi,a,bx,by});
    lines+=`<path d="M${cx} ${cy} Q${(cx+bx)/2+Math.sin(a)*30} ${(cy+by)/2-Math.cos(a)*30} ${bx} ${by}" stroke="${t.color}" stroke-width="7" fill="none" stroke-linecap="round" opacity=".55"/>`;
    const n=b.words.length, spread=Math.min(Math.PI*1.25, n*0.3);
    b.words.forEach((w,wi)=>{ const la=a-spread/2+spread*(wi/(Math.max(1,n-1))); leaves.push({w,bx,by,la,rr:R2+(wi%2?42:0)}); });
  });
  const box=L=>{ L.lx=L.bx+Math.cos(L.la)*L.rr; L.ly=L.by+Math.sin(L.la)*L.rr*0.78; L.anchor=Math.cos(L.la)>=0?"start":"end"; const tw=L.w[0].length*10+4;
    const x0=L.anchor==="start"?L.lx-8:L.lx-14-tw; return {x0,x1:x0+tw+22,y0:L.ly-13,y1:L.ly+13}; };
  const hit=(p,q)=>p.x0<q.x1&&q.x0<p.x1&&p.y0<q.y1&&q.y0<p.y1;
  const brHit=r=>brs.some(B2=>r.x1>B2.bx-48&&r.x0<B2.bx+48&&r.y1>B2.by-48&&r.y0<B2.by+48)||(r.x1>cx-78&&r.x0<cx+78&&r.y1>cy-78&&r.y0<cy+78);
  for (let it=0; it<40; it++){ let moved=false; const bx=leaves.map(box);
    for (let i=0;i<leaves.length;i++){ let bad=brHit(bx[i]); for (let j=0;j<i&&!bad;j++) if (hit(bx[i],bx[j])) bad=true;
      if (bad && leaves[i].rr<R2+150){ leaves[i].rr+=14; moved=true; bx[i]=box(leaves[i]); } }
    if (!moved) break; }
  leaves.forEach(L=>{ box(L); const {w,lx,ly,anchor}=L; const s=st(w[0]); const dx=anchor==="start"?10:-10, dy=5;
    lines+=`<path d="M${L.bx} ${L.by} L${lx} ${ly}" stroke="${t.color}" stroke-width="2" opacity=".35"/>`;
    nodes+=`<g class="leaf ${s}" data-w="${esc(w[0])}" tabindex="0"><circle cx="${lx}" cy="${ly}" r="7" fill="${s==="none"?"#fff":s==="master"?"#E2B54A":t.color}" stroke="${t.color}" stroke-width="2.5"/><text x="${lx+dx}" y="${ly+dy}" text-anchor="${anchor}" font-size="19" font-weight="600">${esc(w[0])}</text></g>`; });
  brs.forEach(({b,bi,bx,by})=>{ nodes+=`<g class="br" data-b="${bi}"><circle cx="${bx}" cy="${by}" r="44" fill="#FFFBF4" stroke="${t.color}" stroke-width="4"/><text x="${bx}" y="${by-4}" text-anchor="middle" font-size="26">${b.e}</text><text x="${bx}" y="${by+20}" text-anchor="middle" font-size="13" font-weight="800" fill="${t.color}">${esc(b.en)}</text></g>`; });
  out+=lines+`<circle cx="${cx}" cy="${cy}" r="74" fill="${t.color}"/><circle cx="${cx}" cy="${cy}" r="74" fill="url(#mmg)" opacity=".35"/><defs><radialGradient id="mmg" cx=".35" cy=".3"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
    <text x="${cx}" y="${cy-8}" text-anchor="middle" font-size="40">${t.e}</text><text x="${cx}" y="${cy+30}" text-anchor="middle" font-size="${t.en.length>16?14:18}" font-weight="800" fill="#fff">${esc(t.en)}</text>`+nodes+`</svg>`;
  return out;
}
function sheet(t,w){
  const [word,pos,vi,fam]=w; const P=POS[pos]||["",t.color]; const s=st(word);
  const forms=(fam||"").split(/,\s*/).filter(Boolean).map(f=>{ const m=f.match(/^(.*?)\s*\(([^)]*)\)$/); return m?[m[1],m[2]]:[f,""]; });
  const el=document.createElement("div"); el.className="overlay in"; el.id="gameOv";
  el.innerHTML=`<div class="ov-back"></div><div class="ov-card mm-sheet"><span class="skt" style="--c:${P[1]}">${P[0]}</span>
    <h2 class="display" style="font-size:40px;margin:10px 0 2px">${esc(word)}</h2><p class="sub" style="margin:0">${esc(vi)}</p>
    <div class="row" style="justify-content:center;gap:8px;margin:12px 0">${A.speakBtn(word,"btn sm","&nbsp;Nghe")}<button class="btn sm" data-say="${esc(word)}" data-slow>${ic("turtle")} Chậm</button></div>
    ${forms.length?`<div class="fam"><b class="small">Họ từ</b>${forms.map(([f,p])=>`<button class="fam-i" data-say="${esc(f)}"><span>${esc(f)}</span>${p?p.split(/,\s*/).map(x=>`<i class="skt" style="--c:${(POS[x.trim()]||["","#A88A5C"])[1]}">${esc(x.trim())}</i>`).join(""):""}</button>`).join("")}</div>`:""}
    <div class="row wrap" style="justify-content:center;gap:8px;margin-top:14px">${s==="none"?`<button class="btn primary" id="addW">Thêm vào flashcard</button>`:`<span class="badge green">${s==="master"?"Đã nhớ lâu ✨":"Đã có trong flashcard"}</span>`}<button class="btn ghost" id="cls">Đóng</button></div></div>`;
  document.body.appendChild(el); addEventListener("hashchange",()=>el.remove(),{once:true}); Speech.speak(word);
  el.querySelector(".ov-back").onclick=()=>el.remove(); $("#cls",el).onclick=()=>el.remove();
  const ad=$("#addW",el); if(ad) ad.onclick=()=>{ A.SRS.add(word,"mm-"+t.id,false); A.save(); Fun.sfx("right"); el.remove(); A.toast(`Đã thêm “${word}” vào flashcard`); A.render(); };
}
route(/^\/mindmap\/(\w+)$/, id=>{
  const t=T(id); if(!t) return A.go("/mindmap"); const v=view(); const p=prog(t);
  v.innerHTML=`${A.backLink("/mindmap","Lộ trình từ vựng")}<div class="row between reveal" style="align-items:flex-end;gap:12px;flex-wrap:wrap"><div><div class="eyebrow">${esc(t.level)} · ${p.n} từ · ${t.branches.length} nhánh</div><h1 class="display" style="margin:4px 0">${t.e} ${esc(t.name)}</h1></div>
    <div class="row wrap" style="gap:8px"><button class="btn primary" id="learnAll">${ic("cards")} Học cả chủ đề</button><a class="btn" href="#/mindmap/${id}/quiz">${ic("check")} Kiểm tra</a></div></div>
    <div class="bar big reveal" style="margin:12px 0"><i style="width:${Math.round(p.done/p.n*100)}%;background:${t.color}"></i></div><p class="small muted reveal">Đã học ${p.done}/${p.n} · chạm vào một từ trên sơ đồ để nghe, xem họ từ và thêm vào flashcard. Chấm tròn đầy màu là từ đã học, vàng là từ đã nhớ lâu.</p>
    <div class="mm-wrap glass reveal" style="--c:${t.color}">${mapSVG(t)}</div>
    ${t.branches.map((b,bi)=>`<section class="mm-branch reveal" style="--c:${t.color}"><div class="row between"><h2>${b.e} ${esc(b.n)} <small class="muted">${esc(b.en)}</small></h2><button class="btn sm" data-learn="${bi}">Học nhánh này</button></div>
      <div class="mm-chips">${b.words.map(w=>`<button class="mm-chip ${st(w[0])}" data-w="${esc(w[0])}"><b>${esc(w[0])}</b><i class="skt" style="--c:${(POS[w[1]]||["",t.color])[1]}">${w[1]}</i><small>${esc(w[2])}</small>${w[3]?`<em>+ ${w[3].split(",").length} dạng</em>`:""}</button>`).join("")}</div></section>`).join("")}`;
  const wrap=$(".mm-wrap",v); requestAnimationFrame(()=>{ wrap.scrollLeft=(wrap.scrollWidth-wrap.clientWidth)/2; });
  const find=w=>allWords(t).find(x=>x[0]===w);
  $$("[data-w]",v).forEach(e=>e.addEventListener("click",()=>sheet(t,find(e.dataset.w))));
  const markToday=()=>{ const r=A.todayRec(); r.extras=r.extras||[]; if(!r.extras.includes("mm")) r.extras.push("mm"); };
  const learn=ws=>{ markToday(); let n=0; ws.forEach(w=>{ if(A.SRS.add(w[0],"mm-"+t.id,false)) n++; }); A.save(); A.toast(n?`Đã thêm ${n} từ vào flashcard. Bắt đầu học nhé!`:"Các từ này đã có trong flashcard."); A.go("/review"); };
  $("#learnAll",v).onclick=()=>learn(allWords(t));
  $$("[data-learn]",v).forEach(b=>b.onclick=()=>learn(t.branches[+b.dataset.learn].words));
});

/* ---------------- quiz ---------------- */
route(/^\/mindmap\/(\w+)\/quiz$/, id=>{
  const t=T(id); if(!t) return A.go("/mindmap"); const v=view(); const pool=A.shuffle(allWords(t).slice()).slice(0,10); let i=0, ok=0;
  function draw(){ if(i>=pool.length) return end(); const w=pool[i]; const opts=A.shuffle(allWords(t).filter(x=>x[0]!==w[0])).slice(0,3).concat([w]); const sh=A.shuffle(opts); const rev=i%2===1;
    v.innerHTML=`${A.backLink("/mindmap/"+id,t.name)}<div class="hunt reveal"><div class="row between"><span class="badge">Kiểm tra · ${i+1}/${pool.length}</span><span class="badge">${ok} ✓</span></div><div class="bar" style="margin:10px 0 18px"><i style="width:${i/pool.length*100}%;background:${t.color}"></i></div>
      <div class="hunt-card glass"><div class="en-big">${rev?esc(w[0]):esc(w[2])}</div><p class="muted small">${rev?"Chọn nghĩa tiếng Việt đúng":"Chọn từ tiếng Anh đúng"}</p></div>
      <div class="opts g2">${sh.map(o=>`<button class="opt lg" data-k="${esc(o[0])}">${esc(rev?o[2]:o[0])}</button>`).join("")}</div></div>`;
    $$(".opt",v).forEach(b=>b.onclick=()=>{ const good=b.dataset.k===w[0]; b.classList.add(good?"right":"wrong"); Fun.sfx(good?"right":"wrong"); Speech.speak(w[0]); if(good) ok++; else $$(".opt",v).forEach(x=>{ if(x.dataset.k===w[0]) x.classList.add("right"); }); $$(".opt",v).forEach(x=>x.disabled=true); setTimeout(()=>{ i++; draw(); },good?650:1300); }); }
  function end(){ const sc=Math.round(ok/pool.length*100); A.addXP(15); A.state.flags["mm_"+id]=Math.max(A.state.flags["mm_"+id]||0,sc); A.save();
    v.innerHTML=A.backLink("/mindmap/"+id,t.name)+Fun.result(sc,`<p class="muted small">${ok}/${pool.length} câu đúng.</p><div class="row wrap" style="justify-content:center;margin-top:14px"><a class="btn primary" href="#/mindmap/${id}">Về sơ đồ</a><a class="btn" href="#/mindmap/${id}/quiz">Làm lại</a></div>`,"Kiểm tra: "+t.name); }
  draw();
});
})();
