/* Cacao English — Câu điều kiện (loại 0, 1, 2, 3, hỗn hợp, unless…).
   6 bài, mỗi bài 1 thẻ công thức + 4 ví dụ nghe được và 12 câu.
   G(câu có ___, [ĐÚNG, sai, sai], giải thích) — chọn dạng động từ
   B(câu có ___, [ĐÚNG, sai, sai], giải thích) — điền vào chỗ trống
   M(mệnh đề điều kiện, [ĐÚNG, sai, sai], giải thích) — nối với mệnh đề kết quả
   S([các phần của câu], vị trí phần sai (từ 0), phần sửa lại, giải thích) — sửa lỗi sai
   (app tự xáo thứ tự câu và đáp án) */
(function(){
const A = window.App; if (!A) return;
const {route,view,$,$$,esc} = A;
if (!document.querySelector('link[href*="css/drill.css"]')){ const l=document.createElement("link"); l.rel="stylesheet"; l.href="css/drill.css"; document.head.appendChild(l); }
if (!document.getElementById("cnd-css")){ const s=document.createElement("style"); s.id="cnd-css"; s.textContent=`
.cnd{padding-bottom:110px}
#cndNx{scroll-margin-bottom:120px}
.cnd-card{padding:18px 16px;border-radius:var(--r-lg);border:1px solid var(--stroke);background:var(--surface-hi);margin:12px 0}
.cnd-card h3{margin:0 0 6px;font-size:18px}
.cnd-card p{margin:0 0 6px;line-height:1.55}
.cnd-ex{display:flex;gap:10px;align-items:center;padding:10px 0;border-top:1px solid var(--stroke)}
.cnd-ex:last-child{padding-bottom:0}
.cnd-ex .btn{flex:0 0 auto;min-width:44px;min-height:44px}
.cnd-ex div{min-width:0}.cnd-ex b{display:block;font-weight:600;line-height:1.4}.cnd-ex span{font-size:13px;color:var(--ink3)}
.cnd-q{font-size:20px;font-weight:700;line-height:1.45}
.cnd-why{margin-top:14px;padding:14px 16px;border-radius:var(--r-md);border:1px solid var(--stroke);border-left:4px solid var(--accent);background:var(--surface-hi);line-height:1.5}
.cnd-why b.ok{color:var(--good)}.cnd-why b.no{color:var(--bad)}
.cnd-why .cnd-ex{border:0;padding:10px 0 0}
.cnd-rv{display:grid;gap:10px;text-align:left;margin:10px 0}
.cnd-rv>div{padding:12px 14px;border-radius:var(--r-md);border:1px solid var(--stroke);background:var(--surface-hi);line-height:1.5}
.cnd-rv .cnd-ex{border:0;padding:0 0 6px}
.cnd-rv small{display:block;color:var(--ink3)}
`; document.head.appendChild(s); }

const C = (h,vi,ex) => ({h,vi,ex});
const G = (q,o,why) => ({t:"g",q,o,why});
const B = (q,o,why) => ({t:"b",q,o,why});
const M = (q,o,why) => ({t:"m",q,o,why});
const S = (p,bad,fix,why) => ({t:"s",p,bad,fix,why});

const UNITS = [
{id:"zero", e:"🔁", name:"Câu điều kiện loại 0", sub:"Sự thật, quy luật, thói quen",
 card:C("Cứ có điều này thì có điều kia","Công thức: <b>If + S + V (hiện tại đơn), S + V (hiện tại đơn)</b>. Dùng cho sự thật hiển nhiên, quy luật tự nhiên và việc lần nào cũng xảy ra như vậy. Có thể thay <b>if</b> bằng <b>when</b> mà nghĩa gần như không đổi. Mệnh đề kết quả cũng có thể là câu mệnh lệnh.",
  [["If you heat ice, it melts.","Đun nóng đá thì đá tan."],["If I drink coffee at night, I can't sleep.","Hễ uống cà phê buổi tối là tôi không ngủ được."],["Plants die if they don't get water.","Cây sẽ chết nếu không có nước."],["If the red light is on, don't open the door.","Nếu đèn đỏ đang sáng thì đừng mở cửa."]]),
 qs:[
  G("If you ___ water to 100 degrees Celsius, it boils.",["heat","will heat","heated"],"Quy luật tự nhiên: cả hai mệnh đề dùng hiện tại đơn."),
  G("If my father works late, he usually ___ dinner at the office.",["eats","eat","ate"],"Thói quen (usually): hiện tại đơn, he nên động từ thêm s."),
  G("Ice ___ if you leave it in the sun.",["melts","melt","melted"],"Sự thật hiển nhiên; ice không đếm được nên động từ thêm s."),
  B("If people ___ eat, they get hungry.",["don't","doesn't","aren't"],"people là số nhiều: phủ định hiện tại đơn là don't + V."),
  B("___ the battery is low, a warning appears on the screen.",["When","Unless","Despite"],"Cứ khi pin yếu là có cảnh báo: When (gần nghĩa với If)."),
  B("If you ___ any questions, ask the receptionist.",["have","will have","having"],"Kết quả là câu mệnh lệnh, mệnh đề if vẫn dùng hiện tại đơn."),
  M("If you mix red and yellow,",["you get orange.","you got orange yesterday.","the shop closes at nine."],"Quy luật pha màu: đỏ trộn vàng ra cam, dùng hiện tại đơn."),
  M("If babies are hungry,",["they usually cry.","they usually cried.","the water freezes."],"Sự việc thường xảy ra: hai vế đều ở hiện tại."),
  M("If the fire alarm rings,",["leave the building at once.","you left the building at once.","leaving the building at once."],"Chỉ dẫn chung: vế kết quả dùng câu mệnh lệnh."),
  S(["If you freeze water,","it turn","into ice."],1,"it turns","Chủ ngữ it thì động từ thêm s."),
  S(["If my sister will eat peanuts,","she gets","a rash."],0,"If my sister eats peanuts,","Sự việc lần nào cũng vậy: mệnh đề if dùng hiện tại đơn, không dùng will."),
  S(["Metal expands","if you will heat","it."],1,"if you heat","Quy luật vật lý: sau if dùng hiện tại đơn.")
 ]},
{id:"first", e:"🌦️", name:"Câu điều kiện loại 1", sub:"Điều có thể xảy ra trong tương lai",
 card:C("Nếu chuyện đó xảy ra thì sẽ…","Công thức: <b>If + S + V (hiện tại đơn), S + will + V</b>. Dùng cho điều hoàn toàn có thể xảy ra ở hiện tại hoặc tương lai. Dù nói về tương lai, mệnh đề <b>if</b> vẫn dùng hiện tại đơn, <b>không có will</b>. Mệnh đề if đứng trước thì có dấu phẩy, đứng sau thì không.",
  [["If it rains, we will stay at home.","Nếu trời mưa, chúng ta sẽ ở nhà."],["I'll call you if I get the job.","Nếu được nhận việc, mình sẽ gọi cho bạn."],["If you don't hurry, you'll miss the bus.","Không nhanh lên là bạn lỡ xe buýt đấy."],["What will you do if the shop is closed?","Nếu cửa hàng đóng cửa thì bạn sẽ làm gì?"]]),
 qs:[
  G("If it ___ tomorrow, we will cancel the picnic.",["rains","will rain","rained"],"Mệnh đề if dùng hiện tại đơn dù nói về ngày mai."),
  G("If you send the order today, the customer ___ it on Friday.",["will receive","received","receiving"],"Vế kết quả của loại 1: will + V."),
  G("She will be upset if you ___ her birthday next week.",["forget","will forget","forgot"],"Sau if dùng hiện tại đơn, không dùng will."),
  B("If I finish work early, I ___ you at the station.",["will meet","met","meeting"],"Việc có thể xảy ra: kết quả dùng will + V."),
  B("We'll be late if we ___ leave now.",["don't","won't","didn't"],"Phủ định trong mệnh đề if là don't + V."),
  B("If he ___ not feel better tonight, he will see a doctor.",["does","will","is"],"He + does not + V ở hiện tại đơn."),
  M("If you study hard for the test,",["you will get a good score.","you would have gotten a good score.","the bus will get a flat tire."],"Điều kiện có thể xảy ra, kết quả hợp lý: will + V."),
  M("If the taxi doesn't come soon,",["we'll miss our flight.","we missed our flight.","we'll save a lot of time."],"Taxi không tới thì sẽ lỡ chuyến bay."),
  M("If I see Lan this afternoon,",["I'll give her your message.","I gave her your message.","I'd given her your message."],"Chiều nay là tương lai: will + V."),
  S(["If the weather will be nice,","we will walk","to the park."],0,"If the weather is nice,","Không dùng will trong mệnh đề if."),
  S(["If you touch that dog,","it bite","you."],1,"it will bite","Lời cảnh báo cho một tình huống cụ thể: will + V."),
  S(["I will send you the photos","if I will find","them tonight."],1,"if I find","Sau if dùng hiện tại đơn.")
 ]},
{id:"second", e:"💭", name:"Câu điều kiện loại 2", sub:"Giả định không có thật ở hiện tại",
 card:C("Giá mà… thì tôi sẽ…","Công thức: <b>If + S + V (quá khứ đơn), S + would + V</b>. Dùng cho điều trái với hiện tại hoặc rất khó xảy ra. Động từ ở dạng quá khứ nhưng <b>không nói về quá khứ</b>. Với <b>be</b>, dùng <b>were</b> cho mọi ngôi là chuẩn nhất, nhất là trong câu khuyên <b>If I were you</b>.",
  [["If I had more time, I would learn to paint.","Nếu có nhiều thời gian hơn, tôi sẽ học vẽ."],["If I were you, I would talk to him.","Nếu là bạn, mình sẽ nói chuyện với anh ấy."],["She would travel more if she earned more money.","Nếu kiếm được nhiều tiền hơn, cô ấy sẽ đi du lịch nhiều hơn."],["What would you do if you won the lottery?","Nếu trúng số thì bạn sẽ làm gì?"]]),
 qs:[
  G("If I ___ a car, I would drive you home. Sadly, I don't have one.",["had","have","would have"],"Trái với hiện tại: mệnh đề if dùng quá khứ đơn."),
  G("If I ___ you, I would take that job.",["were","am","would be"],"Câu khuyên: If I were you, I would…"),
  G("If we lived near the sea, we ___ swimming every day.",["would go","will go","going"],"Vế kết quả của loại 2: would + V."),
  B("I don't know her number. If I ___ it, I would call her.",["knew","know","would know"],"Thực tế là không biết, nên giả định bằng quá khứ đơn."),
  B("He ___ be healthier if he didn't smoke so much.",["would","will","did"],"Đi với didn't ở mệnh đề if là would + V."),
  B("What would you buy if you ___ a million dollars?",["found","will find","would find"],"Chuyện khó xảy ra: if + quá khứ đơn."),
  M("If I spoke Japanese,",["I would apply for the job in Tokyo.","I will apply for the job in Tokyo.","I would applied for the job in Tokyo."],"Hiện chưa nói được tiếng Nhật: If + quá khứ đơn, would + V."),
  M("If my apartment were bigger,",["I would invite all my friends over.","I will invite all my friends over.","I would feel even more cramped."],"Nhà rộng hơn thì mời được bạn bè; dùng would + V."),
  M("If people could fly,",["there would be fewer traffic jams.","there will be fewer traffic jams.","there were fewer traffic jams."],"Giả định không có thật: would + V."),
  S(["If I would have","more free time,","I would join a gym."],0,"If I had","Không dùng would trong mệnh đề if."),
  S(["If she lived closer,","we will see","her more often."],1,"we would see","lived là giả định loại 2 nên vế kết quả dùng would."),
  S(["If I am you,","I would apologize","to your boss."],0,"If I were you,","Không ai là người khác được: If I were you.")
 ]},
{id:"third", e:"⏪", name:"Câu điều kiện loại 3 (B2)", sub:"Giả định trái với quá khứ",
 card:C("Chuyện đã rồi, giá mà khác đi","Công thức: <b>If + S + had + V3, S + would have + V3</b>. Dùng để giả định điều trái với sự thật trong quá khứ, thường có ý tiếc nuối hoặc trách. Không đặt <b>would</b> trong mệnh đề if. Có thể thay would have bằng <b>could have</b> (đã có thể) hoặc <b>might have</b> (có lẽ đã).",
  [["If I had left earlier, I would have caught the train.","Nếu đi sớm hơn thì tôi đã kịp tàu."],["She wouldn't have gotten lost if she had used a map.","Nếu dùng bản đồ thì cô ấy đã không bị lạc."],["If you had told me, I could have helped.","Giá mà bạn nói thì mình đã giúp được rồi."],["What would you have done if you had missed the flight?","Nếu lỡ chuyến bay đó thì bạn đã làm gì?"]]),
 qs:[
  G("If we ___ the tickets last week, we would have paid less.",["had booked","would book","have booked"],"Trái với quá khứ (last week): if + had + V3."),
  G("If he had worn a coat last night, he ___ a cold.",["wouldn't have caught","won't catch","didn't catch"],"Vế kết quả loại 3: would (not) have + V3."),
  G("I ___ you at the airport yesterday if I had known your arrival time.",["would have met","will meet","had met"],"Chuyện hôm qua không xảy ra: would have + V3."),
  B("If she had ___ her alarm, she would not have been late.",["set","setting","to set"],"Sau had là V3; V3 của set vẫn là set."),
  B("They would have won the match if their goalkeeper ___ not been injured.",["had","has","would"],"Mệnh đề if của loại 3: had (not) + V3."),
  B("If you had asked me yesterday, I would ___ you the money.",["have lent","had lent","have lend"],"would have + V3; V3 của lend là lent."),
  M("If I had saved the file before the power outage,",["I wouldn't have lost my work.","I won't lose my work.","I would have lost even more work."],"Thực tế đã không lưu nên mất bài: giả định ngược lại."),
  M("If we had checked the weather yesterday morning,",["we would have taken umbrellas.","we will take umbrellas.","we take umbrellas."],"Chuyện hôm qua: would have + V3."),
  M("If the driver hadn't braked in time,",["there would have been an accident.","there will be an accident.","there is an accident."],"Thực tế đã phanh kịp: would have been."),
  S(["If I would have seen you,","I would have","said hello."],0,"If I had seen you,","Mệnh đề if dùng had + V3, không dùng would have."),
  S(["If she had studied,","she would have pass","the exam last June."],1,"she would have passed","Sau would have là V3."),
  S(["If they had invited us,","we would had gone","to the wedding."],1,"we would have gone","Sau would dùng động từ nguyên mẫu: would have + V3, không phải would had.")
 ]},
{id:"mixed", e:"🔀", name:"Câu điều kiện hỗn hợp (B2)", sub:"Quá khứ và hiện tại đan vào nhau",
 card:C("Hai vế ở hai thời điểm khác nhau","<b>Quá khứ → hiện tại</b>: <b>If + had + V3, would + V</b> (nếu hồi đó… thì bây giờ…), thường có now, today. <b>Hiện tại → quá khứ</b>: <b>If + V quá khứ đơn, would have + V3</b>, dùng khi điều kiện là tính cách hay tình trạng lâu dài (nếu tôi là người… thì hồi đó đã…). Hãy xét từng vế xảy ra lúc nào.",
  [["If I had slept last night, I wouldn't be so tired now.","Nếu tối qua ngủ được thì giờ tôi đã không mệt thế này."],["If she had taken that job, she would live in Singapore today.","Nếu hồi đó nhận việc ấy thì giờ cô ấy đang sống ở Singapore."],["If I were braver, I would have asked the question.","Giá mà tôi bạo dạn hơn thì lúc đó tôi đã hỏi rồi."],["If he spoke English, he would have gotten that job last year.","Nếu biết tiếng Anh thì năm ngoái anh ấy đã được nhận việc đó."]]),
 qs:[
  G("If I had eaten breakfast this morning, I ___ so hungry now.",["wouldn't be","wouldn't have been","won't be"],"Điều kiện ở quá khứ, kết quả là bây giờ (now): would + V."),
  G("If we ___ the map an hour ago, we wouldn't be lost now.",["had checked","would check","check"],"an hour ago là quá khứ: if + had + V3."),
  G("I'm terrible with numbers. If I ___ better at math, I would have checked that bill myself last night.",["were","would be","am"],"Điều kiện là khả năng lâu dài (hiện tại): were; kết quả tối qua: would have + V3."),
  B("If he had followed the doctor's advice last year, he ___ be much healthier today.",["would","will","did"],"Kết quả ở hiện tại (today): would + V."),
  B("If she weren't afraid of flying, she would have ___ to Japan with us last month.",["come","came","coming"],"would have + V3; V3 của come là come."),
  B("If you ___ listened to me then, you wouldn't have this problem now.",["had","have","would"],"then là lúc trước: if + had + V3."),
  M("If I had learned to swim as a child,",["I wouldn't be afraid of the water now.","I won't be afraid of the water now.","I would be even more afraid of the water now."],"Chuyện hồi nhỏ ảnh hưởng đến bây giờ: would + V."),
  M("If he were a more careful person,",["he wouldn't have left his passport at home yesterday.","he won't leave his passport at home yesterday.","he hadn't left his passport at home yesterday."],"Tính cách (hiện tại) dẫn đến việc hôm qua: would have + V3."),
  M("If they hadn't moved to Da Nang in 2020,",["they would still live in Hanoi now.","they will still live in Hanoi now.","they had still lived in Hanoi now."],"Quá khứ → hiện tại: would + V."),
  S(["If I had taken the medicine last night,","I would have felt","better right now."],1,"I would feel","right now là hiện tại: would + V."),
  S(["If she didn't save money last year,","she couldn't afford","this trip now."],0,"If she hadn't saved money last year,","last year là quá khứ: mệnh đề if dùng had + V3."),
  S(["If I were more organized,","I would not forget","the meeting yesterday."],1,"I would not have forgotten","yesterday là quá khứ: would have + V3.")
 ]},
{id:"linkers", e:"🔗", name:"unless, as long as, in case, provided that", sub:"Các cách nói điều kiện khác ngoài if",
 card:C("Mỗi từ một sắc thái","<b>unless</b> = trừ khi (= if… not), nên thường không thêm not phía sau. <b>as long as</b> và <b>provided that</b> = miễn là, với điều kiện là; provided that trang trọng hơn. <b>in case</b> = phòng khi, làm trước vì chuyện đó <b>có thể</b> xảy ra, khác với if (xảy ra rồi mới làm). Sau các từ này, nói về tương lai vẫn dùng <b>hiện tại đơn</b>.",
  [["You won't pass unless you practice.","Bạn sẽ không đậu trừ khi chịu luyện tập."],["You can borrow my bike as long as you bring it back.","Bạn cứ mượn xe mình, miễn là nhớ trả."],["Take a jacket in case it gets cold.","Mang theo áo khoác phòng khi trời lạnh."],["We will refund you provided that you keep the receipt.","Chúng tôi sẽ hoàn tiền với điều kiện bạn giữ hóa đơn."]]),
 qs:[
  G("I won't go to the party unless she ___ me.",["invites","will invite","doesn't invite"],"Sau unless dùng hiện tại đơn, ở dạng khẳng định."),
  G("Take some cash in case the shop ___ cards.",["doesn't accept","won't accept","didn't accept"],"Sau in case nói về tương lai dùng hiện tại đơn."),
  G("You can stay here as long as you ___ quiet.",["keep","will keep","kept"],"Sau as long as dùng hiện tại đơn."),
  B("We'll miss the train ___ we leave right now.",["unless","in case","as long as"],"Trừ khi đi ngay, nếu không sẽ lỡ tàu: unless."),
  B("I'll write down the address ___ I forget it.",["in case","despite","provided that"],"Ghi sẵn phòng khi quên: in case."),
  B("You may use the meeting room ___ you clean it afterwards.",["provided that","unless","in case"],"Được dùng với điều kiện phải dọn: provided that."),
  M("Unless you charge your phone tonight,",["it will be dead by the morning.","it will be fully charged by the morning.","it was dead by the morning."],"Unless = nếu không sạc, nên máy sẽ hết pin."),
  M("As long as you wear a helmet,",["you can ride my scooter.","you can't ride my scooter.","you rode my scooter."],"Miễn là đội mũ bảo hiểm thì được đi xe."),
  M("In case there is a lot of traffic,",["we should set off early.","we should set off as late as possible.","we set off early last week."],"Đề phòng kẹt xe thì nên đi sớm."),
  S(["You can't get in","unless you don't have","a ticket."],1,"unless you have","unless đã mang nghĩa phủ định, không thêm don't."),
  S(["I'll bring an umbrella","in case it will rain","this evening."],1,"in case it rains","Sau in case không dùng will."),
  S(["I will lend you the book","as long as you will return","it by Monday."],1,"as long as you return","Sau as long as dùng hiện tại đơn.")
 ]}
];

const cap = s => s.charAt(0).toUpperCase()+s.slice(1);
const full = x => cap((x.t==="s" ? x.p.map((t,i)=>i===x.bad?x.fix:t).join(" ") : x.t==="m" ? x.q+" "+x.o[0] : x.q.replace("___",x.o[0])).replace(/\s+/g," ").trim());
const ans = x => x.t==="s" ? x.p[x.bad] : x.o[0];
const fixText = x => x.t==="s" ? `“${x.p[x.bad]}” → “${x.fix}”` : "";
const MODE = {g:"Chọn dạng động từ đúng",b:"Điền vào chỗ trống",m:"Nối mệnh đề điều kiện với kết quả",s:"Sửa lỗi: chạm vào phần sai"};
const say = t => `<button class="btn icon sm" data-say="${esc(t)}" aria-label="Nghe">${A.ic("speaker")}</button>`;
const best = id => ((A.state.flags.conditionals||{})[id]);
const BASE = "/practice/conditionals";
const TITLE = "Câu điều kiện";

route(/^\/practice\/conditionals$/, ()=>{
  const v=view();
  const done=UNITS.filter(u=>best(u.id)!=null).length;
  v.innerHTML=`<div class="cnd">${A.backLink("/train","Luyện tập")}<div class="eyebrow">Bài học và luyện tập</div><h1 class="display">${esc(TITLE)}</h1><p class="sub">6 bài từ loại 0 đến câu điều kiện hỗn hợp, thêm unless, as long as, in case. Đọc công thức, nghe ví dụ rồi làm 12 câu. Bạn đã làm ${done}/${UNITS.length} bài.</p>
    <div class="dr-list">${UNITS.map(u=>{ const b=best(u.id); return `<a class="dr-row" href="#${BASE}/${u.id}"><span class="e">${u.e}</span><span class="t"><b>${esc(u.name)}</b><span>${esc(u.sub)}</span></span><span class="dr-best ${b==null?"none":""}">${b==null?"Chưa làm":"Tốt nhất "+b+"/"+u.qs.length}</span></a>`; }).join("")}</div></div>`;
});

route(/^\/practice\/conditionals\/(\w+)$/, id=>{
  const v=view(); const u=UNITS.find(x=>x.id===id);
  if(!u){ v.innerHTML=`${A.backLink(BASE,TITLE)}<p class="sub">Không tìm thấy bài này.</p>`; return; }
  const back=A.backLink(BASE,TITLE);
  const top=()=>window.scrollTo({top:0,behavior:"instant"});

  const lesson=()=>{
    const c=u.card;
    v.innerHTML=`<div class="cnd">${back}<div class="eyebrow">Bài học</div><h1 class="display">${esc(u.name)}</h1>
      <div class="cnd-card"><h3>${esc(c.h)}</h3><p>${c.vi}</p>${c.ex.map(([en,vi])=>`<div class="cnd-ex">${say(en)}<div><b>${esc(en)}</b><span>${esc(vi)}</span></div></div>`).join("")}</div>
      <div class="dr-acts"><button class="btn primary lg" id="cndGo">Làm ${u.qs.length} câu</button></div></div>`;
    $("#cndGo",v).onclick=quiz;
  };

  const quiz=()=>{
    const qs=A.shuffle(u.qs.slice()); let i=0, score=0; const missed=[];
    const show=()=>{
      const x=qs[i], spot=x.t==="s";
      /* phần câu "tìm chỗ sai" giữ thứ tự trong câu, còn lại xáo trộn */
      const opts = spot ? x.p.map((t,k)=>[String(k),t]) : A.shuffle(x.o.slice()).map(o=>[o,o]);
      const right = spot ? String(x.bad) : x.o[0];
      v.innerHTML=`<div class="cnd">${back}<div class="dr-top"><div class="dr-bar"><i style="width:${i/qs.length*100}%"></i></div><div class="dr-n">${i+1}/${qs.length}</div></div><div class="dr-q"><div class="dr-mode">${MODE[x.t]}</div><div class="cnd-q">${esc(spot?x.p.join(" "):x.q)}</div></div><div class="dr-opts">${opts.map(([val,text])=>`<button class="opt" data-o="${esc(val)}">${esc(text)}</button>`).join("")}</div><div id="cndFb" aria-live="polite"></div></div>`;
      top();
      $$(".opt",v).forEach(b=>b.onclick=()=>{
        const ok=b.dataset.o===right;
        $$(".opt",v).forEach(o=>{ o.disabled=true; if(o.dataset.o===right) o.classList.add("right"); });
        if(ok) score++; else { b.classList.add("wrong"); missed.push({x,picked:b.textContent}); }
        try{ Fun.sfx(ok?"right":"wrong"); }catch(e){}
        const s=full(x);
        $("#cndFb",v).innerHTML=`<div class="cnd-why"><b class="${ok?"ok":"no"}">${ok?"Đúng rồi!":"Chưa đúng."}</b>${spot?`<div>Sửa: ${esc(fixText(x))}</div>`:""}<div>${esc(x.why)}</div><div class="cnd-ex">${say(s)}<div><b>${esc(s)}</b></div></div></div>
          <div class="dr-acts"><button class="btn primary" id="cndNx">${i+1<qs.length?"Câu tiếp":"Xem kết quả"}</button></div>`;
        const nx=$("#cndNx",v); nx.onclick=()=>{ i++; i<qs.length?show():end(); };
        nx.scrollIntoView({behavior:"smooth",block:"nearest"});
      });
    };

    const end=()=>{
      const f=A.state.flags; f.conditionals=f.conditionals||{}; const prev=f.conditionals[u.id]; const isBest=prev==null||score>prev; if(isBest) f.conditionals[u.id]=score;
      const n=qs.length, xp=5+score;
      A.addXP(xp); A.save();
      if(score>=n*.8){ try{ A.confetti(); Fun.sfx("level"); }catch(e){} }
      const msg=score===n?"Trọn điểm, quá đỉnh!":score>=n*.8?"Rất tốt!":score>=n*.5?"Khá ổn, làm thêm một lượt nữa nhé.":"Chưa chắc lắm, đọc lại công thức rồi thử lại nhé.";
      const next=UNITS[UNITS.indexOf(u)+1];
      const review=missed.map(({x,picked})=>{
        const s=full(x);
        return `<div><div class="cnd-ex">${say(s)}<div><b>${esc(s)}</b></div></div><small>Bạn chọn: ${esc(picked)} · ${x.t==="s"?"Sửa: "+esc(fixText(x)):"Đáp án: "+esc(ans(x))}</small>${esc(x.why)}</div>`;
      }).join("");
      v.innerHTML=`<div class="cnd">${back}<div class="dr-end"><div class="dr-big">${score>=n*.8?"🎉":score>=n*.5?"👍":"💪"}</div><div class="dr-score">${score}/${n}</div><p class="sub">${msg}${isBest&&prev!=null&&score>prev?" Kỷ lục mới của bài này.":""}</p><p class="muted small">+${xp} XP</p>
        ${missed.length?`<h3 style="text-align:left;margin:18px 0 0">Xem lại câu sai (${missed.length})</h3><div class="cnd-rv">${review}</div>`:`<p class="muted">Không sai câu nào.</p>`}
        <div class="dr-acts">${next?`<a class="btn primary" href="#${BASE}/${next.id}">Bài tiếp: ${esc(next.name)}</a>`:""}<button class="btn" id="cndAgain">Làm lại bài này</button><button class="btn" id="cndRead">Đọc lại công thức</button><a class="btn" href="#${BASE}">Chọn bài khác</a></div></div></div>`;
      top();
      $("#cndAgain",v).onclick=quiz;
      $("#cndRead",v).onclick=()=>{ lesson(); top(); };
    };
    show();
  };
  lesson();
});
})();
