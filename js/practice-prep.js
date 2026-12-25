/* Cacao English — Giới từ: in, on, at và những người bạn.
   8 bài, mỗi bài một thẻ lý thuyết và 15 câu.
   Điền từ:  G(câu có ___, [ĐÚNG, sai, sai…], giải thích)  (app tự xáo thứ tự)
   Tìm lỗi:  S(câu với [giới từ đúng] và đúng một [sai>sửa], giải thích) */
(function(){
const A = window.App; if (!A) return;
const {route,view,$,$$,esc} = A;
if (!document.querySelector('link[href*="css/drill.css"]')){ const l=document.createElement("link"); l.rel="stylesheet"; l.href="css/drill.css"; document.head.appendChild(l); }
if (!document.getElementById("pp-css")){ const s=document.createElement("style"); s.id="pp-css"; s.textContent=`
.pp{padding-bottom:110px}
#ppNx{scroll-margin-bottom:120px}
.pp-card{padding:18px 16px;border-radius:var(--r-lg);border:1px solid var(--stroke);background:var(--surface-hi);margin:12px 0}
.pp-card ul{margin:8px 0 0;padding-left:18px;display:grid;gap:6px;line-height:1.5}
.pp-ex{display:flex;gap:10px;align-items:center;padding:10px 0;border-top:1px solid var(--stroke)}
.pp-ex:last-child{padding-bottom:0}
.pp-ex .btn{flex:0 0 auto;min-width:44px;min-height:44px}
.pp-ex div{min-width:0}.pp-ex b{display:block;font-weight:600;line-height:1.4}.pp-ex span{font-size:13px;color:var(--ink3)}
.pp-sent{font-size:19px;font-weight:600;line-height:2.5;text-align:left}
.pp-q{font-size:20px;font-weight:700;line-height:1.45}
.pp-tap{font:inherit;color:var(--ink);min-width:44px;min-height:40px;padding:2px 10px;border-radius:12px;border:2px dashed var(--accent);background:color-mix(in oklab,var(--accent) 10%,var(--surface-hi));cursor:pointer}
.pp-tap:disabled{cursor:default;opacity:1;color:var(--ink)}
.pp-tap.right{border-style:solid;border-color:var(--good);background:color-mix(in oklab,var(--good) 30%,var(--surface-hi))}
.pp-tap.wrong{border-style:solid;border-color:var(--bad);background:color-mix(in oklab,var(--bad) 25%,var(--surface-hi))}
.pp-why{margin-top:14px;padding:14px 16px;border-radius:var(--r-md);border:1px solid var(--stroke);border-left:4px solid var(--accent);background:var(--surface-hi);line-height:1.5}
.pp-why b.ok{color:var(--good)}.pp-why b.no{color:var(--bad)}
.pp-why .pp-ex{border:0;padding:10px 0 0}
.pp-rv{display:grid;gap:10px;text-align:left;margin:10px 0}
.pp-rv>div{padding:12px 14px;border-radius:var(--r-md);border:1px solid var(--stroke);background:var(--surface-hi);line-height:1.5}
.pp-rv .pp-ex{border:0;padding:0 0 6px}
.pp-rv small{display:block;color:var(--ink3)}
`; document.head.appendChild(s); }

const G = (q,o,why) => ({t:"gap",q,o,why});
const S = (s,why) => ({t:"spot",s,why});

const UNITS = [
{id:"time", e:"⏰", name:"Thời gian: in, on, at", sub:"Giờ, ngày, tháng, năm",
 rules:["<b>at</b>: giờ và thời điểm (at 7 o'clock, at night, at midday, at the moment, at the end of the month).",
  "<b>on</b>: thứ, ngày cụ thể, ngày lễ có chữ Day/Eve (on Monday, on 2 May, on Friday morning, on New Year's Day).",
  "<b>in</b>: khoảng dài hơn như tháng, năm, mùa, thập kỷ (in June, in 2026, in summer) và in the morning / afternoon / evening.",
  "Mẹo nhớ: at là một điểm, on là một ngày, in là cả một quãng."],
 ex:[["The store opens at eight.","Cửa hàng mở lúc 8 giờ."],["We have a meeting on Monday.","Thứ Hai chúng tôi có họp."],["My birthday is in July.","Sinh nhật mình vào tháng Bảy."],["I study English in the evening.","Mình học tiếng Anh vào buổi tối."],["She called me on Sunday morning.","Cô ấy gọi cho mình sáng Chủ nhật."]],
 qs:[
 G("The meeting starts ___ 9:30.",["at","in","on"],"Giờ cụ thể dùng at."),
 G("We have a sales review ___ Monday.",["on","in","at"],"Thứ trong tuần dùng on."),
 G("The shop was opened ___ 2019.",["in","on","at"],"Năm dùng in."),
 G("My flight leaves ___ 15 March.",["on","in","at"],"Ngày cụ thể dùng on."),
 G("I usually answer emails ___ the morning.",["in","on","at"],"Cụm cố định: in the morning."),
 G("The warehouse doesn't ship orders ___ night.",["at","in","on"],"Cụm cố định: at night (không có “the”)."),
 G("We're launching the new collection ___ September.",["in","on","at"],"Tháng dùng in."),
 G("Let's have a call ___ Friday afternoon.",["on","in","at"],"Có thứ đi kèm thì buổi cũng dùng on: on Friday afternoon."),
 G("This style was very popular ___ the 1990s.",["in","on","at"],"Thập kỷ dùng in: in the 1990s."),
 G("The office is closed ___ New Year's Day.",["on","in","at"],"Ngày lễ có chữ “Day” dùng on."),
 S("Our team meets [at] 8:30 [in>on] Tuesdays [in] the small meeting room.","Thứ trong tuần dùng on: on Tuesdays."),
 S("I started this job [in] May and got my first bonus [on] 20 June [on>at] midday.","Thời điểm trong ngày như midday dùng at."),
 S("[In>At] the moment we are very busy, but things slow down [in] the summer and pick up [in] October.","Cụm cố định: at the moment (lúc này)."),
 S("Sales usually rise [at] the end of the year, especially [in] November and [in>on] Black Friday.","Black Friday là một ngày cụ thể nên dùng on."),
 S("The store opens [at] 9 a.m. and closes [at] 9 p.m., but [in>on] Christmas Eve it closes early.","Christmas Eve là một ngày cụ thể nên dùng on.")
]},
{id:"place", e:"📍", name:"Nơi chốn: in, on, at", sub:"Ở trong, ở trên, ở tại",
 rules:["<b>in</b>: bên trong một không gian (in the room, in my bag, in Hanoi, in Vietnam).",
  "<b>on</b>: trên bề mặt, tầng, trang, màn hình (on the wall, on the second floor, on page 5, on the screen).",
  "<b>at</b>: một điểm hay địa chỉ có số nhà (at the door, at the bus stop, at 10 Tran Phu Street).",
  "Cụm quen: at home, at work, at school."],
 ex:[["Your keys are in the drawer.","Chìa khóa của bạn ở trong ngăn kéo."],["The poster is on the wall.","Tấm áp phích ở trên tường."],["I'm waiting at the bus stop.","Mình đang đợi ở trạm xe buýt."],["Our office is on the third floor.","Văn phòng chúng tôi ở tầng ba."],["He lives in Da Lat.","Anh ấy sống ở Đà Lạt."]],
 qs:[
 G("There's a big map ___ the wall.",["on","in","at"],"Treo trên bề mặt tường dùng on."),
 G("She works ___ Ho Chi Minh City.",["in","on","at"],"Thành phố dùng in."),
 G("Someone is waiting ___ the front door.",["at","in","on"],"Đứng ở cửa là ở một điểm: at the door."),
 G("I left my wallet ___ my jacket pocket.",["in","on","at"],"Nằm bên trong túi: in."),
 G("Our office is ___ the fifth floor.",["on","in","at"],"Tầng nhà dùng on."),
 G("She's not home yet. She's still ___ work, finishing a report.",["at","on","to"],"Cụm cố định: at work (đang ở chỗ làm)."),
 G("The warehouse is ___ 25 Le Loi Street.",["at","in","to"],"Địa chỉ có số nhà dùng at."),
 G("You can see the photo ___ page 12.",["on","in","at"],"Trang sách dùng on: on page 12."),
 G("My grandparents live ___ a small village near Hue.",["in","on","at"],"Sống trong làng: in a village."),
 G("I'll meet you ___ the bus stop.",["at","in","on"],"Trạm xe là một điểm hẹn: at."),
 G("The price is shown ___ the screen.",["on","in","at"],"Hiện trên màn hình: on the screen."),
 S("We stayed [at] a small hotel [in] Da Nang, and our room was [in>on] the third floor.","Tầng nhà dùng on: on the third floor."),
 S("There's a clock [on] the wall, a printer [in] the corner and a new sign [in>on] the door.","Biển gắn trên mặt cửa: on the door."),
 S("My phone is [in] my bag, my laptop is [on] the desk and the kids are [on>at] school.","Cụm cố định: at school."),
 S("She was born [in] Vietnam, grew up [at>in] Nha Trang and now works [at] a bank.","Thành phố dùng in: in Nha Trang.")
]},
{id:"move", e:"🏃", name:"Chuyển động", sub:"into, onto, through, across, past…",
 rules:["<b>into / out of</b>: đi vào trong / ra khỏi.  <b>onto / off</b>: lên trên / rời khỏi bề mặt.",
  "<b>through</b>: xuyên qua bên trong (đường hầm, công viên).  <b>across</b>: băng từ bên này sang bên kia.",
  "<b>over</b>: vượt qua phía trên.  <b>under</b>: chui qua phía dưới.",
  "<b>along</b>: men theo.  <b>past</b>: đi ngang qua.  <b>towards</b>: tiến về phía."],
 ex:[["She walked into the office.","Cô ấy bước vào văn phòng."],["The cat jumped onto the sofa.","Con mèo nhảy lên ghế sofa."],["We drove through the tunnel.","Chúng tôi lái xe xuyên qua đường hầm."],["He swam across the river.","Anh ấy bơi qua sông."],["Walk along the beach.","Hãy đi dọc bãi biển."],["I walked past your house.","Mình đi ngang qua nhà bạn."]],
 qs:[
 G("The cat jumped ___ the table to reach the fish.",["onto","through","out of"],"Nhảy lên mặt bàn: onto."),
 G("She opened the door and walked ___ the kitchen.",["into","onto","off"],"Đi từ ngoài vào trong phòng: into."),
 G("We drove ___ the long tunnel.",["through","onto","off"],"Xuyên qua bên trong đường hầm: through."),
 G("Look both ways before you walk ___ the street.",["across","off","out of"],"Băng từ lề này sang lề kia: across."),
 G("He took his phone ___ his pocket.",["out of","into","onto"],"Lấy ra khỏi túi: out of."),
 G("The bridge is very high, so the boat can sail ___ it easily.",["under","into","off"],"Thuyền đi phía dưới cầu: under."),
 G("Go ___ this road until you see the post office.",["along","out of","off"],"Đi men theo con đường: along."),
 G("We walked right ___ the bank without noticing it.",["past","onto","off"],"Đi ngang qua mà không để ý: past."),
 G("The plane flew high ___ the mountains.",["over","onto","off"],"Bay phía trên dãy núi: over."),
 G("It's raining! Get ___ the taxi quickly.",["into","through","along"],"Lên taxi (chui vào trong xe): get into."),
 G("He fell ___ his bike and hurt his knee.",["off","into","through"],"Ngã khỏi xe đạp: fall off."),
 S("He got [out of] the car, walked [across] the car park and went [onto>into] the building.","Đi vào bên trong tòa nhà: into."),
 S("The dog ran [down] the stairs, jumped [into>over] the low fence and ran [towards] me.","Nhảy vượt qua hàng rào: over."),
 S("Pour the coffee [into] the cup, carry it [across] the room and put it [into>on] my desk.","Đặt lên mặt bàn: on (hoặc onto), không phải into."),
 S("Follow the path [through] the park, go [over] the bridge and then walk [into>up] the hill.","Đi lên đồi: walk up the hill.")
]},
{id:"bywith", e:"🧰", name:"by, with, for", sub:"Cách thức, công cụ, mục đích",
 rules:["<b>by</b> + phương tiện, cách thức, không mạo từ: by bus, by card, by email, by mistake.",
  "<b>by</b> còn chỉ người làm (written by…) và hạn chót (by Friday = muộn nhất là thứ Sáu).",
  "<b>with</b> + công cụ hoặc “có kèm”: cut with scissors, a room with a balcony.",
  "<b>for</b> + người nhận, mục đích, khoảng thời gian, giá tiền: for you, for two years, for 10 dollars."],
 ex:[["I go to work by bus.","Mình đi làm bằng xe buýt."],["Please send the file by Friday.","Gửi tệp muộn nhất là thứ Sáu nhé."],["She cut the paper with scissors.","Cô ấy cắt giấy bằng kéo."],["This coffee is for you.","Cà phê này cho bạn."],["I've lived here for two years.","Mình sống ở đây được hai năm."]],
 qs:[
 G("I usually go to work ___ motorbike.",["by","with","for"],"Phương tiện đi lại: by motorbike."),
 G("Please cut the ribbon ___ these scissors.",["with","by","for"],"Công cụ cầm trong tay: with."),
 G("Here's a small present ___ your new baby.",["for","by","at"],"Người nhận quà: for."),
 G("The report must be finished ___ Friday.",["by","with","in"],"Hạn chót: by Friday."),
 G("I've worked here ___ three years.",["for","by","with"],"Khoảng thời gian kéo dài: for three years."),
 G("This novel was written ___ a young teacher.",["by","with","at"],"Câu bị động, người làm đứng sau by."),
 G("Can I pay for the tickets ___ credit card?",["by","for","of"],"Cách thanh toán: by credit card."),
 G("She opened the box ___ a knife.",["with","by","of"],"Dùng dao làm công cụ: with a knife."),
 G("Thank you ___ your quick reply.",["for","by","with"],"thank you for + điều được cảm ơn."),
 G("I'd like a room ___ a sea view.",["with","by","for"],"“Có kèm” một đặc điểm: with."),
 G("I deleted the file ___ mistake.",["by","with","for"],"Cụm cố định: by mistake (do nhầm)."),
 G("Please send me the photos ___ email.",["by","with","for"],"Cách gửi: by email."),
 S("I sent the parcel [by] air [for] a customer after filling the box [by>with] bubble wrap.","Lấp đầy bằng vật gì dùng with: fill with."),
 S("This table was made [by] a local carpenter [with] great care, and we bought it [by>for] two million dong.","Mua với giá bao nhiêu dùng for."),
 S("We're looking [for] a designer [with] experience who can start [with>by] next month.","Muộn nhất là tháng sau: by next month.")
]},
{id:"adj", e:"🌟", name:"Tính từ + giới từ", sub:"good at, afraid of, interested in…",
 rules:["Mỗi tính từ thường đi với một giới từ cố định, nên học thuộc cả cụm.",
  "<b>at</b>: good at, bad at.  <b>in</b>: interested in.  <b>of</b>: afraid of, proud of, full of, aware of.",
  "<b>for</b>: responsible for, famous for.  <b>to</b>: married to, similar to.",
  "<b>with</b>: satisfied with, angry with (người).  <b>about</b>: worried about, excited about.",
  "Sau giới từ, động từ thêm -ing: good at cooking."],
 ex:[["I'm good at cooking.","Mình nấu ăn giỏi."],["He is afraid of spiders.","Anh ấy sợ nhện."],["We're interested in this offer.","Chúng tôi quan tâm đến đề nghị này."],["Who is responsible for shipping?","Ai phụ trách việc giao hàng?"],["She is proud of her son.","Chị ấy tự hào về con trai."]],
 qs:[
 G("She's very good ___ negotiating.",["at","on","of"],"good at: giỏi về."),
 G("My little brother is afraid ___ dogs.",["of","with","at"],"afraid of: sợ."),
 G("Are you interested ___ our new product?",["in","on","about"],"interested in: quan tâm đến."),
 G("Who is responsible ___ this order?",["for","of","with"],"responsible for: chịu trách nhiệm về."),
 G("We're very proud ___ our team.",["of","at","with"],"proud of: tự hào về."),
 G("Hoi An is famous ___ its lanterns.",["for","of","about"],"famous for: nổi tiếng nhờ."),
 G("Mai is married ___ a doctor.",["to","with","for"],"married to (không nói married with someone)."),
 G("Your idea is similar ___ mine.",["to","with","as"],"similar to: tương tự."),
 G("He's worried ___ the delivery delay.",["about","of","at"],"worried about: lo lắng về."),
 G("The customer wasn't satisfied ___ the packaging.",["with","of","to"],"satisfied with: hài lòng với."),
 S("I'm keen [on] photography, but I'm not very good [at] it, so I'm jealous [with>of] my friend's photos.","jealous of: ghen tị với."),
 S("Our manager is pleased [with] the results, excited [about] the new campaign and confident [for>of] success.","confident of: tin chắc vào."),
 S("The box was full [of] brochures that were different [from] our order, so he was angry [to>with] the supplier.","angry with + người: giận ai."),
 S("This app is useful [for] small shops, popular [with] young sellers and compatible [to>with] most phones.","compatible with: tương thích với."),
 S("We are aware [of] the problem, sorry [about] the delay and grateful [of>for] your patience.","grateful for: biết ơn vì điều gì.")
]},
{id:"verb", e:"🔗", name:"Động từ + giới từ", sub:"depend on, listen to, wait for…",
 rules:["<b>on</b>: depend on, rely on, concentrate on, insist on, spend money on.",
  "<b>to</b>: listen to, belong to, talk to, reply to.",
  "<b>for</b>: wait for, apply for, ask for, pay for, look for, apologise for.",
  "<b>khác</b>: consist of, succeed in, believe in, agree with (người), complain about."],
 ex:[["It depends on the price.","Còn tùy vào giá."],["Please listen to me.","Nghe mình nói nhé."],["I'm waiting for the courier.","Mình đang đợi shipper."],["This bag belongs to Lan.","Cái túi này là của Lan."],["He apologised for the mistake.","Anh ấy xin lỗi vì sai sót."]],
 qs:[
 G("We may go hiking. It depends ___ the weather.",["on","of","at"],"depend on: phụ thuộc vào."),
 G("I like listening ___ podcasts on the way home.",["to","at","of"],"listen to: nghe."),
 G("We're still waiting ___ the supplier's reply.",["for","at","of"],"wait for: đợi ai, đợi cái gì."),
 G("She applied ___ a job at a travel company.",["for","at","on"],"apply for + vị trí muốn ứng tuyển."),
 G("This laptop belongs ___ the company.",["to","of","for"],"belong to: thuộc về."),
 G("I completely agree ___ you.",["with","to","of"],"agree with + người."),
 G("He apologised ___ being late.",["for","of","from"],"apologise for + việc mình làm sai."),
 G("The team consists ___ five people.",["of","from","with"],"consist of: gồm có."),
 G("I can't concentrate ___ my work with all this noise.",["on","at","to"],"concentrate on: tập trung vào."),
 G("Did you succeed ___ contacting the client?",["in","to","for"],"succeed in + V-ing: làm được việc gì."),
 S("I spoke [to] my boss and asked [for] a day off, so now I'm relying [in>on] my colleague.","rely on: trông cậy vào."),
 S("She complained [about] the service and didn't want to pay [for] the meal, so the manager insisted [in>on] giving a discount.","insist on + V-ing: nhất quyết làm gì."),
 S("He dreams [of] opening a café, believes [in] hard work and spends a lot of money [for>on] coffee machines.","spend money on + thứ được mua."),
 S("Please look [at] this file, think [about] it and reply [at>to] my email.","reply to: trả lời (thư, tin nhắn)."),
 S("Look [after] my bag while I search [for] my ticket and talk [of>to] the staff.","talk to + người: nói chuyện với ai.")
]},
{id:"noun", e:"📦", name:"Danh từ + giới từ", sub:"reason for, solution to, demand for…",
 rules:["<b>for</b>: reason for, demand for, need for, respect for.",
  "<b>to</b>: solution to, answer to, damage to, key to, alternative to, invitation to.",
  "<b>in</b>: increase in, rise in, interest in.  <b>of</b>: cause of, lack of, advantage of, price of.",
  "<b>on / with</b>: effect on, relationship with."],
 ex:[["What's the reason for the delay?","Lý do chậm trễ là gì?"],["We found a solution to the problem.","Chúng tôi đã tìm ra cách giải quyết."],["There is an increase in orders.","Đơn hàng đang tăng."],["There's a lack of time.","Đang thiếu thời gian."],["Price has an effect on sales.","Giá có ảnh hưởng đến doanh số."]],
 qs:[
 G("What's the reason ___ the delay?",["for","of","at"],"reason for: lý do của việc gì."),
 G("We need a solution ___ this problem.",["to","at","by"],"solution to: giải pháp cho."),
 G("There's been a sharp increase ___ online orders.",["in","at","for"],"increase in + thứ tăng lên."),
 G("There is high demand ___ this model.",["for","to","at"],"demand for: nhu cầu đối với."),
 G("The main advantage ___ this plan is its low cost.",["of","at","by"],"advantage of: ưu điểm của."),
 G("Nobody knows the answer ___ that question.",["to","of","at"],"answer to: câu trả lời cho."),
 G("The storm caused serious damage ___ the roof.",["to","for","at"],"damage to: thiệt hại đối với."),
 G("The new rule will have a big effect ___ sales.",["on","to","at"],"effect on: ảnh hưởng đến."),
 G("The project stopped because of a lack ___ money.",["of","for","about"],"lack of: sự thiếu hụt."),
 G("We have a good relationship ___ our supplier.",["with","of","at"],"relationship with: mối quan hệ với."),
 S("In my reply [to] your request, I explained the need [for] more staff and the cause [for>of] the problem.","cause of: nguyên nhân của."),
 S("Thank you for the invitation [to] the event. I have a great interest [in] design and a lot of respect [to>for] your work.","respect for: sự tôn trọng dành cho."),
 S("There's been a rise [in] costs and the price [of] wood has gone up, so we need an alternative [of>to] our current supplier.","alternative to: phương án thay cho."),
 S("She took a photo [of] the damage [to] the box and sent us proof [for>of] purchase.","proof of purchase: bằng chứng mua hàng."),
 S("The key [to] success is a good attitude [towards] customers and pride [on>in] your product.","pride in: niềm tự hào về.")
]},
{id:"work", e:"💼", name:"Cụm hay gặp ở công sở", sub:"in charge of, on behalf of, in advance…",
 rules:["Đây là các cụm cố định, gặp nhiều trong email và họp.",
  "<b>in</b>: in charge of (phụ trách), in advance (trước), in terms of (xét về), in stock (còn hàng).",
  "<b>on</b>: on behalf of (thay mặt), on leave (đang nghỉ phép), on schedule (đúng tiến độ), on business (đi công tác).",
  "<b>khác</b>: according to (theo), due to (do), out of stock (hết hàng), at the latest (muộn nhất), under pressure (chịu áp lực)."],
 ex:[["I'm in charge of online sales.","Mình phụ trách bán hàng online."],["I'm writing on behalf of my team.","Tôi viết thay mặt cho nhóm."],["Please let us know in advance.","Vui lòng báo trước cho chúng tôi."],["This item is out of stock.","Sản phẩm này đã hết hàng."],["The project is on schedule.","Dự án đang đúng tiến độ."]],
 qs:[
 G("Who is in charge ___ this project?",["of","for","to"],"in charge of: phụ trách."),
 G("I'm writing ___ behalf of our director.",["on","at","by"],"on behalf of: thay mặt."),
 G("Please book the meeting room ___ advance.",["in","on","at"],"in advance: trước."),
 G("According ___ the report, sales rose last month.",["to","with","by"],"according to: theo."),
 G("I'm sorry, this item is out ___ stock.",["of","from","in"],"out of stock: hết hàng."),
 G("She's ___ leave until next Monday.",["on","in","at"],"on leave: đang nghỉ phép."),
 G("___ terms of price, we can't compete with them.",["In","On","At"],"in terms of: xét về."),
 G("Please send it by 5 p.m. ___ the latest.",["at","in","on"],"at the latest: muộn nhất."),
 G("He's in Singapore ___ business this week.",["on","in","at"],"on business: đi công tác."),
 G("The shipment was delayed due ___ bad weather.",["to","of","for"],"due to: do, vì."),
 G("We're all ___ a lot of pressure this month.",["under","in","at"],"under pressure: chịu áp lực."),
 S("[In] addition [to] his salary, he gets a bonus if the team finishes [in>on] schedule.","on schedule: đúng tiến độ."),
 S("I'll be [in] touch [with] the client, and [on>in] the meantime you can prepare the quote.","in the meantime: trong lúc đó."),
 S("Our new lamps are [on] sale now, but only a few are still [on>in] stock [at] the moment.","in stock: còn hàng."),
 S("Please reply [at] your earliest convenience and keep me [in] the loop [by>in] case of any changes.","in case of: trong trường hợp có.")
]}
];

const RE = /\[([^\]>]+)(?:>([^\]]+))?\]/g;
const marks = s => [...s.matchAll(RE)].map(m=>({shown:m[1],fix:m[2]||null}));
/* câu hoàn chỉnh đúng, dùng cho phần nghe và ôn lại */
const full = x => x.t==="gap" ? x.q.replace("___",x.o[0]) : x.s.replace(RE,(m,a,b)=>{ if(!b) return a; return /^[A-Z]/.test(a) ? b[0].toUpperCase()+b.slice(1) : b; });
const say = t => `<button class="btn icon sm" data-say="${esc(t)}" aria-label="Nghe">${A.ic("speaker")}</button>`;
const best = id => ((A.state.flags.prep||{})[id]);
const BASE = "/practice/prep";

