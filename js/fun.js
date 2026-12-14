/* English Everyday — motivation layer: mascot, sounds, haptics, levels, badges, greetings, results */
(function(){
const F = window.Fun = {};
const st = () => window.App.state;
const esc = s => String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const pick = a => a[Math.floor(Math.random()*a.length)];
const SURNAMES = ["nguyễn","trần","lê","phạm","hoàng","huỳnh","phan","vũ","võ","đặng","bùi","đỗ","hồ","ngô","dương","lý","đinh","trịnh","mai","đoàn","lương","cao","tạ","lâm"];
/* Vietnamese given name: "Bùi Khôi" → Khôi, "Khôi Bùi" → Khôi, "Anna Lee" → Anna Lee's first name */
F.name = () => { const p=(st().profile.name||"").trim().split(/\s+/).filter(Boolean); if(!p.length) return "bạn"; if(p.length===1) return p[0];
  const last=p[p.length-1].toLowerCase(), first=p[0].toLowerCase();
  if (SURNAMES.includes(first)) return p[p.length-1]; if (SURNAMES.includes(last)) return p[0];
  return /[à-ỹđ]/i.test(p.join(""))?p[p.length-1]:p[0]; };
F.fill = s => s.replace(/\{name\}/g, F.name());

/* ---------------- Mascot "Gốm": a little clay pot with feelings ---------------- */
const EYES = {
  open:'<ellipse cx="38" cy="58" rx="4.2" ry="5.2" fill="#2B1B12"/><ellipse cx="62" cy="58" rx="4.2" ry="5.2" fill="#2B1B12"/><circle cx="39.4" cy="56.2" r="1.4" fill="#fff"/><circle cx="63.4" cy="56.2" r="1.4" fill="#fff"/>',
  smile:'<path d="M33 59q5-6 10 0M57 59q5-6 10 0" stroke="#2B1B12" stroke-width="3" fill="none" stroke-linecap="round"/>',
  wide:'<circle cx="38" cy="57" r="6" fill="#fff"/><circle cx="62" cy="57" r="6" fill="#fff"/><circle cx="38" cy="58" r="3.6" fill="#2B1B12"/><circle cx="62" cy="58" r="3.6" fill="#2B1B12"/>',
  sad:'<ellipse cx="38" cy="60" rx="3.8" ry="4.6" fill="#2B1B12"/><ellipse cx="62" cy="60" rx="3.8" ry="4.6" fill="#2B1B12"/><path d="M31 53l10-3M69 53l-10-3" stroke="#2B1B12" stroke-width="2.6" stroke-linecap="round"/>',
  sleepy:'<path d="M33 60h10M57 60h10" stroke="#2B1B12" stroke-width="3" stroke-linecap="round"/>',
  look:'<ellipse cx="40" cy="56" rx="4" ry="5" fill="#2B1B12"/><ellipse cx="64" cy="56" rx="4" ry="5" fill="#2B1B12"/><path d="M32 49l10-2M58 47l10 2" stroke="#2B1B12" stroke-width="2.4" stroke-linecap="round"/>',
  heart:'<path d="M38 63l-6-6a3.6 3.6 0 0 1 6-4 3.6 3.6 0 0 1 6 4zM62 63l-6-6a3.6 3.6 0 0 1 6-4 3.6 3.6 0 0 1 6 4z" fill="#C0392B"/>'
};
const MOUTH = {
  smile:'<path d="M42 70q8 8 16 0" stroke="#2B1B12" stroke-width="3" fill="none" stroke-linecap="round"/>',
  grin:'<path d="M40 68q10 14 20 0z" fill="#2B1B12"/><path d="M44 72q6 4 12 0" fill="#E07A6A"/>',
  o:'<ellipse cx="50" cy="72" rx="4.6" ry="5.6" fill="#2B1B12"/>',
  flat:'<path d="M43 72h14" stroke="#2B1B12" stroke-width="3" stroke-linecap="round"/>',
  sad:'<path d="M42 75q8-7 16 0" stroke="#2B1B12" stroke-width="3" fill="none" stroke-linecap="round"/>',
  hmm:'<path d="M44 73q4-3 8 0t8 0" stroke="#2B1B12" stroke-width="2.6" fill="none" stroke-linecap="round"/>'
};
const MOODS = {
  happy:["open","smile",true], cheer:["smile","grin",true], proud:["smile","smile",true], love:["heart","grin",true],
  wow:["wide","o",false], think:["look","hmm",false], sad:["sad","sad",false], worried:["sad","flat",false], sleepy:["sleepy","flat",false]
};
F.mascot = function(mood="happy", size=96, cls=""){
  const [e,m,blush] = MOODS[mood]||MOODS.happy;
  const extra = mood==="cheer"||mood==="love" ? '<g class="m-spark"><path d="M10 22l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#E9B44C"/><path d="M88 14l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#E9B44C"/></g>'
    : mood==="sleepy" ? '<text x="74" y="30" font-size="14" font-weight="800" fill="#8C8F6E" font-family="-apple-system,sans-serif">z</text><text x="84" y="20" font-size="10" font-weight="800" fill="#8C8F6E" font-family="-apple-system,sans-serif">z</text>'
    : mood==="think" ? '<circle cx="84" cy="24" r="3" fill="#A48C72"/><circle cx="91" cy="14" r="4.4" fill="#A48C72"/>' : "";
  return `<svg class="mascot mood-${mood} ${cls}" width="${size}" height="${size}" viewBox="0 0 100 100" role="img" aria-label="Gốm đang ${({happy:"vui",cheer:"ăn mừng",proud:"tự hào",love:"rất thích",wow:"ngạc nhiên",think:"suy nghĩ",sad:"buồn",worried:"lo lắng",sleepy:"buồn ngủ"})[mood]||"vui"}">
    <defs><linearGradient id="gm-b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#D98F6E"/><stop offset=".55" stop-color="#C1795E"/><stop offset="1" stop-color="#9A4E36"/></linearGradient>
    <linearGradient id="gm-r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E5A688"/><stop offset="1" stop-color="#B8654A"/></linearGradient></defs>
    <ellipse cx="50" cy="95" rx="26" ry="3.5" fill="rgba(60,35,20,.18)"/>
    <g class="m-body">
      <path d="M26 34h48c2 0 3 2 2 4-3 4-3 8 1 13 8 10 8 26-2 34-7 6-17 9-25 9s-18-3-25-9c-10-8-10-24-2-34 4-5 4-9 1-13-1-2 0-4 2-4z" fill="url(#gm-b)"/>
      <path d="M33 44c-6 8-7 20-1 28" stroke="rgba(255,240,225,.35)" stroke-width="4" fill="none" stroke-linecap="round"/>
      <rect x="22" y="26" width="56" height="11" rx="5.5" fill="url(#gm-r)"/>
      <path d="M30 86c6 4 13 6 20 6s14-2 20-6" stroke="rgba(60,25,10,.25)" stroke-width="2" fill="none"/>
      ${blush?'<ellipse cx="29" cy="68" rx="5" ry="3" fill="#E5867A" opacity=".55"/><ellipse cx="71" cy="68" rx="5" ry="3" fill="#E5867A" opacity=".55"/>':""}
      ${EYES[e]}${MOUTH[m]}
      <path d="M50 26c-1-6 2-11 8-13-1 6-3 10-8 13z" fill="#8C8F6E"/><path d="M50 26c-3-5-8-6-12-5 3 4 7 6 12 5z" fill="#6B7152"/>
    </g>${extra}</svg>`;
};

/* ---------------- Sound effects (Web Audio, no files) ---------------- */
let ac=null;
function tone(freq, start, dur, type="sine", vol=.16){
  const t0 = ac.currentTime + start; const o = ac.createOscillator(), g = ac.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t0); g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(vol, t0+.015); g.gain.exponentialRampToValueAtTime(.0001, t0+dur);
  o.connect(g).connect(ac.destination); o.start(t0); o.stop(t0+dur+.05);
}
const SFX = {
  right:()=>{ tone(880,0,.12,"triangle"); tone(1318.5,.08,.22,"triangle"); },
  wrong:()=>{ tone(220,0,.18,"sine",.12); tone(185,.1,.25,"sine",.1); },
  combo:()=>{ [659,784,988,1319].forEach((f,i)=>tone(f,i*.06,.18,"triangle",.13)); },
  done:()=>{ [523,659,784].forEach((f,i)=>tone(f,i*.09,.5,"triangle",.12)); tone(1046,.3,.7,"sine",.1); },
  level:()=>{ [523,659,784,1046,1318].forEach((f,i)=>tone(f,i*.08,.45,"triangle",.12)); },
  tap:()=>tone(1200,0,.05,"sine",.06),
  badge:()=>{ tone(988,0,.15,"sine",.12); tone(1480,.1,.4,"sine",.12); }
};
F.sfx = name => { const s=st().settings; if (s.sound===false || !SFX[name]) return; try{ ac = ac || new (window.AudioContext||window.webkitAudioContext)(); if (ac.state==="suspended") ac.resume(); SFX[name](); }catch(e){} };
F.buzz = pattern => { const s=st().settings; if (s.haptics===false) return; try{ navigator.vibrate && navigator.vibrate(pattern); }catch(e){} };

/* ---------------- Levels ---------------- */
const NEED = n => Math.round(80*Math.pow(n,1.55)); // XP to go from level n to n+1
F.level = xp => { let lv=1, rest=xp||0; while (rest >= NEED(lv)){ rest -= NEED(lv); lv++; } return {lv, cur:rest, next:NEED(lv), pct:Math.round(rest/NEED(lv)*100)}; };
const TITLES = ["Mầm non","Tập nói","Tự tin dần","Giao tiếp được","Trôi chảy dần","Chuyên nghiệp","Thành thạo","Bậc thầy"];
F.title = lv => TITLES[Math.min(TITLES.length-1, Math.floor((lv-1)/4))];
F.goalXP = () => Math.round((st().profile.goalMin||60)*2.5);

/* ---------------- Badges ---------------- */
F.BADGES = [
 ["first","Bước đầu tiên","Hoàn thành phần học đầu tiên","star", s=>Object.values(s.units).some(u=>Object.keys(u).length)],
 ["unit1","Xong bài 1","Hoàn thành trọn vẹn một bài","book", s=>doneUnits(s)>=1],
 ["unit6","Nền móng vững","Hoàn thành 6 bài","book", s=>doneUnits(s)>=6],
 ["unit12","Nửa chặng đường","Hoàn thành 12 bài","book", s=>doneUnits(s)>=12],
 ["unit24","Về đích","Hoàn thành cả 24 bài","star", s=>doneUnits(s)>=24],
 ["streak3","3 ngày liền","Học 3 ngày liên tiếp","flame", s=>s.streak.count>=3],
 ["streak7","Một tuần không nghỉ","Học 7 ngày liên tiếp","flame", s=>s.streak.count>=7],
 ["streak30","Thói quen thép","Học 30 ngày liên tiếp","flame", s=>s.streak.count>=30],
 ["w50","50 từ","Có 50 từ trong lịch ôn","cards", s=>learned(s)>=50],
 ["w300","300 từ","Có 300 từ trong lịch ôn","cards", s=>learned(s)>=300],
 ["w1000","1.000 từ","Có 1.000 từ trong lịch ôn","cards", s=>learned(s)>=1000],
 ["speak20","Dám nói","Luyện nói 20 lượt","mic", s=>Object.values(s.days).reduce((a,d)=>a+(d.speak||[]).length,0)>=20],
 ["speak90","Giọng chuẩn","Đạt 90 điểm phát âm một câu","mic", s=>Object.values(s.speakBest).some(v=>v>=90)],
 ["perfect","Điểm tuyệt đối","Làm đúng 100% bài tập của một bài","star", s=>Object.values(s.units).some(u=>u.ex===100)],
 ["chat3","Bạn trò chuyện","Hoàn thành 3 cuộc trò chuyện","chat", s=>(s.chats||[]).length>=3],
 ["chat20","Nói như gió","Hoàn thành 20 cuộc trò chuyện","chat", s=>(s.chats||[]).length>=20],
 ["reader5","Mọt sách","Đọc xong 5 bài trong thư viện","book", s=>Object.keys(s.library).length>=5],
 ["goal150","Vượt chỉ tiêu","Đạt 150% chỉ tiêu XP trong một ngày","bolt", s=>Object.values(s.days).some(d=>d.xp>=F.goalXP()*1.5)],
 ["early","Chim sớm","Học trước 7 giờ sáng","sun", s=>!!(s.flags&&s.flags.early)],
 ["owl","Cú đêm","Học sau 10 giờ tối","moon", s=>!!(s.flags&&s.flags.owl)],
 ["fixer","Sửa là nhớ","Dọn sạch 10 câu khỏi sổ lỗi sai","repeat", s=>(s.flags&&s.flags.fixed||0)>=10]
];
function doneUnits(s){ return window.UNITS.filter(u=>{ const x=s.units[u.id]; return x && ["vocab","grammar","ex","read","listen","speak","write"].every(p=>x[p]!=null); }).length; }
function learned(s){ return Object.values(s.cards).filter(c=>!c.isNew).length; }
F.checkBadges = function(){
  const s=st(); s.badges = s.badges||{}; const got=[];
  for (const [id,name,desc,icon,fn] of F.BADGES){ if (!s.badges[id]){ try{ if (fn(s)){ s.badges[id]=new Date().toISOString().slice(0,10); got.push([name,desc]); } }catch(e){} } }
  got.forEach(([n,d],i)=>setTimeout(()=>F.celebrate({mood:"proud",title:"Huy hiệu mới: "+n,sub:d,sfx:"badge",small:true}),400+i*1800));
  return got.length;
};

/* ---------------- Celebration overlay ---------------- */
let cq=[], cbusy=false;
F.celebrate = function(o){ cq.push(o); if(!cbusy) nextC(); };
function nextC(){ const o=cq.shift(); if(!o){ cbusy=false; return; } cbusy=true; showC(o, ()=>setTimeout(nextC,250)); }
function showC({mood="cheer",title,sub="",sfx="done",small=false,action=null}, done){
  F.sfx(sfx); F.buzz(small?[20]:[30,40,60]);
  const el=document.createElement("div"); el.className="celebrate"+(small?" small":"");
  el.innerHTML=`<div class="celebrate-card blk c-sand" role="status">${F.mascot(mood,small?64:120,"bounce")}<div><h3>${esc(title)}</h3>${sub?`<p>${esc(sub)}</p>`:""}${action?`<a class="btn primary sm" href="${action[1]}">${esc(action[0])}</a>`:""}</div></div>`;
  document.body.appendChild(el);
  if (!small && window.App && App.confetti) App.confetti();
  let closed=false; const close=()=>{ if(closed) return; closed=true; el.classList.add("out"); setTimeout(()=>{ el.remove(); done&&done(); },400); };
  el.onclick=e=>{ if(!e.target.closest("a")) close(); };
  setTimeout(close, small?3200:4200);
};

/* ---------------- Session XP (for result screens) ---------------- */
let sessionXP=0; F.sessionStart=()=>{ sessionXP=0; }; F.addSession=n=>{ sessionXP+=n; }; F.sessionXP=()=>sessionXP;

/* ---------------- Result card ---------------- */
const MSG = {
  top:["Xuất sắc, {name}! Không còn gì để chê.","Đỉnh thật sự. Giữ phong độ này nhé, {name}!","Hoàn hảo! Não bạn đang ghi nhớ rất tốt."],
  good:["Tốt lắm, {name}! Chỉ còn vài chỗ nhỏ thôi.","Ổn áp rồi đó. Ôn lại câu sai là chắc kiến thức.","Rất khá! Thêm một lượt nữa là lên điểm tối đa."],
  mid:["Khá rồi, {name}. Làm thêm một lượt sẽ chắc hơn nhiều.","Đang đúng hướng. Sai chính là lúc não ghi nhớ sâu nhất.","Được hơn nửa rồi. Xem lại câu sai rồi thử lần nữa nhé."],
  low:["Bài này hơi khó nhỉ, {name}. Không sao, mình làm lại cùng nhau.","Ai mới học cũng vậy cả. Lần thứ hai thường tăng điểm rất rõ.","Đừng nản nhé. Đọc lại phần ngữ pháp rồi quay lại, Gốm đợi bạn."]
};
F.band = sc => sc>=90?"top":sc>=75?"good":sc>=50?"mid":"low";
F.moodFor = sc => ({top:"cheer",good:"proud",mid:"think",low:"sad"})[F.band(sc)];
F.message = sc => F.fill(pick(MSG[F.band(sc)]));
F.stars = sc => sc>=90?3:sc>=70?2:sc>=40?1:0;
F.result = function(sc, extraHTML="", title=""){
  const xp=F.sessionXP(); const stars=F.stars(sc);
  setTimeout(()=>{ F.sfx(sc>=50?"done":"wrong"); F.buzz(sc>=50?[20,30,40]:[60]); const n=document.querySelector(".xp-count"); if(n){ let v=0; const step=Math.max(1,Math.ceil(xp/30)); const t=setInterval(()=>{ v=Math.min(xp,v+step); n.textContent="+"+v; if(v>=xp) clearInterval(t); },28); } },150);
  return `<div class="result glass card" style="max-width:640px;margin:0 auto;text-align:center;padding:30px 24px">
    ${F.mascot(F.moodFor(sc),118,"bounce")}
    <div class="stars" aria-label="${stars} sao">${[0,1,2].map(i=>`<svg class="${i<stars?"on":""}" style="animation-delay:${.25+i*.18}s" viewBox="0 0 24 24" width="40" height="40"><path d="M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.4l-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9z"/></svg>`).join("")}</div>
    ${title?`<div class="eyebrow" style="margin-top:6px">${esc(title)}</div>`:""}
    <div class="score ${sc>=80?"hi":sc>=60?"mid":"lo"}" style="margin-top:6px">${sc}%</div>
    <p class="sub" style="margin-top:8px">${esc(F.message(sc))}</p>
    ${xp?`<div class="xp-pill"><b class="xp-count">+0</b> XP</div>`:""}
    ${extraHTML}</div>`;
};

/* ---------------- Contextual greeting ---------------- */
F.lastActiveGap = function(){
  const s=st(); const today=new Date(); const keys=Object.keys(s.days).filter(d=>s.days[d].xp>0).sort();
  const t=localDate(today); const prev=keys.filter(k=>k<t).pop();
  if (!prev) return null;
  return Math.round((new Date(t+"T00:00")-new Date(prev+"T00:00"))/864e5);
};
function localDate(d){ const z=new Date(d.getTime()-d.getTimezoneOffset()*6e4); return z.toISOString().slice(0,10); }
F.greeting = function(){
  const s=st(); const h=new Date().getHours(); const name=F.name();
  const today=s.days[localDate(new Date())]||{xp:0,sec:0}; const goal=F.goalXP(); const pct=Math.round(today.xp/goal*100);
  const gap=F.lastActiveGap(); const yest=s.days[localDate(new Date(Date.now()-864e5))];
  const hello = h<5?"Khuya rồi":h<11?"Chào buổi sáng":h<13?"Chào buổi trưa":h<18?"Chào buổi chiều":"Chào buổi tối";
  if (pct>=150) return {title:`Hôm nay bạn quá đỉnh, ${name}!`,sub:`Đã đạt ${pct}% chỉ tiêu. Chỉ những người học nghiêm túc nhất mới làm được vậy.`,mood:"love"};
  if (pct>=100) return {title:`Vượt chỉ tiêu rồi, ${name}!`,sub:`Bạn đã đạt ${pct}% chỉ tiêu hôm nay. Học thêm chút nữa hay nghỉ ngơi đều xứng đáng.`,mood:"cheer"};
  if (gap!=null && gap>=3 && today.xp===0) return {title:`Lâu rồi không gặp, ${name}!`,sub:`Đã ${gap} ngày rồi đấy, Gốm nhớ bạn. Mình ôn nhẹ 3 phút cho nóng máy nhé?`,mood:"sad",cta:true};
  if (s.flags && s.flags.shieldUsed===localDate(new Date())) return {title:`${hello}, ${name}!`,sub:`Hôm qua bạn vắng, nhưng khiên đã giữ chuỗi ${s.streak.count} ngày. Hôm nay học tiếp nhé!`,mood:"wow"};
  if (h>=20 && today.xp===0 && s.streak.count>0) return {title:`${name} ơi, giữ chuỗi ${s.streak.count} ngày nhé!`,sub:"Chỉ cần 3 phút trước khi ngủ là chuỗi tiếp tục.",mood:"worried",cta:true};
  if (h<5 || h>=23) return {title:`${hello}, ${name}`,sub:today.xp?"Học khuya chăm quá! Ôn thêm vài thẻ rồi đi ngủ nhé, ngủ đủ giúp nhớ từ lâu hơn.":"Muộn rồi, chỉ ôn 3 phút thôi rồi nghỉ nhé.",mood:"sleepy",cta:!today.xp};
  if (today.xp>0) return {title:`${hello}, ${name}!`,sub:`Bạn đã đạt ${pct}% chỉ tiêu hôm nay. Còn ${Math.max(0,goal-today.xp)} XP nữa là xong.`,mood:"happy"};
  if (yest && yest.xp>0) return {title:`${hello}, ${name}!`,sub:`Hôm qua bạn học ${Math.round(yest.sec/60)} phút và kiếm ${yest.xp} XP. Hôm nay tiếp tục nhé!`,mood:"happy"};
  return {title:`${hello}, ${name}!`,sub:"Sẵn sàng cho buổi học hôm nay chưa? Bắt đầu với việc đầu tiên bên dưới nhé.",mood:"happy"};
};
})();
