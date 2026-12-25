/* Cacao English — Viết lại câu (B1–B2).
   8 bài, mỗi bài một thẻ quy tắc và 12 câu. Người học chạm các ô từ để ghép phần còn lại của câu.
   R(câu gốc, phần mở đầu câu mới, [đáp án mẫu kèm dấu câu, cách viết khác…], giải thích, "các ô từ gây nhiễu")
   Ô từ = mọi từ cần cho các đáp án + từ gây nhiễu. Thêm từ gây nhiễu thì phải kiểm tra nó không tạo ra một câu đúng khác. */
(function(){
const A = window.App; if (!A) return;
const {route,view,$,$$,esc} = A;
if (!document.querySelector('link[href*="css/drill.css"]')){ const l=document.createElement("link"); l.rel="stylesheet"; l.href="css/drill.css"; document.head.appendChild(l); }
if (!document.getElementById("rw-css")){ const s=document.createElement("style"); s.id="rw-css"; s.textContent=`
.rw{padding-bottom:110px}
#rwNx{scroll-margin-bottom:120px}
.rw-card{padding:18px 16px;border-radius:var(--r-lg);border:1px solid var(--stroke);background:var(--surface-hi);margin:12px 0}
.rw-card ul{margin:8px 0 0;padding-left:18px;display:grid;gap:6px;line-height:1.5}
.rw-ex{display:flex;gap:10px;align-items:center;padding:10px 0;border-top:1px solid var(--stroke)}
.rw-ex:last-child{padding-bottom:0}
.rw-ex .btn{flex:0 0 auto;min-width:44px;min-height:44px}
.rw-ex div{min-width:0}.rw-ex b{display:block;font-weight:600;line-height:1.4}.rw-ex span{font-size:13px;color:var(--ink3)}
.rw-q{font-size:20px;font-weight:700;line-height:1.45}
.rw-why{margin-top:14px;padding:14px 16px;border-radius:var(--r-md);border:1px solid var(--stroke);border-left:4px solid var(--accent);background:var(--surface-hi);line-height:1.5}
.rw-why b.ok{color:var(--good)}.rw-why b.no{color:var(--bad)}
.rw-why .rw-ex{border:0;padding:10px 0 0}
.rw-rv{display:grid;gap:10px;text-align:left;margin:10px 0}
.rw-rv>div{padding:12px 14px;border-radius:var(--r-md);border:1px solid var(--stroke);background:var(--surface-hi);line-height:1.5}
.rw-rv .rw-ex{border:0;padding:0 0 6px}
.rw-rv small{display:block;color:var(--ink3)}
.rw-orig{display:flex;gap:10px;align-items:center;justify-content:center}
.rw-orig .btn{flex:0 0 auto;min-width:44px;min-height:44px}
.rw-line{margin:12px 0;padding:14px;border-radius:var(--r-md);border:2px dashed var(--stroke);background:var(--surface-hi);min-height:100px;display:flex;flex-wrap:wrap;gap:8px;align-content:flex-start;align-items:center;font-size:17px;line-height:1.4}
.rw-line b{font-weight:700}
.rw-line.right{border-style:solid;border-color:var(--good);background:color-mix(in oklab,var(--good) 18%,var(--surface-hi))}
.rw-line.wrong{border-style:solid;border-color:var(--bad);background:color-mix(in oklab,var(--bad) 16%,var(--surface-hi))}
.rw-pool{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;min-height:48px}
.rw-tile{font:inherit;font-size:16px;color:var(--ink);min-width:44px;min-height:44px;padding:6px 14px;border-radius:12px;border:1px solid var(--stroke);background:var(--surface-hi);box-shadow:0 2px 0 var(--stroke);cursor:pointer}
.rw-line .rw-tile{border-color:var(--accent)}
.rw-tile:disabled{cursor:default;opacity:1;color:var(--ink)}
.rw-pool .rw-tile.used{visibility:hidden}
`; document.head.appendChild(s); }

const R = (o,start,a,why,extra) => ({o,start,a,why,extra:extra?extra.split(" "):[]});

const UNITS = [
{id:"passive", e:"🔄", name:"Chủ động → bị động", sub:"be + V3",
 rules:["Đưa tân ngữ lên làm chủ ngữ, rồi dùng <b>be + V3</b> (quá khứ phân từ).",
  "Động từ <b>be</b> giữ đúng thì của câu gốc: is/are, was/were, is being, has been, will be, should be.",
  "<b>by + người làm</b> chỉ thêm khi cần biết ai làm. Bỏ đi nếu là someone, people, they chung chung."],
 ex:[["English is spoken here.","Ở đây người ta nói tiếng Anh."],["The order was shipped yesterday.","Đơn hàng đã được gửi hôm qua."],["The website is being updated.","Trang web đang được cập nhật."]],
 qs:[
 R("They clean the office every day.","The office",["is cleaned every day."],"Hiện tại đơn: is + V3. “They” chung chung nên bỏ.","are cleaning"),
 R("Lan sent the report yesterday.","The report",["was sent by Lan yesterday.","was sent yesterday by Lan."],"Quá khứ đơn: was + V3, người làm đứng sau by.","were sending"),
 R("Someone stole my bike last night.","My bike",["was stolen last night."],"Không biết ai lấy nên không cần “by someone”.","stole did"),
 R("The company will launch a new product in May.","A new product",["will be launched by the company in May.","will be launched in May by the company.","will be launched in May."],"Tương lai với will: will be + V3.","been launching"),
 R("Workers are repairing the road.","The road",["is being repaired.","is being repaired by workers."],"Hiện tại tiếp diễn: is being + V3.","been repairing"),
 R("We have cancelled the meeting.","The meeting",["has been cancelled."],"Hiện tại hoàn thành: has been + V3.","have being cancel"),
 R("Does Google own YouTube?","Is YouTube",["owned by Google?"],"Câu hỏi bị động: đưa be lên đầu, sau đó là chủ ngữ và V3.","own owning from"),
 R("Nobody told me about the change.","I",["wasn't told about the change."],"Nobody mang nghĩa phủ định, nên câu bị động dùng wasn't.","didn't telling"),
 R("They should check the invoices carefully.","The invoices",["should be checked carefully.","should be carefully checked."],"Sau động từ khuyết thiếu: should be + V3.","been checking"),
 R("Someone gave Mai a gift.","Mai",["was given a gift."],"Người nhận có thể làm chủ ngữ: Mai was given…","to gave"),
 R("The police caught the thief.","The thief",["was caught by the police."],"catch – caught – caught.","catched catching"),
 R("You must not use phones in the exam room.","Phones",["must not be used in the exam room."],"Phủ định: must not be + V3.","been using")
]},
{id:"reported", e:"🗣️", name:"Trực tiếp → gián tiếp", sub:"said, told, asked",
 rules:["Động từ tường thuật ở quá khứ thì thường <b>lùi một thì</b>: am → was, will → would, can → could, have done → had done.",
  "Đổi đại từ và thời gian theo người kể: tomorrow → the next day, yesterday → the day before.",
  "Câu hỏi gián tiếp dùng <b>trật tự câu kể</b>: asked where I lived, asked if I was busy. Mệnh lệnh dùng <b>to V / not to V</b>."],
 ex:[["She said she was busy.","Cô ấy nói cô ấy đang bận."],["He asked me where I worked.","Anh ấy hỏi mình làm ở đâu."],["They told us not to wait.","Họ bảo chúng tôi đừng đợi."]],
 qs:[
 R("“I am tired,” she said.","She said",["she was tired.","that she was tired."],"am → was, I → she.","am me"),
 R("“I work in a bank,” he told me.","He told me",["he worked in a bank.","that he worked in a bank."],"work → worked.","working I"),
 R("“We will call you tomorrow,” they said to me.","They said",["they would call me the next day.","that they would call me the next day.","they would call me the following day.","that they would call me the following day."],"will → would, you → me, tomorrow → the next day.","calling I"),
 R("“I can swim,” Nam said.","Nam said",["he could swim.","that he could swim."],"can → could. Nam là con trai trong câu này nên dùng he.","him swimming"),
 R("“I have finished the report,” Hoa said.","Hoa said",["she had finished the report.","that she had finished the report."],"have finished → had finished.","her finishing"),
 R("“Where do you live?” he asked me.","He asked me",["where I lived."],"Câu hỏi gián tiếp bỏ do, chủ ngữ đứng trước động từ.","did do you"),
 R("“Are you busy?” she asked me.","She asked me",["if I was busy.","whether I was busy."],"Câu hỏi có/không dùng if hoặc whether.","that am"),
 R("“Please close the door,” the teacher said to us.","The teacher asked us",["to close the door."],"Lời yêu cầu: ask somebody to + V.","closed that"),
 R("“Don't touch that,” Mum said to me.","Mum told me",["not to touch that.","to not touch that."],"Mệnh lệnh phủ định: tell somebody not to + V.","don't touching"),
 R("“I saw him yesterday,” Linh said.","Linh said",["she had seen him the day before.","that she had seen him the day before.","she had seen him the previous day.","that she had seen him the previous day."],"saw → had seen, yesterday → the day before.","seeing has"),
 R("“Did you call the client?” my boss asked.","My boss asked me",["if I had called the client.","whether I had called the client.","if I called the client.","whether I called the client."],"Quá khứ đơn thường lùi thành quá khứ hoàn thành: had called.","did do"),
 R("“What time does the shop open?” the woman asked.","The woman asked",["what time the shop opened."],"Bỏ does, động từ đứng sau chủ ngữ và lùi thì: opened.","did does")
]},
{id:"enough", e:"⚖️", name:"too, enough, so, such", sub:"Quá… đến nỗi, đủ… để",
 rules:["<b>too + tính từ + (for somebody) + to V</b>: quá… nên không thể.",
  "<b>tính từ + enough + to V</b>: đủ… để. enough đứng <b>sau</b> tính từ.",
  "<b>so + tính từ + that</b>, còn <b>such + (a/an) + tính từ + danh từ + that</b>."],
 ex:[["The soup is too hot to eat.","Súp nóng quá, chưa ăn được."],["She is old enough to vote.","Cô ấy đủ tuổi đi bầu."],["It was such a long day that I went to bed early.","Ngày dài đến mức mình đi ngủ sớm."]],
 qs:[
 R("This coffee is so hot that I can't drink it.","This coffee is",["too hot to drink.","too hot for me to drink."],"too… to: không lặp lại “it” ở cuối.","so that"),
 R("He is too young to drive.","He isn't",["old enough to drive."],"too young = not old enough.","too young so"),
 R("The box was so heavy that she couldn't lift it.","The box was too heavy",["for her to lift."],"for + tân ngữ (her) + to V, không thêm “it”.","she it"),
 R("It was such a cold day that we stayed home.","The day was",["so cold that we stayed home.","so cold we stayed home."],"so + tính từ, không có danh từ theo sau.","such a"),
 R("The film was so boring that I fell asleep.","It was such",["a boring film that I fell asleep.","a boring film I fell asleep."],"such + a + tính từ + danh từ đếm được số ít.","so an"),
 R("She is so kind that everyone likes her.","She is such",["a kind person that everyone likes her.","a kind person everyone likes her."],"such a kind person.","so people"),
 R("The weather was so nice that we went out.","It was such",["nice weather that we went out.","nice weather we went out."],"weather không đếm được nên không có “a”.","a so"),
 R("These shoes are too small for me.","These shoes aren't",["big enough for me."],"too small = not big enough.","too small"),
 R("The room is not large enough to hold 50 people.","The room is",["too small to hold 50 people."],"not large enough = too small.","large enough"),
 R("There was so much noise that I couldn't sleep.","There was",["too much noise for me to sleep.","too much noise to sleep."],"noise không đếm được: too much noise.","many so"),
 R("He spoke so fast that we couldn't understand him.","He spoke too fast",["for us to understand.","for us to understand him.","to understand.","to understand him."],"too fast for us to understand.","we so"),
 R("I'm too tired to go out tonight.","I'm so tired that",["I can't go out tonight.","tonight I can't go out."],"Sau so… that là một mệnh đề đủ chủ ngữ và động từ.","to too")
]},
{id:"if", e:"🔀", name:"Câu điều kiện loại 1, 2", sub:"If…, will / would",
 rules:["<b>Loại 1</b> (có thể xảy ra): If + hiện tại đơn, <b>will</b> + V.",
  "<b>Loại 2</b> (trái với hiện tại, giả định): If + quá khứ đơn, <b>would / could</b> + V. Với be thường dùng <b>were</b>.",
  "<b>unless</b> = if… not."],
 ex:[["If it is sunny, we will walk.","Nếu trời nắng, mình sẽ đi bộ."],["If I had a car, I would drive you home.","Nếu có ô tô thì mình đã chở bạn về."],["If I were you, I would say yes.","Nếu là bạn, mình sẽ đồng ý."]],
 qs:[
 R("Study hard and you will pass.","If you study hard,",["you will pass."],"Loại 1: hiện tại đơn, will + V.","would passed"),
 R("Hurry up, or you will miss the bus.","If you don't hurry,",["you will miss the bus."],"“or” ở đây nghĩa là nếu không thì.","would missed"),
 R("I don't have time, so I can't help you.","If I had time,",["I could help you.","I would help you."],"Trái với hiện tại: loại 2.","can will"),
 R("She isn't here, so we can't ask her.","If she were here,",["we could ask her."],"can → could trong câu loại 2.","can she"),
 R("You won't get a discount unless you order today.","If you don't",["order today, you won't get a discount."],"unless you order = if you don't order.","doesn't would"),
 R("I'm not rich, so I don't travel much.","If I were rich,",["I would travel more."],"Loại 2: would + V nguyên mẫu.","will travelled"),
 R("It may rain. In that case, we will cancel the picnic.","If it rains,",["we will cancel the picnic."],"Có thể xảy ra: loại 1.","would rained"),
 R("He doesn't exercise, so he feels tired.","If he exercised,",["he wouldn't feel so tired.","he wouldn't feel tired."],"Loại 2 phủ định: wouldn't + V.","won't felt"),
 R("Do you need anything? Then call me.","If you need anything,",["call me.","please call me.","call me please."],"Mệnh đề chính có thể là câu mệnh lệnh.","will calling you"),
 R("I can't speak Japanese, so I won't apply for that job.","If I could speak Japanese,",["I would apply for that job."],"Loại 2: could ở vế if, would ở vế chính.","will can"),
 R("We can't finish on time without your help.","If you don't help us,",["we won't finish on time.","we can't finish on time."],"without your help = if you don't help us.","would finishing"),
 R("I don't know her number, so I can't text her.","If I knew her number,",["I could text her.","I would text her."],"know → knew vì đang giả định.","can know")
]},
{id:"compare", e:"📊", name:"So sánh", sub:"hơn, nhất, not as… as",
 rules:["<b>Hơn</b>: tính từ ngắn + er + than, tính từ dài dùng more… than.",
  "<b>Nhất</b>: the + -est, hoặc the most…  Bất quy tắc: good → better → the best.",
  "<b>Không bằng</b>: not as + tính từ + as. A is not as big as B = B is bigger than A."],
 ex:[["Hanoi is colder than Saigon in winter.","Mùa đông Hà Nội lạnh hơn Sài Gòn."],["This is the best coffee in town.","Đây là cà phê ngon nhất vùng."],["My desk isn't as tidy as yours.","Bàn mình không gọn bằng bàn bạn."]],
 qs:[
 R("No one in the team is taller than Minh.","Minh is",["the tallest person in the team.","the tallest in the team."],"Không ai cao hơn nghĩa là cao nhất.","taller than"),
 R("This is the most expensive bag in the shop.","No other bag in the shop is",["as expensive as this one.","more expensive than this one.","as expensive as this.","more expensive than this."],"Không túi nào đắt bằng chiếc này.","most the"),
 R("My bag is lighter than yours.","Your bag isn't",["as light as mine."],"not as light as = nặng hơn.","lighter than"),
 R("Hoa is not as old as Nam.","Nam is",["older than Hoa."],"Đảo chủ ngữ thì chuyển sang so sánh hơn.","as elder"),
 R("Nothing in this job is more difficult than the reports.","The reports are",["the most difficult thing in this job."],"Tính từ dài: the most difficult.","more than"),
 R("The first test was easier than the second one.","The second test was",["more difficult than the first one.","harder than the first one.","more difficult than the first.","harder than the first."],"harder hoặc more difficult, không nói “more harder”.","easier most"),
 R("Trains are not as fast as planes.","Planes are",["faster than trains."],"fast → faster.","more fast"),
 R("I've never seen a better film than this.","This is",["the best film I have ever seen.","the best film I have seen.","the best I have ever seen.","the best I have seen."],"the best… I have ever seen: hay nhất từ trước đến nay.","better than"),
 R("No month is as busy as December for us.","December is",["our busiest month.","the busiest month for us.","the busiest month.","the busiest for us."],"busy → busiest.","more busy"),
 R("He drives more carefully than his brother.","His brother doesn't drive as",["carefully as he does.","carefully as him.","carefully as he."],"as + trạng từ + as.","careful than"),
 R("This phone is cheaper than all the others.","This is",["the cheapest phone of all.","the cheapest of all.","the cheapest phone.","the cheapest."],"Rẻ hơn mọi máy khác là rẻ nhất.","cheaper than"),
 R("My old flat was not as big as this one.","This flat is",["bigger than my old one.","bigger than my old flat."],"big → bigger (gấp đôi g).","more big")
]},
{id:"usedto", e:"🕰️", name:"used to, would", sub:"Thói quen trong quá khứ",
 rules:["<b>used to + V</b>: thói quen hoặc trạng thái ngày xưa, nay không còn.",
  "<b>would + V</b>: chỉ dùng cho <b>hành động</b> lặp lại, không dùng cho trạng thái (be, have, like, live).",
  "Phủ định và câu hỏi: didn't <b>use</b> to…, Did you <b>use</b> to…?"],
 ex:[["I used to live in Da Nang.","Trước đây mình sống ở Đà Nẵng."],["My father would read to me at night.","Tối tối bố hay đọc truyện cho mình."],["Did you use to play football?","Trước đây bạn có hay đá bóng không?"]],
 qs:[
 R("I smoked a lot in the past, but not now.","I used",["to smoke a lot."],"used to + động từ nguyên mẫu.","smoking would"),
 R("As children, we swam in that river every summer.","As children, we",["would swim in that river every summer.","used to swim in that river every summer.","would swim every summer in that river.","used to swim every summer in that river."],"Hành động lặp lại: would hay used to đều được.","swimming use"),
 R("There was a cinema here, but not any more.","There used",["to be a cinema here."],"there used to be: trước đây từng có.","have being"),
 R("She didn't like coffee before, but now she does.","She didn't",["use to like coffee."],"Sau didn't là use, không có d.","used liking"),
 R("Did you live in Hue in the past?","Did you",["use to live in Hue?"],"Sau did là use to.","used living"),
 R("My grandma told me stories every night when I was little.","When I was little, my grandma",["would tell me stories every night.","used to tell me stories every night.","would tell stories to me every night.","used to tell stories to me every night."],"Thói quen lặp lại mỗi tối.","telling say"),
 R("He had long hair when he was a student.","He used",["to have long hair when he was a student."],"have (sở hữu) là trạng thái nên dùng used to.","would having"),
 R("I usually took the bus, but now I drive.","I used to",["take the bus, but now I drive.","take the bus, but I drive now.","take the bus, but I now drive."],"used to đối lập thói quen cũ với hiện tại.","took driving"),
 R("I wake up early now, but I didn't before.","I didn't",["use to wake up early."],"didn't use to: trước đây không hay.","used waking"),
 R("As a child, I was afraid of dogs, but not now.","As a child, I",["used to be afraid of dogs."],"be afraid là trạng thái nên không dùng would.","would being"),
 R("On Sundays, Dad always cooked breakfast for us.","Dad",["would cook breakfast for us on Sundays.","used to cook breakfast for us on Sundays.","would cook us breakfast on Sundays.","used to cook us breakfast on Sundays.","would cook breakfast on Sundays for us.","used to cook breakfast on Sundays for us."],"Việc làm đều đặn ngày xưa.","cooking use"),
 R("We worked late every Friday, but we don't any more.","We used",["to work late every Friday."],"used to + V.","working would")
]},
{id:"relative", e:"🔗", name:"Mệnh đề quan hệ", sub:"Ghép câu bằng who, which, that",
 rules:["<b>who</b> thay cho người, <b>which</b> thay cho vật, <b>that</b> dùng được cho cả hai (mệnh đề xác định).",
  "Đặt mệnh đề ngay <b>sau danh từ</b> nó bổ nghĩa, và không lặp lại he, she, it.",
  "Nếu who/which/that là <b>tân ngữ</b> thì có thể lược bỏ: the book (that) I read."],
 ex:[["I know a man who repairs cameras.","Mình biết một người sửa máy ảnh."],["This is the bus which goes to the airport.","Đây là xe buýt đi sân bay."],["The cake you made was delicious.","Cái bánh bạn làm ngon lắm."]],
 qs:[
 R("I have a friend. She speaks Japanese.","I have a friend",["who speaks Japanese.","that speaks Japanese."],"Người: who (hoặc that), bỏ “she”.","which she"),
 R("This is the phone. I bought it last week.","This is the phone",["that I bought last week.","which I bought last week.","I bought last week."],"Tân ngữ nên lược được, và bỏ “it”.","it who"),
 R("The man is my boss. He is wearing a blue shirt.","The man",["who is wearing a blue shirt is my boss.","that is wearing a blue shirt is my boss.","wearing a blue shirt is my boss.","who is my boss is wearing a blue shirt.","that is my boss is wearing a blue shirt."],"Mệnh đề quan hệ chen ngay sau “The man”.","which he"),
 R("We sell cameras. The cameras are made in Japan.","We sell cameras",["which are made in Japan.","that are made in Japan.","made in Japan."],"Vật: which hoặc that.","who they"),
 R("She's the designer. She made our logo.","She's the designer",["who made our logo.","that made our logo."],"who + động từ.","which she"),
 R("We stayed at a hotel. It was lovely.","The hotel",["that we stayed at was lovely.","which we stayed at was lovely.","we stayed at was lovely.","at which we stayed was lovely."],"Giữ giới từ at (stay at a hotel).","who it"),
 R("The email is from a client. It arrived this morning.","The email",["that arrived this morning is from a client.","which arrived this morning is from a client.","that is from a client arrived this morning.","which is from a client arrived this morning."],"Một ý đi vào mệnh đề quan hệ, ý kia làm vị ngữ chính.","who it"),
 R("Do you know the girl? Tom is talking to her.","Do you know the girl",["Tom is talking to?","who Tom is talking to?","that Tom is talking to?"],"her đã được thay thế nên không nhắc lại.","which her"),
 R("I need an app. It helps me learn new words.","I need an app",["that helps me learn new words.","which helps me learn new words."],"Chủ ngữ của mệnh đề nên không lược được that/which.","who it"),
 R("Some people live next door. They are very friendly.","The people",["who live next door are very friendly.","that live next door are very friendly.","who are very friendly live next door.","that are very friendly live next door."],"people là số nhiều: who live.","which lives"),
 R("He gave me a book. The book was really useful.","He gave me a book",["that was really useful.","which was really useful."],"Vật làm chủ ngữ: that hoặc which.","who it"),
 R("The report is on your desk. You asked for it.","The report",["you asked for is on your desk.","that you asked for is on your desk.","which you asked for is on your desk.","for which you asked is on your desk."],"ask for giữ nguyên for, bỏ “it”.","who it")
]},
{id:"polite", e:"🤝", name:"Lịch sự nơi công sở", sub:"Từ câu thẳng sang lời đề nghị",
 rules:["Nhờ vả: <b>Could you (please) + V?</b> hoặc <b>Would you mind + V-ing?</b>",
  "Muốn gì đó: <b>I would like…</b> thay cho I want. Xin gì đó: <b>May I have…?</b>",
  "Từ chối, báo tin không vui: mở đầu bằng <b>I'm afraid…</b>"],
 ex:[["Could you please confirm the date?","Bạn xác nhận giúp ngày được không?"],["Would you mind sending it again?","Bạn gửi lại giúp mình được không?"],["I'm afraid we are fully booked.","Rất tiếc là chúng tôi đã kín chỗ."]],
 qs:[
 R("Send me the file.","Could you please",["send me the file?","send the file to me?"],"Sau Could you please là động từ nguyên mẫu.","sending sent"),
 R("Wait a moment.","Would you mind",["waiting a moment?"],"mind + V-ing.","wait to"),
 R("I want a refund.","I would like",["a refund, please.","a refund.","to get a refund.","to get a refund, please."],"would like + danh từ hoặc to V.","wanting want"),
 R("How much is it?","Could you tell me",["how much it is?"],"Câu hỏi lồng trong câu khác giữ trật tự câu kể: how much it is.","does do"),
 R("Call me back this afternoon.","Would it be possible",["for you to call me back this afternoon?","to call me back this afternoon?"],"Would it be possible for you to + V: cách nhờ rất nhã nhặn.","calling that"),
 R("You have to pay by Friday.","We would appreciate it if you",["could pay by Friday.","would pay by Friday."],"Sau “if you” dùng could hoặc would cho mềm.","must paying"),
 R("Give me your phone number.","May I please have",["your phone number?"],"May I have…? lịch sự hơn Give me.","you give"),
 R("Help me with this spreadsheet.","Would you mind",["helping me with this spreadsheet?"],"mind + V-ing, help somebody with something.","help to"),
 R("We can't meet on Monday.","I'm afraid",["we won't be able to meet on Monday.","that we won't be able to meet on Monday."],"I'm afraid làm lời từ chối bớt cứng.","unable"),
 R("I need the report today.","Would you be able to",["send me the report today?"],"Would you be able to + V: hỏi xem người kia có làm được không.","sending sent"),
 R("Don't be late.","Could you please try",["to be on time?","not to be late?","to not be late?"],"Nói theo hướng tích cực (on time) nghe nhẹ hơn.","don't being"),
 R("Reply soon.","I look forward to",["hearing from you soon."],"look forward to + V-ing.","hear heard")
]}
];

/* bỏ dấu câu cuối để so đáp án */
const bare = s => s.replace(/[.?!]$/,"");
const endMark = x => (x.a[0].match(/[.?!]$/)||["."])[0];
const full = (x,ans) => x.start+" "+bare(ans==null?x.a[0]:ans)+endMark(x);
const tilesOf = x => {
  const need={};
  x.a.forEach(a=>{ const c={}; bare(a).split(" ").forEach(w=>c[w]=(c[w]||0)+1); Object.keys(c).forEach(w=>need[w]=Math.max(need[w]||0,c[w])); });
  return Object.keys(need).flatMap(w=>Array(need[w]).fill(w)).concat(x.extra);
};
const say = t => `<button class="btn icon sm" data-say="${esc(t)}" aria-label="Nghe">${A.ic("speaker")}</button>`;
const best = id => ((A.state.flags.rewrite||{})[id]);
const BASE = "/practice/rewrite";

route(/^\/practice\/rewrite$/, ()=>{
  const v=view();
  const done=UNITS.filter(u=>best(u.id)!=null).length;
  v.innerHTML=`<div class="rw">${A.backLink("/train","Luyện tập")}<div class="eyebrow">Bài học và luyện tập</div><h1 class="display">Viết lại câu</h1><p class="sub">8 bài trình độ B1–B2. Đọc quy tắc, nghe ví dụ rồi chạm vào các ô từ để viết lại 12 câu. Bạn đã làm ${done}/${UNITS.length} bài.</p>
    <div class="dr-list">${UNITS.map(u=>{ const b=best(u.id); return `<a class="dr-row" href="#${BASE}/${u.id}"><span class="e">${u.e}</span><span class="t"><b>${esc(u.name)}</b><span>${esc(u.sub)}</span></span><span class="dr-best ${b==null?"none":""}">${b==null?"Chưa làm":"Tốt nhất "+b+"/"+u.qs.length}</span></a>`; }).join("")}</div></div>`;
});

route(/^\/practice\/rewrite\/(\w+)$/, id=>{
  const v=view(); const u=UNITS.find(x=>x.id===id);
  if(!u){ v.innerHTML=`${A.backLink(BASE,"Viết lại câu")}<p class="sub">Không tìm thấy bài này.</p>`; return; }
  const back=A.backLink(BASE,"Viết lại câu");
  const top=()=>window.scrollTo({top:0,behavior:"instant"});

  const lesson=()=>{
    v.innerHTML=`<div class="rw">${back}<div class="eyebrow">Bài học</div><h1 class="display">${esc(u.name)}</h1>
      <div class="rw-card"><b>Quy tắc</b><ul>${u.rules.map(r=>`<li>${r}</li>`).join("")}</ul></div>
      <div class="rw-card"><b>Ví dụ</b>${u.ex.map(([en,vi])=>`<div class="rw-ex">${say(en)}<div><b>${esc(en)}</b><span>${esc(vi)}</span></div></div>`).join("")}</div>
      <div class="dr-acts"><button class="btn primary lg" id="rwGo">Làm ${u.qs.length} câu</button></div></div>`;
    $("#rwGo",v).onclick=quiz;
  };

  const quiz=()=>{
    const qs=A.shuffle(u.qs.slice()); let i=0, score=0; const missed=[];
    const show=()=>{
      const x=qs[i]; let tiles=A.shuffle(tilesOf(x)); const built=[]; let checked=false;
      if(bare(x.a[0]).startsWith(tiles.slice(0,3).join(" "))) tiles=tiles.slice().reverse();
      v.innerHTML=`<div class="rw">${back}<div class="dr-top"><div class="dr-bar"><i style="width:${i/qs.length*100}%"></i></div><div class="dr-n">${i+1}/${qs.length}</div></div>
        <div class="dr-q"><div class="dr-mode">Viết lại câu, giữ nguyên ý</div><div class="rw-orig">${say(x.o)}<div class="rw-q">${esc(x.o)}</div></div></div>
        <div class="rw-line" id="rwLine"></div><div class="rw-pool">${tiles.map((w,k)=>`<button class="rw-tile" data-k="${k}">${esc(w)}</button>`).join("")}</div>
        <p class="muted small" style="text-align:center">Chạm từ để ghép, chạm lại từ đã chọn để bỏ ra. Có thể dư vài từ.</p>
        <div id="rwFb" aria-live="polite"></div><div class="dr-acts" id="rwActs"><button class="btn primary" id="rwOk" disabled>Kiểm tra</button><button class="btn" id="rwClr">Xóa hết</button></div></div>`;
      top();

      const line=$("#rwLine",v);
      const draw=()=>{
        line.innerHTML=`<b>${esc(x.start)}</b>${built.map((k,n)=>`<button class="rw-tile" data-n="${n}"${checked?" disabled":""}>${esc(tiles[k])}</button>`).join("")}<b>${built.length?"":"… "}${endMark(x)}</b>`;
        $$("[data-n]",line).forEach(b=>b.onclick=()=>{ if(checked) return; built.splice(+b.dataset.n,1); draw(); });
        $$(".rw-pool .rw-tile",v).forEach(b=>b.classList.toggle("used",built.includes(+b.dataset.k)));
        const ok=$("#rwOk",v); if(ok) ok.disabled=!built.length;
      };
      $$(".rw-pool .rw-tile",v).forEach(b=>b.onclick=()=>{ const k=+b.dataset.k; if(checked||built.includes(k)) return; built.push(k); draw(); });
      $("#rwClr",v).onclick=()=>{ built.length=0; draw(); };
      $("#rwOk",v).onclick=()=>{
        if(checked||!built.length) return; checked=true;
        const got=built.map(k=>tiles[k]).join(" ");
        const hit=x.a.find(a=>bare(a)===got); const ok=hit!=null;
        if(ok) score++; else missed.push({x,picked:got});
        try{ Fun.sfx(ok?"right":"wrong"); }catch(e){}
        draw(); line.classList.add(ok?"right":"wrong");
        $$(".rw-pool .rw-tile",v).forEach(b=>b.disabled=true);
        const model=full(x), others=x.a.filter(a=>bare(a)!==bare(ok?hit:x.a[0])).slice(0,3);
        $("#rwFb",v).innerHTML=`<div class="rw-why"><b class="${ok?"ok":"no"}">${ok?"Đúng rồi!":"Chưa đúng."}</b><div>${esc(x.why)}</div><div class="rw-ex">${say(model)}<div><span>Câu mẫu</span><b>${esc(model)}</b></div></div>${others.length?`<div style="margin-top:8px"><small class="muted">Cũng đúng: ${others.map(a=>esc(full(x,a))).join(" / ")}</small></div>`:""}</div>`;
        $("#rwActs",v).innerHTML=`<button class="btn primary" id="rwNx">${i+1<qs.length?"Câu tiếp":"Xem kết quả"}</button>`;
        const nx=$("#rwNx",v); nx.onclick=()=>{ i++; i<qs.length?show():end(); };
        nx.scrollIntoView({behavior:"smooth",block:"nearest"});
      };
      draw();
    };

    const end=()=>{
      const f=A.state.flags; f.rewrite=f.rewrite||{}; const prev=f.rewrite[u.id]; const isBest=prev==null||score>prev; if(isBest) f.rewrite[u.id]=score;
      const n=qs.length, xp=5+score;
      A.addXP(xp); A.save();
      if(score>=n*.8){ try{ A.confetti(); Fun.sfx("level"); }catch(e){} }
      const msg=score===n?"Trọn điểm, quá đỉnh!":score>=n*.8?"Rất tốt!":score>=n*.5?"Khá ổn, làm thêm một lượt nữa nhé.":"Chưa chắc lắm, đọc lại phần quy tắc rồi thử lại nhé.";
      const next=UNITS[UNITS.indexOf(u)+1];
      const review=missed.map(({x,picked})=>{ const s=full(x);
        return `<div><small>Câu gốc: ${esc(x.o)}</small><div class="rw-ex">${say(s)}<div><b>${esc(s)}</b></div></div><small>Bạn ghép: ${esc(full(x,picked))}</small>${esc(x.why)}</div>`;
      }).join("");
      v.innerHTML=`<div class="rw">${back}<div class="dr-end"><div class="dr-big">${score>=n*.8?"🎉":score>=n*.5?"👍":"💪"}</div><div class="dr-score">${score}/${n}</div><p class="sub">${msg}${isBest&&prev!=null?" Kỷ lục mới của bài này.":""}</p><p class="muted small">+${xp} XP</p>
        ${missed.length?`<h3 style="text-align:left;margin:18px 0 0">Xem lại câu sai (${missed.length})</h3><div class="rw-rv">${review}</div>`:`<p class="muted">Không sai câu nào.</p>`}
        <div class="dr-acts">${next?`<a class="btn primary" href="#${BASE}/${next.id}">Bài tiếp: ${esc(next.name)}</a>`:""}<button class="btn" id="rwAgain">Làm lại bài này</button><button class="btn" id="rwRead">Đọc lại quy tắc</button><a class="btn" href="#${BASE}">Chọn bài khác</a></div></div></div>`;
      top();
      $("#rwAgain",v).onclick=quiz;
      $("#rwRead",v).onclick=()=>{ lesson(); top(); };
    };
    show();
  };
  lesson();
});
})();