route(/^\/practice\/prep$/, ()=>{
  const v=view();
  const done=UNITS.filter(u=>best(u.id)!=null).length;
  v.innerHTML=`<div class="pp">${A.backLink("/train","Luyện tập")}<div class="eyebrow">Bài học và luyện tập</div><h1 class="display">Giới từ: in, on, at và những người bạn</h1><p class="sub">8 bài ngắn. Đọc mẹo, nghe ví dụ rồi làm 15 câu, câu nào cũng có giải thích. Bạn đã làm ${done}/${UNITS.length} bài.</p>
    <div class="dr-list">${UNITS.map(u=>{ const b=best(u.id); return `<a class="dr-row" href="#${BASE}/${u.id}"><span class="e">${u.e}</span><span class="t"><b>${esc(u.name)}</b><span>${esc(u.sub)}</span></span><span class="dr-best ${b==null?"none":""}">${b==null?"Chưa làm":"Tốt nhất "+b+"/"+u.qs.length}</span></a>`; }).join("")}</div></div>`;
});

route(/^\/practice\/prep\/(\w+)$/, id=>{
  const v=view(); const u=UNITS.find(x=>x.id===id);
  if(!u){ v.innerHTML=`${A.backLink(BASE,"Giới từ")}<p class="sub">Không tìm thấy bài này.</p>`; return; }
  const back=A.backLink(BASE,"Giới từ");
  const top=()=>window.scrollTo({top:0,behavior:"instant"});

  const lesson=()=>{
    v.innerHTML=`<div class="pp">${back}<div class="eyebrow">Bài học</div><h1 class="display">${esc(u.name)}</h1>
      <div class="pp-card"><b>Quy tắc</b><ul>${u.rules.map(r=>`<li>${r}</li>`).join("")}</ul></div>
      <div class="pp-card"><b>Ví dụ</b>${u.ex.map(([en,vi])=>`<div class="pp-ex">${say(en)}<div><b>${esc(en)}</b><span>${esc(vi)}</span></div></div>`).join("")}</div>
      <div class="dr-acts"><button class="btn primary lg" id="ppGo">Làm ${u.qs.length} câu</button></div></div>`;
    $("#ppGo",v).onclick=quiz;
  };

  const quiz=()=>{
    const qs=A.shuffle(u.qs.slice()); let i=0, score=0; const missed=[];
    const show=()=>{
      const x=qs[i]; let body;
      if(x.t==="gap"){
        const opts=A.shuffle(x.o.slice());
        body=`<div class="dr-q"><div class="dr-mode">Chọn giới từ đúng</div><div class="pp-q">${esc(x.q)}</div></div><div class="dr-opts">${opts.map(o=>`<button class="opt" data-o="${esc(o)}">${esc(o)}</button>`).join("")}</div>`;
      } else {
        let k=0, html="", last=0;
        for(const m of x.s.matchAll(RE)){ html+=esc(x.s.slice(last,m.index))+`<button class="pp-tap" data-k="${k++}">${esc(m[1])}</button>`; last=m.index+m[0].length; }
        html+=esc(x.s.slice(last));
        body=`<div class="dr-q"><div class="dr-mode">Chạm vào giới từ dùng sai</div><div class="pp-sent">${html}</div></div>`;
      }
      v.innerHTML=`<div class="pp">${back}<div class="dr-top"><div class="dr-bar"><i style="width:${i/qs.length*100}%"></i></div><div class="dr-n">${i+1}/${qs.length}</div></div>${body}<div id="ppFb" aria-live="polite"></div></div>`;
      top();

      const answer=(ok,picked,verdict)=>{
        if(ok) score++; else missed.push({x,picked});
        try{ Fun.sfx(ok?"right":"wrong"); }catch(e){}
        const s=full(x);
        $("#ppFb",v).innerHTML=`<div class="pp-why"><b class="${ok?"ok":"no"}">${ok?"Đúng rồi!":"Chưa đúng."}</b> ${verdict}<div>${esc(x.why)}</div><div class="pp-ex">${say(s)}<div><b>${esc(s)}</b></div></div></div>
          <div class="dr-acts"><button class="btn primary" id="ppNx">${i+1<qs.length?"Câu tiếp":"Xem kết quả"}</button></div>`;
        const nx=$("#ppNx",v); nx.onclick=()=>{ i++; i<qs.length?show():end(); };
        nx.scrollIntoView({behavior:"smooth",block:"nearest"});
      };

      if(x.t==="gap"){
        $$(".opt",v).forEach(b=>b.onclick=()=>{
          const ok=b.dataset.o===x.o[0];
          $$(".opt",v).forEach(o=>{ o.disabled=true; if(o.dataset.o===x.o[0]) o.classList.add("right"); });
          if(!ok) b.classList.add("wrong");
          answer(ok,b.dataset.o,"");
        });
      } else {
        const ms=marks(x.s); const bad=ms.findIndex(m=>m.fix);
        $$(".pp-tap",v).forEach(b=>b.onclick=()=>{
          const k=+b.dataset.k, ok=k===bad;
          $$(".pp-tap",v).forEach(o=>{ o.disabled=true; if(+o.dataset.k===bad) o.classList.add("right"); });
          if(!ok) b.classList.add("wrong");
          answer(ok,ms[k].shown,`Chỗ sai là <b>${esc(ms[bad].shown)}</b>, sửa thành <b>${esc(ms[bad].fix)}</b>.`);
        });
      }
    };

    const end=()=>{
      const f=A.state.flags; f.prep=f.prep||{}; const prev=f.prep[u.id]; const isBest=prev==null||score>prev; if(isBest) f.prep[u.id]=score;
      const n=qs.length, xp=5+score;
      A.addXP(xp); A.save();
      if(score>=n*.8){ try{ A.confetti(); Fun.sfx("level"); }catch(e){} }
      const msg=score===n?"Trọn điểm, quá đỉnh!":score>=n*.8?"Rất tốt!":score>=n*.5?"Khá ổn, làm thêm một lượt nữa nhé.":"Chưa chắc lắm, đọc lại phần quy tắc rồi thử lại nhé.";
      const next=UNITS[UNITS.indexOf(u)+1];
      const review=missed.map(({x,picked})=>{
        const s=full(x); let yours;
        if(x.t==="gap") yours=`Bạn chọn: ${esc(picked)} · Đáp án: ${esc(x.o[0])}`;
        else { const m=marks(x.s).find(m=>m.fix); yours=`Chỗ sai là “${esc(m.shown)}”, sửa thành “${esc(m.fix)}”. Bạn chọn “${esc(picked)}”.`; }
        return `<div><div class="pp-ex">${say(s)}<div><b>${esc(s)}</b></div></div><small>${yours}</small>${esc(x.why)}</div>`;
      }).join("");
      v.innerHTML=`<div class="pp">${back}<div class="dr-end"><div class="dr-big">${score>=n*.8?"🎉":score>=n*.5?"👍":"💪"}</div><div class="dr-score">${score}/${n}</div><p class="sub">${msg}${isBest&&prev!=null?" Kỷ lục mới của bài này.":""}</p><p class="muted small">+${xp} XP</p>
        ${missed.length?`<h3 style="text-align:left;margin:18px 0 0">Xem lại câu sai (${missed.length})</h3><div class="pp-rv">${review}</div>`:`<p class="muted">Không sai câu nào.</p>`}
        <div class="dr-acts">${next?`<a class="btn primary" href="#${BASE}/${next.id}">Bài tiếp: ${esc(next.name)}</a>`:""}<button class="btn" id="ppAgain">Làm lại bài này</button><button class="btn" id="ppRead">Đọc lại quy tắc</button><a class="btn" href="#${BASE}">Chọn bài khác</a></div></div></div>`;
      top();
      $("#ppAgain",v).onclick=quiz;
      $("#ppRead",v).onclick=()=>{ lesson(); top(); };
    };
    show();
  };
  lesson();
});
})();
