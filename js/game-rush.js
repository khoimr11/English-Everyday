/* Cacao English: "Xếp câu siêu tốc" (Sentence Builder Rush), route /game/rush.
   Đọc câu tiếng Việt, chạm các ô từ theo đúng thứ tự trước khi thanh thời gian chạy hết.
   Kỷ lục: A.state.flags.rush. Chuyển động chỉ dùng transform + opacity. */
(function(){
const A=window.App; if(!A||!A.route) return;
const {route,view,$,esc,shuffle}=A;

/* [tiếng Anh, tiếng Việt, cấp]. Thêm "|" để cho phép một thứ tự khác cũng đúng. */
const S=[
["My name is Lan.","Tên tôi là Lan.","A1"],
["I have two brothers.","Tôi có hai người anh trai.","A1"],
["She is a teacher.","Cô ấy là giáo viên.","A1"],
["We are from Vietnam.","Chúng tôi đến từ Việt Nam.","A1"],
["The cat is under the table.","Con mèo ở dưới gầm bàn.","A1"],
["I like green tea.","Tôi thích trà xanh.","A1"],
["Where is the bathroom?","Nhà vệ sinh ở đâu?","A1"],
["He plays football on Sundays.|On Sundays he plays football.","Anh ấy chơi bóng đá vào các ngày Chủ nhật.","A1"],
["What time is it now?","Bây giờ là mấy giờ?","A1"],
["This bag is very heavy.","Cái túi này rất nặng.","A1"],
["Please open the window.","Làm ơn mở cửa sổ ra.","A1"],
["My sister works in a bank.","Chị gái tôi làm việc ở ngân hàng.","A1"],
["I am hungry and tired.|I am tired and hungry.","Tôi vừa đói vừa mệt.","A1"],
["It is cold today.|Today it is cold.","Hôm nay trời lạnh.","A1"],
["They have a small garden.","Họ có một khu vườn nhỏ.","A1"],
["Do you speak English?","Bạn có nói tiếng Anh không?","A1"],
["The shop opens at nine.","Cửa hàng mở cửa lúc chín giờ.","A1"],
["I don't eat meat.","Tôi không ăn thịt.","A1"],
["Her eyes are brown.","Mắt cô ấy màu nâu.","A1"],
["We go to school by bus.","Chúng tôi đi học bằng xe buýt.","A1"],
["How old is your son?","Con trai bạn bao nhiêu tuổi?","A1"],
["I drink coffee every morning.|Every morning I drink coffee.","Sáng nào tôi cũng uống cà phê.","A1"],

["I went to the beach last weekend.|Last weekend I went to the beach.","Cuối tuần trước tôi đã đi biển.","A2"],
["She is cooking dinner for her family.","Cô ấy đang nấu bữa tối cho gia đình.","A2"],
["We were very tired after the trip.|After the trip we were very tired.","Chúng tôi rất mệt sau chuyến đi.","A2"],
["Could you speak more slowly?","Bạn có thể nói chậm hơn được không?","A2"],
["I usually get up at six.|Usually I get up at six.","Tôi thường dậy lúc sáu giờ.","A2"],
["My phone is cheaper than yours.","Điện thoại của tôi rẻ hơn của bạn.","A2"],
["There are many people in the park.|In the park there are many people.","Trong công viên có rất nhiều người.","A2"],
["He has never been to Japan.","Anh ấy chưa bao giờ đến Nhật Bản.","A2"],
["What did you do yesterday?","Hôm qua bạn đã làm gì?","A2"],
["I am going to visit my grandmother.","Tôi sắp đi thăm bà.","A2"],
["The train was late this morning.|This morning the train was late.","Sáng nay tàu đến muộn.","A2"],
["Don't forget to bring your umbrella.","Đừng quên mang theo ô nhé.","A2"],
["How much does this jacket cost?","Cái áo khoác này giá bao nhiêu?","A2"],
["She bought a new dress yesterday.|Yesterday she bought a new dress.","Hôm qua cô ấy đã mua một chiếc váy mới.","A2"],
["We should leave before it rains.","Chúng ta nên đi trước khi trời mưa.","A2"],
["My brother is taller than me.","Anh trai tôi cao hơn tôi.","A2"],
["I can't find my keys anywhere.","Tôi tìm khắp nơi mà không thấy chìa khóa đâu.","A2"],
["Would you like some more water?","Bạn có muốn thêm chút nước không?","A2"],
["They are watching a movie at home.","Họ đang xem phim ở nhà.","A2"],
["The hotel is next to the station.","Khách sạn ở ngay cạnh nhà ga.","A2"],

["I have been learning English for two years.|For two years I have been learning English.","Tôi đã học tiếng Anh được hai năm rồi.","B1"],
["We will stay at home if it rains tomorrow.|If it rains tomorrow we will stay at home.","Chúng tôi sẽ ở nhà nếu ngày mai trời mưa.","B1"],
["She asked me where I worked.","Cô ấy hỏi tôi làm việc ở đâu.","B1"],
["The meeting has been moved to Friday.","Cuộc họp đã được dời sang thứ Sáu.","B1"],
["I wish I had more free time.","Ước gì tôi có nhiều thời gian rảnh hơn.","B1"],
["He was talking on the phone when I arrived.|When I arrived he was talking on the phone.","Lúc tôi đến, anh ấy đang nói chuyện điện thoại.","B1"],
["You don't have to finish it today.","Bạn không cần phải làm xong việc đó trong hôm nay.","B1"],
["This is the book that changed my life.","Đây là cuốn sách đã thay đổi cuộc đời tôi.","B1"],
["I'm looking forward to seeing you again.","Tôi rất mong được gặp lại bạn.","B1"],
["The package should arrive within three days.","Gói hàng chắc sẽ đến trong vòng ba ngày.","B1"],
["She has already sent the report to her manager.","Cô ấy đã gửi báo cáo cho quản lý rồi.","B1"],
["Could you tell me how to get to the airport?","Bạn có thể chỉ tôi đường đến sân bay không?","B1"],
["I used to play the piano when I was young.|When I was young I used to play the piano.","Hồi nhỏ tôi từng chơi đàn piano.","B1"],
["It's not as expensive as I thought.","Nó không đắt như tôi nghĩ.","B1"],
["We need to make a decision by Monday.","Chúng ta cần đưa ra quyết định trước thứ Hai.","B1"],
["He apologized for being late.","Anh ấy xin lỗi vì đã đến muộn.","B1"],
["The customers were happy with our service.","Khách hàng hài lòng với dịch vụ của chúng tôi.","B1"],
["I'd rather walk than take a taxi.","Tôi thà đi bộ còn hơn đi taxi.","B1"],
["Have you ever tried Vietnamese street food?","Bạn đã bao giờ ăn thử đồ ăn đường phố Việt Nam chưa?","B1"],
["Most people prefer working from home.","Phần lớn mọi người thích làm việc ở nhà hơn.","B1"]
];
/* Ô bẫy (từ cấp 3): dạng sai ngữ pháp của một từ có trong câu */
const TRAP={is:"are",are:"is",was:"were",were:"was",do:"does",does:"do",has:"have",have:"has",a:"an",an:"a",this:"these",my:"me",her:"she",him:"he",your:"you"};

const parse=e=>{
  const alts=e[0].split("|"), main=alts[0], end=(main.match(/[.?!]$/)||[""])[0];
  const toks=s=>s.replace(/[.?!]$/,"").split(/\s+/);
  const show=w=>/^I('|$)/.test(w)?w:w.toLowerCase();         /* tile: bỏ chữ hoa đầu câu, giữ "I", "I'm", "I'd" */
  const words=toks(main).map((w,i)=>i===0?show(w):w);
  return {en:main, vi:e[1], lv:e[2], end, words, keys:alts.map(a=>toks(a).map(w=>w.toLowerCase()).join(" "))};
};
const DATA=S.map(parse);
const LV=["A1","A2","B1"];

const reduceMQ=()=>{ try{ return matchMedia("(prefers-reduced-motion: reduce)").matches; }catch(e){ return false; } };
const sfx=n=>{ try{ window.Fun&&Fun.sfx&&Fun.sfx(n); }catch(e){} };
const buzz=p=>{ try{ window.Fun&&Fun.buzz&&Fun.buzz(p); }catch(e){} };
const mascot=(m,s,c)=>{ try{ return window.Fun&&Fun.mascot?Fun.mascot(m,s,c):""; }catch(e){ return ""; } };
const say=w=>{ try{ return window.Speech&&Speech.speak?Speech.speak(w):Promise.resolve(); }catch(e){ return Promise.resolve(); } };
const best=()=>(A.state&&A.state.flags&&+A.state.flags.rush)||0;
const heart=on=>`<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 21l-8.3-8.1a5.3 5.3 0 0 1 8.3-6.6 5.3 5.3 0 0 1 8.3 6.6z" fill="${on?"#E4505A":"none"}" stroke="${on?"#E4505A":"currentColor"}" stroke-width="2" opacity="${on?1:.4}"/></svg>`;
const SPK=`<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;

/* ---------- start screen ---------- */
let stopGame=null;
route(/^\/game\/rush$/, ()=>{
  if(stopGame) stopGame();
  const v=view();
  v.innerHTML=`${A.backLink("/train","Luyện tập")}<section class="glass gm-end rs-intro">
  <div class="rs-hero" aria-hidden="true"><span style="--r:-8deg;--d:0s">I</span><span style="--r:5deg;--d:-.8s">like</span><span style="--r:-3deg;--d:-1.6s">green</span><span style="--r:7deg;--d:-2.4s">tea</span>${mascot("happy",110,"float")}</div>
  <h1 class="display">Xếp câu siêu tốc</h1>
  <p>Cacao đưa một câu tiếng Việt. Chạm các ô từ theo đúng thứ tự để ghép thành câu tiếng Anh trước khi thanh thời gian chạy hết.</p>
  <ul class="rs-how">
   <li>Chạm vào từ đã đặt để gỡ nó ra.</li>
   <li>Đúng liên tiếp để nhân điểm, tối đa <b>x5</b>. Xong càng nhanh càng được thưởng.</li>
   <li>Câu khó dần từ <b>A1</b> lên <b>B1</b>, về sau có thêm ô bẫy.</li>
   <li>Có <b>3 tim</b>: xếp sai hoặc hết giờ sẽ mất 1 tim.</li></ul>
  <p>Kỷ lục: <b>${best()}</b></p>
  <div class="gm-row"><button class="btn primary" id="rsGo">Bắt đầu</button></div></section>`;
  $("#rsGo",v).onclick=()=>{ try{ window.Fun&&Fun.audioUnlock&&Fun.audioUnlock(); }catch(e){} play(v); };
});

/* ---------- game ---------- */
function play(v){
  if(stopGame) stopGame();
  const calm=reduceMQ();
  v.innerHTML=`${A.backLink("/train","Thoát")}<div class="rs-wrap">
  <div class="rs-hud"><div class="rs-hearts" id="rsH" role="img"></div>
   <div class="gm-stat rs-mid"><small>Combo</small><span id="rsC">x1</span></div>
   <div class="gm-stat rs-right"><small>Điểm</small><span id="rsS">0</span></div></div>
  <div class="rs-time" aria-hidden="true"><i id="rsT"></i></div>
  <section class="glass rs-card" id="rsCard">
   <div class="rs-top"><div class="rs-cat" id="rsCat" aria-hidden="true">${mascot("think",56,"")}</div>
    <div class="rs-q"><div class="rs-lab"><span class="rs-lv" id="rsLv">A1</span><span id="rsN">Câu 1</span></div><div class="rs-vi" id="rsVi" lang="vi"></div></div></div>
   <div class="rs-ans" id="rsA" aria-label="Câu bạn đang xếp" aria-live="polite"></div>
   <div class="rs-fb" id="rsFb" aria-live="polite"></div>
   <div class="rs-pool" id="rsP" aria-label="Các ô từ"></div>
   <div class="rs-bar"><button class="btn ghost sm" id="rsUndo">Gỡ từ cuối</button><button class="btn primary sm rs-next" id="rsNext" hidden>Câu tiếp →</button></div>
   <div class="rs-pause" id="rsPz"><b>Tạm dừng</b><button class="btn primary" id="rsRes">Chơi tiếp</button></div>
  </section></div>`;
  const card=$("#rsCard",v), ansEl=$("#rsA",v), poolEl=$("#rsP",v), fb=$("#rsFb",v), bar=$("#rsT",v), cat=$("#rsCat",v), nextBtn=$("#rsNext",v);
  const hash=location.hash;
  let score=0,combo=0,bestCombo=0,solved=0,hearts=3,n=0;
  let cur=null,timers=[],stopped=false,paused=false;
  let deadline=0,total=0,left=0,tOut=null,tLow=null;
  const missed=[], used=new Set();
  const deck={A1:shuffle(DATA.filter(d=>d.lv==="A1")),A2:shuffle(DATA.filter(d=>d.lv==="A2")),B1:shuffle(DATA.filter(d=>d.lv==="B1"))};

  const mult=()=>Math.min(5,1+Math.floor(combo/2));
  const T=(fn,ms)=>{ const id=setTimeout(()=>{ timers=timers.filter(x=>x!==id); if(!stopped&&!paused) fn(); },ms); timers.push(id); return id; };
  function hud(){
    const h=$("#rsH",v); h.innerHTML=[0,1,2].map(i=>heart(i<hearts)).join(""); h.setAttribute("aria-label",`Còn ${hearts} tim`);
    const c=$("#rsC",v); c.textContent="x"+mult(); c.parentNode.classList.toggle("hot",mult()>1);
    $("#rsS",v).textContent=score;
  }
  function mood(m){ cat.innerHTML=mascot(m,56,""); cat.classList.remove("hop"); void cat.offsetWidth; cat.classList.add("hop"); }
  function pick(){
    const lv=solved<5?"A1":solved<12?(Math.random()<.75?"A2":"A1"):(Math.random()<.7?"B1":"A2");
    if(!deck[lv].length){ const fresh=DATA.filter(x=>x.lv===lv&&!used.has(x.en)); deck[lv]=shuffle(fresh.length?fresh:DATA.filter(x=>x.lv===lv)); }
    const d=deck[lv];
    const q=d.pop(); used.add(q.en); if(used.size>=DATA.length-6) used.clear(); return q;
  }

  /* ----- timer bar: one transform transition per stretch, paused by freezing scaleX ----- */
  function runBar(ms){
    bar.style.transition="none"; bar.style.transform=`scaleX(${(ms/total).toFixed(4)})`; void bar.offsetWidth;
    bar.style.transition=`transform ${ms}ms linear`; bar.style.transform="scaleX(0)";
    deadline=performance.now()+ms;
    clearTimeout(tOut); clearTimeout(tLow);
    tOut=setTimeout(()=>{ if(!stopped&&!paused&&cur&&!cur.done) timeUp(); },ms);
    const lowAt=ms-total*.3; bar.parentNode.classList.toggle("low",lowAt<=0); if(lowAt>0) tLow=setTimeout(()=>bar.parentNode.classList.add("low"),lowAt);
  }
  function freezeBar(){ left=Math.max(0,deadline-performance.now()); clearTimeout(tOut); clearTimeout(tLow);
    bar.style.transition="none"; bar.style.transform=`scaleX(${(left/total).toFixed(4)})`; }

  function next(){
    if(stopped) return;
    n++; const q=pick();
    const tiles=q.words.map((w,i)=>({w,id:i}));
    if(solved>=8){ const cand=q.words.map((w,i)=>[w.toLowerCase(),i]).filter(([w])=>TRAP[w]&&!q.words.some(x=>x.toLowerCase()===TRAP[w].toLowerCase()));
      if(cand.length&&Math.random()<.75){ const [w,i]=cand[Math.floor(Math.random()*cand.length)]; let t=TRAP[w]; if(i===0&&t!=="I") t=t.toLowerCase(); tiles.push({w:t,id:tiles.length,trap:1}); } }
    let order=shuffle(tiles), g=0; while(g++<8&&order.map(t=>t.w).join(" ")===q.words.join(" ")) order=shuffle(tiles);
    cur={q,tiles,placed:[],done:false};
    $("#rsVi",v).textContent=q.vi; $("#rsLv",v).textContent=q.lv; $("#rsLv",v).dataset.lv=q.lv; $("#rsN",v).textContent=`Câu ${n}`;
    fb.className="rs-fb"; fb.innerHTML=""; nextBtn.hidden=true; $("#rsUndo",v).hidden=false;
    card.classList.remove("ok","bad");
    drawAns();
    poolEl.innerHTML=order.map(t=>`<button type="button" class="rs-t" data-id="${t.id}">${esc(t.w)}</button>`).join("");
    if(!calm){ [...poolEl.children].forEach((b,i)=>{ b.classList.add("in"); b.style.animationDelay=(i*35)+"ms"; }); }
    const secs=Math.max(7,(4.5+q.words.length*1.6)*Math.max(.62,1-solved*.022));
    total=Math.round(secs*1000); runBar(total);
    const f=poolEl.querySelector(".rs-t"); if(f&&matchMedia("(hover:hover)").matches) f.focus({preventScroll:true});
  }
  function drawAns(){
    const need=cur.q.words.length;
    ansEl.dataset.empty=cur.placed.length?"0":"1";
    ansEl.innerHTML=`<span class="rs-ph">Chạm các từ bên dưới theo thứ tự</span>`+
      cur.placed.map(id=>`<button type="button" class="rs-t placed" data-id="${id}">${esc(cur.tiles[id].w)}</button>`).join("")+
      `<span class="rs-end">${esc(cur.q.end)}</span><span class="rs-count">${cur.placed.length}/${need}</span>`;
  }
  const rects=root=>{ const m=new Map(); root.querySelectorAll(".rs-t").forEach(b=>m.set(b.dataset.id,b.getBoundingClientRect())); return m; };
  const posOf=root=>{ const m=new Map(); root.querySelectorAll(".rs-end,.rs-count").forEach(b=>m.set(b.className,b.getBoundingClientRect())); return m; };
  function flip(el,from,scale){
    if(calm||!from) return; const to=el.getBoundingClientRect(); const dx=from.left-to.left, dy=from.top-to.top;
    if(Math.abs(dx)<1&&Math.abs(dy)<1&&!scale) return;
    el.classList.remove("fly"); el.style.transform=`translate3d(${dx}px,${dy}px,0)${scale?" scale(1.08)":""}`; void el.offsetWidth;
    el.classList.add("fly"); el.style.transform="";
    const done=()=>{ el.classList.remove("fly"); el.removeEventListener("transitionend",done); }; el.addEventListener("transitionend",done);
  }
  function relayout(change,flyId,flyFrom){
    const before=rects(ansEl), pb=posOf(ansEl); change();
    ansEl.querySelectorAll(".rs-t").forEach(b=>{ if(b.dataset.id===flyId) flip(b,flyFrom,true); else flip(b,before.get(b.dataset.id)); });
    ansEl.querySelectorAll(".rs-end,.rs-count").forEach(b=>flip(b,pb.get(b.className)));
  }
  function place(id){
    if(!cur||cur.done||paused||stopped) return;
    id=String(id); if(cur.placed.includes(+id)) return;
    const pb=poolEl.querySelector(`.rs-t[data-id="${id}"]`); if(!pb) return;
    const from=pb.getBoundingClientRect();
    pb.classList.remove("in"); pb.classList.add("used"); pb.tabIndex=-1; pb.setAttribute("aria-hidden","true");
    relayout(()=>{ cur.placed.push(+id); drawAns(); },id,from);
    sfx("tap"); buzz(8);
    if(cur.placed.length===cur.q.words.length) T(check,calm?60:240);
    else { const nx=poolEl.querySelector(".rs-t:not(.used)"); if(document.activeElement===pb&&nx) nx.focus({preventScroll:true}); }
  }
  function unplace(id){
    if(!cur||cur.done||paused||stopped) return;
    id=String(id); const ab=ansEl.querySelector(`.rs-t[data-id="${id}"]`); if(!ab) return;
    const from=ab.getBoundingClientRect();
    relayout(()=>{ cur.placed=cur.placed.filter(x=>x!==+id); drawAns(); });
    const pb=poolEl.querySelector(`.rs-t[data-id="${id}"]`);
    if(pb){ pb.classList.remove("used"); pb.tabIndex=0; pb.removeAttribute("aria-hidden"); flip(pb,from,true); }
    sfx("tap");
  }
  function check(){
    if(!cur||cur.done) return;
    const got=cur.placed.map(id=>cur.tiles[id].w.toLowerCase()).join(" ");
    if(cur.q.keys.includes(got)) win(); else lose(false);
  }
  function finishRound(){
    cur.done=true; freezeBar(); $("#rsUndo",v).hidden=true;
    poolEl.querySelectorAll(".rs-t").forEach(b=>{ b.disabled=true; });
    ansEl.querySelectorAll(".rs-t").forEach(b=>{ b.disabled=true; });
  }
  function win(){
    finishRound();
    combo++; solved++; bestCombo=Math.max(bestCombo,combo);
    const base=10+cur.q.words.length*2, quick=Math.round(left/1000*2), m=mult(), g=base*m+quick;
    score+=g;
    ansEl.querySelectorAll(".rs-t").forEach((b,i)=>{ b.classList.add("good"); if(!calm) b.style.transitionDelay=(i*30)+"ms"; });
    card.classList.add("ok");
    fb.innerHTML=`<b class="rs-pts">+${g}</b><span>${m>1?`Combo x${m}`:"Chính xác!"}${quick?` · thưởng nhanh +${quick}`:""}</span>`;
    fb.className="rs-fb on good";
    sfx(m>1&&combo%2===0?"combo":"right"); buzz(14); mood(m>=3?"cheer":"happy");
    poolEl.querySelectorAll(".rs-t:not(.used)").forEach(b=>b.classList.add("gone"));
    hud(); window.__rsLast={ok:1,en:cur.q.en};
    const q=cur.q; say(q.en);
    T(next,calm?1900:1600);
  }
  function lose(timeout){
    finishRound();
    combo=0; hearts--; missed.push(cur.q);
    card.classList.add("bad");
    if(!timeout){ const ok=cur.q.words.map(w=>w.toLowerCase());
      ansEl.querySelectorAll(".rs-t").forEach((b,i)=>{ b.classList.add((b.textContent.toLowerCase()===ok[i])?"good":"wrong"); }); }
    fb.innerHTML=`<span class="rs-why">${timeout?"Hết giờ rồi!":"Chưa đúng thứ tự."} Câu đúng:</span><button type="button" class="rs-sol" data-say="${esc(cur.q.en)}">${SPK}<b>${esc(cur.q.en)}</b></button>`;
    fb.className="rs-fb on bad";
    sfx("wrong"); buzz([30,40,30]); mood("sad");
    if(!calm){ card.classList.remove("shake"); void card.offsetWidth; card.classList.add("shake"); }
    hud(); window.__rsLast={ok:0,en:cur.q.en};
    say(cur.q.en);
    if(hearts<=0){ T(end,2600); }
    else { nextBtn.hidden=false; T(next,3600); }
  }
  function timeUp(){ if(cur&&!cur.done) lose(true); }

  function pause(){ if(stopped||paused) return; if(cur&&!cur.done) freezeBar(); paused=true; card.classList.add("paused"); $("#rsPz",v).classList.add("on"); timers.forEach(clearTimeout); timers=[]; }
  function resume(){ if(stopped||!paused) return; paused=false; card.classList.remove("paused"); $("#rsPz",v).classList.remove("on");
    if(hearts<=0) T(end,300); else if(cur&&!cur.done){ if(cur.placed.length===cur.q.words.length) T(check,100); else runBar(Math.max(400,left)); } else T(next,400); }
  const onVis=()=>{ if(document.hidden) pause(); };
  const onHash=()=>{ if(location.hash!==hash) cleanup(); };
  const onKey=e=>{
    if(e.key==="Escape"){ paused?resume():pause(); return; }
    if(paused||!cur) return;
    if(e.key==="Backspace"&&!cur.done&&cur.placed.length){ e.preventDefault(); unplace(cur.placed[cur.placed.length-1]); }
    else if(e.key==="Enter"&&cur.done&&!nextBtn.hidden){ e.preventDefault(); skipNext(); }
  };
  function skipNext(){ if(!cur||!cur.done||hearts<=0) return; timers.forEach(clearTimeout); timers=[]; next(); }
  function cleanup(){
    if(stopped) return; stopped=true; timers.forEach(clearTimeout); timers=[]; clearTimeout(tOut); clearTimeout(tLow);
    document.removeEventListener("visibilitychange",onVis); removeEventListener("hashchange",onHash); removeEventListener("keydown",onKey);
    try{ window.Speech&&Speech.stop&&Speech.stop(); }catch(e){}
    if(stopGame===cleanup) stopGame=null;
  }
  function end(){
    if(stopped) return;
    cleanup();
    const f=A.state.flags=A.state.flags||{}, prev=best(), nb=score>prev; if(nb) f.rush=score;
    f.rushPlays=(+f.rushPlays||0)+1;
    const xp=5+Math.min(35,solved*3); A.addXP&&A.addXP(xp); A.save&&A.save();
    sfx(nb&&score>0?"level":"done"); if(nb&&score>0&&A.confetti) A.confetti();
    v.innerHTML=`${A.backLink("/train","Luyện tập")}<section class="glass gm-end rs-intro">${mascot(nb&&score>0?"cheer":solved>=5?"happy":"think",110,"float")}
    <div class="big">${score}</div><p>${nb&&score>0?"🎉 Kỷ lục mới!":"Kỷ lục: "+prev}</p>
    <p>Xếp đúng ${solved} câu · Combo cao nhất ${bestCombo} · +${xp} XP</p>
    ${missed.length?`<h2 class="rs-h2">Câu cần ôn lại (${missed.length})</h2><div class="rs-miss">${missed.map(q=>`<button type="button" class="rs-mi" data-say="${esc(q.en)}">${SPK}<span><b>${esc(q.en)}</b><small>${esc(q.vi)}</small></span></button>`).join("")}</div>`:""}
    <div class="gm-row"><button class="btn primary" id="rsAgain">Chơi lại</button><a class="btn ghost" href="#/train">Xong</a></div></section>`;
    $("#rsAgain",v).onclick=()=>play(v);
    v.querySelectorAll("[data-say]").forEach(b=>b.onclick=()=>say(b.dataset.say));
    window.scrollTo(0,0);
  }

  stopGame=cleanup;
  document.addEventListener("visibilitychange",onVis); addEventListener("hashchange",onHash); addEventListener("keydown",onKey);
  poolEl.addEventListener("click",e=>{ const b=e.target.closest(".rs-t"); if(b&&!b.classList.contains("used")) place(b.dataset.id); });
  ansEl.addEventListener("click",e=>{ const b=e.target.closest(".rs-t"); if(b) unplace(b.dataset.id); });
  fb.addEventListener("click",e=>{ const b=e.target.closest("[data-say]"); if(b) say(b.dataset.say); });
  $("#rsUndo",v).onclick=()=>{ if(cur&&!cur.done&&cur.placed.length) unplace(cur.placed[cur.placed.length-1]); };
  nextBtn.onclick=skipNext;
  $("#rsRes",v).onclick=resume;
  hud(); next();
}
window.__rush={DATA};
})();
