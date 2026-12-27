/* Cacao English — Động từ khuyết thiếu (can, must, should…).
   8 bài, mỗi bài 1 thẻ quy tắc + 4 ví dụ nghe được, lỗi người Việt hay mắc và 12 câu.
   G(câu có ___, [ĐÚNG, sai, sai], giải thích) — chọn động từ
   S([các phần của câu], vị trí phần sai (từ 0), phần sửa lại, giải thích) — tìm chỗ sai
   R(lời thoại hoặc tình huống, [ĐÚNG, sai, sai], giải thích) — chọn câu đáp hợp nhất */
(function(){
const A = window.App; if (!A) return;
const {route,view,$,$$,esc} = A;
if (!document.querySelector('link[href*="css/drill.css"]')){ const l=document.createElement("link"); l.rel="stylesheet"; l.href="css/drill.css"; document.head.appendChild(l); }
if (!document.getElementById("md-css")){ const s=document.createElement("style"); s.id="md-css"; s.textContent=`
.md{padding-bottom:110px}
#mdNx{scroll-margin-bottom:120px}
.md-card{padding:18px 16px;border-radius:var(--r-lg);border:1px solid var(--stroke);background:var(--surface-hi);margin:12px 0}
.md-card h3{margin:0 0 6px;font-size:18px}
.md-card p{margin:0 0 6px;line-height:1.55}
.md-ex{display:flex;gap:10px;align-items:center;padding:10px 0;border-top:1px solid var(--stroke)}
.md-ex:last-child{padding-bottom:0}
.md-ex .btn{flex:0 0 auto;min-width:44px;min-height:44px}
.md-ex div{min-width:0}.md-ex b{display:block;font-weight:600;line-height:1.4}.md-ex span{font-size:13px;color:var(--ink3)}
.md-q{font-size:20px;font-weight:700;line-height:1.45}
.md-why{margin-top:14px;padding:14px 16px;border-radius:var(--r-md);border:1px solid var(--stroke);border-left:4px solid var(--accent);background:var(--surface-hi);line-height:1.5}
.md-why b.ok{color:var(--good)}.md-why b.no{color:var(--bad)}
.md-why .md-ex{border:0;padding:10px 0 0}
.md-rv{display:grid;gap:10px;text-align:left;margin:10px 0}
.md-rv>div{padding:12px 14px;border-radius:var(--r-md);border:1px solid var(--stroke);background:var(--surface-hi);line-height:1.5}
.md-rv .md-ex{border:0;padding:0 0 6px}
.md-rv small{display:block;color:var(--ink3)}
.md-mis{padding:10px 0;border-top:1px solid var(--stroke);line-height:1.5}
.md-mis s{color:var(--bad)}.md-mis b{color:var(--good)}.md-mis span{display:block;font-size:13px;color:var(--ink3)}
`; document.head.appendChild(s); }

const C = (h,vi,ex) => ({h,vi,ex});
const G = (q,o,why) => ({t:"g",q,o,why});
const S = (p,bad,fix,why) => ({t:"s",p,bad,fix,why});
const R = (q,o,why) => ({t:"r",q,o,why});

const UNITS = [
{id:"ability", e:"💪", name:"Khả năng", sub:"can, could, be able to",
 card:C("Nói về việc làm được hay không","<b>can</b> nói khả năng ở hiện tại, <b>could</b> nói khả năng chung trong quá khứ. Sau hai từ này là động từ nguyên mẫu, không có <b>to</b>. Khi cần dạng khác (sau will, to, have) thì dùng <b>be able to</b>. Một lần cụ thể trong quá khứ đã xoay xở làm được thì dùng <b>was/were able to</b>, không dùng could.",
  [["I can cook simple dishes.","Tôi nấu được vài món đơn giản."],["She could swim when she was five.","Cô ấy biết bơi từ hồi năm tuổi."],["You'll be able to see the sea from your room.","Từ phòng bạn sẽ nhìn thấy biển."],["The bus was late, but we were able to catch the train.","Xe buýt đến trễ nhưng chúng tôi vẫn kịp chuyến tàu."]]),
 mis:[["I can to swim.","I can swim.","Sau can không có to."],["She cans drive.","She can drive.","can không thêm s."],["I will can help you.","I will be able to help you.","Không đặt hai động từ khuyết thiếu liền nhau."]],
 qs:[
  G("My sister ___ swim when she was only four.",["could","can","is able to"],"Khả năng trong quá khứ (when she was only four): could."),
  G("Sorry, I ___ hear you very well. The line is really bad.",["can't","don't can","am not able"],"Phủ định của can là can't. “am not able” còn thiếu to."),
  G("After this course, you will ___ speak more confidently.",["be able to","can","able to"],"Sau will dùng be able to."),
  G("The door was locked, but we ___ get in through the window.",["were able to","could","can"],"Một lần cụ thể đã làm được trong quá khứ: were able to, không dùng could."),
  G("I haven't ___ sleep well since Monday.",["been able to","could","can"],"Sau haven't cần phân từ hai: been able to."),
  G("I'd love to ___ play the piano.",["be able to","can","could"],"Sau to phải là động từ nguyên mẫu: be able to."),
  S(["My boss","can to speak","three languages."],1,"can speak","Sau can là động từ nguyên mẫu không to."),
  S(["My father","cans fix","almost anything."],1,"can fix","can giữ nguyên với mọi chủ ngữ, không thêm s."),
  S(["When I was a child,","I can climb","that tree easily."],1,"I could climb","Chuyện hồi nhỏ: could."),
  R("Can you drive?",["No, I can't, but I'm learning.","No, I don't can.","Yes, I can to drive."],"Trả lời bằng chính can / can't, và không có to phía sau."),
  R("Will you be able to join us on Saturday?",["I'm afraid I won't be able to. I have to work.","I'm afraid I won't can. I have to work.","No, I couldn't. I have to work."],"Câu hỏi nói về tương lai: won't be able to."),
  R("Could you answer all the questions in the interview?",["Most of them. I was able to explain my experience clearly.","Yes, I can answered all of them.","Yes, I could to answer all of them."],"Một lần cụ thể làm được: was able to. Sau can, could không có to hay quá khứ.")
 ]},
{id:"permission", e:"🙋", name:"Xin phép và nhờ vả", sub:"can, could, may và cách nói lịch sự",
 card:C("Càng trang trọng càng nên mềm","Xin phép: <b>Can I…?</b> (thân mật), <b>Could I…?</b> (lịch sự), <b>May I…?</b> (trang trọng). Nhờ người khác: <b>Can you…?</b> hoặc <b>Could you…?</b>, không dùng May you. Sau <b>Would you mind</b> là V-ing, trả lời “Not at all” nghĩa là bạn cứ tự nhiên.",
  [["Can I sit here?","Mình ngồi đây được không?"],["Could you speak more slowly, please?","Bạn nói chậm lại giúp mình được không?"],["May I ask your name?","Tôi xin phép hỏi tên anh chị được không?"],["Would you mind waiting a moment?","Phiền bạn đợi một lát được không?"]]),
 mis:[["May you help me?","Could you help me?","May chỉ dùng để xin phép cho mình (May I)."],["Would you mind to help me?","Would you mind helping me?","Sau mind là V-ing."],["Yes, you could.","Yes, of course.","Khi cho phép thì dùng can hoặc may, không dùng could."]],
 qs:[
  G("___ I borrow your charger, please?",["May","Will","Would"],"Xin phép một cách lịch sự: May I…?"),
  G("___ you open the window, please? It's hot in here.",["Could","May","Must"],"Nhờ người khác: Could you…? Không nói May you."),
  G("Excuse me, could I ___ your pen for a second?",["use","to use","using"],"Sau could là động từ nguyên mẫu không to."),
  G("Would you mind ___ the door? My hands are full.",["opening","open","to open"],"Would you mind + V-ing."),
  G("Students ___ use phones during the exam. It's against the rules.",["aren't allowed to","don't have to","might not"],"Bị cấm, không được phép: aren't allowed to."),
  G("Would you mind if I ___ early today?",["left","leaving","to leave"],"Would you mind if I + động từ quá khứ (ý vẫn là hiện tại)."),
  S(["May you","help me","with this box?"],0,"Could you","Nhờ người khác thì dùng Could you hoặc Can you."),
  S(["Can I","to pay","by card?"],1,"pay","Sau can không có to."),
  S(["Could you please","sending me","the address?"],1,"send me","Sau Could you là động từ nguyên mẫu."),
  R("Would you mind if I sat here?",["Not at all. Go ahead.","Yes, I'd love to.","No, you may sit not."],"Đồng ý thì nói “Not at all” (không phiền gì cả). “Yes” nghe như bạn thấy phiền."),
  R("Could I use your phone for a minute?",["Sure, here you are.","Yes, you could.","No, you mustn't to."],"Đồng ý: Sure, here you are. Không trả lời “you could” khi cho phép."),
  R("Bạn muốn xin sếp về sớm một chút. Câu nào phù hợp nhất?",["Could I possibly leave a bit early today?","I leave early today, OK?","You must let me leave early today."],"Could I possibly…? là cách xin phép mềm và lịch sự.")
 ]},
{id:"obligation", e:"📋", name:"Bắt buộc và không cần", sub:"must, have to, need to; mustn't và don't have to",
 card:C("Cấm làm khác với không cần làm","<b>must</b> và <b>have to</b> đều là phải làm; must hay là ý người nói, have to hay là quy định bên ngoài. Quá khứ của cả hai là <b>had to</b>. <b>mustn't</b> là CẤM, còn <b>don't have to</b> hoặc <b>don't need to</b> là KHÔNG CẦN, làm hay không tuỳ bạn.",
  [["I have to start work at eight.","Tôi phải vào làm lúc tám giờ."],["You mustn't park here.","Bạn không được đỗ xe ở đây."],["You don't have to pay now.","Bạn chưa cần trả tiền ngay."],["We had to wait for an hour.","Chúng tôi đã phải đợi một tiếng."]]),
 mis:[["You must to go.","You must go.","Sau must không có to."],["You mustn't come if you're busy.","You don't have to come if you're busy.","Không bắt buộc thì không dùng mustn't."],["Yesterday I must work.","Yesterday I had to work.","must không có dạng quá khứ."]],
 qs:[
  G("Tomorrow is Sunday, so I ___ get up early.",["don't have to","mustn't","don't must"],"Không cần dậy sớm: don't have to."),
  G("You ___ smoke here. This is a gas station.",["mustn't","don't have to","don't need to"],"Cấm hút thuốc ở trạm xăng: mustn't."),
  G("She ___ wear a uniform at her new job.",["has to","have to","musts"],"Chủ ngữ she: has to. must không thêm s."),
  G("I ___ work last Saturday, so I missed the party.",["had to","must","have to"],"Quá khứ (last Saturday): had to."),
  G("___ you have to work on weekends?",["Do","Must","Are"],"Câu hỏi với have to mượn do/does: Do you have to…?"),
  G("Entry is free. You ___ pay anything.",["don't need to","mustn't","needn't to"],"Miễn phí nên không cần trả: don't need to. needn't không đi với to."),
  S(["All visitors","must to show","their ID cards."],1,"must show","Sau must là động từ nguyên mẫu không to."),
  S(["He","don't have to","come in today."],1,"doesn't have to","Chủ ngữ he: doesn't have to."),
  S(["It's a secret, so","you don't have to","tell anyone."],1,"you mustn't","Bí mật thì không được nói: mustn't."),
  R("Do I need to bring my laptop?",["No, you don't have to. There are computers in the room.","No, you mustn't. It's up to you.","Yes, you need bring it."],"Tuỳ bạn, không bắt buộc: don't have to. need làm động từ thường phải có to."),
  R("Why didn't you come to dinner last night?",["Sorry, I had to finish a report.","Sorry, I must finish a report.","Sorry, I have to finished a report."],"Chuyện tối qua: had to."),
  R("What's the rule about food in the library?",["You mustn't eat inside.","You don't have to eat inside.","You mustn't to eat inside."],"Quy định cấm: mustn't + động từ nguyên mẫu.")
 ]},
{id:"advice", e:"💡", name:"Lời khuyên", sub:"should, ought to, had better",
 card:C("Khuyên nhẹ hay cảnh báo","<b>should</b> là lời khuyên thông thường. <b>ought to</b> nghĩa tương tự, nhớ có to. <b>had better</b> (’d better) mạnh hơn, ý là không làm thì có chuyện; sau nó là động từ nguyên mẫu không to, phủ định là <b>had better not</b>.",
  [["You should drink more water.","Bạn nên uống nhiều nước hơn."],["You ought to call your parents.","Bạn nên gọi cho bố mẹ."],["We'd better hurry, or we'll be late.","Mình nhanh lên thôi, không là trễ."],["You'd better not tell him.","Tốt nhất là đừng nói với anh ấy."]]),
 mis:[["You should to rest.","You should rest.","Sau should không có to."],["You had better to go.","You had better go.","had better đi với động từ nguyên mẫu không to."],["You don't should worry.","You shouldn't worry.","Phủ định là shouldn't, không mượn do."]],
 qs:[
  G("You look exhausted. You ___ go to bed early.",["should","shouldn't","ought"],"Khuyên đi ngủ sớm: should. ought phải có to."),
  G("You ___ drink so much coffee. It's bad for your sleep.",["shouldn't","should","ought to"],"Có hại cho giấc ngủ nên khuyên đừng: shouldn't."),
  G("You ought ___ a doctor about that cough.",["to see","see","seeing"],"ought to + động từ nguyên mẫu."),
  G("We'd better ___ now, or we'll miss the bus.",["leave","to leave","leaving"],"had better + động từ nguyên mẫu không to."),
  G("You'd better ___ late again. The manager is already upset.",["not be","don't be","not to be"],"Phủ định: had better not + động từ."),
  G("What ___ I wear to a job interview?",["should","ought","had better"],"Xin lời khuyên: What should I…?"),
  S(["You","should to","back up your files."],1,"should","Sau should không có to."),
  S(["It's cold outside.","You had better","to take a jacket."],2,"take a jacket.","had better không đi với to."),
  S(["You","don't should","skip breakfast."],1,"shouldn't","Phủ định của should là shouldn't."),
  R("I've had a headache all day.",["You should get some rest and drink some water.","You had better to get some rest.","You should getting some rest."],"should + động từ nguyên mẫu."),
  R("Should I email the client now?",["Yes, you should. They're waiting for an answer.","Yes, you should to. They're waiting.","No, you don't should. They're waiting."],"Trả lời ngắn: Yes, you should / No, you shouldn't."),
  R("I want to improve my listening. Any advice?",["You should listen to a little English every day.","You must to listen to English every day.","You ought listen to English every day."],"Đưa lời khuyên bằng should. must không có to, còn ought phải có to.")
 ]},
{id:"maybe", e:"🤔", name:"Đoán chuyện hiện tại", sub:"may, might, could, must, can't",
 card:C("Chắc đến đâu dùng từ đó","<b>must be</b>: gần như chắc là vậy. <b>may, might, could be</b>: có thể, chưa chắc. <b>can't be</b>: chắc chắn không phải. Khi đoán, phủ định của must là <b>can't</b>, không phải mustn't.",
  [["You've walked all day. You must be tired.","Bạn đi bộ cả ngày rồi, chắc mệt lắm."],["She might be at lunch.","Có thể cô ấy đang đi ăn trưa."],["It could be true.","Chuyện đó có thể đúng."],["That can't be right.","Không thể nào đúng được."]]),
 mis:[["He maybe come.","He may come.","maybe là trạng từ (Maybe he will come), còn may là động từ."],["It mustn't be him. He's abroad.","It can't be him. He's abroad.","Đoán “không thể nào” dùng can't."],["She might to know.","She might know.","Sau might không có to."]],
 qs:[
  G("Take an umbrella. It ___ rain later.",["might","must","can't"],"Chỉ là khả năng: might."),
  G("She's been working for twelve hours. She ___ be exhausted.",["must","can't","mustn't"],"Có căn cứ rõ, gần như chắc: must."),
  G("That ___ be Minh over there. He's in Japan this week.",["can't","must","should"],"Minh đang ở Nhật nên không thể là Minh: can't."),
  G("I'm not sure where Lan is. She ___ be in the meeting room.",["might","must","can't"],"I'm not sure cho thấy chỉ là phỏng đoán: might."),
  G("You've just had a huge lunch. You ___ be hungry already!",["can't","must","should"],"Vừa ăn no, không thể đói: can't."),
  G("I'm not certain, but the package ___ arrive today.",["may","must","can't"],"Chưa chắc: may."),
  S(["I think","he might to know","the answer."],1,"he might know","Sau might là động từ nguyên mẫu không to."),
  S(["Nobody is answering the door, so","they can","be out."],1,"they must","Suy đoán gần như chắc: must. can không dùng để đoán một việc cụ thể đang diễn ra."),
  S(["I'm not sure, but","she maybe","come tomorrow."],1,"she may","maybe không thay được động từ may."),
  R("Someone's at the door. Who do you think it is?",["It might be the delivery driver. I ordered something.","It can to be the delivery driver.","It must is the delivery driver."],"might be: có thể là."),
  R("Is this Nam's bag?",["It can't be. His bag is black and this one is red.","It must be. His bag is black and this one is red.","It can't to be. His bag is black."],"Khác màu nên chắc chắn không phải: can't be."),
  R("I've been on a plane all night.",["You must be really tired.","You can't be really tired.","You must to be really tired."],"Bay cả đêm thì chắc là mệt: must be.")
 ]},
{id:"pastguess", e:"🔍", name:"Đoán chuyện đã qua", sub:"must have, might have, can't have",
 card:C("Thêm have + phân từ hai","Đoán về quá khứ: <b>must have done</b> (chắc là đã), <b>might have done</b> (có thể đã), <b>can't have done</b> (không thể nào đã). Sau động từ khuyết thiếu luôn là <b>have</b>, không chia thành has.",
  [["You must have been very happy.","Chắc lúc đó bạn vui lắm."],["He might have missed the bus.","Có thể anh ấy lỡ xe buýt."],["She can't have finished already.","Không thể nào cô ấy đã làm xong rồi được."],["They may have changed the time.","Có thể họ đã đổi giờ."]]),
 mis:[["He must has left.","He must have left.","Sau must là have, không chia has."],["She might have go.","She might have gone.","Sau have là phân từ hai."],["It must rain last night.","It must have rained last night.","Đoán chuyện đã qua phải có have."]],
 qs:[
  G("The streets are all wet. It ___ last night.",["must have rained","can't have rained","must rain"],"Đường ướt là bằng chứng rõ: must have rained."),
  G("She ___ the email. I haven't sent it yet!",["can't have seen","must have seen","can't see have"],"Chưa gửi thì không thể đã thấy: can't have seen."),
  G("I can't find my wallet. I ___ it in the taxi, but I'm not sure.",["might have left","must have left","can't have left"],"Không chắc: might have left."),
  G("They're not answering. They might have ___ asleep.",["fallen","fell","fall"],"might have + phân từ hai: fallen."),
  G("You ___ Hoa yesterday. She was in Singapore all week.",["can't have seen","must have seen","might have seen"],"Hoa ở Singapore nên bạn không thể gặp: can't have seen."),
  G("His car is gone and so is his coat. He ___ home.",["must have gone","can't have gone","must go"],"Dấu hiệu rõ là đã về: must have gone."),
  S(["She","must has","forgotten our meeting."],1,"must have","Sau must luôn là have."),
  S(["I'm not sure, but","he might have","miss the train."],2,"missed the train.","might have + phân từ hai: missed."),
  S(["They","can't have finish","the whole job already."],1,"can't have finished","Sau have dùng phân từ hai: finished."),
  R("Linh got the highest score in the class.",["She must have studied really hard.","She can't have studied at all.","She must studied really hard."],"Điểm cao nhất thì chắc đã học rất chăm: must have studied."),
  R("Why didn't Tom come to the party?",["I'm not sure. He might have been busy.","I'm not sure. He might has been busy.","I'm not sure. He can have been busy."],"Phỏng đoán chuyện đã qua: might have been."),
  R("Oh no, my keys aren't in my bag!",["You might have left them at the office.","You might leave them at the office this morning.","You must to have left them at the office."],"might have left: có thể bạn đã để quên.")
 ]},
{id:"regret", e:"😅", name:"Tiếc nuối và trách móc", sub:"should have, could have",
 card:C("Chuyện lẽ ra đã khác","<b>should have done</b>: lẽ ra nên làm mà không làm. <b>shouldn't have done</b>: lẽ ra không nên mà đã làm. <b>could have done</b>: đã có thể làm (hoặc suýt xảy ra) nhưng không. Khi nói nhanh nghe như “should’ve”, nhưng không bao giờ viết “should of”.",
  [["I should have left earlier.","Lẽ ra tôi nên đi sớm hơn."],["You shouldn't have said that.","Lẽ ra bạn không nên nói thế."],["We could have won.","Chúng ta đã có thể thắng."],["You could have told me!","Lẽ ra bạn phải nói với mình chứ!"]]),
 mis:[["I should of called.","I should have called.","’ve nghe giống of nhưng viết đúng là have."],["You should told me.","You should have told me.","Không được bỏ have."],["I should study harder last year.","I should have studied harder last year.","Tiếc chuyện đã qua phải dùng should have."]],
 qs:[
  G("I'm so tired today. I ___ to bed earlier last night.",["should have gone","must have gone","should go"],"Tiếc vì tối qua thức khuya: should have gone."),
  G("Why didn't you say you were coming? You ___ me!",["should have told","shouldn't have told","must have told"],"Trách vì đã không báo: should have told."),
  G("I ___ so much at lunch. Now I feel sick.",["shouldn't have eaten","should have eaten","don't have to eat"],"Lỡ ăn quá nhiều: shouldn't have eaten."),
  G("Luckily you're fine, but that was dangerous. You ___ hurt yourself.",["could have","should have","must have"],"Suýt bị thương nhưng không sao: could have."),
  G("We should have ___ a taxi. We'd be there by now.",["taken","took","take"],"should have + phân từ hai: taken."),
  G("He ___ helped us, but he just sat there and watched.",["could have","must have","can't have"],"Có thể giúp mà không giúp: could have."),
  S(["I","should of","called you."],1,"should have","Viết đúng là should have."),
  S(["You","should have ask","me first."],1,"should have asked","should have + phân từ hai."),
  S(["I forgot her birthday.","I should remembered","it."],1,"I should have remembered","Thiếu have: should have remembered."),
  R("I didn't save the file and I lost everything.",["Oh no. You should have saved it more often.","Oh no. You should save it yesterday.","Oh no. You must have saved it more often."],"Chuyện đã rồi, lẽ ra nên lưu: should have saved."),
  R("Sorry I'm late. The traffic was terrible.",["You could have sent me a message.","You could sent me a message.","You can have sent me a message."],"Trách nhẹ “lẽ ra bạn nhắn được mà”: could have sent."),
  R("Here, I bought you some flowers.",["Oh, you shouldn't have! They're lovely.","Oh, you shouldn't buy! They're lovely.","Oh, you should have not! They're lovely."],"“You shouldn't have!” là câu cảm ơn khi được tặng quà: bạn bày vẽ quá.")
 ]},
{id:"work", e:"💼", name:"Khuyết thiếu nơi công sở", sub:"Email và họp hành: would you mind, could you possibly",
 card:C("Nhờ việc cho khéo","Thay vì ra lệnh, hãy dùng <b>Could you (possibly)…?</b>, <b>Would you mind + V-ing?</b>, <b>Would it be possible to…?</b> hoặc <b>I was wondering if you could…</b>. Từ chối thì mở đầu bằng <b>I'm afraid…</b>. <b>You must</b> nói với khách hay đồng nghiệp nghe rất gắt.",
  [["Could you possibly send it today?","Liệu bạn gửi trong hôm nay được không?"],["Would you mind sharing your screen?","Phiền bạn chia sẻ màn hình được không?"],["I was wondering if you could help me.","Mình đang định hỏi xem bạn giúp mình được không."],["I'm afraid I can't make it on Friday.","Rất tiếc là thứ Sáu mình không tham dự được."]]),
 mis:[["Would you mind to check this?","Would you mind checking this?","Sau mind là V-ing."],["You must send me the file.","Could you send me the file, please?","Câu với must nghe như mệnh lệnh."],["Yes, I'd be happy to. (đáp Would you mind…?)","Not at all. I'd be happy to.","Yes ở đây dễ bị hiểu là có phiền."]],
 qs:[
  G("Would you mind ___ me the report by Friday?",["sending","send","to send"],"Would you mind + V-ing."),
  G("___ you possibly move the meeting to 3 p.m.?",["Could","May","Must"],"Nhờ lịch sự: Could you possibly…?"),
  G("I was wondering if you ___ help me with this.",["could","could to","to can"],"I was wondering if you could + động từ."),
  G("Would it be possible ___ the deadline by two days?",["to extend","extending","extend"],"Would it be possible to + động từ."),
  G("I'm afraid I won't ___ attend tomorrow's meeting.",["be able to","can","able to"],"Sau won't dùng be able to."),
  G("___ I suggest another option?",["May","Am","Would"],"Xin phép góp ý trong cuộc họp: May I…?"),
  S(["Could you possibly","to check","these figures?"],1,"check","Sau Could you possibly là động từ nguyên mẫu không to."),
  S(["Would you mind","to wait","a few minutes?"],1,"waiting","mind đi với V-ing."),
  S(["Please let me know","if you could to","join the call."],1,"if you could","Sau could không có to."),
  R("Bạn viết email nhắc khách thanh toán trước thứ Sáu. Câu nào phù hợp nhất?",["Could you please send the payment by Friday?","You must send us the money by Friday.","Would you mind to send the payment by Friday?"],"Could you please…? vừa rõ việc vừa lịch sự."),
  R("Would you mind taking notes today?",["Not at all. I'd be happy to.","Yes, I'd be happy to.","No, I wouldn't to."],"Đồng ý với Would you mind: Not at all."),
  R("Bạn muốn chen vào góp ý trong cuộc họp. Câu nào phù hợp nhất?",["Sorry to interrupt, but could I add something?","Stop. I must talk now.","Sorry, may I to add something?"],"Xin lỗi trước rồi dùng could I: lịch sự và tự nhiên.")
 ]}
];

const cap = s => s.charAt(0).toUpperCase()+s.slice(1);
const full = x => x.t==="r" ? x.o[0] : cap((x.t==="s" ? x.p.map((t,i)=>i===x.bad?x.fix:t).join(" ") : x.q.replace("___",x.o[0])).replace(/\s+/g," ").trim());
const ans = x => x.t==="s" ? x.p[x.bad] : x.o[0];
const fixText = x => x.t==="s" ? `“${x.p[x.bad]}” → “${x.fix}”` : "";
const MODE = {g:"Chọn động từ đúng",s:"Tìm chỗ sai",r:"Chọn câu đáp hợp nhất"};
const say = t => `<button class="btn icon sm" data-say="${esc(t)}" aria-label="Nghe">${A.ic("speaker")}</button>`;
const best = id => ((A.state.flags.modals||{})[id]);
const BASE = "/practice/modals";
const TITLE = "Động từ khuyết thiếu: can, must, should…";

route(/^\/practice\/modals$/, ()=>{
  const v=view();
  const done=UNITS.filter(u=>best(u.id)!=null).length;
  v.innerHTML=`<div class="md">${A.backLink("/train","Luyện tập")}<div class="eyebrow">Bài học và luyện tập</div><h1 class="display">${esc(TITLE)}</h1><p class="sub">8 bài về cách nói khả năng, xin phép, bắt buộc, khuyên nhủ và phỏng đoán. Đọc quy tắc, nghe ví dụ rồi làm 12 câu. Bạn đã làm ${done}/${UNITS.length} bài.</p>
    <div class="dr-list">${UNITS.map(u=>{ const b=best(u.id); return `<a class="dr-row" href="#${BASE}/${u.id}"><span class="e">${u.e}</span><span class="t"><b>${esc(u.name)}</b><span>${esc(u.sub)}</span></span><span class="dr-best ${b==null?"none":""}">${b==null?"Chưa làm":"Tốt nhất "+b+"/"+u.qs.length}</span></a>`; }).join("")}</div></div>`;
});

route(/^\/practice\/modals\/(\w+)$/, id=>{
  const v=view(); const u=UNITS.find(x=>x.id===id);
  if(!u){ v.innerHTML=`${A.backLink(BASE,TITLE)}<p class="sub">Không tìm thấy bài này.</p>`; return; }
  const back=A.backLink(BASE,TITLE);
  const top=()=>window.scrollTo({top:0,behavior:"instant"});

  const lesson=()=>{
    const c=u.card;
    v.innerHTML=`<div class="md">${back}<div class="eyebrow">Bài học</div><h1 class="display">${esc(u.name)}</h1>
      <div class="md-card"><h3>${esc(c.h)}</h3><p>${c.vi}</p>${c.ex.map(([en,vi])=>`<div class="md-ex">${say(en)}<div><b>${esc(en)}</b><span>${esc(vi)}</span></div></div>`).join("")}</div>
      <div class="md-card"><h3>Lỗi người Việt hay mắc</h3>${u.mis.map(([no,yes,note])=>`<div class="md-mis"><s>${esc(no)}</s><br><b>${esc(yes)}</b><span>${esc(note)}</span></div>`).join("")}</div>
      <div class="dr-acts"><button class="btn primary lg" id="mdGo">Làm ${u.qs.length} câu</button></div></div>`;
    $("#mdGo",v).onclick=quiz;
  };

  const quiz=()=>{
    const qs=A.shuffle(u.qs.slice()); let i=0, score=0; const missed=[];
    const show=()=>{
      const x=qs[i], spot=x.t==="s";
      /* phần câu "tìm chỗ sai" giữ thứ tự trong câu, còn lại xáo trộn */
      const opts = spot ? x.p.map((t,k)=>[String(k),t]) : A.shuffle(x.o.slice()).map(o=>[o,o]);
      const right = spot ? String(x.bad) : x.o[0];
      v.innerHTML=`<div class="md">${back}<div class="dr-top"><div class="dr-bar"><i style="width:${i/qs.length*100}%"></i></div><div class="dr-n">${i+1}/${qs.length}</div></div><div class="dr-q"><div class="dr-mode">${MODE[x.t]}</div><div class="md-q">${esc(spot?x.p.join(" "):x.q)}</div></div><div class="dr-opts">${opts.map(([val,text])=>`<button class="opt" data-o="${esc(val)}">${esc(text)}</button>`).join("")}</div><div id="mdFb" aria-live="polite"></div></div>`;
      top();
      $$(".opt",v).forEach(b=>b.onclick=()=>{
        const ok=b.dataset.o===right;
        $$(".opt",v).forEach(o=>{ o.disabled=true; if(o.dataset.o===right) o.classList.add("right"); });
        if(ok) score++; else { b.classList.add("wrong"); missed.push({x,picked:b.textContent}); }
        try{ Fun.sfx(ok?"right":"wrong"); }catch(e){}
        const s=full(x);
        $("#mdFb",v).innerHTML=`<div class="md-why"><b class="${ok?"ok":"no"}">${ok?"Đúng rồi!":"Chưa đúng."}</b>${spot?`<div>Sửa: ${esc(fixText(x))}</div>`:""}<div>${esc(x.why)}</div><div class="md-ex">${say(s)}<div><b>${esc(s)}</b></div></div></div>
          <div class="dr-acts"><button class="btn primary" id="mdNx">${i+1<qs.length?"Câu tiếp":"Xem kết quả"}</button></div>`;
        const nx=$("#mdNx",v); nx.onclick=()=>{ i++; i<qs.length?show():end(); };
        nx.scrollIntoView({behavior:"smooth",block:"nearest"});
      });
    };

    const end=()=>{
      const f=A.state.flags; f.modals=f.modals||{}; const prev=f.modals[u.id]; const isBest=prev==null||score>prev; if(isBest) f.modals[u.id]=score;
      const n=qs.length, xp=5+score;
      A.addXP(xp); A.save();
      if(score>=n*.8){ try{ A.confetti(); Fun.sfx("level"); }catch(e){} }
      const msg=score===n?"Trọn điểm, quá đỉnh!":score>=n*.8?"Rất tốt!":score>=n*.5?"Khá ổn, làm thêm một lượt nữa nhé.":"Chưa chắc lắm, đọc lại quy tắc rồi thử lại nhé.";
      const next=UNITS[UNITS.indexOf(u)+1];
      const review=missed.map(({x,picked})=>{
        const s=full(x);
        return `<div><div class="md-ex">${say(s)}<div><b>${esc(s)}</b></div></div><small>Bạn chọn: ${esc(picked)} · ${x.t==="s"?"Sửa: "+esc(fixText(x)):"Đáp án: "+esc(ans(x))}</small>${esc(x.why)}</div>`;
      }).join("");
      v.innerHTML=`<div class="md">${back}<div class="dr-end"><div class="dr-big">${score>=n*.8?"🎉":score>=n*.5?"👍":"💪"}</div><div class="dr-score">${score}/${n}</div><p class="sub">${msg}${isBest&&prev!=null&&score>prev?" Kỷ lục mới của bài này.":""}</p><p class="muted small">+${xp} XP</p>
        ${missed.length?`<h3 style="text-align:left;margin:18px 0 0">Xem lại câu sai (${missed.length})</h3><div class="md-rv">${review}</div>`:`<p class="muted">Không sai câu nào.</p>`}
        <div class="dr-acts">${next?`<a class="btn primary" href="#${BASE}/${next.id}">Bài tiếp: ${esc(next.name)}</a>`:""}<button class="btn" id="mdAgain">Làm lại bài này</button><button class="btn" id="mdRead">Đọc lại quy tắc</button><a class="btn" href="#${BASE}">Chọn bài khác</a></div></div></div>`;
      top();
      $("#mdAgain",v).onclick=quiz;
      $("#mdRead",v).onclick=()=>{ lesson(); top(); };
    };
    show();
  };
  lesson();
});
})();
