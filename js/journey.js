/* Cacao English — "Cacao đi London": story journey, cat home, shop, wardrobe, gift boxes.
   Rewards come only from real learning (XP, stamps, bosses). No purchases, no punishment. */
(function(){
const A = window.App, {route,view,$,$$,esc,backLink,reveal} = A;
const ic = A.ic, W = window.WORLD, IT = W.items;
const ORDER = W.chapters.flatMap(c=>c.stops);
const CH = id => W.chapters.find(c=>c.id===id);
const SP = id => W.stops[id];
const idx = id => ORDER.indexOf(id);
const FRIEND_WEAR = {hoian:{hat:"nonla"},hue:{body:"aodai",eyes:"roundglasses"},hanoi:{neck:"bowtie"},osaka:{hat:"hachimaki"},wakayama:{hat:"stationcap"},nara:{neck:"bandana"},kyoto:{body:"haori",hat:"sakuraclip"},hiroshima:{},tokyo:{neck:"bowtie"},fuji:{body:"haori"},singapore:{},sydney:{hat:"captain"},sanfrancisco:{eyes:"sunglasses",hat:"beanie"},newyork:{neck:"scarf"},tower:{neck:"scarf"},westminster:{hat:"tophat",eyes:"roundglasses"}};
const BOX_XP = 60, LEARN_XP = 60;

/* ---------------- state ---------------- */
function G(){
  const s = A.state; if (!s.game) s.game = {};
  const g = s.game;
  const d = {fish:40, yarn:4, beans:0, stop:"hoian", arrived:{hoian:Date.now()}, arriveXP:{hoian:s.xp||0}, stamps:{}, cleared:{}, inv:{home0:1, dryfish:2}, wear:{}, home:0, decor:[], full:70, joy:75, t:Date.now(), boxes:1, xpBank:0, feeds:0, pets0:0, seen:{}, lastFood:""};
  for (const k in d) if (g[k]===undefined) g[k] = JSON.parse(JSON.stringify(d[k]));
  return g;
}
const save = () => A.save();
function tick(){ const g=G(); const h=(Date.now()-g.t)/36e5; if (h>0.02){ g.full=Math.max(12,g.full-h*3); g.joy=Math.max(15,g.joy-h*2.2); g.t=Date.now(); } }
function bond(){ const g=G(); const p=(A.state.flags&&A.state.flags.pets)||0; const pts=g.feeds*3+p+Object.keys(g.cleared).length*10; const lv=Math.floor(Math.sqrt(pts/4))+1; const cur=4*(lv-1)**2, nxt=4*lv**2; return {lv, pct:Math.round((pts-cur)/(nxt-cur)*100)}; }
function catMood(){ tick(); const g=G(); const h=new Date().getHours(); if (h>=23||h<5) return "sleepy"; if (g.full<30) return "worried"; if (g.joy<30) return "sad"; if (g.full>82&&g.joy>82) return "love"; return "happy"; }
const reached = city => !city || idx(city) <= idx(G().stop) || !!G().cleared[city];
const owned = id => (G().inv[id]||0) > 0;
const price = p => [p.f?`🐟 ${p.f}`:"", p.y?`🧶 ${p.y}`:"", p.b?`🫘 ${p.b}`:""].filter(Boolean).join(" · ") || "Miễn phí";
const afford = p => G().fish>=(p.f||0) && G().yarn>=(p.y||0) && G().beans>=(p.b||0);
function pay(p){ const g=G(); g.fish-=p.f||0; g.yarn-=p.y||0; g.beans-=p.b||0; }
function needStamps(id){ const s=SP(id); return ["read","words","learn"].concat(s.boss?["boss"]:[]); }
function stampsOf(id){ return G().stamps[id]||{}; }
const STAMP = {read:["Bưu thiếp","Đọc chuyện và trả lời câu hỏi","book"],words:["Săn từ","Học và nói 6 từ của thành phố","grid"],learn:["Học bài",`Kiếm ${LEARN_XP} XP từ bất kỳ bài học nào`,"bolt"],boss:["Ải cuối","Vượt qua cuộc hội thoại thử thách","star"]};

const Game = window.Game = {G, catMood, ORDER};

/* ---------------- wallet + rewards ---------------- */
function wallet(cls=""){ const g=G(); return `<div class="wallet ${cls}"><span title="Cá">🐟 <b>${g.fish}</b></span><span title="Len">🧶 <b>${g.yarn}</b></span><span title="Hạt cacao">🫘 <b>${g.beans}</b></span><a href="#/home" class="${g.boxes?"has":""}" title="Hộp quà">🎁 <b>${g.boxes}</b></a></div>`; }
Game.wallet = wallet;
function pop(text, x, y){ const el=document.createElement("div"); el.className="coin-pop"; el.textContent=text; el.style.left=(x??innerWidth/2)+"px"; el.style.top=(y??innerHeight*.35)+"px"; document.body.appendChild(el); setTimeout(()=>el.remove(),1400); }
Game.onXP = function(n){
  const g=G(); const f=Math.max(1,Math.round(n/2));
  g.fish+=f; g.joy=Math.min(100,g.joy+n*.25); g.xpBank+=n;
  let got=0; while (g.xpBank>=BOX_XP){ g.xpBank-=BOX_XP; g.boxes++; got++; }
  if (got) setTimeout(()=>A.toast(`🎁 Cacao nhặt được ${got>1?got+" hộp":"1 hộp"} quà! Mở ở Nhà Cacao`),900);
  pop(`+${f} 🐟`, innerWidth-90, 70);
  const cur=g.stop; if (!stampsOf(cur).learn && (A.state.xp-(g.arriveXP[cur]||0))>=LEARN_XP) award(cur,"learn",true);
};
function award(id, k, quiet){
  const g=G(); g.stamps[id]=g.stamps[id]||{}; if (g.stamps[id][k]) return false;
  g.stamps[id][k]=Date.now(); g.fish+=15; g.yarn+=1;
  Fun.sfx("badge"); Fun.buzz([20,30]);
  const s=SP(id);
  if (quiet) A.toast(`Đóng dấu “${STAMP[k][0]}” ở ${s.city}! +15 🐟 +1 🧶`);
  const done = needStamps(id).every(x=>g.stamps[id][x]);
  if (done && !g.cleared[id]) setTimeout(()=>clearStop(id), quiet?1200:500);
  save(); return true;
}
function clearStop(id){
  const g=G(); if (g.cleared[id]) return; const s=SP(id); const i=idx(id); const next=ORDER[i+1];
  g.cleared[id]=Date.now(); g.fish+=40; g.beans+=s.boss?10:3; g.boxes+=1;
  if (s.souvenir){ g.inv[s.souvenir]=(g.inv[s.souvenir]||0)+1; if (!g.decor.includes(s.souvenir)) g.decor.push(s.souvenir); }
  if (next){ g.stop=next; g.arrived[next]=Date.now(); g.arriveXP[next]=A.state.xp; }
  else { g.inv.crownhat=1; g.wear.hat="crownhat"; }
  save(); A.confetti();
  if (!next) return ending();
  const chEnd = s.boss; const ch=CH(s.ch);
  showOverlay(`<div class="ov-card postcard-win">
    <div class="pc-stamp">${s.emoji}</div>
    <div class="eyebrow">${chEnd?`Hoàn thành chương ${esc(ch.name)} ${ch.flag}`:"Hoàn thành điểm đến"}</div>
    <h2 class="display" style="font-size:34px;margin:8px 0">${esc(s.city)}</h2>
    <div class="ov-cat">${Fun.mascot(next?"cheer":"proud",130,"bounce")}</div>
    <div class="reward-row"><span>🐟 +40</span><span>🫘 +${s.boss?10:3}</span><span>🎁 +1</span>${s.souvenir?`<span>${IT[s.souvenir].e} ${esc(IT[s.souvenir].n)}</span>`:""}</div>
    <p class="muted">${next?`Bưu thiếp ${esc(s.city)} đã vào album. ${IT[s.food]?`Món ${esc(IT[s.food].n)} đã có trong cửa hàng.`:""}`:"Cacao đã trở thành quý ông mèo London. Vương miện là của bạn!"}</p>
    ${next?`<button class="btn primary lg" data-ov="fly">${ic("plane")} Lên đường đến ${esc(SP(next).city)}</button>`:`<a class="btn primary lg" href="#/home" data-ov="close">Về nhà Cacao</a>`}
  </div>`, el=>{ const b=$('[data-ov="fly"]',el); if (b) b.onclick=()=>{ closeOverlay(); travel(id,next); }; });
}
function travel(from,to){
  const a=SP(from), b=SP(to); const newCh = a.ch!==b.ch; const chB=CH(b.ch);
  const el=document.createElement("div"); el.className="travel"; el.style.setProperty("--s1",chB.sky[0]); el.style.setProperty("--s2",chB.sky[1]);
  const mode = newCh ? "✈️" : (b.ch==="jp"?"🚄":(b.ch==="vn"?"🚂":"🚕"));
  el.innerHTML=`<div class="clouds"><i></i><i></i><i></i></div><div class="vehicle">${mode}</div><div class="travel-txt"><span class="eyebrow">${esc(a.city)} → ${esc(b.city)}</span><h2 class="display">${newCh?`Bay đến ${esc(chB.name)} ${chB.flag}`:`Đang đến ${esc(b.city)}`}</h2></div>`;
  document.body.appendChild(el); Fun.sfx("level");
  setTimeout(()=>{ el.classList.add("out"); A.go("/stop/"+to); setTimeout(()=>el.remove(),500); }, 2600);
}
Game.onChat = function(rec){
  const g=G(); const s=SP(g.stop); const ch=CH(s.ch);
  if (!s.boss || rec.id!==ch.boss) return "";
  if (rec.avg!=null && rec.avg<55){ return `<a class="btn" href="#/stop/${g.stop}">Về ${esc(s.city)}</a>`; }
  setTimeout(()=>award(g.stop,"boss"),1400);
  return `<a class="btn primary" href="#/stop/${g.stop}">${ic("star")} Nhận dấu Ải cuối</a>`;
};

/* ---------------- overlay ---------------- */
function showOverlay(html, bind){
  closeOverlay(); const el=document.createElement("div"); el.className="overlay"; el.id="gameOv"; el.innerHTML=`<div class="ov-back" data-ov="close"></div>${html}`;
  document.body.appendChild(el); requestAnimationFrame(()=>el.classList.add("in"));
  el.addEventListener("click",e=>{ if (e.target.closest('[data-ov="close"]')) closeOverlay(); });
  bind && bind(el); return el;
}
function closeOverlay(){ const o=$("#gameOv"); if (o){ o.classList.remove("in"); setTimeout(()=>o.remove(),250); } }
Game.close = closeOverlay;

/* ---------------- skylines ---------------- */
function tod(){ const h=new Date().getHours(); return h>=19||h<5 ? "night" : (h>=17||h<7 ? "dusk" : "day"); }
function skyline(chId, opts={}){
  const ch=CH(chId); const t=opts.tod||"day";
  const sky = t==="night" ? ["#1B2340","#3B3F6B"] : t==="dusk" ? ["#F6C28B","#C96E62"] : ch.sky;
  const ink = t==="night" ? "#0F1428" : ch.ink;
  const op = t==="night" ? 1 : .78;
  const stars = t==="night" ? Array.from({length:24},(_,i)=>`<circle cx="${(i*67)%400}" cy="${(i*29)%70+6}" r="${i%3?0.9:1.5}" fill="#fff" opacity="${.4+(i%4)*.15}"/>`).join("") : "";
  const sun = t==="night" ? '<circle cx="330" cy="34" r="14" fill="#F5EBC8"/><circle cx="336" cy="30" r="12" fill="#2E3460"/>' : t==="dusk" ? '<circle cx="320" cy="92" r="24" fill="#F7A866" opacity=".9"/>' : `<circle cx="${chId==="jp"?318:332}" cy="36" r="${chId==="jp"?20:16}" fill="${chId==="jp"?"#E2474B":"#FFF3D6"}" opacity="${chId==="jp"?.9:.85}"/>`;
  const S = {
   vn:`<path d="M0 26Q100 58 200 28T400 26" stroke="${ink}" stroke-width="1" fill="none" opacity=".5"/>${[30,70,110,150,250,290,330,370].map((x,i)=>`<g><path d="M${x} ${34+Math.sin(i)*8}v6" stroke="${ink}" stroke-width=".8"/><ellipse cx="${x}" cy="${46+Math.sin(i)*8}" rx="7" ry="9" fill="${["#E0483E","#F1B33C","#E0483E","#D8703A"][i%4]}"/><circle cx="${x}" cy="${46+Math.sin(i)*8}" r="4" fill="#FFE2A0" opacity=".6"/></g>`).join("")}
     <g fill="${ink}" opacity="${op}"><path d="M0 140V104l20-12 20 12v36zM40 140V110l18-10 18 10v30zM300 140V100l22-12 22 12v40zM344 140v-34l20-12 20 12v34zM384 140v-28l16-8v36z"/><path d="M104 122q66-30 132 0v7q-66-30-132 0z"/><path d="M130 106l40-20 40 20h-9l-31-14-31 14z"/><path d="M134 106h72v4h-72z"/><path d="M262 140v-60M262 80q-16-2-26 8M262 80q14-4 26 6M262 82q-6-14-20-16M262 82q8-14 22-14" stroke="${ink}" stroke-width="3" fill="none"/></g>`,
   jp:`<g fill="${ink}" opacity="${op}"><path d="M150 140l88-86q12-10 24 0l88 86z" opacity=".55"/></g><path d="M224 68l14-14q12-10 24 0l14 14-8-3-8 7-8-6-8 7-8-6z" fill="#FFFFFF" opacity=".92"/>
     <g fill="${ink}" opacity="${op}"><path d="M52 140V60h4v80zM34 66h40l-6-8H40zM38 82h32l-5-7H43zM40 98h28l-4-7H44zM42 114h24l-4-7H46zM44 130h20l-3-7H47zM53 60l1-22 1 22z"/><path d="M0 140v-14h30v14zM90 140v-20h40v20zM360 140v-18h40v18z"/></g>
     <g fill="#C8372D"><path d="M296 92q30-6 60 0v5q-30-5-60 0z"/><rect x="301" y="103" width="50" height="4"/><rect x="306" y="96" width="4" height="44"/><rect x="342" y="96" width="4" height="44"/></g>
     ${[[12,112],[118,110],[150,122],[384,108],[270,124]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="12" fill="#F4B6C6" opacity=".85"/><circle cx="${x+10}" cy="${y+4}" r="9" fill="#F7C9D5" opacity=".85"/>`).join("")}`,
   sg:`<g fill="${ink}" opacity="${op}"><rect x="152" y="70" width="20" height="70"/><rect x="188" y="70" width="20" height="70"/><rect x="224" y="70" width="20" height="70"/><path d="M140 70h116l10-7H136z"/><path d="M0 140v-30h20v-16h16v46zM44 140V88h22v52zM72 140v-38h18v38zM280 140V92h18v48zM304 140v-60h22v60zM334 140V100h28v40zM368 140v-28h32v28z"/><path d="M96 140v-22q8-14 16 0v22z"/><circle cx="104" cy="112" r="7"/></g>`,
   au:`<g fill="${ink}" opacity="${op}"><path d="M226 140q70-90 150 0h-8q-66-78-134 0z"/><rect x="222" y="104" width="12" height="36"/><rect x="368" y="104" width="12" height="36"/><rect x="226" y="116" width="150" height="3"/><path d="M0 140v-24h40v24zM44 140V100h16v40z"/></g>
     <g fill="#F8F6EF" stroke="${ink}" stroke-width="1"><path d="M86 140q10-46 44-58-8 34-12 58z"/><path d="M112 140q14-40 44-50-10 30-12 50z"/><path d="M140 140q10-30 36-38-6 22-8 38z"/></g><rect x="80" y="136" width="110" height="4" fill="${ink}" opacity=".7"/>`,
   us:`<g fill="#C0452C" opacity="${t==="night"?.7:.92}"><rect x="40" y="46" width="8" height="94"/><rect x="128" y="46" width="8" height="94"/><path d="M0 112h190v4H0z"/></g><path d="M44 48Q88 112 132 48M44 48Q20 90 0 100M132 48q30 44 58 52" stroke="#C0452C" stroke-width="2" fill="none"/>
     <g fill="${ink}" opacity="${op}"><path d="M300 140V72h6V58h4V44h2V22h2v22h2v14h4v14h6v68z"/><path d="M200 140V96h22v44zM226 140V80h20v60zM250 140V100h18v40zM272 140V88h22v52zM334 140V84h20v56zM358 140V98h24v42zM386 140v-30h14v30z"/><path d="M168 140v-26h6v-6h4v-8l3-4 3 4v8h4v6h6v26z"/></g>`,
   uk:`<g fill="${ink}" opacity="${op}"><path d="M92 140V44h28v96z"/><path d="M90 44l16-26 16 26z"/><path d="M104 18l2-12 2 12z"/><path d="M0 140v-30h60v30zM60 140v-46h26v46zM126 140V92h40v48zM330 140v-22h70v22z"/></g><circle cx="106" cy="60" r="9" fill="#F5E9C8" stroke="${ink}" stroke-width="1.5"/><path d="M106 60v-5M106 60l4 2" stroke="${ink}" stroke-width="1.3"/>
     <g stroke="${ink}" stroke-width="2" fill="none" opacity="${op}"><circle cx="260" cy="78" r="48"/><circle cx="260" cy="78" r="4" fill="${ink}"/>${Array.from({length:12},(_,i)=>{ const a=i*Math.PI/6; return `<path d="M260 78L${(260+48*Math.cos(a)).toFixed(1)} ${(78+48*Math.sin(a)).toFixed(1)}"/>`; }).join("")}<path d="M244 140l16-62 16 62"/></g>
     ${Array.from({length:12},(_,i)=>{ const a=i*Math.PI/6; return `<circle cx="${(260+48*Math.cos(a)).toFixed(1)}" cy="${(78+48*Math.sin(a)).toFixed(1)}" r="3" fill="${t==="night"?"#FFE08E":ink}"/>`; }).join("")}`
  };
  const lit = t==="night" ? Array.from({length:18},(_,i)=>`<rect x="${(i*53)%390+4}" y="${118+(i*7)%16}" width="3" height="4" fill="#FFD98A" opacity=".85"/>`).join("") : "";
  return `<svg class="skyline" viewBox="0 0 400 140" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="sk-${chId}-${t}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient></defs><rect width="400" height="140" fill="url(#sk-${chId}-${t})"/>${stars}${sun}${S[chId]||""}${lit}</svg>`;
}
Game.skyline = skyline;

/* ---------------- intro cinematic ---------------- */
function intro(after){
  const g=G(); const nm=Fun.name()||"bạn";
  const pages=[
    {m:"sleepy", t:"Phố cổ Hội An, một chiều mưa", p:"Có một chú mèo con màu cacao, đôi mắt hổ phách, sống dưới mái hiên một tiệm đèn lồng. Tên chú là Cacao."},
    {m:"wow", t:"Một tấm bưu thiếp bay đến", p:"Gió thổi đến chân Cacao một tấm bưu thiếp in hình tháp đồng hồ ở London. Mặt sau chỉ có một dòng: “Speak with poise.”"},
    {m:"think", t:"Một giấc mơ", p:"Cacao muốn đi khắp thế giới, đến Nhật Bản, Singapore, Úc, Mỹ, và cuối cùng là London, để trở thành một quý ông mèo nói tiếng Anh lịch lãm."},
    {m:"love", t:`Và Cacao gặp ${nm}`, p:`Cacao không thể đi một mình. Mỗi bài bạn học là một con cá, một chặng đường, một món quà cho Cacao. Hai bạn cùng lên đường nhé?`}
  ];
  let i=0;
  addEventListener("hashchange",()=>{ if(!g.seen.intro) closeOverlay(); },{once:true});
  const el=showOverlay(`<div class="ov-card cine"><div class="cine-sky">${skyline("vn",{tod:"dusk"})}</div><div id="cineBody"></div></div>`);
  function draw(){ const p=pages[i]; $("#cineBody",el).innerHTML=`<div class="ov-cat">${Fun.mascot(p.m,140,"bounce")}</div><div class="eyebrow">Chương mở đầu · ${i+1}/${pages.length}</div><h2 class="display" style="font-size:30px;margin:8px 0">${esc(p.t)}</h2><p>${esc(p.p)}</p>
    <div class="dots">${pages.map((_,k)=>`<i class="${k===i?"on":""}"></i>`).join("")}</div>
    <button class="btn primary lg" id="cineNext">${i<pages.length-1?"Tiếp":"Bắt đầu hành trình"}</button>`; Fun.sfx("tap");
    $("#cineNext",el).onclick=()=>{ if (i<pages.length-1){ i++; draw(); } else { g.seen.intro=1; save(); closeOverlay(); after&&after(); } }; }
  draw();
}

function petals(n=22){ return `<div class="petals" aria-hidden="true">${Array.from({length:n},(_,i)=>`<i style="left:${(i*37)%100}%;animation-delay:${(i*0.37)%5}s;animation-duration:${6+(i%5)}s;--dx:${(i%2?1:-1)*(20+i%40)}px"></i>`).join("")}</div>`; }
function ending(){
  const st=A.state; const nm=Fun.name()||"bạn"; const words=Object.values(st.cards||{}).filter(c=>c.reps>=1).length; const days=Object.values(st.days||{}).filter(d=>d.xp>0).length;
  const lt=(st.tests||[]).filter(t=>t.type==="4skill"); const lv0=lt[0]?A.lvName(lt[0].overall):"A1", lv1=lt.length?A.lvName(lt[lt.length-1].overall):(st.profile.level||"");
  const pages=[
    {m:"wow", t:"London, một buổi chiều sương mù", p:"Tiếng chuông Big Ben ngân vang. Cacao đứng trước Cung điện Westminster, đúng nơi in trên tấm bưu thiếp năm nào."},
    {m:"proud", t:"Hội Mèo Hoàng gia đứng dậy vỗ tay", p:"Sir Earl Grey trao cho Cacao chiếc vương miện quý ông. “Speak with poise” giờ không còn là một dòng chữ, mà là chính Cacao."},
    {m:"love", t:`Nhưng Cacao biết, công lớn là của ${nm}`, p:`Hai bạn đã đi qua 16 điểm đến, ${days} ngày học, ${words} từ đã học${lt.length>1&&lv0!==lv1?`, và trình độ từ ${lv0} lên ${lv1}`:""}. Mỗi bước chân của Cacao là một buổi học của bạn.`},
    {m:"cheer", t:"Hành trình chưa dừng lại", p:"Hãy tiếp tục ôn từ, trò chuyện và đo lại trình độ. Cacao vẫn ở đây, đội vương miện và chờ bạn mỗi ngày."}
  ];
  let i=0; const el=showOverlay(`<div class="ov-card cine ending"><div class="cine-sky">${skyline("uk",{tod:"dusk"})}</div>${petals(26).replace('petals','petals gold')}<div id="cineBody"></div></div>`);
  Fun.motif("uk");
  const draw=()=>{ const p=pages[i]; $("#cineBody",el).innerHTML=`<div class="ov-cat">${Fun.mascot(p.m,150,"bounce")}</div><div class="eyebrow">Hồi kết · ${i+1}/${pages.length}</div><h2 class="display" style="font-size:30px;margin:8px 0">${esc(p.t)}</h2><p>${esc(p.p)}</p><div class="dots">${pages.map((_,k)=>`<i class="${k===i?"on":""}"></i>`).join("")}</div><button class="btn primary lg" id="cineNext">${i<pages.length-1?"Tiếp":"Về nhà Cacao"}</button>`;
    Fun.sfx(i===pages.length-1?"level":"tap");
    $("#cineNext",el).onclick=()=>{ if(i<pages.length-1){ i++; draw(); } else { closeOverlay(); A.go("/home"); } }; };
  draw();
}
Game.ending = ending;

function chapterIntro(ch, after, onClose){
  const g=G(); g.seen["ch_"+ch.id]=1; save();
  const el=showOverlay(`<div class="ov-card cine ${ch.id==="jp"?"sakura":""}"><div class="cine-sky">${skyline(ch.id)}</div>${ch.id==="jp"?petals():""}<div class="ov-cat">${Fun.mascot("cheer",120,"bounce")}</div>
   <div class="eyebrow">Chương mới · ${esc(ch.level)}</div><h2 class="display" style="font-size:34px;margin:6px 0">${ch.flag} ${esc(ch.name)}</h2><p>${esc(ch.intro)}</p>
   <p class="muted small">${ch.stops.length} điểm đến: ${ch.stops.map(s=>esc(SP(s).city)).join(" → ")}</p>
   <button class="btn primary lg" id="chGo">Khám phá</button></div>`); Fun.motif(ch.id);
  $("#chGo",el).onclick=()=>{ closeOverlay(); onClose&&setTimeout(onClose,280); };
  after&&after();
}


/* ---------------- arrival scene (visual novel) ---------------- */
function arrivalScene(id, after){
  const g=G(); const s=SP(id); const ch=CH(s.ch); const fw=FRIEND_WEAR[id]||{}; const nm=Fun.name()||"bạn";
  const L=[
    ["f", s.friend.hi, `${s.friend.name}, ${s.friend.who}, chào đón bạn đến ${s.city}.`],
    ["c", `Hello! I'm Cacao. I'm travelling all the way to London.`, "Xin chào! Mình là Cacao. Mình đang đi đến tận London."],
    ["f", `London? Wow! Then you should learn about ${s.en} first. This place has a long history.`, `London á? Vậy trước hết bạn nên tìm hiểu về ${s.city}. Nơi này có lịch sử lâu đời lắm.`],
    ["f", `Read my postcard, find six words in the city, and keep studying every day. Then I'll give you a ticket!`, "Đọc bưu thiếp của mình, tìm 6 từ trong thành phố và học mỗi ngày. Rồi mình sẽ tặng bạn vé đi tiếp!"],
    ["c", `Deal! ${nm.normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d")} and I will do our best!`, `Chốt! Mình và ${nm} sẽ cố hết sức!`]
  ];
  let i=0, typing=null;
  const el=showOverlay(`<div class="vn" style="--ink:${ch.ink}"><div class="vn-bg">${skyline(ch.id,{tod:tod()})}</div>
    <div class="vn-place"><span>${ch.flag} ${esc(s.city)}</span><small>${esc(s.place)} · ${esc(s.era)}</small></div>
    <div class="vn-cast"><div class="vn-f">${Fun.cat("happy",170,{fur:s.friend.fur,wear:fw})}</div><div class="vn-c">${Fun.cat("happy",170,{})}</div></div>
    <div class="vn-box"><div class="vn-name" id="vnN"></div><div class="vn-en" id="vnE"></div><div class="vn-vi" id="vnV"></div>
      <div class="vn-ctl"><button class="btn sm ghost" id="vnS">Bỏ qua</button><button class="btn sm primary" id="vnX">Tiếp ▸</button></div></div></div>`);
  el.classList.add("vn-ov"); Fun.motif(s.ch);
  const draw=()=>{ const [who,en,vi]=L[i]; $(".vn-f",el).classList.toggle("talk",who==="f"); $(".vn-c",el).classList.toggle("talk",who==="c");
    $("#vnN",el).textContent= who==="f"? s.friend.name : "Cacao"; $("#vnN",el).className="vn-name "+who; $("#vnV",el).textContent=vi;
    const E=$("#vnE",el); E.textContent=""; let k=0; clearInterval(typing); typing=setInterval(()=>{ E.textContent=en.slice(0,++k); if(k>=en.length) clearInterval(typing); },22);
    Speech.speak(en); Fun.sfx("tap"); $("#vnX",el).textContent = i<L.length-1 ? "Tiếp ▸" : "Bắt đầu khám phá"; };
  const next=()=>{ const E=$("#vnE",el); if (E.textContent.length < L[i][1].length){ clearInterval(typing); E.textContent=L[i][1]; return; } if (i<L.length-1){ i++; draw(); } else end(); };
  const end=()=>{ clearInterval(typing); Speech.stop(); g.seen["st_"+id]=1; save(); closeOverlay(); after&&after(); };
  $("#vnX",el).onclick=next; $("#vnS",el).onclick=end; $(".vn-cast",el).onclick=next;
  draw();
}
Game.arrivalScene = arrivalScene;

/* ---------------- MAP ---------------- */
route(/^\/journey$/, ()=>{
  const g=G(); const v=view(); const cur=g.stop; const cs=SP(cur); const ch=CH(cs.ch);
  const total=ORDER.length, done=Object.keys(g.cleared).length;
  v.innerHTML=`
  <section class="j-hero reveal"><div class="j-sky">${skyline(ch.id,{tod:tod()})}</div>
    <div class="j-hero-in"><div style="flex:1;min-width:0"><div class="eyebrow">Hành trình của Cacao · ${done}/${total} điểm đến</div>
      <h1 class="display" style="margin:8px 0 4px">${done===total?"Đã về đích London 👑":"Cacao đi London"}</h1><p class="sub">${done===total?"Cacao đã trở thành quý ông mèo. Bạn vẫn có thể ghé lại mọi điểm đến để luyện thử thách phụ.":`Đang ở <b>${esc(cs.city)}</b> ${ch.flag} · ${esc(cs.place)}`}</p>
      <div class="bar big" style="margin:14px 0;max-width:420px"><i style="width:${Math.round(done/total*100)}%"></i></div>
      <div class="row wrap" style="gap:10px">${done===total?`<button class="btn primary lg" onclick="Game.ending()">${ic("star")} Xem lại hồi kết</button>`:`<a class="btn primary lg" href="#/stop/${cur}">${ic("play")} Tiếp tục ở ${esc(cs.city)}</a>`}<a class="btn lg" href="#/home">Nhà Cacao</a></div></div>
      <div class="hero-m">${Fun.mascot(catMood(),140,"float")}</div></div></section>
  <a class="j-trailer reveal" href="#/trailer"><span class="pl"><img src="assets/intro-poster.jpg" alt=""><i>▶</i></span><span><b>Phim giới thiệu hành trình · 72 giây</b><small>Có giọng đọc tiếng Anh và phụ đề tiếng Việt</small></span></a>
  <a class="rm-cta reveal" href="#/roadmap">🗺️ <b>Bản đồ học A1 → B2</b><small>Xem bạn đang ở đâu trên con đường tới B2</small></a>
  ${wallet("reveal")}
  ${W.chapters.map((c,ci)=>{ const open = c.stops.some(s=>reached(s)); return `
  <section class="chap reveal ${open?"":"locked"}" style="--ink:${c.ink}">
    <div class="chap-banner">${skyline(c.id)}<div class="chap-t"><span class="flag">${c.flag}</span><div><div class="eyebrow">Chương ${ci+1} · ${esc(c.level)}</div><h2>${esc(c.name)}${c.big?' <span class="badge">Chương lớn</span>':""}</h2></div></div></div>
    <div class="trail">${c.stops.map((sid,k)=>{ const s=SP(sid); const isCur=sid===cur, isDone=!!g.cleared[sid], can=reached(sid);
      const st=stampsOf(sid); const need=needStamps(sid); const n=need.filter(x=>st[x]).length;
      return `<a class="node ${isDone?"done":""} ${isCur?"cur":""} ${can?"":"lock"} ${k%2?"r":"l"}" ${can?`href="#/stop/${sid}"`:'aria-disabled="true"'}>
        <span class="dot">${can?s.emoji:"🔒"}${isCur?`<span class="me">${Fun.cat("happy",46,{})}</span>`:""}</span>
        <span class="lbl"><b>${esc(s.city)}</b><small>${esc(s.era)}${s.boss?" · Ải cuối":""}</small>${can&&!isDone?`<small class="stp">${"●".repeat(n)}${"○".repeat(need.length-n)}</small>`:""}${isDone?`<small class="stp">Đã hoàn thành</small>`:""}</span></a>`; }).join("")}</div>
  </section>`; }).join("")}
  <section class="section reveal"><div class="grid g3">
    <a class="tile swatch blk c-sand" href="#/album"><b>📮 Album bưu thiếp</b><span class="small">${done}/${total} bưu thiếp lịch sử</span></a>
    <a class="tile swatch blk c-rose" href="#/shop"><b>🛍️ Cửa hàng</b><span class="small">Đồ ăn, trang phục, đồ trang trí</span></a>
    <a class="tile swatch blk c-sage" href="#/wardrobe"><b>👘 Tủ đồ của Cacao</b><span class="small">Đội mũ, đeo kính, mặc áo</span></a>
  </div></section>`;
  if (!g.seen.intro) intro();
});

/* ---------------- STOP ---------------- */
route(/^\/stop\/(\w+)$/, id=>{
  const s=SP(id); if (!s || !reached(id)) return A.go("/journey");
  const g=G(); const ch=CH(s.ch); const v=view(); const st=stampsOf(id); const need=needStamps(id);
  const fw=FRIEND_WEAR[id]||{}; let showVi=false;
  v.innerHTML=`${backLink("/journey","Bản đồ hành trình")}
  <section class="stop-hero reveal" style="--ink:${ch.ink}"><div class="j-sky">${skyline(ch.id,{tod:tod()})}</div>
    <div class="stop-in"><div style="flex:1;min-width:0"><div class="eyebrow">${ch.flag} ${esc(ch.name)} · ${esc(s.era)}</div><h1 class="display" style="margin:6px 0">${s.emoji} ${esc(s.city)}</h1><p class="sub">${esc(s.place)}</p>
      <div class="stamps">${need.map(k=>`<span class="stamp ${st[k]?"on":""}" title="${STAMP[k][0]}">${st[k]?"✓":""}<small>${STAMP[k][0]}</small></span>`).join("")}</div></div>
      <div class="duo"><span class="friend">${Fun.cat("happy",104,{fur:s.friend.fur,wear:fw,cls:"friend-cat"})}</span>${Fun.mascot(catMood(),118,"float")}</div></div>
    <div class="friend-say glass"><b>${esc(s.friend.name)}</b> <span class="muted small">· ${esc(s.friend.who)}</span><div class="en" style="margin-top:4px">“${esc(s.friend.hi)}” ${A.speakBtn(s.friend.hi)}</div></div>
  </section>
  ${wallet("reveal")}
  <section class="section"><div class="section-head reveal"><h2>📮 Bưu thiếp lịch sử</h2>${st.read?'<span class="badge green">Đã đóng dấu</span>':""}</div>
    <article class="postcard reveal"><div class="pc-top"><span class="pc-stamp sm">${s.emoji}</span><div><b>Greetings from ${esc(s.en)}!</b><div class="small muted">Đọc, nghe, chạm vào từ để tra nghĩa</div></div>${A.speakBtn(s.story.en,"btn sm","&nbsp;Nghe")}</div>
      <p class="pc-en">${A.wordSpans(s.story.en)}</p>
      <p class="pc-vi" id="pcVi" hidden>${esc(s.story.vi)}</p>
      <button class="btn sm ghost" id="tVi">Xem bản dịch</button>
      <div class="timeline">${s.facts.map(f=>`<div class="tl"><span class="y">${esc(f[0])}</span><span>${esc(f[1])}</span></div>`).join("")}</div>
      <div class="quiz glass" id="quiz"><b>Câu hỏi:</b> ${esc(s.quiz.q)}<div class="opts">${A.shuffle(s.quiz.o.map((o,k)=>[o,k])).map(([o,k])=>`<button class="opt" data-k="${k}">${esc(o)}</button>`).join("")}</div></div>
    </article></section>
  <section class="section"><div class="section-head reveal"><h2>🎯 Nhiệm vụ ở ${esc(s.city)}</h2><span class="muted small">${need.filter(k=>st[k]).length}/${need.length} dấu mộc</span></div>
    <div class="glass reveal" style="padding:6px">
      ${need.map(k=>{ const [t,sub,i]=STAMP[k]; let href="", extra="";
        if (k==="words") href=`#/stop/${id}/words`;
        if (k==="read") href="#quiz";
        if (k==="learn"){ const got=Math.max(0,A.state.xp-(g.arriveXP[id]||0)); extra=`<div class="bar" style="margin-top:6px"><i style="width:${Math.min(100,Math.round(got/LEARN_XP*100))}%"></i></div>`; href= st[k]?"":"#/quick"; }
        if (k==="boss"){ href=`#/chat/${ch.boss}`; }
        const lockedBoss = k==="boss" && !["read","words","learn"].every(x=>st[x]);
        return `<a class="task ${st[k]?"done":""}" ${href&&!lockedBoss?`href="${href}"`:""}><span class="check"></span><span class="tile-ic blk ${k==="boss"?"c-terra":"c-sand"}">${ic(i,'width="22" height="22"')}</span><span class="t"><b>${t}${k==="boss"?` · ${esc((CHATS.find(c=>c.id===ch.boss)||{}).title||"")}`:""}</b><span>${lockedBoss?"Hoàn thành 3 dấu mộc trước để mở ải":sub}</span>${extra}</span><span class="go">${st[k]?"✓":ic("chev",'width="18" height="18"')}</span></a>`; }).join("")}
    </div>
    <p class="muted small reveal" style="margin-top:10px">Hoàn thành tất cả dấu mộc để nhận 🐟 40, 🫘 ${s.boss?10:3}, 1 hộp quà, ${IT[s.souvenir]?`quà lưu niệm ${IT[s.souvenir].e} ${esc(IT[s.souvenir].n)}`:""} và vé đến điểm tiếp theo.</p>
  </section>
  <section class="section"><div class="section-head reveal"><h2>⭐ Thử thách phụ</h2><span class="muted small">Không bắt buộc · lần đầu đạt từ 60% được +2 🫘</span></div><div class="grid g2">
    <a class="glass task reveal" href="#/stop/${id}/listen"><span class="tile-ic" style="background:#5B7FA6;color:#fff">${ic("ear",'width="22" height="22"')}</span><span class="t"><b>Nghe và chọn</b><span>Nghe từ, chạm hình đúng</span></span>${sideDone(id,"listen")?'<span class="badge green">✓</span>':""}</a>
    <a class="glass task reveal" href="#/stop/${id}/build"><span class="tile-ic" style="background:#A88A5C;color:#fff">${ic("grid",'width="22" height="22"')}</span><span class="t"><b>Ghép câu</b><span>Xếp lại câu trong bưu thiếp</span></span>${sideDone(id,"build")?'<span class="badge green">✓</span>':""}</a>
    <a class="glass task reveal" href="#/stop/${id}/speak"><span class="tile-ic" style="background:#5E8A5A;color:#fff">${ic("mic",'width="22" height="22"')}</span><span class="t"><b>Đọc to cùng ${esc(s.friend.name)}</b><span>Chấm phát âm từng từ trong bưu thiếp</span></span>${sideDone(id,"speak")?'<span class="badge green">✓</span>':""}</a></div></section>
  <section class="section"><div class="section-head reveal"><h2>🍽️ Đặc sản và quà lưu niệm</h2></div><div class="shop-grid">
    ${[s.food,s.food2,s.souvenir].filter(Boolean).map(f=>{ const it=IT[f]; return `<a class="item glass reveal" href="#/shop/${it.t==="food"?"food":"decor"}"><div class="prev e">${it.e}</div><b>${esc(it.n)}</b><span class="small muted en-line">${esc(it.en)}</span><span class="badge">${it.t==="food"?price(it.p):"Quà khi hoàn thành"}</span></a>`; }).join("")}
  </div></section>`;
  $("#tVi",v).onclick=e=>{ showVi=!showVi; $("#pcVi",v).hidden=!showVi; e.target.textContent=showVi?"Ẩn bản dịch":"Xem bản dịch"; };
  $$("#quiz .opt",v).forEach(b=>b.onclick=()=>{ const ok=+b.dataset.k===s.quiz.a; b.classList.add(ok?"right":"wrong"); Fun.sfx(ok?"right":"wrong"); Fun.buzz(ok?[15]:[50]);
    if (ok){ $$("#quiz .opt",v).forEach(x=>x.disabled=true); if (award(id,"read")){ A.toast("Đóng dấu Bưu thiếp! +15 🐟 +1 🧶"); setTimeout(()=>A.render(),900); } } });
  const scene=()=>{ if (!g.seen["st_"+id] && !g.cleared[id]) arrivalScene(id); };
  const ch0=ch.stops[0];
  if (!g.seen.intro) intro(()=>{ if (id===ch0 && !g.seen["ch_"+ch.id]) chapterIntro(ch, null, scene); else scene(); });
  else if (id===ch0 && !g.seen["ch_"+ch.id]) chapterIntro(ch, null, scene);
  else scene();
});

/* ---------------- WORD HUNT ---------------- */
route(/^\/stop\/(\w+)\/words$/, id=>{
  const s=SP(id); if (!s||!reached(id)) return A.go("/journey");
  const v=view(); const words=s.words; let i=0, phase="pick", ok=0, tries=0;
  const srOK = window.Speech && Speech.srOK;
  function draw(){
    if (i>=words.length) return end();
    const [en,vi,e]=words[i];
    if (phase==="pick"){
      const opts=A.shuffle(words.map(w=>w[0])).filter(x=>x!==en).slice(0,3).concat(en); const sh=A.shuffle(opts);
      v.innerHTML=`${backLink("/stop/"+id,s.city)}<div class="hunt reveal"><div class="row between"><span class="badge">Săn từ · ${i+1}/${words.length}</span><span class="badge">${ok} ✓</span></div>
        <div class="bar" style="margin:10px 0 18px"><i style="width:${i/words.length*100}%"></i></div>
        <div class="hunt-card glass"><div class="big-e">${e}</div><div class="vi">${esc(vi)}</div><p class="muted small">Chọn từ tiếng Anh đúng</p></div>
        <div class="opts g2">${sh.map(o=>`<button class="opt lg" data-w="${esc(o)}">${esc(o)}</button>`).join("")}</div></div>`;
      let miss=false; $$(".opt",v).forEach(b=>b.onclick=()=>{ const good=b.dataset.w===en; b.classList.add(good?"right":"wrong"); Fun.sfx(good?"right":"wrong"); Speech.speak(en); if(!good) miss=true;
        if (good){ if(!miss) ok++; $$(".opt",v).forEach(x=>x.disabled=true); App.later(()=>{ phase=srOK?"say":"next"; if(phase==="next"){ i++; phase="pick"; } tries=0; draw(); },700); } });
    } else {
      v.innerHTML=`${backLink("/stop/"+id,s.city)}<div class="hunt reveal"><div class="row between"><span class="badge">Nói to · ${i+1}/${words.length}</span><span class="badge">${ok} ✓</span></div>
        <div class="bar" style="margin:10px 0 18px"><i style="width:${(i+.5)/words.length*100}%"></i></div>
        <div class="hunt-card glass"><div class="big-e">${e}</div><div class="en-big">${esc(en)}</div><div class="muted">${esc(vi)} ${A.speakBtn(en)}</div>
        <button class="mic-big" id="mic" aria-label="Nói">${ic("mic",'width="34" height="34"')}</button><div id="res" class="small muted">Chạm micro và đọc to từ này</div></div>
        <div class="row" style="justify-content:center;margin-top:12px"><button class="btn ghost sm" id="skip">Bỏ qua</button></div></div>`;
      $("#skip",v).onclick=()=>{ i++; phase="pick"; draw(); };
      $("#mic",v).onclick=async()=>{ const m=$("#mic",v); m.classList.add("rec"); $("#res",v).textContent="Đang nghe...";
        const h=Speech.listen({}); const tm=setTimeout(()=>h.stop(),2800); const r=await h.promise; clearTimeout(tm); m.classList.remove("rec");
        const sc=(Speech.score(en,r)||{heard:"",total:0,perWord:[]}); tries++;
        if (sc.total>=60){ Fun.sfx("right"); $("#res",v).innerHTML=`<b style="color:var(--green,#4F7A3A)">${sc.total} điểm, chuẩn rồi!</b>`; ok++; App.later(()=>{ i++; phase="pick"; draw(); },900); }
        else { Fun.sfx("wrong"); $("#res",v).innerHTML=`${sc.total} điểm. ${sc.heard?`Cacao nghe thành “${esc(sc.heard)}”. `:""}${tries<2?"Nghe mẫu và thử lại nhé.":"Không sao, mình sang từ tiếp."}`; if (tries>=2) App.later(()=>{ i++; phase="pick"; draw(); },1600); } };
    }
  }
  function end(){
    words.forEach(w=>A.SRS.add(w[0],"journey-"+id,false));
    const total=words.length*(srOK?2:1); const sc=Math.round(ok/total*100);
    const first=award(id,"words"); A.addXP(15);
    v.innerHTML=`${backLink("/stop/"+id,s.city)}`+Fun.result(sc,`<p class="muted small">6 từ của ${esc(s.city)} đã vào bộ flashcard để ôn lại.${first?" Đóng dấu Săn từ: +15 🐟 +1 🧶":""}</p><div class="row wrap" style="justify-content:center;margin-top:14px"><a class="btn primary" href="#/stop/${id}">Về ${esc(s.city)}</a><a class="btn" href="#/stop/${id}/words">Chơi lại</a></div>`,"Săn từ "+s.city);
  }
  draw();
});


/* ---------------- side challenges ---------------- */
function sideDone(id,k){ const g=G(); g.side=g.side||{}; return !!(g.side[id]&&g.side[id][k]); }
function sideReward(id,k,sc){ const g=G(); g.side=g.side||{}; g.side[id]=g.side[id]||{}; const first=!g.side[id][k]; g.side[id][k]=Math.max(g.side[id][k]||0,sc); if(first&&sc>=60){ g.beans+=2; g.fish+=15; } A.addXP(10); save(); return first&&sc>=60; }
route(/^\/stop\/(\w+)\/listen$/, id=>{
  const s=SP(id); if(!s||!reached(id)) return A.go("/journey"); const v=view(); const W=A.shuffle(s.words.slice()); let i=0, ok=0;
  function draw(){ if(i>=W.length) return end(); const [en,vi,e]=W[i]; const opts=A.shuffle(s.words.filter(w=>w[0]!==en)).slice(0,3).concat([W[i]]); const sh=A.shuffle(opts);
    v.innerHTML=`${backLink("/stop/"+id,s.city)}<div class="hunt reveal"><div class="row between"><span class="badge">Nghe và chọn · ${i+1}/${W.length}</span><span class="badge">${ok} ✓</span></div>
      <div class="bar" style="margin:10px 0 18px"><i style="width:${i/W.length*100}%;background:#5B7FA6"></i></div>
      <div class="hunt-card glass"><button class="play-big" id="pl" aria-label="Nghe" style="--c:#5B7FA6">${ic("speaker",'width="40" height="40"')}</button><p class="muted small">Nghe từ tiếng Anh rồi chạm vào hình đúng</p></div>
      <div class="emo-grid">${sh.map(w=>`<button class="emo" data-w="${esc(w[0])}"><span>${w[2]}</span><small>${esc(w[1])}</small></button>`).join("")}</div></div>`;
    const say=()=>Speech.speak(en); $("#pl",v).onclick=say; setTimeout(say,350);
    $$(".emo",v).forEach(b=>b.onclick=()=>{ const good=b.dataset.w===en; b.classList.add(good?"right":"wrong"); Fun.sfx(good?"right":"wrong"); if(good){ ok++; $$(".emo",v).forEach(x=>x.disabled=true); App.later(()=>{ i++; draw(); },650); } else { $$(".emo",v).forEach(x=>{ if(x.dataset.w===en) x.classList.add("right"); x.disabled=true; }); App.later(()=>{ i++; draw(); },1200); } }); }
  function end(){ const sc=Math.round(ok/W.length*100); const first=sideReward(id,"listen",sc); v.innerHTML=backLink("/stop/"+id,s.city)+Fun.result(sc,`<p class="muted small">${first?"Lần đầu hoàn thành: +2 🫘 +15 🐟":"Chơi lại để luyện tai nhé."}</p><div class="row wrap" style="justify-content:center;margin-top:14px"><a class="btn primary" href="#/stop/${id}">Về ${esc(s.city)}</a></div>`,"Nghe và chọn"); }
  draw();
});
route(/^\/stop\/(\w+)\/build$/, id=>{
  const s=SP(id); if(!s||!reached(id)) return A.go("/journey"); const v=view();
  const sents=s.story.en.split(/[.!?]\s+/).map(x=>x.trim()).filter(x=>{ const n=x.split(" ").length; return n>=4&&n<=13; }).slice(0,3);
  let i=0, ok=0;
  function draw(){ if(i>=sents.length) return end(); const target=sents[i].replace(/[.!?]$/,""); const words=target.split(" "); const pool=A.shuffle(words.map((w,k)=>({w,k}))); let built=[];
    v.innerHTML=`${backLink("/stop/"+id,s.city)}<div class="hunt reveal"><div class="row between"><span class="badge">Ghép câu · ${i+1}/${sents.length}</span><span class="badge">${ok} ✓</span></div>
      <div class="bar" style="margin:10px 0 18px"><i style="width:${i/sents.length*100}%;background:#A88A5C"></i></div>
      <div class="hunt-card glass"><p class="muted small">Ghép lại câu trong bưu thiếp ${esc(s.city)}</p><div class="built" id="bt"></div></div>
      <div class="chips-row" id="pool" style="justify-content:center"></div><div class="row" style="justify-content:center;gap:8px;margin-top:14px"><button class="btn ghost" id="clr">Làm lại</button><button class="btn primary" id="ck">Kiểm tra</button></div><div id="res" style="text-align:center;margin-top:10px"></div></div>`;
    const paint=()=>{ $("#bt",v).innerHTML=built.map((x,j)=>`<button class="wchip on" data-j="${j}">${esc(x.w)}</button>`).join("")||'<span class="muted">Chạm các từ bên dưới theo đúng thứ tự</span>'; $("#pool",v).innerHTML=pool.filter(x=>!built.includes(x)).map(x=>`<button class="wchip" data-k="${x.k}">${esc(x.w)}</button>`).join("");
      $$("#pool .wchip",v).forEach(b=>b.onclick=()=>{ built.push(pool.find(x=>x.k==b.dataset.k)); Fun.sfx("tap"); paint(); });
      $$("#bt .wchip",v).forEach(b=>b.onclick=()=>{ built.splice(+b.dataset.j,1); paint(); }); };
    paint(); $("#clr",v).onclick=()=>{ built=[]; paint(); };
    $("#ck",v).onclick=()=>{ const good=built.map(x=>x.w).join(" ")===target; Fun.sfx(good?"right":"wrong"); if(good) ok++; Speech.speak(target);
      $("#res",v).innerHTML=good?`<b style="color:#4F7A3A">Chính xác!</b>`:`Câu đúng: <b>${esc(target)}</b>`; $("#ck",v).textContent="Câu tiếp"; $("#ck",v).onclick=()=>{ i++; draw(); }; };
  }
  function end(){ const sc=Math.round(ok/Math.max(1,sents.length)*100); const first=sideReward(id,"build",sc); v.innerHTML=backLink("/stop/"+id,s.city)+Fun.result(sc,`<p class="muted small">${first?"Lần đầu hoàn thành: +2 🫘 +15 🐟":"Tốt lắm!"}</p><div class="row wrap" style="justify-content:center;margin-top:14px"><a class="btn primary" href="#/stop/${id}">Về ${esc(s.city)}</a></div>`,"Ghép câu"); }
  draw();
});


route(/^\/stop\/(\w+)\/speak$/, id=>{
  const s=SP(id); if(!s||!reached(id)) return A.go("/journey"); const v=view();
  const sents=s.story.en.split(/[.!?]\s+/).map(x=>x.trim().replace(/[.!?]$/,"")).filter(x=>{ const n=x.split(" ").length; return n>=4&&n<=12; }).slice(0,3);
  let i=0; const scores=[]; const srOK=window.Speech&&Speech.srOK;
  function draw(){ if(i>=sents.length) return end(); const t=sents[i]+"."; let tries=0;
    v.innerHTML=`${backLink("/stop/"+id,s.city)}<div class="hunt reveal"><div class="row between"><span class="badge">Đọc to · ${i+1}/${sents.length}</span><span class="badge">${s.friend.name} đang nghe</span></div>
      <div class="bar" style="margin:10px 0 18px"><i style="width:${i/sents.length*100}%;background:#5E8A5A"></i></div>
      <div class="hunt-card glass"><div class="say-line">${A.wordSpans(t)}</div><button class="btn sm ghost" data-say="${esc(t)}">${ic("speaker")} Nghe mẫu</button>
      ${srOK?`<button class="mic-big" id="mic" aria-label="Bấm để nói" style="--c:#5E8A5A">${ic("mic",'width="34" height="34"')}</button><div class="small muted" id="msg">Chạm micro, đọc to cả câu</div>`:`<p class="small muted">Trình duyệt này chưa hỗ trợ chấm nói. Hãy dùng Chrome hoặc Safari bản mới.</p>`}</div>
      <div class="row" style="justify-content:center;margin-top:10px"><button class="btn ghost sm" id="sk">Bỏ qua câu này</button></div></div>`;
    $("#sk",v).onclick=()=>{ i++; draw(); };
    const m=$("#mic",v); if(m) m.onclick=async()=>{ if(m.classList.contains("rec")) return; m.classList.add("rec"); $("#msg",v).textContent="Đang nghe...";
      const h=Speech.listen({}); const tm=setTimeout(()=>h.stop(),Math.max(3500,t.split(" ").length*650)); const r=await h.promise; clearTimeout(tm); m.classList.remove("rec");
      const sc=(Speech.score(t,r)||{heard:"",total:0,perWord:[]}); tries++;
      const words=$$(".say-line .w",v); (sc.perWord||[]).forEach((pw,k)=>{ if(words[k]) words[k].classList.add(pw.s==="ok"?"ok":"bad"); });
      if (sc.total>=70 || tries>=3){ scores.push(sc.total); Fun.sfx(sc.total>=70?"right":"wrong"); $("#msg",v).innerHTML=`<b>${sc.total}/100</b> ${sc.total>=85?"Tuyệt vời!":sc.total>=70?"Tốt lắm!":"Mình sang câu tiếp nhé."}`; App.later(()=>{ i++; draw(); },1300); }
      else { Fun.sfx("wrong"); $("#msg",v).innerHTML=`<b>${sc.total}/100</b> · ${sc.problems&&sc.problems[0]?sc.problems[0].tip:"Nghe mẫu rồi thử lại."}`; } };
  }
  function end(){ const sc=scores.length?Math.round(scores.reduce((a,b)=>a+b,0)/scores.length):0; const first=sideReward(id,"speak",sc); const t=A.todayRec(); if(!t.extras.includes("sound")) t.extras.push("sound");
    v.innerHTML=backLink("/stop/"+id,s.city)+Fun.result(sc,`<p class="muted small">${scores.length} câu đã chấm. ${first?"Lần đầu hoàn thành: +2 🫘 +15 🐟":""}</p><div class="row wrap" style="justify-content:center;margin-top:14px"><a class="btn primary" href="#/stop/${id}">Về ${esc(s.city)}</a><a class="btn" href="#/stop/${id}/speak">Đọc lại</a></div>`,"Đọc to cùng "+s.friend.name); }
  draw();
});

/* ---------------- HOME ---------------- */
const HOME_POS = {hang:[[14,8],[86,8],[50,4]], wall:[[14,30],[86,30]], shelf:[[70,50],[80,50],[90,50]], floor:[[10,82],[90,82],[22,88],[78,88]]};
function roomHTML(){
  const g=G(); const s=SP(g.stop); const ch=CH(s.ch); const lv=g.home; const t=tod();
  const used={hang:0,wall:0,shelf:0,floor:0};
  const decor=g.decor.filter(owned).map(id=>{ const it=IT[id]; const sl=it.slot||"floor"; const pos=HOME_POS[sl][used[sl]++]; if(!pos) return ""; return `<span class="deco ${sl}" style="left:${pos[0]}%;top:${pos[1]}%" title="${esc(it.n)}">${it.e}</span>`; }).join("");
  const bed = ['<svg class="bed" viewBox="0 0 200 90"><path d="M20 40h160l-8 48H28z" fill="#C99A62"/><path d="M20 40l-14-22 50 8zM180 40l14-22-50 8z" fill="#B5844E"/><path d="M28 50h144" stroke="#A97A44" stroke-width="2"/><text x="100" y="74" text-anchor="middle" font-size="12" fill="#8A6234" font-family="-apple-system,sans-serif" font-weight="700">FRAGILE · CACAO</text></svg>',
    '<svg class="bed" viewBox="0 0 200 90"><ellipse cx="100" cy="66" rx="92" ry="22" fill="#B98A52"/><ellipse cx="100" cy="58" rx="80" ry="16" fill="#F0DFC5"/>'+Array.from({length:14},(_,i)=>`<path d="M${16+i*12.5} 62q6 10 12 0" stroke="#9A6E3B" stroke-width="2" fill="none"/>`).join("")+'</svg>',
    '<svg class="bed" viewBox="0 0 200 90"><rect x="10" y="44" width="180" height="40" rx="20" fill="#C1795E"/><rect x="22" y="38" width="156" height="28" rx="14" fill="#EBC9B3"/><path d="M40 52h120" stroke="#D9AE94" stroke-width="2" stroke-dasharray="6 6"/></svg>',
    '<svg class="bed" viewBox="0 0 200 90"><ellipse cx="100" cy="74" rx="98" ry="14" fill="#8C9A6E" opacity=".9"/><ellipse cx="100" cy="74" rx="80" ry="10" fill="none" stroke="#E9DCC1" stroke-width="2" stroke-dasharray="4 5"/><rect x="18" y="40" width="164" height="36" rx="18" fill="#B0605A"/><rect x="28" y="34" width="144" height="26" rx="13" fill="#F2D3C6"/></svg>',
    '<svg class="bed" viewBox="0 0 200 90"><ellipse cx="100" cy="76" rx="98" ry="13" fill="#6F7FA6" opacity=".85"/><rect x="12" y="36" width="176" height="42" rx="21" fill="#2F3F68"/><rect x="24" y="30" width="152" height="28" rx="14" fill="#E9E1F2"/><circle cx="40" cy="44" r="10" fill="#F2C94C"/><circle cx="160" cy="44" r="10" fill="#F4B6C6"/></svg>'][lv];
  const tree = lv>=2 ? '<svg class="cattree" viewBox="0 0 60 160"><rect x="26" y="20" width="8" height="140" fill="#C9A77E"/><rect x="26" y="20" width="8" height="140" fill="url(#rope)"/><rect x="4" y="14" width="52" height="10" rx="5" fill="#B0605A"/><rect x="8" y="80" width="44" height="9" rx="4.5" fill="#B0605A"/><rect x="0" y="150" width="60" height="10" rx="5" fill="#8C5A3C"/><defs><pattern id="rope" width="8" height="6" patternUnits="userSpaceOnUse"><path d="M0 5l8-4" stroke="#A9865C" stroke-width="1.4"/></pattern></defs></svg>' : "";
  const shelf = '<span class="shelf"></span>';
  return `<div class="room lv${lv} ${t}" style="--ink:${ch.ink}">
    <div class="wall"></div><div class="win">${skyline(ch.id,{tod:t})}${g.stop==="fuji"?'<i class="wx snow"></i>':ch.id==="uk"?'<i class="wx rain"></i>':(g.stop==="kyoto"||g.stop==="tokyo")?petals(10):""}<i class="mullion"></i><span class="win-lbl">${ch.flag} ${esc(s.city)}</span></div>
    ${shelf}<div class="floor"></div>${tree}
    ${decor}
    <div class="cat-spot">${bed}<div class="room-cat">${Fun.mascot(catMood(),148,"float")}</div></div>
    <span class="bowl" title="Bát ăn">🥣</span>
  </div>`;
}
function bar(label,val,cls){ return `<div class="gstat"><div class="row between small"><b>${label}</b><span>${Math.round(val)}%</span></div><div class="bar ${cls}"><i style="width:${Math.round(val)}%"></i></div></div>`; }
function diary(){
  const g=G(); const s=SP(g.stop); const today=A.ymd(); const t=A.todayRec();
  const nw=Object.values(A.state.cards||{}).filter(c=>c.added===today).map(c=>c.w).slice(0,3);
  const food = g.lastFood && IT[g.lastFood] ? IT[g.lastFood].en : "";
  const nm=(Fun.name()||"my friend").normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/đ/g,"d").replace(/Đ/g,"D");
  const en = [`Dear diary,`, `Today I am in ${s.en}.`, t.xp? `${nm} studied with me and earned ${t.xp} XP. I am so proud!` : `${nm} did not study yet today. I am waiting by the window.`,
    nw.length? `We learned new words: ${nw.join(", ")}.` : `Tomorrow I want to learn some new words.`, food? `I ate ${food}. Yummy!` : `I am a little hungry...`, `See you soon, Cacao`];
  const vi = [`Nhật ký thân mến,`, `Hôm nay mình đang ở ${s.city}.`, t.xp?`${Fun.name()||"Bạn"} đã học cùng mình và được ${t.xp} XP. Mình tự hào lắm!`:`${Fun.name()||"Bạn"} chưa học hôm nay. Mình đang ngồi chờ bên cửa sổ.`,
    nw.length?`Tụi mình học từ mới: ${nw.join(", ")}.`:`Ngày mai mình muốn học thêm từ mới.`, food?`Mình đã ăn ${IT[g.lastFood].n}. Ngon quá!`:`Mình hơi đói...`, `Hẹn gặp lại, Cacao`];
  return {en:en.join(" "), html:`<div class="diary-en">${en.map(esc).join("<br>")}</div><div class="diary-vi" hidden>${vi.map(esc).join("<br>")}</div>`};
}
route(/^\/home$/, ()=>{
  tick(); const g=G(); const v=view(); const b=bond(); const d=diary();
  const foods=Object.keys(g.inv).filter(k=>IT[k]&&IT[k].t==="food"&&g.inv[k]>0);
  v.innerHTML=`
  <div class="row between reveal"><div><div class="eyebrow">Nhà của Cacao · ${esc(IT["home"+g.home].n)}</div><h1 class="display" style="margin:4px 0 0">Chào ${esc(Fun.name()||"bạn")}!</h1></div>${wallet()}</div>
  <section class="reveal" style="margin-top:14px">${roomHTML()}</section>
  <section class="grid g3 reveal" style="margin-top:14px">
    <div class="glass card">${bar("🍙 Độ no",g.full,"warm")}${bar("💛 Niềm vui",g.joy,"gold")}<div class="gstat"><div class="row between small"><b>🤝 Tình thân cấp ${b.lv}</b><span>${b.pct}%</span></div><div class="bar"><i style="width:${b.pct}%"></i></div></div>
      <p class="muted small" style="margin-top:8px">${g.full<35?"Cacao đang đói, cho ăn một bữa nhé.":g.joy<35?"Cacao hơi buồn. Học một bài hoặc vuốt ve một chút là vui lại ngay.":"Cacao đang vui. Chạm vào để vuốt ve nhé!"}</p></div>
    <div class="glass card col" style="gap:10px"><b>Cho Cacao ăn</b>
      <div class="food-row">${foods.length?foods.map(k=>`<button class="food" data-f="${k}" title="${esc(IT[k].n)}">${IT[k].e}<i>${g.inv[k]}</i></button>`).join(""):`<span class="muted small">Hết đồ ăn rồi, ghé cửa hàng nhé.</span>`}</div>
      <div class="row wrap" style="gap:8px"><a class="btn sm" href="#/shop">🛍️ Cửa hàng</a><a class="btn sm" href="#/wardrobe">👘 Tủ đồ</a><a class="btn sm" href="#/decorate">🪴 Trang trí</a></div></div>
    <button class="glass card gift-card ${g.boxes?"has":""}" id="openBox" ${g.boxes?"":"disabled"}><span class="gift-e">🎁</span><b>${g.boxes?`Mở hộp quà (${g.boxes})`:"Chưa có hộp quà"}</b><span class="muted small">${g.boxes?"Chạm để mở, có thể trúng đồ hiếm!":`Kiếm thêm ${BOX_XP-g.xpBank} XP để nhận hộp tiếp theo`}</span></button>
  </section>
  <section class="section reveal"><div class="section-head" style="flex-wrap:wrap"><h2>📔 Nhật ký của Cacao</h2><div class="row" style="gap:6px">${A.speakBtn(d.en,"btn sm","&nbsp;Nghe")}<button class="btn sm ghost" id="dVi">Dịch</button></div></div>
    <div class="diary glass">${d.html}</div></section>
  <section class="section reveal"><div class="grid g3">
    <a class="tile swatch blk c-olive-d" href="#/journey"><b>🗺️ Bản đồ hành trình</b><span class="small">Đang ở ${esc(SP(g.stop).city)}</span></a>
    <a class="tile swatch blk c-sand" href="#/album"><b>📮 Album bưu thiếp</b><span class="small">${Object.keys(g.cleared).length}/${ORDER.length}</span></a>
    <a class="tile swatch blk c-rose" href="#/quick"><b>⚡ Học 3 phút</b><span class="small">Kiếm cá cho Cacao</span></a></div></section>`;
  $("#dVi",v).onclick=()=>{ $(".diary-vi",v).hidden=!$(".diary-vi",v).hidden; $(".diary-en",v).hidden=!$(".diary-vi",v).hidden; };
  $$(".food",v).forEach(bn=>bn.onclick=()=>feed(bn.dataset.f, bn));
  $("#openBox",v).onclick=openBox;
  A.strayVisit && setTimeout(()=>A.strayVisit(v),1200);
});
function feed(id, btn){
  const g=G(); const it=IT[id]; if (!g.inv[id]) return;
  g.inv[id]--; g.fedDay=A.ymd(); g.full=Math.min(100,g.full+it.full); g.joy=Math.min(100,g.joy+(it.joy||0)); g.feeds++; g.lastFood=id; save();
  const r=btn.getBoundingClientRect(); const cat=$(".room-cat .mwrap"); const c=cat.getBoundingClientRect();
  const f=document.createElement("div"); f.className="fly-food"; f.textContent=it.e; f.style.left=r.left+r.width/2+"px"; f.style.top=r.top+"px";
  f.style.setProperty("--dx",(c.left+c.width/2-(r.left+r.width/2))+"px"); f.style.setProperty("--dy",(c.top+c.height*.55-r.top)+"px"); document.body.appendChild(f);
  setTimeout(()=>{ f.remove(); cat.innerHTML=Fun.cat("love",148,{cls:"pet"}); Fun.sfx("right"); Fun.buzz([15,20]);
    const line=[`Yummy! This ${it.en} is delicious!`,`Thank you! I love ${it.en}!`,`Mmm, ${it.en}! You are the best.`][g.feeds%3];
    bubble(cat, line, `Ngon quá! ${it.n} tuyệt vời!`); Speech.speak(line);
    for (let k=0;k<5;k++){ const h=document.createElement("span"); h.className="heart-float"; h.textContent=["💛","🧡","❤️"][k%3]; h.style.left=c.left+c.width/2+(Math.random()*60-30)+"px"; h.style.top=c.top+20+"px"; h.style.setProperty("--dx",(Math.random()*80-40)+"px"); h.style.animationDelay=k*90+"ms"; document.body.appendChild(h); setTimeout(()=>h.remove(),1900); }
    setTimeout(()=>A.render(),2200); }, 650);
}
function bubble(anchor, en, vi){
  $$(".mbubble").forEach(b=>b.remove());
  const r=anchor.getBoundingClientRect(); const b=document.createElement("div"); b.className="mbubble"; b.innerHTML=`${esc(en)}<div class="small muted" style="font-weight:500">${esc(vi)}</div>`;
  b.style.left=Math.max(10,Math.min(innerWidth-270,r.left+r.width/2-130))+scrollX+"px"; b.style.top=r.top+scrollY-70+"px"; document.body.appendChild(b);
  setTimeout(()=>{ b.classList.add("out"); setTimeout(()=>b.remove(),300); },2600);
}

/* ---------------- GIFT BOX ---------------- */
function roll(){
  const g=G(); const r=Math.random();
  const pool=Object.entries(IT).filter(([k,it])=>["hat","neck","eyes","body","decor"].includes(it.t)&&!owned(k)&&reached(it.city)&&!(it.p.b>=20));
  if (r<.09 && pool.length){ const [k,it]=pool[Math.floor(Math.random()*pool.length)]; g.inv[k]=1; if (it.t==="decor"&&!g.decor.includes(k)) g.decor.push(k); return {e:it.e, t:`Đồ hiếm: ${it.n}`, s:it.en, rare:true}; }
  if (r<.22){ const n=1+Math.floor(Math.random()*3); g.beans+=n; return {e:"🫘", t:`${n} hạt cacao`, s:"cacao beans"}; }
  if (r<.45){ const n=2+Math.floor(Math.random()*4); g.yarn+=n; return {e:"🧶", t:`${n} cuộn len`, s:"balls of yarn"}; }
  if (r<.6){ const foods=Object.entries(IT).filter(([k,it])=>it.t==="food"&&reached(it.city)); const [k,it]=foods[Math.floor(Math.random()*foods.length)]; g.inv[k]=(g.inv[k]||0)+2; return {e:it.e, t:`2 phần ${it.n}`, s:it.en}; }
  const n=15+Math.floor(Math.random()*30); g.fish+=n; return {e:"🐟", t:`${n} con cá`, s:"fish"};
}
function openBox(){
  const g=G(); if (!g.boxes) return; let taps=0;
  const el=showOverlay(`<div class="ov-card box-stage"><div class="eyebrow">Hộp quà của Cacao</div><button class="giftbox" id="gb" aria-label="Chạm để mở">🎁</button><p class="muted" id="gbTxt">Chạm 3 lần để mở!</p></div>`);
  $("#gb",el).onclick=()=>{ taps++; const gb=$("#gb",el); gb.classList.remove("shake"); void gb.offsetWidth; gb.classList.add("shake"); Fun.sfx("tap"); Fun.buzz([10*taps]);
    $("#gbTxt",el).textContent=["Chạm 3 lần để mở!","Sắp rồi...","Một lần nữa!"][taps]||"";
    if (taps>=3){ g.boxes--; const r=roll(); save(); Fun.sfx(r.rare?"level":"done"); A.confetti();
      $(".box-stage",el).innerHTML=`<div class="eyebrow">${r.rare?"✨ Đồ hiếm ✨":"Bạn nhận được"}</div><div class="prize ${r.rare?"rare":""}">${r.e}</div><h2 class="display" style="font-size:28px">${esc(r.t)}</h2><p class="muted">${esc(r.s)} ${A.speakBtn(r.s)}</p>
        <div class="row wrap" style="justify-content:center;gap:10px">${g.boxes?`<button class="btn primary" id="again">Mở tiếp (${g.boxes})</button>`:""}<button class="btn" data-ov="close" id="okBox">Tuyệt!</button></div>`;
      const ag=$("#again",el); if (ag) ag.onclick=()=>{ closeOverlay(); setTimeout(openBox,280); };
      $("#okBox",el).addEventListener("click",()=>setTimeout(()=>A.render(),260)); } };
}
Game.openBox = openBox;

/* ---------------- SHOP ---------------- */
const TABS=[["food","Đồ ăn"],["wear","Trang phục"],["decor","Trang trí"],["home","Nhà"]];
route(/^\/shop(?:\/(\w+))?$/, tab=>{
  tab=tab||"food"; const g=G(); const v=view();
  const list=Object.entries(IT).filter(([k,it])=> tab==="wear" ? ["hat","neck","eyes","body"].includes(it.t) : it.t===tab);
  v.innerHTML=`${backLink("/home","Nhà Cacao")}
  <div class="row between reveal"><div><div class="eyebrow">Cửa hàng của Bà Mướp</div><h1 class="display" style="margin:4px 0">Cửa hàng</h1></div>${wallet()}</div>
  <div class="ptabs reveal" style="margin:12px 0 16px">${TABS.map(([k,l])=>`<a class="${k===tab?"on":""}" href="#/shop/${k}">${l}</a>`).join("")}</div>
  <div class="shop-grid reveal">${list.map(([k,it])=>{ const lock=!reached(it.city); const have=owned(k); const homeHave= it.t==="home" && g.home>=it.lv;
    const prev = ["hat","neck","eyes","body"].includes(it.t) ? `<div class="prev">${Fun.cat("happy",92,{wear:{[it.t]:k}})}</div>` : `<div class="prev e">${it.e}</div>`;
    const btn = lock ? `<span class="badge">🔒 Mở ở ${esc(SP(it.city).city)}</span>`
      : it.t==="food" ? `<button class="btn sm primary" data-buy="${k}" ${afford(it.p)?"":"disabled"}>${price(it.p)}</button>${have?`<span class="small muted">Có ${g.inv[k]}</span>`:""}`
      : it.t==="home" ? (homeHave?`<span class="badge green">${g.home===it.lv?"Đang ở":"Đã có"}</span>`: it.lv===g.home+1?`<button class="btn sm primary" data-buy="${k}" ${afford(it.p)?"":"disabled"}>${price(it.p)}</button>`:`<span class="badge">Nâng cấp lần lượt</span>`)
      : have ? `<span class="badge green">Đã có</span>` : `<button class="btn sm primary" data-buy="${k}" ${afford(it.p)?"":"disabled"}>${price(it.p)}</button>`;
    return `<div class="item glass ${lock?"lock":""}">${prev}<b>${esc(it.n)}</b><span class="small muted en-line">${esc(it.en)} ${lock?"":A.speakBtn(it.en)}</span>${it.t==="food"?`<span class="small muted">No +${it.full} · Vui +${it.joy}</span>`:""}<div class="buy">${btn}</div></div>`; }).join("")}</div>`;
  $$("[data-buy]",v).forEach(b=>b.onclick=()=>{ const k=b.dataset.buy; const it=IT[k]; if (!afford(it.p)) return;
    pay(it.p); if (it.t==="home"){ g.home=it.lv; } else { g.inv[k]=(g.inv[k]||0)+1; if (it.t==="decor"&&!g.decor.includes(k)) g.decor.push(k); if (["hat","neck","eyes","body"].includes(it.t)) g.wear[it.t]=k; }
    save(); Fun.sfx("done"); Fun.buzz([20,30]); A.toast(it.t==="food"?`Đã mua ${it.n}. Về nhà cho Cacao ăn nhé!`:it.t==="home"?`Cacao đã chuyển sang ${it.n}!`:`Đã mua ${it.n}${["hat","neck","eyes","body"].includes(it.t)?", Cacao mặc luôn rồi!":""}`);
    if (it.t==="home"){ A.confetti(); } const lg=$("#brandLogo"); if (lg) lg.innerHTML=Fun.logo(42); A.render(); });
});

/* ---------------- WARDROBE ---------------- */
route(/^\/wardrobe$/, ()=>{
  const g=G(); const v=view();
  const slots=[["hat","Mũ"],["eyes","Kính"],["neck","Cổ"],["body","Áo"]];
  v.innerHTML=`${backLink("/home","Nhà Cacao")}
  <section class="wardrobe reveal"><div class="mirror">${Fun.mascot("proud",200,"float")}</div>
    <div style="flex:1;min-width:0"><div class="eyebrow">Tủ đồ</div><h1 class="display" style="margin:4px 0 14px">Phong cách của Cacao</h1>
    ${slots.map(([s,l])=>{ const its=Object.entries(IT).filter(([k,it])=>it.t===s&&owned(k));
      return `<div class="slot"><b>${l}</b><div class="chips-row"><button class="wchip ${!g.wear[s]?"on":""}" data-s="${s}" data-k="">Không</button>${its.map(([k,it])=>`<button class="wchip ${g.wear[s]===k?"on":""}" data-s="${s}" data-k="${k}">${it.e} ${esc(it.n)}</button>`).join("")}${its.length?"":`<a class="small" href="#/shop/wear">Mua ở cửa hàng →</a>`}</div></div>`; }).join("")}
    <p class="muted small">Đồ đang mặc hiện trên Cacao ở mọi màn hình, kể cả logo.</p></div></section>`;
  $$("[data-s]",v).forEach(b=>b.onclick=()=>{ const s=b.dataset.s, k=b.dataset.k; if (k) g.wear[s]=k; else delete g.wear[s]; save(); Fun.sfx("tap"); const lg=$("#brandLogo"); if (lg) lg.innerHTML=Fun.logo(42); A.render(); });
});

/* ---------------- DECORATE ---------------- */
route(/^\/decorate$/, ()=>{
  const g=G(); const v=view(); const its=Object.entries(IT).filter(([k,it])=>it.t==="decor"&&owned(k));
  v.innerHTML=`${backLink("/home","Nhà Cacao")}<div class="eyebrow reveal">Trang trí</div><h1 class="display reveal" style="margin:4px 0 14px">Sắp xếp phòng của Cacao</h1>
  <section class="reveal">${roomHTML()}</section>
  <section class="section reveal"><div class="shop-grid">${its.length?its.map(([k,it])=>`<button class="item glass deco-pick ${g.decor.includes(k)?"on":""}" data-k="${k}"><div class="prev e">${it.e}</div><b>${esc(it.n)}</b><span class="small muted">${g.decor.includes(k)?"Đang trưng bày":"Cất trong kho"}</span></button>`).join(""):`<p class="muted">Chưa có đồ trang trí. Hoàn thành điểm đến để nhận quà lưu niệm, hoặc mua ở <a href="#/shop/decor">cửa hàng</a>.</p>`}</div></section>`;
  $$(".deco-pick",v).forEach(b=>b.onclick=()=>{ const k=b.dataset.k; const i=g.decor.indexOf(k); if (i>=0) g.decor.splice(i,1); else g.decor.push(k); save(); Fun.sfx("tap"); A.render(); });
});

/* ---------------- ALBUM ---------------- */
route(/^\/album$/, ()=>{
  const g=G(); const v=view();
  v.innerHTML=`${backLink("/journey","Bản đồ hành trình")}<div class="eyebrow reveal">Album</div><h1 class="display reveal" style="margin:4px 0 14px">Bưu thiếp lịch sử</h1>
  <div class="album">${ORDER.map(id=>{ const s=SP(id); const ch=CH(s.ch); const got=!!g.cleared[id];
    return `<a class="pc-mini reveal ${got?"":"lock"}" ${reached(id)?`href="#/stop/${id}"`:""} style="--ink:${ch.ink}"><div class="pc-sky">${skyline(ch.id)}</div><div class="pc-b"><span class="pc-stamp sm">${got?s.emoji:"?"}</span><div><b>${got||reached(id)?esc(s.city):"???"}</b><small>${ch.flag} ${esc(s.era)}</small></div></div></a>`; }).join("")}</div>`;
});


/* ---------------- daily quests ---------------- */
const QPOOL = {
  review:{t:"Ôn 15 thẻ flashcard", e:"📚", href:"#/review", prog:t=>[Math.min(15,t.reviewed||0),15]},
  speak:{t:"Trò chuyện với Cacao 1 lần", e:"🎙️", href:"#/chat", prog:t=>[t.extras.includes("chat")?1:0,1]},
  dict:{t:"Chép chính tả 1 lượt", e:"🎧", href:"#/dictation", prog:t=>[t.extras.includes("dict")?1:0,1]},
  write:{t:"Viết 1 bài có chấm điểm", e:"✍️", href:"#/write", prog:t=>[t.extras.includes("write")?1:0,1]},
  feed:{t:"Cho Cacao ăn 1 bữa", e:"🍙", href:"#/home", prog:()=>[G().fedDay===A.ymd()?1:0,1]},
  read:{t:"Đọc 1 bài trong thư viện", e:"📖", href:"#/library", prog:t=>[t.extras.includes("read")?1:0,1]},
  stamp:{t:"Đóng 1 dấu mộc trên hành trình", e:"🏮", href:"#/journey", prog:()=>{ const d0=new Date(); d0.setHours(0,0,0,0); return [Object.values(G().stamps).some(o=>Object.values(o).some(ts=>ts>=+d0))?1:0,1]; }}
};
function questsToday(){
  const d=A.ymd(); const n=+d.replace(/-/g,""); const keys=Object.keys(QPOOL).filter(k=>k!=="review"||Object.keys(A.state.cards||{}).length>=15); const goal=Math.max(20,Math.round(Fun.goalXP()*.8));
  const a=keys[n%keys.length], b=keys[(n*7+3)%keys.length]===a?keys[(n+1)%keys.length]:keys[(n*7+3)%keys.length];
  return [{id:"xp",t:`Kiếm ${goal} XP`,e:"⚡",href:"#/quick",prog:t=>[Math.min(goal,t.xp),goal]}, {id:a,...QPOOL[a]}, {id:b,...QPOOL[b]}];
}
function questCard(){
  const g=G(); const d=A.ymd(); const t=A.todayRec(); g.q=g.q||{}; const st=g.q[d]=g.q[d]||{c:[],chest:false};
  const qs=questsToday(); const done=qs.map(q=>{ const [a,b]=q.prog(t); return a>=b; }); const all=done.every(Boolean);
  return `<section class="quests glass reveal" id="quests"><div class="row between"><div><div class="eyebrow">Nhiệm vụ hôm nay</div><b style="font-size:18px">${done.filter(Boolean).length}/3 hoàn thành</b></div>
    <button class="chest ${all&&!st.chest?"ready":""} ${st.chest?"open":""}" id="chest" ${all&&!st.chest?"":"disabled"} title="Rương ngày"><span class="ce">${st.chest?"📭":"🧰"}</span><small>${st.chest?"Đã mở":all?"Mở rương!":"Rương ngày"}</small></button></div>
    ${qs.map((q,i)=>{ const [a,b]=q.prog(t); const claimed=st.c.includes(q.id);
      return `<div class="quest ${done[i]?"done":""}"><span class="qe">${q.e}</span><div class="qt"><b>${esc(q.t)}</b><div class="bar sm"><i style="width:${Math.round(a/b*100)}%"></i></div></div>
      ${done[i]? (claimed?`<span class="badge green">+10 🐟</span>`:`<button class="btn sm primary" data-claim="${q.id}">Nhận 10 🐟</button>`) : `<a class="btn sm" href="${q.href}">Làm</a>`}</div>`; }).join("")}
  </section>`;
}
function bindQuests(root){
  const g=G(); const d=A.ymd(); const st=g.q&&g.q[d]; if(!st) return;
  $$("[data-claim]",root).forEach(b=>b.onclick=()=>{ if(st.c.includes(b.dataset.claim)) return; st.c.push(b.dataset.claim); g.fish+=10; save(); Fun.sfx("right"); const r=b.getBoundingClientRect(); pop("+10 🐟",r.left+r.width/2,r.top); b.outerHTML='<span class="badge green">+10 🐟</span>'; });
  const c=$("#chest",root); if (c) c.onclick=()=>{ if(st.chest) return; st.chest=true; g.boxes+=1; g.beans+=2; g.yarn+=2; save(); A.confetti(); Fun.sfx("level");
    showOverlay(`<div class="ov-card"><div class="prize">🧰</div><div class="eyebrow">Rương ngày</div><h2 class="display" style="font-size:28px">Hoàn thành cả 3 nhiệm vụ!</h2><div class="reward-row"><span>🎁 +1 hộp quà</span><span>🫘 +2</span><span>🧶 +2</span></div><p class="muted">Ngày mai sẽ có 3 nhiệm vụ mới.</p><button class="btn primary lg" data-ov="close">Tuyệt vời</button></div>`); c.outerHTML='<button class="chest open" disabled><span class="ce">📭</span><small>Đã mở</small></button>'; };
}
Game.questCard = questCard; Game.bindQuests = bindQuests;

/* ---------------- home card on Today ---------------- */
Game.homeCard = function(){
  const g=G(); tick(); const s=SP(g.stop); const ch=CH(s.ch); const st=stampsOf(g.stop); const need=needStamps(g.stop); const n=need.filter(k=>st[k]).length;
  const msg = g.full<35 ? "Cacao đang đói, ghé nhà cho ăn nhé" : g.boxes ? `Có ${g.boxes} hộp quà đang chờ bạn mở` : `Còn ${need.length-n} dấu mộc để rời ${s.city}`;
  return `<a class="jcard reveal" href="#/stop/${g.stop}" style="--ink:${ch.ink}"><div class="jc-sky">${skyline(ch.id,{tod:tod()})}</div>
    <div class="jc-in"><div style="flex:1;min-width:0"><div class="eyebrow">Hành trình · ${ch.flag} ${esc(ch.name)}</div><b class="jc-city">${s.emoji} ${esc(s.city)}</b><span class="small">${esc(msg)}</span>
    <div class="stamps sm">${need.map(k=>`<span class="stamp ${st[k]?"on":""}">${st[k]?"✓":""}</span>`).join("")}</div></div>
    <div class="jc-cat">${Fun.cat(catMood(),88,{})}</div></div></a>`;
};
})();
