/* Intro film v2 — deterministic stage. Injected into the app page for recording; IntroStage.seek(t) draws time t. */
(function(){
const D=[5.5,6.5,7,8.5,9.5,9.5,8.5,8.5,8.5]; const S=[]; D.reduce((a,d,i)=>(S[i]=a,a+d),0); const DUR=D.reduce((a,b)=>a+b,0);
const SUB=[
 ["How many years have you been learning English?","Bạn đã học tiếng Anh bao nhiêu năm rồi?"],
 ["And still, when it's time to speak, the words just disappear.","Vậy mà đến lúc cần nói, chữ cứ bay đi đâu mất."],
 ["Meet Cacao. A little cat with a big dream: London.","Đây là Cacao, chú mèo nhỏ với giấc mơ lớn: London."],
 ["Sixteen stops. Six countries. One journey, from Hoi An to London.","16 điểm dừng, 6 quốc gia, một hành trình từ Hội An tới London."],
 ["In Japan, every stop has a real story. Nara, Kyoto, and a cat who ran a train station.","Ở Nhật, mỗi điểm dừng là một câu chuyện có thật: Nara, Kyoto và chú mèo làm trưởng ga."],
 ["Twelve worlds. A hundred and forty-four topics. Over three thousand words, each with a picture, an example, and a voice.","12 vùng đất, 144 chủ đề, hơn 3.000 từ. Mỗi từ có hình, câu ví dụ và giọng đọc."],
 ["Speak, and Cacao listens. Every word gets a score, so you know exactly what to fix.","Bạn nói, Cacao lắng nghe. Từng từ được chấm điểm để bạn biết cần sửa gì."],
 ["The more you learn, the more Cacao grows. New outfits, a cosy home, and friends along the way.","Càng học, Cacao càng lớn: trang phục mới, ngôi nhà ấm cúng và bạn bè dọc đường."],
 ["Cacao English. Free, every day. Start your journey today.","Cacao English. Miễn phí mỗi ngày. Bắt đầu hành trình ngay hôm nay."]];
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)), k=(t,a,b)=>cl((t-a)/(b-a)), eo=x=>1-Math.pow(1-x,3), eio=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
const eb=x=>{ const c1=1.6,c3=c1+1; return 1+c3*Math.pow(x-1,3)+c1*Math.pow(x-1,2); };
const A3=(g,s)=>Art.img(g,s); const cat=(m,s,o)=>Fun.cat(m,s,o||{});
const STOPS=[["Hội An",.20,.88],["Huế",.27,.81],["Hà Nội",.22,.72],["Osaka",.64,.66],["Kyoto",.70,.61],["Tokyo",.78,.56],["Singapore",.32,.52],["Sydney",.80,.40],["San Francisco",.18,.32],["New York",.60,.25],["London",.42,.11]];
const WORLDS=(window.VOCAB_WORLDS||[]).slice(0,12);
function build(root){
  const sky=(id,tod)=>window.Game?Game.skyline(id,{tod}):"";
  root.innerHTML=`<div class="iv" id="iv">
  <div class="iv-bg"><i class="b1"></i><i class="b2"></i><i class="b3"></i></div>
  <div class="iv-l" id="L0"><div class="iv-k" id="k0">CACAO ENGLISH</div><div class="iv-h" id="h0"><span>Bạn học</span><span>tiếng Anh</span><span>bao lâu rồi?</span></div>
    <div class="iv-count" id="c0">1 năm</div><div class="iv-fl" id="f0a" style="left:8%;top:55%">${A3("📚",190)}</div><div class="iv-fl" id="f0b" style="right:6%;top:50%">${A3("⏳",150)}</div><div class="iv-fl" id="f0c" style="left:40%;top:62%">${A3("📖",130)}</div></div>
  <div class="iv-l" id="L1"><div class="iv-face" id="face">${A3("😶",330)}</div><div class="iv-words" id="wd">${"Hello · Nice to meet you · Could I · actually · I think · Well…".split(" · ").map((w,i)=>`<b style="--i:${i}">${w}</b>`).join("")}</div><div class="iv-h sm" id="h1">Đến lúc nói thì<br><mark>chữ bay mất.</mark></div></div>
  <div class="iv-l" id="L2"><div class="iv-sky">${sky("uk","dusk")}</div><div class="iv-bub" id="bub">${A3("🎡",120)}${A3("💂",120)}${A3("☕",110)}</div><div class="iv-cat" id="cat2">${cat("love",420)}</div><div class="iv-h" id="h2"><span>Cacao</span><small>giấc mơ: London</small></div></div>
  <div class="iv-l" id="L3"><div class="iv-k" id="k3">HÀNH TRÌNH</div><div class="iv-h sm" id="h3">16 điểm dừng · 6 quốc gia</div>
    <svg class="iv-map" viewBox="0 0 540 760"><path id="rt" d="${STOPS.map(([n,x,y],i)=>`${i?"L":"M"}${(x*540).toFixed(1)} ${(y*760).toFixed(1)}`).join(" ")}" fill="none" stroke="#B8654A" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    ${STOPS.map(([n,x,y],i)=>`<g id="p${i}" class="iv-pin" transform="translate(${x*540} ${y*760})"><circle r="11" fill="#FFFBF4" stroke="#B8654A" stroke-width="5"/><text x="${x>.6?-18:18}" y="7" text-anchor="${x>.6?"end":"start"}" font-size="${n==="London"?30:21}" font-weight="800" fill="#2A1A12">${n}</text></g>`).join("")}
    <image id="pl" href="${Art.url("✈️")}" width="64" height="64"/></svg></div>
  <div class="iv-l" id="L4"><div class="iv-sky">${sky("jp","day")}</div><div class="iv-k" id="k4" style="color:#7B2F3A">CHƯƠNG LỚN · NHẬT BẢN</div><div class="iv-h sm" id="h4">Lịch sử thật ở từng điểm dừng</div>
    ${[["⛩️","710","Nara","Kinh đô cố định đầu tiên"],["🏯","794","Kyoto","Hơn 1.000 năm làm kinh đô"],["🚉","2007","Wakayama","Mèo Tama làm trưởng ga"]].map(([e,y,c,d],i)=>`<div class="iv-card" id="jc${i}"><div class="iv-card-a">${A3(e,140)}</div><b>${y}</b><span>${c}</span><small>${d}</small></div>`).join("")}</div>
  <div class="iv-l" id="L5"><div class="iv-k" id="k5">THẾ GIỚI TỪ VỰNG</div><div class="iv-h sm" id="h5">12 vùng đất · 144 chủ đề<br><small style="font-size:4.6cqw;color:#8A5A40">hơn 3.000 từ có hình</small></div>
    <div class="iv-grid" id="wg">${WORLDS.map((w,i)=>`<div class="iv-w" id="w${i}" style="--c:${w.color}">${A3(w.e,120)}<span>${w.name}</span></div>`).join("")}</div>
    <div class="iv-fc" id="fc"><div class="iv-fcf">${A3("🍚",260)}<b>rice</b><small>Danh từ</small></div><div class="iv-fcb"><b>gạo, cơm</b><p>“We eat rice every day.”</p><small>Ngày nào chúng tôi cũng ăn cơm.</small></div></div></div>
  <div class="iv-l" id="L6"><div class="iv-k" id="k6">LUYỆN NÓI</div><div class="iv-mic" id="mic"><i></i><i></i>${A3("🎙️",230)}</div>
    <div class="iv-wave" id="wv">${Array.from({length:28},(_,i)=>`<i style="--h:${22+Math.abs(Math.sin(i*1.9))*70}%"></i>`).join("")}</div>
    <div class="iv-sc" id="sc">${[["I'm","98","g"],["from","95","g"],["Vietnam","62","r"]].map(([w,s,c],i)=>`<div class="iv-sw ${c}" id="sw${i}"><b>${w}</b><span>${s}</span></div>`).join("")}</div></div>
  <div class="iv-l" id="L7"><div class="iv-h sm" id="h7">Càng học, Cacao càng sang</div><div class="iv-home">${A3("🏡",300)}</div><div class="iv-cat7" id="c7"></div>
    <div class="iv-rain" id="rn">${Array.from({length:16},(_,i)=>`<i style="left:${(i*37)%92}%">${A3(["🐟","🧶","🎁","🫘"][i%4],64)}</i>`).join("")}</div></div>
  <div class="iv-l" id="L8"><div class="iv-sky low">${sky("uk","dusk")}</div><div class="iv-logo" id="lg">${cat("proud",380,{wear:{hat:"crownhat",neck:"bowtie"}})}</div><div class="iv-name" id="nm">Cacao <em>English</em></div><div class="iv-tag" id="tg">Speak with poise</div><div class="iv-cta" id="cta">Miễn phí · Bắt đầu hành trình</div><div class="iv-url" id="url">khoimr11.github.io/English-Everyday</div></div>
  <div class="iv-sub" id="sub"><b id="se"></b><span id="sv"></span></div>
  <div class="iv-bar"><i id="pb"></i></div></div>`;
}
const WEAR=[{hat:"nonla"},{hat:"hachimaki",body:"haori"},{hat:"stationcap",neck:"bandana"},{hat:"tophat",eyes:"roundglasses",neck:"bowtie"}]; let lw=-1;
function seek(t){
  const root=document.getElementById("iv"); if(!root) return; const $=id=>root.querySelector("#"+id); const st=(id,css)=>{ const e=$(id); if(e) Object.assign(e.style,css); };
  const vis=(i,f=.5)=>{ const a=S[i], b=S[i]+D[i]; return i===8?k(t,a,a+f):Math.min(k(t,a,a+f),1-k(t,b-f*.6,b+f*.4)); };
  for (let i=0;i<9;i++){ const o=vis(i); st("L"+i,{opacity:o,visibility:o>0.001?"visible":"hidden",transform:`scale(${1.04-0.04*eo(cl(o))})`}); }
  const sc=S.findIndex((s,i)=>t>=s&&t<s+D[i]); const si=sc<0?8:sc; const so=Math.min(k(t,S[si]+.4,S[si]+.8),1-k(t,S[si]+D[si]-.5,S[si]+D[si]-.1)); $("se").textContent=SUB[si][0]; $("sv").textContent=SUB[si][1]; st("sub",{opacity:si===8?Math.min(so,1-k(t,S[8]+5.5,S[8]+6)):so,transform:`translateY(${(1-so)*16}px)`});
  st("pb",{width:(t/DUR*100)+"%"});
  root.querySelectorAll(".iv-bg i").forEach((b,i)=>b.style.transform=`translate(${Math.sin(t*.4+i*2)*40}px,${Math.cos(t*.33+i)*50}px) scale(${1+.08*Math.sin(t*.5+i)})`);
  let l=t-S[0];
  if (l<D[0]+1){ st("k0",{opacity:eo(k(l,.1,.6))}); root.querySelectorAll("#h0 span").forEach((s,i)=>{ const p=eb(k(l,.2+i*.22,.7+i*.22)); s.style.opacity=k(l,.2+i*.22,.5+i*.22); s.style.transform=`translateY(${(1-p)*60}px)`; });
    const yrs=Math.min(12,1+Math.floor(k(l,1.4,4.4)*11)); $("c0").textContent=yrs+" năm"; st("c0",{opacity:k(l,1.2,1.6),transform:`scale(${1+.06*Math.sin(l*12)*k(l,1.4,4.4)})`});
    ["f0a","f0b","f0c"].forEach((id,i)=>{ const p=eb(k(l,.6+i*.3,1.3+i*.3)); st(id,{transform:`translateY(${(1-p)*400+Math.sin(l*1.6+i)*12}px) rotate(${Math.sin(l+i)*8}deg)`}); }); }
  l=t-S[1];
  if (l>-1&&l<D[1]+1){ const p=eb(k(l,.1,.8)); st("face",{transform:`translate(-50%,0) scale(${p}) rotate(${Math.sin(l*3)*3}deg)`});
    root.querySelectorAll("#wd b").forEach((b,i)=>{ const a=k(l,.4+i*.18,.7+i*.18), g=k(l,2.4+i*.25,3.8+i*.25); b.style.opacity=a*(1-g); b.style.transform=`translate(${Math.sin(i*2.3)*30*g}px,${-g*260}px) rotate(${(i%2?1:-1)*g*24}deg)`; b.style.filter=`blur(${g*6}px)`; });
    const h=eo(k(l,3.6,4.2)); st("h1",{opacity:h,transform:`translateY(${(1-h)*30}px)`}); st("h1 mark",{}); const m=root.querySelector("#h1 mark"); if(m) m.style.backgroundSize=`${k(l,4.2,4.9)*100}% 42%`; }
  l=t-S[2];
  if (l>-1&&l<D[2]+1){ const p=eb(k(l,.2,1)); st("cat2",{transform:`translate(-50%,0) translateY(${(1-p)*500}px) rotate(${Math.sin(l*2)*2}deg)`}); const h=eo(k(l,1,1.6)); st("h2",{opacity:h,transform:`translateY(${(1-h)*30}px)`});
    const b=eb(k(l,2.2,2.9)); st("bub",{opacity:k(l,2.2,2.5),transform:`translate(-50%,0) scale(${b})`}); root.querySelectorAll("#bub .e3d").forEach((e,i)=>e.style.transform=`translateY(${Math.sin(l*2.2+i)*10}px)`); }
  l=t-S[3];
  if (l>-1&&l<D[3]+1){ st("k3",{opacity:eo(k(l,.1,.6))}); st("h3",{opacity:eo(k(l,.3,.9))});
    const pth=$("rt"), len=pth.getTotalLength(), pr=eio(k(l,.8,7.2)); pth.style.strokeDasharray=`${len*pr} ${len}`; const pt=pth.getPointAtLength(len*pr), pt2=pth.getPointAtLength(Math.min(len,len*pr+2));
    const ang=Math.atan2(pt2.y-pt.y,pt2.x-pt.x)*180/Math.PI; const pl=$("pl"); pl.setAttribute("x",pt.x-32); pl.setAttribute("y",pt.y-32); pl.setAttribute("transform",`rotate(${ang+45} ${pt.x} ${pt.y})`);
    STOPS.forEach((s,i)=>{ const at=i/(STOPS.length-1); const o=eb(k(pr,at-.03,at+.06)); st("p"+i,{opacity:k(pr,at-.03,at),transform:`translate(${s[1]*540}px,${s[2]*760}px) scale(${o})`}); }); }
  l=t-S[4];
  if (l>-1&&l<D[4]+1){ st("k4",{opacity:eo(k(l,.1,.6))}); st("h4",{opacity:eo(k(l,.3,.9))});
    [0,1,2].forEach(i=>{ const a=1.2+i*2.3, p=eb(k(l,a,a+.7)), out=i<2?k(l,a+2.1,a+2.5):0; st("jc"+i,{opacity:k(l,a,a+.3)*(1-out),transform:`translate(-50%,0) rotate(${(i-1)*4}deg) scale(${.5+.5*p}) translateY(${-out*80}px)`}); }); }
  l=t-S[5];
  if (l>-1&&l<D[5]+1){ st("k5",{opacity:eo(k(l,.1,.6))}); st("h5",{opacity:eo(k(l,.3,.9))}); const gOut=k(l,5,5.6);
    WORLDS.forEach((w,i)=>{ const p=eb(k(l,.6+i*.16,1.1+i*.16)); st("w"+i,{opacity:k(l,.6+i*.16,.9+i*.16)*(1-gOut),transform:`scale(${p*(1-gOut*.3)}) translateY(${Math.sin(l*2+i)*4}px)`}); });
    const f=eb(k(l,5.3,6)), flip=eio(k(l,6.8,7.6)); st("fc",{opacity:k(l,5.3,5.6),transform:`translate(-50%,0) scale(${f}) rotateY(${flip*180}deg)`}); }
  l=t-S[6];
  if (l>-1&&l<D[6]+1){ st("k6",{opacity:eo(k(l,.1,.6))}); const m=eb(k(l,.2,.9)); st("mic",{transform:`translate(-50%,0) scale(${m})`}); root.querySelectorAll("#mic > i").forEach((r,i)=>{ const q=((l*.9+i*.5)%1); r.style.transform=`scale(${1+q*.9})`; r.style.opacity=(1-q)*.6; });
    const w=k(l,1,1.4)*(1-k(l,4.6,5)); st("wv",{opacity:w}); root.querySelectorAll("#wv i").forEach((e,i)=>e.style.transform=`scaleY(${.3+.7*Math.abs(Math.sin(l*7+i*.6))})`);
    [0,1,2].forEach(i=>{ const p=eb(k(l,4.6+i*.35,5.1+i*.35)); st("sw"+i,{opacity:k(l,4.6+i*.35,4.8+i*.35),transform:`scale(${p})`}); }); }
  l=t-S[7];
  if (l>-1&&l<D[7]+1){ st("h7",{opacity:eo(k(l,.2,.8))}); const w=Math.min(WEAR.length-1,Math.floor(k(l,.5,7.5)*WEAR.length)); if (w!==lw){ lw=w; $("c7").innerHTML=cat(w===3?"proud":"cheer",360,{wear:WEAR[w]}); }
    const pop=eb(k((l-.5)%((7/WEAR.length)),0,.35)); st("c7",{transform:`translate(-50%,0) scale(${.92+.08*pop})`}); root.querySelectorAll("#rn i").forEach((e,i)=>{ const y=((l*150+i*113)%1100)-120; e.style.transform=`translateY(${y}px) rotate(${l*80+i*30}deg)`; e.style.opacity=k(l,.4,1); }); }
  l=t-S[8];
  if (l>-1){ const a=eb(k(l,.2,1)); st("lg",{transform:`translate(-50%,0) scale(${a}) rotate(${(1-a)*-10}deg)`}); st("nm",{opacity:eo(k(l,.9,1.5)),transform:`translateY(${(1-eo(k(l,.9,1.5)))*20}px)`}); st("tg",{opacity:eo(k(l,1.4,2))});
    const c=eb(k(l,2.2,2.8)); st("cta",{opacity:k(l,2.2,2.5),transform:`scale(${c})`}); st("url",{opacity:eo(k(l,3,3.6))}); }
}
window.IntroStage={seek,build,DUR,S,D,SUB};
})();
