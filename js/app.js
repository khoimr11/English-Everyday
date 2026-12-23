/* English Everyday — app shell, state, SRS, views */
(function(){
"use strict";
const App = window.App = {};
const $ = (s,el=document)=>el.querySelector(s);
const $$ = (s,el=document)=>[...el.querySelectorAll(s)];
const esc = s => String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const shuffle = a => { a=[...a]; for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; };
const DAY = 864e5;
const ymd = (d=new Date()) => { const z=new Date(d.getTime()-d.getTimezoneOffset()*6e4); return z.toISOString().slice(0,10); };
const daysBetween = (a,b) => Math.round((new Date(b+"T00:00")-new Date(a+"T00:00"))/DAY);
const PAL = ["terra","olive","sand","clay","sage","taupe","umber","tan","rose","olive-d","beige"];
const blk = i => "blk c-"+PAL[((i%PAL.length)+PAL.length)%PAL.length];
const PARTS = [["vocab","Từ vựng"],["grammar","Ngữ pháp"],["ex","Bài tập"],["read","Đọc hiểu"],["listen","Luyện nghe"],["speak","Luyện nói"],["write","Luyện viết"]];

/* ---------------- icons ---------------- */
const I = {
 home:'<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
 path:'<path d="M5 19c4 0 4-6 7-6s3 6 7 6M5 5c4 0 4 6 7 6s3-6 7-6"/><circle cx="5" cy="5" r="1.6"/><circle cx="19" cy="19" r="1.6"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 brain:'<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 3 3V4zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-3 3V4z"/>',
 cards:'<rect x="3" y="6" width="14" height="14" rx="3"/><path d="M7 3h11a3 3 0 0 1 3 3v11"/>',
 mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
 play:'<path d="M7 4.5v15l13-7.5z"/>',
 speaker:'<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>',
 turtle:'<path d="M4 15c0-4 3.6-7 8-7s8 3 8 7z"/><path d="M20 13h1.5a1.5 1.5 0 0 0 0-3H20M7 15v3M17 15v3"/>',
 book:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/>',
 head:'<path d="M12 3a7 7 0 0 0-4 12.7V20h7v-2h2a2 2 0 0 0 2-2v-3l1.5-1L19 9a7 7 0 0 0-7-6z"/>',
 pen:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M14 6l4 4"/>',
 ear:'<path d="M7 9a5 5 0 0 1 10 0c0 3-3 4-3 7a3 3 0 0 1-6 0"/><path d="M10 9a2 2 0 0 1 4 0"/>',
 chat:'<path d="M4 5h16v11H9l-5 4z"/>',
 plane:'<path d="M2 13l20-8-6 16-4-6z"/><path d="M12 15l10-10"/>',
 sound:'<path d="M3 12h2l3-7 4 14 3-9 2 4h4"/>',
 flame:'<path d="M12 21c4 0 7-3 7-7 0-5-5-6-5-11-3 2-5 5-5 8-1-1-2-2-2-4-2 2-2 5-2 7 0 4 3 7 7 7z"/>',
 bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
 check:'<path d="M5 12.5l4.5 4.5L19 7"/>',
 chev:'<path d="M9 5l7 7-7 7"/>',
 back:'<path d="M15 5l-7 7 7 7"/>',
 lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
 star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
 stop:'<rect x="6" y="6" width="12" height="12" rx="2"/>',
 repeat:'<path d="M4 12a8 8 0 0 1 14-5l2 2M20 12a8 8 0 0 1-14 5l-2-2"/><path d="M20 4v5h-5M4 20v-5h5"/>',
 copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
 timer:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>',
 globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
 moon:'<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/>',
 send:'<path d="M4 12l16-8-6 16-2.5-6.5z"/>',
 keyboard:'<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>'
};
const ic = (n,extra="") => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" ${extra}>${I[n]||""}</svg>`;
const IC3 = {brain:"🧠",cards:"🃏",book:"📖",grid:"🗺️",plane:"✈️",ear:"🎧",pen:"✍️",sound:"🔊",timer:"⏱️",chat:"💬",repeat:"🔁",check:"✅",star:"⭐",user:"👤",flame:"🔥",send:"💌",mic:"🎙️",speaker:"📻",globe:"🌏",path:"🧭",play:"▶️",lock:"🔒",sun:"☀️",moon:"🌙",keyboard:"⌨️",copy:"📋",head:"🗣️",bolt:"⚡",stop:"⏹️",turtle:"🐢",back:"⬅️",chev:"➡️"};
const ic3 = (n,size=34) => (window.Art && IC3[n] && Art.slug(IC3[n])) ? Art.img(IC3[n],size,"ic3") : ic(n,'width="22" height="22"');
App.ic = ic;

/* ---------------- state ---------------- */
const KEY = "english-everyday.v1";
const DEFAULT = {
  profile:{name:"", goalMin:30, startDate:null, startUnit:1, onboarded:false, level:"A1"},
  settings:{voice:"", rate:.95, newPerDay:20, theme:"light", autoplay:true, sound:true, haptics:true},
  xp:0, streak:{count:0,last:null}, days:{}, cards:{}, units:{}, speakBest:{}, writing:{}, fluency:[], dialogs:{},
  industries:["ecom"], interests:[], mistakes:{}, custom:[], library:{}, tests:[], badges:{}, chats:[], flags:{}, shields:0, updatedAt:0, v:3
};
function load(){ try{ const s = JSON.parse(localStorage.getItem(KEY)); if (s) return deepMerge(structuredClone(DEFAULT), s); }catch(e){} return structuredClone(DEFAULT); }
function deepMerge(a,b){ for (const k in b){ if (b[k] && typeof b[k]==="object" && !Array.isArray(b[k]) && a[k] && typeof a[k]==="object") deepMerge(a[k],b[k]); else a[k]=b[k]; } return a; }
App.state = load();
const st = App.state;
let saveT; function save(){ st.updatedAt=Date.now(); clearTimeout(saveT); saveT = setTimeout(()=>{ try{ localStorage.setItem(KEY, JSON.stringify(st)); }catch(e){ toast("Bộ nhớ trình duyệt đã đầy. Hãy xuất dữ liệu để sao lưu."); } },150); window.Cloud && Cloud.schedulePush(); }
App.exportState = () => JSON.parse(JSON.stringify(st));
/* Merge cloud progress into this device without losing anything learned on either side */
App.mergeState = function(r){
  if (!r || typeof r!=="object") return;
  const max=(a,b)=>Math.max(a||0,b||0);
  if (!st.profile.onboarded && r.profile && r.profile.onboarded) st.profile = {...st.profile, ...r.profile};
  else if (r.profile){ if (r.profile.startDate && (!st.profile.startDate || r.profile.startDate<st.profile.startDate)) st.profile.startDate=r.profile.startDate; st.profile.startUnit=Math.min(st.profile.startUnit||1, r.profile.startUnit||1); if(!st.profile.name) st.profile.name=r.profile.name; }
  st.xp = max(st.xp, r.xp);
  if (r.streak && (!st.streak.last || (r.streak.last||"")>st.streak.last || (r.streak.last===st.streak.last && r.streak.count>st.streak.count))) st.streak = {...r.streak};
  for (const [d,x] of Object.entries(r.days||{})){ const y=st.days[d]; if(!y){ st.days[d]=x; continue; }
    ["xp","sec","reviewed","newSeen"].forEach(k=>y[k]=max(y[k],x[k])); y.parts=[...new Set([...(y.parts||[]),...(x.parts||[])])]; y.extras=[...new Set([...(y.extras||[]),...(x.extras||[])])]; if((x.speak||[]).length>(y.speak||[]).length) y.speak=x.speak; }
  st.delCards=st.delCards||{}; for (const [k,t] of Object.entries(r.delCards||{})) st.delCards[k]=max(st.delCards[k],t);
  for (const [k,c] of Object.entries(r.cards||{})){ const td=st.delCards[k]; if(td && (c.lr||0)<=td) continue; const m=st.cards[k]; if(!m || (c.lr||0)>(m.lr||0) || (!(m.lr) && c.reps>m.reps)) st.cards[k]=c; }
  for (const [k,t] of Object.entries(st.delCards)){ const m=st.cards[k]; if(m && (m.lr||0)<=t) delete st.cards[k]; }
  for (const [id,u] of Object.entries(r.units||{})){ const m=unitState(id); for (const [k,v] of Object.entries(u)) m[k]=max(m[k],v); }
  for (const [k,v] of Object.entries(r.speakBest||{})) st.speakBest[k]=max(st.speakBest[k],v);
  for (const [k,v] of Object.entries(r.writing||{})) if((v||"").length>(st.writing[k]||"").length) st.writing[k]=v;
  for (const [k,v] of Object.entries(r.dialogs||{})) st.dialogs[k]=max(st.dialogs[k],v);
  for (const [k,v] of Object.entries(r.library||{})) st.library[k]=max(st.library[k],v);
  const uniq=(a,b,key)=>{ const m=new Map(); [...(a||[]),...(b||[])].forEach(x=>m.set(key(x),x)); return [...m.values()]; };
  st.fluency=uniq(st.fluency,r.fluency,f=>f.k+"|"+f.d+"|"+f.words);
  st.tests=uniq(st.tests,r.tests,t=>t.t||(t.d+"|"+t.score));
  st.chats=uniq(st.chats,r.chats,c=>c.d+"|"+c.id+"|"+c.turns+"|"+c.avg);
  st.essays=uniq(st.essays,r.essays,e=>e.d+"|"+e.title+"|"+e.n);
  st.dict=uniq(st.dict,r.dict,e=>e.d+"|"+e.sc+"|"+e.n);
  st.badges={...(r.badges||{}),...(st.badges||{})};
  st.vdict={...(r.vdict||{}),...(st.vdict||{})}; for (const [k,d] of Object.entries(st.vdict)) if(!DICT[k]) DICT[k]=d;
  const isO=x=>x&&typeof x==="object"&&!Array.isArray(x);
  const deep=(a,b)=>{ for (const [k,v] of Object.entries(b)){ const c=a[k]; if (c==null) a[k]=v; else if (typeof v==="number"&&typeof c==="number") a[k]=Math.max(c,v); else if (v===true&&c===false) a[k]=true; else if (isO(c)&&isO(v)) deep(c,v); } };
  for (const [k,v] of Object.entries(r.flags||{})){ if (st.flags[k]==null || (typeof v==="number" && v>st.flags[k])) st.flags[k]=v; else if (isO(st.flags[k])&&isO(v)) deep(st.flags[k],v); }
  st.shields=max(st.shields,r.shields);
  if (r.profile){ if(!st.profile.username && r.profile.username) st.profile.username=r.profile.username; if(!(st.profile.goals||[]).length && r.profile.goals) st.profile.goals=r.profile.goals; }
  if (r.game){ const sc=g=>g?Object.keys(g.cleared||{}).length*1000+Object.keys(g.stamps||{}).length*50+(g.fish||0)/100:0;
    if (!st.game || sc(r.game)>sc(st.game)) st.game=JSON.parse(JSON.stringify(r.game));
    else { st.game.seen={...(r.game.seen||{}),...(st.game.seen||{})}; st.game.side={...(r.game.side||{}),...(st.game.side||{})};
      const q=st.game.q=st.game.q||{}; for (const [d,x] of Object.entries(r.game.q||{})){ const y=q[d]; q[d]= y ? {c:[...new Set([...(y.c||[]),...(x.c||[])])], chest:!!(y.chest||x.chest)} : x; } } }
  st.custom=uniq(st.custom,r.custom,c=>c.w.toLowerCase()); st.custom.forEach(c=>addDict(`${c.w}|${c.ipa||""}|${c.vi}|${c.ex||""}`,"Từ của tôi"));
  for (const [k,v] of Object.entries(r.mistakes||{})) if(!st.mistakes[k] || v.t>st.mistakes[k].t) st.mistakes[k]=v;
  st.industries=[...new Set([...(st.industries||[]),...(r.industries||[])])]; st.interests=[...new Set([...(st.interests||[]),...(r.interests||[])])];
  try{ localStorage.setItem(KEY, JSON.stringify(st)); }catch(e){}
};
App.save = save;
function todayRec(){ const t=ymd(); return st.days[t] || (st.days[t]={xp:0,sec:0,reviewed:0,newSeen:0,parts:[],extras:[]}); }

/* ---------------- dictionary ---------------- */
const DICT = {};
function addDict(s, src){ const [w,ipa,vi,ex] = s.split("|"); const k=w.toLowerCase(); if (!DICT[k]) DICT[k]={w,ipa,vi,ex,src}; return DICT[k]; }
UNITS.forEach(u=>u.vocab.forEach(v=>addDict(v,"Bài "+u.id)));
Object.entries(st.vdict||{}).forEach(([k,d])=>{ if(!d.ipa&&window.IPA&&IPA[k]) d.ipa=IPA[k]; if(!DICT[k]||!DICT[k].e) DICT[k]={...(DICT[k]||{}),...d}; });
const U1_WORK = UNITS[0] && {title:UNITS[0].title, vi:UNITS[0].vi, read:UNITS[0].read, listen:UNITS[0].listen, write:UNITS[0].write};
function applyUnitVariant(){ const u=UNITS[0]; if (!u||!window.UNIT1_ALT) return; const work=!(st.profile.goals||[]).length||(st.profile.goals||[]).includes("work"); Object.assign(u, work?U1_WORK:UNIT1_ALT); }
App.applyUnitVariant = applyUnitVariant; applyUnitVariant();
Object.entries(DECKS).forEach(([d,list])=>list.forEach(v=>addDict(v,d)));
INDUSTRIES.forEach(ind=>(ind.words||[]).forEach(v=>addDict(v,ind.name)));
LIFE.forEach(t=>t.words.forEach(v=>addDict(v,t.name)));
st.custom.forEach(c=>addDict(`${c.w}|${c.ipa||""}|${c.vi}|${c.ex||""}`,"Từ của tôi"));
/* decks: every vocabulary set in one place, keyed for routes */
function allDecks(){
  const out=[];
  INDUSTRIES.forEach(ind=>{ if(ind.decks) ind.decks.forEach((d,j)=>out.push({key:`ind-${ind.id}-${j}`,group:"ind",ind:ind.id,name:d,parent:ind.name,rows:DECKS[d].map(s=>s.split("|"))}));
    else out.push({key:`ind-${ind.id}`,group:"ind",ind:ind.id,name:ind.name,parent:ind.name,rows:ind.words.map(s=>s.split("|"))}); });
  LIFE.forEach(t=>out.push({key:`life-${t.id}`,group:"life",id:t.id,name:t.name,rows:t.words.map(s=>s.split("|"))}));
  if (st.custom.length) out.push({key:"custom",group:"custom",name:"Từ của tôi",rows:st.custom.map(c=>[c.w,c.ipa||"",c.vi,c.ex||""])});
  return out;
}
App.DICT = DICT;
function lookup(word){
  const w = word.toLowerCase().replace(/[^a-z'-]/g,"");
  if (DICT[w]) return DICT[w];
  const stems=[w.replace(/ies$/,"y"),w.replace(/es$/,""),w.replace(/s$/,""),w.replace(/ed$/,""),w.replace(/d$/,""),w.replace(/ing$/,""),w.replace(/ing$/,"e"),w.replace(/ly$/,"")];
  for (const s of stems) if (DICT[s]) return DICT[s];
  return null;
}

/* ---------------- XP, streak, time ---------------- */
let badgeT;
function addXP(n){
  const t = todayRec(); const lvBefore = Fun.level(st.xp).lv; const goal = Fun.goalXP(); const before = t.xp;
  const gold = (st.flags.goldUntil||0) > Date.now(); if (gold) n *= 2;
  t.xp += n; st.xp += n; Fun.addSession(n);
  if (before < goal && t.xp >= goal && st.flags.goldDay !== ymd()){ st.flags.goldDay = ymd(); st.flags.goldUntil = Date.now()+15*60e3; setTimeout(()=>{ Fun.celebrate({mood:"cheer",title:"Giờ vàng! x2 XP trong 15 phút",sub:"Bạn vừa đạt mục tiêu hôm nay. Học thêm ngay bây giờ để nhận gấp đôi XP.",sfx:"level"}); renderChips(); },900); }
  const today = ymd(), h = new Date().getHours();
  if (h>=4 && h<7) st.flags.early = true; if (h>=22 || h<4) st.flags.owl = true;
  if (st.streak.last !== today){
    const y = ymd(new Date(Date.now()-DAY)), y2 = ymd(new Date(Date.now()-2*DAY));
    if (st.streak.last===y) st.streak.count++;
    else if (st.streak.last===y2 && st.shields>0){ st.shields--; st.streak.count++; st.flags.shieldUsed=today; setTimeout(()=>Fun.celebrate({mood:"wow",title:"Khiên chuỗi đã bảo vệ bạn!",sub:`Hôm qua bạn vắng, nhưng chuỗi ${st.streak.count} ngày vẫn còn nguyên.`,small:true}),600); }
    else st.streak.count = 1;
    st.streak.last = today;
    if (st.streak.count>1 && st.streak.count%7===0 && st.shields<2){ st.shields++; setTimeout(()=>Fun.celebrate({mood:"love",title:`${st.streak.count} ngày liên tiếp!`,sub:"Bạn nhận được 1 khiên chuỗi: nếu lỡ vắng một ngày, chuỗi vẫn được giữ.",small:true}),900); }
    if ([30,50,100,200,365].includes(st.streak.count)){ const n0=st.streak.count; setTimeout(()=>{ confetti(); Fun.celebrate({mood:"proud",title:`🔥 ${n0} ngày liên tiếp!`,sub:n0>=100?"Bạn thuộc nhóm người học kiên trì nhất. Cacao ngả mũ!":"Một cột mốc đáng nhớ. Tiếp tục giữ lửa nhé!",sfx:"badge"}); },1200); if(st.game){ st.game.fish=(st.game.fish||0)+n0; } }
    else if (st.streak.count>1) toast(`Chuỗi ${st.streak.count} ngày liên tiếp`);
  }
  if (before < goal && t.xp >= goal) setTimeout(()=>Fun.celebrate({mood:"cheer",title:`Đạt chỉ tiêu hôm nay rồi, ${Fun.name()}!`,sub:`${t.xp} XP — học thêm là vượt chỉ tiêu đấy.`}),700);
  else if (before < goal*1.5 && t.xp >= goal*1.5) setTimeout(()=>Fun.celebrate({mood:"love",title:"Vượt 150% chỉ tiêu!",sub:"Hôm nay bạn học như một nhà vô địch."}),700);
  const lvAfter = Fun.level(st.xp).lv;
  if (lvAfter > lvBefore) setTimeout(()=>Fun.celebrate({mood:"cheer",title:`Lên cấp ${lvAfter}!`,sub:`Danh hiệu: ${Fun.title(lvAfter)}. Tiếp tục giữ nhịp nhé.`,sfx:"level"}),1200);
  window.Game && Game.onXP(n);
  clearTimeout(badgeT); badgeT = setTimeout(()=>{ if (Fun.checkBadges()) save(); }, 1500);
  save(); renderChips();
}
App.addXP = addXP;
let lastAct = Date.now();
["pointerdown","keydown","scroll","touchstart"].forEach(e=>addEventListener(e,()=>lastAct=Date.now(),{passive:true}));
setInterval(()=>{ if (document.visibilityState==="visible" && Date.now()-lastAct<90e3 && st.profile.onboarded){ todayRec().sec += 15; save(); const r=$("#goalRing"); if (r) updateRing(r); } },15e3);
function goalPct(){ return Math.min(100, Math.round(todayRec().sec/60/st.profile.goalMin*100)); }
function updateRing(r){ const p=goalPct(); r.style.setProperty("--p",p); $("span",r).innerHTML = `${Math.round(todayRec().sec/60)}<small>/ ${st.profile.goalMin} phút</small>`; }

/* ---------------- SRS (SM-2 variant) ---------------- */
const SRS = App.SRS = {
  add(word, deck, learned){
    const k = word.toLowerCase();
    if (st.cards[k]) return false;
    if (st.delCards && st.delCards[k]) delete st.delCards[k];
    st.cards[k] = {w:word, deck, due: learned ? Date.now()+DAY*.9 : Date.now(), ivl: learned?1:0, ease:2.5, reps: learned?1:0, lapses:0, isNew:!learned, added:ymd()};
    return true;
  },
  due(){ const now=Date.now(); return Object.values(st.cards).filter(c=>!c.isNew && c.due<=now).sort((a,b)=>a.due-b.due); },
  fresh(){ const t=todayRec(); const left=Math.max(0,st.settings.newPerDay - t.newSeen); return Object.values(st.cards).filter(c=>c.isNew).slice(0,left); },
  preview(c,g){
    let ivl=c.ivl, ease=c.ease;
    if (g===0) return "<10p";
    if (g===1) ivl = Math.max(1, Math.round((ivl||1)*1.2));
    if (g===2) ivl = c.reps===0?1 : c.reps===1?3 : Math.round(ivl*ease);
    if (g===3) ivl = c.reps===0?4 : Math.max((c.reps===1?3:Math.round(c.ivl*c.ease))+2, Math.round(Math.max(c.ivl,1)*ease*1.35));
    return ivl<30 ? ivl+" ngày" : Math.round(ivl/30*10)/10+" tháng";
  },
  grade(c,g){
    const t=todayRec();
    if (c.isNew){ c.isNew=false; t.newSeen++; }
    if (g===0){ c.lapses++; c.reps=0; c.ivl=0; c.ease=Math.max(1.3,c.ease-.2); c.due=Date.now()+10*6e4; }
    else{
      if (g===1){ c.ivl=Math.max(1,Math.round((c.ivl||1)*1.2)); c.ease=Math.max(1.3,c.ease-.15); }
      if (g===2){ c.ivl = c.reps===0?1 : c.reps===1?3 : Math.round(c.ivl*c.ease); }
      if (g===3){ c.ivl = c.reps===0?4 : Math.max((c.reps===1?3:Math.round(c.ivl*c.ease))+2, Math.round(Math.max(c.ivl,1)*c.ease*1.35)); c.ease+=.15; }
      c.reps++; c.due = Date.now() + c.ivl*DAY - 3*36e5;
    }
    c.lr=Date.now(); t.reviewed++; addXP(g===0?1:2); save();
  },
  learnedCount(){ return Object.values(st.cards).filter(c=>c.reps>0||!c.isNew).length; }
};

/* ---------------- progress helpers ---------------- */
const unitState = id => st.units[id] || (st.units[id]={});
const unitPct = id => Math.round(PARTS.filter(([p])=>unitState(id)[p]!=null).length/PARTS.length*100);
const unitDone = id => PARTS.every(([p])=>unitState(id)[p]!=null);
function currentUnit(){ for (const u of UNITS){ if (u.id>=st.profile.startUnit && !unitDone(u.id)) return u; } return null; }
function isUnlocked(id){ const cu=currentUnit(); return id<= (cu?cu.id:99) || unitDone(id); }
function completePart(uid, part, score){
  const us=unitState(uid); const first = us[part]==null;
  us[part] = score==null ? 100 : Math.max(us[part]||0, score);
  const t=todayRec(); if (!t.parts.includes(uid+":"+part)) t.parts.push(uid+":"+part);
  if (first) addXP(30);
  if (unitDone(uid) && first){ confetti(); toast(`Hoàn thành Bài ${uid}!`); }
  save();
}
function nextPart(u){ return PARTS.find(([p])=>unitState(u.id)[p]==null); }

/* ---------------- UI helpers ---------------- */
function toast(msg){ const t=document.createElement("div"); t.className="toast glass strong"; t.textContent=msg; document.body.appendChild(t); setTimeout(()=>t.remove(),2700); }
App.toast = toast; App.confetti = (...a)=>confetti(...a);
function confetti(){
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const c=document.createElement("canvas"); c.className="confetti"; c.width=innerWidth; c.height=innerHeight; document.body.appendChild(c);
  const x=c.getContext("2d"); const cols=["#B8654A","#C98A67","#DCC8AF","#8C8F6E","#98AB8F","#C4A071","#A76D5E"];
  const P=[...Array(140)].map(()=>({x:innerWidth/2,y:innerHeight*.35,vx:(Math.random()-.5)*14,vy:Math.random()*-14-4,s:Math.random()*7+4,c:cols[Math.random()*cols.length|0],r:Math.random()*6}));
  let f=0;(function loop(){ x.clearRect(0,0,c.width,c.height); P.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.45;p.vx*=.99;p.r+=.1;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);x.restore();}); if(++f<120) requestAnimationFrame(loop); else c.remove(); })();
}
function speakBtn(text, cls="btn icon sm", label=""){ return `<button class="${cls}" data-say="${esc(text)}" aria-label="Nghe">${ic("speaker")}${label}</button>`; }
document.addEventListener("click", e=>{
  const b = e.target.closest("[data-say]"); if (b && !/^\d+$/.test(b.dataset.say||"")){ e.stopPropagation(); Speech.speak(b.dataset.say,{slow:b.hasAttribute("data-slow")||b.matches(".gr-say,.gp-rv")}); }
},true);
function reveal(root){
  const els=$$(".reveal",root);
  if (!("IntersectionObserver" in window)){ els.forEach(e=>e.classList.add("in")); return; }
  const io=new IntersectionObserver(es=>es.forEach(en=>{ if(en.isIntersecting){ en.target.classList.add("in"); io.unobserve(en.target);} }),{threshold:.08,rootMargin:"0px 0px -30px 0px"});
  els.forEach((e,i)=>{ e.style.transitionDelay = Math.min(i*60,360)+"ms"; io.observe(e); });
}
function segLens(seg){
  const on=$("button.on",seg); let lens=$(".lens",seg); if(!lens){ lens=document.createElement("i"); lens.className="lens"; seg.prepend(lens); }
  if (on){ lens.style.left=on.offsetLeft+"px"; lens.style.width=on.offsetWidth+"px"; }
}
function wordSpans(text){ return text.split(/(\s+)/).map(t=>/\s+/.test(t)?t:`<span class="w">${esc(t)}</span>`).join(""); }
function popWord(word, x, y){
  $$(".pop").forEach(p=>p.remove());
  const d = lookup(word); const clean = word.replace(/[^A-Za-z'-]/g,"");
  if (!clean) return;
  const p=document.createElement("div"); p.className="pop glass strong";
  p.innerHTML = `<div class="row between"><b style="font-size:18px">${esc(d?d.w:clean)}</b>${speakBtn(d?d.w:clean)}</div>`+
   (d?`${d.ipa?`<div style="color:var(--accent2)">/${esc(d.ipa)}/</div>`:""}<div style="margin-top:6px">${esc(d.vi)}</div><div class="small muted" style="margin-top:6px">${esc(d.ex)}</div>
       <div class="row" style="margin-top:10px"><button class="btn sm" data-addcard="${esc(d.w)}">+ Thêm vào ôn tập</button></div>`
     :`<div class="small muted" style="margin-top:6px">Chưa có trong từ điển của app.</div><a class="small" target="_blank" rel="noopener" href="https://dictionary.cambridge.org/dictionary/english-vietnamese/${encodeURIComponent(clean.toLowerCase())}">Tra Cambridge →</a>`);
  document.body.appendChild(p);
  const r=p.getBoundingClientRect(); p.style.left=Math.max(10,Math.min(innerWidth-r.width-10,x-r.width/2))+"px"; p.style.top=Math.max(10,Math.min(innerHeight-r.height-10,y+14))+"px";
  Speech.speak(d?d.w:clean);
  const a=$("[data-addcard]",p); if (a) a.onclick=()=>{ SRS.add(d.w,d.src,false)?toast("Đã thêm vào ôn tập"):toast("Từ này đã có"); save(); p.remove(); };
  setTimeout(()=>document.addEventListener("pointerdown",function h(ev){ if(!p.contains(ev.target)){p.remove();document.removeEventListener("pointerdown",h);} }),10);
}

/* ---------------- Speak block (pronunciation scoring) ---------------- */
function speakBlock(el, sentence, opts={}){
  const id = "sb"+Math.random().toString(36).slice(2,8);
  const best = st.speakBest[sentence];
  el.innerHTML = `
   <div class="say" id="${id}-say">${wordSpans(sentence)}</div>
   ${opts.vi?`<div class="muted" style="margin-top:6px">${esc(opts.vi)}</div>`:""}
   <div class="row wrap" style="margin-top:16px;gap:10px">
     <button class="btn" data-a="play">${ic("speaker")} Nghe mẫu</button>
     <button class="btn" data-a="slow">${ic("turtle")} Chậm</button>
     <button class="btn primary mic icon" data-a="rec" aria-label="Ghi âm">${ic("mic")}</button>
     <button class="btn" data-a="mine" hidden>${ic("play")} Giọng tôi</button>
     <div class="meter" hidden>${"<i></i>".repeat(14)}</div>
     ${best!=null?`<span class="badge ${best>=80?"green":best>=60?"amber":""}" data-a="best">Tốt nhất ${best}</span>`:""}
   </div>
   <div class="small muted" data-a="live" style="margin-top:10px;min-height:20px"></div>
   <div data-a="out"></div>`;
  const say=$("#"+id+"-say",el), out=$('[data-a="out"]',el), live=$('[data-a="live"]',el), recB=$('[data-a="rec"]',el), mine=$('[data-a="mine"]',el), meter=$(".meter",el);
  let ctl=null, audio=null;
  $('[data-a="play"]',el).onclick=()=>karaoke(false);
  $('[data-a="slow"]',el).onclick=()=>karaoke(true);
  function karaoke(slow){
    const ws=$$(".w",say); let idx=0; const words=sentence.split(/\s+/); const starts=[]; let pos=0; words.forEach(w=>{ starts.push(pos); pos+=w.length+1; });
    Speech.speak(sentence,{slow,onboundary:e=>{ if(e.name&&e.name!=="word") return; const i=starts.findIndex((s,k)=>e.charIndex>=s && (k===starts.length-1||e.charIndex<starts[k+1])); ws.forEach((w,k)=>w.classList.toggle("speaking",k===i)); }}).then(()=>ws.forEach(w=>w.classList.remove("speaking")));
  }
  say.onclick=e=>{ const w=e.target.closest(".w"); if(!w) return; const r=w.getBoundingClientRect(); popWord(w.textContent,r.left+r.width/2,r.bottom); };
  recB.onclick=async()=>{
    if (ctl){ ctl.stop(); return; }
    if (!Speech.srOK && !Speech.recOK){ out.innerHTML=`<div class="notice">Trình duyệt này không hỗ trợ micro. Hãy mở bằng Chrome hoặc Safari mới nhất.</div>`; return; }
    Speech.stop(); $$(".w",say).forEach(w=>w.className="w");
    recB.classList.add("rec"); recB.innerHTML=ic("stop"); live.textContent = Speech.srOK?"Đang nghe… nói xong máy sẽ tự chấm":"Đang ghi âm… bấm dừng khi nói xong";
    meter.hidden=false; const bars=$$("i",meter);
    ctl = Speech.listen({onInterim:t=>live.textContent="“"+t+"”", onLevel:l=>bars.forEach((b,i)=>b.style.height=(6+Math.max(0,l*60*Math.sin((i+1)/bars.length*Math.PI)+Math.random()*4))+"px")});
    const res = await ctl.promise; ctl=null;
    recB.classList.remove("rec"); recB.innerHTML=ic("mic"); meter.hidden=true;
    if (res.audioURL){ audio=new Audio(res.audioURL); mine.hidden=false; mine.onclick=()=>audio.play(); }
    if (res.error==="not-allowed"||res.micError==="NotAllowedError"){ out.innerHTML=`<div class="notice">Bạn chưa cho phép dùng micro. Bấm biểu tượng ổ khóa trên thanh địa chỉ → cho phép Microphone, rồi thử lại.</div>`; live.textContent=""; return; }
    if (!Speech.srOK){
      live.textContent=""; out.innerHTML=`<div class="feedback near">Trình duyệt này không có nhận dạng giọng nói, nên app chưa chấm điểm tự động được. Hãy bấm <b>Giọng tôi</b> để nghe lại và so với <b>Nghe mẫu</b>, rồi tự đánh giá.
        <div class="row" style="margin-top:10px"><button class="btn sm good" data-self="85">Giống mẫu</button><button class="btn sm" data-self="60">Gần giống</button><button class="btn sm bad" data-self="30">Chưa giống</button></div></div>`;
      $$("[data-self]",out).forEach(b=>b.onclick=()=>{ finish(+b.dataset.self); out.innerHTML=`<div class="feedback ok">Đã ghi nhận. Luyện lại vài lần cho đến khi tự tin.</div>`; });
      return;
    }
    const sc = Speech.score(sentence,res);
    if (!sc){ live.textContent=""; out.innerHTML=`<div class="feedback no">Máy chưa nghe được gì. Hãy nói to, rõ và gần micro hơn.</div>`; return; }
    live.innerHTML = `Máy nghe được: “${esc(sc.heard)}”`;
    const ws=$$(".w",say); let k=0;
    ws.forEach(w=>{ const n=Speech.words(w.textContent); if(!n.length) return; const o=sc.perWord[k]; k+=n.length; if(o) w.classList.add(o.s==="ok"?"ok":o.s==="sub"?"sub":"miss"); });
    const cls = sc.total>=80?"hi":sc.total>=60?"mid":"lo";
    const msg = sc.total>=90?"Xuất sắc! Gần như người bản xứ.":sc.total>=80?"Rất tốt, rõ ràng và tự nhiên.":sc.total>=60?"Khá. Sửa các từ màu vàng/đỏ rồi thử lại.":"Cần luyện thêm. Nghe chậm từng từ rồi nói lại.";
    out.innerHTML = `<div class="feedback ${sc.total>=80?"ok":sc.total>=60?"near":"no"}">
      <div class="row wrap" style="gap:22px;align-items:center"><div class="score ${cls}">${sc.total}</div>
      <div class="small"><div>Chính xác <b>${sc.accuracy}%</b> · Trôi chảy <b>${sc.fluency}%</b> · Rõ ràng <b>${sc.conf}%</b></div>${sc.wps?`<div class="muted">Tốc độ ${sc.wps.toFixed(1)} từ/giây (tự nhiên: 2–3,5)</div>`:""}<div style="margin-top:4px">${msg}</div></div></div>
      ${sc.problems.length?`<ul class="tips">${sc.problems.map(p=>`<li>${p.tip} ${DICT[p.w]?`<span class="muted">/${esc(DICT[p.w].ipa)}/</span>`:""} <button class="btn sm ghost" data-say="${esc(p.w)}" data-slow>${ic("speaker")}</button></li>`).join("")}</ul>`:""}
     </div>`;
    finish(sc.total);
  };
  function finish(score){
    Fun.sfx(score>=80?"right":score>=60?"tap":"wrong"); Fun.buzz(score>=80?15:[30,20,30]);
    st.speakBest[sentence] = Math.max(st.speakBest[sentence]||0, score);
    const t=todayRec(); t.speak=(t.speak||[]); t.speak.push(score); addXP(Math.max(1,Math.round(score/10)));
    opts.onScore && opts.onScore(score); save();
  }
  return el;
}
App.speakBlock = speakBlock;

/* ---------------- answer checking ---------------- */
function normAns(s){ return Speech.norm(s).replace(/\b(the|a|an)\b/g," ").replace(/\s+/g," ").trim(); }
function checkText(input, answers){
  const n = Speech.norm(input);
  for (const a of answers) if (Speech.norm(a)===n) return {ok:true};
  let best=1e9, bestA=answers[0];
  for (const a of answers){ const d=Speech.lev(normAns(a),normAns(input)); if(d<best){best=d;bestA=a;} }
  const len = normAns(bestA).length;
  if (best===0) return {ok:true, note:"Chú ý mạo từ a / an / the."};
  if (best<=Math.max(2,len*.08)) return {near:true, ans:bestA};
  return {ok:false, ans:bestA};
}
function diffHTML(user, ans){
  const al = Speech.align(Speech.words(ans), Speech.words(user));
  return al.ops.map(o=> o.s==="ok"?esc(o.t) : o.s==="sub"?`<s style="color:var(--bad)">${esc(o.h)}</s> <b style="color:var(--good)">${esc(o.t)}</b>` : o.s==="miss"?`<b style="color:var(--good)">${esc(o.t)}</b>` : `<s style="color:var(--bad)">${esc(o.h)}</s>`).join(" ");
}

/* ======================= ROUTER ======================= */
const view = () => $("#view");
const routes = [];
function route(re, fn){ routes.push([re,fn]); }
function go(hash){ location.hash = hash; }
App.go = go;
App._gen=0; App.later=(fn,ms)=>{ const g=App._gen; return setTimeout(()=>{ if(App._gen===g) fn(); },ms); };
function render(){ App._gen++; try{ applyUnitVariant(); }catch(e){}
  Speech.stop(); $$(".pop").forEach(p=>p.remove()); $$("body > .composer").forEach(c=>c.remove());
  if (!st.profile.onboarded){ onboarding(); updateTabbar(""); return; }
  const h = location.hash.slice(1) || "/";
  if (h !== "/" && window.Need && !Need.ready() && Need.needs(h)){ const v=view(); v.innerHTML='<div class="glass need-wait" style="margin:24px auto;padding:28px;text-align:center;max-width:420px"><div style="font-size:34px">🐱</div><p class="sub" style="margin-top:8px">Cacao đang mở bài, chờ chút nhé…</p></div>'; updateTabbar(h); Need.load().then(()=>{ if ((location.hash.slice(1)||"/")===h) render(); }); return; }
  const run = () => { for (const [re,fn] of routes){ const m=h.match(re); if (m){ const v=view(); fn(...m.slice(1)); updateTabbar(h); reveal(v); window.scrollTo({top:0,behavior:"instant"}); return true; } } return false; };
  const same = render._last===h; render._last=h;
  const vt = document.startViewTransition && !same && !matchMedia("(prefers-reduced-motion: reduce)").matches && document.visibilityState==="visible";
  if (vt){ document.documentElement.dataset.dir = (render._depth||0) < h.split("/").length ? "fwd" : "back"; render._depth=h.split("/").length; const t=document.startViewTransition(()=>{ if(!run()) go("/"); }); t.finished.catch(()=>{}); t.ready&&t.ready.catch(()=>{}); t.updateCallbackDone&&t.updateCallbackDone.catch(()=>{}); return; }
  if (!same){ const v=view(); v.classList.remove("view"); void v.offsetWidth; v.classList.add("view"); }
  render._depth=h.split("/").length;
  if (!run()) go("/");
}
addEventListener("hashchange", render);
/* same-hash links re-render; in-page anchors (#id) scroll instead of routing */
document.addEventListener("click",e=>{ const a=e.target.closest&&e.target.closest("a[href^='#']"); if(!a||e.defaultPrevented) return; const h=a.getAttribute("href");
  if(h===location.hash||(h==="#/"&&location.hash==="")){ e.preventDefault(); render(); window.scrollTo(0,0); return; }
  if(h.length>1&&h[1]!=="/"){ const t=document.getElementById(h.slice(1)); if(t){ e.preventDefault(); t.scrollIntoView({behavior:"smooth",block:"center"}); } } });
function updateTabbar(h){
  const tb=$(".tabbar"); if(!tb) return; tb.hidden = !st.profile.onboarded;
  const key = h==="/"?"/":"/"+(h.split("/")[1]||"");
  const map={"/":"/","/path":"/path","/roadmap":"/path","/unit":"/path","/review":"/vocab","/vocab":"/vocab","/deck":"/vocab","/words":"/vocab","/practice":"/vocab","/review-stats":"/vocab","/daily-words":"/vocab","/library":"/library","/read":"/library","/speak":"/speak","/sounds":"/speak","/talk":"/speak","/dialog":"/speak","/fluency":"/speak","/topic":"/speak","/travel":"/speak","/me":"/","/account":"/","/level-test":"/","/quick":"/","/badges":"/","/chat":"/speak"};
  Object.keys(map).forEach(k=>map[k]="/train"); map["/"]="/"; Object.assign(map,{"/train":"/train","/test":"/train","/dictation":"/train","/write":"/train","/chat":"/train","/journey":"/journey","/stop":"/journey","/album":"/journey","/home":"/home","/shop":"/home","/wardrobe":"/home","/decorate":"/home","/me":"/me","/badges":"/me","/account":"/me","/results":"/me","/settings":"/me","/leaderboard":"/me","/report":"/me","/cards":"/train","/mindmap":"/train"});
  Object.assign(map,{"/recap":"/me","/offline":"/me","/whatsnew":"/me","/share":"/me","/roadmap":"/journey"});
  const target = map[key]||"/train";
  $$("a",tb).forEach(a=>a.classList.toggle("on",a.getAttribute("href")==="#"+target));
  const on=$("a.on",tb), lens=$(".lens",tb); if(on&&lens){ lens.style.left=on.offsetLeft+"px"; lens.style.width=on.offsetWidth+"px"; }
}
addEventListener("resize",()=>updateTabbar(location.hash.slice(1)||"/"));
setInterval(()=>{ if((st.flags.goldUntil||0)>Date.now()-60e3) renderChips(); },30e3);
function renderChips(){ const c=$("#chips"); if(!c) return; const nm=(window.Cloud&&Cloud.user?Cloud.name():st.profile.name)||"?";
  const gl=(st.flags.goldUntil||0)-Date.now(); c.innerHTML = `${gl>0?`<span class="chip gold-chip" title="Giờ vàng: gấp đôi XP">⚡ x2 · ${Math.ceil(gl/60e3)}′</span>`:""}<span class="chip glass" title="Chuỗi ngày học">${ic("flame",'width="16" height="16" style="color:#B8654A"')} ${st.streak.count}</span><span class="chip glass" title="Điểm kinh nghiệm">${ic("bolt",'width="16" height="16" style="color:#A87422"')} ${st.xp}</span>${st.game?`<a class="chip glass" href="#/home" title="Cá của Cacao">🐟 ${st.game.fish}</a>`:""}
  <a class="avatar blk c-olive-d" href="#/me" aria-label="Trang cá nhân và cài đặt">${esc(nm[0].toUpperCase())}${window.Cloud&&Cloud.enabled?`<i class="dot ${Cloud.user?(Cloud.error?"err":"on"):""}"></i>`:""}</a>`; }
const backLink = (href,label) => `<a class="btn sm ghost" href="#${href}" style="margin:-6px 0 8px -10px">${ic("back",'width="18" height="18"')} ${label}</a>`;

/* ======================= ONBOARDING ======================= */
function onboarding(step=0, data={}){
  const v=view(); window.scrollTo({top:0,behavior:"instant"}); data.goals=data.goals||[]; data.goal=data.goal||30;
  const dots=n=>`<div class="ob-dots">${[0,1,2,3].map(i=>`<i class="${i<n?"done":i===n?"on":""}"></i>`).join("")}</div>`;
  const usesCloud = window.Cloud && Cloud.enabled;
  if (step===0){
    v.innerHTML = `<section class="ob-hero reveal"><div class="ob-sky">${window.Game?Game.skyline("vn",{tod:"dusk"}):""}</div>
      <div class="ob-in"><div class="ob-cat">${Fun.mascot("happy",170,"float")}</div>
      <div class="eyebrow">Cacao English · Speak with poise</div>
      <h1 class="display ob-title">Học tiếng Anh như<br>một chuyến <span class="hl">phiêu lưu</span>.</h1>
      <p class="sub">Cùng chú mèo Cacao đi từ Hội An qua Nhật Bản đến London. Mỗi bài học là một chặng đường, mỗi kỹ năng đều được đo bằng kết quả thật.</p>
      <div class="ob-feats"><span>🎧 Nghe</span><span>📖 Đọc</span><span>✍️ Viết</span><span>🎙️ Nói, chấm phát âm từng từ</span></div>
      <div class="row wrap" style="gap:10px;margin-top:22px"><button class="btn primary lg" id="next">Bắt đầu miễn phí</button>${usesCloud?`<button class="btn lg" id="login">Tôi đã có tài khoản</button>`:""}</div>
      <button class="ob-film" id="film"><span class="ob-film-p"><img src="assets/intro-poster.jpg" alt="" loading="lazy"><i>▶</i></span><span><b>Xem phim giới thiệu</b><small>72 giây · Cacao đi từ Hội An tới London</small></span></button>
      <p class="small muted" style="margin-top:12px">Miễn phí hoàn toàn · Không quảng cáo · Dùng được trên điện thoại và máy tính</p></div></section><div id="obLogin" style="margin-top:16px"></div>`;
    $("#next").onclick=()=>onboarding(1,data);
    $("#film").onclick=()=>App.playIntro&&App.playIntro({autoplay:true});
    if (App.introSeen && !App.introSeen()) setTimeout(()=>{ if(!st.profile.onboarded && document.getElementById("film")) App.playIntro({}); },700);
    const lg=$("#login"); if(lg) lg.onclick=()=>{ accountForms($("#obLogin"),"in",()=>{ const wait=setInterval(()=>{ if(!Cloud.syncing){ clearInterval(wait); if(st.profile.onboarded){ go("/"); render(); } else onboarding(1,{...data,name:Cloud.name()}); } },400); }); $("#obLogin").scrollIntoView({behavior:"smooth"}); };
    reveal(v); return;
  }
  if (step===1){
    const GOALS=[["work","💼","Công việc","Email, họp, đàm phán, thuyết trình"],["travel","✈️","Du lịch","Sân bay, khách sạn, gọi món, hỏi đường"],["exam","🎓","Thi chứng chỉ","IELTS, TOEIC, ôn học thuật"],["daily","💬","Giao tiếp hằng ngày","Kết bạn, xem phim, đọc báo"]];
    v.innerHTML = `<section class="glass ob-card reveal">${dots(0)}<div class="row" style="gap:14px;align-items:center">${Fun.mascot("wow",72)}<div><div class="eyebrow">Làm quen</div><h1 class="display ob-h">Cacao gọi bạn là gì?</h1></div></div>
      <input class="input lg-in" id="nm" placeholder="Tên của bạn, ví dụ: Minh Anh" maxlength="30" value="${esc(data.name||st.profile.name||"")}" autocomplete="given-name">
      <p class="ob-q">Bạn học tiếng Anh để làm gì? <span class="muted small">(chọn nhiều)</span></p>
      <div class="goal-grid">${GOALS.map(([k,e,t,s])=>`<button class="goal-c ${data.goals.includes(k)?"on":""}" data-g="${k}"><span class="ge">${e}</span><b>${t}</b><small>${s}</small></button>`).join("")}</div>
      <p class="ob-q">Mỗi ngày bạn dành bao nhiêu phút?</p>
      <div class="ptabs" id="gm">${[[10,"Nhẹ nhàng"],[20,"Đều đặn"],[30,"Nghiêm túc"],[60,"Tăng tốc"],[90,"Toàn lực"]].map(([m,l])=>`<a href="javascript:void 0" class="${m===data.goal?"on":""}" data-m="${m}">${m} phút · ${l}</a>`).join("")}</div>
      <div class="row between" style="margin-top:22px"><button class="btn ghost" id="back">Quay lại</button><button class="btn primary lg" id="next">Tiếp tục</button></div><div id="err"></div></section>`;
    $$(".goal-c",v).forEach(b=>b.onclick=()=>{ const k=b.dataset.g; data.goals=data.goals.includes(k)?data.goals.filter(x=>x!==k):[...data.goals,k]; b.classList.toggle("on"); Fun.sfx("tap"); });
    $$("#gm a",v).forEach(a=>a.onclick=()=>{ data.goal=+a.dataset.m; $$("#gm a",v).forEach(x=>x.classList.toggle("on",x===a)); Fun.sfx("tap"); });
    $("#back").onclick=()=>onboarding(0,data);
    $("#next").onclick=()=>{ const n=$("#nm").value.trim(); if(!n){ $("#err").innerHTML=`<div class="feedback no">Nhập tên để Cacao chào bạn nhé.</div>`; $("#nm").focus(); return; } data.name=n; if(!data.goals.length) data.goals=["daily"];
      if (!data.goals.includes("work")) st.industries = data.goals.includes("exam") ? ["academic"] : [];
      else if (data.goals.includes("exam") && !st.industries.includes("academic")) st.industries=[...st.industries,"academic"];
      save(); onboarding(data.goals.includes("work")?2:3,data); };
    $("#nm").focus(); reveal(v); return;
  }
  if (step===2){
    v.innerHTML = `<section class="glass ob-card reveal">${dots(1)}<div class="eyebrow">Từ vựng chuyên ngành</div><h1 class="display ob-h">Bạn làm trong lĩnh vực nào?</h1>
      <p class="sub">Cacao sẽ thêm từ vựng của ngành vào lịch ôn mỗi ngày. Chọn một hoặc nhiều, đổi lại bất cứ lúc nào.</p>
      <div style="margin-top:14px">${industryPicker()}</div>
      <div class="row between" style="margin-top:22px"><button class="btn ghost" id="back">Quay lại</button><button class="btn primary lg" id="next">Tiếp tục</button></div></section>`;
    bindIndustryPicker(v); $("#back").onclick=()=>onboarding(1,data); $("#next").onclick=()=>onboarding(3,data); reveal(v); return;
  }
  if (step===3){
    st.profile.name=data.name; save();
    if (!usesCloud) return onboarding(4,data);
    v.innerHTML = `<section class="glass ob-card reveal">${dots(2)}<div class="row" style="gap:14px;align-items:center">${Fun.mascot("love",72)}<div><div class="eyebrow">Tài khoản</div><h1 class="display ob-h">Giữ tiến độ của ${esc(data.name)} an toàn</h1></div></div>
      <p class="sub">Tạo tài khoản để học trên nhiều thiết bị, không mất tiến độ khi đổi máy, và kết bạn để cùng đua bảng xếp hạng. Mỗi người có một <b>@tên người dùng</b> riêng nên không bao giờ bị trùng.</p>
      <div id="acc"></div>
      <div class="row between" style="margin-top:16px;flex-wrap:wrap;gap:8px"><button class="btn ghost" id="back">Quay lại</button><button class="btn" id="skip">Dùng thử, đăng ký sau</button></div></section>`;
    if (!Cloud.ready){ $("#acc").innerHTML=`<p class="muted">Đang kết nối…</p>`; Cloud.on(()=>{ if(Cloud.ready && $("#acc") && !$("#af")) accountForms($("#acc"),"up",()=>onboarding(4,data)); }); }
    else accountForms($("#acc"),"up",()=>onboarding(4,data));
    $("#back").onclick=()=>onboarding(data.goals.includes("work")?2:1,data); $("#skip").onclick=()=>onboarding(4,data); reveal(v); return;
  }
  if (step===4){
    v.innerHTML = `<section class="glass ob-card reveal" style="text-align:center">${dots(3)}<div class="ov-cat">${Fun.mascot("think",120,"float")}</div><div class="eyebrow">Kiểm tra đầu vào</div>
      <h1 class="display ob-h">Đo trình độ 4 kỹ năng</h1><p class="sub">Khoảng 10–12 phút. Câu hỏi tự khó dần hoặc dễ lại theo câu trả lời của bạn, để biết chính xác bạn đang ở mức nào trong khung CEFR (A1 → C1) cho từng kỹ năng.</p>
      <div class="sk-row">${["L","R","W","S"].map(k=>`<span style="--c:${App.SK[k].col}">${ic(App.SK[k].ic,'width="22" height="22"')}<b>${App.SK[k].name}</b></span>`).join("")}</div>
      <p class="small muted">Phần Nói cần micro. Nên làm ở nơi yên tĩnh.</p>
      <div class="row wrap" style="justify-content:center;gap:10px;margin-top:18px"><button class="btn primary lg" id="t">Làm bài kiểm tra</button><button class="btn lg" id="s">Tôi mới bắt đầu, bỏ qua</button></div></section>`;
    $("#t").onclick=()=>App.runTest(rec=>{ const lv=App.lvName(rec.overall); const unit=(UNITS.find(u=>u.level.startsWith(lv))||UNITS.find(u=>u.level>=lv)||UNITS[UNITS.length-1]).id; startApp(data, lv==="A1"?1:unit, lv); },{cta:"Bắt đầu hành trình cùng Cacao"});
    $("#s").onclick=()=>startApp(data,1,"A1"); reveal(v);
  }
}
function placement(data){ onboarding(4,data); }
function startApp(data, unit, lvl){
  Object.assign(st.profile,{name:data.name||st.profile.name,goalMin:data.goal||st.profile.goalMin,goals:data.goals||[],startDate:ymd(),startUnit:unit,onboarded:true,level:lvl}); applyUnitVariant();
  save(); confetti(); renderChips(); go("/journey"); render();
}

/* ======================= HOME ======================= */
/* quick 3-minute session for spare time: flashcards → mixed exercises → one sentence to speak */
route(/^\/quick$/, ()=>{
  const v=view(); Fun.sessionStart();
  const cards=[...SRS.due(),...Object.values(st.cards).filter(c=>!c.isNew)].slice(0,40);
  const pool=Object.values(DICT); const mk=(w)=>{ const d=DICT[w.toLowerCase()]; if(!d) return null; const o=shuffle([d.vi,...shuffle(pool.filter(x=>x.vi!==d.vi)).slice(0,3).map(x=>x.vi)]); return {q:{t:"mcq",lv:1,q:`“${d.w}” nghĩa là gì?`,o,a:o.indexOf(d.vi)},uid:null}; };
  let vocab=shuffle(cards).slice(0,5).map(c=>mk(c.w)).filter(Boolean);
  if (vocab.length<5){ const cu=currentUnit()||UNITS[0]; vocab=[...vocab,...shuffle(cu.vocab).slice(0,5-vocab.length).map(s=>mk(s.split("|")[0])).filter(Boolean)]; }
  const ms=Object.values(st.mistakes).slice(0,2).map(m=>({q:UNITS.find(x=>x.id==m.uid).ex[m.idx],uid:m.uid,idx:m.idx}));
  const cu=currentUnit()||UNITS[UNITS.length-1];
  const exs=ms.length>=2?ms:[...ms,...shuffle(cu.ex.filter(q=>q.lv<=2).map((q,idx)=>({q,uid:cu.id,idx:cu.ex.indexOf(q)}))).slice(0,2-ms.length)];
  const items=[...vocab,...exs];
  const sentence=shuffle(cu.speak)[0];
  v.innerHTML=`${backLink("/","Hôm nay")}<div id="qbox"></div>`;
  exRunner($("#qbox",v), items, {title:"Học nhanh 3 phút · Phần 1/2", onEnd:(sc)=>{
    const box=$("#qbox",v); box.innerHTML=`<div class="glass card" style="max-width:720px;margin:0 auto"><div class="eyebrow">Học nhanh 3 phút · Phần 2/2</div><p class="muted" style="margin:6px 0 14px">Nói to câu này. Cacao sẽ chấm từng từ.</p><div id="qs"></div></div>`;
    speakBlock($("#qs",box), sentence, {onScore:sp=>{ const total=Math.round(sc*.7+sp*.3); const t=todayRec(); t.quick=(t.quick||0)+1; save();
      setTimeout(()=>{ box.innerHTML=scoreCard(total,`<p class="muted small">Trắc nghiệm ${sc}% · Phát âm ${sp}</p><div class="row wrap" style="justify-content:center;margin-top:14px"><a class="btn" href="#/quick" onclick="setTimeout(()=>location.reload(),10)">Thêm 3 phút</a><a class="btn primary" href="#/">Về Hôm nay</a></div>`,"Học nhanh 3 phút"); }, 1600); }});
  }});
});
function sayHello(){ const h=new Date().getHours(); return h<11?"Chào buổi sáng":h<14?"Chào buổi trưa":h<18?"Chào buổi chiều":"Chào buổi tối"; }
const SKC={V:["Từ vựng","#6B7152"],L:["Nghe","#5B7FA6"],S:["Nói","#5E8A5A"],R:["Đọc","#B8654A"],W:["Viết","#8C6BA8"],G:["Ngữ pháp","#A88A5C"]};
function skOf(x){ const h=x.href||""; if (/review|daily-words|vocab|mindmap/.test(h)) return "V"; if (/dictation/.test(h)) return "L"; if (/write/.test(h)) return "W"; if (/read\/|library/.test(h)) return "R"; if (/sounds|topic|dialog|chat|fluency|travel/.test(h)) return "S"; if (/unit\/\d+\/(listen)/.test(h)) return "L"; if (/unit\/\d+\/(read)/.test(h)) return "R"; if (/unit\/\d+\/(write)/.test(h)) return "W"; if (/unit\/\d+\/(speak)/.test(h)) return "S"; return "G"; }
function skTag(x){ const k=skOf(x); const [n,c]=SKC[k]; return `<i class="skt" style="--c:${c}">${n}</i>`; }
function todayTasks(){
  const t=todayRec(); const tasks=[]; const dayN = daysBetween(st.profile.startDate||ymd(), ymd());
  const due=SRS.due().length, fresh=SRS.fresh().length;
  if (Object.keys(st.cards).length) tasks.push({ic:"cards",title:"Ôn tập từ vựng",sub: due+fresh ? `${due} thẻ đến hạn · ${fresh} từ mới` : "Không còn thẻ nào hôm nay", href:"/review", done: t.reviewed>0 && due===0});
  const cu=currentUnit();
  if (cu){
    const todo = PARTS.filter(([p])=>unitState(cu.id)[p]==null);
    const doneToday = PARTS.filter(([p])=>t.parts.includes(cu.id+":"+p));
    doneToday.forEach(([p,l])=>tasks.push({ic:"book",title:`Bài ${cu.id} · ${l}`,sub:cu.title,href:`/unit/${cu.id}/${p}`,done:true}));
    const want = Math.max(0, (st.profile.goalMin>=90?2:1) - doneToday.length);
    todo.slice(0,want).forEach(([p,l])=>tasks.push({ic:"book",title:`Bài ${cu.id} · ${l}`,sub:cu.title,href:`/unit/${cu.id}/${p}`,done:false}));
  }
  if ((st.profile.goals||[]).includes("travel")){ const cats=Object.keys(TRAVEL); const c=cats[dayN%cats.length]; tasks.push({ic:"plane",title:`Du lịch: ${c}`,sub:"Mẫu câu cho chuyến đi sắp tới",href:`/travel/${dayN%cats.length}`,done:t.extras.includes("travel")}); }
  const pool = dailyWordPool(); const gl=st.profile.goals||[];
  const useMM = window.VOCAB && !gl.includes("work") && !gl.includes("exam") && !t.extras.includes("words");
  if (useMM){ const mt=VOCAB.next();
    tasks.push({ic:"grid",title:`Từ vựng có hình: ${mt.name}`,sub:`${mt.world.name} · học bằng thẻ hình và sơ đồ`,href:`/mindmap/${mt.id}/learn`,done:t.extras.includes("mm")}); }
  else if (pool.length || t.extras.includes("words")) tasks.push({ic:"grid",title:"Từ vựng ngành & chủ đề: 5 từ mới",sub:st.industries.map(indName).slice(0,2).join(", ")+(st.industries.length>2?"…":""),href:"/daily-words",done:t.extras.includes("words")});
  const mist=Object.keys(st.mistakes).length;
  if (mist>=3 || t.extras.includes("practice")) tasks.push({ic:"repeat",title:"Luyện lại lỗi sai",sub:`${mist} câu trong sổ lỗi sai`,href:"/practice",done:t.extras.includes("practice")});
  if (dayN%2===0 || t.extras.includes("read")){ const lv=(cu&&cu.id>12)||!cu?["B1","B2"]:["A2","B1"]; const L=window.LIBRARY||[]; const next=L.find(r=>st.library[r.id]==null&&lv.includes(r.level))||L.find(r=>st.library[r.id]==null)||L[dayN%(L.length||1)];
    if (!next) tasks.push({ic:"book",title:"Đọc 1 bài trong Thư viện",sub:"Truyện ngắn · bản tin · tạp chí",href:"/library",done:t.extras.includes("read")}); else tasks.push({ic:"book",title:`Đọc: ${next.title}`,sub:`${LT(next.type)[0]} · ${next.level}`,href:`/read/${next.id}`,done:t.extras.includes("read")}); }
  const lastT=(st.tests||[]).filter(x=>x.type==="4skill").slice(-1)[0]; const weak=lastT?["L","R","W","S"].filter(k=>lastT[k]!=null).sort((a,b)=>lastT[a]-lastT[b])[0]:null;
  if (weak==="L"||dayN%3===0||t.extras.includes("dict")) tasks.push({ic:"ear",title:"Nghe chép chính tả 8 câu",sub:"Luyện tai, chấm từng từ",href:"/dictation",done:t.extras.includes("dict")});
  if (weak==="W"||dayN%3===1||t.extras.includes("write")) tasks.push({ic:"pen",title:"Viết một đoạn ngắn có chấm điểm",sub:"Chọn đề hợp trình độ",href:"/write",done:t.extras.includes("write")});
  const s = SOUNDS[dayN % SOUNDS.length];
  tasks.push({ic:"sound",title:`Âm của ngày: /${s[0]}/`,sub:s[2],href:`/sounds/${dayN % SOUNDS.length}`,done:t.extras.includes("sound")});
  const rot = dayN % 7;
  if (!cu || rot===6){ const tp = Math.floor(dayN/7)%TOPICS.length; tasks.push({ic:"timer",title:"Fluency Lab: nói 2 phút",sub:TOPICS[tp].t,href:`/topic/${tp}`,done:t.extras.includes("fluency")}); }
  else if (rot%2===1){ const d=DIALOGUES[Math.floor(dayN/2)%DIALOGUES.length]; tasks.push({ic:"chat",title:`Hội thoại: ${d.title}`,sub:d.scene,href:`/dialog/${d.id}`,done:t.extras.includes("dialog")}); }
  else if (!(st.profile.goals||[]).includes("travel")) { const cats=Object.keys(TRAVEL); const c=cats[dayN%cats.length]; tasks.push({ic:"plane",title:`Du lịch: ${c}`,sub:"Nghe và nói 5–8 mẫu câu",href:`/travel/${dayN%cats.length}`,done:t.extras.includes("travel")}); }
  const cap = st.profile.goalMin<=10?3 : st.profile.goalMin<=20?4 : st.profile.goalMin<=30?5 : 99;
  if (tasks.length>cap){ const dn=tasks.filter(x=>x.done).length; let room=Math.max(0,cap-dn); return tasks.filter(x=>x.done||(room-->0)); }
  return tasks;
}
function dailyWordPool(){
  const ind=allDecks().filter(d=>d.group==="ind"&&st.industries.includes(d.ind)).flatMap(d=>d.rows.map(r=>[r[0],d.name]));
  const life=allDecks().filter(d=>d.group==="life"&&(st.interests.length?st.interests.includes(d.id):true)).flatMap(d=>d.rows.map(r=>[r[0],d.name]));
  return [...ind,...life].filter(([w])=>!st.cards[w.toLowerCase()]);
}
route(/^\/daily-words$/, ()=>{
  const all=dailyWordPool(); const ind=all.filter(([,d])=>allDecks().some(x=>x.group==="ind"&&x.name===d));
  const pick=[...shuffle(ind).slice(0,3)]; const rest=shuffle(all.filter(x=>!pick.includes(x))).slice(0,5-pick.length); const chosen=[...pick,...rest];
  chosen.forEach(([w,d])=>SRS.add(w,d,false)); const t=todayRec(); if(!t.extras.includes("words")) t.extras.push("words"); save();
  if (!chosen.length){ toast("Bạn đã thêm hết từ của các ngành đã chọn"); return go("/vocab"); }
  session(chosen.map(([w])=>st.cards[w.toLowerCase()]));
});
route(/^\/$/, ()=>{
  const v=view(); const t=todayRec(); const cu=currentUnit(); const dayN=daysBetween(st.profile.startDate||ymd(),ymd())+1;
  const tasks=todayTasks(); const doneN=tasks.filter(x=>x.done).length;
  const ph = PHASES.find(p=>p.units? (cu && cu.id>=p.units[0]&&cu.id<=p.units[1]) : !cu) || PHASES[3];
  v.innerHTML = `
  ${(()=>{ const g=Fun.greeting(); const L=Fun.level(st.xp); const goal=Fun.goalXP(); const xpPct=Math.min(100,Math.round(t.xp/goal*100));
    const first=tasks.find(x=>!x.done);
    return `<section class="hero blk c-sand reveal">
    <div class="hero-flex">
      <div style="flex:1;min-width:0"><div class="eyebrow">Ngày ${dayN} · ${esc(ph.name)} · ${esc(ph.level)}</div>
      <h1 class="display greet" style="margin-top:12px">${esc(g.title)}</h1>
      <p class="sub">${esc(g.sub)}</p>
      <div class="row wrap" style="margin-top:20px;gap:10px">
        ${g.cta||!first?`<a class="btn primary lg" href="#/quick">${ic("bolt")} Học nhanh 3 phút</a>`:`<a class="btn primary lg" href="#${first.href}">${ic("play")} ${esc(first.title)}</a><a class="btn lg" href="#/quick">${ic("bolt")} 3 phút</a>`}
        <a class="btn lg" href="#/chat">${ic("chat")} Trò chuyện</a></div></div>
      <div class="hero-m">${Fun.mascot(g.mood,150,"float")}</div>
    </div></section>
  <section class="grid g3 dash reveal" style="margin-top:14px">
    <div class="glass card dash-c"><div class="ring sm" id="goalRing"><span></span></div><div><b>Thời gian học</b><span class="muted small">Mục tiêu ${st.profile.goalMin} phút/ngày</span></div></div>
    <div class="glass card dash-c col"><div class="row between"><b>${t.xp} / ${goal} XP</b><span class="badge ${xpPct>=100?"green":""}">${xpPct>=100?`Vượt ${Math.round(t.xp/goal*100)}%`:"Chỉ tiêu hôm nay"}</span></div><div class="bar big"><i style="width:${xpPct}%"></i></div><span class="muted small">${xpPct>=100?"Tuyệt! Mọi XP thêm là điểm cộng.":`Còn ${goal-t.xp} XP để đạt chỉ tiêu`}</span></div>
    <a class="glass card dash-c col" href="#/badges"><div class="row between"><b>Cấp ${L.lv} · ${esc(Fun.title(L.lv))}</b><span class="badge">${st.streak.count} ngày ${st.shields?`· ${st.shields} khiên`:""}</span></div><div class="bar big"><i style="width:${L.pct}%"></i></div><span class="muted small">${L.cur}/${L.next} XP lên cấp ${L.lv+1} · ${Object.keys(st.badges||{}).length}/${Fun.BADGES.length} huy hiệu</span></a>
  </section>`; })()}
  <section class="section">
    <div class="section-head reveal" id="tourPlan"><h2>Kế hoạch hôm nay</h2><span class="muted small">${doneN}/${tasks.length} xong</span></div>
    <div class="glass reveal" style="padding:6px">${tasks.map(x=>`<a class="task ${x.done?"done":""}" href="#${x.href}"><span class="check"></span><span class="tile-ic ${blk(tasks.indexOf(x))}">${ic3(x.ic)}</span><span class="t"><b>${esc(x.title)}</b><span>${skTag(x)}${esc(x.sub)}</span></span><span class="go">${ic("chev",'width="18" height="18"')}</span></a>`).join("")}</div>
  </section>
  ${cu?`<section class="section"><div class="section-head reveal"><h2>Đang học</h2><a href="#/path" class="small">Xem lộ trình</a></div>
    <a class="tile blk c-olive-d reveal" href="#/unit/${cu.id}" style="padding:26px">
      <div class="row between"><span class="badge blue">Bài ${cu.id} · ${cu.level}</span><span class="muted small">${unitPct(cu.id)}%</span></div>
      <h3 style="font-size:26px;margin-top:14px">${esc(cu.title)}</h3><p style="font-size:15px">${esc(cu.vi)}</p>
      <div class="bar"><i style="width:${unitPct(cu.id)}%"></i></div></a></section>`:""}
  ${App.plan30Card?App.plan30Card():""}${App.weeklyCard?App.weeklyCard():""}${App.dailyPhrase?App.dailyPhrase():""}${window.Game?Game.questCard():""}${App.featureStrip?App.featureStrip("Có gì hay hôm nay"):""}${window.Game?Game.homeCard():""}
  <details class="more-today reveal"><summary><span>Xem thêm</span><small>Giải đấu, đo trình độ, cài app, đồng bộ</small></summary><div>${App.leagueCard?App.leagueCard():""}
  ${App.installCard?App.installCard():""}
  ${window.Cloud&&Cloud.enabled&&!Cloud.user?`<a class="glass task reveal" href="#/account" style="margin-top:14px"><span class="tile-ic blk c-olive-d">${ic3("user")}</span><span class="t"><b>Đăng nhập để giữ tiến độ</b><span>Học tiếp trên điện thoại, máy tính bảng hay máy tính mà không phải bắt đầu lại</span></span><span class="go">${ic("chev",'width="18" height="18"')}</span></a>`:""}
  ${(()=>{ const lt=(st.tests||[]).filter(x=>x.type==="4skill").slice(-1)[0]; const ago=lt?Math.round((Date.now()-lt.t)/DAY):null;
    return !lt ? `<a class="glass task reveal" href="#/test" style="margin-top:14px"><span class="tile-ic blk c-terra">${ic3("check")}</span><span class="t"><b>Đo trình độ 4 kỹ năng</b><span>10–12 phút · Biết chính xác mình đang ở đâu để học đúng chỗ</span></span><span class="go">${ic("chev",'width="18" height="18"')}</span></a>`
      : ago>=14 ? `<a class="glass task reveal" href="#/test" style="margin-top:14px"><span class="tile-ic blk c-terra">${ic3("star")}</span><span class="t"><b>Đã ${ago} ngày từ lần đo trước</b><span>Kiểm tra lại để xem bạn tiến bộ bao nhiêu (lần trước: ${App.lvName(lt.overall)})</span></span><span class="go">${ic("chev",'width="18" height="18"')}</span></a>` : ""; })()}
  <section class="section"><a class="train-cta reveal" href="#/train"><div><b>Muốn luyện thêm?</b><span>Tất cả bài luyện Nghe, Nói, Đọc, Viết, Từ vựng được xếp gọn theo kỹ năng</span></div><div class="dots4"><i style="--c:#5B7FA6"></i><i style="--c:#5E8A5A"></i><i style="--c:#B8654A"></i><i style="--c:#8C6BA8"></i><i style="--c:#6B7152"></i></div>${ic("chev",'width="20" height="20"')}</a></section></div></details>`;
  updateRing($("#goalRing")); window.Game&&Game.bindQuests(v); if(App.tour) setTimeout(App.tour,900);
});

/* ======================= PATH ======================= */
route(/^\/path$/, ()=>{
  const v=view(); const cu=currentUnit();
  v.innerHTML = `<div class="reveal"><div class="eyebrow">Lộ trình 12 tháng</div><h1 class="display" style="font-size:clamp(34px,6vw,60px);margin-top:8px">Từng bước, <span class="hl">mỗi ngày.</span></h1>
    <a class="rm-cta" href="#/roadmap">🗺️ <b>Xem bản đồ A1 → B2</b><small>Bài học, từ vựng, bài đọc và hội thoại trên một con đường</small></a><p class="sub">Mỗi bài gồm 7 phần: từ vựng, ngữ pháp, bài tập 3 cấp độ, đọc, nghe, nói, viết. Nhịp khuyến nghị: 1 bài mỗi tuần.</p>
    <div class="glass story-note"><span style="font-size:28px">📖</span><div><b>Câu chuyện xuyên suốt khoá học</b><p class="small" style="margin:4px 0 0">Các bài đọc và hội thoại kể về Minh, trưởng nhóm ở công ty nội thất Golden Wood bán hàng online cho khách nước ngoài. Ngữ pháp và mẫu câu dùng được cho mọi nghề: bạn làm văn phòng, đi học hay kinh doanh đều học được. Phần viết luôn cho phép bạn viết về chính cuộc sống của mình.</p></div></div></div>
  ${PHASES.map(ph=>`<section class="phase">
    <div class="phase-head reveal"><h3>Giai đoạn ${ph.n}: ${esc(ph.name)}</h3><span class="badge blue">${ph.months}</span><span class="badge">${ph.level}</span></div>
    <p class="muted small reveal" style="margin:-4px 0 12px">${esc(ph.goal)}</p>
    ${ph.units? `<div class="glass reveal" style="padding:6px">${UNITS.filter(u=>u.id>=ph.units[0]&&u.id<=ph.units[1]).map(u=>{
      const done=unitDone(u.id), cur=cu&&cu.id===u.id, lock=!isUnlocked(u.id);
      return `<div class="unit ${done?"complete":""} ${cur?"current":""}" data-u="${u.id}" ${lock?'data-lock="1"':""} style="${lock?"opacity:.55":""}">
        <div class="num blk ${done?"c-olive":cur?"c-terra":lock?"c-beige":"c-sand"}">${done?ic("check",'width="22" height="22"'):lock?ic("lock",'width="18" height="18"'):u.id}</div>
        <div class="info"><b>${esc(u.title)}</b><span class="muted small">${esc(u.vi)} · ${u.level}</span><div class="bar"><i style="width:${unitPct(u.id)}%"></i></div></div>
        <span class="muted">${ic("chev",'width="18" height="18"')}</span></div>`;}).join("")}</div>`
     : `<a class="tile blk c-umber reveal" href="#/fluency"><div class="row between"><div><h4>Fluency Lab · 24 chủ đề</h4><p>Mỗi tuần một chủ đề nói tự do 2 phút, cộng hội thoại nhập vai và ôn flashcard hằng ngày.</p></div>${ic("chev",'width="20" height="20"')}</div></a>`}
  </section>`).join("")}`;
  $$(".unit",v).forEach(el=>{ el.tabIndex=0; el.setAttribute("role","link"); el.onkeydown=e=>{ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); el.click(); } }; });
  $$(".unit",v).forEach(el=>el.onclick=()=>{ if(el.dataset.lock){ toast(`Hoàn thành Bài ${cu?cu.id:""} để mở bài này`); return;} go("/unit/"+el.dataset.u); });
});

/* ======================= UNIT ======================= */
route(/^\/unit\/(\d+)(?:\/(\w+))?$/, (id,part)=>{
  const u=UNITS.find(x=>x.id==id); if(!u) return go("/path");
  part = part || (nextPart(u)||PARTS[0])[0];
  const v=view();
  v.innerHTML = `${backLink("/path","Lộ trình")}
   <div class="reveal"><div class="eyebrow">Bài ${u.id} · ${u.level}</div><h1 style="font-size:clamp(28px,5vw,44px);font-weight:800;margin-top:6px">${esc(u.title)}</h1><p class="sub" style="margin-top:4px">${esc(u.vi)}</p></div>
   <div class="seg glass reveal" id="parts" style="margin:18px 0" role="tablist">${PARTS.map(([p,l])=>`<button role="tab" aria-selected="${p===part}" data-p="${p}" class="${p===part?"on":""}">${l}${unitState(u.id)[p]!=null?'<span class="dot"></span>':""}</button>`).join("")}<button role="tab" data-p="test" class="${part==="test"?"on":""}">Kiểm tra${unitState(u.id).test!=null?'<span class="dot"></span>':""}</button></div>
   <div id="pane"></div>`;
  const seg=$("#parts"); requestAnimationFrame(()=>{ segLens(seg); const on=$("button.on",seg); on&&on.scrollIntoView({inline:"center",block:"nearest"}); });
  $$("button",seg).forEach(b=>b.onclick=()=>{ history.replaceState(null,"",`#/unit/${u.id}/${b.dataset.p}`); $$("button",seg).forEach(x=>x.classList.toggle("on",x===b)); segLens(seg); pane(u,b.dataset.p); });
  pane(u,part);
});
function afterPart(u, part){
  const np = nextPart(u);
  return np ? `<a class="btn primary" href="#/unit/${u.id}/${np[0]}">Tiếp: ${np[1]} ${ic("chev",'width="16" height="16"')}</a>`
            : (unitState(u.id).test==null?`<a class="btn primary" href="#/unit/${u.id}/test">Làm bài kiểm tra cuối bài</a>`:`<a class="btn primary" href="#/">Về trang Hôm nay</a>`);
}
function pane(u, part){
  const p=$("#pane"); p.innerHTML=""; p.className="view";
  ({vocab:paneVocab,grammar:paneGrammar,ex:paneEx,read:paneRead,listen:paneListen,speak:paneSpeak,write:paneWrite,test:paneTest}[part]||paneVocab)(p,u);
  reveal(p);
}
function refreshDots(u){ $$("#parts button").forEach(b=>{ if(unitState(u.id)[b.dataset.p]!=null && !$(".dot",b)) b.insertAdjacentHTML("beforeend",'<span class="dot"></span>'); }); }

/* --- vocab --- */
function paneVocab(p,u){
  const words=u.vocab.map(s=>{const [w,ipa,vi,ex]=s.split("|");return {w,ipa,vi,ex};}); let i=0;
  function card(){
    const x=words[i];
    p.innerHTML=`<div class="progress-dots" style="max-width:560px;margin:0 auto 16px">${words.map((_,k)=>`<i class="${k<i?"ok":k===i?"cur":""}"></i>`).join("")}</div>
     <div class="glass card" style="max-width:640px;margin:0 auto;text-align:center;padding:30px 22px">
      <div><div><div class="word" style="font-size:clamp(32px,6vw,48px);font-weight:800;letter-spacing:-.03em">${esc(x.w)}</div>
      <div class="ipa" style="font-size:20px;color:var(--accent2);margin-top:4px">/${esc(x.ipa)}/</div></div></div>
      <div class="row" style="justify-content:center;margin-top:12px">${speakBtn(x.w,"btn")}<button class="btn" data-say="${esc(x.w)}" data-slow>${ic("turtle")}</button></div>
      <div style="font-size:22px;font-weight:700;margin-top:18px">${esc(x.vi)}</div>
      <div class="row" style="justify-content:center;gap:8px;margin-top:10px"><span style="color:var(--ink2);font-size:17px">${esc(x.ex)}</span>${speakBtn(x.ex)}</div>
      <hr class="sep"><div class="small muted" style="margin-bottom:8px">Nói câu ví dụ để luyện phát âm</div><div id="sbv" style="text-align:left"></div>
      <div class="row between" style="margin-top:18px"><button class="btn" id="prev" ${i===0?"disabled":""}>${ic("back",'width="16" height="16"')} Trước</button><button class="btn primary" id="nx">${i<words.length-1?"Từ tiếp theo":"Kiểm tra nhanh"} ${ic("chev",'width="16" height="16"')}</button></div>
     </div>`;
    speakBlock($("#sbv",p), x.ex);
    if (st.settings.autoplay) setTimeout(()=>Speech.speak(x.w),250);
    $("#prev",p).onclick=()=>{i--;card();};
    $("#nx",p).onclick=()=>{ if(i<words.length-1){i++;card();} else quiz(); };
  }
  function quiz(){
    const qs=shuffle(words).slice(0,8); let k=0, ok=0; Fun.sessionStart();
    function q(){
      const x=qs[k]; const opts=shuffle([x.vi,...shuffle(words.filter(y=>y!==x)).slice(0,3).map(y=>y.vi)]);
      p.innerHTML=`<div class="glass card" style="max-width:640px;margin:0 auto">
        <div class="progress-dots">${qs.map((_,j)=>`<i class="${j<k?"ok":j===k?"cur":""}"></i>`).join("")}</div>
        <p class="muted small" style="margin-top:16px">Chọn nghĩa đúng</p>
        <div class="row"><div class="q" style="font-size:28px">${esc(x.w)}</div>${speakBtn(x.w)}</div>
        <div class="opts">${opts.map(o=>`<button class="opt">${esc(o)}</button>`).join("")}</div></div>`;
      Speech.speak(x.w);
      $$(".opt",p).forEach(b=>b.onclick=()=>{ const r=b.textContent===x.vi; if(r){ok++; addXP(3); Fun.sfx("right");} else Fun.sfx("wrong"); b.classList.add(r?"right":"wrong"); if(!r) $$(".opt",p).find(o=>o.textContent===x.vi).classList.add("right"); $$(".opt",p).forEach(o=>o.disabled=true);
        setTimeout(()=>{ k++; k<qs.length?q():end(); }, r?550:1300); });
    }
    function end(){
      const sc=Math.round(ok/qs.length*100); let added=0; words.forEach(w=>{ if(SRS.add(w.w,"Bài "+u.id,true)) added++; });
      completePart(u.id,"vocab",sc); refreshDots(u);
      p.innerHTML=scoreCard(sc,`<p class="muted small">${ok}/${qs.length} câu đúng · ${added} từ đã vào lịch ôn tập, app sẽ nhắc đúng lúc bạn sắp quên.</p>
        <div class="row wrap" style="justify-content:center;margin-top:16px"><button class="btn" id="again">Học lại</button>${afterPart(u,"vocab")}</div>`,"Từ vựng · Bài "+u.id);
      $("#again",p).onclick=()=>{i=0;card();};
    }
    q();
  }
  card();
}

/* --- grammar --- */
function paneGrammar(p,u){
  const g=u.grammar;
  p.innerHTML=`<div class="grid g2 sm1">
    <div class="glass card reveal"><div class="eyebrow">Ngữ pháp</div><h3 style="font-size:22px;margin:8px 0 12px">${esc(g.title)}</h3><div class="gram">${g.explain}</div></div>
    <div class="glass card reveal"><div class="eyebrow">Ví dụ</div><div style="margin-top:8px">${g.examples.map(e=>{const [en,vi]=e.split("|");return `<div class="ex-line">${speakBtn(en)}<div><b>${esc(en)}</b><div class="muted small">${esc(vi)}</div></div></div>`;}).join("")}</div></div>
  </div>
  <div class="glass card reveal" style="margin-top:14px"><div class="eyebrow">Thử nhanh</div><div id="mini" style="margin-top:10px"></div></div>
  <div class="row wrap reveal" style="margin-top:16px"><button class="btn primary" id="got">${ic("check",'width="18" height="18"')} Đã hiểu</button>${afterPart(u,"grammar")}</div>`;
  const q=u.ex[0]; const mini=$("#mini",p);
  mini.innerHTML=`<div class="q">${esc(q.q)}</div><div class="opts">${q.o.map((o,k)=>`<button class="opt" data-k="${k}">${esc(o)}</button>`).join("")}</div>`;
  $$(".opt",mini).forEach(b=>b.onclick=()=>{ const r=+b.dataset.k===q.a; b.classList.add(r?"right":"wrong"); $$(".opt",mini)[q.a].classList.add("right"); });
  $("#got",p).onclick=()=>{ completePart(u.id,"grammar"); refreshDots(u); toast("Đã lưu"); $("#got",p).disabled=true; };
}

/* --- exercise runner (shared by unit exercises, unit test, mistake review) --- */
const LV={1:["Dễ","l1"],2:["Trung bình","l2"],3:["Khó","l3"]};
const TY={mcq:"Chọn đáp án đúng",fill:"Điền vào chỗ trống",order:"Sắp xếp thành câu đúng",tr:"Dịch sang tiếng Anh",fix:"Tìm và sửa lỗi sai — viết lại cả câu"};
function recordResult(item, right){
  if (item.uid==null) return;
  const key=item.uid+":"+item.idx; const m=st.mistakes[key];
  if (!right){ st.mistakes[key]={uid:item.uid,idx:item.idx,n:(m?m.n:0)+1,t:Date.now(),ok:0}; }
  else if (m){ m.ok++; if (m.ok>=2){ delete st.mistakes[key]; st.flags.fixed=(st.flags.fixed||0)+1; } }
  save();
}
function exRunner(p, items, opts={}){
  let i=0, ok=0, combo=0; const res=[]; Fun.sessionStart();
  function show(){
    const it=items[i], q=it.q;
    p.innerHTML=`<div class="glass card" style="max-width:720px;margin:0 auto">
      ${opts.title?`<div class="eyebrow" style="margin-bottom:10px">${esc(opts.title)}</div>`:""}
      <div class="progress-dots" role="progressbar" aria-valuemin="0" aria-valuemax="${items.length}" aria-valuenow="${i}">${items.map((_,k)=>`<i class="${k<i?(res[k]?"ok":"no"):k===i?"cur":""}"></i>`).join("")}</div>
      <div class="row between" style="margin-top:16px"><span class="lvl ${LV[q.lv||1][1]}">${LV[q.lv||1][0]}${it.uid&&opts.showUnit?` · Bài ${it.uid}`:""}</span><span class="muted small">${i+1}/${items.length}</span></div>
      <p class="muted small" style="margin:6px 0 4px">${TY[q.t]}</p><div id="qb"></div><div id="fb" aria-live="polite"></div></div>`;
    const qb=$("#qb",p), fb=$("#fb",p);
    const next=()=>{ i++; i<items.length?show():finish(); };
    const nextBtn=()=>`<div class="row" style="margin-top:12px">${q.t!=="mcq"?speakBtn((Array.isArray(q.a)?q.a[0]:q.a),"btn sm"," Nghe đáp án"):""}<button class="btn primary" id="nx">Tiếp ${ic("chev",'width="16" height="16"')}</button></div>`;
    const bindNext=()=>{ const b=$("#nx",p); b.onclick=next; b.focus({preventScroll:true}); };
    const mark=r=>{ res[i]=r; recordResult(it,r);
      if(r){ ok++; combo++; addXP(10); Fun.sfx("right"); Fun.buzz(15);
        if(combo>=3 && combo%2===1){ addXP(5); Fun.sfx("combo"); setTimeout(()=>{ const fb=$("#fb",p); fb&&fb.insertAdjacentHTML("afterbegin",`<div class="combo">Combo x${combo} · +5 XP</div>`); },30); } }
      else { combo=0; Fun.sfx("wrong"); Fun.buzz([40,30,40]); }
      setTimeout(()=>{ const f=$("#fb .feedback",p); if(f && !$(".mascot",f)) f.insertAdjacentHTML("afterbegin",Fun.mascot(r?(combo>=3?"cheer":"happy"):"think",44,"fb-m")); },0); };
    if (q.t==="mcq"){
      qb.innerHTML=`<div class="q">${esc(q.q)}</div><div class="opts">${q.o.map((o,k)=>`<button class="opt" data-k="${k}"><span class="kbd" style="margin-right:8px">${k+1}</span>${esc(o)}</button>`).join("")}</div>`;
      const pick=b=>{ if(b.disabled) return; const r=+b.dataset.k===q.a; mark(r); b.classList.add(r?"right":"wrong"); $$(".opt",qb)[q.a].classList.add("right"); $$(".opt",qb).forEach(o=>o.disabled=true);
        fb.innerHTML=`<div class="feedback ${r?"ok":"no"}">${r?"Chính xác!":"Chưa đúng. Đáp án: <b>"+esc(q.o[q.a])+"</b>"}${q.why?`<div class="small" style="margin-top:6px">${q.why}</div>`:""}</div>`+nextBtn(); bindNext(); if(q.q.includes("___")) Speech.speak(q.q.replace("___",q.o[q.a])); };
      $$(".opt",qb).forEach(b=>b.onclick=()=>pick(b));
      p.onkeydown=e=>{ const k=+e.key; if(k>=1&&k<=q.o.length&&!$(".opt[disabled]",qb)) pick($$(".opt",qb)[k-1]); };
    } else if (q.t==="order"){
      p.onkeydown=null;
      const target=q.a.split(" "); let pool=shuffle(target.map((w,k)=>({w,k}))); if(pool.map(x=>x.w).join(" ")===q.a && pool.length>2) pool=[...pool.slice(1),pool[0]]; const built=[];
      qb.innerHTML=`<div class="chipset" id="built" aria-label="Câu của bạn"></div><div class="chipset" id="pool" style="border-style:solid;margin-top:10px"></div><button class="btn primary" id="ck" style="margin-top:12px">Kiểm tra</button>`;
      const draw=()=>{ $("#built",qb).innerHTML=built.map((x,j)=>`<button class="wchip" data-j="${j}">${esc(x.w)}</button>`).join("")||'<span class="muted small" style="padding:8px">Chạm vào từ bên dưới để ghép câu</span>';
        $("#pool",qb).innerHTML=pool.map((x,j)=>`<button class="wchip" data-j="${j}">${esc(x.w)}</button>`).join("");
        $$("#built .wchip",qb).forEach(c=>c.onclick=()=>{ pool.push(built.splice(+c.dataset.j,1)[0]); draw(); });
        $$("#pool .wchip",qb).forEach(c=>c.onclick=()=>{ built.push(pool.splice(+c.dataset.j,1)[0]); draw(); }); };
      draw();
      $("#ck",qb).onclick=()=>{ if(!built.length) return; const s=built.map(x=>x.w).join(" "); const r=Speech.norm(s)===Speech.norm(q.a); mark(r); $("#ck",qb).remove();
        fb.innerHTML=`<div class="feedback ${r?"ok":"no"}">${r?"Chính xác!":"Câu đúng: <b>"+esc(q.a)+"</b>"}</div>`+nextBtn(); bindNext(); Speech.speak(q.a); };
    } else {
      p.onkeydown=null;
      qb.innerHTML=`<div class="q">${esc(q.q)}</div><input class="input" id="ans" style="margin-top:14px" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Câu trả lời" placeholder="${q.t==="fill"?"Từ cần điền…":"Viết câu tiếng Anh…"}"><button class="btn primary" id="ck" style="margin-top:12px">Kiểm tra</button>`;
      const inp=$("#ans",qb); inp.focus({preventScroll:true}); inp.onkeydown=e=>{ if(e.key==="Enter"){ e.preventDefault(); $("#ck",qb)&&$("#ck",qb).click(); } };
      $("#ck",qb).onclick=()=>{ if(!inp.value.trim()) return; const c=checkText(inp.value,q.a); mark(!!(c.ok||c.near)); $("#ck",qb).remove(); inp.disabled=true;
        const full = q.t==="fill" ? q.q.replace("___",q.a[0]).replace(/\s*\(.*?\)/,"") : q.a[0];
        fb.innerHTML = c.ok?`<div class="feedback ok">Chính xác! ${c.note||""}</div>` : c.near?`<div class="feedback near">Gần đúng — chú ý chính tả: ${diffHTML(inp.value,c.ans)}</div>` : `<div class="feedback no">Chưa đúng. Đáp án gợi ý: <b>${esc(q.a[0])}</b>${q.t!=="fill"?`<div class="small" style="margin-top:6px">So sánh: ${diffHTML(inp.value,c.ans)}</div>`:""}${q.a.length>1&&q.t!=="fill"?`<div class="small muted" style="margin-top:6px">Cách khác: ${q.a.slice(1,3).map(esc).join(" · ")}</div>`:""}</div>`;
        fb.insertAdjacentHTML("beforeend",nextBtn()); bindNext(); Speech.speak(full); };
    }
  }
  function finish(){ p.onkeydown=null; const sc=Math.round(ok/items.length*100); opts.onEnd && opts.onEnd(sc,res,items); }
  show();
}
function scoreCard(sc, html, title){ return Fun.result(sc, html, title); }

/* --- unit exercises (easy → hard) --- */
function paneEx(p,u){
  const items=u.ex.map((q,idx)=>({q,uid:u.id,idx})).sort((a,b)=>a.q.lv-b.q.lv);
  exRunner(p, items, {onEnd:(sc,res,list)=>{
    completePart(u.id,"ex",sc); refreshDots(u);
    const byLv=[1,2,3].map(l=>{ const idx=list.map((x,k)=>x.q.lv===l?k:-1).filter(k=>k>=0); return `${LV[l][0]}: ${idx.filter(k=>res[k]).length}/${idx.length}`; }).join(" · ");
    const wrong=res.filter(r=>!r).length;
    p.innerHTML=scoreCard(sc,`<p class="sub">${byLv}</p><p class="muted small">${sc<70?"Đọc lại phần Ngữ pháp rồi làm lại để chắc kiến thức.":"Tốt lắm! Kiến thức đã vững."}${wrong?` ${wrong} câu sai đã được lưu vào <b>Sổ lỗi sai</b> để ôn lại sau.`:""}</p>
      <div class="row wrap" style="justify-content:center;margin-top:16px"><button class="btn" id="again">${ic("repeat",'width="16" height="16"')} Làm lại</button>${afterPart(u,"ex")}</div>`);
    $("#again",p).onclick=()=>paneEx(p,u);
  }});
}

/* --- unit test: vocabulary + mixed exercises (optional, not required to finish a unit) --- */
function paneTest(p,u){
  const words=u.vocab.map(s=>s.split("|"));
  const vocabQs=shuffle(words).slice(0,5).map(([w,,vi])=>({q:{t:"mcq",lv:1,q:`“${w}” nghĩa là gì?`,o:shuffle([vi,...shuffle(words.filter(x=>x[0]!==w)).slice(0,3).map(x=>x[2])]),a:null,_ans:vi},uid:null}));
  vocabQs.forEach(x=>x.q.a=x.q.o.indexOf(x.q._ans));
  const reverse=shuffle(words).slice(0,2).map(([w,,vi])=>({q:{t:"fill",lv:2,q:`Viết từ tiếng Anh có nghĩa: “${vi}”`,a:[w]},uid:null}));
  const exs=shuffle(u.ex.map((q,idx)=>({q,uid:u.id,idx}))).slice(0,5);
  const items=[...vocabQs,...reverse,...exs.sort((a,b)=>a.q.lv-b.q.lv)];
  p.innerHTML=`<div class="glass card" style="max-width:720px;margin:0 auto"><div class="eyebrow">Kiểm tra cuối bài</div><h3 style="font-size:22px;margin:8px 0">12 câu tổng hợp</h3>
    <p class="muted">Gồm nghĩa từ vựng, viết lại từ và bài tập ngữ pháp trộn ngẫu nhiên. Đạt từ 80% là bạn đã nắm chắc bài này.</p>
    ${unitState(u.id).test!=null?`<p class="small">Điểm cao nhất: <b>${unitState(u.id).test}%</b></p>`:""}<button class="btn primary lg" id="start" style="margin-top:8px">Bắt đầu</button></div>`;
  $("#start",p).onclick=()=>exRunner(p,items,{title:`Kiểm tra Bài ${u.id}`,onEnd:sc=>{
    const us=unitState(u.id); us.test=Math.max(us.test||0,sc); save(); if(sc>=80) confetti();
    p.innerHTML=scoreCard(sc,`<p class="sub">${sc>=80?"Bạn đã nắm chắc bài này.":sc>=60?"Khá ổn. Ôn lại các câu sai trong Sổ lỗi sai.":"Nên học lại phần Từ vựng và Ngữ pháp trước khi sang bài mới."}</p>
      <div class="row wrap" style="justify-content:center;margin-top:16px"><button class="btn" id="again">Làm lại</button><a class="btn primary" href="#/path">Về lộ trình</a></div>`);
    $("#again",p).onclick=()=>paneTest(p,u);
  }});
}

/* --- reading view (shared by units and the reading library) --- */
function readingView(p, r, opts={}){
  const tokHTML = s => s.split(/(\s+)/).map(t=>/^\s+$/.test(t)?t:`<span class="tok${lookup(t)?" known":""}">${esc(t)}</span>`).join("");
  const paras = r.text.split(/\n\s*\n|\n(?=[A-Z•0-9])/).map(x=>x.trim()).filter(Boolean);
  let sk=0; const paraHTML = paras.map(pp=>`<p>${pp.replace(/\b(Mr|Mrs|Ms|Dr|St)\.\s/g,"$1\u0002").replace(/([.!?:]["”]?)\s+(?=[A-Z"“0-9•])/g,"$1\u0001").split("\u0001").map(x=>x.replace(/\u0002/g,". ")).map(se=>`<span class="sent" data-s="${sk++}">${tokHTML(se)}</span>`).join(" ")}</p>`).join("");
  const words=(r.text.match(/[A-Za-z']+/g)||[]).length;
  p.innerHTML=`<div class="grid read-grid">
   <article class="glass card reveal"><div class="row between wrap"><div>${opts.kicker?`<div class="eyebrow">${opts.kicker}</div>`:""}<h3 style="font-family:var(--serif);font-size:28px;font-weight:700;letter-spacing:-.03em;margin-top:4px">${esc(r.title)}</h3><p class="small muted" style="margin:2px 0 0">${words} từ · khoảng ${Math.max(1,Math.round(words/120))} phút đọc</p></div>
     <div class="row wrap"><button class="btn sm" id="rd">${ic("speaker",'width="16" height="16"')} Đọc to</button><button class="btn sm" id="rds" aria-label="Đọc chậm">${ic("turtle",'width="16" height="16"')}</button><button class="btn sm" id="hide" aria-pressed="false">${ic("ear",'width="16" height="16"')} Nghe trước, ẩn chữ</button></div></div>
     <p class="small muted" style="margin:10px 0 14px">Chạm vào từ bất kỳ để xem nghĩa và nghe. Từ có gạch chấm có trong từ điển của app. Bấm “Đọc to” để nghe và đọc theo từng câu.</p>
     <div class="passage">${paraHTML}</div></article>
   <aside class="glass card reveal read-q"><div class="eyebrow">Câu hỏi đọc hiểu</div><div id="rq"></div></aside></div>`;
  $$(".tok",p).forEach(t=>t.onclick=()=>{ const b=t.getBoundingClientRect(); popWord(t.textContent,b.left+b.width/2,b.bottom); });
  let reading=false;
  async function readAll(slow){
    if (reading){ reading=false; Speech.stop(); return; } reading=true;
    const els=$$(".sent",p);
    for (const el of els){ if(!reading) break; els.forEach(e=>e.classList.remove("reading")); el.classList.add("reading"); el.scrollIntoView({block:"nearest",behavior:"smooth"}); await Speech.speak(el.textContent,{slow}); }
    els.forEach(e=>e.classList.remove("reading")); reading=false;
  }
  $("#rd",p).onclick=()=>readAll(false); $("#rds",p).onclick=()=>readAll(true);
  $("#hide",p).onclick=e=>{ const ps=$(".passage",p); const on=!ps.classList.contains("hidden-text"); ps.classList.toggle("hidden-text",on); e.currentTarget.setAttribute("aria-pressed",on); e.currentTarget.classList.toggle("primary",on); if(on&&!reading) readAll(false); };
  const rq=$("#rq",p); const ans=[];
  rq.innerHTML = r.qs.map((q,k)=>`<div style="margin-top:16px"><b>${k+1}. ${esc(q.q)}</b><div class="opts" data-q="${k}">${shuffle(q.o.map((o,j)=>[o,j])).map(([o,j])=>`<button class="opt" data-j="${j}">${esc(o)}</button>`).join("")}</div></div>`).join("") + `<div id="rres" aria-live="polite"></div>`;
  $$(".opts",rq).forEach(box=>{ const k=+box.dataset.q; $$(".opt",box).forEach(b=>b.onclick=()=>{ if(ans[k]!=null) return; const j=+b.dataset.j; ans[k]=j===r.qs[k].a; b.classList.add(ans[k]?"right":"wrong"); box.querySelector(`.opt[data-j="${r.qs[k].a}"]`).classList.add("right"); if(ans[k]) addXP(5);
    if (ans.filter(x=>x!=null).length===r.qs.length){ const okN=ans.filter(Boolean).length; const sc=Math.round(okN/r.qs.length*100);
      $("#rres",rq).innerHTML=`<div class="feedback ${sc>=67?"ok":"no"}">Bạn đúng ${okN}/${r.qs.length}. ${sc<67?"Đọc lại đoạn văn và chú ý các từ khóa trong câu hỏi.":"Đọc hiểu tốt!"}</div><div style="margin-top:12px">${opts.after?opts.after(sc):""}</div>`;
      opts.onDone && opts.onDone(sc); } }); });
}
function paneRead(p,u){ readingView(p,u.read,{kicker:"Bài "+u.id,onDone:sc=>{ completePart(u.id,"read",sc); refreshDots(u); },after:()=>afterPart(u,"read")}); }

/* --- listening: dictation + minimal pairs --- */
function paneListen(p,u){
  const items=u.listen; let i=0, total=0; Fun.sessionStart();
  function show(){
    const s=items[i];
    p.innerHTML=`<div class="glass card" style="max-width:720px;margin:0 auto">
      <div class="progress-dots">${items.map((_,k)=>`<i class="${k<i?"ok":k===i?"cur":""}"></i>`).join("")}<i></i><i></i></div>
      <p class="muted small" style="margin-top:16px">Nghe chép chính tả · Câu ${i+1}/${items.length}</p>
      <div class="row wrap" style="gap:10px;margin:10px 0 14px"><button class="btn primary" id="pl">${ic("play",'width="18" height="18"')} Nghe</button><button class="btn" id="ps">${ic("turtle")} Chậm</button><span class="muted small">Nghe bao nhiêu lần cũng được</span></div>
      <textarea class="input" id="dt" style="min-height:90px" placeholder="Gõ lại câu bạn nghe được…" autocapitalize="off" spellcheck="false"></textarea>
      <button class="btn primary" id="ck" style="margin-top:12px">Kiểm tra</button><div id="fb"></div></div>`;
    $("#pl",p).onclick=()=>Speech.speak(s); $("#ps",p).onclick=()=>Speech.speak(s,{slow:true});
    setTimeout(()=>Speech.speak(s),300);
    $("#ck",p).onclick=()=>{ const v=$("#dt",p).value; if(!v.trim()) return; const tw=Speech.words(s), al=Speech.align(tw,Speech.words(v)); const okN=al.ops.filter(o=>o.s==="ok").length; const sc=Math.round(okN/tw.length*100); total+=sc; addXP(Math.round(sc/20));
      $("#ck",p).remove(); $("#fb",p).innerHTML=`<div class="feedback ${sc>=90?"ok":sc>=60?"near":"no"}"><b>${sc}%</b> chính xác<div style="margin-top:8px">${diffHTML(v,s)}</div><div class="muted small" style="margin-top:6px">Đáp án: ${esc(s)}</div></div><button class="btn primary" id="nx" style="margin-top:12px">Tiếp ${ic("chev",'width="16" height="16"')}</button>`;
      $("#nx",p).onclick=()=>{ i++; i<items.length?show():pairs(); }; };
  }
  function pairs(){
    const set=shuffle(PAIRS).slice(0,4); let k=0, ok=0;
    function q(){
      const pr=set[k]; const pick=Math.random()<.5?0:1;
      p.innerHTML=`<div class="glass card" style="max-width:720px;margin:0 auto;text-align:center">
       <p class="muted small">Phân biệt âm · ${k+1}/${set.length} · ${esc(pr[2])}</p><div class="q">Bạn nghe thấy từ nào?</div>
       <button class="btn primary lg" id="pl" style="margin:18px 0">${ic("speaker")} Nghe</button>
       <div class="grid g2">${[0,1].map(j=>`<button class="opt" data-j="${j}" style="text-align:center;font-size:22px;font-weight:700">${pr[j]}</button>`).join("")}</div><div id="fb"></div></div>`;
      const play=()=>Speech.speak(pr[pick]); $("#pl",p).onclick=play; setTimeout(play,250);
      $$(".opt",p).forEach(b=>b.onclick=()=>{ const r=+b.dataset.j===pick; if(r)ok++; b.classList.add(r?"right":"wrong"); $$(".opt",p)[pick].classList.add("right"); $$(".opt",p).forEach(o=>o.disabled=true);
        $("#fb",p).innerHTML=`<div class="row" style="justify-content:center;margin-top:14px">${speakBtn(pr[0],"btn sm"," "+pr[0])}${speakBtn(pr[1],"btn sm"," "+pr[1])}<button class="btn primary sm" id="nx">Tiếp</button></div>`;
        $("#nx",p).onclick=()=>{ k++; k<set.length?q():end(ok/set.length); }; });
    }
    q();
  }
  function end(pairRate){
    const sc=Math.round((total/items.length)*.75 + pairRate*100*.25); completePart(u.id,"listen",sc); refreshDots(u);
    p.innerHTML=scoreCard(sc,`<p class="muted small">Mẹo: nghe lại câu sai 3 lần rồi nói đuổi theo (shadowing) để tai quen với nối âm.</p><div class="row wrap" style="justify-content:center;margin-top:14px"><button class="btn" id="again">Làm lại</button>${afterPart(u,"listen")}</div>`,"Luyện nghe · Bài "+u.id);
    $("#again",p).onclick=()=>paneListen(p,u);
  }
  show();
}

/* --- speaking --- */
function paneSpeak(p,u){
  const scores={};
  p.innerHTML=`<div class="glass card reveal"><div class="eyebrow">Shadowing & chấm điểm phát âm</div>
    <p class="muted small" style="margin:6px 0 0">Nghe mẫu → bấm micro → đọc to cả câu. Từ <span style="color:var(--good)">xanh</span> là đúng, <span style="color:var(--warn)">vàng</span> là chưa chuẩn, <span style="color:var(--bad)">đỏ</span> là bị bỏ sót. Chạm vào từ để nghe riêng.</p>
    ${!Speech.srOK?`<div class="notice" style="margin-top:12px">Trình duyệt này chưa hỗ trợ nhận dạng giọng nói, nên chưa chấm điểm tự động được. Hãy dùng Chrome (máy tính hoặc Android) hoặc Safari trên iPhone đã bật Siri.</div>`:""}</div>
    <div class="stack" style="margin-top:14px">${u.speak.map((s,k)=>`<div class="glass card reveal" id="sp${k}"></div>`).join("")}</div>
    <div class="row wrap reveal" style="margin-top:16px" id="spEnd"></div>`;
  u.speak.forEach((s,k)=>speakBlock($("#sp"+k,p), s, {onScore:sc=>{ scores[k]=Math.max(scores[k]||0,sc); check(); }}));
  function check(){ const n=Object.keys(scores).length; const avg=Math.round(Object.values(scores).reduce((a,b)=>a+b,0)/Math.max(1,n));
    $("#spEnd",p).innerHTML=`<span class="badge ${avg>=80?"green":avg>=60?"amber":""}">${n}/${u.speak.length} câu · Trung bình ${avg}</span>`+(n>=u.speak.length?afterPart(u,"speak"):"");
    if (n>=u.speak.length){ completePart(u.id,"speak",avg); refreshDots(u); } }
}

/* --- writing --- */
const COMMON = [
 [/\bi am agree\b/i,"Dùng “I agree”, không có “am”."],[/\bdiscuss about\b/i,"“discuss” không đi với “about”."],[/\b(can|must|should|will) to\b/i,"Sau can/must/should/will dùng động từ nguyên mẫu, không có “to”."],
 [/\bmore (better|cheaper|bigger|faster|easier)\b/i,"Không dùng “more” với so sánh hơn đã có -er."],[/\bdid(n't| not) \w+ed\b/i,"Sau did/didn't dùng động từ nguyên mẫu."],[/\b(he|she|it) (don't|have)\b/i,"Ngôi thứ ba số ít: doesn't / has."],
 [/\b(informations|furnitures|advices|equipments|feedbacks)\b/i,"Danh từ không đếm được, không thêm -s."],[/\bi very like\b/i,"Nói “I really like…” hoặc “I like … very much”."],[/\bpeople is\b/i,"“people” là số nhiều: people are."],
 [/\bmake a (meeting)\b/i,"Thường dùng “have / hold a meeting”."],[/\bin the (monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b/i,"Dùng “on Monday”, không dùng “in the”."],[/\bvery (excellent|perfect|amazing)\b/i,"Không dùng “very” với tính từ mang nghĩa tuyệt đối."]
];
function paneWrite(p,u){
  const w=u.write; const saved=st.writing[u.id]||"";
  p.innerHTML=`<div class="grid" style="grid-template-columns:minmax(0,1.4fr) minmax(0,1fr)" id="wg">
   <div class="glass card reveal"><div class="eyebrow">Đề bài</div><p style="font-size:17px;margin:8px 0 14px">${esc(w.prompt)}</p>
     <textarea class="input" id="tx" placeholder="Viết bằng tiếng Anh…" spellcheck="true" lang="en">${esc(saved)}</textarea>
     <div class="row between" style="margin-top:10px"><span class="small muted" id="wc"></span><button class="btn primary" id="sb">Kiểm tra bài viết</button></div><div id="fb"></div></div>
   <div class="glass card reveal"><div class="eyebrow">Yêu cầu dùng từ</div><div id="use" class="row wrap" style="gap:8px;margin-top:10px"></div>
     <hr class="sep"><div class="eyebrow">Mẹo</div><ul class="tips"><li>Câu ngắn, rõ ý: chủ ngữ + động từ + bổ ngữ.</li><li>Viết hoa đầu câu, kết thúc bằng dấu chấm.</li><li>Dùng từ vựng vừa học trong bài.</li></ul></div></div>`;
  if (innerWidth<820) $("#wg",p).style.gridTemplateColumns="1fr";
  const tx=$("#tx",p);
  const upd=()=>{ const t=tx.value; const n=(t.match(/[A-Za-z']+/g)||[]).length; $("#wc",p).textContent=`${n} / ${w.min} từ`;
    $("#use",p).innerHTML=w.use.map(x=>`<span class="badge ${new RegExp("\\b"+x.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),"i").test(t)?"green":""}">${esc(x)}</span>`).join(""); st.writing[u.id]=t; save(); };
  tx.oninput=upd; upd();
  $("#sb",p).onclick=()=>{
    const t=tx.value.trim(); const n=(t.match(/[A-Za-z']+/g)||[]).length; const issues=[];
    if (n<w.min*.6){ $("#fb",p).innerHTML=`<div class="feedback no">Bài còn ngắn (${n} từ). Hãy viết ít nhất ${w.min} từ.</div>`; return; }
    t.split(/[.!?]\s+/).forEach(s=>{ if(/^[a-z]/.test(s)) issues.push(`Viết hoa chữ đầu câu: “${esc(s.slice(0,24))}…”`); });
    if (/(^|\s)i(\s|')/.test(t)) issues.push("Đại từ “I” luôn viết hoa.");
    if (!/[.!?]$/.test(t)) issues.push("Kết thúc bài bằng dấu chấm.");
    COMMON.forEach(([re,msg])=>{ const m=t.match(re); if(m) issues.push(`“${esc(m[0])}” → ${msg}`); });
    const used=w.use.filter(x=>new RegExp("\\b"+x.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),"i").test(t)).length;
    const sc=Math.max(40,Math.min(100,Math.round(60 + used/w.use.length*25 + Math.min(n/w.min,1.3)*10 - issues.length*6)));
    completePart(u.id,"write",sc); refreshDots(u);
    const prompt=`Please correct my English writing. List each mistake, explain it briefly in Vietnamese, then give an improved natural version.\n\nTask: ${w.prompt}\n\nMy text:\n${t}`;
    $("#fb",p).innerHTML=`<div class="feedback ${issues.length?"near":"ok"}"><b>${sc} điểm</b> · Dùng ${used}/${w.use.length} từ yêu cầu · ${n} từ
      ${issues.length?`<ul class="tips">${issues.map(x=>`<li>${x}</li>`).join("")}</ul>`:`<div style="margin-top:6px">Không phát hiện lỗi cơ bản.</div>`}
      <div class="small muted" style="margin-top:8px">App chỉ bắt được lỗi phổ biến. Để được sửa chi tiết, sao chép yêu cầu bên dưới và dán vào Claude.</div>
      <div class="row wrap" style="margin-top:10px"><button class="btn sm" id="cp">${ic("copy",'width="16" height="16"')} Sao chép yêu cầu sửa bài</button><button class="btn sm" id="md">Xem bài mẫu</button></div><div id="mdl"></div></div>
      <div style="margin-top:12px">${afterPart(u,"write")}</div>`;
    $("#cp",p).onclick=()=>{ navigator.clipboard&&navigator.clipboard.writeText(prompt).then(()=>toast("Đã sao chép")); };
    $("#md",p).onclick=()=>{ $("#mdl",p).innerHTML=`<div class="glass card" style="margin-top:12px;white-space:pre-line"><div class="row between"><b>Bài mẫu</b>${speakBtn(w.model)}</div><div style="margin-top:8px">${esc(w.model)}</div></div>`; };
  };
}

/* ======================= REVIEW (SRS) ======================= */
route(/^\/review$/, ()=>{
  const v=view();  const due=SRS.due(), fresh=SRS.fresh(); const all=Object.values(st.cards);
  const mature=all.filter(c=>c.ivl>=21).length, young=all.filter(c=>c.reps>0&&c.ivl<21).length;
  v.innerHTML=`${backLink("/vocab","Từ vựng")}<div class="reveal"><div class="eyebrow">Ôn tập ngắt quãng</div><h1 class="display" style="font-size:clamp(34px,6vw,60px);margin-top:8px">Nhớ <span class="hl">lâu hơn</span>, học ít hơn.</h1>
   <p class="sub">App tự tính thời điểm bạn sắp quên để nhắc lại (1 → 3 → 7 → 14 → 30 ngày…).</p></div>
   <div class="grid g4 section">${[[due.length,"Đến hạn hôm nay"],[fresh.length,"Từ mới sẵn sàng"],[young,"Đang học"],[mature,"Đã thuộc lâu (≥21 ngày)"]].map(([n,l],k)=>`<div class="card stat ${blk(["terra","sand","olive","umber"].map(c=>PAL.indexOf(c))[k])} reveal" style="border-radius:var(--r-lg)"><b>${n}</b><span>${l}</span></div>`).join("")}</div>
   <div class="row wrap reveal" style="margin-top:18px"><button class="btn primary lg" id="go" ${due.length+fresh.length?"":"disabled"}>${ic("cards")} Bắt đầu ôn (${due.length+fresh.length})</button><a class="btn lg" href="#/vocab">${ic("grid")} Thêm từ vựng ngành</a></div>
   ${due.length+fresh.length?"":`<p class="muted reveal" style="margin-top:14px">Hôm nay đã ôn xong. Hãy học thêm bài mới hoặc thêm bộ từ vựng ngành.</p>`}`;
  const b=$("#go",v); if(b) b.onclick=()=>session([...due.slice(0,200),...fresh]);
});
function session(queue){
  const v=view(); let total=queue.length, done=0; queue=[...queue];
  function next(){
    if (!queue.length){ v.innerHTML=`<div class="glass card" style="max-width:560px;margin:8vh auto;text-align:center;padding:36px"><div class="display" style="font-size:54px">Xong!</div><p class="sub">Bạn đã ôn ${done} thẻ. Hẹn gặp lại vào lần ôn tiếp theo.</p><a class="btn primary lg" href="#/" style="margin-top:16px">Về Hôm nay</a></div>`; confetti(); return; }
    const c=queue[0]; const d=DICT[c.w.toLowerCase()]||{w:c.w,ipa:"",vi:"",ex:""};
    const typing = c.reps>=2 && Math.random()<.4;
    v.innerHTML=`<div class="row between" style="max-width:560px;margin:0 auto 14px"><a class="btn sm ghost" href="#/review">${ic("back",'width="18" height="18"')} Thoát</a><span class="muted small">${done}/${total}${c.isNew?' · <span class="badge blue">Mới</span>':""}</span></div>
     <div class="bar" style="max-width:560px;margin:0 auto 18px"><i style="width:${done/total*100}%"></i></div>
     ${typing?typingCard(d):`<div class="fc-wrap"><div class="fc" id="fc">
       <div class="face front blk c-sand" style="border-radius:var(--r-xl)">${window.Art&&(d.e||(window.ART_MAP&&ART_MAP.w[d.w.toLowerCase()]))?`<div class="fc-art">${Art.word(d.w,d.e,"📘",104,"floaty")}</div>`:""}<div class="word">${esc(d.w)}</div>${d.ipa?`<div class="ipa">/${esc(d.ipa)}/</div>`:""}<div class="row" style="margin-top:18px">${speakBtn(d.w,"btn")}<button class="btn" id="sayit">${ic("mic")} Nói thử</button></div><div class="small muted" style="margin-top:22px">Chạm để lật thẻ <span class="kbd">Space</span></div></div>
       <div class="face back blk c-olive-d" style="border-radius:var(--r-xl)"><div class="mean">${esc(d.vi)}</div><div class="ipa" style="font-size:16px">${esc(d.w)}${d.ipa?` · /${esc(d.ipa)}/`:""}</div><div class="ex">${esc(d.ex||"")}</div>${d.exvi?`<div class="ex" style="opacity:.75;font-size:14px">${esc(d.exvi)}</div>`:""}<div style="margin-top:12px">${speakBtn(d.ex,"btn sm"," Nghe câu")}</div></div>
     </div></div><div id="sayout" style="max-width:560px;margin:12px auto 0"></div>
     <div class="grades" id="gr" style="visibility:hidden">${["Quên","Khó","Nhớ","Dễ"].map((l,g)=>`<button class="btn ${g===0?"bad":g===3?"good":g===2?"primary":""}" data-g="${g}">${l}<small>${SRS.preview(c,g)}</small></button>`).join("")}</div>`}`;
    if (typing){ bindTyping(c,d); return; }
    const fc=$("#fc",v), gr=$("#gr",v);
    const flip=()=>{ fc.classList.toggle("flip"); gr.style.visibility="visible"; if(fc.classList.contains("flip")) Speech.speak(d.ex); };
    fc.onclick=e=>{ if(e.target.closest("button")) return; flip(); };
    if (st.settings.autoplay) setTimeout(()=>Speech.speak(d.w),200);
    $("#sayit",v).onclick=e=>{ e.stopPropagation(); const box=$("#sayout",v); box.className="glass card"; speakBlock(box,d.w); $('[data-a="rec"]',box).click(); };
    $$("[data-g]",gr).forEach(b=>b.onclick=()=>grade(c,+b.dataset.g));
    document.onkeydown=e=>{ if(!$("#fc")) { document.onkeydown=null; return; } if(e.code==="Space"){e.preventDefault();flip();} if(["1","2","3","4"].includes(e.key)&&gr.style.visibility==="visible") grade(c,+e.key-1); };
  }
  function typingCard(d){ return `<div class="glass card" style="max-width:560px;margin:0 auto;text-align:center;padding:30px">
     <p class="muted small">Gõ từ tiếng Anh</p><div class="mean" style="font-size:26px;font-weight:700">${esc(d.vi)}</div><div class="muted" style="margin-top:8px">${esc(d.ex.replace(new RegExp(d.w.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),"ig"),"_____"))}</div>
     <input class="input" id="ty" style="margin-top:18px;text-align:center" autocomplete="off" autocapitalize="off" spellcheck="false"><button class="btn primary" id="tyc" style="margin-top:12px">Kiểm tra</button><div id="tyf"></div></div>`; }
  function bindTyping(c,d){
    const inp=$("#ty",v); inp.focus(); inp.onkeydown=e=>{ if(e.key==="Enter") $("#tyc",v)&&$("#tyc",v).click(); };
    $("#tyc",v).onclick=()=>{ const a=inp.value.trim().toLowerCase(), t=d.w.toLowerCase(); const dist=Speech.lev(a,t); const g = dist===0?2: dist<=1?1:0;
      Speech.speak(d.w); $("#tyc",v).remove(); inp.disabled=true;
      $("#tyf",v).innerHTML=`<div class="feedback ${g===2?"ok":g===1?"near":"no"}">${g===2?"Chính xác!":g===1?"Gần đúng — đúng chính tả là":"Đáp án:"} <b>${esc(d.w)}</b>${d.ipa?` /${esc(d.ipa)}/`:""}</div><button class="btn primary" id="tn" style="margin-top:12px">Tiếp</button>`;
      $("#tn",v).onclick=()=>grade(c,g); };
  }
  function grade(c,g){ document.onkeydown=null; SRS.grade(c,g); queue.shift(); if(g===0) queue.splice(Math.min(queue.length,4),0,c); else done++; next(); }
  next();
}

/* ======================= VOCABULARY HUB ======================= */
const indName = id => (INDUSTRIES.find(x=>x.id===id)||{}).name||id;
function deckHave(d){ return d.rows.filter(r=>st.cards[r[0].toLowerCase()]).length; }
function deckTile(d,k){ const have=deckHave(d); return `<a class="tile swatch ${blk(k)} reveal" href="#/deck/${d.key}"><div class="ic">${ic(d.group==="life"?"globe":d.group==="custom"?"pen":"grid")}</div><div class="foot"><h4>${esc(d.name)}</h4><span class="rule"></span><p>${have}/${d.rows.length} từ đã thêm</p><div class="bar"><i style="width:${have/d.rows.length*100}%"></i></div></div></a>`; }
function industryPicker(onChange){
  return `<div class="row wrap" id="indPick" style="gap:8px">${INDUSTRIES.map(x=>`<button class="btn sm ${st.industries.includes(x.id)?"primary":""}" data-ind="${x.id}" aria-pressed="${st.industries.includes(x.id)}">${esc(x.name)}</button>`).join("")}</div>`;
}
function bindIndustryPicker(root, after){
  $$("[data-ind]",root).forEach(b=>b.onclick=()=>{ const id=b.dataset.ind; const on=st.industries.includes(id);
    if (on && st.industries.length===1){ toast("Chọn ít nhất một ngành"); return; }
    st.industries = on ? st.industries.filter(x=>x!==id) : [...st.industries,id]; save(); b.classList.toggle("primary",!on); b.setAttribute("aria-pressed",!on); after&&after(); });
}
route(/^\/vocab$/, ()=>{
  const v=view(); const due=SRS.due().length, fresh=SRS.fresh().length; const mist=Object.keys(st.mistakes).length;
  const decks=allDecks(); const mine=decks.filter(d=>d.group==="ind"&&st.industries.includes(d.ind));
  v.innerHTML=`<div class="reveal"><div class="eyebrow">Từ vựng</div><h1 class="display" style="font-size:clamp(34px,6vw,60px);margin-top:8px">Nhớ <span class="hl">lâu hơn</span>, học ít hơn.</h1>
    <p class="sub">Từ trong bài học, từ chuyên ngành bạn chọn và từ theo chủ đề đời sống đều đi chung một lịch ôn ngắt quãng.</p></div>
   <div class="grid g4 section">
     <a class="tile swatch blk c-terra reveal" href="#/review"><div class="ic">${ic("cards")}</div><div class="foot"><h4>Ôn tập hôm nay</h4><span class="rule"></span><p>${due} đến hạn · ${fresh} từ mới</p></div></a>
     <a class="tile swatch blk c-olive-d reveal" href="#/practice"><div class="ic">${ic("repeat")}</div><div class="foot"><h4>Sổ lỗi sai</h4><span class="rule"></span><p>${mist} câu cần ôn lại</p></div></a>
     <a class="tile swatch blk c-sand reveal" href="#/words"><div class="ic">${ic("book")}</div><div class="foot"><h4>Từ điển & từ của tôi</h4><span class="rule"></span><p>${Object.keys(DICT).length} từ · tự thêm từ mới</p></div></a>
     <a class="tile swatch blk c-umber reveal" href="#/review-stats"><div class="ic">${ic("star")}</div><div class="foot"><h4>Tiến độ ghi nhớ</h4><span class="rule"></span><p>${SRS.learnedCount()} từ đã học</p></div></a>
   </div>
   <section class="section"><div class="section-head reveal"><h2>Ngành của bạn</h2><span class="muted small">Chọn một hoặc nhiều ngành</span></div>
     <div class="glass card reveal">${industryPicker()}</div>
     <div class="grid g3" id="indDecks" style="margin-top:14px">${mine.map(deckTile).join("")}</div></section>
   <section class="section"><div class="section-head reveal"><h2>Chủ đề đời sống</h2><span class="muted small">${LIFE.length} chủ đề</span></div>
     <div class="grid g3">${decks.filter(d=>d.group==="life").map((d,k)=>deckTile(d,k+3)).join("")}</div></section>
   ${st.custom.length?`<section class="section"><div class="section-head reveal"><h2>Từ của tôi</h2></div><div class="grid g3">${decks.filter(d=>d.group==="custom").map((d,k)=>deckTile(d,6)).join("")}</div></section>`:""}`;
  bindIndustryPicker(v, ()=>{ const ds=allDecks().filter(d=>d.group==="ind"&&st.industries.includes(d.ind)); $("#indDecks",v).innerHTML=ds.map(deckTile).join(""); reveal($("#indDecks",v)); });
});
route(/^\/review-stats$/, ()=>{
  const v=view(); const all=Object.values(st.cards); const now=Date.now();
  const b=[["Mới",all.filter(c=>c.isNew).length],["1–6 ngày",all.filter(c=>!c.isNew&&c.ivl<7).length],["1–3 tuần",all.filter(c=>c.ivl>=7&&c.ivl<21).length],["Đã thuộc (≥ 3 tuần)",all.filter(c=>c.ivl>=21).length]];
  const week=[...Array(7)].map((_,i)=>{ const t=new Date(); t.setHours(23,59,59,0); const end=t.getTime()+i*DAY; const start=end-DAY; return all.filter(c=>!c.isNew && c.due>(i===0?0:start) && c.due<=end).length; });
  const mx=Math.max(1,...week);
  const hard=all.filter(c=>c.lapses>=2).sort((a,b)=>b.lapses-a.lapses).slice(0,12);
  v.innerHTML=`${backLink("/vocab","Từ vựng")}<div class="reveal"><h1 style="font-size:clamp(28px,5vw,44px)">Tiến độ ghi nhớ</h1><p class="sub">${all.length} thẻ trong lịch ôn.</p></div>
   <div class="grid g4 section">${b.map(([l,n],k)=>`<div class="card stat ${blk([2,4,1,6][k])} reveal" style="border-radius:var(--r-lg)"><b>${n}</b><span>${l}</span></div>`).join("")}</div>
   <section class="section"><div class="section-head reveal"><h2>Lịch ôn 7 ngày tới</h2></div><div class="glass card reveal"><div class="stack">${week.map((n,i)=>`<div class="row"><span class="small" style="width:72px">${i===0?"Hôm nay":new Date(Date.now()+i*DAY).toLocaleDateString("vi-VN",{weekday:"short",day:"numeric",month:"numeric"})}</span><div class="bar" style="flex:1;margin:0;height:10px"><i style="width:${n/mx*100}%"></i></div><b class="small" style="width:36px;text-align:right">${n}</b></div>`).join("")}</div></div></section>
   ${hard.length?`<section class="section"><div class="section-head reveal"><h2>Từ hay quên</h2><span class="muted small">Quên từ 2 lần trở lên</span></div><div class="glass reveal" style="padding:8px 16px">${hard.map(c=>{ const d=DICT[c.w.toLowerCase()]||{}; return `<div class="ex-line">${speakBtn(c.w)}<div style="flex:1"><b>${esc(c.w)}</b> ${d.ipa?`<span class="ipa" style="font-size:14px">/${esc(d.ipa)}/</span>`:""}<div class="small muted">${esc(d.vi||"")} · quên ${c.lapses} lần</div></div></div>`; }).join("")}</div></section>`:""}`;
});
route(/^\/deck\/([\w-]+)$/, key=>{
  const d=allDecks().find(x=>x.key===key); if(!d) return go("/vocab"); const v=view();
  v.innerHTML=`${backLink("/vocab","Từ vựng")}<div class="row between wrap reveal"><div>${d.parent&&d.parent!==d.name?`<div class="eyebrow">${esc(d.parent)}</div>`:""}<h1 style="font-size:clamp(28px,5vw,44px)">${esc(d.name)}</h1><p class="muted small" style="margin:4px 0 0">${deckHave(d)}/${d.rows.length} từ đã vào lịch ôn</p></div>
    <div class="row wrap"><button class="btn" id="quiz">${ic("star",'width="16" height="16"')} Kiểm tra nhanh</button><button class="btn primary" id="add10">+ Học 10 từ mới</button></div></div>
   <div class="glass reveal" style="padding:8px 16px;margin-top:16px">${d.rows.map(([w,ipa,vi,ex])=>`<div class="ex-line">${speakBtn(w)}<div style="flex:1"><b>${esc(w)}</b> ${ipa?`<span class="ipa" style="font-size:15px">/${esc(ipa)}/</span>`:""} ${st.cards[w.toLowerCase()]?'<span class="badge green">Đã thêm</span>':""}<div>${esc(vi)}</div>${ex?`<div class="small muted">${esc(ex)}</div>`:""}</div>${ex?speakBtn(ex):""}</div>`).join("")}</div>`;
  $("#add10",v).onclick=()=>{ let n=0; for(const [w] of d.rows){ if(n>=10) break; if(SRS.add(w,d.name,false)) n++; } save(); toast(n?`Đã thêm ${n} từ — bắt đầu học ngay`:"Bạn đã thêm hết bộ này"); if(n) go("/review"); };
  $("#quiz",v).onclick=()=>{ const rows=d.rows; if(rows.length<4) return toast("Cần ít nhất 4 từ");
    const items=shuffle(rows).slice(0,10).map(([w,,vi])=>{ const o=shuffle([vi,...shuffle(rows.filter(x=>x[0]!==w)).slice(0,3).map(x=>x[2])]); return {q:{t:"mcq",lv:1,q:`“${w}” nghĩa là gì?`,o,a:o.indexOf(vi)},uid:null}; });
    const box=document.createElement("div"); v.innerHTML=backLink("/deck/"+key,d.name); v.appendChild(box);
    exRunner(box,items,{title:"Kiểm tra nhanh · "+d.name,onEnd:sc=>{ box.innerHTML=scoreCard(sc,`<p class="sub">${sc>=80?"Bạn nhớ bộ từ này khá tốt.":"Thêm bộ từ vào lịch ôn để nhớ lâu hơn."}</p><div class="row wrap" style="justify-content:center;margin-top:14px"><a class="btn primary" href="#/deck/${key}">Về bộ từ</a></div>`); }}); };
});
route(/^\/decks?(?:\/.*)?$/, ()=>go("/vocab"));

/* ======================= DICTIONARY & CUSTOM WORDS ======================= */
route(/^\/words$/, ()=>{
  const v=view();
  v.innerHTML=`${backLink("/vocab","Từ vựng")}<div class="reveal"><h1 style="font-size:clamp(28px,5vw,44px)">Từ điển & từ của tôi</h1><p class="sub">Tìm trong ${Object.keys(DICT).length} từ của app bằng tiếng Anh hoặc tiếng Việt. Gặp từ lạ ở ngoài, hãy tự thêm vào để ôn.</p></div>
   <div class="glass card reveal section"><input class="input" id="q" placeholder="Gõ từ cần tìm, ví dụ: invoice hoặc hóa đơn" aria-label="Tìm từ" autocomplete="off"><div id="res" style="margin-top:10px"></div></div>
   <div class="glass card reveal" style="margin-top:14px"><div class="eyebrow">Thêm từ của bạn</div>
     <div class="grid g2 sm1" style="margin-top:10px"><input class="input" id="nw" placeholder="Từ hoặc cụm từ tiếng Anh" aria-label="Từ tiếng Anh"><input class="input" id="nv" placeholder="Nghĩa tiếng Việt" aria-label="Nghĩa tiếng Việt"></div>
     <input class="input" id="ne" placeholder="Câu ví dụ (không bắt buộc)" style="margin-top:10px" aria-label="Câu ví dụ">
     <div class="row" style="margin-top:12px"><button class="btn primary" id="addw">+ Thêm vào lịch ôn</button><span class="small muted">${st.custom.length} từ đã thêm</span></div></div>`;
  const q=$("#q",v), res=$("#res",v);
  if (window.VOCAB&&!App._allLoaded){ (window.VOCAB_WORLDS||[]).reduce((p,w)=>p.then(()=>VOCAB.load(w.id)),Promise.resolve()).then(()=>{ App._allLoaded=1; Object.values(VOCAB.TOPICS).forEach(t=>t.branches.forEach(b=>b.words.forEach(w=>{ const k=w[0].toLowerCase(); if(!DICT[k]||!DICT[k].vi) DICT[k]={...(DICT[k]||{}),w:w[0],vi:w[2],ex:w[5],exvi:w[6],e:w[4]||b.e,ipa:(window.IPA||{})[k],src:"Từ vựng · "+t.name}; }))); const h=$("h1",v); if(h&&location.hash==="#/words"){ const p=h.nextElementSibling; if(p) p.innerHTML=p.innerHTML.replace(/Tìm trong \d+ từ/,"Tìm trong "+Object.keys(DICT).length+" từ"); } if(q.value) q.oninput(); }); }
  const norm=x=>x.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/đ/g,"d");
  q.oninput=()=>{ const t=norm(q.value.trim()); if(t.length<2){ res.innerHTML=""; return; }
    const hits=Object.values(DICT).filter(d=>norm(d.w).includes(t)||norm(d.vi).includes(t)).sort((a,b)=>(norm(a.w).startsWith(t)?0:1)-(norm(b.w).startsWith(t)?0:1)).slice(0,30);
    res.innerHTML = hits.length? hits.map(d=>`<div class="ex-line">${speakBtn(d.w)}<div style="flex:1"><b>${esc(d.w)}</b> ${d.ipa?`<span class="ipa" style="font-size:15px">/${esc(d.ipa)}/</span>`:""}<div>${esc(d.vi)}</div><div class="small muted">${esc(d.ex)} · ${esc(d.src)}</div></div>${st.cards[d.w.toLowerCase()]?'<span class="badge green">Đã có</span>':`<button class="btn sm" data-add="${esc(d.w)}">+ Ôn</button>`}</div>`).join("")
      : `<p class="muted small">Không tìm thấy. <a target="_blank" rel="noopener" href="https://dictionary.cambridge.org/dictionary/english-vietnamese/${encodeURIComponent(q.value.trim())}">Tra Cambridge →</a></p>`;
    $$("[data-add]",res).forEach(b=>b.onclick=()=>{ const d=DICT[b.dataset.add.toLowerCase()]; SRS.add(d.w,d.src,false); save(); b.outerHTML='<span class="badge green">Đã thêm</span>'; }); };
  $("#addw",v).onclick=()=>{ const w=$("#nw",v).value.trim(), vi=$("#nv",v).value.trim(), ex=$("#ne",v).value.trim();
    if(!w||!vi) return toast("Nhập từ và nghĩa");
    if (st.custom.some(c=>c.w.toLowerCase()===w.toLowerCase())) return toast("Từ này đã có");
    st.custom.push({w,vi,ex,d:ymd()}); delete DICT[w.toLowerCase()]; addDict(`${w}||${vi}|${ex}`,"Từ của tôi"); SRS.add(w,"Từ của tôi",false); save(); toast("Đã thêm. Từ sẽ xuất hiện trong phần Ôn tập."); render(); };
});

/* ======================= MISTAKE NOTEBOOK & MIXED PRACTICE ======================= */
route(/^\/practice$/, ()=>{
  const v=view(); const ms=Object.values(st.mistakes).sort((a,b)=>b.n-a.n);
  const doneUnits=UNITS.filter(u=>unitState(u.id).ex!=null);
  v.innerHTML=`${backLink("/vocab","Từ vựng")}<div class="reveal"><div class="eyebrow">Sổ lỗi sai & luyện trộn</div><h1 style="font-size:clamp(28px,5vw,44px)">Ôn lại đúng chỗ mình hay sai</h1>
    <p class="sub">Câu nào làm sai sẽ vào đây. Làm đúng 2 lần liên tiếp thì câu đó tự rời khỏi sổ. Luyện trộn lấy thêm câu từ các bài đã học để kiến thức không bị phai.</p></div>
   <div class="grid g2 sm1 section"><div class="card stat blk c-terra reveal" style="border-radius:var(--r-lg)"><b>${ms.length}</b><span>câu trong sổ lỗi sai</span></div><div class="card stat blk c-olive reveal" style="border-radius:var(--r-lg)"><b>${doneUnits.length}</b><span>bài đã làm bài tập</span></div></div>
   <div class="row wrap reveal" style="margin-top:16px"><button class="btn primary lg" id="go" ${ms.length+doneUnits.length?"":"disabled"}>${ic("repeat")} Luyện 10 câu</button></div>
   ${ms.length?`<section class="section"><div class="section-head reveal"><h2>Câu hay sai nhất</h2></div><div class="glass reveal" style="padding:8px 16px">${ms.slice(0,10).map(m=>{ const u=UNITS.find(x=>x.id==m.uid); const q=u&&u.ex[m.idx]; return q?`<div class="ex-line"><span class="badge">Bài ${m.uid}</span><div style="flex:1">${esc(q.q||q.a)}<div class="small muted">Sai ${m.n} lần</div></div></div>`:""; }).join("")}</div></section>`:""}`;
  const b=$("#go",v); if(b) b.onclick=()=>{
    const fromMist=ms.slice(0,7).map(m=>({q:UNITS.find(x=>x.id==m.uid).ex[m.idx],uid:m.uid,idx:m.idx}));
    const pool=shuffle(doneUnits.flatMap(u=>u.ex.map((q,idx)=>({q,uid:u.id,idx})))).filter(x=>!st.mistakes[x.uid+":"+x.idx]);
    const items=[...fromMist,...pool.slice(0,10-fromMist.length)];
    exRunner(v,items,{title:"Luyện trộn",showUnit:true,onEnd:sc=>{ const t=todayRec(); if(!t.extras.includes("practice")) t.extras.push("practice"); save();
      v.innerHTML=scoreCard(sc,`<p class="sub">Còn ${Object.keys(st.mistakes).length} câu trong sổ lỗi sai.</p><div class="row wrap" style="justify-content:center;margin-top:14px"><button class="btn" onclick="location.reload()">Luyện tiếp</button><a class="btn primary" href="#/">Về Hôm nay</a></div>`); }});
  };
});

/* ======================= READING LIBRARY ======================= */
const LIBTYPE={story:["Truyện ngắn","c-rose"],news:["Bản tin","c-olive-d"],magazine:["Tạp chí","c-clay"]};
const LT=t=>LIBTYPE[t]||LIBTYPE.story;
/* ---- shared list search + filters (library, chat list): accent-insensitive search, level & world chips, batches of 30 ---- */
const foldVi=s=>String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").replace(/Đ/g,"D").toLowerCase();
const WORLD_VI={shopping:"Mua sắm",health:"Sức khỏe",other:"Khác"};
const worldName=id=>{ const w=(window.VOCAB_WORLDS||[]).find(x=>x.id===id); return w?w.name:(WORLD_VI[id]||id); };
const lvlBucket=l=>{ const b=String(l||"").slice(0,2).toUpperCase(); return b==="C1"||b==="C2"?"B2":b; };
function listFilter(o){
  const {box,key,items,searchText,render,placeholder="Tìm bài…",extra,unit="bài"}=o; const BATCH=30;
  const f=Object.assign({q:"",lv:[],w:[]},st.flags[key]||{}); if(!Array.isArray(f.lv)) f.lv=[]; if(!Array.isArray(f.w)) f.w=[];
  const idx=items.map(it=>{ const [t,b]=searchText(it); return [" "+foldVi(t).replace(/[^a-z0-9]+/g," ")+" "," "+foldVi(b).replace(/[^a-z0-9]+/g," ")+" "]; });
  const score=(i,toks)=>{ let s=0; for(const t of toks){ const [ti,bo]=idx[i]; const w=" "+t+" ", pf=" "+t; const v=ti.includes(w)?8:ti.includes(pf)?5:bo.includes(w)?3:bo.includes(pf)?1:0; if(!v) return 0; s+=v; } return s; };
  const wOf=it=>it.world||"other";
  const wCount={}; items.forEach(it=>{ const w=wOf(it); wCount[w]=(wCount[w]||0)+1; });
  const worlds=Object.keys(wCount).sort((a,b)=>(a==="other")-(b==="other")||wCount[b]-wCount[a]);
  f.w=f.w.filter(w=>wCount[w]);
  box.innerHTML=`<i class="sx-sent" aria-hidden="true"></i><div class="sx-bar"><label class="sx-in"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="M20 20l-3.5-3.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><input type="search" class="sx-q" placeholder="${esc(placeholder)}" aria-label="Tìm kiếm" autocomplete="off" enterkeyhint="search" value="${esc(f.q)}"><button type="button" class="sx-x" aria-label="Xoá tìm kiếm"${f.q?"":" hidden"}>✕</button></label>
    <div class="sx-chips" role="group" aria-label="Trình độ">${["A1","A2","B1","B2"].map(l=>`<button type="button" class="sx-chip lv" data-lv="${l}" aria-pressed="${f.lv.includes(l)}">${l}</button>`).join("")}<span class="sx-sep"></span>${worlds.map(w=>`<button type="button" class="sx-chip" data-w="${w}" aria-pressed="${f.w.includes(w)}">${esc(worldName(w))} <i>${wCount[w]}</i></button>`).join("")}</div></div>
    ${extra||""}<div class="sx-meta row between"><span class="sx-count small muted" aria-live="polite"></span><button type="button" class="btn sm ghost sx-reset" hidden>Bỏ lọc</button></div>
    <div class="grid g3 sx-grid"></div><div class="sx-more"></div>`;
  const q=$(".sx-q",box), grid=$(".sx-grid",box), more=$(".sx-more",box), cnt=$(".sx-count",box), rs=$(".sx-reset",box), xb=$(".sx-x",box);
  let list=[], shown=0, io=null;
  const page=()=>{ const next=list.slice(shown,shown+BATCH); shown+=next.length; grid.insertAdjacentHTML("beforeend",next.map(render).join("")); $$(".tile:not(.in)",grid).forEach(t=>t.classList.add("in"));
    more.innerHTML=shown<list.length?`<button type="button" class="btn sx-mbtn">Xem thêm (${list.length-shown})</button>`:""; const mb=$(".sx-mbtn",more); if(mb){ mb.onclick=page; io&&io.observe(mb); } };
  if ("IntersectionObserver" in window) io=new IntersectionObserver(es=>es.forEach(e=>{ if(!e.target.isConnected){ io.disconnect(); return; } if(e.isIntersecting){ io.unobserve(e.target); page(); } }),{rootMargin:"400px 0px"});
  const apply=(persist=true)=>{ const toks=foldVi(f.q).split(/\s+/).filter(Boolean);
    const qs=toks.map(t=>t.replace(/[^a-z0-9]+/g," ").trim()).filter(Boolean).flatMap(t=>t.split(" "));
    const hit=[]; items.forEach((it,i)=>{ if((f.lv.length&&!f.lv.includes(lvlBucket(it.level)))||(f.w.length&&!f.w.includes(wOf(it)))||(o.pre&&!o.pre(it))) return; const sc=qs.length?score(i,qs):1; if(sc) hit.push([sc,i]); });
    if(qs.length) hit.sort((a,b)=>b[0]-a[0]||a[1]-b[1]); list=hit.map(h=>items[h[1]]);
    shown=0; grid.innerHTML=""; const any=f.q||f.lv.length||f.w.length||(o.active&&o.active());
    cnt.textContent=any?`${list.length} / ${items.length} kết quả`:`${items.length} ${unit}`; rs.hidden=!any; xb.hidden=!f.q;
    if(!list.length){ more.innerHTML=""; grid.innerHTML=`<div class="sx-empty glass">${Fun.mascot("think",96)}<div><b>Cacao chưa tìm thấy ${unit} nào</b><p class="small muted">${f.q?`Không có kết quả cho “${esc(f.q)}”. `:""}Thử bỏ bớt bộ lọc hoặc gõ từ khác nhé.</p><button type="button" class="btn sm primary sx-reset2">Bỏ lọc</button></div></div>`; $(".sx-reset2",grid).onclick=reset; }
    else page();
    if(persist){ st.flags[key]={q:f.q,lv:f.lv,w:f.w,...(o.save?o.save():{})}; save(); } };
  let t=null; q.oninput=()=>{ clearTimeout(t); t=setTimeout(()=>{ f.q=q.value.trim(); apply(); },220); };
  q.onkeydown=e=>{ if(e.key==="Enter"){ clearTimeout(t); f.q=q.value.trim(); apply(); q.blur(); } };
  xb.onclick=()=>{ q.value=""; f.q=""; apply(); q.focus(); };
  $$(".sx-chip",box).forEach(b=>b.onclick=()=>{ const [arr,v]=b.dataset.lv?[f.lv,b.dataset.lv]:[f.w,b.dataset.w]; const i=arr.indexOf(v); if(i<0) arr.push(v); else arr.splice(i,1); b.setAttribute("aria-pressed",i<0); apply(); });
  function reset(){ f.q=""; q.value=""; f.lv.length=0; f.w.length=0; $$(".sx-chip",box).forEach(b=>b.setAttribute("aria-pressed","false")); o.onReset&&o.onReset(); apply(); }
  rs.onclick=reset;
  if ("IntersectionObserver" in window){ const bar=$(".sx-bar",box), so=new IntersectionObserver(([e])=>{ if(!box.isConnected){ so.disconnect(); return; } bar.classList.toggle("stuck",!e.isIntersecting&&e.boundingClientRect.top<80); },{rootMargin:"-72px 0px 0px 0px"}); so.observe($(".sx-sent",box)); }
  apply(false);
  return {apply};
}
App.listFilter=listFilter; App.foldVi=foldVi;
route(/^\/library$/, ()=>{
  const v=view(); const sv=st.flags.libFilter||{}; let fType=LIBTYPE[sv.t]?sv.t:"all";
  v.innerHTML=`<div class="reveal"><div class="eyebrow">Thư viện đọc</div><h1 class="display" style="font-size:clamp(34px,6vw,60px);margin-top:8px">Đọc mỗi ngày, <span class="hl">hiểu từng chữ.</span></h1>
    <p class="sub">${LIBRARY.length} bài viết riêng cho app: truyện ngắn, bản tin và tạp chí, chia theo trình độ A1 → B2. Chạm vào từ để tra, bấm đọc to để luyện nghe theo.</p><a class="sh-cta" href="#/podcast" style="background:linear-gradient(120deg,#8B5CA8,#5B7FA6)">🎧 <b>Nghe như podcast</b><span>Phát liền mạch các bài theo trình độ, rảnh tay</span></a></div>
   <div class="section sx-wrap" id="libx"></div>
   <p class="small muted reveal" style="margin-top:16px">Các bài bản tin và tạp chí được viết theo văn phong báo chí về các xu hướng chung; đây không phải tin thật.</p>`;
  const seg=`<div class="seg glass sx-type" id="ft">${[["all","Tất cả"],...Object.entries(LIBTYPE).map(([k,[n]])=>[k,n])].map(([k,n])=>`<button type="button" data-t="${k}" class="${k===fType?"on":""}">${n}</button>`).join("")}</div>`;
  const tile=r=>{ const w=(r.text.match(/[A-Za-z']+/g)||[]).length; const done=st.library[r.id]; return `<a class="tile swatch blk ${LT(r.type)[1]}" href="#/read/${r.id}"><div class="row between"><span class="badge">${LT(r.type)[0]} · ${r.level}</span>${done!=null?`<span class="badge">${done}%</span>`:""}</div><div class="foot"><h4>${esc(r.title)}</h4><span class="rule"></span><p>${w} từ · ${Math.max(1,Math.round(w/120))} phút</p></div></a>`; };
  const ctl=listFilter({box:$("#libx",v),key:"libFilter",items:LIBRARY,extra:seg,placeholder:"Tìm bài, từ khoá… (vd: pho)",render:tile,
    searchText:r=>[`${r.title} ${r.vi||r.titleVi||""}`,`${LT(r.type)[0]} ${r.text.split(/\s+/,40).join(" ")}`],
    pre:r=>fType==="all"||r.type===fType, active:()=>fType!=="all", save:()=>({t:fType}),
    onReset:()=>{ fType="all"; $$("#ft button",v).forEach(x=>x.classList.toggle("on",x.dataset.t==="all")); segLens($("#ft",v)); }});
  const sg=$("#ft",v); requestAnimationFrame(()=>segLens(sg));
  $$("button",sg).forEach(b=>b.onclick=()=>{ $$("button",sg).forEach(x=>x.classList.toggle("on",x===b)); segLens(sg); fType=b.dataset.t; ctl.apply(); });
  reveal(v);
});
route(/^\/read\/(\w+)$/, id=>{
  const r=LIBRARY.find(x=>x.id===id); if(!r) return go("/library"); const v=view();
  const idx=LIBRARY.indexOf(r); const nx=LIBRARY[idx+1];
  v.innerHTML=`${backLink("/library","Thư viện")}<a class="sh-cta" href="#/shadow/${r.id}">🎙️ <b>Shadowing</b><span>Nghe từng câu rồi nói lại theo · ${(r.text.match(/[^.!?]+[.!?]+["”]?/g)||[]).length} câu</span></a><div id="rp"></div>`;
  readingView($("#rp",v), r, {kicker:`${LT(r.type)[0]} · ${r.level}`, onDone:sc=>{ st.library[r.id]=Math.max(st.library[r.id]||0,sc); App.weekBump&&App.weekBump("read"); const t=todayRec(); if(!t.extras.includes("read")) t.extras.push("read"); addXP(15); save(); },
    after:()=>`<div class="row wrap">${nx?`<a class="btn primary nx-btn" href="#/read/${nx.id}">Bài tiếp: ${esc(nx.title)}</a>`:""}<a class="btn" href="#/library">Thư viện</a></div>`});
  reveal(v);
});

/* ======================= LEVEL TEST (milestones) ======================= */
route(/^\/level-test-old$/, ()=>{
  const v=view(); const Q=PLACEMENT; let i=0, score=0;
  function show(){ const q=Q[i];
    v.innerHTML=`${backLink("/me","Tôi")}<section class="glass card" style="max-width:640px;margin:0 auto"><div class="eyebrow">Kiểm tra trình độ</div>
      <div class="progress-dots" style="margin-top:12px">${Q.map((_,k)=>`<i class="${k<i?"ok":k===i?"cur":""}"></i>`).join("")}</div>
      <p class="muted small" style="margin-top:18px">Câu ${i+1} / ${Q.length}</p><div class="q">${esc(q.q)}</div>
      <div class="opts">${q.o.map((o,k)=>`<button class="opt" data-k="${k}">${esc(o)}</button>`).join("")}</div></section>`;
    $$(".opt",v).forEach(b=>b.onclick=()=>{ if(+b.dataset.k===q.a) score++; i++; i<Q.length?show():done(); }); }
  function done(){ const lvl = score<=4?"A1":score<=7?"A2":score<=9?"A2+":score<=11?"B1":"B1+"; st.tests.push({d:ymd(),score,lvl}); save();
    v.innerHTML=`<section class="hero blk c-sand" style="text-align:center"><div class="eyebrow">Kết quả</div><div class="display" style="margin-top:10px">${score}/12</div><p class="sub">Trình độ ước tính: <b>${lvl}</b>.</p>
      <p class="small">Bài kiểm tra nhanh này chỉ đo ngữ pháp và từ vựng. Để đánh giá đủ 4 kỹ năng, hãy làm thêm EF SET (efset.org) ở tuần 4, 12 và 24.</p><a class="btn primary lg" href="#/me" style="margin-top:12px">Xem tiến độ</a></section>`; }
  show();
});
/* ======================= SPEAK HUB ======================= */
route(/^\/speak$/, ()=>{
  const v=view(); const t=todayRec(); const arr=t.speak||[]; const avg=arr.length?Math.round(arr.reduce((a,b)=>a+b,0)/arr.length):null;
  v.innerHTML=`<div class="reveal"><div class="eyebrow">Luyện nói</div><h1 class="display" style="font-size:clamp(34px,6vw,60px);margin-top:8px">Nói to. <span class="hl">Mỗi ngày.</span></h1>
   <p class="sub">${avg!=null?`Hôm nay bạn đã nói ${arr.length} lượt, điểm trung bình ${avg}.`:"Hôm nay bạn chưa luyện nói. Bắt đầu với 1 hội thoại hoặc âm của ngày."}</p></div>
   <div class="grid g2 section">${[["/chat","chat","Phòng trò chuyện","Nói qua lại với Cacao, sửa phát âm ngay lập tức"],["/sounds","sound","Phát âm 44 âm IPA","Cách đặt lưỡi, môi; lỗi người Việt hay gặp; luyện từng âm"],["/sounds/pairs","ear","Cặp âm dễ nhầm","ship/sheep, think/sink… nghe phân biệt và nói"],["/talk","chat","Hội thoại nhập vai","Sân bay, khách sạn, nhà cung cấp, Seller Support"],["/fluency","timer","Fluency Lab","Nói tự do 2 phút theo chủ đề, đo tốc độ và độ dài"],["/travel","plane","Tiếng Anh du lịch","Mẫu câu theo tình huống, chấm phát âm từng câu"],["/review","cards","Flashcard có chấm phát âm","Bấm “Nói thử” trên mỗi thẻ"]].map(([h,i,a,b],k)=>`<a class="tile swatch ${blk(k+1)} reveal" href="#${h}"><div class="ic">${ic(i)}</div><div class="foot"><h4>${a}</h4><span class="rule"></span><p>${b}</p></div></a>`).join("")}</div>`;
});

/* --- sounds --- */
route(/^\/sounds$/, ()=>{
  const v=view(); const groups={}; SOUNDS.forEach((s,k)=>{ const g=(s[1].startsWith("Phụ")||s[1]==="Bán nguyên âm")?"Phụ âm":s[1]==="Nguyên âm đôi"||s[1]==="Nguyên âm + r"?"Nguyên âm đôi":"Nguyên âm đơn"; (groups[g]=groups[g]||[]).push([s,k]); });
  v.innerHTML=`${backLink("/speak","Luyện nói")}<div class="reveal"><div class="eyebrow">Bảng phiên âm IPA · Giọng Mỹ</div><h1 style="font-size:clamp(30px,5vw,46px);font-weight:800;margin-top:6px">44 âm của tiếng Anh</h1><p class="sub">Chạm vào một âm để xem cách phát âm, lỗi hay gặp và luyện nói có chấm điểm.</p></div>
   ${["Nguyên âm đơn","Nguyên âm đôi","Phụ âm"].map(g=>`<section class="section"><div class="section-head reveal"><h2>${g}</h2></div><div class="grid reveal" style="grid-template-columns:repeat(auto-fill,minmax(96px,1fr))">${(groups[g]||[]).map(([s,k])=>`<a class="ipa-cell ${g==="Phụ âm"?"blk c-olive":g==="Nguyên âm đôi"?"blk c-clay":"blk c-sand"}" href="#/sounds/${k}"><b>/${s[0]}/</b><span>${esc(s[2].split(",")[0])}</span></a>`).join("")}</div></section>`).join("")}
   <section class="section"><a class="glass tile reveal" href="#/sounds/pairs"><div class="row between"><div><h4>Luyện cặp âm dễ nhầm</h4><p>20 cặp tối thiểu (minimal pairs) cho người Việt</p></div>${ic("chev",'width="20" height="20"')}</div></a></section>`;
});
route(/^\/sounds\/(\d+)$/, k=>{
  const s=SOUNDS[+k]; if(!s) return go("/sounds"); const v=view(); const ex=s[2].split(",").map(x=>x.trim());
  v.innerHTML=`${backLink("/sounds","Bảng IPA")}<div class="grid g2 sm1"><div class="card blk c-terra reveal" style="text-align:center;padding:34px;border-radius:var(--r-xl)"><div style="font-size:90px;font-weight:800;line-height:1;font-family:'Charis SIL','Doulos SIL','Lucida Sans Unicode',var(--font)">/${s[0]}/</div><span class="badge" style="margin-top:12px">${esc(s[1])}</span>
     <div class="row wrap" style="justify-content:center;margin-top:18px">${ex.map(w=>speakBtn(w,"btn"," "+w)).join("")}</div></div>
   <div class="glass card reveal"><div class="eyebrow">Cách phát âm</div><p style="font-size:17px">${esc(s[3])}</p><div class="eyebrow" style="margin-top:14px;color:var(--bad)">Lỗi người Việt hay gặp</div><p>${esc(s[4])}</p>
     <a class="small" target="_blank" rel="noopener" href="https://youglish.com/pronounce/${encodeURIComponent(ex[0])}/english/us">Nghe “${esc(ex[0])}” trong video thật (YouGlish) →</a></div></div>
   <div class="section"><div class="section-head reveal"><h2>Luyện nói</h2><span class="muted small">Nói từng từ, rồi cả câu</span></div><div class="stack">${ex.map((w,j)=>`<div class="glass card reveal" id="w${j}"></div>`).join("")}<div class="glass card reveal" id="ws"></div></div></div>
   <div class="row wrap reveal" style="margin-top:16px">${+k>0?`<a class="btn" href="#/sounds/${+k-1}">${ic("back",'width="16" height="16"')} /${SOUNDS[+k-1][0]}/</a>`:""}${+k<SOUNDS.length-1?`<a class="btn" href="#/sounds/${+k+1}">/${SOUNDS[+k+1][0]}/ ${ic("chev",'width="16" height="16"')}</a>`:""}</div>`;
  ex.forEach((w,j)=>speakBlock($("#w"+j,v),w,{onScore:()=>{ const t=todayRec(); if(!t.extras.includes("sound")) t.extras.push("sound"); save(); }}));
  const sent = DICT[ex[0]]?DICT[ex[0]].ex : `Say ${ex.join(", ")} clearly.`;
  speakBlock($("#ws",v), sent);
});
route(/^\/sounds\/pairs$/, ()=>{
  const v=view();
  v.innerHTML=`${backLink("/sounds","Bảng IPA")}<div class="reveal"><h1 style="font-size:clamp(30px,5vw,46px);font-weight:800">Cặp âm dễ nhầm</h1><p class="sub">Nghe từng cặp, rồi nói cả hai từ. Máy cần nghe ra đúng cả hai thì mới tính là đạt.</p></div>
   <div class="stack section">${PAIRS.map((pr,k)=>`<div class="glass card reveal"><div class="row between wrap"><div class="row">${speakBtn(pr[0],"btn"," "+pr[0])}${speakBtn(pr[1],"btn"," "+pr[1])}</div><span class="badge">${esc(pr[2])}</span></div><div id="pp${k}" style="margin-top:14px"></div></div>`).join("")}</div>`;
  PAIRS.forEach((pr,k)=>speakBlock($("#pp"+k,v), `${pr[0]}, ${pr[1]}`));
});

/* --- dialogues --- */
route(/^\/talk$/, ()=>{
  const v=view();
  v.innerHTML=`${backLink("/speak","Luyện nói")}<div class="reveal"><div class="eyebrow">Hội thoại nhập vai</div><h1 style="font-size:clamp(30px,5vw,46px);font-weight:800;margin-top:6px">Nói như ngoài đời thật</h1><p class="sub">App đóng vai người đối diện và đọc lời thoại. Đến lượt bạn thì nói vào micro và được chấm điểm.</p></div>
   ${["Du lịch","Công việc"].map(cat=>`<section class="section"><div class="section-head reveal"><h2>${cat}</h2></div><div class="grid g2 sm1">${DIALOGUES.filter(d=>d.cat===cat).map((d,j)=>`<a class="tile swatch ${cat==="Du lịch"?["blk c-clay","blk c-tan","blk c-rose","blk c-sand","blk c-terra"][j%5]:["blk c-olive-d","blk c-taupe","blk c-umber"][j%3]} reveal" href="#/dialog/${d.id}"><div class="row between"><div class="ic">${ic(cat==="Du lịch"?"plane":"chat")}</div>${st.dialogs[d.id]!=null?`<span class="badge green">${st.dialogs[d.id]}</span>`:""}</div><h4>${esc(d.title)}</h4><p>${esc(d.scene)}</p></a>`).join("")}</div></section>`).join("")}`;
});
route(/^\/dialog\/(\w+)$/, id=>{
  const d=DIALOGUES.find(x=>x.id===id); if(!d) return go("/talk"); const v=view(); let i=0, hide=false; const scores=[];
  v.innerHTML=`${backLink("/talk","Hội thoại")}<div class="row between wrap reveal"><div><h1 style="font-size:clamp(26px,4vw,38px);font-weight:800">${esc(d.title)}</h1><p class="muted">${esc(d.scene)}</p></div>
    <label class="row small" style="gap:8px;cursor:pointer">Chế độ khó: ẩn câu tiếng Anh<button class="switch" id="hd"></button></label></div>
    <div id="chat" class="stack" style="margin-top:16px;max-width:720px"></div><div id="me" style="max-width:720px;margin-top:14px"></div>`;
  $("#hd",v).onclick=e=>{ hide=!hide; e.target.classList.toggle("on",hide); };
  const chat=$("#chat",v), me=$("#me",v);
  async function step(){
    if (i>=d.lines.length){ const avg=Math.round(scores.reduce((a,b)=>a+b,0)/Math.max(1,scores.length)); st.dialogs[d.id]=Math.max(st.dialogs[d.id]||0,avg); const t=todayRec(); if(!t.extras.includes("dialog")) t.extras.push("dialog"); save(); confetti();
      me.innerHTML=`<div class="glass card" style="text-align:center"><div class="score ${avg>=80?"hi":avg>=60?"mid":"lo"}">${avg}</div><p class="sub">Hoàn thành hội thoại. Bật chế độ khó và làm lại để tăng phản xạ.</p><div class="row wrap" style="justify-content:center"><button class="btn" onclick="location.reload()">Làm lại</button><a class="btn primary" href="#/talk">Hội thoại khác</a></div></div>`; return; }
    const l=d.lines[i];
    if (l.w==="them"){
      chat.insertAdjacentHTML("beforeend",`<div class="glass card" style="max-width:85%;border-radius:22px 22px 22px 6px;padding:14px 16px"><div class="row" style="gap:8px">${speakBtn(l.en)}<b>${esc(l.en)}</b></div><div class="small muted" style="margin-top:4px">${esc(l.vi)}</div></div>`);
      me.innerHTML=""; await Speech.speak(l.en); i++; step();
    } else {
      me.innerHTML=`<div class="glass card tint"><div class="eyebrow">Lượt của bạn</div><div id="mb" style="margin-top:8px"></div><div class="row" style="margin-top:10px"><button class="btn sm ghost" id="skip">Bỏ qua</button></div></div>`;
      const mb=$("#mb",me);
      if (hide){ mb.innerHTML=`<div class="muted">Nói bằng tiếng Anh: <b>${esc(l.vi)}</b></div><button class="btn sm" id="peek" style="margin-top:8px">Xem câu mẫu</button><div id="sbx" style="margin-top:10px"></div>`; $("#peek",mb).onclick=()=>{ $("#sbx",mb).style.filter="none"; $("#peek",mb).remove(); }; }
      else mb.innerHTML=`<div id="sbx"></div>`;
      const box=$("#sbx",mb); if(hide) box.style.filter="blur(9px)";
      speakBlock(box,l.en,{vi:hide?"":l.vi,onScore:sc=>{ scores.push(sc); setTimeout(()=>{ chat.insertAdjacentHTML("beforeend",`<div class="glass card tint" style="max-width:85%;margin-left:auto;border-radius:22px 22px 6px 22px;padding:14px 16px"><b>${esc(l.en)}</b> <span class="badge ${sc>=80?"green":sc>=60?"amber":""}">${sc}</span></div>`); i++; step(); }, sc>=60?1400:2600); }});
      $("#skip",me).onclick=()=>{ chat.insertAdjacentHTML("beforeend",`<div class="glass card" style="max-width:85%;margin-left:auto;opacity:.6;padding:14px 16px">${esc(l.en)}</div>`); i++; step(); };
    }
  }
  step();
});

/* --- fluency --- */
route(/^\/fluency$/, ()=>{
  const v=view(); const wk=Math.floor(daysBetween(st.profile.startDate||ymd(),ymd())/7)%TOPICS.length;
  v.innerHTML=`${backLink("/speak","Luyện nói")}<div class="reveal"><div class="eyebrow">Fluency Lab · Giai đoạn 4 (tháng 7–12)</div><h1 style="font-size:clamp(30px,5vw,46px);font-weight:800;margin-top:6px">Nói tự do 2 phút</h1>
   <p class="sub">Mỗi tuần một chủ đề. Trả lời 4 câu hỏi liền mạch trong 2 phút. App ghi lại lời bạn nói, đếm số từ và tốc độ để theo dõi độ trôi chảy.</p></div>
   <div class="stack section">${TOPICS.map((t,k)=>{ const logs=st.fluency.filter(f=>f.k===k); const best=logs.length?Math.max(...logs.map(f=>f.words)):null; return `<a class="glass task reveal ${best?"done":""}" href="#/topic/${k}"><span class="check"></span><span class="t"><b>Tuần ${k+1}: ${esc(t.t)}</b><span>${best?`Kỷ lục ${best} từ`:k===wk?"Chủ đề tuần này":"Chưa luyện"}</span></span>${k===wk?'<span class="badge blue">Tuần này</span>':""}${ic("chev",'width="18" height="18"')}</a>`; }).join("")}</div>`;
});
route(/^\/topic\/(\d+)$/, k=>{
  const t=TOPICS[+k]; if(!t) return go("/fluency"); const v=view();
  const logs=st.fluency.filter(f=>f.k===+k).slice(-5);
  v.innerHTML=`${backLink("/fluency","Fluency Lab")}<div class="reveal"><div class="eyebrow">Chủ đề tuần ${+k+1}</div><h1 style="font-size:clamp(28px,5vw,44px);font-weight:800;margin-top:6px">${esc(t.t)}</h1></div>
   <div class="grid g2 sm1 section"><div class="glass card reveal"><div class="eyebrow">Trả lời lần lượt</div><ol style="padding-left:20px;font-size:17px;line-height:1.9">${t.q.map(q=>`<li>${esc(q)} ${speakBtn(q,"btn sm ghost")}</li>`).join("")}</ol></div>
     <div class="glass card reveal"><div class="eyebrow">Cụm từ nên dùng</div><div class="stack" style="margin-top:8px">${t.p.map(p=>`<div class="row">${speakBtn(p.replace("…",""))}<span>${esc(p)}</span></div>`).join("")}</div></div></div>
   <div class="glass card reveal" style="text-align:center;padding:30px"><div class="score" id="clock">2:00</div>
     <button class="btn primary mic icon" id="go" style="margin:16px auto 0">${ic("mic")}</button><p class="muted small" id="st">Bấm micro và nói liên tục. Đừng dừng lại để sửa lỗi — trôi chảy quan trọng hơn hoàn hảo.</p>
     <div id="tr" class="passage" style="text-align:left;margin-top:12px;font-size:16px"></div><div id="res"></div></div>
   ${logs.length?`<div class="glass card reveal" style="margin-top:14px"><div class="eyebrow">Lần luyện gần đây</div><table class="table"><tr><th>Ngày</th><th>Số từ</th><th>Từ/phút</th></tr>${logs.reverse().map(l=>`<tr><td>${l.d}</td><td>${l.words}</td><td>${l.wpm}</td></tr>`).join("")}</table></div>`:""}`;
  let ctl=null, timer=null, left=120, startT=0;
  $("#go",v).onclick=async()=>{
    if (ctl){ ctl.stop(); return; }
    if (!Speech.srOK){ $("#st",v).innerHTML="Trình duyệt chưa hỗ trợ nhận dạng giọng nói. Bạn vẫn có thể bấm giờ và tự nói; dùng Chrome để có bản ghi lời nói."; }
    left=120; startT=Date.now(); $("#go",v).classList.add("rec"); $("#go",v).innerHTML=ic("stop");
    timer=setInterval(()=>{ left=Math.max(0,120-Math.round((Date.now()-startT)/1000)); $("#clock",v).textContent=`${Math.floor(left/60)}:${String(left%60).padStart(2,"0")}`; if(left<=0&&ctl) ctl.stop(); },250);
    ctl=Speech.listen({continuous:true,onInterim:x=>$("#tr",v).textContent=x});
    const r=await ctl.promise; ctl=null; clearInterval(timer); $("#go",v).classList.remove("rec"); $("#go",v).innerHTML=ic("mic");
    const text=(r.alts[0]&&r.alts[0].text)||$("#tr",v).textContent||""; const words=(text.match(/[A-Za-z']+/g)||[]); const secs=Math.max(10,(Date.now()-startT)/1000); const wpm=Math.round(words.length/secs*60);
    const uniq=new Set(words.map(w=>w.toLowerCase())).size; const used=t.p.filter(p=>text.toLowerCase().includes(p.replace("…","").toLowerCase().trim())).length;
    st.fluency.push({k:+k,d:ymd(),words:words.length,wpm}); const td=todayRec(); if(!td.extras.includes("fluency")) td.extras.push("fluency"); addXP(Math.min(60,Math.round(words.length/4)));
    $("#tr",v).textContent=text;
    const prompt=`I practiced speaking English about "${t.t}". Here is the transcript of what I said (speech-to-text, may contain recognition errors). Please: 1) correct grammar and word choice, explaining in Vietnamese, 2) give a more natural version, 3) suggest 5 useful phrases for next time.\n\n${text}`;
    $("#res",v).innerHTML=`<div class="grid g3" style="margin-top:16px">${[[words.length,"từ đã nói"],[wpm,"từ / phút"],[uniq,"từ khác nhau"]].map(([n,l])=>`<div class="glass card stat"><b>${n}</b><span>${l}</span></div>`).join("")}</div>
      <p class="muted small" style="margin-top:10px">Dùng ${used}/${t.p.length} cụm từ gợi ý. Người bản xứ nói khoảng 120–150 từ/phút; mục tiêu tháng 12 của bạn là trên 90.</p>
      <button class="btn" id="cp" style="margin-top:6px">${ic("copy",'width="16" height="16"')} Sao chép để nhờ Claude sửa</button>`;
    $("#cp",v).onclick=()=>navigator.clipboard&&navigator.clipboard.writeText(prompt).then(()=>toast("Đã sao chép"));
  };
});

/* --- travel --- */
route(/^\/travel(?:\/(\d+))?$/, k=>{
  const cats=Object.keys(TRAVEL); const v=view();
  if (k==null){
    v.innerHTML=`${backLink("/speak","Luyện nói")}<div class="reveal"><div class="eyebrow">Tiếng Anh du lịch</div><h1 style="font-size:clamp(30px,5vw,46px);font-weight:800;margin-top:6px">Tự tin ở mọi điểm đến</h1></div>
     <div class="grid g3 section">${cats.map((c,j)=>`<a class="tile swatch ${blk(j)} reveal" href="#/travel/${j}"><div class="ic">${ic("plane")}</div><h4>${esc(c)}</h4><p>${TRAVEL[c].length} mẫu câu</p></a>`).join("")}</div>
     <a class="glass tile reveal" href="#/talk"><div class="row between"><div><h4>Hội thoại nhập vai du lịch</h4><p>Xuất nhập cảnh, khách sạn, nhà hàng, taxi, mua sắm</p></div>${ic("chev",'width="20" height="20"')}</div></a>`;
    return;
  }
  const c=cats[+k]; if(!c) return go("/travel");
  v.innerHTML=`${backLink("/travel","Du lịch")}<div class="reveal"><h1 style="font-size:clamp(28px,5vw,44px);font-weight:800">${esc(c)}</h1><p class="sub">Nghe, nói theo và xem điểm phát âm từng câu.</p></div><div class="stack section">${TRAVEL[c].map((_,j)=>`<div class="glass card reveal" id="t${j}"></div>`).join("")}</div>`;
  TRAVEL[c].forEach((s,j)=>{ const [en,vi]=s.split("|"); speakBlock($("#t"+j,v),en,{vi,onScore:()=>{ const t=todayRec(); if(!t.extras.includes("travel")) t.extras.push("travel"); save(); }}); });
});

/* ======================= ME ======================= */
route(/^\/me$/, ()=>{
  const v=view(); const days=Object.entries(st.days); const totalMin=Math.round(days.reduce((a,[,d])=>a+d.sec,0)/60);
  const allSpeak=days.flatMap(([,d])=>d.speak||[]); const avgSp=allSpeak.length?Math.round(allSpeak.reduce((a,b)=>a+b,0)/allSpeak.length):0;
  const unitsDone=UNITS.filter(u=>unitDone(u.id)).length;
  const heat=[...Array(56)].map((_,i)=>{ const d=ymd(new Date(Date.now()-(55-i)*DAY)); const m=(st.days[d]?.sec||0)/60; return m===0?"":m<20?"l1":m<st.profile.goalMin?"l2":"l3"; });
  const voices=Speech.voices();
  v.innerHTML=`<div class="reveal"><div class="eyebrow">Tiến độ</div><h1 class="display" style="font-size:clamp(34px,6vw,56px);margin-top:8px">${esc(st.profile.name)}</h1><p class="sub">${st.profile.username?`@${esc(st.profile.username)} · `:""}Bắt đầu ${st.profile.startDate||""} · Trình độ ${esc(st.profile.level)}</p>
  ${window.Cloud&&Cloud.user?`<div class="row wrap" style="gap:10px;align-items:center"><span class="small muted" id="ss">${esc(syncStatus())}</span><button class="btn sm" id="syncNow">${ic("repeat",'width="16" height="16"')} Đồng bộ ngay</button></div>`:""}</div>
  <div class="grid g3 section reveal"><a class="glass task" href="#/results"><span class="tile-ic blk c-terra">${ic3("star")}</span><span class="t"><b>Kết quả học tập</b><span>Biểu đồ 4 kỹ năng, tiến bộ qua từng lần đo</span></span></a>
    <a class="glass task" href="#/report"><span class="tile-ic blk c-sage">${ic3("timer")}</span><span class="t"><b>Báo cáo tuần</b><span>7 ngày qua và thẻ khoe thành tích</span></span></a>
    <a class="glass task" href="#/leaderboard"><span class="tile-ic blk c-rose">${ic3("flame")}</span><span class="t"><b>Bảng xếp hạng tuần</b><span>Thi đua với bạn bè, đồng nghiệp</span></span></a>
    <button class="glass task" onclick="App.invite()" style="font:inherit;text-align:left;color:inherit"><span class="tile-ic blk c-clay">${ic3("send")}</span><span class="t"><b>Mời bạn bè học cùng</b><span>Gửi link app qua Zalo, Messenger…</span></span></button>
    <a class="glass task" href="#/badges"><span class="tile-ic blk c-sand">${ic3("check")}</span><span class="t"><b>Huy hiệu và cấp độ</b><span>Thành tích đã mở khoá</span></span></a>
    <a class="glass task" href="#/account"><span class="tile-ic blk c-olive-d">${ic3("user")}</span><span class="t"><b>Tài khoản</b><span>${window.Cloud&&Cloud.user?"Đã đăng nhập, đang đồng bộ":"Đăng ký để học trên nhiều máy"}</span></span></a></div>
   <div class="grid g4 section">${[[st.streak.count,"ngày liên tiếp"],[SRS.learnedCount(),"từ đã học"],[`${unitsDone}/24`,"bài hoàn thành"],[totalMin,"phút đã học"],[st.xp,"XP"],[avgSp||"–","điểm nói trung bình"],[st.fluency.length,"lượt Fluency Lab"],[Object.keys(st.dialogs).length+"/"+DIALOGUES.length,"hội thoại nhập vai"]].map(([n,l],k)=>`<div class="card stat ${blk(k)} reveal" style="border-radius:var(--r-lg)"><b>${n}</b><span>${l}</span></div>`).join("")}</div>
   <a class="sh-cta reveal" href="#/whatsnew" style="margin-top:16px;background:linear-gradient(120deg,#D9A21F,#C2566E)">✨ <b>Có gì mới</b><span>Những tính năng vừa thêm vào Cacao</span></a><a class="sh-cta reveal" href="#/offline" style="margin-top:16px;background:linear-gradient(120deg,#5B7FA6,#3A2619)">✈️ <b>Tải về để học offline</b><span>Mang giọng đọc theo lên máy bay</span></a><a class="sh-cta reveal" href="#/recap" style="margin-top:16px;background:linear-gradient(120deg,#5E8A5A,#2F6F6A)">📊 <b>Tổng kết tuần</b><span>XP, phút học, từ mới so với tuần trước</span></a><a class="sh-cta reveal" href="#/share" style="margin-top:16px">📸 <b>Khoe thành tích</b><span>Tạo ảnh đẹp để gửi bạn bè, rủ cùng học</span></a>
   ${App.worldStats?App.worldStats():""}
   <section class="section"><div class="section-head reveal"><h2>8 tuần gần nhất</h2><span class="muted small">Đậm = đạt mục tiêu ngày</span></div><div class="glass card reveal"><div class="heat">${heat.map(c=>`<i class="${c}"></i>`).join("")}</div></div></section>
   <section class="section"><a class="glass task reveal" href="#/badges"><span class="tile-ic blk c-terra">${ic3("star")}</span><span class="t"><b>Cấp ${Fun.level(st.xp).lv} · ${esc(Fun.title(Fun.level(st.xp).lv))}</b><span>${Object.keys(st.badges||{}).length}/${Fun.BADGES.length} huy hiệu · ${st.shields||0} khiên chuỗi</span></span><span class="go">${ic("chev",'width="18" height="18"')}</span></a></section>
   <section class="section"><div class="section-head reveal"><h2>Tài khoản</h2></div>
     <a class="glass task reveal" href="#/account"><span class="tile-ic blk c-olive-d">${ic3("user")}</span><span class="t"><b>${window.Cloud&&Cloud.user?esc(Cloud.user.email):"Đăng nhập / Tạo tài khoản"}</b><span>${esc(syncStatus())}</span></span><span class="go">${ic("chev",'width="18" height="18"')}</span></a></section>
   <section class="section"><div class="section-head reveal"><h2>Mục tiêu học</h2></div><div class="glass card reveal"><div class="row wrap" style="gap:8px" id="goalEd">${[["work","💼 Công việc"],["travel","✈️ Du lịch"],["exam","🎓 Thi chứng chỉ"],["daily","💬 Giao tiếp"]].map(([k,l])=>`<button class="btn sm ${(st.profile.goals||[]).includes(k)?"primary":""}" data-goal="${k}">${l}</button>`).join("")}</div><p class="small muted" style="margin:10px 0 0">Kế hoạch hôm nay và từ vựng gợi ý thay đổi theo mục tiêu bạn chọn.</p></div></section>
   <section class="section"><div class="section-head reveal"><h2>Ngành & chủ đề của bạn</h2></div><div class="glass card reveal">${industryPicker()}
     <p class="small" style="margin:16px 0 8px;font-weight:600">Chủ đề đời sống ưu tiên</p><div class="row wrap" style="gap:8px">${LIFE.map(t=>`<button class="btn sm ${st.interests.includes(t.id)?"primary":""}" data-int="${t.id}">${esc(t.name)}</button>`).join("")}</div></div></section>
   <section class="section"><div class="section-head reveal"><h2>Kiểm tra trình độ</h2><a class="small" href="#/results">Xem tiến bộ</a></div><div class="glass card reveal">
     ${st.tests.length?`<table class="table"><tr><th>Ngày</th><th>Bài</th><th>Trình độ</th></tr>${[...st.tests].reverse().slice(0,8).map(t=>t.type==="4skill"?`<tr><td>${t.d}</td><td>4 kỹ năng</td><td>${App.lvName(t.overall)}</td></tr>`:`<tr><td>${t.d}</td><td>${t.score}/12</td><td>${t.lvl}</td></tr>`).join("")}</table>`:`<p class="muted" style="margin:0">Làm bài kiểm tra 4 kỹ năng, rồi làm lại sau mỗi 14 ngày để thấy rõ tiến bộ.</p>`}</div></section>
   <section class="section"><div class="section-head reveal"><h2>Cài đặt</h2></div><div class="glass card reveal stack">
     <div class="row between wrap"><span>Tên</span><input class="input" id="nm" style="max-width:240px" value="${esc(st.profile.name)}"></div>
     <div class="row between wrap"><span>Mục tiêu mỗi ngày</span><select class="select" id="gl">${[30,60,90,120].map(m=>`<option ${m===st.profile.goalMin?"selected":""} value="${m}">${m} phút</option>`).join("")}</select></div>
     <div class="row between wrap"><span>Từ mới mỗi ngày (flashcard)</span><select class="select" id="np">${[10,15,20,25,30].map(m=>`<option ${m===st.settings.newPerDay?"selected":""}>${m}</option>`).join("")}</select></div>
     <div class="row between wrap"><span>Giọng đọc</span><select class="select" id="vc" style="max-width:260px"><option value="">Tự động (ưu tiên giọng Mỹ tự nhiên)</option>${voices.map(x=>`<option ${x.name===st.settings.voice?"selected":""} value="${esc(x.name)}">${esc(x.name)} (${x.lang})</option>`).join("")}</select></div>
     <div class="row between wrap"><span>Tốc độ đọc: <b id="rv">${st.settings.rate}</b></span><input type="range" id="rt" min=".6" max="1.2" step=".05" value="${st.settings.rate}"></div>
     <div class="row between"><span>Tự phát âm khi mở thẻ</span><button class="switch ${st.settings.autoplay?"on":""}" id="ap" role="switch" aria-checked="${st.settings.autoplay}" aria-label="Tự phát âm khi mở thẻ"></button></div>
     <div class="row between"><span>Âm thanh hiệu ứng</span><button class="switch ${st.settings.sound!==false?"on":""}" id="snd" role="switch" aria-checked="${st.settings.sound!==false}" aria-label="Âm thanh hiệu ứng"></button></div>
     <div class="row between"><span>Rung phản hồi (Android)</span><button class="switch ${st.settings.haptics!==false?"on":""}" id="hap" role="switch" aria-checked="${st.settings.haptics!==false}" aria-label="Rung phản hồi"></button></div>
     <div class="row between" style="gap:10px;flex-wrap:wrap"><span>Kiểm tra âm thanh<br><small class="muted" id="sndInfo">${Speech.ttsOK?"":"Trình duyệt này không hỗ trợ đọc tiếng Anh"}</small></span><button class="btn sm" id="sndTest">🔊 Phát thử</button></div>
     <div class="row between"><span>Giao diện tối</span><button class="switch ${st.settings.theme==="dark"?"on":""}" id="th" role="switch" aria-checked="${st.settings.theme==="dark"}" aria-label="Giao diện tối"></button></div>
     <hr class="sep"><div class="row wrap"><button class="btn sm" id="ex">Xuất dữ liệu</button><label class="btn sm">Nhập dữ liệu<input type="file" id="im" accept=".json" hidden></label><button class="btn sm" id="tv">${ic("speaker",'width="16" height="16"')} Thử giọng</button><button class="btn sm bad" id="rs">Xóa toàn bộ tiến độ</button></div>
     <p class="small muted">${window.Cloud&&Cloud.user?"Tiến độ được đồng bộ với tài khoản của bạn. File xuất dùng để sao lưu thêm.":"Dữ liệu đang lưu trong trình duyệt này. Đăng nhập để đồng bộ, hoặc xuất file để sao lưu."}</p>
   </div></section>`;
  bindIndustryPicker(v);
  $$("[data-int]",v).forEach(b=>b.onclick=()=>{ const id=b.dataset.int; const on=st.interests.includes(id); st.interests=on?st.interests.filter(x=>x!==id):[...st.interests,id]; b.classList.toggle("primary",!on); save(); });
  $("#nm",v).onchange=e=>{ st.profile.name=e.target.value.trim()||st.profile.name; save(); renderChips(); };
  $("#gl",v).onchange=e=>{ st.profile.goalMin=+e.target.value; save(); };
  $("#np",v).onchange=e=>{ st.settings.newPerDay=+e.target.value; save(); };
  $("#vc",v).onchange=e=>{ st.settings.voice=e.target.value; save(); Speech.speak("Hello, this is your English coach."); };
  $("#rt",v).oninput=e=>{ st.settings.rate=+e.target.value; $("#rv",v).textContent=e.target.value; save(); };
  $("#ap",v).onclick=e=>{ st.settings.autoplay=!st.settings.autoplay; e.target.classList.toggle("on",st.settings.autoplay); save(); };
  { const t=$("#sndTest",v); if(t) t.onclick=()=>{ Fun.audioUnlock&&Fun.audioUnlock(); Fun.sfx("right"); const vo=Speech.pickVoice(st.settings.voice); $("#sndInfo",v).textContent=vo?("Giọng: "+vo.name):"Không tìm thấy giọng tiếng Anh trên máy. Hãy cài thêm giọng English trong Cài đặt của điện thoại."; setTimeout(()=>Speech.speak("Hello! I'm Cacao. Can you hear me?"),300); }; }
  $("#th",v).onclick=e=>{ st.settings.theme=st.settings.theme==="light"?"dark":"light"; applyTheme(); e.target.classList.toggle("on",st.settings.theme==="dark"); save(); };
  $("#snd",v).onclick=e=>{ st.settings.sound=st.settings.sound===false; e.target.classList.toggle("on",st.settings.sound); save(); Fun.sfx("right"); };
  $("#hap",v).onclick=e=>{ st.settings.haptics=st.settings.haptics===false; e.target.classList.toggle("on",st.settings.haptics); save(); Fun.buzz(30); };
  $("#tv",v).onclick=()=>Speech.speak("Could you please confirm the delivery date?");
  $("#ex",v).onclick=()=>{ const a=document.createElement("a"); a.href=URL.createObjectURL(new Blob([JSON.stringify(st)],{type:"application/json"})); a.download=`cacao-english-${ymd()}.json`; a.click(); };
  const sn=$("#syncNow",v); if (sn) sn.onclick=async()=>{ sn.disabled=true; await Cloud.sync(); sn.disabled=false; toast(Cloud.error?"Chưa đồng bộ được: "+Cloud.error:"Đã đồng bộ tiến độ"); };
  $$("[data-goal]",v).forEach(b=>b.onclick=()=>{ const k=b.dataset.goal; const g=st.profile.goals||[]; st.profile.goals=g.includes(k)?g.filter(x=>x!==k):[...g,k]; applyUnitVariant(); if(k==="exam"&&st.profile.goals.includes("exam")&&!st.industries.includes("academic")) st.industries.push("academic"); b.classList.toggle("primary"); save(); });
  $("#im",v).onchange=e=>{ const f=e.target.files[0]; if(!f) return; f.text().then(t=>{ try{ const d=JSON.parse(t); App.mergeState(d); toast("Đã gộp dữ liệu từ file"); render(); }catch(err){ toast("File không hợp lệ"); } }); };
  $("#rs",v).onclick=()=>{ const b=$("#rs",v); if(b.dataset.c){ localStorage.removeItem(KEY); location.hash=""; location.reload(); } else { b.dataset.c=1; b.textContent="Bấm lần nữa để xác nhận xóa"; } };
});

/* ======================= BADGES & LEVEL ======================= */
route(/^\/badges$/, ()=>{
  const v=view(); const L=Fun.level(st.xp); const got=st.badges||{};
  v.innerHTML=`${backLink("/me","Tôi")}<section class="hero blk c-olive-d reveal"><div class="hero-flex"><div><div class="eyebrow" style="color:#F2E6D2">Cấp độ</div><h1 class="display" style="margin-top:8px">Cấp ${L.lv}</h1><p class="sub" style="color:inherit">${esc(Fun.title(L.lv))} · ${st.xp} XP tổng · còn ${L.next-L.cur} XP lên cấp ${L.lv+1}</p><div class="bar big" style="margin-top:14px;max-width:420px"><i style="width:${L.pct}%"></i></div></div><div class="hero-m">${Fun.mascot("proud",130,"float")}</div></div></section>
   <section class="section"><div class="section-head reveal"><h2>Huy hiệu</h2><span class="muted small">${Object.keys(got).length}/${Fun.BADGES.length}</span></div>
   <div class="grid g4">${Fun.BADGES.map(([id,name,desc,icon],k)=>`<div class="card badge-card ${got[id]?blk(k):"glass locked"} reveal" style="border-radius:var(--r-lg)"><div class="ic">${ic(I[icon]?icon:"star")}</div><b>${esc(name)}</b><span class="small">${esc(desc)}</span>${got[id]?`<span class="small" style="opacity:.8">Đạt ngày ${got[id]}</span>`:""}</div>`).join("")}</div></section>
   <section class="section"><div class="glass card reveal"><b>Khiên chuỗi: ${st.shields||0}/2</b><p class="muted small" style="margin:4px 0 0">Cứ 7 ngày học liên tiếp, bạn nhận 1 khiên. Nếu lỡ vắng một ngày, khiên tự bảo vệ chuỗi.</p></div></section>`;
});

/* ======================= ACCOUNT ======================= */
function accountForms(v, mode="in", afterLogin){
  if (!Cloud.enabled){
    v.innerHTML=`<div class="glass card"><div class="eyebrow">Tài khoản & đồng bộ</div><h3 style="font-size:22px;margin:8px 0">Chưa bật đồng bộ đám mây</h3>
      <p class="muted">Tiến độ hiện lưu trong trình duyệt này. Người quản trị app cần điền khóa Supabase vào <code>js/config.js</code> (xem hướng dẫn SETUP-SYNC.md trong repo) để bật đăng ký bằng email và học trên nhiều thiết bị.</p>
      <p class="muted small">Trong lúc chờ, bạn có thể chuyển tiến độ sang máy khác bằng <b>Tôi → Xuất dữ liệu</b> rồi <b>Nhập dữ liệu</b> ở máy kia.</p></div>`; return; }
  if (!Cloud.ready){ v.innerHTML=`<div class="glass card">Đang kết nối…</div>`; return; }
  const draw=()=>{
    v.innerHTML=`<div class="glass card" style="max-width:520px;margin:0 auto">
      <div class="seg glass" id="am" style="margin-bottom:18px"><button data-m="in" class="${mode==="in"?"on":""}">Đăng nhập</button><button data-m="up" class="${mode==="up"?"on":""}">Tạo tài khoản</button><button data-m="reset" class="${mode==="reset"?"on":""}">Quên mật khẩu</button></div>
      <form id="af" class="stack" novalidate>
        ${mode==="up"?`<label class="small muted" for="an">Tên hiển thị</label><input class="input" id="an" autocomplete="name" required placeholder="Ví dụ: Minh Anh" value="${esc(st.profile.name)}">
        <label class="small muted" for="au">Tên người dùng (duy nhất, để bạn bè tìm bạn)</label><div class="uname"><span>@</span><input class="input" id="au" autocomplete="username" required placeholder="minhanh" maxlength="20" value="${esc(st.profile.username||"")}"></div><div class="small" id="aum"></div>`:""}
        <label class="small muted" for="ae">Email</label><input class="input" id="ae" type="email" autocomplete="email" inputmode="email" required placeholder="ban@email.com">
        ${mode!=="reset"?`<label class="small muted" for="ap">Mật khẩu</label><input class="input" id="ap" type="password" autocomplete="${mode==="up"?"new-password":"current-password"}" minlength="6" required placeholder="Ít nhất 6 ký tự">`:""}
        <button class="btn primary lg block" type="submit">${mode==="in"?"Đăng nhập":mode==="up"?"Tạo tài khoản":"Gửi link đặt lại mật khẩu"}</button>
        <div id="amsg" aria-live="polite"></div>
      </form>
      <p class="small muted" style="margin-top:12px">${mode==="up"?"Tiến độ đang có trên máy này sẽ được gộp vào tài khoản mới, không mất gì.":"Đăng nhập để tiếp tục đúng chỗ đang học trên mọi thiết bị."}</p></div>`;
    const au=$("#au",v); if (au){ let t; au.oninput=()=>{ au.value=au.value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").replace(/[^a-z0-9_.]/g,""); clearTimeout(t); const m=$("#aum",v); if(au.value.length<3){ m.textContent=""; return; } t=setTimeout(async()=>{ const ok=await Cloud.usernameFree(au.value); m.innerHTML=ok?`<span style="color:#4F7A3A">✓ @${esc(au.value)} còn trống</span>`:`<span style="color:#B23A48">✗ @${esc(au.value)} đã có người dùng</span>`; },350); };
      const an=$("#an",v); if (an && !au.value) an.addEventListener("change",()=>{ if(!au.value){ au.value=an.value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").replace(/[^a-z0-9]/g,""); au.oninput(); } }); }
    const seg=$("#am",v); requestAnimationFrame(()=>segLens(seg)); $$("button",seg).forEach(b=>b.onclick=e=>{ e.preventDefault(); mode=b.dataset.m; draw(); });
    $("#af",v).onsubmit=async e=>{ e.preventDefault(); const msg=$("#amsg",v); const btn=$("button[type=submit]",v);
      const email=$("#ae",v).value.trim(), pw=$("#ap",v)?$("#ap",v).value:"", name=$("#an",v)?$("#an",v).value.trim():"";
      if(!/^\S+@\S+\.\S+$/.test(email)){ msg.innerHTML=`<div class="feedback no">Email chưa đúng định dạng.</div>`; return; }
      if(mode!=="reset" && pw.length<6){ msg.innerHTML=`<div class="feedback no">Mật khẩu cần ít nhất 6 ký tự.</div>`; return; }
      if(mode==="up" && !name){ msg.innerHTML=`<div class="feedback no">Hãy nhập tên hiển thị.</div>`; return; }
      const uname=$("#au",v)?$("#au",v).value.trim().toLowerCase():"";
      if(mode==="up" && !/^[a-z0-9_.]{3,20}$/.test(uname)){ msg.innerHTML=`<div class="feedback no">Tên người dùng gồm 3–20 ký tự: chữ thường không dấu, số, dấu chấm hoặc gạch dưới.</div>`; return; }
      if(mode==="up" && !(await Cloud.usernameFree(uname))){ msg.innerHTML=`<div class="feedback no">@${esc(uname)} đã có người dùng. Hãy chọn tên khác.</div>`; return; }
      btn.disabled=true; msg.innerHTML=`<div class="small muted">Đang xử lý…</div>`;
      try{
        if(mode==="in"){ await Cloud.signIn(email,pw); msg.innerHTML=`<div class="feedback ok">Đăng nhập thành công. Đang đồng bộ tiến độ…</div>`; afterLogin&&afterLogin(); }
        else if(mode==="up"){ if(name) st.profile.name=name; save(); st.profile.username=uname; save(); const r=await Cloud.signUp(name,email,pw,uname);
          msg.innerHTML = r.needConfirm?`<div class="feedback ok">Đã tạo tài khoản. Hãy mở email <b>${esc(email)}</b> và bấm link xác nhận, sau đó quay lại đăng nhập.</div>`:`<div class="feedback ok">Tạo tài khoản thành công!</div>`; if(!r.needConfirm) afterLogin&&afterLogin(); }
        else { await Cloud.reset(email); msg.innerHTML=`<div class="feedback ok">Đã gửi link đặt lại mật khẩu tới ${esc(email)}.</div>`; }
      }catch(err){ msg.innerHTML=`<div class="feedback no">${esc(err.message)}</div>`; }
      btn.disabled=false; };
  };
  draw();
}
function syncStatus(){
  if (!Cloud.enabled) return "Chỉ lưu trên máy này";
  if (!Cloud.user) return "Chưa đăng nhập";
  if (Cloud.syncing) return "Đang đồng bộ…";
  if (Cloud.error) return "Lỗi đồng bộ: "+Cloud.error;
  return Cloud.lastSync ? "Đã đồng bộ lúc "+Cloud.lastSync.toLocaleTimeString("vi-VN",{hour:"2-digit",minute:"2-digit"}) : "Đã đăng nhập";
}
route(/^\/account$/, ()=>{
  const v=view();
  if (Cloud.user){
    v.innerHTML=`${backLink("/me","Tôi")}<div class="glass card reveal" style="max-width:560px;margin:0 auto">
      <div class="row"><span class="avatar blk c-terra" style="width:56px;height:56px;font-size:24px">${esc((Cloud.name()||"?")[0].toUpperCase())}</span><div><h3 style="font-size:22px">${esc(Cloud.name())}</h3><div class="muted small">${esc(Cloud.user.email)}</div></div></div>
      <hr class="sep"><p id="ss">${esc(syncStatus())}</p>
      <div class="row wrap"><button class="btn primary" id="sn">${ic("repeat",'width="16" height="16"')} Đồng bộ ngay</button><button class="btn" id="pw">Đổi mật khẩu</button><button class="btn bad" id="so">Đăng xuất</button></div>
      <div id="pwbox"></div>
      <p class="small muted" style="margin-top:14px">Tiến độ tự đồng bộ vài giây sau mỗi lần bạn học, và khi bạn đóng app. Đăng nhập cùng email trên điện thoại, máy tính bảng hay máy tính để học tiếp.</p></div>`;
    $("#sn",v).onclick=async()=>{ await Cloud.sync(); $("#ss",v).textContent=syncStatus(); toast("Đã đồng bộ"); };
    $("#so",v).onclick=async()=>{ await Cloud.signOut(); toast("Đã đăng xuất. Tiến độ vẫn còn trên máy này."); render(); };
    $("#pw",v).onclick=()=>{ $("#pwbox",v).innerHTML=`<div class="row wrap" style="margin-top:12px"><input class="input" id="np" type="password" placeholder="Mật khẩu mới (≥ 6 ký tự)" autocomplete="new-password" style="max-width:280px"><button class="btn" id="npb">Lưu</button></div>`;
      $("#npb",v).onclick=async()=>{ try{ await Cloud.updatePassword($("#np",v).value); toast("Đã đổi mật khẩu"); $("#pwbox",v).innerHTML=""; }catch(e){ toast(e.message); } }; };
  } else {
    v.innerHTML=`${backLink("/me","Tôi")}<div class="reveal" style="text-align:center;margin-bottom:18px"><div class="eyebrow">Tài khoản</div><h1 style="font-size:clamp(28px,5vw,44px)">Học liền mạch trên mọi thiết bị</h1></div><div id="af2"></div>`;
    accountForms($("#af2",v),"in",()=>setTimeout(()=>go("/"),600));
  }
});
App.afterSync = () => { applyTheme(); renderChips(); const h=location.hash; if (!st.profile.onboarded) return; if (/^#\/?$|^#\/me|^#\/account/.test(h) || !h) render(); };

/* expose helpers for feature modules (chat.js) */
Object.assign(App,{unitDone,currentUnit,ic3,route,view,$,$$,esc,shuffle,backLink,reveal,popWord,COMMON,todayRec,ymd,speakBtn,wordSpans,DICT,render});

/* ======================= BOOT ======================= */
function brandLogo(){ const l=$("#brandLogo"); if(l && !l.firstChild) l.innerHTML=Fun.logo(42); }
function applyTheme(){ document.documentElement.dataset.theme = st.settings.theme==="dark"?"dark":"light"; const m=$('meta[name="theme-color"]'); if(m) m.content = st.settings.theme==="dark"?"#2A201A":"#ECE3D4"; }
function boot(){
  applyTheme(); brandLogo(); renderChips();
  addEventListener("scroll",()=>{ const y=scrollY; const tb=$(".topbar"); if(tb) tb.classList.toggle("scrolled",y>12); $$(".blob").forEach((b,i)=>b.style.translate=`0 ${y*(i+1)*-.06}px`); },{passive:true});
  render();
  if (window.Cloud){ let wasReady=false, wasUser=null; Cloud.on(()=>{ renderChips(); const ss=$("#ss"); if(ss) ss.textContent=syncStatus(); const h=location.hash.slice(1); if ((Cloud.ready&&!wasReady || (Cloud.user&&Cloud.user.id)!==wasUser) && h==="/account") render(); wasReady=Cloud.ready; wasUser=Cloud.user&&Cloud.user.id; }); Cloud.init(); }
  if ("serviceWorker" in navigator && (location.protocol==="https:"||location.hostname==="localhost")) navigator.serviceWorker.register("sw.js").catch(()=>{});
}
document.readyState==="loading"?addEventListener("DOMContentLoaded",boot):boot();
})();
