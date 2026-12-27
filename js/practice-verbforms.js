/* Cacao English — V-ing hay to V?
   8 bài, mỗi bài 1 thẻ quy tắc + ví dụ nghe được, lỗi người Việt hay mắc và 12 câu (4 câu mỗi dạng).
   G(câu có ___, [ĐÚNG, sai, sai], giải thích) — chọn dạng đúng
   S([các phần của câu], vị trí phần sai (từ 0), phần sửa lại, giải thích) — tìm chỗ sai
   R(câu gốc, [ĐÚNG, sai, sai], giải thích) — viết lại, chọn bản đúng nhất */
(function(){
const A = window.App; if (!A) return;
const {route,view,$,$$,esc} = A;
if (!document.querySelector('link[href*="css/drill.css"]')){ const l=document.createElement("link"); l.rel="stylesheet"; l.href="css/drill.css"; document.head.appendChild(l); }
if (!document.getElementById("cz-css")){ const s=document.createElement("style"); s.id="cz-css"; s.textContent=`
.cz{padding-bottom:110px}
#czNx{scroll-margin-bottom:120px}
.cz-card{padding:18px 16px;border-radius:var(--r-lg);border:1px solid var(--stroke);background:var(--surface-hi);margin:12px 0}
.cz-card h3{margin:0 0 6px;font-size:18px}
.cz-card p{margin:0 0 6px;line-height:1.55}
.cz-ex{display:flex;gap:10px;align-items:center;padding:10px 0;border-top:1px solid var(--stroke)}
.cz-ex:last-child{padding-bottom:0}
.cz .btn{min-height:44px}
.cz-q,.cz-ex div,.cz-mis,.cz-why,.cz-rv>div{overflow-wrap:anywhere}
.cz-ex .btn{flex:0 0 auto;min-width:44px;min-height:44px}
.cz-ex div{min-width:0}.cz-ex b{display:block;font-weight:600;line-height:1.4}.cz-ex span{font-size:13px;color:var(--ink3)}
.cz-q{font-size:20px;font-weight:700;line-height:1.45}
.cz-why{margin-top:14px;padding:14px 16px;border-radius:var(--r-md);border:1px solid var(--stroke);border-left:4px solid var(--accent);background:var(--surface-hi);line-height:1.5}
.cz-why b.ok{color:var(--good)}.cz-why b.no{color:var(--bad)}
.cz-why .cz-ex{border:0;padding:10px 0 0}
.cz-rv{display:grid;gap:10px;text-align:left;margin:10px 0}
.cz-rv>div{padding:12px 14px;border-radius:var(--r-md);border:1px solid var(--stroke);background:var(--surface-hi);line-height:1.5}
.cz-rv .cz-ex{border:0;padding:0 0 6px}
.cz-rv small{display:block;color:var(--ink3)}
.cz-mis{padding:10px 0;border-top:1px solid var(--stroke);line-height:1.5}
.cz-mis s{color:var(--bad)}.cz-mis b{color:var(--good)}.cz-mis span{display:block;font-size:13px;color:var(--ink3)}
`; document.head.appendChild(s); }

const C = (h,vi,ex) => ({h,vi,ex});
const G = (q,o,why) => ({t:"g",q,o,why});
const S = (p,bad,fix,why) => ({t:"s",p,bad,fix,why});
const R = (q,o,why) => ({t:"r",q,o,why});

const UNITS = [
{id:"ing", e:"🔁", name:"Động từ + V-ing", sub:"enjoy, finish, avoid, mind, suggest",
 card:C("Sau các động từ này là V-ing","<b>enjoy, finish, avoid, mind, suggest</b> đi với <b>V-ing</b>, không đi với to V. Dạng phủ định là <b>not + V-ing</b>. Với suggest, muốn nói ai nên làm thì dùng <b>suggest that + người + động từ</b>.",
  [["I enjoy cooking at the weekend.","Mình thích nấu ăn vào cuối tuần."],["Have you finished writing the report?","Bạn viết xong báo cáo chưa?"],["Do you mind waiting a few minutes?","Bạn chờ vài phút được không?"],["She suggested meeting on Friday.","Cô ấy đề xuất họp vào thứ Sáu."]]),
 mis:[["He suggested to take a taxi.","He suggested taking a taxi.","suggest không đi với to V."],["I enjoy to read at night.","I enjoy reading at night.","enjoy + V-ing."],["She suggested me to rest.","She suggested that I rest.","Không nói suggest someone to do."]],
 qs:[
  G("I really enjoy ___ in the sea.",["swimming","to swim","swim"],"enjoy + V-ing."),
  G("Have you finished ___ the invoices?",["checking","to check","check"],"finish + V-ing."),
  G("I try to avoid ___ during rush hour.",["driving","to drive","drive"],"avoid + V-ing."),
  G("Would you mind ___ the window?",["closing","to close","close"],"Would you mind + V-ing để nhờ lịch sự."),
  S(["My boss suggested","to start","earlier."],1,"starting","suggest + V-ing."),
  S(["The children enjoy","to play","in the park."],1,"playing","enjoy + V-ing."),
  S(["I don't mind","to work","on Saturday."],1,"working","mind + V-ing."),
  S(["When will you finish","paint","the kitchen?"],1,"painting","finish + V-ing."),
  R("Let's have pizza. That was Mai's idea.",["Mai suggested having pizza.","Mai suggested to have pizza.","Mai suggested us to have pizza."],"suggest + V-ing, không dùng to V."),
  R("I don't eat late. I do this on purpose.",["I avoid eating late.","I avoid to eat late.","I avoid eat late."],"avoid + V-ing."),
  R("Can you turn the music down, please?",["Would you mind turning the music down?","Would you mind to turn the music down?","Would you mind turn the music down?"],"Would you mind + V-ing."),
  R("I walk to work. I like every minute of it.",["I enjoy walking to work.","I enjoy to walk to work.","I enjoy walk to work."],"enjoy + V-ing.")
 ]},
{id:"tov", e:"🎯", name:"Động từ + to V", sub:"want, decide, hope, plan, agree",
 card:C("Sau các động từ này là to V","<b>want, decide, hope, plan, agree</b> đi với <b>to + động từ nguyên mẫu</b>. Dạng phủ định là <b>not to V</b>. Sau to vẫn giữ động từ nguyên mẫu, không thêm -ing hay -ed.",
  [["I want to learn Japanese.","Mình muốn học tiếng Nhật."],["We decided to stay at home.","Chúng mình quyết định ở nhà."],["I hope to see you soon.","Mình mong sớm gặp bạn."],["He agreed not to tell anyone.","Anh ấy đồng ý không kể với ai."]]),
 mis:[["I want going home.","I want to go home.","want + to V."],["She decided don't go.","She decided not to go.","Phủ định là not to V, không dùng don't."],["They agreed helping us.","They agreed to help us.","agree + to V."]],
 qs:[
  G("We've decided ___ a bigger flat.",["to rent","renting","rent"],"decide + to V."),
  G("I hope ___ the exam this time.",["to pass","passing","pass"],"hope + to V."),
  G("She wants ___ a nurse.",["to become","becoming","become"],"want + to V."),
  G("The landlord agreed ___ the rent.",["to lower","lowering","lower"],"agree + to V."),
  S(["We are planning","visit","Da Lat in June."],1,"to visit","plan + to V."),
  S(["I don't want","going","to bed yet."],1,"to go","want + to V."),
  S(["He decided","to sold","his motorbike."],1,"to sell","Sau to là động từ nguyên mẫu."),
  S(["They agreed","meeting","us at the station."],1,"to meet","agree + to V."),
  R("I won't buy a car this year. That is my decision.",["I've decided not to buy a car this year.","I've decided not buying a car this year.","I've decided to not buying a car this year."],"decide + not to V."),
  R("Nam would love to work abroad one day. He thinks it may happen.",["Nam hopes to work abroad one day.","Nam hopes working abroad one day.","Nam hopes work abroad one day."],"hope + to V."),
  R("\"OK, I'll help you move,\" said Lan.",["Lan agreed to help me move.","Lan agreed helping me move.","Lan agreed me to help move."],"agree + to V."),
  R("We have a plan for May: we will open a second shop.",["We plan to open a second shop in May.","We plan to opening a second shop in May.","We plan open a second shop in May."],"plan + to V.")
 ]},
{id:"object", e:"🗣️", name:"Động từ + người + to V", sub:"ask, tell, want someone to",
 card:C("Nhờ, bảo, muốn ai làm gì","<b>ask / tell / want + người + to V</b>. Người đứng ngay sau động từ, dùng dạng tân ngữ: <b>me, him, her, us, them</b>. Phủ định là <b>người + not to V</b>. Không nói want that somebody does.",
  [["My mum asked me to buy some eggs.","Mẹ nhờ mình mua trứng."],["The doctor told him to drink more water.","Bác sĩ bảo anh ấy uống nhiều nước hơn."],["I want you to meet my team.","Mình muốn bạn gặp nhóm của mình."],["She told us not to worry.","Cô ấy bảo chúng tôi đừng lo."]]),
 mis:[["I want that you help me.","I want you to help me.","want + người + to V, không dùng that."],["He told to me to wait.","He told me to wait.","tell đi thẳng với người, không có to."],["She asked me don't be late.","She asked me not to be late.","Phủ định là not to V."]],
 qs:[
  G("My parents want me ___ a doctor.",["to be","being","be"],"want + người + to V."),
  G("The teacher told ___ to open our books.",["us","we","to us"],"tell + tân ngữ: us."),
  G("He asked me ___ anyone.",["not to tell","to not telling","don't tell"],"ask + người + not to V."),
  G("Can I ask you ___ this form?",["to sign","signing","sign"],"ask + người + to V."),
  S(["I want","that you listen","to me."],1,"you to listen","want + người + to V."),
  S(["The guard told","to us","to wait outside."],1,"us","tell + người, không có to."),
  S(["She asked him","sending","the photos."],1,"to send","ask + người + to V."),
  S(["My boss told me","don't share","the file."],1,"not to share","Phủ định: not to V."),
  R("\"Please carry this bag,\" Grandma said to me.",["Grandma asked me to carry the bag.","Grandma asked me carrying the bag.","Grandma asked to me to carry the bag."],"ask + người + to V."),
  R("\"Don't touch the oven!\" Dad said to the kids.",["Dad told the kids not to touch the oven.","Dad told the kids don't touch the oven.","Dad told to the kids not to touch the oven."],"tell + người + not to V."),
  R("You should come to my party. I would like that.",["I want you to come to my party.","I want that you come to my party.","I want you come to my party."],"want + người + to V."),
  R("\"Could you call back later?\" the receptionist said to him.",["The receptionist asked him to call back later.","The receptionist asked he to call back later.","The receptionist asked him call back later."],"Tân ngữ him, sau đó là to V.")
 ]},
{id:"meaning", e:"🔀", name:"Đổi dạng là đổi nghĩa", sub:"stop, remember, forget, try",
 card:C("Việc đã làm hay việc cần làm?","<b>stop doing</b>: bỏ, ngừng việc đang làm. <b>stop to do</b>: dừng lại để làm việc khác. <b>remember / forget doing</b>: nhớ, quên việc đã xảy ra. <b>remember / forget to do</b>: nhớ, quên việc cần làm. <b>try to do</b>: cố gắng. <b>try doing</b>: làm thử xem có ổn không.",
  [["He stopped smoking last year.","Năm ngoái anh ấy bỏ thuốc."],["We stopped to buy some water.","Chúng tôi dừng lại để mua nước."],["Remember to lock the door.","Nhớ khóa cửa nhé."],["I remember meeting her in Hue.","Mình nhớ là đã gặp cô ấy ở Huế."],["Try adding a little salt.","Thử cho thêm chút muối xem."]]),
 mis:[["Don't forget sending the email.","Don't forget to send the email.","Việc chưa làm: forget to V."],["I stopped to drink coffee for my health.","I stopped drinking coffee for my health.","Bỏ cà phê là stop drinking."],["I'm trying learn to swim.","I'm trying to learn to swim.","Cố gắng: try to V."]],
 qs:[
  G("Please remember ___ the lights when you leave tonight.",["to turn off","turning off","turn off"],"Việc cần làm tối nay: remember to V."),
  G("My dad stopped ___ two years ago and feels much healthier now.",["smoking","to smoke","smoke"],"Bỏ thuốc: stop + V-ing."),
  G("I'll never forget ___ snow for the first time on that trip.",["seeing","to see","see"],"Kỷ niệm đã xảy ra: forget + V-ing."),
  G("We were hungry, so halfway home we stopped ___ something.",["to eat","eating","eat"],"Dừng lại để ăn: stop to V."),
  S(["I clearly remember","to pay","this bill last week."],1,"paying","Đã trả rồi và còn nhớ: remember + V-ing."),
  S(["Sorry, I forgot","bringing","your book, so I don't have it."],1,"to bring","Việc cần làm mà quên: forget to V."),
  S(["Please stop","to talk;","the film has started."],1,"talking;","Ngừng việc đang làm: stop + V-ing."),
  S(["If you can't sleep, try","drink","some warm milk."],1,"drinking","Làm thử một cách: try + V-ing."),
  R("I locked the gate. I can still picture myself doing it.",["I remember locking the gate.","I remember to lock the gate.","I remember lock the gate."],"Việc đã làm: remember + V-ing."),
  R("I had to call Mum, but it went out of my head.",["I forgot to call Mum.","I forgot calling Mum.","I forgot call Mum."],"Chưa gọi vì quên: forgot to V."),
  R("He was working. He paused in order to answer the phone.",["He stopped to answer the phone.","He stopped answering the phone.","He stopped for answer the phone."],"Dừng để làm việc khác: stop to V. stop answering nghĩa là không nghe máy nữa."),
  R("The app keeps freezing. One idea that might help: restart your phone.",["Try restarting your phone.","Try restart your phone.","Try to restarting your phone."],"Gợi ý làm thử: try + V-ing.")
 ]},
{id:"prep", e:"🧩", name:"Giới từ + V-ing", sub:"interested in, look forward to",
 card:C("Sau giới từ là V-ing","Sau <b>in, at, of, for, about, without, before, after</b> mà có động từ thì dùng <b>V-ing</b>. Chữ <b>to</b> trong <b>look forward to</b> và <b>be used to</b> (quen với) cũng là giới từ, nên phía sau là V-ing.",
  [["I'm interested in learning photography.","Mình thích học chụp ảnh."],["She's good at solving problems.","Cô ấy giỏi giải quyết vấn đề."],["I look forward to seeing you.","Mình mong được gặp bạn."],["He left without saying goodbye.","Anh ấy đi mà không chào."]]),
 mis:[["I look forward to hear from you.","I look forward to hearing from you.","to ở đây là giới từ."],["She is good at cook.","She is good at cooking.","Sau at là V-ing."],["I'm used to get up early.","I'm used to getting up early.","be used to + V-ing: quen làm gì."]],
 qs:[
  G("Are you interested in ___ our club?",["joining","join","to join"],"Sau in là V-ing."),
  G("I'm looking forward to ___ my grandparents.",["seeing","see","saw"],"look forward to + V-ing."),
  G("Thank you for ___ me.",["helping","help","to help"],"for + V-ing."),
  G("She is very good ___ stories.",["at telling","at tell","to telling"],"good at + V-ing."),
  S(["He went out","without to take","an umbrella."],1,"without taking","without + V-ing."),
  S(["I'm not used","to drive","on the left."],1,"to driving","be used to + V-ing."),
  S(["Wash your hands","before eat","anything."],1,"before eating","before + V-ing."),
  S(["We are thinking","about move","to Da Nang."],1,"about moving","about + V-ing."),
  R("We'll have a holiday soon. I'm excited about it.",["I'm looking forward to having a holiday.","I'm looking forward to have a holiday.","I'm looking forward having a holiday."],"look forward to + V-ing."),
  R("Minh draws very well.",["Minh is good at drawing.","Minh is good in draw.","Minh is good at to draw."],"good at + V-ing."),
  R("She finished dinner. Then she went for a walk.",["After having dinner, she went for a walk.","After have dinner, she went for a walk.","After to have dinner, she went for a walk."],"after + V-ing."),
  R("Getting up at 5 a.m. is normal for me now.",["I'm used to getting up at 5 a.m.","I'm used to get up at 5 a.m.","I'm use to getting up at 5 a.m."],"be used to + V-ing, nhớ chữ used.")
 ]},
{id:"bare", e:"🤲", name:"make, let, help + động từ nguyên mẫu", sub:"không cần to",
 card:C("Bắt, cho phép, giúp","<b>make + người + V</b>: bắt, khiến ai làm gì. <b>let + người + V</b>: cho phép ai làm gì. Cả hai không có to. <b>help + người + V</b> cũng đúng, và help còn đi được với to V. Ở bị động, make cần to: <b>I was made to wait</b>.",
  [["That song makes me cry.","Bài hát đó làm mình khóc."],["My parents let me stay out late.","Bố mẹ cho mình đi chơi khuya."],["Can you help me move this table?","Bạn giúp mình chuyển cái bàn này được không?"],["Let me check.","Để mình kiểm tra."]]),
 mis:[["The film made me to cry.","The film made me cry.","make + người + V."],["Let me to introduce myself.","Let me introduce myself.","let không đi với to."],["He helped me carrying the boxes.","He helped me carry the boxes.","help không đi với V-ing theo cách này."]],
 qs:[
  G("This photo makes me ___ of home.",["think","to think","thinking"],"make + người + V."),
  G("My boss let me ___ early yesterday.",["leave","to leave","leaving"],"let + người + V."),
  G("Could you help me ___ this box?",["lift","lifting","lifted"],"help + người + V."),
  G("My parents wouldn't ___ me keep a dog.",["let","allow","permit"],"Sau tân ngữ là keep không có to: chỉ let đúng. allow và permit cần to."),
  S(["The news","made everyone","to feel sad."],2,"feel sad.","make + người + V."),
  S(["Please let me","to pay","for the coffee."],1,"pay","let + người + V."),
  S(["My sister helped me","cooking","dinner."],1,"cook","help + người + V."),
  S(["His jokes","make we","laugh."],1,"make us","Sau make là tân ngữ: us."),
  R("Mum said I had to clean my room. I had no choice.",["Mum made me clean my room.","Mum made me to clean my room.","Mum made me cleaning my room."],"make + người + V."),
  R("The teacher said we could use our phones.",["The teacher let us use our phones.","The teacher let us to use our phones.","The teacher let us using our phones."],"let + người + V."),
  R("I carried the shopping with Grandpa, so it was easier for him.",["I helped Grandpa carry the shopping.","I helped Grandpa carrying the shopping.","I helped to Grandpa carry the shopping."],"help + người + V."),
  R("They forced him to wait for two hours. (bị động)",["He was made to wait for two hours.","He was made wait for two hours.","He was made waiting for two hours."],"Bị động của make cần to.")
 ]},
{id:"adj", e:"😊", name:"Tính từ + to V", sub:"easy to use, happy to help",
 card:C("Tính từ rồi đến to V","Nhiều tính từ đi với <b>to V</b>: <b>easy, hard, happy, glad, sorry, ready, important</b>. Mẫu hay gặp: <b>It's + tính từ + (for someone) + to V</b> và <b>too + tính từ + to V</b> (quá… nên không thể).",
  [["This app is easy to use.","Ứng dụng này dễ dùng."],["I'm happy to help.","Mình rất vui được giúp."],["It's important to sleep well.","Ngủ ngon là việc quan trọng."],["This bag is too heavy to carry.","Cái túi này nặng quá không xách nổi."]]),
 mis:[["This app is easy for use.","This app is easy to use.","tính từ + to V."],["This book is hard to read it.","This book is hard to read.","this book đã là tân ngữ của read."],["I'm very happy meet you.","I'm very happy to meet you.","Cần to trước động từ."]],
 qs:[
  G("The instructions are easy ___.",["to follow","for follow","follow"],"easy + to V."),
  G("We're ready ___ now.",["to order","ordering","order"],"ready + to V."),
  G("It's important ___ your password safe.",["to keep","keep","kept"],"It's + tính từ + to V."),
  G("The soup is too hot ___.",["to eat","for eat","to eating"],"too + tính từ + to V."),
  S(["I'm so glad","see","you again."],1,"to see","glad + to V."),
  S(["His handwriting","is difficult","to read it."],2,"to read.","Không lặp lại tân ngữ it."),
  S(["It's not easy","for me","get up early."],2,"to get up early.","It's + tính từ + for someone + to V."),
  S(["I'm sorry","to hearing","about your grandfather."],1,"to hear","to + động từ nguyên mẫu."),
  R("I can help you. I'm pleased about that.",["I'm happy to help you.","I'm happy help you.","I'm happy for help you."],"happy + to V."),
  R("This chair is very light. You can move it with no trouble.",["This chair is easy to move.","This chair is easy to move it.","This chair is easy for move."],"easy + to V, không thêm it."),
  R("He is very young. He can't drive.",["He is too young to drive.","He is too young for drive.","He is too young to driving."],"too + tính từ + to V."),
  R("Cooking pho at home is hard.",["It's hard to cook pho at home.","It's hard cook pho at home.","It's hard to cooking pho at home."],"It's hard + to V.")
 ]},
{id:"work", e:"💼", name:"Tiếng Anh công sở", sub:"look forward to, would like to, consider",
 card:C("Mấy mẫu câu email hay dùng","<b>look forward to + V-ing</b>: mong. <b>would like to + V</b>: muốn (lịch sự). <b>consider + V-ing</b>: cân nhắc. <b>Would you mind + V-ing</b>: nhờ lịch sự. <b>Thank you for + V-ing</b>: cảm ơn đã làm gì.",
  [["I look forward to hearing from you.","Tôi mong nhận được phản hồi."],["We would like to invite you to our event.","Chúng tôi muốn mời bạn dự sự kiện."],["We are considering changing suppliers.","Chúng tôi đang cân nhắc đổi nhà cung cấp."],["Thank you for sending the quotation.","Cảm ơn bạn đã gửi báo giá."]]),
 mis:[["I look forward to hear from you.","I look forward to hearing from you.","to là giới từ nên dùng V-ing."],["We are considering to hire more staff.","We are considering hiring more staff.","consider + V-ing."],["I would like confirming the order.","I would like to confirm the order.","would like + to V."]],
 qs:[
  G("We look forward to ___ with you.",["working","work","worked"],"look forward to + V-ing."),
  G("I would like ___ a meeting for Monday.",["to arrange","arranging","arrange"],"would like + to V."),
  G("Have you considered ___ the price?",["lowering","to lower","lower"],"consider + V-ing."),
  G("Thank you for ___ so quickly.",["replying","reply","to reply"],"for + V-ing."),
  S(["I look forward","to meet","you next week."],1,"to meeting","look forward to + V-ing."),
  S(["We would like","informing","you of a change."],1,"to inform","would like + to V."),
  S(["Would you mind","to resend","the contract?"],1,"resending","mind + V-ing."),
  S(["Management is considering","to open","a new branch."],1,"opening","consider + V-ing."),
  R("I want to ask about your delivery times. (lịch sự)",["I would like to ask about your delivery times.","I would like asking about your delivery times.","I would like ask about your delivery times."],"would like + to V."),
  R("Please reply. I'm waiting for your answer. (cuối email)",["I look forward to hearing from you.","I look forward to hear from you.","I look forward hearing from you."],"look forward to + V-ing."),
  R("Maybe we will move the deadline. We are thinking about it.",["We are considering moving the deadline.","We are considering to move the deadline.","We are considering move the deadline."],"consider + V-ing."),
  R("Please send me the updated file. (lịch sự)",["Would you mind sending me the updated file?","Would you mind to send me the updated file?","Would you mind send me the updated file?"],"Would you mind + V-ing.")
 ]}
];

const cap = s => s.charAt(0).toUpperCase()+s.slice(1);
const full = x => x.t==="r" ? x.o[0] : cap((x.t==="s" ? x.p.map((t,i)=>i===x.bad?x.fix:t).join(" ") : x.q.replace("___",x.o[0])).replace(/\s+/g," ").trim());
const ans = x => x.t==="s" ? x.p[x.bad] : x.o[0];
const fixText = x => x.t==="s" ? `“${x.p[x.bad]}” → “${x.fix}”` : "";
const MODE = {g:"Chọn dạng đúng",s:"Tìm chỗ sai",r:"Viết lại: chọn bản đúng nhất"};
const say = t => `<button class="btn icon sm" data-say="${esc(t)}" aria-label="Nghe">${A.ic("speaker")}</button>`;
const best = id => ((A.state.flags.verbforms||{})[id]);
const BASE = "/practice/verbforms";
const TITLE = "V-ing hay to V?";

route(/^\/practice\/verbforms$/, ()=>{
  const v=view();
  const done=UNITS.filter(u=>best(u.id)!=null).length;
  v.innerHTML=`<div class="cz">${A.backLink("/train","Luyện tập")}<div class="eyebrow">Bài học và luyện tập</div><h1 class="display">${esc(TITLE)}</h1><p class="sub">8 bài về động từ đi với V-ing, to V hay động từ nguyên mẫu, kể cả mấy mẫu câu email công sở. Đọc quy tắc, nghe ví dụ rồi làm 12 câu. Bạn đã làm ${done}/${UNITS.length} bài.</p>
    <div class="dr-list">${UNITS.map(u=>{ const b=best(u.id); return `<a class="dr-row" href="#${BASE}/${u.id}"><span class="e">${u.e}</span><span class="t"><b>${esc(u.name)}</b><span>${esc(u.sub)}</span></span><span class="dr-best ${b==null?"none":""}">${b==null?"Chưa làm":"Tốt nhất "+b+"/"+u.qs.length}</span></a>`; }).join("")}</div></div>`;
});

route(/^\/practice\/verbforms\/(\w+)$/, id=>{
  const v=view(); const u=UNITS.find(x=>x.id===id);
  if(!u){ v.innerHTML=`${A.backLink(BASE,TITLE)}<p class="sub">Không tìm thấy bài này.</p>`; return; }
  const back=A.backLink(BASE,TITLE);
  const top=()=>window.scrollTo({top:0,behavior:"instant"});

  const lesson=()=>{
    const c=u.card;
    v.innerHTML=`<div class="cz">${back}<div class="eyebrow">Bài học</div><h1 class="display">${esc(u.name)}</h1>
      <div class="cz-card"><h3>${esc(c.h)}</h3><p>${c.vi}</p>${c.ex.map(([en,vi])=>`<div class="cz-ex">${say(en)}<div><b>${esc(en)}</b><span>${esc(vi)}</span></div></div>`).join("")}</div>
      <div class="cz-card"><h3>Lỗi người Việt hay mắc</h3>${u.mis.map(([no,yes,note])=>`<div class="cz-mis"><s>${esc(no)}</s><br><b>${esc(yes)}</b><span>${esc(note)}</span></div>`).join("")}</div>
      <div class="dr-acts"><button class="btn primary lg" id="czGo">Làm ${u.qs.length} câu</button></div></div>`;
    $("#czGo",v).onclick=quiz;
  };

  const quiz=()=>{
    const qs=A.shuffle(u.qs.slice()); let i=0, score=0; const missed=[];
    const show=()=>{
      const x=qs[i], spot=x.t==="s";
      /* phần câu "tìm chỗ sai" giữ thứ tự trong câu, còn lại xáo trộn */
      const opts = spot ? x.p.map((t,k)=>[String(k),t]) : A.shuffle(x.o.slice()).map(o=>[o,o]);
      const right = spot ? String(x.bad) : x.o[0];
      v.innerHTML=`<div class="cz">${back}<div class="dr-top"><div class="dr-bar"><i style="width:${i/qs.length*100}%"></i></div><div class="dr-n">${i+1}/${qs.length}</div></div><div class="dr-q"><div class="dr-mode">${MODE[x.t]}</div><div class="cz-q">${esc(spot?x.p.join(" "):x.q)}</div></div><div class="dr-opts">${opts.map(([val,text])=>`<button class="opt" data-o="${esc(val)}">${esc(text)}</button>`).join("")}</div><div id="czFb" aria-live="polite"></div></div>`;
      top();
      $$(".opt",v).forEach(b=>b.onclick=()=>{
        const ok=b.dataset.o===right;
        $$(".opt",v).forEach(o=>{ o.disabled=true; if(o.dataset.o===right) o.classList.add("right"); });
        if(ok) score++; else { b.classList.add("wrong"); missed.push({x,picked:b.textContent}); }
        try{ Fun.sfx(ok?"right":"wrong"); }catch(e){}
        const s=full(x);
        $("#czFb",v).innerHTML=`<div class="cz-why"><b class="${ok?"ok":"no"}">${ok?"Đúng rồi!":"Chưa đúng."}</b>${spot?`<div>Sửa: ${esc(fixText(x))}</div>`:""}<div>${esc(x.why)}</div><div class="cz-ex">${say(s)}<div><b>${esc(s)}</b></div></div></div>
          <div class="dr-acts"><button class="btn primary" id="czNx">${i+1<qs.length?"Câu tiếp":"Xem kết quả"}</button></div>`;
        const nx=$("#czNx",v); nx.onclick=()=>{ i++; i<qs.length?show():end(); };
        nx.scrollIntoView({behavior:"smooth",block:"nearest"});
      });
    };

    const end=()=>{
      const f=A.state.flags; f.verbforms=f.verbforms||{}; const prev=f.verbforms[u.id]; const isBest=prev==null||score>prev; if(isBest) f.verbforms[u.id]=score;
      const n=qs.length, xp=5+score;
      A.addXP(xp); A.save();
      if(score>=n*.8){ try{ A.confetti(); Fun.sfx("level"); }catch(e){} }
      const msg=score===n?"Trọn điểm, quá đỉnh!":score>=n*.8?"Rất tốt!":score>=n*.5?"Khá ổn, làm thêm một lượt nữa nhé.":"Chưa chắc lắm, đọc lại quy tắc rồi thử lại nhé.";
      const next=UNITS[UNITS.indexOf(u)+1];
      const review=missed.map(({x,picked})=>{
        const s=full(x);
        return `<div><div class="cz-ex">${say(s)}<div><b>${esc(s)}</b></div></div><small>Bạn chọn: ${esc(picked)} · ${x.t==="s"?"Sửa: "+esc(fixText(x)):"Đáp án: "+esc(ans(x))}</small>${esc(x.why)}</div>`;
      }).join("");
      v.innerHTML=`<div class="cz">${back}<div class="dr-end"><div class="dr-big">${score>=n*.8?"🎉":score>=n*.5?"👍":"💪"}</div><div class="dr-score">${score}/${n}</div><p class="sub">${msg}${isBest&&prev!=null&&score>prev?" Kỷ lục mới của bài này.":""}</p><p class="muted small">+${xp} XP</p>
        ${missed.length?`<h3 style="text-align:left;margin:18px 0 0">Xem lại câu sai (${missed.length})</h3><div class="cz-rv">${review}</div>`:`<p class="muted">Không sai câu nào.</p>`}
        <div class="dr-acts">${next?`<a class="btn primary" href="#${BASE}/${next.id}">Bài tiếp: ${esc(next.name)}</a>`:""}<button class="btn" id="czAgain">Làm lại bài này</button><button class="btn" id="czRead">Đọc lại quy tắc</button><a class="btn" href="#${BASE}">Chọn bài khác</a></div></div></div>`;
      top();
      $("#czAgain",v).onclick=quiz;
      $("#czRead",v).onclick=()=>{ lesson(); top(); };
    };
    show();
  };
  lesson();
});
})();
