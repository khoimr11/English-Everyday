/* Cacao English: "1400 từ cốt lõi A1→B2", route #/core-words.
   Dữ liệu (js/data-core-a.js, js/data-core-b.js) chỉ tải khi mở trang này lần đầu.
   Tiến độ: state.flags.core = {known:{từ:1}, seen:{từ:1}, done:{A1:1}} */
(function(){
const A = window.App; if (!A) return;
const {route,view,$,$$,esc} = A;
const cur = document.currentScript && document.currentScript.src || "";
const VER = (cur.match(/[?&]v=(\d+)/) || [])[1] || "";

const LEVELS=["A1","A2","B1","B2"], N=10, TITLE="1400 từ cốt lõi";
const LV_C={A1:"#5E8A5A",A2:"#3E8E94",B1:"#5B7FA6",B2:"#8C6BA8"};
const LV_VI={A1:"Nhập môn",A2:"Cơ bản",B1:"Trung cấp",B2:"Trên trung cấp"};
const POS={n:"danh từ",v:"động từ",adj:"tính từ",adv:"trạng từ",prep:"giới từ",pron:"đại từ",conj:"liên từ",det:"từ hạn định",num:"số từ",phr:"cụm từ"};
const TOPICS={
  food:["Ăn uống","🍜"],drink:["Đồ uống","🥤"],cooking:["Nấu nướng","🍳"],work:["Công việc","💼"],jobs:["Nghề nghiệp","🧑‍🔧"],office:["Văn phòng","🗂️"],business:["Kinh doanh","📈"],
  travel:["Du lịch","✈️"],transport:["Giao thông","🚌"],holiday:["Kỳ nghỉ","🏖️"],hotel:["Khách sạn","🏨"],directions:["Chỉ đường","🧭"],city:["Thành phố","🏙️"],places:["Địa điểm","📍"],town:["Phố phường","🏘️"],countryside:["Nông thôn","🌾"],
  family:["Gia đình","👨‍👩‍👧"],people:["Con người","🧑‍🤝‍🧑"],relationships:["Mối quan hệ","🤝"],friends:["Bạn bè","🫶"],personality:["Tính cách","🧩"],appearance:["Ngoại hình","🪞"],feelings:["Cảm xúc","😊"],emotions:["Cảm xúc","😊"],
  body:["Cơ thể","💪"],health:["Sức khỏe","🩺"],medicine:["Y tế","💊"],sport:["Thể thao","⚽"],sports:["Thể thao","⚽"],fitness:["Rèn luyện","🏃"],
  home:["Nhà cửa","🏠"],house:["Nhà cửa","🏠"],furniture:["Nội thất","🛋️"],objects:["Đồ vật","📦"],things:["Đồ vật","📦"],tools:["Dụng cụ","🛠️"],clothes:["Quần áo","👕"],clothing:["Quần áo","👕"],fashion:["Thời trang","👗"],
  shopping:["Mua sắm","🛍️"],money:["Tiền bạc","💰"],finance:["Tài chính","💳"],economy:["Kinh tế","📊"],
  school:["Trường học","🏫"],education:["Giáo dục","🎓"],study:["Học tập","📝"],science:["Khoa học","🔬"],technology:["Công nghệ","💻"],tech:["Công nghệ","💻"],internet:["Internet","🌐"],media:["Truyền thông","📰"],communication:["Giao tiếp","💬"],language:["Ngôn ngữ","🗣️"],
  nature:["Thiên nhiên","🌿"],animals:["Động vật","🐾"],weather:["Thời tiết","⛅"],environment:["Môi trường","♻️"],geography:["Địa lý","🗺️"],
  time:["Thời gian","⏰"],calendar:["Ngày tháng","📅"],numbers:["Số đếm","🔢"],quantity:["Số lượng","⚖️"],measurement:["Đo lường","📏"],colors:["Màu sắc","🎨"],colours:["Màu sắc","🎨"],shapes:["Hình dạng","🔷"],
  daily:["Hằng ngày","☀️"],"daily-life":["Đời sống hằng ngày","☀️"],routine:["Thói quen","🔁"],actions:["Hành động","🏃"],verbs:["Động từ","⚡"],adjectives:["Tính từ","✨"],describing:["Miêu tả","🖌️"],"grammar-words":["Từ ngữ pháp","🔤"],adverbs:["Trạng từ","💨"],descriptions:["Miêu tả","🖌️"],grammar:["Từ ngữ pháp","🔤"],"function-words":["Từ chức năng","🔤"],function:["Từ chức năng","🔤"],basics:["Cơ bản","🌱"],general:["Tổng hợp","📚"],
  hobbies:["Sở thích","🎯"],leisure:["Giải trí","🎮"],entertainment:["Giải trí","🎬"],music:["Âm nhạc","🎵"],art:["Nghệ thuật","🖼️"],arts:["Nghệ thuật","🖼️"],culture:["Văn hóa","🏮"],festivals:["Lễ hội","🎉"],
  society:["Xã hội","🏛️"],government:["Chính quyền","🏛️"],politics:["Chính trị","🗳️"],law:["Pháp luật","⚖️"],crime:["Tội phạm","🚓"],safety:["An toàn","🦺"],history:["Lịch sử","📜"],religion:["Tín ngưỡng","🛕"],
  opinions:["Ý kiến","💭"],opinion:["Ý kiến","💭"],thinking:["Tư duy","🧠"],mind:["Tâm trí","🧠"],abstract:["Khái niệm trừu tượng","💡"],ideas:["Ý tưởng","💡"],change:["Thay đổi","🔄"],success:["Thành công","🏆"],life:["Cuộc sống","🌈"],events:["Sự kiện","🎈"],social:["Giao lưu","🥂"],services:["Dịch vụ","🛎️"],materials:["Chất liệu","🧱"],industry:["Công nghiệp","🏭"],
};
const topic=t=>TOPICS[t]||[String(t||"khác").replace(/[-_]+/g," ").replace(/^./,c=>c.toUpperCase()),"📘"];

if (!document.getElementById("cw-style")){
  const s=document.createElement("style"); s.id="cw-style";
  s.textContent=`
.cw-wrap{padding-bottom:110px;min-width:0}
.cw-hero{position:relative;overflow:hidden;border-radius:var(--r-xl);padding:20px 18px;margin:4px 0 14px;color:#fff;background:linear-gradient(135deg,#7A3E2B,#B8654A 52%,#C9955F);box-shadow:0 18px 34px -22px rgba(90,45,25,.75)}
.cw-hero::after{content:"Aa";position:absolute;right:-6px;bottom:-30px;font-size:124px;font-weight:800;opacity:.13;line-height:1;pointer-events:none}
.cw-hero h1{margin:0;font-size:27px;line-height:1.2;color:#fff;letter-spacing:-.02em}
.cw-hero p{margin:6px 0 0;font-size:14px;line-height:1.5;color:rgba(255,255,255,.92)}
.cw-total{display:flex;align-items:center;gap:10px;margin-top:14px;font-size:13px;font-weight:700}
.cw-total i{flex:1;height:8px;border-radius:8px;background:rgba(255,255,255,.25);overflow:hidden}
.cw-total i b{display:block;height:100%;background:#fff;border-radius:8px;transform-origin:left;animation:cwGrow .8s ease-out both}
.cw-tabs{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
.cw-tab{display:flex;flex-direction:column;align-items:center;gap:4px;padding:10px 2px;border-radius:var(--r-lg);border:2px solid var(--stroke);background:var(--surface-hi);color:var(--ink);cursor:pointer;font-family:inherit;min-width:0;transition:transform .18s,border-color .18s}
.cw-tab[aria-pressed="true"]{border-color:var(--c);background:color-mix(in oklab,var(--c) 16%,var(--surface-hi));transform:translateY(-2px);box-shadow:0 10px 18px -14px var(--c)}
.cw-tab small{font-size:11px;font-weight:700;color:var(--ink3);white-space:nowrap}
.cw-ring{position:relative;width:58px;height:58px}
.cw-ring svg{width:100%;height:100%;transform:rotate(-90deg)}
.cw-ring circle{fill:none;stroke-width:6}
.cw-ring .t{stroke:var(--stroke)}
.cw-ring .p{stroke:var(--c);stroke-linecap:round;stroke-dasharray:150.8;animation:cwRing .9s ease-out both}
.cw-ring b{position:absolute;inset:0;display:grid;place-items:center;font-size:16px;font-weight:800}
.cw-go{display:block;width:100%;margin:14px 0 4px}
.cw-sub{display:flex;justify-content:space-between;align-items:baseline;gap:8px;margin:18px 0 10px}
.cw-sub h2{margin:0;font-size:18px;color:var(--ink)}
.cw-sub small{color:var(--ink3);font-size:12.5px}
.cw-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.cw-topic{display:flex;flex-direction:column;gap:4px;padding:13px;border-radius:var(--r-lg);border:1px solid var(--stroke);background:var(--surface-hi);color:var(--ink);text-decoration:none;min-width:0;animation:cwUp .35s ease-out both;transition:transform .15s}
.cw-topic:active{transform:scale(.97)}
.cw-topic .e{font-size:28px;line-height:1.15}
.cw-topic b{font-size:14.5px;line-height:1.3;overflow-wrap:anywhere}
.cw-topic small{font-size:12px;color:var(--ink3)}
.cw-line{height:5px;border-radius:5px;background:var(--stroke);overflow:hidden}
.cw-line i{display:block;height:100%;background:var(--c)}
.cw-search{width:100%;box-sizing:border-box;min-height:48px;margin-top:12px;padding:10px 16px;border-radius:999px;border:1px solid var(--stroke);background:var(--surface-hi);color:var(--ink);font:inherit;font-size:16px}
.cw-search:focus-visible{outline:2px solid var(--accent);outline-offset:1px}
.cw-list{display:grid;gap:8px;margin-top:10px}
.cw-row{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:var(--r-lg);border:1px solid var(--stroke);background:var(--surface-hi);min-width:0}
.cw-row .m{flex:1;min-width:0;overflow-wrap:anywhere}
.cw-row b{font-size:17px;color:var(--ink)}
.cw-row em{font-style:normal;font-size:11.5px;font-weight:700;color:var(--ink3);margin-left:6px}
.cw-row span{display:block;font-size:14px;color:var(--ink2);line-height:1.4}
.cw-say{flex:0 0 auto;width:42px;height:42px;border-radius:50%;border:1px solid var(--stroke);background:var(--surface-hi);color:var(--ink);cursor:pointer;font-size:17px;line-height:1}
.cw-say:active{transform:scale(.92)}
.cw-check{flex:0 0 auto;display:grid;place-items:center;width:42px;height:42px;cursor:pointer}
.cw-check input{width:24px;height:24px;accent-color:var(--good);cursor:pointer}
.cw-empty{text-align:center;color:var(--ink3);padding:22px 8px}
.cw-stage{position:relative;perspective:1200px;margin-top:6px;animation:cwIn .35s ease-out both}
.cw-flip{display:grid;width:100%;cursor:pointer;transform-style:preserve-3d;transition:transform .55s cubic-bezier(.3,.7,.2,1)}
.cw-flip.on{transform:rotateY(180deg)}
.cw-face{grid-area:1/1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;min-height:310px;box-sizing:border-box;padding:56px 18px 26px;text-align:center;border-radius:var(--r-xl);border:1px solid var(--stroke);background:linear-gradient(160deg,color-mix(in oklab,var(--c) 20%,var(--surface-hi)),var(--surface-hi) 62%);color:var(--ink);backface-visibility:hidden;-webkit-backface-visibility:hidden;box-shadow:0 20px 36px -26px rgba(60,35,20,.7);min-width:0;overflow-wrap:anywhere}
.cw-face.b{transform:rotateY(180deg)}
.cw-word{font-size:38px;font-weight:800;line-height:1.15;letter-spacing:-.02em;max-width:100%}
.cw-chip{font-size:12px;font-weight:800;color:var(--ink2);border:1px solid var(--stroke);border-radius:999px;padding:3px 10px;background:var(--surface-hi)}
.cw-mean{font-size:25px;font-weight:800;color:var(--accent)}
.cw-ex{font-size:17px;line-height:1.5;font-weight:600}
.cw-wrap mark{background:color-mix(in oklab,var(--accent) 24%,transparent);color:var(--ink);font-weight:800;border-radius:6px;padding:0 3px}
.cw-exvi{font-size:14.5px;color:var(--ink2);line-height:1.5}
.cw-hint{font-size:12.5px;color:var(--ink3)}
.cw-stage>.cw-say{position:absolute;top:12px;right:12px;z-index:2}
.cw-two{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px}
.cw-two .btn{min-height:52px}
.cw-q{margin-top:6px;animation:cwIn .3s ease-out both}
.cw-kind{font-weight:800;font-size:12px;letter-spacing:.06em;color:var(--accent);text-transform:uppercase}
.cw-main{font-size:22px;line-height:1.5;font-weight:800;color:var(--ink);margin-top:8px;overflow-wrap:anywhere}
.cw-gap{display:inline-block;min-width:64px;border-bottom:3px solid var(--accent);color:var(--accent);text-align:center}
.cw-fb{display:flex;gap:10px;align-items:center;margin-top:12px;padding:12px 14px;border-radius:var(--r-lg);border:1px solid var(--stroke);border-left:5px solid var(--good);background:var(--surface-hi);color:var(--ink);font-size:14.5px;line-height:1.5;animation:cwUp .25s ease-out both}
.cw-fb.bad{border-left-color:var(--bad)}
.cw-fb div{flex:1;min-width:0;overflow-wrap:anywhere}
.cw-wrap .gm-opt{overflow-wrap:anywhere}
.cw-wrap .gm-end .cw-list{text-align:left}
.cw-load{margin:24px auto;padding:30px;text-align:center;max-width:420px}
.cw-spin{width:40px;height:40px;margin:0 auto 12px;border-radius:50%;border:4px solid var(--stroke);border-top-color:var(--accent);animation:cwSpin .8s linear infinite}
@keyframes cwSpin{to{transform:rotate(360deg)}}
@keyframes cwGrow{from{transform:scaleX(0)}}
@keyframes cwRing{from{stroke-dashoffset:150.8}}
@keyframes cwUp{from{opacity:0;transform:translateY(10px)}}
@keyframes cwIn{from{opacity:0;translate:0 14px}}
@media (prefers-reduced-motion:reduce){.cw-wrap *{animation:none!important;transition:none!important}}
`;
  document.head.appendChild(s);
}
if (!document.querySelector('link[href*="css/game.css"]')){ const l=document.createElement("link"); l.rel="stylesheet"; l.href="css/game.css"; document.head.appendChild(l); }

/* ---- tải dữ liệu khi cần ---- */
const FILES=["data-core-a.js","data-core-b.js"], got={};
let loading=null, WORDS=null;
function loadOne(f){
  return new Promise(res=>{
    if (got[f]) return res();
    const s=document.createElement("script");
    s.src="js/"+f+(VER?"?v="+VER:""); s.async=false;
    s.onload=()=>{ got[f]=1; res(); };
    s.onerror=()=>{ s.remove(); res(); };
    document.head.appendChild(s);
  });
}
function load(){
  if (loading) return loading;
  loading=Promise.all(FILES.map(loadOne)).then(()=>{
    index();
    if (FILES.some(f=>!got[f])){ loading=null; if (WORDS.length) A.toast("Một phần từ vựng chưa tải được, hãy kiểm tra mạng."); }
  });
  return loading;
}
function index(){
  const seen=new Set(); WORDS=[];
  (window.CORE_WORDS||[]).forEach(x=>{
    if (!x||!x.w||!x.vi||!LEVELS.includes(x.lv)) return;
    const k=x.w.toLowerCase(), id=k+"|"+x.pos; if (seen.has(id)) return; seen.add(id);
    WORDS.push({w:x.w,k,pos:x.pos||"",lv:x.lv,t:x.t||"general",vi:x.vi,ex:x.ex||"",exvi:x.exvi||""});
  });
}

/* ---- tiến độ ---- */
function prog(){ const f=A.state.flags; const c=f.core=f.core||{}; c.known=c.known||{}; c.seen=c.seen||{}; return c; }
const has=(o,k)=>Object.prototype.hasOwnProperty.call(o,k)&&!!o[k];
const isKnown=x=>has(prog().known,x.k);
const isSeen=x=>has(prog().seen,x.k);
const knownIn=a=>a.filter(isKnown).length;
const byLevel=l=>WORDS.filter(x=>x.lv===l);
const pct=(a,b)=>b?Math.floor(a/b*100):0;
function setKnown(x,on){ const p=prog(); if(on){ p.known[x.k]=1; p.seen[x.k]=1; } else delete p.known[x.k]; A.save(); }
/* pháo giấy một lần khi thuộc trọn một cấp độ */
function checkLevel(l){
  const all=byLevel(l), p=prog();
  if (!all.length || !got[FILES[l[0]==="A"?0:1]] || !all.every(isKnown) || (p.done&&p.done[l])) return false;
  (p.done=p.done||{})[l]=1; A.save(); A.confetti(); try{ Fun.sfx("level"); }catch(e){}
  A.toast(`Tuyệt vời! Bạn đã thuộc hết từ cấp ${l} 🎉`); return true;
}
function addSrs(x){
  if (!(A.SRS&&typeof A.SRS.add==="function")) return false;
  const e={w:x.w,ipa:(window.IPA&&IPA[x.k])||"",vi:x.vi,ex:x.ex,exvi:x.exvi,e:"",src:TITLE};
  A.state.vdict=A.state.vdict||{}; if(!A.state.vdict[x.k]) A.state.vdict[x.k]=e;
  if (A.DICT && !A.DICT[x.k]) A.DICT[x.k]=e;
  return A.SRS.add(x.w,"Từ cốt lõi",false);
}
const speak=t=>{ if (window.Speech) Speech.speak(t); };

/* ---- giao diện chung ---- */
let level=null, query="";
function guard(fn){
  return (...args)=>{
    const v=view(), gen=A._gen;
    if (WORDS && WORDS.length && !FILES.some(f=>!got[f])) return fn(...args);
    v.innerHTML=`<div class="cw-wrap">${A.backLink("/train","Luyện tập")}<section class="glass cw-load" role="status"><div class="cw-spin"></div><p class="sub">Đang mở kho từ vựng…</p></section></div>`;
    load().then(()=>{
      if (A._gen!==gen) return;
      if (WORDS.length) return fn(...args);
      v.innerHTML=`<div class="cw-wrap">${A.backLink("/train","Luyện tập")}<section class="glass cw-load"><p class="sub">Chưa tải được kho từ. Kiểm tra mạng rồi thử lại nhé.</p><div class="gm-row"><button class="btn primary" id="cwRetry">Thử lại</button></div></section></div>`;
      $("#cwRetry",v).onclick=()=>A.render();
    });
  };
}
const ring=(l,p)=>`<span class="cw-ring"><svg viewBox="0 0 60 60" aria-hidden="true"><circle class="t" cx="30" cy="30" r="24"/>${p?`<circle class="p" cx="30" cy="30" r="24" style="stroke-dashoffset:${(150.8*(1-p/100)).toFixed(1)}"/>`:""}</svg><b>${l}</b></span>`;
const rowHtml=(x,i,showLv)=>`<div class="cw-row"><button class="cw-say" data-i="${i}" aria-label="Nghe ${esc(x.w)}">🔊</button>
  <div class="m"><b>${esc(x.w)}</b><em>${showLv?x.lv+" · ":""}${esc(POS[x.pos]||x.pos)}</em><span>${esc(x.vi)}</span></div>
  <label class="cw-check"><input type="checkbox" data-i="${i}" ${isKnown(x)?"checked":""} aria-label="Đã thuộc ${esc(x.w)}"></label></div>`;
function bindRows(box,list,after){
  $$(".cw-say",box).forEach(b=>b.onclick=()=>speak(list[+b.dataset.i].w));
  $$(".cw-check input",box).forEach(c=>c.onchange=()=>{ const x=list[+c.dataset.i]; setKnown(x,c.checked); if(c.checked) checkLevel(x.lv); after&&after(); });
}
const strip=s=>String(s).normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").replace(/Đ/g,"D").toLowerCase();
function search(q){
  const low=q.toLowerCase().normalize("NFC"), bare=strip(q), marked=low!==bare;
  const rank=x=>{
    if (x.k===low) return 0;
    if (x.k.startsWith(low)) return 1;
    const vi=marked?x.vi.toLowerCase().normalize("NFC"):strip(x.vi), q2=marked?low:bare;
    const at=vi.indexOf(q2);
    if (at>=0 && (at===0||/[\s,;/(]/.test(vi[at-1]))) return 2;
    if (low.length>=3 && x.k.includes(low)) return 3;
    return 9;
  };
  return WORDS.map(x=>[rank(x),x]).filter(r=>r[0]<9).sort((a,b)=>a[0]-b[0]||a[1].w.length-b[1].w.length).map(r=>r[1]);
}

/* ---- trang tổng quan ---- */
function overview(){
  const v=view();
  if (!level || !byLevel(level).length){
    const open=LEVELS.filter(l=>byLevel(l).length);
    level=open.find(l=>byLevel(l).some(x=>!isKnown(x)))||open[0]||"A1";
  }
  const total=WORDS.length, k=knownIn(WORDS), list=byLevel(level);
  const groups={}; list.forEach(x=>(groups[x.t]=groups[x.t]||[]).push(x));
  const unseen=list.filter(x=>!isSeen(x)&&!isKnown(x)).length, left=list.length-knownIn(list);
  const goTxt=unseen?`Học ${Math.min(N,unseen)} từ mới ${level}`:left?`Ôn lại ${Math.min(N,left)} từ chưa thuộc ${level}`:`Bạn đã thuộc hết cấp ${level} 🎉`;
  v.innerHTML=`<div class="cw-wrap" style="--c:${LV_C[level]}">${A.backLink("/train","Luyện tập")}
    <header class="cw-hero"><h1>${TITLE} A1→B2</h1><p>Những từ dùng nhiều nhất, chia theo cấp độ và chủ đề. Mỗi lượt ${N} từ: xem thẻ rồi kiểm tra.</p>
      <div class="cw-total"><i><b style="width:${k?Math.max(2,pct(k,total)):0}%"></b></i><span>${k}/${total} đã thuộc</span></div></header>
    <div class="cw-tabs" role="group" aria-label="Chọn cấp độ">${LEVELS.map(l=>{ const a=byLevel(l), n=knownIn(a); return `<button class="cw-tab" style="--c:${LV_C[l]}" data-l="${l}" aria-pressed="${l===level}" ${a.length?"":"disabled"} aria-label="Cấp ${l}: thuộc ${n} trên ${a.length} từ">${ring(l,pct(n,a.length))}<small>${n}/${a.length}</small></button>`; }).join("")}</div>
    <button class="btn primary lg cw-go" id="cwGo" ${left?"":"disabled"}>${goTxt}</button>
    <input class="cw-search" id="cwQ" type="search" placeholder="Tìm từ tiếng Anh hoặc tiếng Việt" aria-label="Tìm từ" autocomplete="off" autocapitalize="off" value="${esc(query)}">
    <div id="cwRes" aria-live="polite"></div>
    <div id="cwMain"><div class="cw-sub"><h2>${level} · ${LV_VI[level]}</h2><small>${Object.keys(groups).length} chủ đề</small></div>
    <div class="cw-grid">${Object.entries(groups).sort((a,b)=>b[1].length-a[1].length).map(([t,a],i)=>{ const [name,e]=topic(t), n=knownIn(a); return `<a class="cw-topic" style="animation-delay:${Math.min(i*30,300)}ms" href="#/core-words/${level}/${encodeURIComponent(t)}"><span class="e">${e}</span><b>${esc(name)}</b><small>${n}/${a.length} từ${n===a.length?" ✓":""}</small><span class="cw-line"><i style="width:${pct(n,a.length)}%"></i></span></a>`; }).join("")}</div></div></div>`;
  $$(".cw-tab",v).forEach(b=>b.onclick=()=>{ level=b.dataset.l; overview(); $(`.cw-tab[data-l="${level}"]`,v).focus({preventScroll:true}); });
  $("#cwGo",v).onclick=()=>session(level,null);
  const inp=$("#cwQ",v), res=$("#cwRes",v), main=$("#cwMain",v);
  const run=()=>{
    query=inp.value.trim(); main.hidden=!!query;
    if (!query){ res.innerHTML=""; return; }
    const all=search(query), hit=all.slice(0,40);
    res.innerHTML=hit.length?`<div class="cw-sub"><h2>${all.length} kết quả</h2>${all.length>hit.length?`<small>Hiện ${hit.length} từ đầu</small>`:""}</div><div class="cw-list">${hit.map((x,i)=>rowHtml(x,i,true)).join("")}</div>`:`<div class="cw-empty">Không tìm thấy từ nào.</div>`;
    bindRows(res,hit);
  };
  inp.oninput=run; if (query) run();
}

/* ---- trang chủ đề ---- */
function topicPage(l,slug){
  const v=view(); let t; try{ t=decodeURIComponent(slug); }catch(e){ t=slug; }
  const list=byLevel(l).filter(x=>x.t===t);
  if (!list.length){ A.go("/core-words"); return; }
  level=l; query="";
  const [name,e]=topic(t);
  v.innerHTML=`<div class="cw-wrap" style="--c:${LV_C[l]}">${A.backLink("/core-words",TITLE)}<div class="eyebrow">${l} · ${LV_VI[l]}</div><h1 class="display">${e} ${esc(name)}</h1>
    <p class="sub" id="cwCount"></p><button class="btn primary cw-go" id="cwGo"></button>
    <p class="cw-hint">Đánh dấu ô bên phải nếu bạn đã thuộc từ đó.</p><div class="cw-list">${list.map((x,i)=>rowHtml(x,i)).join("")}</div></div>`;
  const update=()=>{
    const n=knownIn(list), left=list.length-n, go=$("#cwGo",v);
    $("#cwCount",v).textContent=`Đã thuộc ${n}/${list.length} từ`;
    go.disabled=!left; go.textContent=left?`Học ${Math.min(N,left)} từ chủ đề này`:"Bạn đã thuộc hết chủ đề này 🎉";
  };
  update(); bindRows(v,list,update);
  $("#cwGo",v).onclick=()=>session(l,t);
}

/* ---- tìm từ trong câu ví dụ: đúng dạng gốc hoặc biến đổi đơn giản (s/es/ed/ing/ies, gấp đôi phụ âm, bỏ e) ---- */
const reEsc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
function variants(w){
  const i=w.indexOf(" "), head=i<0?w:w.slice(0,i), tail=i<0?"":w.slice(i);
  const out=[head,head+"s",head+"es",head+"ed",head+"ing",...({tooth:["teeth"],grandchild:["grandchildren"],leaf:["leaves"],lose:["lost"],become:["became"],overcome:["overcame"],undergo:["underwent","undergone"]}[head]||[])];
  if (/[^aeiou]y$/i.test(head)) out.push(head.slice(0,-1)+"ies",head.slice(0,-1)+"ied");
  if (/ie$/i.test(head)) out.push(head.slice(0,-2)+"ying");
  if (/e$/i.test(head)) out.push(head+"d",head.slice(0,-1)+"ing");
  if (/[^aeiou][aeiou][^aeiouwxy]$/i.test(head)) out.push(head+head.slice(-1)+"ed",head+head.slice(-1)+"ing");
  return out.map(f=>f+tail);
}
function blank(x){
  const find=forms=>new RegExp("(^|[^A-Za-z'’-])("+forms.map(reEsc).join("|")+")(?![A-Za-z'’-])","i").exec(x.ex);
  const m=find([x.w])||(/^(n|v|phr)$/.test(x.pos)&&find(variants(x.w))); // ưu tiên đúng dạng gốc; chỉ biến đổi danh từ, động từ
  if (!m) return null;
  const at=m.index+m[1].length;
  return {before:x.ex.slice(0,at),hit:m[2],after:x.ex.slice(at+m[2].length),base:m[2].toLowerCase()===x.k};
}
const exHtml=x=>{ const g=blank(x); return g?esc(g.before)+"<mark>"+esc(g.hit)+"</mark>"+esc(g.after):esc(x.ex); };

/* ---- lượt học: thẻ ---- */
function pickBatch(l,t){
  const pool=byLevel(l).filter(x=>(!t||x.t===t)&&!isKnown(x));
  const fresh=A.shuffle(pool.filter(x=>!isSeen(x))), old=A.shuffle(pool.filter(x=>isSeen(x)));
  const out=[], used=new Set();
  for (const x of [...fresh,...old]){ if(out.length>=N) break; if(!used.has(x.k)){ used.add(x.k); out.push(x); } }
  return out;
}
const exitHref=(l,t)=>t?`/core-words/${l}/${encodeURIComponent(t)}`:"/core-words";
function session(l,t){
  const v=view(), batch=pickBatch(l,t); if (!batch.length) return;
  const need=new Set(); let i=0;
  v.innerHTML=`<div class="cw-wrap" style="--c:${LV_C[l]}">${A.backLink(exitHref(l,t),"Thoát")}<div class="gm-top"><div class="gm-stat"><small>Thẻ</small><span id="cwN"></span></div><div class="gm-stat" style="text-align:right"><small>Cấp độ</small><span>${l}</span></div></div>
    <div class="gm-bar"><i></i></div><div id="cwCard"></div></div>`;
  window.scrollTo(0,0);
  const box=$("#cwCard",v);
  const show=()=>{
    const x=batch[i];
    $("#cwN",v).textContent=`${i+1}/${batch.length}`; $(".gm-bar i",v).style.transform=`scaleX(${(i+1)/batch.length})`;
    box.innerHTML=`<div class="cw-stage"><button class="cw-say" aria-label="Nghe từ">🔊</button>
      <div class="cw-flip" role="button" tabindex="0" aria-pressed="false" aria-label="Lật thẻ ${esc(x.w)}">
        <div class="cw-face f"><span class="cw-chip">${esc(POS[x.pos]||x.pos)}</span><div class="cw-word">${esc(x.w)}</div><div class="cw-hint">Chạm để xem nghĩa ↻</div></div>
        <div class="cw-face b" aria-hidden="true"><div class="cw-mean">${esc(x.vi)}</div><div class="cw-ex">${exHtml(x)}</div><div class="cw-exvi">${esc(x.exvi)}</div></div>
      </div></div>
      <div class="cw-two"><button class="btn" id="cwNeed">📌 Cần học</button><button class="btn primary" id="cwKnow">✓ Đã biết</button></div>`;
    const card=$(".cw-flip",box);
    const flip=()=>{ const on=card.classList.toggle("on"); card.setAttribute("aria-pressed",on);
      $(".cw-face.b",box).setAttribute("aria-hidden",!on); $(".cw-face.f",box).setAttribute("aria-hidden",on);
      card.setAttribute("aria-label",on?`${x.w}: ${x.vi}. ${x.ex}`:`Lật thẻ ${x.w}`); };
    card.onclick=flip;
    card.onkeydown=e=>{ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); flip(); } };
    $(".cw-say",box).onclick=()=>speak(card.classList.contains("on")&&x.ex?x.ex:x.w);
    let done=false;
    const next=knew=>{
      if (done) return; done=true;
      prog().seen[x.k]=1;
      if (knew) setKnown(x,true); else { setKnown(x,false); need.add(x); addSrs(x); A.save(); }
      try{ Fun.sfx("tap"); }catch(e){}
      if (++i<batch.length) show(); else quiz(l,t,batch,need);
    };
    $("#cwNeed",box).onclick=()=>next(false);
    $("#cwKnow",box).onclick=()=>next(true);
    A.later(()=>{ if(card.isConnected) speak(x.w); },250);
  };
  show();
}

/* ---- lượt học: kiểm tra ---- */
const senses=s=>s.toLowerCase().normalize("NFC").replace(/\([^)]*\)/g,"").split(/[,;/]/).map(p=>p.trim()).filter(Boolean);
const NEAR=[["another","other"],["strong","healthy"],["durable","sustainable"],["effective","efficient"],["concentrate","focus"],["influence","affect"]];
/* 3 đáp án nhiễu: cùng cấp và từ loại, không trùng nghĩa; thiếu thì nới dần */
function distract(x,kind,gap){
  const taken=new Set(senses(x.vi)), words=new Set([x.k]), out=[];
  const art=gap&&/\b(a|an)\s$/i.exec(gap.before), vowel=w=>/^[aeiou]/i.test(w);
  const inEx=o=>gap&&!!blank({w:o.w,k:o.k,pos:o.pos,ex:x.ex});
  const tiers=[o=>o.lv===x.lv&&o.pos===x.pos, o=>o.pos===x.pos, o=>o.lv===x.lv, ()=>true];
  for (const tier of tiers){
    let pool=A.shuffle(WORDS.filter(tier));
    if (gap) pool=[...pool.filter(o=>o.t!==x.t),...pool.filter(o=>o.t===x.t)]; // khác chủ đề để không có hai đáp án đều hợp
    for (const o of pool){
      if (out.length>=3) return out;
      if (words.has(o.k) || senses(o.vi).some(s=>taken.has(s)) || NEAR.some(g=>g.includes(o.k)&&g.some(w=>words.has(w))) || inEx(o)) continue;
      if (art && tier===tiers[0] && vowel(o.w)!==(art[1].toLowerCase()==="an")) continue;
      words.add(o.k); senses(o.vi).forEach(s=>taken.add(s)); out.push(o);
    }
  }
  return out;
}
function makeQuiz(batch){
  const items=A.shuffle(batch), types=new Array(items.length);
  const want=Math.round(items.length*.3);
  let gaps=0; items.forEach((x,i)=>{ if(gaps<want&&blank(x)){ types[i]="gap"; gaps++; } });
  let n=0; const rest=A.shuffle(items.map((_,i)=>i).filter(i=>!types[i]));
  rest.forEach(i=>types[i]=(n++%2)?"ve":"ev");
  return A.shuffle(items.map((x,i)=>{
    const t=types[i], gap=t==="gap"?blank(x):null, opts=A.shuffle([x,...distract(x,t,gap)]);
    const txt=o=>t==="ev"?o.vi:(gap&&/^[A-Z]/.test(gap.hit)?o.w[0].toUpperCase()+o.w.slice(1):o.w);
    return {x,t,gap,opts:opts.map(txt),ans:opts.indexOf(x)};
  }));
}
function quiz(l,t,batch,need){
  const v=view(), qs=makeQuiz(batch), missed=[]; let i=0, score=0, locked=false;
  v.innerHTML=`<div class="cw-wrap" style="--c:${LV_C[l]}">${A.backLink(exitHref(l,t),"Thoát")}<div class="gm-top"><div class="gm-stat"><small>Câu</small><span id="cwN"></span></div><div class="gm-stat" style="text-align:right"><small>Điểm</small><span id="cwS">0</span></div></div>
    <div class="gm-bar"><i></i></div><div id="cwQ"></div><div id="cwFb"></div></div>`;
  window.scrollTo(0,0);
  const show=()=>{
    const q=qs[i], x=q.x; locked=false;
    $("#cwN",v).textContent=`${i+1}/${qs.length}`; $(".gm-bar i",v).style.transform=`scaleX(${(i+1)/qs.length})`;
    $("#cwFb",v).innerHTML="";
    const kind={ev:"Chọn nghĩa tiếng Việt",ve:"Chọn từ tiếng Anh",gap:"Điền từ vào câu"}[q.t];
    const main=q.t==="ev"?esc(x.w):q.t==="ve"?esc(x.vi):esc(q.gap.before)+'<span class="cw-gap">&nbsp;?&nbsp;</span>'+esc(q.gap.after);
    $("#cwQ",v).innerHTML=`<section class="glass gm-end cw-q"><div class="cw-kind">${kind}</div><div class="cw-main">${main}</div>${q.t==="gap"?`<p>${esc(x.exvi)}</p>${q.gap.base?"":`<p class="cw-hint">Các đáp án ở dạng gốc, trong câu từ đã được biến đổi.</p>`}`:`<p>${esc(POS[x.pos]||x.pos)}</p>`}</section>
      <div class="gm-opts">${q.opts.map((o,j)=>`<button class="gm-opt" data-j="${j}">${esc(o)}</button>`).join("")}</div>`;
    $$(".gm-opt",v).forEach(b=>b.onclick=()=>pick(+b.dataset.j));
  };
  const pick=j=>{
    if (locked) return; locked=true;
    const q=qs[i], x=q.x, ok=j===q.ans;
    $$(".gm-opt",v).forEach((o,n)=>{ o.disabled=true; if(n===j&&!ok) o.classList.add("bad"); if(n===q.ans) o.classList.add("good"); });
    if (ok){ score++; $("#cwS",v).textContent=score; }
    else { missed.push(x); setKnown(x,false); addSrs(x); A.save(); }
    try{ Fun.sfx(ok?"right":"wrong"); }catch(e){}
    if (q.gap) $(".cw-gap",v).textContent=q.gap.hit;
    const last=i>=qs.length-1;
    $("#cwFb",v).innerHTML=`<div class="cw-fb ${ok?"":"bad"}" role="status"><div>${ok?"Chính xác!":"Chưa đúng."} <b>${esc(x.w)}</b> = ${esc(x.vi)}<br>${exHtml(x)}</div><button class="cw-say" aria-label="Nghe câu">🔊</button></div>
      <div class="gm-row"><button class="btn primary" id="cwNext">${last?"Xem kết quả":"Câu tiếp"}</button></div>`;
    $("#cwFb .cw-say",v).onclick=()=>speak(x.ex||x.w);
    $("#cwNext",v).onclick=()=>{ if(last) end(); else { i++; show(); window.scrollTo(0,0); } };
    $("#cwNext",v).scrollIntoView({block:"nearest",behavior:"smooth"});
    const b=$("#cwNext",v); A.later(()=>{ if(b.isConnected) speak(q.t==="gap"?x.ex:x.w); },250);
  };
  const end=()=>{
    const xp=5+score; A.addXP(xp); A.save();
    const done=checkLevel(l);
    if (!done && score===qs.length){ A.confetti(); try{ Fun.sfx("level"); }catch(e){} }
    const toSrs=new Set([...need,...missed]).size, more=pickBatch(l,t).length;
    const msg=score===qs.length?"Trọn điểm, quá đỉnh!":score>=8?"Rất tốt!":score>=5?"Khá ổn, thêm một lượt nữa nhé.":"Chưa chắc lắm, ôn lại các từ bên dưới nhé.";
    const all=byLevel(l);
    v.innerHTML=`<div class="cw-wrap" style="--c:${LV_C[l]}">${A.backLink(exitHref(l,t),"Quay lại")}<section class="glass gm-end cw-q">${window.Fun&&Fun.mascot?Fun.mascot(score>=8?"cheer":score>=5?"happy":"think",110,"float"):""}
      <div class="big">${score}/${qs.length}</div><p>${msg}</p><p>+${xp} XP${toSrs?` · ${toSrs} từ đã vào ôn tập`:""}</p><p>Cấp ${l}: đã thuộc <b>${knownIn(all)}/${all.length}</b> từ</p>
      ${missed.length?`<h3 style="text-align:left;margin:16px 0 0">Cần xem lại (${missed.length})</h3><div class="cw-list">${missed.map((x,n)=>`<div class="cw-row"><button class="cw-say" data-i="${n}" aria-label="Nghe ${esc(x.w)}">🔊</button><div class="m"><b>${esc(x.w)}</b><span>${esc(x.vi)}</span></div></div>`).join("")}</div>`:""}
      <div class="gm-row">${more?`<button class="btn primary" id="cwAgain">Học lượt tiếp</button>`:""}${toSrs?`<a class="btn" href="#/review">Ôn flashcard</a>`:""}<a class="btn ghost" href="#${exitHref(l,t)}">Xong</a></div></section></div>`;
    $$(".cw-say",v).forEach(b=>b.onclick=()=>speak(missed[+b.dataset.i].w));
    const again=$("#cwAgain",v); if(again) again.onclick=()=>session(l,t);
    window.scrollTo(0,0);
  };
  show();
}

route(/^\/core-words$/, guard(overview));
route(/^\/core-words\/(A1|A2|B1|B2)\/([^/]+)$/, guard(topicPage));
window.CoreWords={load,makeQuiz,blank,variants,topics:TOPICS,words:()=>WORDS};
})();
