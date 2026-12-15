/* Cacao English — Vocabulary worlds: world map → topic path → mind map → picture flashcards → quiz */
(function(){
const A = window.App, {route,view,$,$$,esc} = A, ic = A.ic;
const WORLDS = window.VOCAB_WORLDS || [];
const POS = {n:["Danh từ","#5B7FA6"],v:["Động từ","#B8654A"],adj:["Tính từ","#5E8A5A"],adv:["Trạng từ","#8C6BA8"],phr:["Cụm từ","#A88A5C"],prep:["Giới từ","#3E6E8E"],conj:["Liên từ","#6B5BA8"],idiom:["Thành ngữ","#C2566E"],exc:["Cảm thán","#C98A2E"]};
const allWords = t => t.branches.flatMap(b=>b.words);
const IPA = w => (window.IPA||{})[String(w).toLowerCase()]||"";
const MN = w => (window.MNEMO||{})[String(w).toLowerCase()]||"";
const TOPICS = {};           // id -> {id,name,en,level,e,color,world,branches:[{n,en,e,words:[[w,pos,vi,fam,e,ex,exvi]]}]}
const LOADED = {};
const VER = (()=>{ const s=document.querySelector('script[src*="js/vocab.js"]'); const m=s&&s.src.match(/v=(\w+)/); return m?m[1]:"1"; })();
const meta = id => { for (const w of WORLDS){ const i=w.topics.findIndex(t=>t[0]===id); if (i>=0) return {world:w, idx:i, id, name:w.topics[i][1], e:w.topics[i][2], level:w.topics[i][3]||w.level, color:w.color}; } return null; };
const parse = txt => String(txt).trim().split("\n").map(l=>l.trim()).filter(Boolean).map(l=>{ const [w,pos,vi,e,ex,exvi,fam]=l.split("|").map(x=>(x||"").trim()); return [w,pos,vi,fam||"",e||"",ex||"",exvi||""]; });

function register(id, data){
  const m=meta(id)||{name:data.name||id,e:data.e||"📘",level:data.level||"",color:data.color||"#B8654A",world:null};
  const t={id, name:data.name||m.name, en:data.en||"", level:data.level||m.level, e:data.e||m.e, color:data.color||m.color, world:m.world&&m.world.id,
    branches:data.branches.map(b=>Array.isArray(b)?{n:b[0],en:b[1],e:b[2],words:typeof b[3]==="string"?parse(b[3]):b[3]}:b)};
  let T0=t;
  if (TOPICS[id]){ T0=TOPICS[id]; const have=new Set(T0.branches.flatMap(b=>b.words.map(w=>w[0].toLowerCase()))); t.branches.forEach(b=>{ b.words=b.words.filter(w=>!have.has(w[0].toLowerCase())); if(b.words.length) T0.branches.push(b); }); }
  else TOPICS[id]=t;
  t.branches.forEach(b=>b.words.forEach(w=>{ const k=w[0].toLowerCase(); const d=A.DICT[k];
    if (!d || !d.e) A.DICT[k]={...(d||{}), w:w[0], ipa:(d&&d.ipa)||IPA(w[0]), vi:(d&&d.vi)||w[2], ex:(d&&d.ex)||w[5], exvi:w[6], e:w[4]||b.e, src:"Từ vựng · "+T0.name}; }));
  const f=A.state.flags; f.mmn=f.mmn||{}; f.mmn[id]=allWords(T0).length;
}
const VOCAB = window.VOCAB = {
  TOPICS, WORLDS, meta, POS,
  pack(worldId, topics){ Object.entries(topics).forEach(([id,d])=>register(id,d)); },
  load(worldId){ if (LOADED[worldId]) return LOADED[worldId]===true?Promise.resolve():LOADED[worldId];
    const w=WORLDS.find(x=>x.id===worldId); const files=(w&&w.files)||[worldId];
    const one=f=>new Promise(res=>{ const s=document.createElement("script"); s.src=`js/vocab/${f}.js?v=${VER}`; s.onload=res; s.onerror=res; document.head.appendChild(s); });
    const p=files.reduce((acc,f)=>acc.then(()=>one(f)),Promise.resolve()).then(()=>{ LOADED[worldId]=true; }); LOADED[worldId]=p; return p; },
  topic(id){ const m=meta(id); if(!m) return Promise.resolve(TOPICS[id]||null); return VOCAB.load(m.world.id).then(()=>TOPICS[id]||null); },
  next(){ for (const w of WORLDS) for (const [id] of w.topics){ const n=(A.state.flags.mmn||{})[id]; const d=doneN(id); if (n==null || d<n) return meta(id); } return meta(WORLDS[0].topics[0][0]); }
};
// legacy topics (first 12) shipped in data-mindmap.js
(window.MINDMAPS||[]).forEach(t=>{ if (!TOPICS[t.id]) register(t.id,{name:t.name,en:t.en,level:t.level,e:t.e,color:t.color,branches:t.branches}); });

const st = w => { const c=A.state.cards[w.toLowerCase()]; return !c?"none":c.ivl>=21?"master":(c.reps>=1?"learned":"added"); };
const doneN = id => Object.values(A.state.cards).filter(c=>c.deck==="mm-"+id&&c.reps>=1).length;
const addedN = id => Object.values(A.state.cards).filter(c=>c.deck==="mm-"+id).length;
const ready = id => !!TOPICS[id] || ((A.state.flags.mmn||{})[id]>0);
const avail = w => w.topics.filter(([id])=>ready(id)||LOADED[w.id]===undefined).length;
const pic = (e,size,cls) => window.Art ? Art.img(e,size,cls) : `<span style="font-size:${size*.8}px">${e}</span>`;
const wpic = (w,size,cls,fb) => window.Art ? Art.word(w[0], w[4], fb, size, cls) : `<span style="font-size:${size*.8}px">${w[4]||fb||""}</span>`;
function remember(w, t){ const k=w[0].toLowerCase(); A.state.vdict=A.state.vdict||{}; A.state.vdict[k]={w:w[0],ipa:IPA(w[0]),vi:w[2],ex:w[5],exvi:w[6],e:w[4]||"",src:"Từ vựng · "+t.name}; }
function addWords(ws, t){ let n=0; ws.forEach(w=>{ remember(w,t); if (A.SRS.add(w[0],"mm-"+t.id,false)) n++; }); const r=A.todayRec(); r.extras=r.extras||[]; if(!r.extras.includes("mm")) r.extras.push("mm"); A.save(); return n; }
const ring = (pct,c) => `<svg viewBox="0 0 36 36" class="vw-ring"><circle cx="18" cy="18" r="16" class="bg"/><circle cx="18" cy="18" r="16" pathLength="100" stroke-dasharray="${pct} 100" style="stroke:${c}"/></svg>`;
const loading = () => `<div class="vw-loading"><div class="dots"><i></i><i></i><i></i></div><p class="muted small">Đang mở chủ đề…</p></div>`;

/* ---------------- WORLD MAP ---------------- */
route(/^\/mindmap$/, ()=>{
  const v=view(); const totalTopics=WORLDS.reduce((a,w)=>a+w.topics.length,0);
  const learned=Object.values(A.state.cards).filter(c=>/^mm-/.test(c.deck)&&c.reps>=1).length;
  const knownTotal=Object.values(A.state.flags.mmn||{}).reduce((a,b)=>a+b,0);
  v.innerHTML=`${A.backLink("/train","Luyện tập")}
  <section class="vw-hero reveal"><div class="vw-hero-t"><div class="eyebrow">Thế giới từ vựng</div><h1 class="display">Mỗi chủ đề là<br>một hòn đảo nhỏ</h1>
    <p class="sub">${WORLDS.length} vùng đất, ${totalTopics} chủ đề, từ A1 tới B2. Mỗi từ có hình minh hoạ, câu ví dụ, họ từ và giọng đọc.</p>
    <div class="vw-stats"><span><b>${learned}</b> từ đã học</span><span><b>${totalTopics}</b> chủ đề</span><span><b>5.000+</b> từ có hình</span></div></div>
    <div class="vw-hero-art"><div class="orb">${pic("🗺️",150,"floaty")}</div>${pic("📚",70,"floaty d1 sat a")}${pic("✨",46,"floaty d2 sat b")}${pic("🌏",62,"floaty d3 sat c")}</div></section>
  <a class="rm-cta reveal" href="#/friends" style="background:linear-gradient(120deg,#FBE8D6,#F3E0F0)">🃏 <b>Những người bạn của Cacao · ${window.Story?Story.FRIENDS.filter(f=>Story.rarity(f[0])>0).length:0}/12 thẻ</b><small>Mỗi vùng có một người bạn và câu chuyện 3 chương, mở dần khi bạn học</small></a>
  <div class="vw-grid">${WORLDS.map((w,i)=>{ const ids=w.topics.map(t=>t[0]); const d=ids.reduce((a,id)=>a+doneN(id),0); const n=ids.reduce((a,id)=>a+((A.state.flags.mmn||{})[id]||0),0);
    return `<a class="vw-card reveal" href="#/mindmap/w/${w.id}" style="--c:${w.color};--i:${i}">
      <div class="vw-art">${pic(w.e,104,"floaty")}</div>
      <div class="vw-body"><small>Vùng ${i+1} · ${esc(w.level)}</small><h3>${esc(w.name)}</h3><p>${esc(w.blurb)}</p>
      <div class="vw-mini">${w.topics.slice(0,8).map(t=>`<span title="${esc(t[1])}">${pic(t[2],26)}</span>`).join("")}</div>
      <div class="vw-foot"><span>${w.topics.length} chủ đề${n?` · ${n} từ`:""}</span><span>${d?`Đã học ${d}`:"Bắt đầu →"}</span></div></div></a>`; }).join("")}</div>`;
});

/* ---------------- WORLD PATH ---------------- */
route(/^\/mindmap\/w\/(\w+)$/, wid=>{
  const w=WORLDS.find(x=>x.id===wid); if(!w) return A.go("/mindmap"); const v=view(); const wi=WORLDS.indexOf(w);
  const draw=()=>{ v.innerHTML=`${A.backLink("/mindmap","Thế giới từ vựng")}
    <section class="vp-hero reveal" style="--c:${w.color}"><div class="vp-art">${pic(w.e,150,"floaty")}</div><div><div class="eyebrow" style="color:#fff;opacity:.85">Vùng ${wi+1} · ${esc(w.level)}</div><h1 class="display">${esc(w.name)}</h1><p>${esc(w.blurb)}</p><a class="btn sm" href="#/mindmap/w/${w.id}/quiz" style="margin-top:12px;background:rgba(255,255,255,.92);color:#2A1A12">🏆 Ôn tập cả vùng · 15 câu</a> <a class="btn sm" href="#/mindmap/w/${w.id}/skip" style="margin-top:12px;background:rgba(0,0,0,.22);color:#fff">⏩ Kiểm tra vượt cấp</a></div></section>
    ${window.Story?Story.panel(wid):""}
    ${A.certButton?A.certButton(w):""}
    <div class="vp-path" style="--c:${w.color}">${w.topics.map(([id,name,e],k)=>{ const has=!!TOPICS[id]; const n=has?allWords(TOPICS[id]).length:0; const d=doneN(id); const pct=n?Math.round(d/n*100):0;
      return `<a class="vp-node ${has?"":"soon"} ${k%2?"r":"l"} reveal" ${has?`href="#/mindmap/${id}"`:""} style="--k:${k}">
        <span class="vp-dot">${ring(pct,w.color)}${pic(e,58)}${(A.crowns&&A.crowns(id))?`<i class="vp-crown ${A.crowns(id)>=5?"gold":""}">👑<b>${A.crowns(id)}</b></i>`:""}</span>
        <span class="vp-t"><small>Chủ đề ${k+1}</small><b>${esc(name)}</b><small>${has?`${n} từ · đã học ${d}`:"Đang biên soạn"}</small></span></a>`; }).join("")}</div>
    ${(window.LIBRARY||[]).filter(r=>r.world===wid).map(r=>`<a class="vp-read glass reveal" href="#/read/${r.id}" style="--c:${w.color}">${pic("📖",56)}<span><small>Bài đọc của vùng · ${esc(r.level)}</small><b>${esc(r.title)}</b><span class="muted small">Đọc, nghe và trả lời 3 câu hỏi</span></span></a>`).join("")}
    ${(window.CHATS||[]).filter(c=>c.world===wid).map(c=>`<a class="vp-read glass reveal" href="#/chat/${c.id}" style="--c:${w.color}">${pic("💬",56)}<span><small>Luyện nói · ${esc(c.level)}</small><b>${esc(c.title)}</b><span class="muted small">Trò chuyện với Cacao, chấm phát âm từng câu</span></span></a>`).join("")}`; };
  v.innerHTML=A.backLink("/mindmap","Thế giới từ vựng")+loading();
  VOCAB.load(wid).then(()=>{ if (location.hash==="#/mindmap/w/"+wid) { draw(); A.reveal&&A.reveal(v); } });
});

/* ---------------- WORLD REVIEW QUIZ ---------------- */
route(/^\/mindmap\/w\/(\w+)\/(quiz|skip)$/, (wid,mode0)=>{ const SKIP=mode0==="skip";
  const w=WORLDS.find(x=>x.id===wid); if(!w) return A.go("/mindmap"); const v=view(); v.innerHTML=A.backLink("/mindmap/w/"+wid,w.name)+loading();
  VOCAB.load(wid).then(()=>{ if (location.hash!=="#/mindmap/w/"+wid+"/"+mode0) return;
    const all=w.topics.map(t=>TOPICS[t[0]]).filter(Boolean).flatMap(t=>allWords(t).map(x=>({w:x,t})));
    const mine=all.filter(o=>st(o.w[0])!=="none"); const src=(!SKIP&&mine.length>=15)?mine:all; const pool=A.shuffle(src.slice()).slice(0,SKIP?20:15); let i=0, ok=0;
    function draw(){ if(i>=pool.length) return end(); const {w:x,t}=pool[i]; const opts=A.shuffle(all.filter(o=>o.w[0]!==x[0]).slice()).slice(0,3).map(o=>o.w).concat([x]); const sh=A.shuffle(opts); const mode=i%3;
      const prompt = mode===0 ? `<div class="qz-art">${wpic(x,130,"pop-in")}</div><p class="muted small">Hình này là từ nào?</p>` : mode===1 ? `<div class="en-big">${esc(x[2])}</div><p class="muted small">Chọn từ tiếng Anh đúng · ${esc(t.name)}</p>` : `<div class="en-big">${esc(x[0])}</div><p class="muted small">Chọn nghĩa đúng · ${esc(t.name)}</p>`;
      v.innerHTML=`${A.backLink("/mindmap/w/"+wid,w.name)}<div class="hunt reveal"><div class="row between"><span class="badge">${SKIP?"Kiểm tra vượt cấp":"Ôn tập vùng"} · ${i+1}/${pool.length}</span><span class="badge">${ok} ✓</span></div><div class="bar" style="margin:10px 0 18px"><i style="width:${i/pool.length*100}%;background:${w.color}"></i></div>
        <div class="hunt-card glass">${prompt}</div><div class="opts g2">${sh.map(o=>`<button class="opt lg" data-k="${esc(o[0])}">${esc(mode===2?o[2]:o[0])}</button>`).join("")}</div></div>`;
      $$(".opt",v).forEach(b=>b.onclick=()=>{ const good=b.dataset.k===x[0]; b.classList.add(good?"right":"wrong"); Fun.sfx(good?"right":"wrong"); Speech.speak(x[0]); if(good) ok++; else $$(".opt",v).forEach(y=>{ if(y.dataset.k===x[0]) y.classList.add("right"); }); $$(".opt",v).forEach(y=>y.disabled=true); setTimeout(()=>{ i++; draw(); },good?650:1300); }); }
    function end(){ const sc=Math.round(ok/pool.length*100); A.addXP(25); if(SKIP&&sc>=80){ const f=A.state.flags; f.crowns=f.crowns||{}; w.topics.forEach(t=>{ f.crowns[t[0]]=Math.max(1,f.crowns[t[0]]||0); }); A.confetti&&A.confetti(); A.toast("Vượt cấp! Cả 12 chủ đề đã có 👑"); } else if(SKIP) A.toast("Cần 80% để vượt cấp, thử lại nhé!"); A.state.flags["mmw_"+wid]=Math.max(A.state.flags["mmw_"+wid]||0,sc); A.save();
      v.innerHTML=A.backLink("/mindmap/w/"+wid,w.name)+Fun.result(sc,`<p class="muted small">${ok}/${pool.length} câu đúng.</p><div class="row wrap" style="justify-content:center;margin-top:14px"><a class="btn primary" href="#/mindmap/w/${wid}">Về vùng</a><a class="btn" href="#/mindmap/w/${wid}/quiz">Làm lại</a></div>`,"Ôn tập: "+w.name); }
    draw(); A.reveal&&A.reveal(v); });
});

/* ---------------- MIND MAP ---------------- */
function mapSVG(t){
  const W=1100,H=860,cx=W/2,cy=H/2,B=t.branches.length,R1=230,R2=120;
  let out=`<svg class="mmsvg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Sơ đồ tư duy ${esc(t.name)}">`;
  let lines="", nodes="";
  const leaves=[], brs=[];
  t.branches.forEach((b,bi)=>{
    const a=-Math.PI/2+bi*2*Math.PI/B; const bx=cx+Math.cos(a)*R1, by=cy+Math.sin(a)*R1*0.82; brs.push({b,bi,a,bx,by});
    lines+=`<path class="mm-trunk" d="M${cx} ${cy} Q${(cx+bx)/2+Math.sin(a)*30} ${(cy+by)/2-Math.cos(a)*30} ${bx} ${by}" stroke="${t.color}" stroke-width="7" fill="none" stroke-linecap="round" opacity=".55" pathLength="1" style="--d:${bi*.12}s"/>`;
    const n=b.words.length, spread=Math.min(Math.PI*1.3, n*0.3);
    b.words.forEach((w,wi)=>{ const la=a-spread/2+spread*(wi/(Math.max(1,n-1))); leaves.push({w,bx,by,la,rr:R2+(wi%2?42:0),bi}); });
  });
  const box=L=>{ L.lx=L.bx+Math.cos(L.la)*L.rr; L.ly=L.by+Math.sin(L.la)*L.rr*0.78; L.anchor=Math.cos(L.la)>=0?"start":"end"; const tw=L.w[0].length*10+4;
    const x0=L.anchor==="start"?L.lx-8:L.lx-14-tw; return {x0,x1:x0+tw+22,y0:L.ly-13,y1:L.ly+13}; };
  const hit=(p,q)=>p.x0<q.x1&&q.x0<p.x1&&p.y0<q.y1&&q.y0<p.y1;
  const brHit=r=>brs.some(B2=>r.x1>B2.bx-52&&r.x0<B2.bx+52&&r.y1>B2.by-52&&r.y0<B2.by+52)||(r.x1>cx-84&&r.x0<cx+84&&r.y1>cy-84&&r.y0<cy+84);
  for (let it=0; it<50; it++){ let moved=false; const bx=leaves.map(box);
    for (let i=0;i<leaves.length;i++){ let bad=brHit(bx[i])||bx[i].x0<4||bx[i].x1>W-4||bx[i].y0<4||bx[i].y1>H-4; for (let j=0;j<i&&!bad;j++) if (hit(bx[i],bx[j])) bad=true;
      if (bad && leaves[i].rr<R2+170){ leaves[i].rr+=14; moved=true; bx[i]=box(leaves[i]); } }
    if (!moved) break; }
  leaves.forEach((L,li)=>{ box(L); const {w,lx,ly,anchor}=L; const s=st(w[0]); const dx=anchor==="start"?10:-10, dy=5;
    lines+=`<path d="M${L.bx} ${L.by} L${lx} ${ly}" stroke="${t.color}" stroke-width="2" opacity=".35"/>`;
    nodes+=`<g class="leaf ${s}" data-w="${esc(w[0])}" tabindex="0" style="--d:${(.35+L.bi*.12+li*.012).toFixed(2)}s"><circle cx="${lx}" cy="${ly}" r="7" fill="${s==="none"?"#fff":s==="master"?"#E2B54A":t.color}" stroke="${t.color}" stroke-width="2.5"/><text x="${lx+dx}" y="${ly+dy}" text-anchor="${anchor}" font-size="19" font-weight="600">${esc(w[0])}</text></g>`; });
  const im=(e,x,y,s)=>{ const u=window.Art&&Art.url(e); return u?`<image href="${u}" x="${x-s/2}" y="${y-s/2}" width="${s}" height="${s}"/>`:`<text x="${x}" y="${y+s*.32}" text-anchor="middle" font-size="${s*.8}">${e}</text>`; };
  brs.forEach(({b,bi,bx,by})=>{ nodes+=`<g class="br" data-b="${bi}" style="--d:${(.2+bi*.12).toFixed(2)}s"><circle cx="${bx}" cy="${by}" r="48" fill="#FFFBF4" stroke="${t.color}" stroke-width="4"/>${im(b.e,bx,by-8,44)}<text x="${bx}" y="${by+30}" text-anchor="middle" font-size="12.5" font-weight="800" fill="${t.color}">${esc(b.en)}</text></g>`; });
  out+=`<defs><radialGradient id="mmg" cx=".35" cy=".3"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>`+lines+`<g class="mm-core"><circle cx="${cx}" cy="${cy}" r="80" fill="${t.color}"/><circle cx="${cx}" cy="${cy}" r="80" fill="url(#mmg)" opacity=".35"/>
    ${im(t.e,cx,cy-14,70)}<text x="${cx}" y="${cy+42}" text-anchor="middle" font-size="${t.en.length>16?14:17}" font-weight="800" fill="#fff">${esc(t.en)}</text></g>`+nodes+`</svg>`;
  return out;
}
function sheet(t,w){
  const [word,pos,vi,fam,e,ex,exvi]=w; const P=POS[pos]||[pos,t.color]; const s=st(word); const br=t.branches.find(b=>b.words.includes(w));
  const forms=(fam||"").split(/,\s*(?![^()]*\))/).filter(Boolean).map(f=>{ const m=f.match(/^(.*?)\s*\(([^)]*)\)$/); return m?[m[1],m[2]]:[f,""]; });
  const el=document.createElement("div"); el.className="overlay in"; el.id="gameOv";
  el.innerHTML=`<div class="ov-back"></div><div class="ov-card mm-sheet" style="--c:${t.color}"><div class="ws-art">${wpic(w,132,"pop-in",br&&br.e)}</div><span class="skt" style="--c:${P[1]}">${P[0]}</span>
    <h2 class="display ws-word">${esc(word)}</h2>${IPA(word)?`<p class="ws-ipa">/${esc(IPA(word))}/</p>`:""}<p class="ws-vi">${esc(vi)}</p>${MN(word)?`<div class="mn"><b>💡 Mẹo nhớ</b><span>${esc(MN(word))}</span></div>`:""}
    <div class="row" style="justify-content:center;gap:8px;margin:10px 0">${A.speakBtn(word,"btn sm","&nbsp;Nghe")}<button class="btn sm" data-say="${esc(word)}" data-slow>${ic("turtle")} Chậm</button></div>
    ${ex?`<div class="ws-ex"><button class="ws-play" data-say="${esc(ex)}" aria-label="Nghe câu ví dụ">${ic("play")}</button><div><p>${esc(ex).replace(new RegExp("\\b("+word.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"\\w*)","i"),"<mark>$1</mark>")}</p>${exvi?`<small>${esc(exvi)}</small>`:""}</div></div>`:""}
    ${forms.length?`<div class="fam"><b class="small">Họ từ</b>${forms.map(([f,p])=>`<button class="fam-i" data-say="${esc(f)}"><span>${esc(f)}</span>${p?p.split(/,\s*/).map(x=>`<i class="skt" style="--c:${(POS[x.trim()]||["","#A88A5C"])[1]}">${esc(x.trim())}</i>`).join(""):""}</button>`).join("")}</div>`:""}
    <div class="row wrap" style="justify-content:center;gap:8px;margin-top:14px">${s==="none"?`<button class="btn primary" id="addW">Thêm vào flashcard</button>`:`<span class="badge green">${s==="master"?"Đã nhớ lâu ✨":"Đã có trong flashcard"}</span>`}<button class="btn ghost" id="cls">Đóng</button></div></div>`;
  document.body.appendChild(el); addEventListener("hashchange",()=>el.remove(),{once:true}); Speech.speak(word);
  el.querySelector(".ov-back").onclick=()=>el.remove(); $("#cls",el).onclick=()=>el.remove();
  const ad=$("#addW",el); if(ad) ad.onclick=()=>{ addWords([w],t); Fun.sfx("right"); el.remove(); A.toast(`Đã thêm “${word}” vào flashcard`); A.render(); };
}
function topicView(id, t){
  const v=view(); const n=allWords(t).length, d=doneN(id); const m=meta(id); const back=m?["/mindmap/w/"+m.world.id, m.world.name]:["/mindmap","Thế giới từ vựng"];
  v.innerHTML=`${A.backLink(back[0],back[1])}
    <section class="tp-hero reveal" style="--c:${t.color}"><div class="tp-art">${pic(t.e,120,"floaty")}</div><div class="tp-t"><div class="eyebrow">${esc(t.level)} · ${n} từ · ${t.branches.length} nhánh</div><h1 class="display">${esc(t.name)}</h1><p class="muted">${esc(t.en)}</p>
      <div class="bar big" style="margin:10px 0 12px"><i style="width:${Math.round(d/n*100)}%;background:${t.color}"></i></div>
      <div class="row wrap" style="gap:8px"><a class="btn primary lg tp-lesson" href="#/mindmap/${id}/lesson">▶ Bài học · ${"👑".repeat(Math.max(0,(A.crowns?A.crowns(id):0)))||"Bắt đầu"}</a><a class="btn" href="#/mindmap/${id}/learn">${ic("cards")} Thẻ hình</a><a class="btn" href="#/mindmap/${id}/audio">🎧 Nghe rảnh tay</a><a class="btn" href="#/mindmap/${id}/hacknao">💡 Hack não</a><a class="btn" href="#/mindmap/${id}/quiz">${ic("check")} Kiểm tra</a><button class="btn ghost" id="learnAll">Thêm cả chủ đề vào ôn tập</button></div></div></section>
    <p class="small muted reveal">Đã học ${d}/${n}. Chạm vào một từ trên sơ đồ để xem hình, câu ví dụ, họ từ. Chấm đầy màu là từ đã học, vàng là từ đã nhớ lâu.</p>
    <div class="mm-wrap glass reveal" style="--c:${t.color}">${mapSVG(t)}</div>
    ${(()=>{ const cnt={}; allWords(t).forEach(w=>cnt[w[1]]=(cnt[w[1]]||0)+1); return `<div class="pos-f reveal"><b class="small">Lọc theo từ loại</b><div class="row wrap" style="gap:6px"><button class="chip on" data-pos="">Tất cả · ${allWords(t).length}</button>${Object.entries(cnt).map(([p,n])=>`<button class="chip" data-pos="${p}" style="--c:${(POS[p]||["",t.color])[1]}"><i class="pos-dot"></i>${(POS[p]||[p])[0]} · ${n}</button>`).join("")}</div></div>`; })()}
    ${t.branches.map((b,bi)=>`<section class="mm-branch reveal" style="--c:${t.color}"><div class="row between"><h2 class="mb-h">${pic(b.e,40)} <span>${esc(b.n)} <small class="muted">${esc(b.en)}</small></span></h2><button class="btn sm" data-learn="${bi}">Học nhánh này</button></div>
      <div class="wc-grid">${b.words.map((w,k)=>`<button class="wc ${st(w[0])}" data-w="${esc(w[0])}" data-p="${w[1]}" style="--k:${k}"><span class="wc-art">${wpic(w,64,"",b.e)}</span><b>${esc(w[0])}</b><small>${esc(w[2])}</small><i class="skt" style="--c:${(POS[w[1]]||["",t.color])[1]}">${esc(w[1])}</i></button>`).join("")}</div></section>`).join("")}`;
  const wrap=$(".mm-wrap",v); requestAnimationFrame(()=>{ wrap.scrollLeft=(wrap.scrollWidth-wrap.clientWidth)/2; });
  const find=w=>allWords(t).find(x=>x[0]===w);
  $$("[data-pos]",v).forEach(b=>b.onclick=()=>{ const p=b.dataset.pos; $$("[data-pos]",v).forEach(x=>x.classList.toggle("on",x===b)); $$(".mm-branch",v).forEach(sec=>{ let any=0; $$(".wc[data-p]",sec).forEach(c=>{ const ok=!p||c.dataset.p===p; c.style.display=ok?"":"none"; if(ok) any=1; }); sec.style.display=any?"":"none"; }); });
  $$("[data-w]",v).forEach(e=>e.addEventListener("click",()=>sheet(t,find(e.dataset.w))));
  $("#learnAll",v).onclick=()=>{ const k=addWords(allWords(t),t); A.toast(k?`Đã thêm ${k} từ vào ôn tập`:"Các từ này đã có trong ôn tập"); A.go("/review"); };
  $$("[data-learn]",v).forEach(b=>b.onclick=()=>{ const k=addWords(t.branches[+b.dataset.learn].words,t); A.toast(k?`Đã thêm ${k} từ vào ôn tập`:"Các từ này đã có trong ôn tập"); A.go("/review"); });
}
const withTopic = (id, fn) => { const m=meta(id); if (TOPICS[id] && (!m || LOADED[m.world.id]===true)) return fn(TOPICS[id]); const v=view(); v.innerHTML=loading(); VOCAB.topic(id).then(t=>{ if(!t) return A.go("/mindmap"); if (location.hash.startsWith("#/mindmap/"+id)) { fn(t); A.reveal&&A.reveal(view()); } }); };
route(/^\/mindmap\/(\w+)$/, id=> withTopic(id, t=>topicView(id,t)));

/* ---------------- PICTURE FLASHCARDS ---------------- */
route(/^\/mindmap\/(\w+)\/learn$/, id=> withTopic(id, t=>{
  const v=view(); const fresh=allWords(t).filter(w=>st(w[0])==="none"); const deck=(fresh.length?fresh:A.shuffle(allWords(t).slice())).slice(0,10); let i=0, known=0, added=0;
  const br=w=>(t.branches.find(b=>b.words.includes(w))||{}).e;
  function draw(){ if (i>=deck.length) return end(); const w=deck[i]; const P=POS[w[1]]||[w[1],t.color];
    v.innerHTML=`${A.backLink("/mindmap/"+id,t.name)}<div class="lc-top"><span class="badge">Thẻ ${i+1}/${deck.length}</span><div class="bar" style="flex:1"><i style="width:${i/deck.length*100}%;background:${t.color}"></i></div></div>
      <div class="lc-stage"><div class="lc" id="lc" style="--c:${t.color}"><div class="lc-f front"><div class="lc-art">${wpic(w,180,"floaty",br(w))}</div><div class="lc-word">${esc(w[0])}</div>${IPA(w[0])?`<div class="lc-ipa">/${esc(IPA(w[0]))}/</div>`:""}<span class="skt" style="--c:${P[1]}">${P[0]}</span><div class="row" style="gap:8px;justify-content:center">${A.speakBtn(w[0],"btn sm","&nbsp;Nghe")}<button class="btn sm" data-say="${esc(w[0])}" data-slow>${ic("turtle")} Chậm</button></div><p class="muted small">Chạm vào thẻ để lật</p></div>
        <div class="lc-f back"><div class="lc-art sm">${wpic(w,88,"",br(w))}</div><div class="lc-vi">${esc(w[2])}</div><div class="lc-word sm">${esc(w[0])}</div>${w[5]?`<p class="lc-ex">“${esc(w[5])}” <button class="btn sm icon" data-say="${esc(w[5])}" aria-label="Nghe câu">${ic("speaker")}</button></p>${w[6]?`<p class="lc-exvi">${esc(w[6])}</p>`:""}`:""}${MN(w[0])?`<div class="mn dark"><b>💡</b><span>${esc(MN(w[0]))}</span></div>`:""}${w[3]?`<p class="small muted">Họ từ: ${esc(w[3])}</p>`:""}</div></div></div>
      <div class="lc-act"><button class="btn lg" id="k">${ic("check")} Đã biết</button><button class="btn primary lg" id="l">${ic("plus")} Học từ này</button></div>`;
    const lc=$("#lc",v); lc.onclick=e=>{ if (e.target.closest("button")) return; lc.classList.toggle("flip"); if (lc.classList.contains("flip")&&w[5]) Speech.speak(w[5]); };
    setTimeout(()=>Speech.speak(w[0]),250);
    $("#k",v).onclick=()=>{ known++; remember(w,t); if (A.SRS.add(w[0],"mm-"+t.id,true)) {} A.save(); out(1); };
    $("#l",v).onclick=()=>{ added+=addWords([w],t); out(-1); };
    const out=dir=>{ lc.classList.add(dir>0?"out-r":"out-l"); Fun.sfx("tap"); setTimeout(()=>{ i++; draw(); },320); };
  }
  function end(){ A.addXP(10+deck.length); A.save(); v.innerHTML=A.backLink("/mindmap/"+id,t.name)+`<div class="lc-end glass reveal">${pic("🎉",110,"pop-in")}<h2 class="display">Xong ${deck.length} thẻ!</h2><p class="sub">${added} từ mới đã vào lịch ôn tập, ${known} từ bạn đã biết.</p>
    <div class="row wrap" style="justify-content:center;gap:8px;margin-top:14px"><a class="btn primary" href="#/review">Ôn ngay</a><a class="btn" href="#/mindmap/${id}/learn">Thêm 10 thẻ</a><a class="btn ghost" href="#/mindmap/${id}/quiz">Kiểm tra</a></div></div>`; Fun.confettiSmall&&Fun.confettiSmall(); }
  draw();
}));

/* ---------------- QUIZ ---------------- */
route(/^\/mindmap\/(\w+)\/quiz$/, id=> withTopic(id, t=>{
  const v=view(); const all=allWords(t); const pool=A.shuffle(all.slice()).slice(0,10); let i=0, ok=0;
  function draw(){ if(i>=pool.length) return end(); const w=pool[i]; const opts=A.shuffle(all.filter(x=>x[0]!==w[0])).slice(0,3).concat([w]); const sh=A.shuffle(opts); const mode=i%3; // 0 picture→word, 1 vi→word, 2 word→vi
    const prompt = mode===0 ? `<div class="qz-art">${wpic(w,130,"pop-in")}</div><p class="muted small">Hình này là từ nào?</p>` : mode===1 ? `<div class="en-big">${esc(w[2])}</div><p class="muted small">Chọn từ tiếng Anh đúng</p>` : `<div class="en-big">${esc(w[0])}</div><p class="muted small">Chọn nghĩa tiếng Việt đúng</p>`;
    v.innerHTML=`${A.backLink("/mindmap/"+id,t.name)}<div class="hunt reveal"><div class="row between"><span class="badge">Kiểm tra · ${i+1}/${pool.length}</span><span class="badge">${ok} ✓</span></div><div class="bar" style="margin:10px 0 18px"><i style="width:${i/pool.length*100}%;background:${t.color}"></i></div>
      <div class="hunt-card glass">${prompt}</div>
      <div class="opts g2">${sh.map(o=>`<button class="opt lg" data-k="${esc(o[0])}">${esc(mode===2?o[2]:o[0])}</button>`).join("")}</div></div>`;
    $$(".opt",v).forEach(b=>b.onclick=()=>{ const good=b.dataset.k===w[0]; b.classList.add(good?"right":"wrong"); Fun.sfx(good?"right":"wrong"); Speech.speak(w[0]); if(good) ok++; else $$(".opt",v).forEach(x=>{ if(x.dataset.k===w[0]) x.classList.add("right"); }); $$(".opt",v).forEach(x=>x.disabled=true); setTimeout(()=>{ i++; draw(); },good?650:1300); }); }
  function end(){ const sc=Math.round(ok/pool.length*100); A.addXP(15); A.state.flags["mm_"+id]=Math.max(A.state.flags["mm_"+id]||0,sc); A.save();
    v.innerHTML=A.backLink("/mindmap/"+id,t.name)+Fun.result(sc,`<p class="muted small">${ok}/${pool.length} câu đúng.</p><div class="row wrap" style="justify-content:center;margin-top:14px"><a class="btn primary" href="#/mindmap/${id}">Về chủ đề</a><a class="btn" href="#/mindmap/${id}/quiz">Làm lại</a></div>`,"Kiểm tra: "+t.name); }
  draw();
}));
})();
