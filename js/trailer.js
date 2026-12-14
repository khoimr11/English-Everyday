/* Cacao English — Vox-style journey trailer (40s, 9:16). Deterministic: Trailer.seek(t) draws the frame at time t.
   In the app it plays in real time with music; for video export, frames are captured with seek(). */
(function(){
const A = window.App, {route,$,esc} = A;
const DUR = 40;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)), k=(t,a,b)=>cl((t-a)/(b-a)), eo=x=>1-Math.pow(1-x,3), eb=x=>{ const c1=1.70158,c3=c1+1; return 1+c3*Math.pow(x-1,3)+c1*Math.pow(x-1,2); };
const vis=(t,a,b,f=.45)=>Math.min(k(t,a,a+f), 1-k(t,b-f,b));
const STOPS=[["Hội An",.22,.86],["Huế",.30,.80],["Hà Nội",.26,.70],["Osaka",.62,.62],["Kyoto",.66,.57],["Tokyo",.74,.53],["Singapore",.36,.50],["Sydney",.80,.36],["San Francisco",.20,.30],["New York",.58,.24],["London",.42,.12]];
function routeD(W,H){ return STOPS.map(([n,x,y],i)=>`${i?"L":"M"}${(x*W).toFixed(1)} ${(y*H).toFixed(1)}`).join(" "); }
function build(root){
  const sk=id=>window.Game?Game.skyline(id,{tod:id==="uk"?"dusk":"day"}):"";
  root.innerHTML=`<div class="tr-stage" id="trs">
   <div class="tr-paper"></div>
   <div class="tr-l" id="s1"><div class="tr-big"><span id="s1a">Bạn học tiếng Anh</span><br><span id="s1b">đã <mark id="s1m">bao nhiêu năm</mark>?</span></div><div class="tr-peek" id="s1c">${Fun.cat("wow",220,{})}</div></div>
   <div class="tr-l" id="s2"><div class="tr-big"><span id="s2a">Vẫn ngại mở miệng?</span><br><span id="s2b" class="tr-small">Có lẽ vì bạn thiếu</span><br><span id="s2c"><mark id="s2m">một hành trình.</mark></span></div><div class="tr-cat2" id="s2d">${Fun.cat("think",260,{})}</div></div>
   <div class="tr-l" id="s3"><div class="tr-kicker" id="s3k">CACAO ĐI LONDON</div><div class="tr-title" id="s3t">16 điểm đến · 6 quốc gia</div>
     <svg class="tr-map" viewBox="0 0 540 700"><path id="s3p" d="${routeD(540,700)}" fill="none" stroke="#B8654A" stroke-width="4" stroke-dasharray="10 9" stroke-linecap="round"/>
     ${STOPS.map(([n,x,y],i)=>`<g class="tr-pin" id="pin${i}" transform="translate(${x*540} ${y*700})"><circle r="9" fill="#FFFBF4" stroke="#B8654A" stroke-width="4"/><text x="${x>.6?-14:14}" y="5" text-anchor="${x>.6?"end":"start"}" font-size="${n==="London"?24:18}" font-weight="800" fill="#2A1A12">${n}</text></g>`).join("")}
     <text id="s3plane" font-size="34">✈️</text></svg></div>
   <div class="tr-l" id="s4"><div class="tr-sky">${sk("jp")}</div><div class="tr-kicker" id="s4k" style="color:#7B2F3A">CHƯƠNG LỚN · NHẬT BẢN</div><div class="tr-title" id="s4t">Lịch sử thật<br>ở từng điểm đến</div>
     ${[["710","Nara","Kinh đô cố định đầu tiên của Nhật"],["794","Kyoto","Hơn 1.000 năm làm kinh đô"],["2007","Wakayama","Mèo Tama làm trưởng ga"]].map(([y,c,d],i)=>`<div class="tr-card" id="pc${i}"><b>${y}</b><span>${c}</span><small>${d}</small></div>`).join("")}</div>
   <div class="tr-l" id="s5"><div class="tr-title" id="s5t">Đủ 4 kỹ năng</div>
     ${[["🎧","Nghe","#5B7FA6"],["🎙️","Nói","#5E8A5A"],["📖","Đọc","#B8654A"],["✍️","Viết","#8C6BA8"]].map(([e,n,c],i)=>`<div class="tr-chip" id="ch${i}" style="background:${c}">${e} ${n}</div>`).join("")}
     <div class="tr-pron" id="s5p"><div class="tr-wave">${Array.from({length:22},(_,i)=>`<i style="--h:${20+Math.abs(Math.sin(i*1.7))*60}%"></i>`).join("")}</div><div class="tr-words"><span class="g">I'm</span> <span class="g">from</span> <span class="r">Vietnam</span></div><small>Chấm phát âm từng từ, sửa ngay</small></div></div>
   <div class="tr-l" id="s6"><div class="tr-title" id="s6t">Học càng chăm,<br>Cacao càng sang</div><div class="tr-cat6" id="s6c"></div><div class="tr-coins" id="s6f">${Array.from({length:14},(_,i)=>`<i style="left:${(i*41)%96}%">${["🐟","🧶","🫘","🎁"][i%4]}</i>`).join("")}</div></div>
   <div class="tr-l" id="s7"><div class="tr-sky low">${sk("uk")}</div><div class="tr-logo" id="s7c">${Fun.cat("proud",240,{wear:{hat:"crownhat",neck:"bowtie"}})}</div><div class="tr-name" id="s7n">Cacao <em>English</em></div><div class="tr-tag" id="s7t">Speak with poise</div><div class="tr-cta" id="s7a">Miễn phí · Bắt đầu hành trình</div><div class="tr-url" id="s7u">khoimr11.github.io/English-Everyday</div></div>
  </div>`;
}
const WEAR=[{hat:"nonla"},{hat:"hachimaki",body:"haori"},{hat:"stationcap",neck:"bandana"},{hat:"tophat",eyes:"roundglasses",neck:"bowtie"}];
let lastWear=-1;
function seek(t){
  if (!document.getElementById("s1")) return; const $=id=>document.getElementById(id); const S=(id,css)=>{ const e=$(id); if(e) Object.assign(e.style,css); };
  const L=(id,a,b)=>{ const o=vis(t,a,b); S(id,{opacity:o,visibility:o>0?"visible":"hidden"}); return o; };
  // 1
  if (L("s1",0,4.6)){ const a=eo(k(t,.2,.8)), b=eo(k(t,.6,1.2)); S("s1a",{opacity:a,transform:`translateY(${(1-a)*40}px)`}); S("s1b",{opacity:b,transform:`translateY(${(1-b)*40}px)`});
    S("s1m",{backgroundSize:`${k(t,1.3,2)*100}% 42%`}); const c=eb(k(t,2,2.8)); S("s1c",{transform:`translateY(${(1-c)*260}px) rotate(${Math.sin(t*3)*3}deg)`}); }
  // 2
  if (L("s2",4.4,9.2)){ const a=eo(k(t,4.6,5.1)), b=eo(k(t,6,6.4)), c=eo(k(t,6.6,7.1)); S("s2a",{opacity:a,transform:`scale(${.9+.1*a})`}); S("s2b",{opacity:b}); S("s2c",{opacity:c,transform:`translateY(${(1-c)*30}px)`}); S("s2m",{backgroundSize:`${k(t,7.1,7.8)*100}% 42%`}); const d=eb(k(t,5,5.8)); S("s2d",{transform:`scale(${d})`}); }
  // 3
  if (L("s3",9,15.8)){ const p=$("s3p"); const len=p.getTotalLength(); const pr=eo(k(t,9.8,14.6)); p.style.strokeDashoffset="0"; p.setAttribute("stroke-dasharray",`10 9`);
    p.style.clipPath="none"; p.style.strokeDasharray=`${len*pr} ${len}`; const pt=p.getPointAtLength(len*pr); const pl=$("s3plane"); pl.setAttribute("x",pt.x-17); pl.setAttribute("y",pt.y+12);
    STOPS.forEach((s,i)=>{ const at=i/(STOPS.length-1); const o=eb(k(pr,at-.02,at+.08)); S("pin"+i,{opacity:k(pr,at-.02,at+.02),transform:`translate(${s[1]*540}px,${s[2]*700}px) scale(${o})`}); });
    const tt=eo(k(t,9.2,9.8)); S("s3t",{opacity:tt,transform:`translateY(${(1-tt)*20}px)`}); S("s3k",{opacity:tt}); }
  // 4
  if (L("s4",15.6,22.4)){ S("s4t",{opacity:eo(k(t,16,16.6))}); S("s4k",{opacity:eo(k(t,15.8,16.3))});
    [0,1,2].forEach(i=>{ const a=16.8+i*1.6; const p=eb(k(t,a,a+.6)); const out=k(t,a+1.5,a+1.9)*(i<2?1:0); S("pc"+i,{opacity:p*(1-out),transform:`translate(-50%,0) rotate(${(i-1)*4}deg) scale(${.6+.4*p}) translateY(${-out*60}px)`}); }); }
  // 5
  if (L("s5",22.2,28.6)){ S("s5t",{opacity:eo(k(t,22.4,23))}); [0,1,2,3].forEach(i=>{ const p=eb(k(t,23+i*.35,23.5+i*.35)); S("ch"+i,{opacity:p,transform:`translateX(${(1-p)*(i%2?200:-200)}px) rotate(${(i%2?1.5:-1.5)}deg)`}); });
    const q=eo(k(t,25,25.6)); S("s5p",{opacity:q,transform:`translateY(${(1-q)*40}px)`}); document.querySelectorAll("#s5p .tr-wave i").forEach((e,i)=>e.style.transform=`scaleY(${.35+.65*Math.abs(Math.sin(t*6+i*.7))})`); }
  // 6
  if (L("s6",28.4,34.6)){ const w=Math.min(WEAR.length-1,Math.floor(k(t,28.6,34)*WEAR.length)); if (w!==lastWear){ lastWear=w; $("s6c").innerHTML=Fun.cat(w===3?"proud":"cheer",300,{wear:WEAR[w]}); } S("s6t",{opacity:eo(k(t,28.6,29.2))});
    const pop=eb(k((t-28.6)%1.4,0,.35)); S("s6c",{transform:`scale(${.9+.1*pop})`}); document.querySelectorAll("#s6f i").forEach((e,i)=>{ const y=((t*120+i*97)%900)-80; e.style.transform=`translateY(${y}px) rotate(${t*90+i*40}deg)`; }); }
  // 7
  if (L("s7",34.4,DUR+1,.5)){ const a=eb(k(t,34.6,35.4)); S("s7c",{transform:`scale(${a}) rotate(${(1-a)*-12}deg)`}); S("s7n",{opacity:eo(k(t,35.2,35.8))}); S("s7t",{opacity:eo(k(t,35.7,36.3))}); const c=eb(k(t,36.4,37)); S("s7a",{transform:`scale(${c})`,opacity:c}); S("s7u",{opacity:eo(k(t,37.2,37.8))}); }
}
window.Trailer = {seek, build, DUR};

