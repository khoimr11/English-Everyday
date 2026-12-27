/* Cacao English: "Ghép nửa câu", route #/game/halves
   Ghép nửa đầu câu (trái) với nửa sau (phải). Mỗi lượt 4 bảng, mỗi bảng 5 cặp.
   Kỷ lục: state.flags.halvesBest = {A2:điểm, B1:điểm, B2:điểm} */
(function(){
const A=window.App; if(!A||!A.route) return;
const {route,view,$,$$,esc}=A;
const BOARDS=4, PENALTY=5;
const SECS={A2:150,B1:180,B2:210};

/* mỗi dòng: nửa đầu|nửa sau|nghĩa tiếng Việt. Dòng trống ngăn cách các bảng (5 cặp).
   Trong một bảng, mỗi nửa đầu chỉ được khớp đúng MỘT nửa sau (cả ngữ pháp lẫn nghĩa):
   sửa câu nào thì phải đọc lại với cả 4 nửa sau còn lại, đừng chuyển câu giữa các bảng. */
const RAW={
A2:`If it rains tomorrow,|we will stay at home.|Nếu mai trời mưa, chúng mình sẽ ở nhà.
I'm tired because|I went to bed very late last night.|Mình mệt vì tối qua đi ngủ rất muộn.
She is the girl who|sits next to me in class.|Cô ấy là bạn gái ngồi cạnh mình trong lớp.
Please turn off|the lights before you leave the room.|Làm ơn tắt đèn trước khi ra khỏi phòng.
My father usually drinks|a cup of coffee in the morning.|Bố mình thường uống một tách cà phê vào buổi sáng.

When I get home,|I take off my shoes.|Về đến nhà là mình cởi giày.
He can't buy the phone because|he hasn't saved enough money.|Anh ấy không mua được chiếc điện thoại đó vì chưa để dành đủ tiền.
Although the soup smelled great,|it didn't taste very good.|Món súp ngửi rất thơm nhưng ăn lại không ngon lắm.
This is the restaurant where|my parents first met.|Đây là nhà hàng nơi bố mẹ mình gặp nhau lần đầu.
Can you help me look|for my keys?|Bạn tìm chìa khóa giúp mình được không?

If you are hungry,|you can make a sandwich.|Nếu đói thì bạn có thể làm một cái bánh mì kẹp.
We couldn't play football because|the ground was too wet.|Chúng mình không đá bóng được vì sân ướt quá.
The man who lives next door|has three big dogs.|Chú ở nhà bên có ba con chó to.
My sister is good at|drawing animals.|Chị mình vẽ con vật rất giỏi.
Don't forget to brush|your teeth before bed.|Đừng quên đánh răng trước khi đi ngủ.

Before you cross the road,|look left and right.|Trước khi qua đường, hãy nhìn trái nhìn phải.
I was late for school, so|the teacher was a bit angry.|Mình đi học muộn nên cô giáo hơi giận.
I have a friend who|can speak four languages.|Mình có một người bạn nói được bốn thứ tiếng.
Would you like to listen|to some music?|Bạn có muốn nghe chút nhạc không?
On Sundays we often go|swimming at the local pool.|Chủ nhật chúng mình hay đi bơi ở hồ bơi gần nhà.

Wait here until|the shop opens.|Đợi ở đây đến khi cửa hàng mở cửa.
She didn't go to work because|she had a bad cold.|Cô ấy không đi làm vì bị cảm nặng.
I'm looking forward to|seeing you next week.|Mình mong được gặp bạn vào tuần sau.
If you don't hurry,|you will miss the bus.|Nếu không nhanh lên, bạn sẽ lỡ xe buýt.
The film was so funny that|everybody laughed a lot.|Bộ phim hài đến mức ai cũng cười nhiều.

When the phone rang,|I was having a shower.|Lúc điện thoại reo thì mình đang tắm.
You should wear a hat because|the sun is very strong today.|Bạn nên đội mũ vì hôm nay nắng gắt lắm.
He gets up|at six o'clock every day.|Ngày nào anh ấy cũng dậy lúc sáu giờ.
That's the boy whose|bike was stolen.|Đó là cậu bé bị mất trộm xe đạp.
If I see Tom,|I will give him your message.|Nếu gặp Tom, mình sẽ chuyển lời của bạn.

Although she is only ten,|she can cook dinner for her family.|Tuy mới mười tuổi, em ấy đã nấu được bữa tối cho cả nhà.
Can you turn down|the TV? It's too loud.|Bạn vặn nhỏ tivi được không? To quá.
I stayed in bed all day because|I had a high temperature.|Mình nằm trên giường cả ngày vì bị sốt cao.
The shoes which I bought yesterday|are a bit too small.|Đôi giày mình mua hôm qua hơi chật.
Let's wait inside until|the rain stops.|Mình đợi ở trong nhà đến khi tạnh mưa nhé.

If you heat ice,|it turns into water.|Nếu đun nóng đá thì đá tan thành nước.
My grandma gave me|a lovely present for my birthday.|Bà tặng mình một món quà sinh nhật rất dễ thương.
The library is a place where|you can borrow books.|Thư viện là nơi bạn có thể mượn sách.
After we finished dinner,|we did the washing-up together.|Ăn tối xong, chúng mình cùng nhau rửa bát.
I'm not very interested in|watching sports on TV.|Mình không hứng thú lắm với việc xem thể thao trên tivi.`,

B1:`If I had more free time,|I would learn to play the guitar.|Nếu có nhiều thời gian rảnh hơn, mình sẽ học chơi guitar.
The meeting was cancelled because|the manager was off sick.|Cuộc họp bị hủy vì quản lý nghỉ ốm.
Although he had never cooked before,|he made an excellent meal.|Dù chưa từng nấu ăn, anh ấy đã làm một bữa rất ngon.
I've been trying to give up|sugar since January.|Mình cố bỏ đường từ hồi tháng Một đến giờ.
As soon as the plane landed,|everyone switched their phones back on.|Máy bay vừa hạ cánh là ai cũng bật lại điện thoại.

Unless we leave now,|we won't get there on time.|Nếu không đi ngay bây giờ, chúng ta sẽ không đến kịp.
She's the colleague whose|advice I always trust.|Chị ấy là đồng nghiệp mà mình luôn tin lời khuyên.
We ran out of|milk, so I went to the shop.|Nhà hết sữa nên mình ra cửa hàng.
I didn't recognise him until|he took off his sunglasses.|Đến khi anh ấy bỏ kính râm ra mình mới nhận ra.
You need to make|an appointment before you see the dentist.|Bạn cần đặt lịch hẹn trước khi đi khám răng.

If you had asked me,|I would have helped you move house.|Nếu bạn nhờ thì mình đã giúp bạn chuyển nhà rồi.
It was such a boring lecture that|half the students fell asleep.|Bài giảng chán đến mức nửa lớp ngủ gật.
Would you mind looking after|my cat while I'm away?|Lúc mình đi vắng, bạn trông mèo giúp mình được không?
He failed his driving test although|he had practised for months.|Anh ấy trượt bằng lái dù đã tập mấy tháng liền.
The company is going to take on|twenty new employees this year.|Năm nay công ty sẽ tuyển thêm hai mươi nhân viên.

By the time we arrived at the cinema,|the film had already started.|Lúc chúng mình đến rạp thì phim đã chiếu rồi.
I'm saving up|to buy a new laptop.|Mình đang để dành tiền mua laptop mới.
The town where I grew up|has changed a lot.|Thị trấn nơi mình lớn lên đã thay đổi nhiều.
Since it was such a lovely day,|we decided to have a picnic.|Vì trời đẹp quá nên chúng mình quyết định đi dã ngoại.
Please pay attention|to the safety instructions.|Xin hãy chú ý đến hướng dẫn an toàn.

She asked me whether|I had finished the report.|Chị ấy hỏi mình đã làm xong báo cáo chưa.
If you keep practising,|your pronunciation will improve.|Nếu chịu khó luyện, phát âm của bạn sẽ tốt lên.
I couldn't put up with|his constant complaining any longer.|Mình không chịu nổi việc anh ta cứ phàn nàn suốt nữa.
The woman who interviewed me|was very friendly.|Người phỏng vấn mình rất thân thiện.
He looked really tired|after working a night shift.|Làm ca đêm xong trông anh ấy mệt rõ.

Although the hotel was cheap,|the rooms were very clean.|Khách sạn tuy rẻ nhưng phòng rất sạch.
My boss asked me to fill in|a form before Friday.|Sếp bảo mình điền một tờ đơn trước thứ Sáu.
If she didn't live so far away,|we would see her more often.|Nếu cô ấy không ở xa thế thì chúng mình sẽ được gặp cô ấy thường xuyên hơn.
While I was walking the dog,|I bumped into an old friend.|Lúc đang dắt chó đi dạo, mình tình cờ gặp một người bạn cũ.
This medicine may make you|feel a bit sleepy.|Thuốc này có thể làm bạn hơi buồn ngủ.

Make sure you save the file|before you shut down the computer.|Nhớ lưu tệp trước khi tắt máy tính.
The phone, which I bought last week,|has already stopped working.|Cái điện thoại mình mua tuần trước đã hỏng rồi.
They had to call off the match|because of the thick fog.|Họ phải hủy trận đấu vì sương mù dày.
I'm really keen on|taking photographs of birds.|Mình rất mê chụp ảnh chim.
You can borrow my car as long as|you drive it carefully.|Bạn mượn xe mình cũng được, miễn là lái cẩn thận.

The more you exercise,|the better you will feel.|Càng tập thể dục, bạn càng thấy khỏe.
I used to hate vegetables,|but now I eat them every day.|Trước đây mình ghét rau, giờ thì ngày nào cũng ăn.
He apologised for|forgetting our anniversary.|Anh ấy xin lỗi vì quên ngày kỷ niệm của hai đứa.
Take an umbrella in case|it starts to pour.|Mang ô theo phòng khi trời đổ mưa to.
We get on well|with our new neighbours.|Chúng mình hòa thuận với hàng xóm mới.`,

B2:`Had I known about the traffic,|I would have set off much earlier.|Nếu biết trước là tắc đường, mình đã đi sớm hơn nhiều.
Not only did she win the race,|but she also broke the national record.|Cô ấy không chỉ thắng cuộc đua mà còn phá kỷ lục quốc gia.
The government has been accused of|ignoring the housing crisis.|Chính phủ bị cáo buộc làm ngơ trước khủng hoảng nhà ở.
Provided that you meet the deadline,|there will be no penalty fee.|Miễn là bạn kịp hạn thì sẽ không bị phạt.
It's high time we|did something about this leaking roof.|Đã đến lúc chúng ta phải xử lý cái mái dột này.

No sooner had we sat down|than the fire alarm went off.|Chúng tôi vừa ngồi xuống thì chuông báo cháy reo.
He takes after|his grandfather, who was also a gifted musician.|Cậu ấy giống ông của mình, người cũng là một nhạc công rất tài năng.
Despite having revised thoroughly,|I found the exam extremely challenging.|Dù đã ôn kỹ, mình vẫn thấy đề thi cực khó.
The scientist whose research led to the vaccine|has been awarded a major prize.|Nhà khoa học có nghiên cứu dẫn đến vắc-xin đã được trao một giải thưởng lớn.
We need to come up with|a solution before the board meets.|Ta cần nghĩ ra giải pháp trước khi ban lãnh đạo họp.

Were the company to raise its prices,|it would probably lose loyal customers.|Nếu công ty tăng giá, có lẽ họ sẽ mất khách quen.
I'd rather you didn't|mention this to anyone else.|Mình mong bạn đừng nhắc chuyện này với ai khác.
Not until I checked my bank statement|did I notice the extra charge.|Mãi đến khi xem sao kê mình mới thấy khoản phí phát sinh.
The flight was delayed, which meant that|we missed our connection.|Chuyến bay bị trễ, thành ra chúng tôi lỡ chuyến nối.
Sales have fallen sharply as a result of|increased competition from abroad.|Doanh số giảm mạnh do cạnh tranh từ nước ngoài tăng lên.

I wish I had|taken your advice when I had the chance.|Giá mà hồi còn cơ hội mình đã nghe lời bạn khuyên.
By this time next year,|I will have finished my degree.|Giờ này sang năm, mình đã học xong đại học.
She turned down the job offer because|the salary was far too low.|Cô ấy từ chối lời mời làm việc vì lương quá thấp.
Much as I admire his work,|I can't agree with him on this.|Dù rất nể những gì anh ấy làm, chuyện này mình không đồng ý với anh ấy được.
Please refrain from|using your phone during the performance.|Xin vui lòng không dùng điện thoại trong lúc biểu diễn.

Supposing you lost your passport abroad,|what would you do?|Giả sử bạn mất hộ chiếu ở nước ngoài thì bạn sẽ làm gì?
The longer the negotiations dragged on,|the less likely a deal seemed.|Đàm phán càng kéo dài, khả năng đạt thỏa thuận càng mong manh.
He is said to have|made his fortune in property.|Nghe nói ông ấy làm giàu nhờ bất động sản.
We've decided to put off the launch|until the software has been fully tested.|Chúng tôi quyết định hoãn ra mắt đến khi phần mềm được kiểm thử đầy đủ.
So exhausted was the driver|that he pulled over to sleep.|Tài xế mệt đến mức phải tấp vào lề ngủ.

Only after the meeting had ended|did she realise her mistake.|Mãi đến khi họp xong cô ấy mới nhận ra mình sai.
Even if they offered me double,|I wouldn't move to that department.|Kể cả có trả gấp đôi, mình cũng không chuyển sang phòng đó.
The new policy is likely to bring about|significant changes in the industry.|Chính sách mới nhiều khả năng sẽ tạo ra thay đổi lớn trong ngành.
I'm sick and tired of being|treated like a junior.|Mình chán ngấy cảnh bị đối xử như lính mới.
You'd better write the address down,|otherwise you're bound to forget it.|Bạn nên ghi địa chỉ lại, không thì thế nào cũng quên.

But for your support,|I would never have got through that year.|Không có bạn ủng hộ thì mình đã không vượt qua được năm đó.
Having lived in Japan for a decade,|he speaks the language fluently.|Sống ở Nhật mười năm nên anh ấy nói tiếng Nhật rất trôi chảy.
The manager insisted that every employee|attend the training.|Quản lý yêu cầu nhân viên nào cũng phải dự buổi đào tạo.
We regret to inform you that|your application has been unsuccessful.|Chúng tôi rất tiếc phải báo rằng hồ sơ của bạn chưa trúng tuyển.
It was not so much the cost that worried me|as the amount of time involved.|Điều làm mình lo không hẳn là chi phí mà là lượng thời gian phải bỏ ra.

Whatever you decide,|we'll stand by you.|Bạn quyết thế nào thì chúng mình vẫn ủng hộ.
The evidence points to|a fault in the electrical wiring.|Bằng chứng cho thấy nguyên nhân là lỗi đường dây điện.
Scarcely had the concert begun|when the power failed.|Buổi hòa nhạc vừa bắt đầu thì mất điện.
She is far more capable than|people give her credit for.|Cô ấy giỏi hơn nhiều so với người ta vẫn nghĩ.
In order to cut down on costs,|the firm has closed two of its branches.|Để cắt giảm chi phí, công ty đã đóng hai chi nhánh.`
};

const DATA={};
for(const l in RAW) DATA[l]=RAW[l].split(/\n\s*\n/).map(b=>b.trim().split("\n").map(r=>{ const [a,b2,vi]=r.split("|"); return {a,b:b2,vi,en:a+" "+b2}; }));
const LV={A2:"Câu ngắn, liên từ quen thuộc",B1:"Điều kiện, mệnh đề quan hệ, cụm động từ",B2:"Đảo ngữ, câu phức, collocation"};
const INK=["#8A4B2D","#4F7A4A","#B07A1E","#7A4A6E","#3F6C78"];

const mascot=(n,s,c)=>window.Fun&&Fun.mascot?Fun.mascot(n,s,c):"";
const sfx=n=>{ try{ window.Fun&&Fun.sfx&&Fun.sfx(n); }catch(e){} };
const buzz=p=>{ try{ window.Fun&&Fun.buzz&&Fun.buzz(p); }catch(e){} };
const speak=t=>{ try{ if(window.Speech) Speech.speak(t,{}); }catch(e){} };
const hush=()=>{ try{ window.Speech&&Speech.stop&&Speech.stop(); }catch(e){} };
const bests=()=>(A.state.flags&&A.state.flags.halvesBest)||{};
const best=l=>+bests()[l]||0;
const myLevel=()=>{ const l=String((A.state.profile&&A.state.profile.level)||""); return /^(B2|C)/.test(l)?"B2":/^B1/.test(l)?"B1":"A2"; };

function css(){
  if(document.getElementById("hvCss")) return;
  const s=document.createElement("style"); s.id="hvCss"; s.textContent=`
.hv-wrap{max-width:600px;margin:0 auto}
.hv-wrap .btn{min-height:44px}
.hv-board{position:relative;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);column-gap:30px;row-gap:8px;margin:8px 0}
.hv-lines{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;overflow:visible;z-index:1}
.hv-half{min-width:0;min-height:60px;padding:8px 9px;border-radius:var(--r-md);border:2px solid var(--stroke);border-bottom-width:5px;background:linear-gradient(180deg,#FFF6EA,#F1DCC0);color:#4A2E22;font:inherit;font-size:14px;font-weight:700;line-height:1.35;text-align:left;overflow-wrap:anywhere;cursor:pointer;touch-action:manipulation}
[data-theme="dark"] .hv-half{background:linear-gradient(180deg,#46342A,#33251E);color:#F6E4D1}
.hv-half.sel{border-color:#8A4B2D;box-shadow:0 0 0 3px rgba(138,75,45,.35);transform:translateY(-1px)}
.hv-half.done{border-color:var(--hv-ink);cursor:default;opacity:.82}
.hv-half.bad{border-color:#A6493A;background:#F3CFC4;color:#5A1F14;animation:hvShake .4s}
.hv-half:disabled{color:#4A2E22}
[data-theme="dark"] .hv-half:disabled{color:#F6E4D1}
[data-theme="dark"] .hv-half.bad{background:#6B2F25;color:#FFE5DD}
@keyframes hvShake{20%,60%{transform:translateX(-5px)}40%,80%{transform:translateX(5px)}}
@media (prefers-reduced-motion:reduce){.hv-half.bad{animation:none}}
.hv-fb{min-height:24px;text-align:center;font-weight:700;font-size:15px;color:var(--ink2)}
.hv-list{display:grid;gap:6px;margin-top:8px}
.hv-res{display:block;width:100%;text-align:left;padding:9px 12px;border-radius:12px;border:1px solid var(--stroke);background:var(--surface-hi);color:var(--ink);font:inherit;font-size:14px;line-height:1.45;cursor:pointer;overflow-wrap:anywhere}
.hv-res span{display:block;color:var(--ink2)}
#hvNext{width:100%;min-height:50px;margin-top:8px;scroll-margin-bottom:110px}
.hv-stars{font-size:38px;letter-spacing:6px;color:#C48A2C}
.hv-levels{display:grid;gap:8px;margin:14px auto 0;max-width:400px}
.hv-levels .btn{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;min-height:56px;text-align:left}
.hv-levels small{display:block;font-weight:600;opacity:.8}`;
  document.head.appendChild(s);
}

let stopGame=null;
route(/^\/game\/halves$/, ()=>{ if(stopGame) stopGame(); css(); menu(view()); });

function menu(v){
  const mine=myLevel();
  v.innerHTML=`<div class="hv-wrap">${A.backLink("/train","Luyện tập")}<section class="glass gm-end">${mascot("happy",110,"float")}
  <h1 class="display">Ghép nửa câu</h1><p>Chạm một nửa đầu câu rồi chạm nửa sau khớp với nó. Một lượt ${BOARDS} bảng, ghép sai bị trừ ${PENALTY} giây. Đồng hồ dừng khi xem nghĩa.</p>
  <div class="hv-levels">${Object.keys(LV).map(l=>`<button class="btn ${l===mine?"primary":"ghost"}" data-lv="${l}"><span><b>${l}</b><small>${LV[l]}</small></span><span>Kỷ lục ${best(l)}</span></button>`).join("")}</div></section></div>`;
  $$("[data-lv]",v).forEach(b=>b.onclick=()=>{ sfx("tap"); play(v,b.dataset.lv); });
}

const seen={};   /* tránh lặp bảng giữa các lượt trong cùng phiên */
function deal(lv){
  const used=seen[lv]||(seen[lv]=new Set());
  let free=DATA[lv].filter(x=>!used.has(x));
  if(free.length<BOARDS){ used.clear(); free=DATA[lv].slice(); }
  return A.shuffle(free.slice()).slice(0,BOARDS);
}
/* không để nửa sau nào nằm ngang đúng nửa đầu của nó */
function mix(n){
  const id=[...Array(n).keys()]; let o;
  do{ o=A.shuffle(id.slice()); }while(o.some((x,i)=>x===i));
  return o;
}

function play(v,level){
  if(stopGame) stopGame();
  const gen=A._gen, hash=location.hash, total=SECS[level], deck=deal(level);
  let n=0, pairs=null, pick=-1, found=0, matched=0, wrong=0, combo=0, score=0, left=total, raf=0, last=0, turn=0;
  let links=[], paused=true, stopped=false;
  const done=[];

  v.innerHTML=`<div class="hv-wrap">${A.backLink("/train","Thoát")}<div class="gm-top"><div class="gm-stat"><small>Điểm</small><span id="hvS">0</span></div>
  <div class="gm-stat" style="text-align:center"><small>Bảng · ${level}</small><span id="hvN"></span></div>
  <div class="gm-stat" style="text-align:right"><small>Còn</small><span id="hvT">${total}s</span></div></div>
  <div class="gm-bar" aria-hidden="true"><i id="hvBar"></i></div>
  <div id="hvBoard"></div><div class="hv-fb" id="hvF" aria-live="polite"></div><div id="hvA"></div></div>`;
  const bar=$("#hvBar",v), box=$("#hvBoard",v);

  const gone=()=>A._gen!==gen||location.hash!==hash||!bar.isConnected;
  function cleanup(){
    if(stopped) return; stopped=true; if(raf) cancelAnimationFrame(raf); raf=0;
    removeEventListener("hashchange",onHash); removeEventListener("resize",draw);
    if(stopGame===cleanup) stopGame=null;
  }
  const onHash=()=>{ if(location.hash!==hash) cleanup(); };
  function clock(){ bar.style.transform=`scaleX(${Math.max(0,left/total)})`; $("#hvT",v).textContent=Math.max(0,Math.ceil(left))+"s"; }
  /* dt bị chặn trên nên chuyển sang tab khác không mất giờ */
  function frame(now){
    raf=0; if(stopped) return; if(gone()){ cleanup(); return; }
    const dt=document.hidden?0:Math.min(.1,Math.max(0,(now-(last||now))/1000)); last=now;
    if(!paused){ left-=dt; clock(); if(left<=0){ end(false); return; } }
    raf=requestAnimationFrame(frame);
  }

  function draw(){
    const svg=$(".hv-lines",v); if(!svg) return;
    const at=(side,i)=>$(`.hv-half[data-s="${side}"][data-i="${i}"]`,v);
    svg.innerHTML=links.map(({i,c})=>{
      const a=at("a",i), b=at("b",i); if(!a||!b) return "";
      const x1=a.offsetLeft+a.offsetWidth, y1=a.offsetTop+a.offsetHeight/2, x2=b.offsetLeft, y2=b.offsetTop+b.offsetHeight/2, m=(x1+x2)/2;
      return `<path d="M${x1} ${y1} C${m} ${y1} ${m} ${y2} ${x2} ${y2}" fill="none" stroke="${INK[c]}" stroke-width="3.5" stroke-linecap="round"/><circle cx="${x1}" cy="${y1}" r="4" fill="${INK[c]}"/><circle cx="${x2}" cy="${y2}" r="4" fill="${INK[c]}"/>`;
    }).join("");
  }

  function board(){
    pairs=deck[n]; seen[level].add(pairs); turn++; pick=-1; found=0; links=[]; paused=false;
    const L=A.shuffle([...Array(pairs.length).keys()]), R=mix(pairs.length).map(j=>L[j]);
    const half=(s,i)=>`<button type="button" class="hv-half" data-s="${s}" data-i="${i}" lang="en"${s==="a"?' aria-pressed="false"':""}>${esc(pairs[i][s])}</button>`;
    /* xen kẽ trái/phải để mỗi hàng cao bằng nhau */
    box.innerHTML=`<div class="hv-board">${L.map((i,r)=>half("a",i)+half("b",R[r])).join("")}<svg class="hv-lines" aria-hidden="true"></svg></div>`;
    $("#hvN",v).textContent=(n+1)+"/"+deck.length; $("#hvA",v).innerHTML=""; $("#hvF",v).textContent="Chọn một nửa đầu câu ở cột trái.";
    $$(".hv-half",v).forEach(b=>b.onclick=()=>tap(b));
    window.scrollTo(0,0);
  }

  function tap(b){
    if(stopped||gone()||paused||b.classList.contains("done")) return;
    const i=+b.dataset.i, f=$("#hvF",v);
    $$(".hv-half.bad",v).forEach(x=>x.classList.remove("bad"));
    if(b.dataset.s==="a"){
      pick=pick===i?-1:i; sfx("tap");
      $$('.hv-half[data-s="a"]',v).forEach(x=>{ const on=+x.dataset.i===pick; x.classList.toggle("sel",on); x.setAttribute("aria-pressed",String(on)); });
      return;
    }
    if(pick<0){ f.textContent="Chọn nửa đầu câu ở cột trái trước nhé."; return; }
    const a=$(`.hv-half[data-s="a"][data-i="${pick}"]`,v);
    if(i===pick){
      matched++; found++; combo++;
      const gain=10+Math.min(10,(combo-1)*2); score+=gain; sfx(combo%5===0?"combo":"right"); buzz(12);
      const c=links.length%INK.length; links.push({i,c});
      [a,b].forEach(x=>{ x.classList.remove("sel"); x.removeAttribute("aria-pressed"); x.classList.add("done"); x.style.setProperty("--hv-ink",INK[c]); x.disabled=true; });
      pick=-1; draw(); f.textContent=`Đúng rồi! +${gain}`; speak(pairs[i].en);
      if(found===pairs.length) cleared();
    } else {
      wrong++; combo=0; left=Math.max(0,left-PENALTY); clock(); sfx("wrong"); buzz([40,30,40]);
      a.classList.remove("sel"); a.setAttribute("aria-pressed","false"); pick=-1;
      void b.offsetWidth; a.classList.add("bad"); b.classList.add("bad");
      f.textContent=`Chưa khớp, trừ ${PENALTY} giây.`;
      const my=turn;
      A.later(()=>{ if(my===turn&&!stopped&&!gone()){ a.classList.remove("bad"); b.classList.remove("bad"); } },600);
      if(left<=0){ end(false); return; }
    }
    $("#hvS",v).textContent=score;
  }

  const row=m=>`<button type="button" class="hv-res" data-say="${esc(m.en)}"><b lang="en">🔊 ${esc(m.en)}</b><span>${esc(m.vi)}</span></button>`;

  /* xong bảng: dừng đồng hồ, hiện nghĩa */
  function cleared(){
    paused=true; done.push(...pairs);
    const lastOne=n===deck.length-1, my=turn, at=Date.now();
    $("#hvF",v).textContent=`Xong bảng ${n+1}! Đồng hồ đang dừng.`;
    $("#hvA",v).innerHTML=`<div class="hv-list">${pairs.map(row).join("")}</div><button type="button" class="btn primary" id="hvNext">${lastOne?"Xem kết quả":"Bảng tiếp ▶"}</button>`;
    $("#hvNext",v).onclick=()=>{ if(stopped||gone()||my!==turn||Date.now()-at<400) return; hush(); if(lastOne) end(true); else { n++; board(); } };
  }

  function end(finished){
    cleanup(); turn++; if(!finished) hush();
    const bonus=finished?Math.ceil(Math.max(0,left)):0; score+=bonus;
    const stars=finished?(wrong<=1?3:wrong<=4?2:1):(matched>=10?1:0);
    const prev=best(level), nb=score>prev;
    if(nb){ A.state.flags=A.state.flags||{}; A.state.flags.halvesBest={...bests(),[level]:score}; }
    /* ghép sai bị trừ để bấm mò không lời XP */
    const xp=matched?Math.max(2,Math.min(40,3+matched+stars*3-Math.floor(wrong/2))):0;
    if(xp&&A.addXP) A.addXP(xp); A.save&&A.save(); sfx("level"); if((nb||stars===3)&&A.confetti) A.confetti();
    /* hết giờ thì vẫn cho xem đáp án của bảng đang dở */
    const review=finished?done:done.concat(pairs.filter(p=>!done.includes(p)));
    v.innerHTML=`<div class="hv-wrap">${A.backLink("/train","Luyện tập")}<section class="glass gm-end">${mascot(stars>=3?"cheer":stars?"happy":"think",110,"float")}
    <div class="hv-stars" role="img" aria-label="${stars} trên 3 sao">${"★".repeat(stars)}${"☆".repeat(3-stars)}</div>
    <div class="big">${score}</div><p>${finished?"Hoàn thành cả "+deck.length+" bảng!":"Hết giờ rồi."} ${nb?"Kỷ lục mới!":"Kỷ lục "+level+": "+prev}</p>
    <p>Ghép đúng ${matched}/${deck.length*5} cặp · Sai ${wrong} lần${bonus?` · Thưởng giờ +${bonus}`:""} · +${xp} XP</p>
    <div class="hv-list">${review.map(row).join("")}</div>
    <div class="gm-row"><button class="btn primary" id="gmAgain">Chơi lại</button><button class="btn ghost" id="hvLv">Đổi cấp độ</button><a class="btn ghost" href="#/train">Xong</a></div></section></div>`;
    /* nút data-say được app đọc sẵn */
    $("#gmAgain",v).onclick=()=>play(v,level);
    $("#hvLv",v).onclick=()=>menu(v);
    window.scrollTo(0,0);
  }

  stopGame=cleanup; addEventListener("hashchange",onHash); addEventListener("resize",draw);
  board(); raf=requestAnimationFrame(frame);
}
window.__halvesData=DATA;
})();
