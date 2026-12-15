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

/* ---------------- Mascot "Cacao": a chocolate bicolor cat with amber eyes and a gold bell ---------------- */
const FURS={cacao:["#93604A","#6E412E","#43251A"],ginger:["#F5BC78","#DE8B43","#A9561E"],black:["#5E5A66","#302D36","#141217"],grey:["#C3C6CE","#8F939E","#5C606B"],cream:["#FFFAF2","#F3E6D4","#D6C2A6"],calico:["#EDC48F","#C98A4B","#6E4224"]};
const ACC={
 nonla:'<path d="M20 31L60 2l40 29q-40 9-80 0z" fill="url(#cc-straw)"/><path d="M60 2L38 33M60 2L50 35M60 2L70 35M60 2L82 33" stroke="#A87A35" stroke-width=".9" opacity=".55"/><path d="M20 31q40 9 80 0" stroke="#9C6E2C" stroke-width="1.6" fill="none"/>',
 hachimaki:'<path d="M23 35q37-12 74 0v6q-37-12-74 0z" fill="#FFFDF7"/><circle cx="60" cy="30.5" r="3.8" fill="#D33B3B"/><path d="M96 37l13-5-3 6 6 4-14-1z" fill="#FFFDF7"/><path d="M23 41q37-12 74 0" stroke="#E5DCCB" stroke-width="1" fill="none"/>',
 stationcap:'<path d="M35 27q25-26 50 0z" fill="#22305A"/><rect x="35" y="22" width="50" height="5.4" rx="2" fill="#D9A93A"/><path d="M37 27q23 6 46 0l4 3q-27 9-54 0z" fill="#121A31"/><path d="M55 14h10l-5 6z" fill="#D9A93A"/><circle cx="60" cy="13" r="2.4" fill="#C0392B"/>',
 sakuraclip:'<g transform="translate(85 27)">'+[0,72,144,216,288].map(a=>`<ellipse cx="0" cy="-4.6" rx="3.4" ry="4.6" fill="#F7B7C8" stroke="#E58AA5" stroke-width=".6" transform="rotate(${a})"/>`).join("")+'<circle r="2" fill="#F2C94C"/></g>',
 kabuto:'<path d="M26 35Q60-3 94 35v4Q60 29 26 39z" fill="#2B2E3F"/><path d="M27 37l-11 8 13-3zM93 37l11 8-13-3z" fill="#2B2E3F"/><path d="M33 31q27-13 54 0" stroke="#C0392B" stroke-width="1.8" fill="none"/><path d="M60 15L43-6M60 15l17-21" stroke="#E2B54A" stroke-width="3.4" stroke-linecap="round"/><circle cx="60" cy="17" r="4.4" fill="url(#cc-bell)"/>',
 captain:'<path d="M33 27q0-19 27-19t27 19z" fill="#FAFAF7"/><rect x="33" y="22" width="54" height="6" fill="#1E2B4D"/><path d="M36 28q24 8 48 0l-3 4q-21 7-42 0z" fill="#111827"/><path d="M55 13q5-4 10 0l-5 7z" fill="#E2B54A"/>',
 beanie:'<path d="M29 32q0-26 31-26t31 26z" fill="#C9473C"/><rect x="28" y="26" width="64" height="9" rx="4" fill="#A9352C"/><path d="M37 28v6M45 28v6M53 28v6M61 28v6M69 28v6M77 28v6M85 28v6" stroke="#8E2A22" stroke-width="1.2"/><circle cx="60" cy="6" r="6" fill="#F3E6D3"/>',
 tophat:'<rect x="42" y="-8" width="36" height="30" rx="3" fill="#1B1B22"/><rect x="42" y="13" width="36" height="5" fill="#8E2A3A"/><ellipse cx="60" cy="23" rx="29" ry="5" fill="#0E0E12"/><path d="M47-4v20" stroke="rgba(255,255,255,.12)" stroke-width="3"/>',
 crownhat:'<path d="M39 25l2-17 9 9 10-13 10 13 9-9 2 17z" fill="url(#cc-bell)" stroke="#A97716" stroke-width=".8"/><rect x="39" y="21" width="42" height="5" rx="2" fill="#C99A2E"/><circle cx="60" cy="5" r="2.6" fill="#D33B3B"/><circle cx="41" cy="8.5" r="2" fill="#3B6FD3"/><circle cx="79" cy="8.5" r="2" fill="#3B6FD3"/>',
 bowtie:'<path d="M60 80L46 72.5v15zM60 80l14-7.5v15z" fill="#B23A48"/><path d="M48 75l6 3M72 75l-6 3" stroke="#8E2A3A" stroke-width="1"/><circle cx="60" cy="80" r="3.8" fill="#8E2A3A"/>',
 scarf:'<path d="M36 76q24 11 48 0" stroke="#B5463A" stroke-width="9.5" fill="none" stroke-linecap="round"/><path d="M37 77q23 9 46 0" stroke="#E8C66A" stroke-width="1.4" fill="none" stroke-dasharray="3 4"/><path d="M70 80l7 22-9 1-4-20z" fill="#B5463A"/><path d="M69 97l8-1M68 92l8-1" stroke="#E8C66A" stroke-width="1.3"/>',
 bandana:'<path d="M37 75q23 9 46 0L60 101z" fill="#2F4A7A"/>'+[[50,82],[60,86],[70,82],[55,92],[65,92],[60,97]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.3" fill="#F3EDE0"/>`).join(""),
 haori:'<path d="M28 104c-5-16 4-28 19-30l6 36q-15 1-25-6z" fill="#3B4A78"/><path d="M92 104c5-16-4-28-19-30l-6 36q15 1 25-6z" fill="#3B4A78"/><path d="M47 74l6 36M73 74l-6 36" stroke="#D9B25A" stroke-width="2.2"/><circle cx="36" cy="92" r="3.4" fill="none" stroke="#F3EDE0" stroke-width="1.2"/><circle cx="84" cy="92" r="3.4" fill="none" stroke="#F3EDE0" stroke-width="1.2"/>',
 aodai:'<path d="M28 104c-5-16 4-28 19-30l6 36q-15 1-25-6z" fill="#C2363B"/><path d="M92 104c5-16-4-28-19-30l-6 36q15 1 25-6z" fill="#C2363B"/><path d="M47 74l6 36M73 74l-6 36" stroke="#F0C75A" stroke-width="1.8"/>'+[[36,88],[40,98],[84,88],[80,98],[33,100],[87,100]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.6" fill="#F0C75A"/>`).join(""),
 roundglasses:'<g fill="rgba(255,255,255,.14)" stroke="#C9A24A" stroke-width="2"><circle cx="45" cy="50" r="12.6"/><circle cx="75" cy="50" r="12.6"/></g><path d="M57.6 49q2.4-2.6 4.8 0M32.6 48l-8-3M87.4 48l8-3" stroke="#C9A24A" stroke-width="2" fill="none"/>',
 sunglasses:'<path d="M31 43h27q0 15-13.5 15T31 43zM62 43h27q0 15-13.5 15T62 43z" fill="#151820" opacity=".93"/><path d="M58 45h4M31 44l-7-3M89 44l7-3" stroke="#151820" stroke-width="2.4"/><path d="M35 46h8M66 46h8" stroke="#fff" stroke-width="1.8" opacity=".45" stroke-linecap="round"/>'
};
F.ACC = ACC;
function curWear(){ try{ return (window.App&&App.state.game&&App.state.game.wear)||{}; }catch(e){ return {}; } }
function catSVG(mood="happy", size=120, opts={}){
  const fur = opts.fur||"cacao"; const FC = FURS[fur]||FURS.cacao; const fid = "cc-fur-"+fur;
  const W = opts.wear || (fur==="cacao" ? curWear() : {}); const acc = k => (W[k] && ACC[W[k]]) ? `<g class="acc acc-${k}">${ACC[W[k]]}</g>` : "";
  const P = '<g class="pupils">';
  const eye = (cx,r=10.5,pr=7,dy=0,look="")=>`<g class="eye" style="transform-origin:${cx}px ${50+dy}px"><circle cx="${cx}" cy="${50+dy}" r="${r}" fill="url(#cc-iris)"/><circle cx="${cx}" cy="${50+dy}" r="${r}" fill="none" stroke="#5A2E12" stroke-width="1.2" opacity=".5"/>${P}<g ${look?`transform="${look}"`:""}><circle cx="${cx}" cy="${51+dy}" r="${pr}" fill="#120905"/><circle cx="${cx+pr*.42}" cy="${51+dy-pr*.62}" r="${Math.max(1.6,pr*.42)}" fill="#fff"/><circle cx="${cx-pr*.4}" cy="${51+dy+pr*.5}" r="${Math.max(.9,pr*.18)}" fill="#fff" opacity=".85"/></g></g></g>`;
  const E = {
    open: eye(45)+eye(75),
    wide: eye(45,11.5,4.6)+eye(75,11.5,4.6),
    sad: eye(45,9.6,6.6,2)+eye(75,9.6,6.6,2)+'<path d="M35 39.5l12 3.5M85 39.5l-12 3.5" stroke="#FBEFE2" stroke-width="2.6" stroke-linecap="round" opacity=".9"/>',
    look: eye(45,10.5,7,0,"translate(2.6 -2.2)")+eye(75,10.5,7,0,"translate(2.6 -2.2)")+'<path d="M37 38l12-2M71 36l12 2" stroke="#FBEFE2" stroke-width="2.4" stroke-linecap="round" opacity=".85"/>',
    smile:'<path d="M35.5 52q9.5-10 19 0M65.5 52q9.5-10 19 0" stroke="#1B0E08" stroke-width="3.6" fill="none" stroke-linecap="round"/>',
    sleepy:'<path d="M36 52q9 5 18 0M66 52q9 5 18 0" stroke="#1B0E08" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M36 52.5l-2 2.5M54 52.5l2 2.5M66 52.5l-2 2.5M84 52.5l2 2.5" stroke="#1B0E08" stroke-width="2" stroke-linecap="round"/>',
    heart:'<path class="hearteye" d="M45 59l-9.2-8.8a5.3 5.3 0 0 1 9.2-5.2 5.3 5.3 0 0 1 9.2 5.2zM75 59l-9.2-8.8a5.3 5.3 0 0 1 9.2-5.2 5.3 5.3 0 0 1 9.2 5.2z" fill="#E4505A"/><circle cx="41" cy="48" r="1.8" fill="#fff"/><circle cx="71" cy="48" r="1.8" fill="#fff"/>'
  };
  const M = {
    smile:'<path d="M53 69q3.5 3.6 7 0q3.5 3.6 7 0" stroke="#3A2016" stroke-width="2.2" fill="none" stroke-linecap="round"/>',
    grin:'<path d="M52.5 68.5q7.5 11 15 0z" fill="#3A1A10"/><path d="M55.5 72.6q4.5 3.2 9 0" fill="#F08F97"/>',
    o:'<ellipse cx="60" cy="71.5" rx="3.6" ry="4.4" fill="#3A1A10"/><ellipse cx="60" cy="73" rx="2.2" ry="1.8" fill="#F08F97"/>',
    flat:'<path d="M55 71h10" stroke="#3A2016" stroke-width="2.2" stroke-linecap="round"/>',
    sad:'<path d="M54 73.5q6-5.5 12 0" stroke="#3A2016" stroke-width="2.2" fill="none" stroke-linecap="round"/>',
    hmm:'<path d="M54.5 71.5q2.8-2.4 5.5 0t5.5 0" stroke="#3A2016" stroke-width="2.1" fill="none" stroke-linecap="round"/>'
  };
  const MOODS={happy:["open","smile",1],cheer:["smile","grin",1],proud:["smile","smile",1],love:["heart","grin",1],wow:["wide","o",0],think:["look","hmm",0],sad:["sad","sad",0],worried:["sad","flat",0],sleepy:["sleepy","flat",1]};
  const [e,m,blush]=MOODS[mood]||MOODS.happy;
  const extra = mood==="cheer"||mood==="love" ? '<g class="m-spark"><path d="M10 26l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#EDB64C"/><path d="M108 14l2.2 5 5 2.2-5 2.2-2.2 5-2.2-5-5-2.2 5-2.2z" fill="#EDB64C"/><circle cx="104" cy="40" r="2.2" fill="#EDB64C"/></g>'
    : mood==="sleepy" ? '<g class="zzz" font-family="-apple-system,sans-serif" font-weight="800" fill="#8C8F6E"><text x="92" y="26" font-size="14">z</text><text x="102" y="14" font-size="10">z</text></g>'
    : mood==="think" ? '<g class="m-think"><circle cx="100" cy="28" r="3" fill="#B49A80"/><circle cx="108" cy="16" r="4.6" fill="#B49A80"/></g>'
    : mood==="sad" ? '<path class="tear" d="M86 56q2.6 6 0 8.4q-2.6-2.4 0-8.4z" fill="#8EC5E8"/>' : "";
  const droop = (mood==="sad"||mood==="worried"||mood==="sleepy") ? " droop" : "";
  return `<svg class="mascot cat mood-${mood}${droop} ${opts.cls||""}" width="${size}" height="${size}" viewBox="0 0 120 120" role="img" aria-label="${opts.label||"Cacao"}">
  <defs>
    <radialGradient id="${fid}" cx=".4" cy=".28" r=".8"><stop offset="0" stop-color="${FC[0]}"/><stop offset=".5" stop-color="${FC[1]}"/><stop offset="1" stop-color="${FC[2]}"/></radialGradient>
    <linearGradient id="cc-straw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F6E3B0"/><stop offset="1" stop-color="#D2A85E"/></linearGradient>
    <linearGradient id="cc-white" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFB"/><stop offset="1" stop-color="#EFE4D6"/></linearGradient>
    <radialGradient id="cc-iris" cx=".42" cy=".35" r=".7"><stop offset="0" stop-color="#FFE08E"/><stop offset=".55" stop-color="#F0A93C"/><stop offset="1" stop-color="#B0661A"/></radialGradient>
    <linearGradient id="cc-ear" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E7A99D"/><stop offset="1" stop-color="#A9665A"/></linearGradient>
    <radialGradient id="cc-bell" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#FFF1B8"/><stop offset=".5" stop-color="#E8B544"/><stop offset="1" stop-color="#A97716"/></radialGradient>
    <linearGradient id="cc-col" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9A4E36"/><stop offset=".5" stop-color="#C1795E"/><stop offset="1" stop-color="#9A4E36"/></linearGradient>
  </defs>
  <ellipse class="m-shadow" cx="60" cy="113" rx="34" ry="4" fill="rgba(60,35,20,.18)"/>
  <g class="tail"><path d="M88 104c14 2 22-6 20-18-1-6-6-9-9-6-2 2 0 4 1 7 2 7-4 11-13 10" fill="url(#${fid})"/></g>
  <g class="m-body">
    <path class="torso" d="M28 105c-6-18 6-33 32-33s38 15 32 33c-3 6-14 8-32 8s-29-2-32-8z" fill="url(#${fid})"/>
    <path d="M47 74c1 14 5 26 13 33 8-7 12-19 13-33z" fill="url(#cc-white)"/>
    <path d="M50 80q3 3 1 6M70 80q-3 3-1 6M56 92q4 2 8 0" stroke="#E2D4C2" stroke-width="1.2" fill="none" stroke-linecap="round"/>${acc("body")}
    <g class="paws"><ellipse cx="47" cy="108" rx="8.6" ry="5" fill="url(#cc-white)"/><ellipse cx="73" cy="108" rx="8.6" ry="5" fill="url(#cc-white)"/>
      <path d="M44 108.5v2.2M48 108.5v2.2M70 108.5v2.2M74 108.5v2.2" stroke="#D9CBB8" stroke-width="1" stroke-linecap="round"/></g>
    <g class="head">
      <g class="ear ear-l"><path d="M28 40C23 25 25 13 31 9c4-2 14 6 22 14z" fill="url(#${fid})"/><path d="M31 35c-3-9-2.4-17 1.6-20 3-.8 8.4 3.8 13.4 9.4z" fill="url(#cc-ear)"/><path d="M33 25l3 4M35 21l2.6 5" stroke="#F7EEE6" stroke-width="1" stroke-linecap="round" opacity=".8"/></g>
      <g class="ear ear-r"><path d="M92 40C97 25 95 13 89 9c-4-2-14 6-22 14z" fill="url(#${fid})"/><path d="M89 35c3-9 2.4-17-1.6-20-3-.8-8.4 3.8-13.4 9.4z" fill="url(#cc-ear)"/><path d="M87 25l-3 4M85 21l-2.6 5" stroke="#F7EEE6" stroke-width="1" stroke-linecap="round" opacity=".8"/></g>
      <path d="M60 17c25 0 39 15 39 33 0 7-2 11 2 15-6 1-8 6-14 8-8 5-17 7-27 7s-19-2-27-7c-6-2-8-7-14-8 4-4 2-8 2-15 0-18 14-33 39-33z" fill="url(#${fid})"/>
      <path d="M41 26q7-5 15-5.5" stroke="rgba(255,235,215,.25)" stroke-width="3.4" fill="none" stroke-linecap="round"/>
      <path d="M57 24l1.4 5M63 24l-1.4 5M60 23v5.4" stroke="rgba(30,15,8,.25)" stroke-width="1.3" stroke-linecap="round"/>
      <path d="M60 55c-10.5 0-18 6-18 12.4C43 74.6 50.5 79 60 79s17-4.4 18-11.6C78 61 70.5 55 60 55z" fill="url(#cc-white)"/>
      <path d="M60 50c-1 2.4-1.6 5-1.6 7h3.2c0-2-.6-4.6-1.6-7z" fill="url(#cc-white)" opacity=".9"/>
      ${blush?'<ellipse class="blush" cx="34.5" cy="63" rx="6" ry="3.4" fill="#EE8F92" opacity=".5"/><ellipse class="blush" cx="85.5" cy="63" rx="6" ry="3.4" fill="#EE8F92" opacity=".5"/>':""}
      <g class="eyes">${E[e]}</g>${acc("eyes")}
      <path d="M56.4 62.2h7.2c1 0 1.4 1.1.8 1.8l-3.6 3.2c-.5.4-1.1.4-1.6 0l-3.6-3.2c-.6-.7-.2-1.8.8-1.8z" fill="#D8828A"/>
      <path d="M57.5 63.2q1.2-.6 2.2 0" stroke="#fff" stroke-width=".9" opacity=".7" fill="none" stroke-linecap="round"/>
      <path d="M60 67.2v1.6" stroke="#3A2016" stroke-width="2" stroke-linecap="round"/>
      ${M[m]}
      <g class="whiskers" stroke="#FFF8EE" stroke-width="1.2" stroke-linecap="round" opacity=".8"><path d="M43 66.5L22 62M43 70L23 71.5M77 66.5L98 62M77 70l20 1.5"/></g>
      ${acc("hat")}
    </g>
    <path d="M38 77q22 9 44 0" stroke="url(#cc-col)" stroke-width="4.2" fill="none" stroke-linecap="round"/>
    <g class="bell"><circle cx="60" cy="85" r="5" fill="url(#cc-bell)"/><path d="M55.6 84.4h8.8" stroke="#8A5E10" stroke-width=".9" opacity=".7"/><circle cx="60" cy="87.2" r="1.1" fill="#6B4508"/><circle cx="58.2" cy="83" r="1.2" fill="#fff" opacity=".8"/></g>
    ${acc("neck")}
  </g>${extra}</svg>`;
}
const MOOD_VI={happy:"vui",cheer:"ăn mừng",proud:"tự hào",love:"rất thích",wow:"ngạc nhiên",think:"suy nghĩ",sad:"buồn",worried:"lo lắng",sleepy:"buồn ngủ"};
/* live = blinks, follows the pointer and reacts to taps */
F.cat = catSVG;
F.mascot = (mood="happy", size=96, cls="") => {
  const live = /\b(float|live|bounce)\b/.test(cls) || size>=100;
  return `<span class="mwrap ${live?"live":""} ${cls}" data-mood="${mood}" data-size="${size}" ${live?'tabindex="0" role="button" aria-label="Chạm để chơi với Cacao"':""}>${catSVG(mood, size, {cls:cls.replace(/\bfb-m\b/,""), label:"Cacao đang "+(MOOD_VI[mood]||"vui")})}</span>`;
};
F.logo = (size=36) => `<span class="mwrap live logo-cat" data-mood="happy" data-size="${size}">${catSVG("happy", size, {cls:"", label:"Cacao English"})}</span>`;

/* ---------------- Mascot life: eyes follow, blink, ear twitch, petting ---------------- */
const LINES = ["Meow! Mình là Cacao.","Purr… gãi cằm thêm chút nữa đi {name}.","Học nhanh 3 phút với mình không?","Hôm nay {name} đã nói tiếng Anh chưa?","Mình mê nghe {name} phát âm lắm đó.","Chăm học thế này, Cacao tự hào ghê!","Ăn hạt xong mình học tiếp nha.","Mỗi ngày một chút, giỏi lúc nào không hay.","Đừng sợ sai, sai là nhớ lâu hơn đó.","Meow meow! Say “hello” với mình đi!","Bạn có biết? “Purr” là tiếng mèo gừ gừ đó."];
const live = () => [...document.querySelectorAll(".mwrap.live")].filter(w=>{ const r=w.getBoundingClientRect(); return r.bottom>0 && r.top<innerHeight && r.width>0; });
let px=innerWidth/2, py=innerHeight/3, raf=0;
function look(){ raf=0; live().forEach(w=>{ const r=w.getBoundingClientRect(); const cx=r.left+r.width/2, cy=r.top+r.height*.42; let dx=px-cx, dy=py-cy; const d=Math.hypot(dx,dy)||1; const k=Math.min(1,d/260); dx=dx/d*2.8*k; dy=dy/d*2.2*k;
  w.querySelectorAll(".pupils").forEach(p=>p.setAttribute("transform",`translate(${dx.toFixed(2)} ${dy.toFixed(2)})`));
  const h=w.querySelector(".head"); if(h && !w.matches(":hover")) h.style.transform=`rotate(${(dx*1.1).toFixed(2)}deg)`; }); }
addEventListener("pointermove",e=>{ px=e.clientX; py=e.clientY; if(!raf) raf=requestAnimationFrame(look); },{passive:true});
addEventListener("touchstart",e=>{ const t=e.touches[0]; if(t){ px=t.clientX; py=t.clientY; if(!raf) raf=requestAnimationFrame(look); } },{passive:true});
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
(function blinkLoop(){ setTimeout(()=>{ if(!reduce.matches) live().forEach(w=>{ if(Math.random()<.8){ const s=w.querySelector("svg"); s.classList.add("blink"); setTimeout(()=>s.classList.remove("blink"),170); if(Math.random()<.25) setTimeout(()=>{ s.classList.add("blink"); setTimeout(()=>s.classList.remove("blink"),150); },260); } }); blinkLoop(); }, 2600+Math.random()*2600); })();
(function twitchLoop(){ setTimeout(()=>{ if(!reduce.matches) live().forEach(w=>{ if(Math.random()<.5){ const s=w.querySelector("svg"); const c=Math.random()<.5?"twitch-l":"twitch-r"; s.classList.add(c); setTimeout(()=>s.classList.remove(c),600); } }); twitchLoop(); }, 5000+Math.random()*5000); })();
function meow(){ const s=st().settings; if (s.sound===false) return; try{ ac = ac || new (window.AudioContext||window.webkitAudioContext)(); if (ac.state==="suspended") ac.resume();
  const t0=ac.currentTime, o=ac.createOscillator(), f=ac.createBiquadFilter(), g=ac.createGain(); o.type="sawtooth";
  const base=560+Math.random()*120; o.frequency.setValueAtTime(base,t0); o.frequency.linearRampToValueAtTime(base*1.65,t0+.12); o.frequency.linearRampToValueAtTime(base*1.15,t0+.42);
  f.type="bandpass"; f.frequency.setValueAtTime(1300,t0); f.frequency.linearRampToValueAtTime(2200,t0+.15); f.frequency.linearRampToValueAtTime(900,t0+.42); f.Q.value=3.2;
  g.gain.setValueAtTime(0,t0); g.gain.linearRampToValueAtTime(.2,t0+.04); g.gain.linearRampToValueAtTime(.14,t0+.25); g.gain.exponentialRampToValueAtTime(.0001,t0+.5);
  o.connect(f).connect(g).connect(ac.destination); o.start(t0); o.stop(t0+.55); }catch(e){} }
F.meow = meow;
let taps=[];
function pet(w){
  const now=Date.now(); taps=taps.filter(t=>now-t<4000); taps.push(now);
  const size=+w.dataset.size||100, mood=w.dataset.mood||"happy", r=w.getBoundingClientRect();
  meow(); F.buzz([12,30,12]);
  const tickle = taps.length>=6;
  w.innerHTML = catSVG(tickle?"wow":(Math.random()<.5?"love":"cheer"), size, {cls:"pet", label:"Cacao"});
  clearTimeout(w._t); w._t=setTimeout(()=>{ w.innerHTML=catSVG(mood,size,{cls:"",label:"Cacao"}); look(); }, 1700);
  for (let i=0;i<(tickle?6:3);i++){ const h=document.createElement("span"); h.className="heart-float"; h.style.left=(r.left+r.width*(.3+Math.random()*.4))+"px"; h.style.top=(r.top+r.height*.25)+"px"; h.style.animationDelay=(i*.12)+"s"; h.style.setProperty("--dx",((Math.random()-.5)*60)+"px");
    h.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22"><path d="M12 21l-8.3-8.1a5.3 5.3 0 0 1 8.3-6.6 5.3 5.3 0 0 1 8.3 6.6z" fill="#E4505A"/></svg>'; document.body.appendChild(h); setTimeout(()=>h.remove(),1800); }
  document.querySelectorAll(".mbubble").forEach(b=>b.remove());
  const b=document.createElement("div"); b.className="mbubble"; b.textContent = tickle ? `Hihi, nhột quá ${F.name()} ơi!` : F.fill(pick(LINES));
  document.body.appendChild(b); const bw=b.offsetWidth; b.style.left=Math.max(10,Math.min(innerWidth-bw-10, r.left+r.width/2-bw/2))+"px"; b.style.top=(r.top+scrollY-b.offsetHeight-6)+"px";
  if (r.top-b.offsetHeight<70){ b.classList.add("below"); b.style.top=(r.bottom+scrollY+8)+"px"; }
  setTimeout(()=>{ b.classList.add("out"); setTimeout(()=>b.remove(),300); }, 2600);
  if (taps.length===1 && window.App && App.state){ const s=App.state; s.flags=s.flags||{}; s.flags.pets=(s.flags.pets||0)+1; }
}
document.addEventListener("click",e=>{ const w=e.target.closest(".mwrap.live"); if(w){ e.preventDefault(); e.stopPropagation(); pet(w); } },true);
document.addEventListener("keydown",e=>{ if((e.key==="Enter"||e.key===" ") && e.target.matches && e.target.matches(".mwrap.live")){ e.preventDefault(); pet(e.target); } });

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
const MOTIF={vn:[[523,0],[587,.18],[698,.36],[784,.54],[880,.9]],jp:[[587,0],[622,.22],[784,.44],[880,.66],[932,.88],[880,1.2]],sg:[[659,0],[784,.15],[988,.3],[1175,.45]],au:[[523,0],[659,.16],[784,.32],[1047,.6]],us:[[392,0],[523,.18],[659,.36],[784,.54],[1047,.8]],uk:[[784,0],[659,.25],[698,.5],[523,.75],[523,1.1],[698,1.35],[784,1.6],[659,1.85]]};
F.motif = ch => { const s=st().settings; if (s.sound===false) return; try{ ac = ac || new (window.AudioContext||window.webkitAudioContext)(); if (ac.state==="suspended") ac.resume(); (MOTIF[ch]||MOTIF.vn).forEach(([f,t])=>tone(f,t,.6,"sine",.09)); }catch(e){} };
F.audioUnlock = () => { try{ if (navigator.audioSession) navigator.audioSession.type="playback"; }catch(e){}
  try{ ac = ac || new (window.AudioContext||window.webkitAudioContext)(); if (ac.state==="suspended") ac.resume(); const b=ac.createBuffer(1,1,22050), src=ac.createBufferSource(); src.buffer=b; src.connect(ac.destination); src.start(0); }catch(e){} };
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
 ["petter","Bạn thân của Cacao","Vuốt ve Cacao 20 lần","star", s=>(s.flags&&s.flags.pets||0)>=20],
 ["traveler","Lữ khách","Hoàn thành điểm đến đầu tiên trên Hành trình","star", s=>s.game&&Object.keys(s.game.cleared||{}).length>=1],
 ["samurai","Lữ khách Nhật Bản","Hoàn thành cả 7 điểm đến ở Nhật Bản","star", s=>s.game&&["osaka","wakayama","nara","kyoto","hiroshima","tokyo","fuji"].every(k=>(s.game.cleared||{})[k])],
 ["gentlecat","Quý ông mèo London","Hoàn thành toàn bộ hành trình","star", s=>s.game&&(s.game.cleared||{}).westminster],
 ["sidequest","Nhà thám hiểm","Hoàn thành 5 thử thách phụ","star", s=>s.game&&Object.values(s.game.side||{}).reduce((a,o)=>a+Object.values(o).filter(v=>v>=60).length,0)>=5],
 ["ears","Đôi tai thính","Chép chính tả 5 lượt","star", s=>(s.dict||[]).length>=5],
 ["writer","Cây bút","Viết và chấm 5 bài","star", s=>(s.essays||[]).length>=5],
 ["tested","Biết mình biết ta","Làm bài kiểm tra 4 kỹ năng","star", s=>(s.tests||[]).some(t=>t.type==="4skill")],
 ["levelup","Lên trình","Tăng trình độ tổng giữa hai lần kiểm tra","star", s=>{ const t=(s.tests||[]).filter(x=>x.type==="4skill"); return t.length>=2 && Math.round(t[t.length-1].overall)>Math.round(t[0].overall); }],
 ["collector","Nhà sưu tầm","Có 10 thẻ từ hạng Huyền thoại","star", s=>Object.values(s.cards||{}).filter(c=>c.ivl>=21).length>=10],
 ["questday","Chăm chỉ","Mở rương nhiệm vụ ngày 7 lần","star", s=>s.game&&Object.values(s.game.q||{}).filter(x=>x.chest).length>=7],
 ["fixer","Sửa là nhớ","Dọn sạch 10 câu khỏi sổ lỗi sai","repeat", s=>(s.flags&&s.flags.fixed||0)>=10]
,
 ["crown1","Vương miện đầu tiên","Hoàn thành một bài học từ vựng","star", s=>Object.values((s.flags||{}).crowns||{}).some(c=>c>=1)],
 ["crown5","Vua chủ đề","Đạt 5 vương miện ở một chủ đề","star", s=>Object.values((s.flags||{}).crowns||{}).some(c=>c>=5)],
 ["crowns30","Nhà sưu tầm vương miện","Tổng cộng 30 vương miện","star", s=>Object.values((s.flags||{}).crowns||{}).reduce((a,b)=>a+b,0)>=30],
 ["friend1","Người bạn mới","Gặp người bạn đầu tiên của Cacao","heart", s=>Object.keys((s.flags||{}).story||{}).length>=1],
 ["friend6","Hội bạn thân","Gặp 6 người bạn của Cacao","heart", s=>Object.keys((s.flags||{}).story||{}).length>=6],
 ["clinic3","Bác sĩ phát âm","Luyện 3 bài ở phòng khám phát âm","mic", s=>Object.keys((s.flags||{}).clinic||{}).length>=3],
 ["clinic80","Phát âm chuẩn","Đạt 80 điểm ở phòng khám phát âm","mic", s=>Object.values((s.flags||{}).clinic||{}).some(x=>x>=80)],
 ["event1","Thợ săn sự kiện","Nhận thẻ sự kiện đầu tiên","trophy", s=>Object.keys((s.flags||{}).evCards||{}).length>=1],
 ["speed20","Tay nhanh hơn não","Ghép 20 cặp trong Đấu nhanh 60 giây","bolt", s=>((s.flags||{}).speedBest||0)>=20]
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
  low:["Bài này hơi khó nhỉ, {name}. Không sao, mình làm lại cùng nhau.","Ai mới học cũng vậy cả. Lần thứ hai thường tăng điểm rất rõ.","Đừng nản nhé. Đọc lại phần ngữ pháp rồi quay lại, Cacao đợi bạn."]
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
  if (gap!=null && gap>=3 && today.xp===0) return {title:`Lâu rồi không gặp, ${name}!`,sub:`Đã ${gap} ngày rồi đấy, Cacao nhớ bạn lắm. Mình ôn nhẹ 3 phút cho nóng máy nhé?`,mood:"sad",cta:true};
  if (s.flags && s.flags.shieldUsed===localDate(new Date())) return {title:`${hello}, ${name}!`,sub:`Hôm qua bạn vắng, nhưng khiên đã giữ chuỗi ${s.streak.count} ngày. Hôm nay học tiếp nhé!`,mood:"wow"};
  if (h>=20 && today.xp===0 && s.streak.count>0) return {title:`${name} ơi, giữ chuỗi ${s.streak.count} ngày nhé!`,sub:"Chỉ cần 3 phút trước khi ngủ là chuỗi tiếp tục.",mood:"worried",cta:true};
  if (h<5 || h>=23) return {title:`${hello}, ${name}`,sub:today.xp?"Học khuya chăm quá! Ôn thêm vài thẻ rồi đi ngủ nhé, ngủ đủ giúp nhớ từ lâu hơn.":"Muộn rồi, chỉ ôn 3 phút thôi rồi nghỉ nhé.",mood:"sleepy",cta:!today.xp};
  if (today.xp>0) return {title:`${hello}, ${name}!`,sub:`Bạn đã đạt ${pct}% chỉ tiêu hôm nay. Còn ${Math.max(0,goal-today.xp)} XP nữa là xong.`,mood:"happy"};
  if (yest && yest.xp>0) return {title:`${hello}, ${name}!`,sub:`Hôm qua bạn học ${Math.round(yest.sec/60)} phút và kiếm ${yest.xp} XP. Hôm nay tiếp tục nhé!`,mood:"happy"};
  return {title:`${hello}, ${name}!`,sub:"Sẵn sàng cho buổi học hôm nay chưa? Bắt đầu với việc đầu tiên bên dưới nhé.",mood:"happy"};
};
})();