/* in-app player */
route(/^\/trailer$/, ()=>{
  const v=A.view? A.view() : document.getElementById("view");
  document.body.classList.add("trailer-mode");
  v.innerHTML=`<div style="min-height:60vh"></div>`; document.getElementById("trWrap")?.remove();
  const wrap=document.createElement("div"); wrap.id="trWrap"; document.body.appendChild(wrap);
  wrap.innerHTML=`<div class="tr-wrap"><div id="trRoot"></div><div class="tr-ui"><button class="btn sm" id="trClose">Đóng</button><button class="btn sm primary" id="trPlay">Phát lại</button></div><audio id="trAudio" src="assets/trailer-music.m4a" preload="auto"></audio></div>`;
  build($("#trRoot")); let t0=performance.now(), raf=0; const au=$("#trAudio"); au.volume=.55;
  const loop=()=>{ const t=(performance.now()-t0)/1000; seek(Math.min(t,DUR)); if (t<DUR+.5 && document.body.classList.contains("trailer-mode")) raf=requestAnimationFrame(loop); };
  const play=()=>{ cancelAnimationFrame(raf); lastWear=-1; t0=performance.now(); try{ au.currentTime=0; au.play().catch(()=>{}); }catch(e){} loop(); };
  $("#trPlay").onclick=play; $("#trClose").onclick=()=>{ au.pause(); A.go("/journey"); };
  addEventListener("hashchange",()=>{ document.body.classList.remove("trailer-mode"); au.pause(); cancelAnimationFrame(raf); wrap.remove(); },{once:true});
  if (window.__TRAILER_CAPTURE) return; play();
});
})();
