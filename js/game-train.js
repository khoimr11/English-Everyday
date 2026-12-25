/* Cacao English: "Tàu chữ Cacao" sentence-building train game, route /game/train */
(function(){
const A=window.App; if(!A||!A.route) return;
const {route,view,$,$$,esc}=A;
const N=8, TRIES=3;

/* ---------- data: [ "sentence|other accepted word order|…", nghĩa, "extra boxes" ] ---------- */
const DATA={
A2:[
["I drink a cup of coffee every morning.|Every morning I drink a cup of coffee.","Sáng nào tôi cũng uống một tách cà phê."],
["My sister works at a big hospital.","Chị gái tôi làm việc ở một bệnh viện lớn."],
["Can you help me with this box?","Bạn giúp tôi cái thùng này được không?"],
["We are having lunch in the kitchen.|In the kitchen we are having lunch.","Chúng tôi đang ăn trưa trong bếp."],
["The meeting starts at nine o'clock.|At nine o'clock the meeting starts.","Cuộc họp bắt đầu lúc chín giờ."],
["I would like a glass of water.","Tôi muốn một ly nước."],
["How much does this blue shirt cost?","Chiếc áo sơ mi xanh này giá bao nhiêu?"],
["There is a bank near my house.|Near my house there is a bank.","Gần nhà tôi có một ngân hàng."],
["He usually goes to work by bus.|Usually he goes to work by bus.|He goes to work by bus usually.|He usually goes by bus to work.|Usually he goes by bus to work.","Anh ấy thường đi làm bằng xe buýt."],
["Please turn off your phone during class.|Please turn your phone off during class.|Turn off your phone during class please.|Turn your phone off during class please.|During class please turn off your phone.|During class please turn your phone off.|During class turn off your phone please.|During class turn your phone off please.","Vui lòng tắt điện thoại trong giờ học."],
["What time does the supermarket close today?|What time today does the supermarket close?|Today what time does the supermarket close?","Hôm nay siêu thị mấy giờ đóng cửa?"],
["She is wearing a red dress tonight.|Tonight she is wearing a red dress.","Tối nay cô ấy mặc một chiếc váy đỏ."],
["I did not sleep well last night.|Last night I did not sleep well.","Đêm qua tôi ngủ không ngon."],
["Where did you put my house keys?","Bạn để chìa khóa nhà của tôi ở đâu?"],
["The weather is very hot in summer.|In summer the weather is very hot.|The weather in summer is very hot.","Mùa hè trời rất nóng."],
["We need to buy some fresh vegetables.","Chúng ta cần mua ít rau tươi."],
["My parents live in a small village.","Bố mẹ tôi sống ở một ngôi làng nhỏ."],
["Can I pay for this by card?|Can I pay by card for this?","Tôi trả món này bằng thẻ được không?"],
["He is taller than his older brother.","Cậu ấy cao hơn anh trai mình."],
["I am going to visit my grandmother.","Tôi sắp đi thăm bà."],
["Do you have this bag in black?","Cái túi này có màu đen không bạn?"],
["The children are playing in the park.|In the park the children are playing.","Bọn trẻ đang chơi trong công viên."],
["I forgot to bring my umbrella today.|Today I forgot to bring my umbrella.","Hôm nay tôi quên mang ô."],
["Our office is on the third floor.|On the third floor is our office.","Văn phòng của chúng tôi ở tầng ba."],
["She cooks dinner for her family every day.|Every day she cooks dinner for her family.|She cooks dinner every day for her family.","Ngày nào cô ấy cũng nấu bữa tối cho gia đình."],
["Could you speak a little more slowly?","Bạn nói chậm lại một chút được không?"],
["I have two meetings this afternoon.|This afternoon I have two meetings.","Chiều nay tôi có hai cuộc họp."],
["The train to Hanoi leaves at six.|At six the train to Hanoi leaves.","Chuyến tàu đi Hà Nội khởi hành lúc sáu giờ."],
["Let me check my email first.|First let me check my email.|Let me first check my email.","Để tôi xem email trước đã."],
["How long have you been waiting here?","Bạn đợi ở đây bao lâu rồi?"]
],
B1:[
["I have worked here for three years.|For three years I have worked here.","Tôi đã làm ở đây được ba năm.","since am"],
["Could you send me the report by Friday?|By Friday could you send me the report?","Bạn gửi tôi báo cáo trước thứ Sáu được không?","until"],
["If it rains tomorrow we will stay at home.|We will stay at home if it rains tomorrow.|We will stay at home tomorrow if it rains.|If it rains we will stay at home tomorrow.|Tomorrow if it rains we will stay at home.|Tomorrow we will stay at home if it rains.|If tomorrow it rains we will stay at home.|We will stay at home if tomorrow it rains.","Nếu mai trời mưa, chúng ta sẽ ở nhà.","raining"],
["The customer is asking for a full refund.","Khách hàng đang yêu cầu hoàn lại toàn bộ tiền.","ask"],
["We are looking forward to hearing from you.","Chúng tôi mong sớm nhận được phản hồi của bạn.","hear"],
["I need to finish this task before lunch.|Before lunch I need to finish this task.","Tôi cần làm xong việc này trước bữa trưa.","finishing"],
["She is responsible for training new staff members.","Cô ấy phụ trách đào tạo nhân viên mới.","train"],
["Have you ever been to a Japanese restaurant?|Have you been to a Japanese restaurant ever?","Bạn đã từng đến nhà hàng Nhật bao giờ chưa?","went"],
["You should not use your phone while driving.|While driving you should not use your phone.","Bạn không nên dùng điện thoại khi đang lái xe.","drive"],
["The package will be delivered within three days.|Within three days the package will be delivered.","Gói hàng sẽ được giao trong vòng ba ngày.","deliver"],
["Would you mind opening the window for me?","Bạn mở cửa sổ giúp tôi được không?","open"],
["I am interested in learning how to cook.","Tôi thích học nấu ăn.","learn"],
["He told me that the shop was closed.","Anh ấy bảo tôi là cửa hàng đã đóng cửa.","said"],
["We have not received your payment yet.|We have not yet received your payment.","Chúng tôi vẫn chưa nhận được thanh toán của bạn.","receive"],
["Please let me know if you have any questions.|If you have any questions please let me know.|Let me know if you have any questions please.|If you have any questions let me know please.|Let me know please if you have any questions.","Nếu có thắc mắc gì, bạn cứ báo cho tôi nhé.","knowing"],
["This laptop is much cheaper than the other one.","Chiếc laptop này rẻ hơn chiếc kia nhiều.","more"],
["I was cooking when you called me.|When you called me I was cooking.","Lúc bạn gọi thì tôi đang nấu ăn.","cook"],
["She decided to take a short break.","Cô ấy quyết định nghỉ giải lao một lát.","taking"],
["Our team usually meets on Monday mornings.|Usually our team meets on Monday mornings.|On Monday mornings our team usually meets.|Our team meets on Monday mornings usually.|Usually on Monday mornings our team meets.","Nhóm chúng tôi thường họp vào sáng thứ Hai.","meet"],
["Do you know where the nearest station is?","Bạn có biết nhà ga gần nhất ở đâu không?","does"],
["I would rather stay in and watch a movie.","Tôi thích ở nhà xem phim hơn.","stays"],
["You do not have to wear a uniform.","Bạn không bắt buộc phải mặc đồng phục.","wearing"],
["The manager asked us to arrive ten minutes early.","Quản lý yêu cầu chúng tôi đến sớm mười phút.","arriving"],
["I am not used to getting up so early.","Tôi chưa quen dậy sớm như vậy.","get"],
["He has been studying English since last year.|Since last year he has been studying English.","Anh ấy học tiếng Anh từ năm ngoái đến giờ.","for"],
["We ran out of paper this morning.|This morning we ran out of paper.","Sáng nay chúng tôi hết giấy.","running"],
["Can you tell me how much it costs?","Bạn cho tôi biết cái này giá bao nhiêu được không?","does"],
["I will call you as soon as I arrive.|As soon as I arrive I will call you.","Tôi đến nơi là gọi cho bạn ngay.","arriving"],
["The elevator is out of order again today.|Today the elevator is out of order again.|The elevator is out of order today again.|Again today the elevator is out of order.|The elevator is again out of order today.|Today the elevator is again out of order.|Today again the elevator is out of order.","Hôm nay thang máy lại hỏng.","off"],
["She is too tired to go out tonight.|Tonight she is too tired to go out.","Tối nay cô ấy mệt quá, không đi chơi nổi.","very"]
],
B2:[
["If I had more time I would learn Japanese.|I would learn Japanese if I had more time.","Nếu có nhiều thời gian hơn, tôi đã học tiếng Nhật.","will has"],
["The proposal was rejected because it was too expensive.|Because it was too expensive the proposal was rejected.","Đề xuất bị bác vì chi phí quá cao.","reject"],
["We need to address this issue as soon as possible.","Chúng ta cần giải quyết vấn đề này càng sớm càng tốt.","addressing"],
["She suggested postponing the meeting until next week.","Cô ấy đề nghị hoãn cuộc họp đến tuần sau.","postpone"],
["I should have booked the tickets much earlier.","Đáng lẽ tôi nên đặt vé sớm hơn nhiều.","book"],
["Despite the heavy traffic we arrived on time.|We arrived on time despite the heavy traffic.","Dù kẹt xe nặng, chúng tôi vẫn đến đúng giờ.","although"],
["He is believed to be working on a new design.","Người ta tin rằng anh ấy đang làm một thiết kế mới.","believing"],
["The more you practice the more confident you become.","Bạn càng luyện tập thì càng tự tin.","most"],
["Could you clarify what you meant by that?","Bạn có thể nói rõ ý bạn vừa rồi là gì không?","meaning"],
["Our sales have increased significantly over the past quarter.|Our sales have significantly increased over the past quarter.|Over the past quarter our sales have increased significantly.|Over the past quarter our sales have significantly increased.|Our sales over the past quarter have increased significantly.|Our sales over the past quarter have significantly increased.","Doanh số của chúng tôi đã tăng đáng kể trong quý vừa qua.","has"],
["I would appreciate it if you could reply promptly.|I would appreciate it if you could promptly reply.|If you could reply promptly I would appreciate it.|If you could promptly reply I would appreciate it.","Tôi sẽ rất cảm kích nếu bạn phản hồi sớm.","appreciating"],
["By the time we got there the show had started.|The show had started by the time we got there.","Lúc chúng tôi đến nơi thì buổi diễn đã bắt đầu rồi.","has"],
["You had better double check the figures before sending them.|Before sending them you had better double check the figures.","Bạn nên kiểm tra kỹ số liệu trước khi gửi đi.","to"],
["The new policy will take effect at the beginning of March.|At the beginning of March the new policy will take effect.","Chính sách mới sẽ có hiệu lực từ đầu tháng Ba.","affect"],
["She is looking for someone who can speak fluent Korean.","Cô ấy đang tìm người nói tiếng Hàn lưu loát.","which"],
["Not only is it cheap but it also works well.|Not only is it cheap but it works well also.|Not only is it cheap but also it works well.","Nó không chỉ rẻ mà còn dùng rất tốt.","does"],
["We are considering switching to a more reliable supplier.","Chúng tôi đang cân nhắc chuyển sang nhà cung cấp đáng tin cậy hơn.","switch"],
["The report needs to be revised before we submit it.|Before we submit it the report needs to be revised.","Báo cáo cần được chỉnh sửa trước khi chúng ta nộp.","revising"],
["I wish I had paid more attention in class.","Giá mà hồi đó tôi chú ý nghe giảng hơn.","pay"],
["He managed to solve the problem without any help.|Without any help he managed to solve the problem.","Anh ấy đã tự giải quyết được vấn đề mà không cần ai giúp.","solving"],
["Unless we act now we might miss the deadline.|We might miss the deadline unless we act now.","Nếu không hành động ngay, chúng ta có thể trễ hạn.","if missing"],
["It is worth asking for a discount on large orders.|On large orders it is worth asking for a discount.","Với đơn hàng lớn, bạn nên thử xin giảm giá.","ask"],
["The company has been struggling to attract young talent.","Công ty đang chật vật trong việc thu hút nhân tài trẻ.","attracting"],
["They are supposed to deliver the furniture this afternoon.|This afternoon they are supposed to deliver the furniture.","Theo lịch thì chiều nay họ phải giao đồ nội thất.","delivering"],
["I am afraid we are running behind schedule.|We are running behind schedule I am afraid.","Tôi e là chúng ta đang bị chậm tiến độ.","run"],
["She would not have known unless you had told her.|Unless you had told her she would not have known.","Nếu bạn không nói thì cô ấy đã không biết.","tell"],
["Please make sure all the lights are switched off.|Make sure all the lights are switched off please.","Nhớ tắt hết đèn nhé.","switch"],
["The instructions were so confusing that I gave up.","Hướng dẫn rối đến mức tôi bỏ cuộc luôn.","such confuse"],
["We would rather you did not share this information yet.|We would rather you did not yet share this information.","Chúng tôi mong bạn khoan chia sẻ thông tin này.","do"],
["Having finished the project he took a week off.|He took a week off having finished the project.|He having finished the project took a week off.","Làm xong dự án, anh ấy nghỉ một tuần.","finish"]
]
};
const LEVELS=[["A2","Câu ngắn hằng ngày"],["B1","Công việc, đời sống · có thùng gây nhiễu"],["B2","Câu khó hơn · có thùng gây nhiễu"]];

/* ---------- helpers ---------- */
const norm=s=>String(s).toLowerCase().replace(/[.,!?]/g,"").trim().split(/\s+/);
/* boxes are lower-cased at the start so the first word is not given away; "I" stays capital */
const tokens=s=>s.replace(/[.,!?]/g,"").trim().split(/\s+/).map((w,i)=>i||/^I($|')/.test(w)?w:w.toLowerCase());
const sfx=n=>{ try{ window.Fun&&Fun.sfx&&Fun.sfx(n); }catch(e){} };
const buzz=p=>{ try{ window.Fun&&Fun.buzz&&Fun.buzz(p); }catch(e){} };
const mascot=(m,s,c)=>window.Fun&&Fun.mascot?Fun.mascot(m,s,c):"";
const speak=(t,o)=>{ try{ window.Speech&&Speech.speak(t,o); }catch(e){} };
const reduced=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;
const best=()=>(A.state.flags&&+A.state.flags.trainBest)||0;

const LOCO=`<svg viewBox="0 0 76 62" width="68" height="56" aria-hidden="true">
<g class="ct-smoke" fill="#E5DBC8"><circle cx="18" cy="8" r="5"/><circle cx="27" cy="5" r="4"/><circle cx="34" cy="8" r="3"/></g>
<rect x="13" y="14" width="10" height="14" rx="2" fill="#4A2E22"/>
<rect x="6" y="25" width="42" height="22" rx="9" fill="#8A4F38"/>
<rect x="42" y="12" width="30" height="35" rx="5" fill="#B8654A"/>
<rect x="48" y="18" width="18" height="13" rx="3" fill="#FFF1DC"/>
<rect x="39" y="8" width="36" height="7" rx="3" fill="#4A2E22"/>
<path d="M6 40 1 52h13z" fill="#4A2E22"/>
<rect x="10" y="45" width="64" height="6" rx="3" fill="#C98A67"/>
<g fill="#3A241B"><circle cx="21" cy="53" r="8"/><circle cx="42" cy="53" r="8"/><circle cx="63" cy="53" r="8"/></g>
<g fill="#DCC8AF"><circle cx="21" cy="53" r="3"/><circle cx="42" cy="53" r="3"/><circle cx="63" cy="53" r="3"/></g></svg>`;

function css(){
  if(document.getElementById("ctCss")) return;
  const s=document.createElement("style"); s.id="ctCss"; s.textContent=`
.ct-wrap{max-width:620px;margin:0 auto}
.ct-lv{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:14px 0 6px}
.ct-lv button{min-height:56px;border-radius:var(--r-md);border:2px solid var(--stroke);background:var(--surface-hi);color:var(--ink);font:inherit;font-weight:800;font-size:18px;cursor:pointer}
.ct-lv button[aria-pressed="true"]{border-color:var(--accent);background:color-mix(in oklab,var(--accent) 18%,var(--surface-hi))}
.ct-card{padding:14px 12px;display:grid;gap:12px}
.ct-lab{font-size:11px;font-weight:700;color:var(--ink3);text-transform:uppercase;letter-spacing:.04em}
.ct-vi{font-size:18px;font-weight:700;color:var(--ink);line-height:1.4;margin-top:-8px}
.ct-scene{overflow:hidden;border-radius:var(--r-lg);border:1px solid var(--stroke);background:linear-gradient(180deg,color-mix(in oklab,#E9B98F 38%,var(--surface-hi)),var(--surface-lo));padding:8px 8px 10px}
.ct-train{display:flex;flex-wrap:wrap;align-items:flex-end;gap:12px 7px;transition:transform 1.3s cubic-bezier(.5,0,.9,.5)}
.ct-train.in{animation:ctIn .8s cubic-bezier(.15,.7,.3,1) both}
.ct-train.go{transform:translateX(-125%)}
.ct-loco{display:block;line-height:0}
.ct-car{position:relative;box-sizing:border-box;min-width:58px;min-height:46px;margin-bottom:8px;padding:6px 10px;border-radius:8px 8px 5px 5px;border:2px dashed #A9765A;background:color-mix(in oklab,var(--surface-hi) 80%,transparent);color:var(--ink3);font:inherit;font-weight:700;font-size:16px;cursor:pointer}
.ct-car::before,.ct-car::after{content:"";position:absolute;bottom:-10px;width:11px;height:11px;border-radius:50%;background:#3A241B;box-shadow:inset 0 0 0 3px #3A241B,inset 0 0 0 6px #DCC8AF}
.ct-car::before{left:8px}.ct-car::after{right:8px}
.ct-car.full{border:2px solid #6E412E;background:#8A4F38;color:#FFF6EA}
.ct-car.next{border-color:var(--accent);box-shadow:0 0 0 3px color-mix(in oklab,var(--accent) 30%,transparent)}
.ct-car.ok{background:#5F7A4C;border-color:#46603A;color:#FFF9EF}
.ct-car.bad{background:#A9452F;border-color:#7E2F1F;color:#FFF6EA;animation:ctShake .35s}
.ct-rail{height:8px;margin-top:2px;border-top:3px solid #7A5A48;background:repeating-linear-gradient(90deg,#A9886F 0 8px,transparent 8px 18px)}
.ct-platform{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;padding:12px 8px;border-radius:var(--r-lg);background:color-mix(in oklab,#C98A67 16%,var(--surface-lo));border-top:4px solid #C98A67}
.ct-box{min-height:46px;min-width:46px;padding:8px 14px;border-radius:9px;border:2px solid #8A5A3C;border-bottom-width:5px;background:#EBCFA6;color:#3A241B;font:inherit;font-weight:800;font-size:16px;cursor:pointer;touch-action:manipulation}
.ct-box:active{transform:translateY(2px)}
.ct-box.used{visibility:hidden}
.ct-fb{min-height:22px;text-align:center;font-weight:700;font-size:14px;color:var(--ink2)}
.ct-fb .en{display:block;font-size:18px;color:var(--ink);margin-top:4px;line-height:1.4}
.ct-card .gm-row{margin-top:0}
.ct-card .gm-row .btn{min-height:44px}
.ct-miss{text-align:left;padding:9px 12px;border-radius:var(--r-md);border:1px solid var(--stroke);background:var(--surface-hi);color:var(--ink);font-size:14px}
.ct-miss span{display:block;color:var(--ink2)}
@keyframes ctIn{from{transform:translateX(110%)}to{transform:none}}
@keyframes ctShake{25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}
@media (prefers-reduced-motion:reduce){.ct-train{transition:none}.ct-train.in,.ct-car.bad{animation:none}.ct-train.go{transform:none}}`;
  document.head.appendChild(s);
}

route(/^\/game\/train$/, ()=>{
  css();
  const v=view(); let lv=DATA[A.state.flags.trainLv]?A.state.flags.trainLv:"A2";
  v.innerHTML=`${A.backLink("/train","Luyện tập")}<section class="glass gm-end ct-wrap">${mascot("happy",110,"float")}
  <h1 class="display">Tàu chữ Cacao</h1><p>Chạm các thùng chữ theo đúng thứ tự để chất lên toa và ghép thành câu tiếng Anh. Đủ câu là tàu chạy. ${N} chuyến mỗi lượt.</p>
  <div class="ct-lv" role="group" aria-label="Chọn trình độ">${LEVELS.map(([k])=>`<button data-lv="${k}" aria-pressed="${k===lv}">${k}</button>`).join("")}</div>
  <p id="ctDesc"></p><p>Kỷ lục: <b>${best()}</b></p><div class="gm-row"><button class="btn primary" id="gmGo">Bắt đầu</button></div></section>`;
  const desc=()=>{ $("#ctDesc",v).textContent=LEVELS.find(x=>x[0]===lv)[1]; };
  $$("[data-lv]",v).forEach(b=>b.onclick=()=>{ lv=b.dataset.lv; $$("[data-lv]",v).forEach(x=>x.setAttribute("aria-pressed",x===b)); desc(); });
  desc();
  $("#gmGo",v).onclick=()=>{ A.state.flags.trainLv=lv; A.save&&A.save(); play(v,lv); };
});

function play(v,lv){
  const P=A.shuffle(DATA[lv]).slice(0,N);
  let idx=0, score=0, right=0, helped=0, ended=false;
  const missed=[];
  const gen=A._gen, hash=location.hash;
  const alive=()=>!ended&&A._gen===gen&&location.hash===hash;
  v.innerHTML=`<div class="ct-wrap">${A.backLink("/train","Thoát")}<div class="gm-top"><div class="gm-stat"><small>Điểm</small><span id="ctS">0</span></div>
  <div class="gm-stat" style="text-align:center"><small>Chuyến</small><span id="ctN">1/${N}</span></div><div class="gm-stat" style="text-align:right"><small>Trình độ</small><span>${lv}</span></div></div>
  <div class="gm-bar"><i id="ctB"></i></div><div id="ctQ"></div></div>`;

  function round(){
    const [raw,vi,extra]=P[idx];
    const answers=raw.split("|"), en=answers[0], keys=answers.map(norm), words=tokens(en);
    const boxes=A.shuffle(words.concat(extra?extra.split(" "):[]).map((w,i)=>({w,id:i})));
    let guard=0; while(guard++<6&&boxes.every((b,k)=>b.id===k)) boxes.splice(0,boxes.length,...A.shuffle(boxes));
    const slots=words.map(()=>null);
    let tries=0, hinted=false, done=false, marked=false;
    $("#ctN",v).textContent=(idx+1)+"/"+N; $("#ctS",v).textContent=score; $("#ctB",v).style.transform=`scaleX(${idx/N})`;
    $("#ctQ",v).innerHTML=`<section class="glass ct-card">
    <div class="ct-lab">Ghép câu có nghĩa</div><div class="ct-vi">${esc(vi)}</div>
    <div class="ct-scene"><div class="ct-train in" id="ctT"><span class="ct-loco">${LOCO}</span>${slots.map((_,i)=>`<button class="ct-car" data-s="${i}"></button>`).join("")}</div><div class="ct-rail"></div></div>
    <div class="ct-fb" id="ctF" aria-live="polite">${extra?"Cẩn thận: có thùng thừa.":""}</div>
    <div class="ct-platform" id="ctP">${boxes.map(b=>`<button class="ct-box" data-i="${b.id}">${esc(b.w)}</button>`).join("")}</div>
    <div class="gm-row" id="ctR"><button class="btn ghost" id="ctUndo">Dỡ thùng cuối</button><button class="btn ghost" id="ctHint">Gợi ý</button></div></section>`;
    const cars=$$(".ct-car",v), history=[];
    const fb=html=>{ $("#ctF",v).innerHTML=html; };
    function draw(){
      const next=slots.indexOf(null);
      cars.forEach((c,i)=>{ const b=slots[i];
        c.textContent=b?b.w:String(i+1); c.classList.toggle("full",!!b); c.classList.toggle("next",i===next);
        c.setAttribute("aria-label",b?`Toa ${i+1}: ${b.w}, chạm để dỡ`:`Toa ${i+1} trống`); });
      $$(".ct-box",v).forEach(x=>x.classList.toggle("used",slots.some(b=>b&&b.id===+x.dataset.i)));
    }
    const unmark=()=>{ if(!marked) return; marked=false; cars.forEach(c=>c.classList.remove("ok","bad")); fb(""); };
    /* how many leading carriages match the closest accepted order */
    const prefix=()=>Math.max(...keys.map(k=>{ let n=0; while(n<k.length&&slots[n]&&slots[n].w.toLowerCase()===k[n]) n++; return n; }));
    function unload(i){ if(done||!slots[i]) return; unmark(); slots[i]=null; sfx("tap"); draw(); }
    function load(id){
      if(done) return; const at=slots.indexOf(null); if(at<0||slots.some(b=>b&&b.id===id)) return;
      unmark(); slots[at]=boxes.find(b=>b.id===id); history.push(id); sfx("tap"); buzz(8); draw();
      if(slots.indexOf(null)<0) check();
    }
    function check(){
      const got=slots.map(b=>b.w.toLowerCase()).join(" ");
      const hit=keys.findIndex(k=>k.join(" ")===got);
      if(hit>=0){ depart(true,answers[hit]); return; }
      tries++; sfx("wrong"); buzz([40,30,40]);
      if(tries>=TRIES){ depart(false,en); return; }
      const n=prefix(); marked=true;
      cars.forEach((c,i)=>c.classList.add(i<n?"ok":"bad"));
      fb(`Chưa đúng. ${n?`${n} toa đầu đã đúng. `:""}Chạm toa đỏ để dỡ thùng (còn ${TRIES-tries} lần thử).`);
    }
    function depart(ok,sentence){
      done=true;
      if(!ok){ const t=tokens(en); const free=boxes.slice(); t.forEach((w,i)=>{ const k=free.findIndex(b=>b.w===w); slots[i]=free.splice(k,1)[0]; }); }
      draw();
      let msg;
      if(ok){ const first=!tries&&!hinted, g=first?15:8; if(first) right++; else helped++; score+=g; sfx("right"); msg=`${first?"Chuẩn ngay lần đầu!":"Đúng rồi!"} +${g}`; }
      else msg="Đáp án đúng đây, nghe và đọc lại nhé.";
      if(!ok||tries||hinted) missed.push([sentence,vi]);
      cars.forEach(c=>{ c.classList.remove("bad","next"); c.classList.add("ok"); c.disabled=true; });
      $("#ctP",v).style.display="none";
      $("#ctS",v).textContent=score; $("#ctB",v).style.transform=`scaleX(${(idx+1)/N})`;
      fb(`${esc(msg)}<span class="en">${esc(sentence)}</span>`);
      $("#ctR",v).innerHTML=`<button class="btn ghost" id="ctSay">Nghe lại</button><button class="btn ghost" id="ctSlow">Nghe chậm</button><button class="btn primary" id="ctNext">${idx+1<N?"Chuyến tiếp":"Xem kết quả"}</button>`;
      $("#ctSay",v).onclick=()=>speak(sentence);
      $("#ctSlow",v).onclick=()=>speak(sentence,{slow:true});
      $("#ctNext",v).onclick=()=>{ if(!alive()) return; idx++; if(idx>=N) end(); else { round(); window.scrollTo(0,0); } };
      speak(sentence);
      /* let the full green train be seen before it leaves */
      if(!reduced()) A.later(()=>{ const t=$("#ctT",v); if(t&&alive()){ t.classList.remove("in"); void t.offsetWidth; t.classList.add("go"); sfx("combo"); } },700);
    }
    cars.forEach((c,i)=>c.onclick=()=>unload(i));
    $$(".ct-box",v).forEach(b=>b.onclick=()=>load(+b.dataset.i));
    $("#ctUndo",v).onclick=()=>{ while(history.length){ const id=history.pop(), at=slots.findIndex(b=>b&&b.id===id); if(at>=0){ unload(at); break; } } };
    $("#ctHint",v).onclick=()=>{
      if(done) return; unmark(); hinted=true;
      /* keep the correct start, unload the rest, then add the next right box */
      const n=prefix();
      const key=keys.find(k=>slots.slice(0,n).every((b,i)=>b.w.toLowerCase()===k[i]))||keys[0];
      for(let i=n;i<slots.length;i++) slots[i]=null;
      const b=boxes.find(x=>x.w.toLowerCase()===key[n]&&!slots.includes(x));
      if(b) load(b.id); else draw();
    };
    draw();
  }

  function end(){
    if(ended) return; ended=true; const f=A.state.flags, prev=best(), nb=score>prev; if(nb) f.trainBest=score;
    const xp=Math.min(40,right*4+helped*2+(nb?5:0)); A.addXP(xp); A.save(); sfx("level"); if(nb&&score>0) A.confetti&&A.confetti();
    v.innerHTML=`${A.backLink("/train","Luyện tập")}<section class="glass gm-end ct-wrap">${mascot(right>=7?"cheer":right>=4?"happy":"think",110,"float")}
    <div class="big">${score}</div><p>${nb&&score>0?"Kỷ lục mới!":"Kỷ lục: "+prev}</p><p>Đúng ngay ${right}/${N} chuyến · Đúng sau khi thử lại ${helped}</p><p>+${xp} XP</p>
    ${missed.length?`<h2 style="font-size:16px;margin:18px 0 8px;color:var(--ink)">Câu nên xem lại (${missed.length})</h2><div style="display:grid;gap:6px">${missed.map(([e,m])=>`<div class="ct-miss"><b>${esc(e)}</b><span>${esc(m)}</span></div>`).join("")}</div>`:""}
    <div class="gm-row"><button class="btn primary" id="gmAgain">Chơi lại</button><a class="btn ghost" href="#/train">Xong</a></div></section>`;
    $("#gmAgain",v).onclick=()=>play(v,lv);
    window.scrollTo(0,0);
  }
  round();
}
window.__trainData=DATA;
})();
