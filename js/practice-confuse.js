/* Cacao English — Từ dễ nhầm.
   8 bộ, mỗi bộ 5 cặp/nhóm từ (giải thích + 2 ví dụ) và 12 câu điền từ.
   P(cặp từ, giải thích, ví dụ 1, nghĩa 1, ví dụ 2, nghĩa 2)
   G(câu có ___, [ĐÚNG, sai, sai…], giải thích)  (app tự xáo thứ tự) */
(function(){
const A = window.App; if (!A) return;
const {route,view,$,$$,esc} = A;
if (!document.querySelector('link[href*="css/drill.css"]')){ const l=document.createElement("link"); l.rel="stylesheet"; l.href="css/drill.css"; document.head.appendChild(l); }
if (!document.getElementById("cf-css")){ const s=document.createElement("style"); s.id="cf-css"; s.textContent=`
.cf{padding-bottom:110px}
#cfNx{scroll-margin-bottom:120px}
.cf-card{padding:18px 16px;border-radius:var(--r-lg);border:1px solid var(--stroke);background:var(--surface-hi);margin:12px 0}
.cf-card h3{margin:0 0 6px;font-size:18px}
.cf-card p{margin:0 0 6px;line-height:1.55}
.cf-ex{display:flex;gap:10px;align-items:center;padding:10px 0;border-top:1px solid var(--stroke)}
.cf-ex:last-child{padding-bottom:0}
.cf-ex .btn{flex:0 0 auto;min-width:44px;min-height:44px}
.cf-ex div{min-width:0}.cf-ex b{display:block;font-weight:600;line-height:1.4}.cf-ex span{font-size:13px;color:var(--ink3)}
.cf-q{font-size:20px;font-weight:700;line-height:1.45}
.cf-why{margin-top:14px;padding:14px 16px;border-radius:var(--r-md);border:1px solid var(--stroke);border-left:4px solid var(--accent);background:var(--surface-hi);line-height:1.5}
.cf-why b.ok{color:var(--good)}.cf-why b.no{color:var(--bad)}
.cf-why .cf-ex{border:0;padding:10px 0 0}
.cf-rv{display:grid;gap:10px;text-align:left;margin:10px 0}
.cf-rv>div{padding:12px 14px;border-radius:var(--r-md);border:1px solid var(--stroke);background:var(--surface-hi);line-height:1.5}
.cf-rv .cf-ex{border:0;padding:0 0 6px}
.cf-rv small{display:block;color:var(--ink3)}
`; document.head.appendChild(s); }

const P = (h,vi,e1,v1,e2,v2) => ({h,vi,ex:[[e1,v1],[e2,v2]]});
const G = (q,o,why) => ({q,o,why});

const SETS = [
{id:"everyday", e:"☕", name:"Hằng ngày", sub:"borrow/lend, say/tell, bring/take…",
 pairs:[
  P("borrow / lend","<b>borrow</b> là mượn (nhận vào), <b>lend</b> là cho mượn (đưa ra). Mẫu: borrow something from someone, lend someone something.",
    "Can I borrow your charger?","Mình mượn sạc của bạn được không?","I can lend you my charger.","Mình cho bạn mượn sạc được."),
  P("say / tell","<b>tell</b> đi thẳng với người nghe: tell me. <b>say</b> đi với lời nói, muốn thêm người nghe thì dùng say to me.",
    "She said she was busy.","Cô ấy nói là cô ấy bận.","She told me she was busy.","Cô ấy bảo tôi là cô ấy bận."),
  P("bring / take","<b>bring</b> là mang đến chỗ người nói hoặc người nghe. <b>take</b> là mang từ đây đi chỗ khác.",
    "Please bring your ID when you come here.","Khi đến đây nhớ mang theo căn cước.","Please take this box to the post office.","Mang hộp này ra bưu điện giúp mình nhé."),
  P("hear / listen","<b>hear</b> là nghe thấy, âm thanh tự đến tai. <b>listen (to)</b> là chủ động lắng nghe.",
    "I heard a strange noise.","Mình nghe thấy một tiếng động lạ.","I listen to music at work.","Mình nghe nhạc khi làm việc."),
  P("look / see / watch","<b>see</b> là nhìn thấy. <b>look (at)</b> là chủ động nhìn vào. <b>watch</b> là xem, theo dõi thứ đang chuyển động hoặc diễn ra.",
    "Look at this chart.","Hãy nhìn biểu đồ này.","While we were watching the match, we saw some old friends.","Đang xem trận đấu thì chúng tôi thấy vài người bạn cũ.")
 ],
 qs:[
  G("Can I ___ your pen for a minute?",["borrow","lend"],"Người nói muốn mượn về dùng nên là borrow."),
  G("Can you ___ me your umbrella until tomorrow?",["lend","borrow"],"lend someone something: cho ai mượn cái gì."),
  G("My sister often ___ me money when I'm short.",["lends","borrows"],"Chị đưa tiền cho mình mượn: lends me money."),
  G("She ___ me that the meeting was cancelled.",["told","said"],"Ngay sau động từ là người nghe (me) nên dùng tell."),
  G("He ___ goodbye and left the office.",["said","told"],"Cụm cố định: say goodbye."),
  G("Please ___ these documents to the bank on your way home.",["take","bring"],"Mang từ đây đến một nơi khác: take."),
  G("You're coming to my house tonight, right? Don't forget to ___ your laptop.",["bring","take"],"Mang đến chỗ người nói (my house): bring."),
  G("Sorry, the line is bad. I can't ___ you very well.",["hear","listen"],"Không nghe thấy rõ: hear. Listen phải có to khi có tân ngữ theo sau."),
  G("I like to ___ to podcasts on the bus.",["listen","hear"],"Cụm listen to: chủ động nghe."),
  G("___ at this photo. Isn't it beautiful?",["Look","See","Watch"],"Chỉ look đi với at."),
  G("We stayed up late to ___ the football match on TV.",["watch","look"],"Theo dõi trận đấu đang diễn ra: watch."),
  G("From my window I can ___ the mountains in the distance.",["see","look"],"Nhìn thấy: see. Look cần at mới đi với danh từ.")
 ]},
{id:"work", e:"💼", name:"Công việc", sub:"affect/effect, advice/advise…",
 pairs:[
  P("affect / effect","<b>affect</b> thường là động từ: ảnh hưởng đến. <b>effect</b> thường là danh từ: tác động, kết quả.",
    "Rain affects our sales.","Trời mưa ảnh hưởng đến doanh số.","The discount had a big effect.","Đợt giảm giá có tác động lớn."),
  P("advice / advise","<b>advice</b> (đuôi /s/) là danh từ không đếm được: lời khuyên. <b>advise</b> (đuôi /z/) là động từ: khuyên.",
    "Thank you for your advice.","Cảm ơn lời khuyên của bạn.","I advise you to book early.","Tôi khuyên bạn nên đặt sớm."),
  P("accept / except","<b>accept</b> là chấp nhận, nhận. <b>except</b> là ngoại trừ.",
    "We accept credit cards.","Chúng tôi nhận thẻ tín dụng.","Everyone is here except Lan.","Mọi người có mặt đủ, trừ Lan."),
  P("ensure / insure","<b>ensure</b> là đảm bảo điều gì xảy ra. <b>insure</b> là mua bảo hiểm. (Tiếng Anh Mỹ đôi khi dùng insure như ensure, nhưng viết email thì nên tách rõ.)",
    "Please ensure the door is locked.","Hãy đảm bảo cửa đã khoá.","We insure all our equipment.","Chúng tôi mua bảo hiểm cho toàn bộ thiết bị."),
  P("principal / principle","<b>principal</b>: chính, chủ yếu; hoặc hiệu trưởng. <b>principle</b>: nguyên tắc.",
    "Price is our principal concern.","Giá là mối quan tâm chính của chúng tôi.","Honesty is an important principle.","Trung thực là một nguyên tắc quan trọng.")
 ],
 qs:[
  G("The new tax will ___ our prices.",["affect","effect"],"Cần động từ sau will: affect (ảnh hưởng đến)."),
  G("The new campaign had a positive ___ on sales.",["effect","affect"],"Sau a positive cần danh từ: effect on."),
  G("Can you give me some ___ about this contract?",["advice","advise"],"Sau some cần danh từ: advice."),
  G("I ___ you to check the figures again.",["advise","advice"],"Chỗ trống là động từ: advise someone to do something."),
  G("We are happy to ___ your offer.",["accept","except"],"accept an offer: chấp nhận đề nghị."),
  G("The showroom is open every day ___ Sunday.",["except","accept"],"Ngoại trừ Chủ nhật: except."),
  G("Everyone joined the meeting ___ Nam, who was sick.",["except","accept"],"Trừ Nam: except."),
  G("We check every order twice to ___ quality.",["ensure","insure"],"Đảm bảo chất lượng: ensure."),
  G("We should ___ these cameras against theft and fire.",["insure","ensure"],"Mua bảo hiểm chống trộm, cháy: insure something against."),
  G("The ___ reason for the delay was the weather.",["principal","principle"],"Lý do chính: tính từ principal."),
  G("I never accept gifts from suppliers. It's a matter of ___.",["principle","principal"],"a matter of principle: chuyện nguyên tắc."),
  G("Lack of sleep can ___ your work.",["affect","effect"],"Sau can cần động từ mang nghĩa ảnh hưởng: affect.")
 ]},
{id:"adjectives", e:"🎨", name:"Tính từ", sub:"bored/boring, sensible/sensitive…",
 pairs:[
  P("bored / boring","Đuôi <b>-ed</b> là cảm thấy chán. Đuôi <b>-ing</b> là thứ gây chán.",
    "I'm bored.","Mình đang chán.","This film is boring.","Phim này chán."),
  P("interested / interesting","<b>interested (in)</b>: người thấy hứng thú. <b>interesting</b>: điều thú vị.",
    "I'm interested in this job.","Tôi quan tâm đến công việc này.","It's an interesting job.","Đó là một công việc thú vị."),
  P("economic / economical","<b>economic</b>: thuộc về kinh tế. <b>economical</b>: tiết kiệm, đỡ tốn.",
    "The government has a new economic plan.","Chính phủ có kế hoạch kinh tế mới.","This printer is very economical.","Máy in này rất tiết kiệm."),
  P("sensible / sensitive","<b>sensible</b>: biết điều, hợp lý. <b>sensitive</b>: nhạy cảm.",
    "That's a sensible decision.","Đó là một quyết định hợp lý.","The sensor is very sensitive.","Cảm biến này rất nhạy."),
  P("alone / lonely","<b>alone</b>: một mình (chỉ tình trạng). <b>lonely</b>: cô đơn (cảm giác). alone không đứng trước danh từ.",
    "I like working alone.","Mình thích làm việc một mình.","He was lonely in the new city.","Anh ấy thấy cô đơn ở thành phố mới.")
 ],
 qs:[
  G("The meeting was so long and ___ that I nearly fell asleep.",["boring","bored"],"Cuộc họp gây chán: boring."),
  G("The children were ___ because they had nothing to do.",["bored","boring"],"Bọn trẻ cảm thấy chán vì không có gì làm: bored."),
  G("She is very ___ in photography.",["interested","interesting"],"be interested in: quan tâm, thích."),
  G("That documentary about whales was really ___. I learned a lot.",["interesting","interested"],"Bộ phim tài liệu gây hứng thú: interesting."),
  G("This car is very ___. It uses very little petrol.",["economical","economic"],"Ít tốn xăng là tiết kiệm: economical."),
  G("The country is going through an ___ crisis.",["economic","economical"],"Khủng hoảng kinh tế: economic crisis."),
  G("It's freezing, so wearing a warm coat is the ___ thing to do.",["sensible","sensitive"],"Việc hợp lý nên làm: sensible."),
  G("My skin is very ___, so I can't use this soap.",["sensitive","sensible"],"Da nhạy cảm: sensitive skin."),
  G("Please don't be so ___. It was only a joke.",["sensitive","sensible"],"Đừng quá nhạy cảm, chỉ là đùa thôi: sensitive."),
  G("My grandmother lives ___, but she has lots of friends and is very happy.",["alone","lonely"],"Sống một mình: live alone."),
  G("It was a ___ life, with no one to talk to.",["lonely","alone"],"Đứng trước danh từ chỉ dùng được lonely."),
  G("I hate waiting at airports. It's so ___.",["boring","bored"],"Việc chờ đợi gây chán: boring.")
 ]},
{id:"verbs", e:"🏃", name:"Động từ", sub:"rise/raise, lie/lay, rob/steal…",
 pairs:[
  P("rise / raise","<b>rise</b> (rose, risen) tự tăng, không có tân ngữ. <b>raise</b> (raised) là nâng cái gì đó lên, phải có tân ngữ.",
    "Prices rose last month.","Tháng trước giá tăng.","We raised our prices.","Chúng tôi đã tăng giá."),
  P("lie / lay","<b>lie</b> (lay, lain) là nằm. <b>lay</b> (laid, laid) là đặt cái gì xuống. Chú ý: lay còn là quá khứ của lie.",
    "I lie down after lunch.","Ăn trưa xong mình nằm nghỉ.","Lay the map on the table.","Trải tấm bản đồ lên bàn."),
  P("remember / remind","<b>remember</b>: tự mình nhớ. <b>remind</b>: nhắc người khác nhớ.",
    "I remember her face.","Tôi nhớ gương mặt cô ấy.","Remind me to send the email.","Nhắc mình gửi email nhé."),
  P("rob / steal","<b>rob</b> + người hoặc nơi bị cướp. <b>steal</b> + đồ vật bị lấy.",
    "Someone robbed the shop.","Có kẻ cướp cửa hàng.","Someone stole my bike.","Ai đó lấy trộm xe đạp của tôi."),
  P("win / beat","<b>win</b> + trận đấu, giải thưởng. <b>beat</b> + đối thủ.",
    "We won the game.","Chúng tôi thắng trận.","We beat the other team.","Chúng tôi đánh bại đội kia.")
 ],
 qs:[
  G("The sun ___ in the east.",["rises","raises"],"Mặt trời tự mọc, không có tân ngữ: rises."),
  G("If you have a question, please ___ your hand.",["raise","rise"],"Có tân ngữ your hand: raise."),
  G("Our shipping costs have ___ sharply this year.",["risen","raised"],"Chi phí tự tăng, không có tân ngữ: have risen."),
  G("I don't feel well. I need to ___ down for a while.",["lie","lay"],"Nằm xuống: lie down."),
  G("Please ___ the baby on the bed gently.",["lay","lie"],"Đặt em bé xuống, có tân ngữ: lay."),
  G("Yesterday I was so tired that I ___ on the sofa all afternoon.",["lay","laid"],"Quá khứ của lie (nằm) là lay. laid là quá khứ của lay (đặt)."),
  G("Please ___ me to call the supplier tomorrow.",["remind","remember"],"Nhắc ai làm gì: remind someone to do something."),
  G("I know that man, but I can't ___ his name.",["remember","remind"],"Tự mình nhớ ra: remember."),
  G("Two men ___ the bank on Friday.",["robbed","stole"],"Cướp một nơi: rob."),
  G("Someone ___ my phone on the bus.",["stole","robbed"],"Đồ vật bị lấy: steal (quá khứ stole)."),
  G("Our team ___ the match 3–1.",["won","beat"],"Thắng trận đấu: win a match."),
  G("Vietnam ___ Thailand 2–0 last night.",["beat","won"],"Sau chỗ trống là đối thủ: beat.")
 ]},
{id:"time", e:"⏳", name:"Thời gian và số lượng", sub:"few/a few, since/for, ago/before…",
 pairs:[
  P("few / a few","Dùng với danh từ đếm được. <b>a few</b>: một vài, đủ dùng. <b>few</b>: rất ít, gần như không.",
    "I have a few questions.","Tôi có vài câu hỏi.","Few people know this.","Rất ít người biết điều này."),
  P("little / a little","Dùng với danh từ không đếm được. <b>a little</b>: một ít. <b>little</b>: quá ít, không đủ.",
    "I speak a little English.","Tôi nói được một chút tiếng Anh.","We have little time.","Chúng ta còn rất ít thời gian."),
  P("during / for","<b>during</b> + sự kiện, giai đoạn (trong lúc nào). <b>for</b> + độ dài thời gian (bao lâu).",
    "He slept during the flight.","Anh ấy ngủ trong chuyến bay.","He slept for three hours.","Anh ấy ngủ ba tiếng."),
  P("since / for","<b>since</b> + mốc bắt đầu (since 2020). <b>for</b> + khoảng thời gian (for five years).",
    "I've been here since Monday.","Tôi ở đây từ thứ Hai.","I've been here for three days.","Tôi ở đây được ba ngày rồi."),
  P("ago / before","<b>ago</b>: cách đây, tính từ hiện tại, đứng sau khoảng thời gian. <b>before</b>: trước một mốc hoặc việc khác.",
    "I joined the company two years ago.","Tôi vào công ty cách đây hai năm.","Call me before you leave.","Gọi mình trước khi bạn đi nhé.")
 ],
 qs:[
  G("I have ___ friends in Da Nang, so I never feel bored there.",["a few","few","a little"],"Có vài người bạn (đủ để vui): a few + danh từ đếm được."),
  G("Very ___ customers came, so we ended the event early.",["few","a few"],"Sau very chỉ dùng few: rất ít."),
  G("There's ___ milk left, so we can still make two cups of coffee.",["a little","little","a few"],"Còn một ít, vẫn đủ dùng: a little."),
  G("We have very ___ time, so please hurry.",["little","a little","few"],"time không đếm được, đi sau very: little."),
  G("Can you wait ___ minutes?",["a few","a little","few"],"Một vài phút: a few minutes."),
  G("My phone rang ___ the meeting.",["during","for","since"],"the meeting là sự kiện: during."),
  G("We waited ___ two hours.",["for","during","since"],"two hours là độ dài thời gian: for."),
  G("I have worked here ___ 2021.",["since","for","during"],"2021 là mốc bắt đầu: since."),
  G("She has lived in Hue ___ ten years.",["for","since","during"],"ten years là khoảng thời gian: for."),
  G("The parcel left our warehouse three days ___, so it should arrive today.",["ago","before"],"Tính từ hôm nay ngược về: ago."),
  G("He told me he had seen the film the week ___.",["before","ago"],"the week before: tuần trước đó (so với một mốc trong quá khứ)."),
  G("Please wash your hands ___ you eat.",["before","ago","during"],"Trước một hành động khác: before.")
 ]},
{id:"spelling", e:"👯", name:"Chính tả sinh đôi", sub:"than/then, lose/loose, its/it's…",
 pairs:[
  P("than / then","<b>than</b>: hơn (so sánh). <b>then</b>: sau đó, lúc đó.",
    "She is taller than me.","Cô ấy cao hơn tôi.","We had lunch and then went back.","Chúng tôi ăn trưa rồi quay lại."),
  P("lose / loose","<b>lose</b> (đọc /luːz/): mất, thua. <b>loose</b> (đọc /luːs/): lỏng, rộng.",
    "Don't lose your ticket.","Đừng làm mất vé.","This shirt is too loose.","Áo này rộng quá."),
  P("quite / quiet","<b>quite</b>: khá. <b>quiet</b>: yên tĩnh.",
    "The book is quite good.","Cuốn sách khá hay.","The library is quiet.","Thư viện yên tĩnh."),
  P("its / it's","<b>its</b>: của nó. <b>it's</b> = it is hoặc it has.",
    "The dog wagged its tail.","Con chó vẫy đuôi.","It's been a long day.","Đúng là một ngày dài."),
  P("your / you're","<b>your</b>: của bạn. <b>you're</b> = you are.",
    "Your order is ready.","Đơn của bạn xong rồi.","You're doing great.","Bạn đang làm tốt lắm.")
 ],
 qs:[
  G("This model is cheaper ___ that one.",["than","then"],"So sánh hơn đi với than."),
  G("Finish the report and ___ send it to me.",["then","than"],"Việc tiếp theo: then (sau đó)."),
  G("I'd rather stay at home ___ go out in this storm.",["than","then"],"Mẫu would rather … than …"),
  G("We can't afford to ___ this customer.",["lose","loose"],"Mất khách hàng: lose."),
  G("This screw is ___. Please tighten it.",["loose","lose"],"Con ốc bị lỏng: loose."),
  G("Please be ___. The baby is sleeping.",["quiet","quite"],"Giữ yên lặng: be quiet."),
  G("The test was ___ difficult.",["quite","quiet"],"Khá khó: quite + tính từ."),
  G("The company has changed ___ logo.",["its","it's"],"Logo của công ty: its."),
  G("___ raining, so take a raincoat.",["It's","Its"],"It is raining, viết tắt là It's."),
  G("The shop looks small, but ___ got everything you need.",["it's","its"],"it has got, viết tắt là it's got."),
  G("Is this ___ bag?",["your","you're"],"Túi của bạn: your."),
  G("___ welcome to join us for lunch.",["You're","Your"],"You are welcome, viết tắt là You're.")
 ]},
{id:"traps", e:"🪤", name:"Bẫy người Việt hay mắc", sub:"make/do, fun/funny, job/work…",
 pairs:[
  P("make / do","<b>make</b>: tạo ra (make a cake, a mistake, a call). <b>do</b>: thực hiện công việc (do homework, the dishes, business). Nên học thuộc theo cụm.",
    "I made a mistake.","Tôi đã mắc lỗi.","I do the housework on Sundays.","Chủ nhật mình làm việc nhà."),
  P("fun / funny","<b>fun</b>: vui, thích thú. <b>funny</b>: buồn cười (đôi khi là kỳ lạ).",
    "The trip was fun.","Chuyến đi vui lắm.","His joke was funny.","Câu đùa của anh ấy buồn cười."),
  P("travel / trip / journey","<b>travel</b>: việc đi lại nói chung, không đếm được. <b>trip</b>: một chuyến đi (cả đi lẫn ở). <b>journey</b>: quãng đường từ nơi này đến nơi kia.",
    "I love travel and food.","Tôi mê du lịch và ẩm thực.","The journey took six hours on our last trip.","Trong chuyến đi vừa rồi, quãng đường mất sáu tiếng."),
  P("job / work","<b>job</b>: một công việc, vị trí cụ thể (đếm được). <b>work</b>: công việc nói chung (không đếm được).",
    "She found a good job.","Cô ấy tìm được việc tốt.","I have too much work today.","Hôm nay mình nhiều việc quá."),
  P("salary / wage","<b>salary</b>: lương cố định theo tháng hoặc năm. <b>wage</b>: tiền công tính theo giờ, ngày hoặc tuần.",
    "My salary is paid monthly.","Lương của tôi trả theo tháng.","His hourly wage is low.","Tiền công theo giờ của anh ấy thấp.")
 ],
 qs:[
  G("Can you help me ___ the dishes?",["do","make"],"Rửa bát: do the dishes."),
  G("Everyone can ___ mistakes.",["make","do"],"Mắc lỗi: make a mistake."),
  G("Excuse me, I need to ___ a phone call.",["make","do"],"Gọi điện: make a phone call."),
  G("Did you ___ your homework?",["do","make"],"Làm bài tập: do homework."),
  G("The party was great. We had a lot of ___.",["fun","funny"],"have fun: vui chơi. funny là tính từ."),
  G("His hat looked so ___ that we couldn't stop laughing.",["funny","fun"],"Làm người ta cười: funny."),
  G("How was your ___ to Singapore last week?",["trip","travel"],"Một chuyến đi cụ thể: trip. travel không đếm được."),
  G("Air ___ has become much cheaper.",["travel","trip","journey"],"Đi lại bằng máy bay nói chung: air travel."),
  G("It's a two-hour ___ from here to Vung Tau by bus.",["journey","travel"],"Quãng đường đi từ A đến B: journey. travel không đi với a."),
  G("She has a new ___ at a bank.",["job","work"],"Có a new đứng trước nên cần danh từ đếm được: job."),
  G("I have a lot of ___ to finish before Friday.",["work","job"],"a lot of + không đếm được: work."),
  G("He is paid by the hour. His ___ is 8 dollars an hour.",["wage","salary"],"Tiền công tính theo giờ: wage.")
 ]},
{id:"email", e:"✉️", name:"Email công việc", sub:"attach/attached, appointment/meeting…",
 pairs:[
  P("attach / attached","<b>attach</b> là động từ: đính kèm. <b>attached</b>: đã được đính kèm, dùng trong “Please find attached…” và “I have attached…”.",
    "I will attach the file.","Tôi sẽ đính kèm tệp.","Please find attached our quotation.","Gửi anh/chị báo giá trong tệp đính kèm."),
  P("regarding / with regard to","<b>regarding</b> = about, trang trọng hơn. Cụm tương đương là <b>with regard to</b> (regard không có s).",
    "I'm writing regarding your order.","Tôi viết về đơn hàng của anh/chị.","With regard to payment, we accept bank transfers.","Về thanh toán, chúng tôi nhận chuyển khoản."),
  P("inquiry / enquiry","Cùng nghĩa là câu hỏi, yêu cầu thông tin. <b>inquiry</b> phổ biến ở Mỹ, <b>enquiry</b> ở Anh. Chọn một kiểu và dùng nhất quán.",
    "Thank you for your inquiry.","Cảm ơn anh/chị đã hỏi thông tin.","We received your enquiry yesterday.","Chúng tôi nhận được yêu cầu của anh/chị hôm qua."),
  P("appointment / meeting","<b>appointment</b>: lịch hẹn, thường với bác sĩ hay người cung cấp dịch vụ, hoặc hẹn gặp riêng. <b>meeting</b>: cuộc họp.",
    "I'd like to make an appointment.","Tôi muốn đặt lịch hẹn.","The meeting starts at ten.","Cuộc họp bắt đầu lúc mười giờ."),
  P("schedule / plan","<b>schedule</b>: lịch có giờ, ngày cụ thể. <b>plan</b>: kế hoạch, dự định (plan to do).",
    "The project is on schedule.","Dự án đúng tiến độ.","We plan to hire two people.","Chúng tôi dự định tuyển hai người.")
 ],
 qs:[
  G("Please find ___ the price list.",["attached","attach"],"Cụm cố định: Please find attached…"),
  G("I will ___ the invoice to my next email.",["attach","attached"],"Sau will dùng động từ nguyên mẫu: attach."),
  G("I have ___ the contract for your review.",["attached","attach"],"Hiện tại hoàn thành: have + attached."),
  G("I'm writing ___ your order of 5 May.",["regarding","regard"],"regarding đứng một mình, nghĩa là “về việc”."),
  G("With ___ to your question, the item is still available.",["regard","regarding"],"Cụm cố định: with regard to."),
  G("Thank you for your ___ about our products. Here is the information you asked for.",["inquiry","appointment","schedule"],"Người ta hỏi thông tin về sản phẩm: inquiry (tiếng Anh Anh viết enquiry)."),
  G("I have a dentist's ___ at 3 p.m.",["appointment","meeting","schedule"],"Lịch hẹn với nha sĩ: appointment."),
  G("The whole sales team has a weekly ___ every Monday.",["meeting","appointment"],"Cả nhóm họp: meeting."),
  G("The project is two weeks behind ___.",["schedule","appointment"],"Cụm cố định: behind schedule (trễ tiến độ)."),
  G("We ___ to open a second showroom next year.",["plan","schedule"],"Dự định làm gì: plan to + động từ. schedule thường dùng dạng be scheduled to."),
  G("We need a business ___ before asking the bank for a loan.",["plan","schedule"],"Kế hoạch kinh doanh: business plan."),
  G("According to the train ___, the next one leaves at 5:15.",["schedule","plan"],"Lịch tàu chạy: train schedule.")
 ]}
];

const full = x => x.q.replace("___",x.o[0]);
const say = t => `<button class="btn icon sm" data-say="${esc(t)}" aria-label="Nghe">${A.ic("speaker")}</button>`;
const best = id => ((A.state.flags.confuse||{})[id]);
const BASE = "/practice/confuse";

route(/^\/practice\/confuse$/, ()=>{
  const v=view();
  const done=SETS.filter(u=>best(u.id)!=null).length;
  v.innerHTML=`<div class="cf">${A.backLink("/train","Luyện tập")}<div class="eyebrow">Bài học và luyện tập</div><h1 class="display">Từ dễ nhầm</h1><p class="sub">8 bộ từ hay bị dùng lẫn. Đọc giải thích, nghe ví dụ rồi điền 12 câu. Bạn đã làm ${done}/${SETS.length} bộ.</p>
    <div class="dr-list">${SETS.map(u=>{ const b=best(u.id); return `<a class="dr-row" href="#${BASE}/${u.id}"><span class="e">${u.e}</span><span class="t"><b>${esc(u.name)}</b><span>${esc(u.sub)}</span></span><span class="dr-best ${b==null?"none":""}">${b==null?"Chưa làm":"Tốt nhất "+b+"/"+u.qs.length}</span></a>`; }).join("")}</div></div>`;
});

route(/^\/practice\/confuse\/(\w+)$/, id=>{
  const v=view(); const u=SETS.find(x=>x.id===id);
  if(!u){ v.innerHTML=`${A.backLink(BASE,"Từ dễ nhầm")}<p class="sub">Không tìm thấy bộ từ này.</p>`; return; }
  const back=A.backLink(BASE,"Từ dễ nhầm");
  const top=()=>window.scrollTo({top:0,behavior:"instant"});

  const lesson=()=>{
    v.innerHTML=`<div class="cf">${back}<div class="eyebrow">Bài học</div><h1 class="display">${esc(u.name)}</h1>
      ${u.pairs.map(p=>`<div class="cf-card"><h3>${esc(p.h)}</h3><p>${p.vi}</p>${p.ex.map(([en,vi])=>`<div class="cf-ex">${say(en)}<div><b>${esc(en)}</b><span>${esc(vi)}</span></div></div>`).join("")}</div>`).join("")}
      <div class="dr-acts"><button class="btn primary lg" id="cfGo">Làm ${u.qs.length} câu</button></div></div>`;
    $("#cfGo",v).onclick=quiz;
  };

  const quiz=()=>{
    const qs=A.shuffle(u.qs.slice()); let i=0, score=0; const missed=[];
    const show=()=>{
      const x=qs[i];
      v.innerHTML=`<div class="cf">${back}<div class="dr-top"><div class="dr-bar"><i style="width:${i/qs.length*100}%"></i></div><div class="dr-n">${i+1}/${qs.length}</div></div><div class="dr-q"><div class="dr-mode">Chọn từ đúng</div><div class="cf-q">${esc(x.q)}</div></div><div class="dr-opts">${A.shuffle(x.o.slice()).map(o=>`<button class="opt" data-o="${esc(o)}">${esc(o)}</button>`).join("")}</div><div id="cfFb" aria-live="polite"></div></div>`;
      top();
      $$(".opt",v).forEach(b=>b.onclick=()=>{
        const picked=b.dataset.o, ok=picked===x.o[0];
        $$(".opt",v).forEach(o=>{ o.disabled=true; if(o.dataset.o===x.o[0]) o.classList.add("right"); });
        if(ok) score++; else { b.classList.add("wrong"); missed.push({x,picked}); }
        try{ Fun.sfx(ok?"right":"wrong"); }catch(e){}
        const s=full(x);
        $("#cfFb",v).innerHTML=`<div class="cf-why"><b class="${ok?"ok":"no"}">${ok?"Đúng rồi!":"Chưa đúng."}</b><div>${esc(x.why)}</div><div class="cf-ex">${say(s)}<div><b>${esc(s)}</b></div></div></div>
          <div class="dr-acts"><button class="btn primary" id="cfNx">${i+1<qs.length?"Câu tiếp":"Xem kết quả"}</button></div>`;
        const nx=$("#cfNx",v); nx.onclick=()=>{ i++; i<qs.length?show():end(); };
        nx.scrollIntoView({behavior:"smooth",block:"nearest"});
      });
    };

    const end=()=>{
      const f=A.state.flags; f.confuse=f.confuse||{}; const prev=f.confuse[u.id]; const isBest=prev==null||score>prev; if(isBest) f.confuse[u.id]=score;
      const n=qs.length, xp=5+score;
      A.addXP(xp); A.save();
      if(score>=n*.8){ try{ A.confetti(); Fun.sfx("level"); }catch(e){} }
      const msg=score===n?"Trọn điểm, quá đỉnh!":score>=n*.8?"Rất tốt!":score>=n*.5?"Khá ổn, làm thêm một lượt nữa nhé.":"Chưa chắc lắm, đọc lại phần giải thích rồi thử lại nhé.";
      const next=SETS[SETS.indexOf(u)+1];
      const review=missed.map(({x,picked})=>{
        const s=full(x);
        return `<div><div class="cf-ex">${say(s)}<div><b>${esc(s)}</b></div></div><small>Bạn chọn: ${esc(picked)} · Đáp án: ${esc(x.o[0])}</small>${esc(x.why)}</div>`;
      }).join("");
      v.innerHTML=`<div class="cf">${back}<div class="dr-end"><div class="dr-big">${score>=n*.8?"🎉":score>=n*.5?"👍":"💪"}</div><div class="dr-score">${score}/${n}</div><p class="sub">${msg}${isBest&&prev!=null?" Kỷ lục mới của bộ này.":""}</p><p class="muted small">+${xp} XP</p>
        ${missed.length?`<h3 style="text-align:left;margin:18px 0 0">Xem lại câu sai (${missed.length})</h3><div class="cf-rv">${review}</div>`:`<p class="muted">Không sai câu nào.</p>`}
        <div class="dr-acts">${next?`<a class="btn primary" href="#${BASE}/${next.id}">Bộ tiếp: ${esc(next.name)}</a>`:""}<button class="btn" id="cfAgain">Làm lại bộ này</button><button class="btn" id="cfRead">Đọc lại giải thích</button><a class="btn" href="#${BASE}">Chọn bộ khác</a></div></div></div>`;
      top();
      $("#cfAgain",v).onclick=quiz;
      $("#cfRead",v).onclick=()=>{ lesson(); top(); };
    };
    show();
  };
  lesson();
});
})();
