/* Cacao English: "Make hay Do?", route #/game/makedo
   Thẻ danh từ hiện ra, chạm đúng động từ đi kèm: make/do, have/take, say/tell, get/catch.
   20 thẻ = 4 vòng, mỗi vòng một cặp động từ, 5 thẻ.
   Kỷ lục: state.flags.makedoBest = điểm */
(function(){
const A=window.App; if(!A||!A.route) return;
const {route,view,$,$$,esc}=A;
const CARDS=20, PER=5, METER=8;

/* mỗi mục: danh từ=nghĩa của CẢ cụm; ngăn cách bằng ";".
   Cụm đầy đủ = động từ + " " + danh từ. Trong cặp của nó, mỗi danh từ chỉ đi được với MỘT động từ.
   Không thêm cụm mà Anh-Anh và Anh-Mỹ dùng cả hai (have/take a shower, a break, a look, a seat;
   get/catch a bus, a cold, the flu). */
const RAW={
makedo:{
make:`a mistake=mắc lỗi;a plan=lập kế hoạch;a noise=làm ồn;a phone call=gọi điện thoại;a promise=hứa;a suggestion=đưa ra gợi ý;an excuse=viện cớ;a mess=bày bừa;progress=tiến bộ;a complaint=khiếu nại, phàn nàn;money=kiếm tiền;friends=kết bạn;a cake=làm bánh;an appointment=đặt lịch hẹn;an effort=nỗ lực;a wish=ước một điều;a choice=lựa chọn;an offer=đưa ra đề nghị;a comment=đưa ra nhận xét;a discovery=có một phát hiện;a difference=tạo nên khác biệt;a good first impression=gây ấn tượng ban đầu tốt;a fuss=làm ầm lên;an apology=đưa ra lời xin lỗi;a prediction=đưa ra dự đoán;the bed=dọn giường;a profit=có lãi;a reservation=đặt chỗ trước;an exception=phá lệ, coi là ngoại lệ;trouble=gây rắc rối`,
do:`homework=làm bài tập về nhà;the shopping=đi chợ, mua sắm;the washing-up=rửa bát;the dishes=rửa chén đĩa;the laundry=giặt giũ;the ironing=là quần áo;the housework=làm việc nhà;the cleaning=dọn dẹp;the cooking=lo việc nấu nướng;the gardening=làm vườn;the chores=làm việc vặt trong nhà;the vacuuming=hút bụi;the paperwork=làm giấy tờ;your best=cố hết sức;someone a favour=giúp ai một việc;business=làm ăn, giao dịch;exercise=tập thể dục;yoga=tập yoga;research=nghiên cứu;damage=gây thiệt hại;harm=gây hại;your duty=làm tròn bổn phận;military service=đi nghĩa vụ quân sự;overtime=làm thêm giờ;your hair=làm tóc`
},
havetake:{
have:`breakfast=ăn sáng;brunch=ăn bữa gộp sáng và trưa;dinner=ăn tối;a meal=dùng bữa;a snack=ăn vặt;a coffee=uống cà phê;a party=mở tiệc;a barbecue=làm tiệc nướng;a sleepover=cho bạn bè ngủ lại qua đêm;a good time=có khoảng thời gian vui vẻ;fun=vui chơi;a baby=sinh con;a dream=mơ một giấc mơ;a nightmare=gặp ác mộng;a headache=bị đau đầu;a toothache=bị đau răng;a sore throat=bị đau họng;a fever=bị sốt;an argument=cãi nhau;a chat=tán gẫu;an idea=có một ý tưởng;a problem=gặp vấn đề;an accident=gặp tai nạn;an operation=phải phẫu thuật;a great weekend=có cuối tuần tuyệt vời`,
take:`a photo=chụp ảnh;a selfie=chụp ảnh tự sướng;a screenshot=chụp màn hình;a taxi=đi taxi;the train=đi tàu hỏa;the stairs=đi cầu thang bộ;the lift=đi thang máy;medicine=uống thuốc;a pill=uống một viên thuốc;someone's temperature=đo nhiệt độ cho ai;notes=ghi chép;part=tham gia;place=diễn ra;care=cẩn thận, bảo trọng;your time=cứ thong thả;turns=thay phiên nhau;a risk=liều, chấp nhận rủi ro;advice=nghe theo lời khuyên;action=hành động;the blame=nhận lỗi về mình;a deep breath=hít một hơi thật sâu;sides=đứng về một phía;notice=để ý;a step=bước một bước;advantage of something=tận dụng điều gì`
},
saytell:{
say:`hello=chào;goodbye=chào tạm biệt;sorry=xin lỗi;thank you=cảm ơn;yes=đồng ý, nói "có";no=từ chối, nói "không";please=nói "làm ơn";good morning=chào buổi sáng;good night=chúc ngủ ngon;happy birthday=chúc mừng sinh nhật;congratulations=chúc mừng;good luck=chúc may mắn;well done=khen "làm tốt lắm";excuse me=nói "xin lỗi cho hỏi";bless you=chúc khi ai hắt hơi;cheese=nói "cheese" khi chụp ảnh;a prayer=cầu nguyện;grace=cầu nguyện trước bữa ăn;a few words=phát biểu vài lời;farewell=nói lời từ biệt;nothing=không nói gì`,
tell:`a lie=nói dối;a white lie=nói dối vô hại;a fib=nói dối chuyện nhỏ;a story=kể chuyện;a bedtime story=kể chuyện trước giờ ngủ;a ghost story=kể chuyện ma;the whole story=kể hết đầu đuôi;a joke=kể chuyện cười;an anecdote=kể một giai thoại;tales=mách lẻo;the truth=nói sự thật;a secret=kể một bí mật;the time=xem giờ, biết mấy giờ;the difference=phân biệt được sự khác nhau;left from right=phân biệt trái phải;the twins apart=phân biệt được hai đứa sinh đôi;someone's fortune=xem bói cho ai;the future=đoán trước tương lai;the boss=báo cho sếp;your parents=nói cho bố mẹ biết`
},
getcatch:{
get:`a job=tìm được việc làm;an email=nhận được email;a present=nhận được quà;a reply=nhận được hồi âm;an invitation=nhận được lời mời;permission=được cho phép;a promotion=được thăng chức;a pay rise=được tăng lương;a discount=được giảm giá;a refund=được hoàn tiền;a visa=xin được visa;a driving licence=lấy được bằng lái xe;a degree=lấy được bằng đại học;a scholarship=giành được học bổng;a loan=vay được tiền;good grades=được điểm cao;a prize=được giải thưởng;a bargain=mua được món hời;a second opinion=hỏi thêm ý kiến bác sĩ khác;a parking ticket=bị phạt đỗ xe;a flat tyre=bị xịt lốp;a shock=bị sốc;the hang of something=bắt đầu quen tay, nắm được cách làm;goosebumps=nổi da gà;a haircut=đi cắt tóc;a glass of water=lấy một cốc nước;rid of something=vứt bỏ, tống khứ thứ gì`,
catch:`fire=bắt lửa;someone napping=bắt gặp ai đang lơ là;someone cheating=bắt gặp ai đang gian lận;someone's eye=thu hút ánh nhìn của ai;someone red-handed=bắt quả tang ai;someone in the act=bắt gặp ai đang làm chuyện đó;someone off guard=làm ai bị bất ngờ, trở tay không kịp;someone by surprise=khiến ai bất ngờ;someone off balance=làm ai lúng túng, mất đà;a falling leaf=bắt được chiếc lá đang rơi;someone in a lie=phát hiện ai đang nói dối;a thief=bắt kẻ trộm;a shoplifter=bắt kẻ ăn cắp trong cửa hàng;a butterfly=bắt bướm;the bouquet=bắt được hoa cưới;a falling vase=đỡ được bình hoa đang rơi;your sleeve on a nail=bị móc tay áo vào đinh;up on sleep=ngủ bù;the public's imagination=khiến công chúng thích thú;the end of the show=xem kịp đoạn cuối chương trình`
}
};

const PAIRS={makedo:["make","do"],havetake:["have","take"],saytell:["say","tell"],getcatch:["get","catch"]};
const DATA={};
for(const t in RAW) DATA[t]=PAIRS[t].flatMap(verb=>RAW[t][verb].split(";").map(r=>{ const [n,vi]=r.split("="); return {n,vi,verb,type:t,en:verb+" "+n}; }));

const mascot=(n,s,c)=>window.Fun&&Fun.mascot?Fun.mascot(n,s,c):"";
const sfx=n=>{ try{ window.Fun&&Fun.sfx&&Fun.sfx(n); }catch(e){} };
const buzz=p=>{ try{ window.Fun&&Fun.buzz&&Fun.buzz(p); }catch(e){} };
const speak=t=>{ try{ if(window.Speech) Speech.speak(t,{}); }catch(e){} };
const hush=()=>{ try{ window.Speech&&Speech.stop&&Speech.stop(); }catch(e){} };
const best=()=>+((A.state.flags&&A.state.flags.makedoBest)||0);
const mult=c=>Math.min(3,1+Math.floor(c/4));

function css(){
  if(document.getElementById("mkCss")) return;
  const s=document.createElement("style"); s.id="mkCss"; s.textContent=`
.mk-wrap{max-width:560px;margin:0 auto}
.mk-wrap .btn{min-height:44px}
.mk-meter{display:flex;align-items:center;gap:8px;margin:6px 0;font-weight:800;font-size:14px;color:var(--ink2)}
.mk-meter .mk-cells{flex:1;display:grid;grid-template-columns:repeat(${METER},1fr);gap:3px}
.mk-meter i{height:10px;border-radius:6px;background:var(--stroke)}
.mk-meter i.on{background:linear-gradient(180deg,#D69A4C,#8A4B2D)}
.mk-meter span{min-width:76px;text-align:right}
.mk-round{text-align:center;font-weight:800;font-size:16px;color:#8A4B2D;margin-bottom:6px}
[data-theme="dark"] .mk-round{color:#F0C49C}
.mk-stage{display:flex;align-items:center;justify-content:center;min-height:clamp(140px,26vh,240px);padding:14px;border-radius:var(--r-xl);border:1px solid var(--stroke);background:linear-gradient(180deg,#F8ECD8,#E6C6A0)}
[data-theme="dark"] .mk-stage{background:linear-gradient(180deg,#2B1D17,#56392A)}
.mk-card{max-width:100%;padding:18px 24px;border-radius:var(--r-lg);border-bottom:6px solid #6E412E;background:#FFF6EA;color:#4A2E22;font-size:clamp(24px,7vw,34px);font-weight:800;line-height:1.25;text-align:center;overflow-wrap:anywhere;box-shadow:var(--shadow)}
.mk-card.good{background:#DCEBD2;color:#20401F;border-color:#4F7A4A}
.mk-card.bad{background:#F4D5CD;color:#6A2318;border-color:#A6493A}
.mk-pick{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px}
.mk-btn{min-width:0;min-height:76px;border-radius:var(--r-lg);border:0;border-bottom:5px solid rgba(0,0,0,.28);background:#8C5A43;color:#FFF9F0;font:inherit;font-size:28px;font-weight:800;cursor:pointer;touch-action:manipulation}
.mk-btn:active{transform:translateY(2px)}
.mk-btn:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
.mk-btn:disabled{cursor:default;opacity:.45}
.mk-btn.good{background:#4F7A4A;opacity:1}
.mk-btn.bad{background:#A6493A;opacity:1}
.mk-fb{margin-top:10px;text-align:center;font-weight:700;font-size:15px;color:var(--ink2);min-height:24px}
.mk-why{margin-top:6px;padding:10px 12px;border-radius:var(--r-md);border:1px solid var(--stroke);background:var(--surface-hi);color:var(--ink);font-size:16px;line-height:1.5}
#mkNext{width:100%;min-height:50px;margin-top:8px;scroll-margin-bottom:110px}
.mk-res{display:block;width:100%;text-align:left;padding:9px 12px;border-radius:12px;border:1px solid var(--stroke);background:var(--surface-hi);color:var(--ink);font:inherit;font-size:14px;line-height:1.45;cursor:pointer;overflow-wrap:anywhere}
.mk-res span{display:block;color:var(--ink2)}`;
  document.head.appendChild(s);
}

let stopGame=null;
route(/^\/game\/makedo$/, ()=>{ if(stopGame) stopGame(); css(); menu(view()); });

function menu(v){
  v.innerHTML=`<div class="mk-wrap">${A.backLink("/train","Luyện tập")}<section class="glass gm-end">${mascot("happy",110,"float")}
  <h1 class="display">Make hay Do?</h1><p>Mỗi thẻ là một danh từ hay cụm từ, chạm đúng động từ đi với nó. ${CARDS} thẻ, ${CARDS/PER} vòng: make/do, have/take, say/tell, get/catch. Trả lời đúng liên tiếp để được nhân điểm.</p>
  <p>Kỷ lục ${best()}</p><div class="gm-row"><button class="btn primary" id="mkGo">Bắt đầu</button></div></section></div>`;
  $("#mkGo",v).onclick=()=>{ sfx("tap"); play(v); };
}

const seen=new Set();   /* tránh lặp thẻ giữa các lượt trong cùng phiên */
/* mỗi vòng 5 thẻ, mỗi động từ 2 hoặc 3 thẻ */
function dealRound(type){
  const [a,b]=A.shuffle(PAIRS[type].slice());
  return A.shuffle([a,a,a,b,b]).reduce((out,verb)=>{
    const pool=DATA[type].filter(x=>x.verb===verb&&!out.includes(x));
    let free=pool.filter(x=>!seen.has(x));
    if(!free.length){ pool.forEach(x=>seen.delete(x)); free=pool; }
    const it=A.shuffle(free.slice())[0]; seen.add(it); out.push(it); return out;
  },[]);
}

function play(v){
  if(stopGame) stopGame();
  const gen=A._gen, hash=location.hash, order=A.shuffle(Object.keys(PAIRS));
  const missed=[];
  let queue=[], q=null, n=0, score=0, right=0, combo=0, top=0, turn=0, shown=0;
  let locked=true, stopped=false;

  v.innerHTML=`<div class="mk-wrap">${A.backLink("/train","Thoát")}<div class="gm-top"><div class="gm-stat"><small>Điểm</small><span id="mkS">0</span></div>
  <div class="gm-stat" style="text-align:right"><small>Thẻ</small><span id="mkN"></span></div></div>
  <div class="mk-meter"><div class="mk-cells" id="mkM" aria-hidden="true">${"<i></i>".repeat(METER)}</div><span id="mkC"></span></div>
  <div class="mk-round" id="mkR" aria-live="polite"></div>
  <div class="mk-stage" id="mkStage"><div class="mk-card" id="mkCard" lang="en" aria-live="assertive"></div></div>
  <div class="mk-pick" id="mkO"></div><div class="mk-fb" id="mkF" aria-live="polite"></div></div>`;
  const card=$("#mkCard",v), opts=$("#mkO",v), fb=$("#mkF",v);

  const gone=()=>A._gen!==gen||location.hash!==hash||!card.isConnected;
  function cleanup(){
    if(stopped) return; stopped=true;
    removeEventListener("hashchange",onHash); removeEventListener("keydown",onKey);
    if(stopGame===cleanup) stopGame=null;
  }
  const onHash=()=>{ if(location.hash!==hash){ cleanup(); hush(); } };

  function hud(){
    $("#mkS",v).textContent=score; $("#mkN",v).textContent=n+"/"+CARDS;
    $$("#mkM i",v).forEach((c,i)=>c.classList.toggle("on",i<combo));
    $("#mkC",v).textContent=`🔥 ${combo} · x${mult(combo)}`;
  }

  function next(){
    const r=Math.floor(n/PER), type=order[r];
    if(n%PER===0) queue=dealRound(type);
    q=queue.pop(); n++; turn++; shown=Date.now();
    $("#mkR",v).textContent=`Vòng ${r+1}/${CARDS/PER} · ${PAIRS[type].join(" / ")}`;
    card.className="mk-card"; card.textContent=q.n; fb.innerHTML="";
    opts.innerHTML=PAIRS[type].map(x=>`<button type="button" class="mk-btn" data-a="${x}" lang="en">${x}</button>`).join("");
    $$(".mk-btn",opts).forEach(b=>b.onclick=()=>answer(b.dataset.a));
    hud(); locked=false;
  }

  function answer(val){
    /* bỏ qua cú chạm đúp lọt sang thẻ mới */
    if(locked||stopped||gone()||Date.now()-shown<300) return;
    locked=true; const it=q, my=turn, ok=val===it.verb;
    $$(".mk-btn",opts).forEach(b=>{ b.disabled=true; if(b.dataset.a===it.verb) b.classList.add("good"); else if(b.dataset.a===val) b.classList.add("bad"); });
    card.classList.add(ok?"good":"bad"); card.textContent=it.en;
    hush(); speak(it.en);
    const why=`<div class="mk-why"><b lang="en">${esc(it.en)}</b> · ${esc(it.vi)}</div>`;
    const done=n>=CARDS;
    if(ok){
      right++; combo++; top=Math.max(top,combo);
      const gain=10*mult(combo); score+=gain; sfx(combo%4===0?"combo":"right"); buzz(12);
      fb.innerHTML=`Chính xác! +${gain}${why}`;
      hud();
      A.later(()=>{ if(my===turn&&!stopped&&!gone()){ if(done) end(); else next(); } },2000);
    } else {
      combo=0; missed.push(it); sfx("wrong"); buzz([40,30,40]); hud();
      fb.innerHTML=`Chưa đúng.${why}<button type="button" class="btn primary" id="mkNext">${done?"Xem kết quả":"Thẻ tiếp ▶"}</button>`;
      const at=Date.now(), nx=$("#mkNext",v);
      nx.onclick=()=>{ if(stopped||gone()||my!==turn||Date.now()-at<400) return; hush(); if(done) end(); else { next(); window.scrollTo(0,0); } };
      nx.scrollIntoView({block:"nearest"});
    }
  }

  function onKey(e){
    if(gone()){ cleanup(); return; }
    if(e.repeat||e.ctrlKey||e.metaKey||e.altKey) return;
    const i=["1","2"].indexOf(e.key);
    if(i>=0){ const b=$$(".mk-btn",opts)[i]; if(b) answer(b.dataset.a); }
    else if(e.key==="Enter"&&locked&&!e.target.closest("button,a")){ const nx=$("#mkNext",v); if(nx){ e.preventDefault(); nx.click(); } }
  }

  function end(){
    cleanup(); turn++; hush();
    const prev=best(), nb=score>prev;
    if(nb){ A.state.flags=A.state.flags||{}; A.state.flags.makedoBest=score; }
    /* trả lời sai bị trừ để bấm bừa không lời XP */
    const xp=right?Math.max(2,Math.min(40,3+right*2-missed.length)):0;
    if(xp&&A.addXP) A.addXP(xp); A.save&&A.save(); sfx("level"); if(nb&&A.confetti) A.confetti();
    v.innerHTML=`<div class="mk-wrap">${A.backLink("/train","Luyện tập")}<section class="glass gm-end">${mascot(right>=16?"cheer":right>=10?"happy":"think",110,"float")}
    <div class="big">${score}</div><p>${nb?"Kỷ lục mới!":"Kỷ lục: "+prev}</p><p>Đúng ${right}/${n} thẻ · Chuỗi dài nhất ${top} · +${xp} XP</p>
    ${missed.length?`<h2 style="font-size:16px;margin:18px 0 8px;color:var(--ink)">Cụm cần ôn lại (${missed.length})</h2><div style="display:grid;gap:6px">${missed.map((m,i)=>`<button type="button" class="mk-res" data-m="${i}"><b lang="en">🔊 ${esc(m.en)}</b><span>${esc(m.vi)}</span></button>`).join("")}</div>`:""}
    <div class="gm-row"><button class="btn primary" id="gmAgain">Chơi lại</button><a class="btn ghost" href="#/train">Xong</a></div></section></div>`;
    $$("[data-m]",v).forEach(b=>b.onclick=()=>speak(missed[+b.dataset.m].en));
    $("#gmAgain",v).onclick=()=>play(v);
    window.scrollTo(0,0);
  }

  stopGame=cleanup; addEventListener("hashchange",onHash); addEventListener("keydown",onKey);
  window.scrollTo(0,0);
  next();
}
window.__makedoData=DATA;
})();
