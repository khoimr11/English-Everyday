/* Cacao English: "Lật thẻ thành ngữ" (Memory Match), route /game/memory.
   Lật 2 thẻ: một thành ngữ / cụm từ tiếng Anh và nghĩa tiếng Việt của nó. Ghép đủ cặp để qua màn.
   Kỷ lục mỗi màn: A.state.flags.memory = {"6":{s,m,t}, "8":{...}, "10":{...}}. Chuyển động chỉ dùng transform + opacity. */
(function(){
const A=window.App; if(!A||!A.route) return;
const {route,view,$,esc,shuffle}=A;

/* [tiếng Anh, tiếng Việt, độ khó 1 = dễ, 2 = vừa]. Nghĩa tiếng Việt không trùng nhau để ván nào cũng rõ ràng. */
const P=[
["piece of cake","dễ ợt",1],
["take a break","nghỉ giải lao",1],
["make a mistake","mắc lỗi",1],
["make a decision","đưa ra quyết định",1],
["catch a cold","bị cảm lạnh",1],
["save time","tiết kiệm thời gian",1],
["keep in touch","giữ liên lạc",1],
["pay attention","chú ý",1],
["do the dishes","rửa bát",1],
["make money","kiếm tiền",1],
["heavy rain","mưa to",1],
["fast food","đồ ăn nhanh",1],
["on time","đúng giờ",1],
["in a hurry","đang vội",1],
["make friends","kết bạn",1],
["take a photo","chụp ảnh",1],
["rush hour","giờ cao điểm",1],
["strong coffee","cà phê đậm",1],
["time flies","thời gian trôi nhanh quá",1],
["take it easy","cứ thong thả, đừng căng thẳng",1],
["learn by heart","học thuộc lòng",1],
["better late than never","muộn còn hơn không",1],
["call it a day","nghỉ tay, hôm nay làm vậy đủ rồi",1],
["hit the books","vùi đầu vào học",1],
["under the weather","người hơi mệt, khó ở",2],
["break the ice","phá tan sự ngại ngùng",2],
["cost an arm and a leg","đắt cắt cổ",2],
["once in a blue moon","năm thì mười họa",2],
["on the same page","cùng chung suy nghĩ",2],
["practice makes perfect","có công mài sắt, có ngày nên kim",2],
["easier said than done","nói thì dễ, làm mới khó",2],
["kill two birds with one stone","một mũi tên trúng hai đích",2],
["don't judge a book by its cover","đừng trông mặt mà bắt hình dong",2],
["a blessing in disguise","trong cái rủi có cái may",2],
["the last straw","giọt nước tràn ly",2],
["when pigs fly","còn lâu mới có chuyện đó",2],
["out of the blue","bất ngờ, không báo trước",2],
["get cold feet","chùn bước vào phút chót",2],
["break a leg","chúc may mắn nhé",2],
["cut corners","làm ẩu cho nhanh",2],
["go the extra mile","cố gắng hơn mức cần thiết",2],
["in hot water","đang gặp rắc rối",2],
["have a sweet tooth","hảo ngọt",2],
["spill the beans","để lộ bí mật",2],
["couch potato","người lười, chỉ nằm xem TV",2],
["hang in there","cố lên, đừng bỏ cuộc",2],
["it's raining cats and dogs","mưa như trút nước",2],
["sleep on it","để mai suy nghĩ thêm",2]
];
const DATA=P.map(([en,vi,d],i)=>({id:i,en,vi,d}));
const LEVELS=[{n:6,name:"Dễ",easy:5},{n:8,name:"Vừa",easy:4},{n:10,name:"Khó",easy:3}];

const reduceMQ=()=>{ try{ return matchMedia("(prefers-reduced-motion: reduce)").matches; }catch(e){ return false; } };
const sfx=n=>{ try{ window.Fun&&Fun.sfx&&Fun.sfx(n); }catch(e){} };
const buzz=p=>{ try{ window.Fun&&Fun.buzz&&Fun.buzz(p); }catch(e){} };
const mascot=(m,s,c)=>{ try{ return window.Fun&&Fun.mascot?Fun.mascot(m,s,c):""; }catch(e){ return ""; } };
const say=w=>{ try{ return window.Speech&&Speech.speak?Speech.speak(w):Promise.resolve(); }catch(e){ return Promise.resolve(); } };
const bests=()=>{ const f=A.state&&A.state.flags; const m=f&&f.memory; return (m&&typeof m==="object")?m:{}; };
const fmt=s=>{ s=Math.max(0,Math.round(s)); return Math.floor(s/60)+":"+String(s%60).padStart(2,"0"); };
const starsFor=(pairs,moves)=>moves<=Math.ceil(pairs*1.5)?3:moves<=Math.ceil(pairs*2.2)?2:1;
const better=(a,b)=>!b||a.s>b.s||(a.s===b.s&&(a.m<b.m||(a.m===b.m&&a.t<b.t)));
const starRow=(n,size)=>`<span class="mm-stars" role="img" aria-label="${n} trên 3 sao">${[0,1,2].map(i=>`<svg viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true" class="${i<n?"on":""}" style="--i:${i}"><path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8z"/></svg>`).join("")}</span>`;
const SPK=`<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;
const PAW=`<svg viewBox="0 0 48 48" width="34" height="34" aria-hidden="true"><g fill="currentColor"><ellipse cx="24" cy="31" rx="9" ry="7.5"/><ellipse cx="13" cy="20" rx="3.6" ry="4.6"/><ellipse cx="20" cy="13.5" rx="3.6" ry="4.8"/><ellipse cx="28" cy="13.5" rx="3.6" ry="4.8"/><ellipse cx="35" cy="20" rx="3.6" ry="4.6"/></g></svg>`;

/* ---------- start screen: pick a level ---------- */
let stopGame=null;
route(/^\/game\/memory$/, ()=>{
  if(stopGame) stopGame();
  const v=view(), b=bests();
  v.innerHTML=`${A.backLink("/train","Luyện tập")}<section class="glass gm-end mm-intro">
  <div class="mm-hero" aria-hidden="true">
   <span class="mm-hc en" style="--r:-10deg;--d:0s">piece of cake</span>
   <span class="mm-hc vi" style="--r:8deg;--d:-1.2s">dễ ợt</span>
   <span class="mm-hc back" style="--r:-4deg;--d:-2.2s">${PAW}</span>
   ${mascot("happy",104,"float")}</div>
  <h1 class="display">Lật thẻ thành ngữ</h1>
  <p>Lật hai thẻ một lượt. Tìm thành ngữ tiếng Anh và nghĩa tiếng Việt đi cùng nhau. Ghép đúng thì Cacao đọc to cho bạn nghe.</p>
  <p class="mm-tip">Càng ít lượt lật càng được nhiều sao.</p>
  <div class="mm-levels">${LEVELS.map((L,i)=>{ const r=b[L.n]; return `<button type="button" class="mm-lv" data-i="${i}">
    <b>${L.name}</b><small>${L.n} cặp · ${L.n*2} thẻ</small>
    ${r?`${starRow(r.s,16)}<small class="mm-rec">${r.m} lượt · ${fmt(r.t)}</small>`:`<small class="mm-rec">Chưa chơi</small>`}</button>`; }).join("")}</div>
  </section>`;
  v.querySelectorAll(".mm-lv").forEach(btn=>btn.onclick=()=>{ try{ window.Fun&&Fun.audioUnlock&&Fun.audioUnlock(); }catch(e){} play(v,+btn.dataset.i); });
});

/* ---------- game ---------- */
function deal(L){
  const easy=shuffle(DATA.filter(d=>d.d===1)), mid=shuffle(DATA.filter(d=>d.d===2));
  const picks=easy.slice(0,L.easy).concat(mid.slice(0,L.n-L.easy));
  const cards=[]; picks.forEach(p=>{ cards.push({pid:p.id,side:"en",text:p.en}); cards.push({pid:p.id,side:"vi",text:p.vi}); });
  return {picks,cards:shuffle(cards)};
}
function play(v,li){
  if(stopGame) stopGame();
  const L=LEVELS[li], calm=reduceMQ(), hash=location.hash;
  const {picks,cards}=deal(L);
  v.innerHTML=`${A.backLink("/game/memory","Chọn màn")}<div class="mm-wrap">
  <div class="mm-hud">
   <div class="gm-stat"><small>Màn</small><span>${L.name}</span></div>
   <div class="gm-stat mm-c"><small>Lượt</small><span id="mmM">0</span></div>
   <div class="gm-stat mm-c"><small>Cặp</small><span id="mmP">0/${L.n}</span></div>
   <div class="gm-stat mm-r"><small>Thời gian</small><span id="mmT">0:00</span></div></div>
  <div class="mm-say" id="mmSay" aria-live="polite"><span class="mm-cat" id="mmCat">${mascot("think",40,"")}</span><span id="mmMsg">Lật hai thẻ bất kỳ để bắt đầu.</span></div>
  <div class="mm-grid" id="mmG" data-n="${L.n}" role="grid" aria-label="Bàn thẻ">${cards.map((c,i)=>`<button type="button" class="mm-card ${c.side}" data-i="${i}" aria-label="Thẻ úp số ${i+1}">
    <span class="mm-in"><span class="mm-face mm-back">${PAW}</span><span class="mm-face mm-front" ${c.side==="vi"?'lang="vi"':'lang="en"'}><i class="mm-tag">${c.side==="en"?"EN":"VI"}</i><span class="mm-txt">${esc(c.text)}</span></span></span></button>`).join("")}</div>
  <div class="mm-bar"><button class="btn ghost sm" id="mmRe">Chia lại</button></div>
  </div>`;
  const grid=$("#mmG",v), btns=[...grid.children], msg=$("#mmMsg",v), cat=$("#mmCat",v);
  let open=[], moves=0, found=0, lock=false, stopped=false, t0=0, acc=0, tick=null, backT=null;
  const matched=new Set();
  const now=()=>acc+(t0?performance.now()-t0:0);
  const drawTime=()=>{ $("#mmT",v).textContent=fmt(now()/1000); };
  function startClock(){ if(t0||stopped) return; t0=performance.now(); tick=setInterval(drawTime,500); }
  function stopClock(){ if(t0){ acc+=performance.now()-t0; t0=0; } clearInterval(tick); tick=null; drawTime(); }
  function mood(m,text){ cat.innerHTML=mascot(m,40,""); msg.textContent=text; cat.classList.remove("hop"); if(!calm){ void cat.offsetWidth; cat.classList.add("hop"); } }
  function show(i,on){ const b=btns[i], c=cards[i]; b.classList.toggle("up",on);
    b.setAttribute("aria-label",on?`${c.side==="en"?"Tiếng Anh":"Tiếng Việt"}: ${c.text}`:`Thẻ úp số ${i+1}`); }
  function flipBack(){ clearTimeout(backT); backT=null; open.forEach(i=>{ show(i,false); btns[i].classList.remove("miss"); }); open=[]; lock=false; }
  function tap(i){
    if(stopped||matched.has(i)) return;
    if(lock){ if(backT) flipBack(); else return; }       /* chạm thẻ thứ 3 khi đang sai: úp ngay để chơi nhanh */
    if(open.includes(i)) return;
    startClock(); show(i,true); open.push(i); sfx("tap"); buzz(6);
    if(open.length<2) return;
    moves++; $("#mmM",v).textContent=moves;
    const [a,b]=open, ca=cards[a], cb=cards[b];
    if(ca.pid===cb.pid&&ca.side!==cb.side){
      lock=true;
      setTimeout(()=>{
        if(stopped) return;
        [a,b].forEach(k=>{ matched.add(k); btns[k].classList.add("done"); btns[k].disabled=true; });
        open=[]; lock=false; found++; $("#mmP",v).textContent=`${found}/${L.n}`;
        const p=DATA[ca.pid]; window.__mmLast={ok:1,en:p.en};
        mood(found===L.n?"cheer":"happy",`${p.en} = ${p.vi}`);
        sfx("right"); buzz(14); say(p.en);
        if(found===L.n) setTimeout(()=>finish(),calm?900:1300);
      },calm?60:380);
    } else {
      lock=true; window.__mmLast={ok:0};
      setTimeout(()=>{ if(stopped||open.length<2) return; open.forEach(k=>btns[k].classList.add("miss")); sfx("wrong"); },calm?60:420);
      backT=setTimeout(()=>{ if(!stopped) flipBack(); },calm?1100:1250);
      if(moves>2&&Math.random()<.35) mood("think","Chưa khớp. Nhớ vị trí nhé!");
    }
  }
  const onVis=()=>{ if(document.hidden) stopClock(); else if(!stopped&&(moves||open.length)) startClock(); };
  const onHash=()=>{ if(location.hash!==hash) cleanup(); };
  function cleanup(){
    if(stopped) return; stopped=true; clearInterval(tick); clearTimeout(backT);
    document.removeEventListener("visibilitychange",onVis); removeEventListener("hashchange",onHash);
    try{ window.Speech&&Speech.stop&&Speech.stop(); }catch(e){}
    if(stopGame===cleanup) stopGame=null;
  }
  function finish(){
    if(stopped) return;
    stopClock(); const secs=Math.round(now()/1000); cleanup();
    const s=starsFor(L.n,moves), res={s,m:moves,t:secs};
    const f=A.state.flags=A.state.flags||{}; const all=(f.memory&&typeof f.memory==="object")?f.memory:(f.memory={});
    const prev=all[L.n], nb=better(res,prev); if(nb) all[L.n]=res;
    f.memoryPlays=(+f.memoryPlays||0)+1;
    const xp=5+L.n+s*3; A.addXP&&A.addXP(xp); A.save&&A.save();
    sfx(nb?"level":"done"); if(nb&&A.confetti) A.confetti();
    const nextL=LEVELS[li+1];
    v.innerHTML=`${A.backLink("/game/memory","Chọn màn")}<section class="glass gm-end mm-intro mm-end">${mascot(s===3?"cheer":"happy",104,"float")}
    ${starRow(s,40)}
    <p class="mm-headline">${nb?"🎉 Kỷ lục mới cho màn "+L.name+"!":s===3?"Trí nhớ siêu đỉnh!":"Hoàn thành màn "+L.name+"!"}</p>
    <div class="mm-sum"><div class="gm-stat"><small>Lượt</small><span>${moves}</span></div><div class="gm-stat"><small>Thời gian</small><span>${fmt(secs)}</span></div><div class="gm-stat"><small>XP</small><span>+${xp}</span></div></div>
    ${prev&&!nb?`<p>Kỷ lục: ${prev.s} sao · ${prev.m} lượt · ${fmt(prev.t)}</p>`:""}
    <p class="mm-tip">3 sao khi xong trong ${Math.ceil(L.n*1.5)} lượt trở xuống.</p>
    <h2 class="mm-h2">Các cặp vừa ghép</h2>
    <div class="mm-list">${picks.map(p=>`<button type="button" class="mm-li" data-say="${esc(p.en)}">${SPK}<span><b>${esc(p.en)}</b><small lang="vi">${esc(p.vi)}</small></span></button>`).join("")}</div>
    <div class="gm-row"><button class="btn primary" id="mmAgain">Chơi lại</button>${nextL?`<button class="btn ghost" id="mmNext">Màn ${nextL.name} →</button>`:""}<a class="btn ghost" href="#/train">Xong</a></div></section>`;
    $("#mmAgain",v).onclick=()=>play(v,li);
    if(nextL) $("#mmNext",v).onclick=()=>play(v,li+1);
    v.querySelectorAll("[data-say]").forEach(b=>b.onclick=()=>say(b.dataset.say));
    window.scrollTo(0,0);
  }
  stopGame=cleanup;
  document.addEventListener("visibilitychange",onVis); addEventListener("hashchange",onHash);
  grid.addEventListener("click",e=>{ const b=e.target.closest(".mm-card"); if(b) tap(+b.dataset.i); });
  $("#mmRe",v).onclick=()=>play(v,li);
  if(!calm) btns.forEach((b,i)=>{ b.classList.add("deal"); b.style.animationDelay=(i*28)+"ms"; });
  window.__mmCards=cards;
}
window.__memory={DATA,LEVELS};
})();
