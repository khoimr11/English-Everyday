/* Cacao English — Câu điều kiện, bị động & câu tường thuật.
   8 bài, mỗi bài 1 thẻ quy tắc (công thức + 4 ví dụ nghe được), lỗi hay gặp và 12 câu.
   F(câu có ___, [ĐÚNG, sai, sai, sai], giải thích)                  chọn dạng đúng
   S([các phần của câu], vị trí phần sai (từ 0), phần sửa lại, giải thích)   tìm lỗi sai
   R(câu/ý gốc, [ĐÚNG, sai, sai, sai], giải thích)                   chọn cách viết lại
   (app tự xáo thứ tự đáp án, riêng phần "tìm lỗi sai" giữ thứ tự trong câu) */
(function(){
const A = window.App; if (!A) return;
const {route,view,$,$$,esc} = A;
if (!document.querySelector('link[href*="css/drill.css"]')){ const l=document.createElement("link"); l.rel="stylesheet"; l.href="css/drill.css"; document.head.appendChild(l); }
if (!document.getElementById("g2-css")){ const s=document.createElement("style"); s.id="g2-css"; s.textContent=`
.g2{padding-bottom:110px}
#g2Nx{scroll-margin-bottom:120px}
.g2-card{padding:18px 16px;border-radius:var(--r-lg);border:1px solid var(--stroke);background:var(--surface-hi);margin:12px 0;line-height:1.55}
.g2-card h3{margin:0 0 6px;font-size:18px}
.g2-card p{margin:0 0 8px}
.g2-f{padding:8px 12px;margin:6px 0;border-radius:var(--r-md);background:color-mix(in oklab,var(--accent) 12%,var(--surface-hi));border:1px solid var(--stroke);font-weight:700}
.g2-ex{display:flex;gap:10px;align-items:center;padding:10px 0;border-top:1px solid var(--stroke)}
.g2-ex:last-child{padding-bottom:0}
.g2-ex .btn{flex:0 0 auto;min-width:44px;min-height:44px}
.g2-ex div{min-width:0}.g2-ex b{display:block;font-weight:600;line-height:1.4}.g2-ex span{font-size:13px;color:var(--ink3)}
.g2-err{padding:10px 0;border-top:1px solid var(--stroke)}
.g2-err s{color:var(--bad);display:block}.g2-err b{color:var(--good);display:block}.g2-err span{font-size:13.5px;color:var(--ink2)}
.g2-q{font-size:19px;font-weight:700;line-height:1.45}
.g2-why{margin-top:14px;padding:14px 16px;border-radius:var(--r-md);border:1px solid var(--stroke);border-left:4px solid var(--accent);background:var(--surface-hi);line-height:1.5}
.g2-why b.ok{color:var(--good)}.g2-why b.no{color:var(--bad)}
.g2-why .g2-ex{border:0;padding:10px 0 0}
.g2-rv{display:grid;gap:10px;text-align:left;margin:10px 0}
.g2-rv>div{padding:12px 14px;border-radius:var(--r-md);border:1px solid var(--stroke);background:var(--surface-hi);line-height:1.5}
.g2-rv .g2-ex{border:0;padding:0 0 6px}
.g2-rv small{display:block;color:var(--ink3)}
`; document.head.appendChild(s); }

const F = (q,o,why) => ({t:"form",q,o,why});
const S = (p,bad,fix,why) => ({t:"spot",p,bad,fix,why});
const R = (q,o,why) => ({t:"rewrite",q,o,why});

const UNITS = [
{id:"cond01", e:"🌤️", name:"Câu điều kiện loại 0 và 1", sub:"Sự thật hiển nhiên và việc có thể xảy ra",
 card:{h:"Sự thật thì loại 0, khả năng ở tương lai thì loại 1", vi:"Loại 0 nói điều <b>luôn đúng</b>. Loại 1 nói việc <b>có thể xảy ra</b> và kết quả của nó. Mệnh đề <b>if</b> không dùng will để chỉ tương lai.",
  f:["Loại 0: If + hiện tại đơn, hiện tại đơn","Loại 1: If + hiện tại đơn, will + V"],
  ex:[["If you heat ice, it melts.","Nếu bạn làm nóng đá, nó sẽ tan."],["If I drink coffee at night, I can't sleep.","Cứ uống cà phê buổi tối là mình không ngủ được."],["If it rains, we will stay at home.","Nếu trời mưa, bọn mình sẽ ở nhà."],["I'll call you if I finish early.","Nếu xong sớm mình sẽ gọi bạn."]]},
 bad:[["If it will rain, I will stay home.","If it rains, I will stay home.","Sau if dùng hiện tại đơn, dù đang nói chuyện tương lai."],["If he study hard, he will pass.","If he studies hard, he will pass.","Chủ ngữ he, she, it thì động từ thêm s/es."],["If you will need help, call me.","If you need help, call me.","Câu nhờ, câu mệnh lệnh cũng theo quy tắc này."]],
 qs:[
  F("If it ___ tomorrow, we'll cancel the picnic.",["rains","will rain","rained","would rain"],"Loại 1: mệnh đề if dùng hiện tại đơn."),
  F("Water ___ if you cool it below zero degrees.",["freezes","would freeze","froze","freezing"],"Sự thật khoa học, loại 0: hiện tại đơn ở cả hai vế."),
  F("If she ___ the bus, she'll be late for work.",["misses","miss","will miss","missed"],"Loại 1, chủ ngữ she: misses."),
  F("If you send the order before noon, we ___ it today.",["will ship","shipped","would ship","had shipped"],"Lời hứa cho tình huống có thể xảy ra: if + hiện tại đơn, will + V."),
  F("If I ___ him this afternoon, I'll tell him the news.",["see","will see","saw","would see"],"Vế chính có will, vế if dùng hiện tại đơn."),
  F("Plants die if they ___ any water.",["don't get","won't get","didn't get","not get"],"Sự thật chung: hiện tại đơn, phủ định với don't."),
  S(["If you will arrive early,","please wait for me","in the lobby."],0,"If you arrive early,","Không dùng will trong mệnh đề if ở đây."),
  S(["If the price is good,","my boss","will agrees."],2,"will agree.","Sau will là động từ nguyên mẫu."),
  S(["If my phone battery","run out,","I'll borrow your charger."],1,"runs out,","battery là số ít: runs out."),
  R("Study hard and you will pass the test.",["If you study hard, you will pass the test.","If you will study hard, you pass the test.","If you studied hard, you will pass the test.","If you study hard, you passed the test."],"“Làm A đi rồi sẽ B” = If + hiện tại đơn, will + V."),
  R("Maybe he'll call. In that case, I'll let you know.",["If he calls, I'll let you know.","If he will call, I let you know.","If he called, I'll let you know.","If he calls, I let you knew."],"Việc có thể xảy ra: loại 1."),
  R("Every time I eat seafood, I get a rash.",["If I eat seafood, I get a rash.","If I ate seafood, I would have got a rash.","If I will eat seafood, I get a rash.","If I eat seafood, I got a rash."],"“Cứ… là…” là điều luôn xảy ra: loại 0.")
 ]},
{id:"cond2", e:"💭", name:"Câu điều kiện loại 2", sub:"Giả định trái với hiện tại",
 card:{h:"Nói điều không có thật hoặc khó xảy ra", vi:"Dùng quá khứ đơn ở mệnh đề if nhưng ý nghĩa là <b>hiện tại hoặc tương lai</b>. Với to be, văn trang trọng dùng <b>were</b> cho mọi chủ ngữ; khuyên ai đó thì nói <b>If I were you</b>.",
  f:["If + quá khứ đơn, would / could + V"],
  ex:[["If I had more time, I would learn Japanese.","Nếu có nhiều thời gian hơn, mình sẽ học tiếng Nhật."],["If I were you, I would take the job.","Nếu là bạn, mình sẽ nhận việc đó."],["She could travel more if she earned more.","Cô ấy có thể đi nhiều hơn nếu kiếm được nhiều hơn."],["What would you do if you won the lottery?","Nếu trúng số bạn sẽ làm gì?"]]},
 bad:[["If I would have a car, I would drive to work.","If I had a car, I would drive to work.","Không đặt would trong mệnh đề if."],["If I have a million dollars, I would buy an island.","If I had a million dollars, I would buy an island.","Vế chính có would thì vế if lùi về quá khứ."],["If I were you, I will say sorry.","If I were you, I would say sorry.","Lời khuyên giả định dùng would."]],
 qs:[
  F("If I ___ rich, I would travel around the world.",["were","am","will be","would be"],"Giả định trái hiện tại: were."),
  F("If he lived closer, he ___ to work.",["would walk","will walk","walks","walked"],"Vế if ở quá khứ đơn, vế chính would + V."),
  F("What would you say if your boss ___ you a promotion?",["offered","will offer","would offer","offers"],"Loại 2: if + quá khứ đơn."),
  F("I don't know the answer. If I ___ it, I would tell you.",["knew","know","would know","have known"],"Hiện tại không biết nên giả định dùng knew."),
  F("If we had a bigger kitchen, we ___ more often.",["could cook","can cook","cooked","will cook"],"could + V: có khả năng làm, trong tình huống giả định."),
  F("She ___ happier if she didn't work so late.",["would be","will be","is","had been"],"Vế if là didn't work, vế chính would be."),
  S(["If I","would speak English well,","I would apply for that job."],1,"spoke English well,","Mệnh đề if dùng quá khứ đơn, không dùng would."),
  S(["If I were you,","I will","see a doctor."],1,"I would","Lời khuyên giả định: would."),
  S(["If they offered","a discount,","we would bought it."],2,"we would buy it.","Sau would là động từ nguyên mẫu."),
  R("I don't have a car, so I can't drive you home.",["If I had a car, I could drive you home.","If I have a car, I could drive you home.","If I had a car, I can drive you home.","If I didn't have a car, I could drive you home."],"Đảo lại thực tế và lùi thì: had, could drive."),
  R("My advice is not to buy that phone.",["If I were you, I wouldn't buy that phone.","If I am you, I wouldn't buy that phone.","If I were you, I won't buy that phone.","If you were me, I wouldn't buy that phone."],"Khuyên: If I were you, I would(n't) + V."),
  R("He is so busy that he doesn't exercise.",["If he weren't so busy, he would exercise.","If he isn't so busy, he would exercise.","If he were so busy, he would exercise.","If he weren't so busy, he will exercise."],"Thực tế đang bận, nên giả định là không bận.")
 ]},
{id:"cond3", e:"⏪", name:"Câu điều kiện loại 3", sub:"Tiếc nuối chuyện đã qua",
 card:{h:"Giả định ngược với quá khứ", vi:"Dùng khi nghĩ lại chuyện <b>đã xảy ra rồi</b> và tưởng tượng nó khác đi. Trong nói nhanh, <b>would have</b> thường đọc là “would've”, đừng viết thành “would of”.",
  f:["If + had + V3, would / could / might + have + V3"],
  ex:[["If I had left earlier, I would have caught the train.","Nếu đi sớm hơn thì mình đã kịp tàu."],["If she had asked me, I would have helped her.","Nếu cô ấy hỏi thì mình đã giúp rồi."],["We wouldn't have got lost if we had used a map.","Nếu dùng bản đồ thì bọn mình đã không lạc."],["He might have won if he had practised more.","Nếu tập nhiều hơn có lẽ anh ấy đã thắng."]]},
 bad:[["If I would have known, I would have come.","If I had known, I would have come.","Mệnh đề if dùng had + V3."],["If you had told me, I would help you yesterday.","If you had told me, I would have helped you yesterday.","Kết quả cũng nằm trong quá khứ thì dùng would have + V3."],["I would of called you.","I would have called you.","Đúng là would have, chỉ phát âm giống “of”."]],
 qs:[
  F("If we ___ a taxi, we wouldn't have missed the flight.",["had taken","would take","would have taken","have taken"],"Chuyện đã qua: if + had + V3."),
  F("If you had studied, you ___ the exam last week.",["would have passed","will pass","would pass","had passed"],"last week: kết quả trong quá khứ, would have + V3."),
  F("She would have come to the party if you ___ her.",["had invited","invite","would invite","have invited"],"Vế chính would have come, vế if had invited."),
  F("If I had seen the message, I ___ you right away.",["would have called","will have called","had called","would called"],"would have + V3."),
  F("If he ___ so fast yesterday, he wouldn't have had the accident.",["hadn't driven","didn't drive","wouldn't drive","hasn't driven"],"Phủ định của had + V3: hadn't driven."),
  F("They could have saved money if they ___ the tickets earlier.",["had bought","buy","would buy","have bought"],"Loại 3: had bought."),
  S(["If I","would have known your address,","I would have sent you a card."],1,"had known your address,","Không dùng would have trong mệnh đề if."),
  S(["If it hadn't rained,","we would have","went camping."],2,"gone camping.","Sau have phải là V3: gone."),
  S(["She wouldn't","of been angry","if you had told her the truth."],1,"have been angry","Viết là have, không phải of."),
  R("I didn't set an alarm, so I overslept.",["If I had set an alarm, I wouldn't have overslept.","If I set an alarm, I wouldn't oversleep.","If I hadn't set an alarm, I would have overslept.","If I had set an alarm, I would have overslept."],"Đảo ngược thực tế: có đặt báo thức thì không ngủ quên."),
  R("He didn't apply, so he didn't get the job.",["If he had applied, he might have got the job.","If he applied, he might get the job.","If he had applied, he might get the job yesterday.","If he hadn't applied, he might have got the job."],"Cả nguyên nhân lẫn kết quả đều đã qua: loại 3."),
  R("Luckily you helped me, so I finished on time.",["If you hadn't helped me, I wouldn't have finished on time.","If you had helped me, I would have finished on time.","If you didn't help me, I wouldn't finish on time.","If you hadn't helped me, I would have finished on time."],"Thực tế đã được giúp, nên giả định là không được giúp.")
 ]},
{id:"mixed", e:"🔀", name:"Điều kiện hỗn hợp, unless, in case", sub:"Quá khứ ảnh hưởng hiện tại, trừ khi, phòng khi",
 card:{h:"Ghép hai mốc thời gian, và hai từ hay nhầm", vi:"Câu hỗn hợp hay gặp: chuyện <b>quá khứ</b> để lại kết quả <b>bây giờ</b>. <b>unless</b> = if… not, nên sau nó không thêm not cho cùng ý đó. <b>in case</b> = phòng khi: làm trước, đề phòng việc có thể xảy ra; khác với <b>if</b> là đợi xảy ra rồi mới làm.",
  f:["If + had + V3, would + V (bây giờ)","unless + mệnh đề khẳng định","in case + hiện tại đơn"],
  ex:[["If I had slept last night, I wouldn't be so tired now.","Nếu tối qua ngủ thì giờ mình đã không mệt thế này."],["We'll be late unless we leave now.","Mình sẽ trễ trừ khi đi ngay."],["Take an umbrella in case it rains.","Mang ô theo phòng khi trời mưa."],["If he had taken that job, he would be in Japan now.","Nếu nhận việc đó thì giờ anh ấy đã ở Nhật."]]},
 bad:[["Unless you don't hurry, you'll be late.","Unless you hurry, you'll be late.","unless đã mang nghĩa phủ định."],["Take a jacket in case it will be cold.","Take a jacket in case it is cold.","Sau in case không dùng will."],["If I had saved money, I would have a car last year.","If I had saved money, I would have had a car last year.","Kết quả nằm trong quá khứ (last year) thì dùng would have + V3; would + V dành cho hiện tại hoặc tương lai."]],
 qs:[
  F("If I had eaten breakfast this morning, I ___ so hungry now.",["wouldn't be","won't be","wasn't","hadn't been"],"Nguyên nhân quá khứ, kết quả bây giờ: would + V."),
  F("If she ___ that course last year, she would be a manager now.",["had taken","takes","would take","will take"],"last year: vế if cần had + V3."),
  F("You won't get a refund ___ you have the receipt.",["unless","without","during","despite"],"Trừ khi có hoá đơn thì không được hoàn tiền."),
  F("I'll write down the address ___ I forget it.",["in case","so that","although","during"],"Ghi trước, phòng khi quên."),
  F("Unless it ___, we'll have the meeting outside.",["rains","doesn't rain","will rain","won't rain"],"unless + khẳng định, hiện tại đơn."),
  F("Bring a power bank in case your phone ___.",["dies","will die","would die","dying"],"in case + hiện tại đơn."),
  S(["Unless you don't practise,","your English","won't improve."],0,"Unless you practise,","Không dùng unless cùng don't ở đây."),
  S(["Take some cash","in case the shop","won't accept cards."],2,"doesn't accept cards.","Mệnh đề sau in case dùng hiện tại đơn."),
  S(["If we had booked earlier,","we would have had","a better seat now."],1,"we would have","“now” là hiện tại: would + V (have = có), không dùng would have had."),
  R("If you don't apologise, she won't talk to you.",["Unless you apologise, she won't talk to you.","Unless you don't apologise, she won't talk to you.","In case you apologise, she won't talk to you.","Unless you apologise, she will talk to you."],"if… not = unless + khẳng định."),
  R("I didn't learn to swim as a child, so I can't swim now.",["If I had learned to swim as a child, I could swim now.","If I learned to swim as a child, I can swim now.","If I had learned to swim as a child, I could have swum now.","If I hadn't learned to swim as a child, I could swim now."],"Quá khứ ảnh hưởng hiện tại: had + V3, could + V."),
  R("Maybe you'll get hungry, so I'm packing you a sandwich now.",["I'm packing you a sandwich in case you get hungry.","I'm packing you a sandwich unless you get hungry.","I'm packing you a sandwich in case you will get hungry.","I'll pack you a sandwich only if you get hungry."],"Gói sẵn để phòng: in case + hiện tại đơn.")
 ]},
{id:"passive1", e:"🏭", name:"Bị động: hiện tại và quá khứ", sub:"am/is/are, was/were + V3",
 card:{h:"Đưa người/vật chịu tác động lên đầu câu", vi:"Dùng bị động khi việc được làm quan trọng hơn người làm, hoặc không rõ ai làm. Muốn nêu người làm thì thêm <b>by</b>. Tiếp diễn thì thêm <b>being</b>.",
  f:["S + am / is / are + V3","S + was / were + V3","S + am / is / are / was / were + being + V3"],
  ex:[["English is spoken in many countries.","Tiếng Anh được nói ở nhiều nước."],["This bridge was built in 2009.","Cây cầu này được xây năm 2009."],["The orders are packed every morning.","Đơn hàng được đóng gói mỗi sáng."],["My car is being repaired.","Xe của mình đang được sửa."]]},
 bad:[["The house built in 1990.","The house was built in 1990.","Thiếu to be thì câu không còn là bị động."],["The room is clean every day by the staff.","The room is cleaned every day by the staff.","Sau to be phải là V3."],["The accident was happened last night.","The accident happened last night.","happen là nội động từ, không có dạng bị động."]],
 qs:[
  F("Coffee ___ in the Central Highlands.",["is grown","grows by","is growing by","is grow"],"Cà phê được trồng: is + V3."),
  F("The letters ___ yesterday afternoon.",["were sent","are sent","was sent","sent"],"Số nhiều, quá khứ: were sent."),
  F("My wallet ___ on the bus last week.",["was stolen","is stolen","stole","was stole"],"last week: was + V3 (steal, stole, stolen)."),
  F("These photos ___ by my sister.",["were taken","was taken","were took","taking"],"photos số nhiều: were taken."),
  F("Please wait. Your table ___ now.",["is being prepared","is preparing","prepares","was prepared"],"Đang được chuẩn bị: is being + V3."),
  F("How often ___ the air conditioner cleaned?",["is","does","has","are"],"Câu hỏi bị động: is + S + V3? Chủ ngữ số ít."),
  S(["This song","was wrote","by a young composer."],1,"was written","V3 của write là written."),
  S(["The old bridge","repaired by local workers","last Friday."],1,"was repaired by local workers","Có by + người làm thì cần was + V3."),
  S(["The accident","was happened","near my house."],1,"happened","happen không dùng bị động."),
  R("Someone cleans the office every evening.",["The office is cleaned every evening.","The office is cleaning every evening.","The office was cleaned every evening.","The office cleans every evening by someone."],"Hiện tại đơn: is + V3."),
  R("They cancelled all the flights.",["All the flights were cancelled.","All the flights was cancelled.","All the flights are cancelled by them yesterday.","All the flights have cancelled."],"Quá khứ đơn, số nhiều: were + V3."),
  R("A technician is checking the system.",["The system is being checked by a technician.","The system is being check by a technician.","The system is checking by a technician.","The system was being checked by a technician."],"Hiện tại tiếp diễn: is being + V3.")
 ]},
{id:"passive2", e:"🧩", name:"Bị động: hoàn thành, khiếm khuyết, get", sub:"has been done, must be done, get paid",
 card:{h:"Giữ cấu trúc gốc, thêm be / been rồi V3", vi:"Thì hoàn thành dùng <b>been</b>. Sau <b>can, must, should, will</b> dùng <b>be</b>. <b>get + V3</b> thân mật hơn, hay dùng cho việc bất ngờ hoặc thay đổi: get fired, get paid, get lost.",
  f:["have / has / had + been + V3","modal + be + V3","get / got + V3"],
  ex:[["The report has been sent.","Báo cáo đã được gửi rồi."],["This form must be signed.","Mẫu này phải được ký."],["We get paid on the fifth.","Bọn mình được trả lương ngày mùng 5."],["His phone got broken during the move.","Điện thoại của anh ấy bị vỡ lúc chuyển nhà."]]},
 bad:[["The work has done.","The work has been done.","Hoàn thành bị động cần been."],["It can be fix today.","It can be fixed today.","Sau be là V3."],["She got fire last month.","She got fired last month.","get + V3, không dùng nguyên mẫu."]],
 qs:[
  F("Your package has ___ delivered.",["been","be","being","was"],"has been + V3."),
  F("All helmets must ___ on the construction site.",["be worn","wear","been worn","be wear"],"must + be + V3."),
  F("By the time we arrived, all the tickets ___.",["had been sold","have been sold","had been sell","were being sell"],"Xảy ra trước một mốc quá khứ: had been + V3."),
  F("The problem can ___ easily.",["be solved","solve","been solved","be solve"],"can + be + V3."),
  F("Did you ___ paid for working overtime?",["get","got","gotten","getting"],"Sau did là động từ nguyên mẫu get."),
  F("The meeting room ___ booked yet.",["hasn't been","hasn't","isn't been","hasn't be"],"Phủ định hoàn thành bị động: hasn't been + V3."),
  S(["The invoice","has already sent","to the customer."],1,"has already been sent","Hoá đơn được gửi: has been + V3."),
  S(["This medicine","should be keep","in a cool place."],1,"should be kept","V3 của keep là kept."),
  S(["My bike","got steal","outside the café."],1,"got stolen","get + V3: got stolen."),
  R("Someone has repaired the printer.",["The printer has been repaired.","The printer has repaired.","The printer had been repair.","The printer has being repaired."],"has + been + V3."),
  R("You should water these plants daily.",["These plants should be watered daily.","These plants should water daily.","These plants should been watered daily.","These plants should be water daily."],"should + be + V3."),
  R("They will announce the results on Friday.",["The results will be announced on Friday.","The results will announce on Friday.","The results will been announced on Friday.","The results are announced last Friday."],"will + be + V3.")
 ]},
{id:"reported1", e:"🗣️", name:"Tường thuật câu kể", sub:"said, told và lùi thì",
 card:{h:"Đổi người, lùi thì, đổi từ chỉ thời gian", vi:"Khi động từ tường thuật ở quá khứ, thì thường lùi một bậc: am → was, will → would, did → had done. <b>tell</b> cần người nghe ngay sau, <b>say</b> thì không; muốn nêu người nghe phải dùng <b>say to</b>. Đổi: tomorrow → the next day, yesterday → the day before.",
  f:["S + said (that) + mệnh đề","S + told + người nghe + (that) + mệnh đề"],
  ex:[["She said she was tired.","Cô ấy nói cô ấy mệt."],["He told me he would call later.","Anh ấy bảo tôi là sẽ gọi sau."],["They said they had already eaten.","Họ nói họ ăn rồi."],["Lan said she was leaving the next day.","Lan nói hôm sau cô ấy đi."]]},
 bad:[["He said me that he was busy.","He told me that he was busy.","say không đi thẳng với người nghe."],["She told that she liked it.","She said that she liked it.","tell phải có người nghe."],["He said that he will come the next day.","He said that he would come the next day.","Đã tường thuật với “the next day” thì lùi will thành would."]],
 qs:[
  F("She ___ me that she was moving to Da Nang.",["told","said","spoke","talked"],"Có người nghe (me) ngay sau: told."),
  F("Tom ___ that he didn't like fish.",["said","told","told to","said me"],"Không nêu người nghe: said."),
  F("“I am hungry,” he said. → He said he ___ hungry.",["was","were","be","being"],"am lùi thành was."),
  F("“I will help you,” she said. → She said she ___ help me.",["would","had","was","to"],"will lùi thành would."),
  F("“We saw the film,” they said. → They said they ___ the film.",["had seen","have saw","had saw","were see"],"Quá khứ đơn lùi thành had + V3."),
  F("“I can swim,” the boy said. → The boy said he ___ swim.",["could","can to","was able","could to"],"can lùi thành could, theo sau là V nguyên mẫu."),
  S(["My manager","said me","that the meeting was cancelled."],1,"told me","Có me thì dùng told."),
  S(["He told","that he had","lost his keys."],0,"He said","Sau told thiếu người nghe."),
  S(["She said that","she has finished the report","the day before."],1,"she had finished the report","“the day before” là quá khứ: had finished."),
  R("“I'm working today,” Minh said.",["Minh said he was working that day.","Minh said I was working that day.","Minh told he was working that day.","Minh said he has been work that day."],"Đổi I → he, am working → was working, today → that day."),
  R("“I'll send it tomorrow,” she told me.",["She told me she would send it the next day.","She said me she would send it the next day.","She told me I would send it the next day.","She told me she would sent it the next day."],"told me, will → would, tomorrow → the next day."),
  R("“I bought this phone yesterday,” he said.",["He said he had bought that phone the day before.","He said he had buy that phone the day before.","He said he would buy that phone the day before.","He told he had bought that phone the day before."],"bought → had bought, this → that, yesterday → the day before.")
 ]},
{id:"reported2", e:"❓", name:"Tường thuật câu hỏi và mệnh lệnh", sub:"asked if, wh-, told sb (not) to",
 card:{h:"Câu hỏi tường thuật trở về trật tự câu kể", vi:"Không đảo ngữ, không dùng do/does/did, không có dấu hỏi. Câu hỏi có/không dùng <b>if</b> hoặc <b>whether</b>. Mệnh lệnh, lời nhờ dùng <b>to V</b>, phủ định là <b>not to V</b>.",
  f:["asked + (người) + if / whether + S + V","asked + (người) + wh- + S + V","told / asked + người + (not) to V"],
  ex:[["He asked me where I lived.","Anh ấy hỏi tôi sống ở đâu."],["She asked if I was free.","Cô ấy hỏi tôi có rảnh không."],["The teacher told us to sit down.","Thầy bảo bọn tôi ngồi xuống."],["Mum told me not to stay up late.","Mẹ dặn tôi đừng thức khuya."]]},
 bad:[["He asked me where did I live.","He asked me where I lived.","Bỏ did, giữ trật tự S + V."],["She told me don't worry.","She told me not to worry.","Tường thuật lời dặn phủ định: told + người + not to V."],["He asked that I was hungry.","He asked if I was hungry.","Câu hỏi có/không dùng if hoặc whether."]],
 qs:[
  F("She asked me where ___.",["I worked","did I work","do I work","worked I"],"Sau từ hỏi là S + V, không đảo."),
  F("He asked ___ I had a driving licence.",["if","that","what","did"],"Câu hỏi có/không: if."),
  F("The doctor told him ___ smoking.",["to stop","stop","stopped","that stop"],"told + người + to V."),
  F("My boss asked me ___ late again.",["not to be","to not being","don't be","not be"],"Mệnh lệnh phủ định: not to V."),
  F("They asked us what time ___.",["the shop opened","did the shop open","does the shop open","opened the shop did"],"Trật tự câu kể: the shop opened."),
  F("I asked her ___ she wanted tea or coffee.",["whether","that","which did","do"],"Hỏi chọn một trong hai: whether… or."),
  S(["He asked me","how old was I","at the interview."],1,"how old I was","Chủ ngữ đứng trước động từ."),
  S(["The guard told us","don't park","near the gate."],1,"not to park","told + người + not to V."),
  S(["She asked","did I like","Vietnamese food."],1,"if I liked","Dùng if + S + V, bỏ did."),
  R("“Where is the station?” the woman asked.",["The woman asked where the station was.","The woman asked where was the station.","The woman asked where is the station?","The woman asked if where the station was."],"wh- + S + V, lùi thì."),
  R("“Do you speak English?” he asked me.",["He asked me if I spoke English.","He asked me did I speak English.","He asked me if did I speak English.","He asked me that I spoke English."],"if + S + V, không dùng did."),
  R("“Please close the window,” she said to him.",["She asked him to close the window.","She asked him close the window.","She said him to close the window.","She asked to him closing the window."],"Lời nhờ: asked + người + to V.")
 ]}
];

const BASE = "/practice/grammar2", TITLE = "Điều kiện, bị động & tường thuật";
const MODE = {form:"Chọn dạng đúng", spot:"Tìm chỗ sai", rewrite:"Chọn cách viết lại đúng nhất"};
const say = t => `<button class="btn icon sm" data-say="${esc(t)}" aria-label="Nghe">${A.ic("speaker")}</button>`;
const best = id => ((A.state.flags.grammar2||{})[id]);
const top = () => window.scrollTo({top:0,behavior:"instant"});
/* câu hoàn chỉnh đúng, dùng cho phần nghe và ôn lại */
const full = x => x.t==="spot" ? x.p.map((t,i)=>i===x.bad?x.fix:t).join(" ") : x.t==="form" ? x.q.replace("___",x.o[0]) : x.o[0];
const answer = x => x.t==="spot" ? `“${x.p[x.bad]}” → “${x.fix}”` : x.o[0];

route(/^\/practice\/grammar2$/, ()=>{
  const v=view();
  const done=UNITS.filter(u=>best(u.id)!=null).length;
  v.innerHTML=`<div class="g2">${A.backLink("/train","Luyện tập")}<div class="eyebrow">Bài học và luyện tập</div><h1 class="display">Câu điều kiện, bị động &amp; câu tường thuật</h1><p class="sub">8 bài, mỗi bài đọc quy tắc, nghe ví dụ rồi làm 12 câu. Bạn đã làm ${done}/${UNITS.length} bài.</p>
    <div class="dr-list">${UNITS.map(u=>{ const b=best(u.id); return `<a class="dr-row" href="#${BASE}/${u.id}"><span class="e">${u.e}</span><span class="t"><b>${esc(u.name)}</b><span>${esc(u.sub)}</span></span><span class="dr-best ${b==null?"none":""}">${b==null?"Chưa làm":"Tốt nhất "+b+"/"+u.qs.length}</span></a>`; }).join("")}</div></div>`;
});

route(/^\/practice\/grammar2\/(\w+)$/, id=>{
  const v=view(); const u=UNITS.find(x=>x.id===id);
  if(!u){ v.innerHTML=`${A.backLink(BASE,TITLE)}<p class="sub">Không tìm thấy bài này.</p>`; return; }
  const back=A.backLink(BASE,esc(TITLE));

  const lesson=()=>{
    const c=u.card;
    v.innerHTML=`<div class="g2">${back}<div class="eyebrow">Bài học</div><h1 class="display">${esc(u.name)}</h1>
      <div class="g2-card"><h3>${esc(c.h)}</h3><p>${c.vi}</p>${c.f.map(f=>`<div class="g2-f">${esc(f)}</div>`).join("")}</div>
      <div class="g2-card"><b>Ví dụ</b>${c.ex.map(([en,vi])=>`<div class="g2-ex">${say(en)}<div><b>${esc(en)}</b><span>${esc(vi)}</span></div></div>`).join("")}</div>
      <div class="g2-card"><b>Người Việt hay sai</b>${u.bad.map(([w,r,n])=>`<div class="g2-err"><s>${esc(w)}</s><b>${esc(r)}</b><span>${esc(n)}</span></div>`).join("")}</div>
      <div class="dr-acts"><button class="btn primary lg" id="g2Go">Làm ${u.qs.length} câu</button></div></div>`;
    $("#g2Go",v).onclick=quiz;
  };

  const quiz=()=>{
    const qs=A.shuffle(u.qs.slice()); let i=0, score=0; const missed=[];
    const show=()=>{
      const x=qs[i], spot=x.t==="spot";
      const opts = spot ? x.p.map((t,k)=>[String(k),t]) : A.shuffle(x.o.slice()).map(o=>[o,o]);
      const right = spot ? String(x.bad) : x.o[0];
      const ask = spot ? "Chạm vào phần bị sai trong câu." : "";
      v.innerHTML=`<div class="g2">${back}<div class="dr-top"><div class="dr-bar"><i style="width:${i/qs.length*100}%"></i></div><div class="dr-n">${i+1}/${qs.length}</div></div><div class="dr-q"><div class="dr-mode">${MODE[x.t]}</div><div class="g2-q">${esc(spot?x.p.join(" "):x.q)}</div>${ask?`<div class="muted small">${ask}</div>`:""}</div><div class="dr-opts">${opts.map(([val,text])=>`<button class="opt" data-o="${esc(val)}">${esc(text)}</button>`).join("")}</div><div id="g2Fb" aria-live="polite"></div></div>`;
      top();
      $$(".opt",v).forEach(b=>b.onclick=()=>{
        const ok=b.dataset.o===right;
        $$(".opt",v).forEach(o=>{ o.disabled=true; if(o.dataset.o===right) o.classList.add("right"); });
        if(ok) score++; else { b.classList.add("wrong"); missed.push({x,picked:b.textContent}); }
        try{ Fun.sfx(ok?"right":"wrong"); }catch(e){}
        const s=full(x);
        $("#g2Fb",v).innerHTML=`<div class="g2-why"><b class="${ok?"ok":"no"}">${ok?"Đúng rồi!":"Chưa đúng."}</b>${spot?`<div>Sửa: ${esc(answer(x))}</div>`:""}<div>${esc(x.why)}</div><div class="g2-ex">${say(s)}<div><b>${esc(s)}</b></div></div></div>
          <div class="dr-acts"><button class="btn primary" id="g2Nx">${i+1<qs.length?"Câu tiếp":"Xem kết quả"}</button></div>`;
        const nx=$("#g2Nx",v); nx.onclick=()=>{ i++; i<qs.length?show():end(); };
        nx.scrollIntoView({behavior:"smooth",block:"nearest"});
      });
    };

    const end=()=>{
      const f=A.state.flags; f.grammar2=f.grammar2||{}; const prev=f.grammar2[u.id]; const isBest=prev==null||score>prev; if(isBest) f.grammar2[u.id]=score;
      const n=qs.length, xp=5+score;
      A.addXP(xp); A.save();
      if(score>=n*.8){ try{ A.confetti(); Fun.sfx("level"); }catch(e){} }
      const msg=score===n?"Trọn điểm, quá đỉnh!":score>=n*.8?"Rất tốt!":score>=n*.5?"Khá ổn, làm thêm một lượt nữa nhé.":"Chưa chắc lắm, đọc lại quy tắc rồi thử lại nhé.";
      const next=UNITS[UNITS.indexOf(u)+1];
      const review=missed.map(({x,picked})=>{
        const s=full(x);
        return `<div><div class="g2-ex">${say(s)}<div><b>${esc(s)}</b></div></div><small>Bạn chọn: ${esc(picked)} · ${x.t==="spot"?"Sửa":"Đáp án"}: ${esc(answer(x))}</small>${esc(x.why)}</div>`;
      }).join("");
      v.innerHTML=`<div class="g2">${back}<div class="dr-end"><div class="dr-big">${score>=n*.8?"🎉":score>=n*.5?"👍":"💪"}</div><div class="dr-score">${score}/${n}</div><p class="sub">${msg}${isBest&&prev!=null?" Kỷ lục mới của bài này.":""}</p><p class="muted small">+${xp} XP</p>
        ${missed.length?`<h3 style="text-align:left;margin:18px 0 0">Xem lại câu sai (${missed.length})</h3><div class="g2-rv">${review}</div>`:`<p class="muted">Không sai câu nào.</p>`}
        <div class="dr-acts">${next?`<a class="btn primary" href="#${BASE}/${next.id}">Bài tiếp: ${esc(next.name)}</a>`:""}<button class="btn" id="g2Again">Làm lại bài này</button><button class="btn" id="g2Read">Đọc lại quy tắc</button><a class="btn" href="#${BASE}">Chọn bài khác</a></div></div></div>`;
      top();
      $("#g2Again",v).onclick=quiz;
      $("#g2Read",v).onclick=()=>{ lesson(); top(); };
    };
    show();
  };
  lesson();
});
})();
