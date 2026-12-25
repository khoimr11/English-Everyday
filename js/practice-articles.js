/* Cacao English — Mạo từ a/an/the & danh từ đếm được.
   8 bài, mỗi bài 1 thẻ quy tắc + ví dụ nghe được và 12 câu (điền từ + tìm lỗi sai).
   G(câu có ___, đáp án a/an/the/– hoặc [ĐÚNG, sai, sai…], giải thích)
   S([các phần của câu], vị trí phần sai (từ 0), phần sửa lại ("" = bỏ đi), giải thích) */
(function(){
const A = window.App; if (!A) return;
const {route,view,$,$$,esc} = A;
if (!document.querySelector('link[href*="css/drill.css"]')){ const l=document.createElement("link"); l.rel="stylesheet"; l.href="css/drill.css"; document.head.appendChild(l); }
if (!document.getElementById("ar-css")){ const s=document.createElement("style"); s.id="ar-css"; s.textContent=`
.ar{padding-bottom:110px}
#arNx{scroll-margin-bottom:120px}
.ar-card{padding:18px 16px;border-radius:var(--r-lg);border:1px solid var(--stroke);background:var(--surface-hi);margin:12px 0}
.ar-card h3{margin:0 0 6px;font-size:18px}
.ar-card p{margin:0 0 6px;line-height:1.55}
.ar-ex{display:flex;gap:10px;align-items:center;padding:10px 0;border-top:1px solid var(--stroke)}
.ar-ex:last-child{padding-bottom:0}
.ar-ex .btn{flex:0 0 auto;min-width:44px;min-height:44px}
.ar-ex div{min-width:0}.ar-ex b{display:block;font-weight:600;line-height:1.4}.ar-ex span{font-size:13px;color:var(--ink3)}
.ar-q{font-size:20px;font-weight:700;line-height:1.45}
.ar-why{margin-top:14px;padding:14px 16px;border-radius:var(--r-md);border:1px solid var(--stroke);border-left:4px solid var(--accent);background:var(--surface-hi);line-height:1.5}
.ar-why b.ok{color:var(--good)}.ar-why b.no{color:var(--bad)}
.ar-why .ar-ex{border:0;padding:10px 0 0}
.ar-rv{display:grid;gap:10px;text-align:left;margin:10px 0}
.ar-rv>div{padding:12px 14px;border-radius:var(--r-md);border:1px solid var(--stroke);background:var(--surface-hi);line-height:1.5}
.ar-rv .ar-ex{border:0;padding:0 0 6px}
.ar-rv small{display:block;color:var(--ink3)}
`; document.head.appendChild(s); }

const C = (h,vi,ex) => ({h,vi,ex});
const ART = ["a","an","the","–"];
const G = (q,a,why) => ({q, o:Array.isArray(a)?a:[a,...ART.filter(x=>x!==a)], art:!Array.isArray(a), why});
const S = (p,bad,fix,why) => ({p,bad,fix,why});

const UNITS = [
{id:"sound", e:"👂", name:"a hay an", sub:"Nghe âm đầu, đừng nhìn chữ cái",
 cards:[C("Chọn theo âm, không theo chữ","Dùng <b>an</b> khi từ ngay sau bắt đầu bằng <b>âm nguyên âm</b>, dùng <b>a</b> khi bắt đầu bằng <b>âm phụ âm</b>. “hour” có h câm nên là <b>an hour</b>. “university” đọc là /juː/ nên là <b>a university</b>. Chữ viết tắt thì đọc tên chữ cái: <b>an MBA</b> (em-bi-ây).",
  [["I waited for an hour.","Tôi đã đợi một tiếng."],["She studies at a university in Hue.","Cô ấy học ở một trường đại học tại Huế."],["He is an honest man.","Anh ấy là người trung thực."],["It's a one-way street.","Đó là đường một chiều."]])],
 qs:[
  G("The meeting lasted ___ hour.",["an","a"],"“hour” có h câm, âm đầu là nguyên âm: an hour."),
  G("My son wants to study at ___ university in Australia.",["a","an"],"“university” bắt đầu bằng âm /j/ (phụ âm): a university."),
  G("She works for ___ European company.",["a","an"],"“European” đọc bắt đầu bằng /j/: a European company."),
  G("He is ___ honest salesman.",["an","a"],"“honest” có h câm: an honest."),
  G("We stayed at ___ hotel near the airport.",["a","an"],"“hotel” đọc rõ âm h: a hotel."),
  G("Can I borrow ___ umbrella?",["an","a"],"“umbrella” bắt đầu bằng âm /ʌ/ (nguyên âm): an umbrella."),
  G("She has ___ MBA from a business school.",["an","a"],"MBA đọc là /em biː eɪ/, âm đầu /e/ là nguyên âm: an MBA."),
  S(["My sister is","a engineer","at a car factory."],1,"an engineer","“engineer” bắt đầu bằng âm nguyên âm: an engineer."),
  S(["You need","an uniform","to work here."],1,"a uniform","“uniform” đọc /juː/, âm phụ âm: a uniform."),
  S(["I'll call you back","in a hour,","after lunch."],1,"in an hour,","h câm nên phải là an hour."),
  S(["The shop gave me","an useful","tip about lenses."],1,"a useful","“useful” đọc /juː/: a useful."),
  S(["He paid","a one-hundred-dollar deposit","for a apartment."],2,"for an apartment.","“apartment” bắt đầu bằng âm nguyên âm: an apartment. Còn “one” đọc /wʌn/ nên a one-hundred-dollar là đúng.")
 ]},
{id:"known", e:"🔎", name:"a/an hay the", sub:"Nhắc lần đầu và thứ đã biết",
 cards:[C("Người nghe đã biết cái nào chưa?","Nhắc <b>lần đầu</b>, một cái bất kỳ: <b>a/an</b>. Nhắc <b>lại</b>, hoặc người nghe biết chính xác là cái nào: <b>the</b>. Cái được xác định ngay trong câu cũng dùng the: <b>the man who called you</b>.",
  [["I saw a dog. The dog was very small.","Tôi thấy một con chó. Con chó đó rất nhỏ."],["Can you close the door, please?","Bạn đóng cửa giúp mình nhé. (cái cửa ở đây)"],["The phone on your desk is ringing.","Điện thoại trên bàn bạn đang đổ chuông."]])],
 qs:[
  G("I bought a shirt and a hat. ___ shirt was too big, so I returned it.",["The","A","An"],"Cái áo đã nhắc ở câu trước: the."),
  G("There's ___ strange man at the gate. I've never seen him before.","a","Người lạ, nhắc lần đầu: a."),
  G("Could you close ___ door? You left it open.","the","Cánh cửa bạn vừa để mở, hai bên đều biết: the."),
  G("I have two children: ___ son and a daughter.","a","Giới thiệu lần đầu: a son, song song với a daughter."),
  G("We watched a film last night. ___ ending was really sad.",["The","A","An"],"Đoạn kết của bộ phim vừa nhắc, đã xác định: the ending."),
  G("Do you remember ___ name of the girl who helped us?","the","Tên của đúng cô gái đó, đã xác định: the name of…"),
  G("What does your brother do? He's ___ doctor.","a","Nói nghề của một người: a/an."),
  S(["I adopted a cat last month.","A cat","sleeps on my bed now."],1,"The cat","Con mèo đã nhắc rồi: the cat."),
  S(["Our office has only one printer, and","a printer","is broken again."],1,"the printer","Văn phòng chỉ có một máy in, ai cũng biết là cái nào: the printer."),
  S(["She is","the nurse,","and there are many nurses at her hospital."],1,"a nurse,","Cô ấy là một trong nhiều y tá: a nurse."),
  S(["I'm looking for","a keys","that I left here this morning."],1,"the keys","Chùm chìa khoá cụ thể (that I left here), lại ở số nhiều nên không dùng a: the keys."),
  S(["We ordered a pizza and a salad.","The pizza was great,","but a salad was not fresh."],2,"but the salad was not fresh.","Món salad đã gọi ở câu đầu: the salad.")
 ]},
{id:"zero", e:"⭕", name:"Không dùng mạo từ", sub:"Nói chung chung, bữa ăn, ngôn ngữ, tên nước",
 cards:[C("Khi nào bỏ trống (–)","Danh từ số nhiều hoặc không đếm được <b>nói chung</b>: <b>Dogs are friendly.</b> Bữa ăn: <b>have lunch</b>. Ngôn ngữ: <b>speak English</b>. Hầu hết tên nước: <b>Japan, Vietnam</b>. Nhưng tên nước có “States, Kingdom” hoặc dạng số nhiều vẫn dùng the: <b>the United States, the Philippines</b>.",
  [["Children need love.","Trẻ con cần được yêu thương."],["What time do you have breakfast?","Bạn ăn sáng lúc mấy giờ?"],["She speaks French.","Cô ấy nói tiếng Pháp."],["He lives in the United Kingdom.","Anh ấy sống ở Vương quốc Anh."]])],
 qs:[
  G("Generally speaking, ___ cats don't like water.","–","Nói về loài mèo nói chung, số nhiều: không mạo từ."),
  G("Let's have ___ lunch together on Friday.","–","have lunch: bữa ăn không dùng mạo từ."),
  G("Can you speak ___ Japanese?","–","Tên ngôn ngữ không dùng mạo từ."),
  G("My uncle has lived in ___ Canada since 2015.","–","Canada là tên nước thông thường: không mạo từ."),
  G("She is flying to ___ United States next week.","the","Tên nước có “States”: the United States."),
  G("___ honesty is very important to me.",["–","A","An"],"Danh từ trừu tượng nói chung, không đếm được: không mạo từ."),
  G("I usually go to ___ bed at eleven.","–","Cụm cố định: go to bed (đi ngủ)."),
  S(["I think","the life","is too short to worry about everything."],1,"life","Nói về cuộc sống nói chung: life, không dùng the."),
  S(["We had","a breakfast","at seven and left at eight."],1,"breakfast","Bữa ăn thông thường không dùng mạo từ."),
  S(["My parents","are visiting","the Thailand","this summer."],2,"Thailand","Thailand không đi với the."),
  S(["I'm learning","the English","because I need it for my job."],1,"English","Tên ngôn ngữ không có the (trừ khi nói “the English language”)."),
  S(["In my opinion,","the smartphones","have changed the way we work."],1,"smartphones","Điện thoại thông minh nói chung: smartphones, không dùng the.")
 ]},
{id:"the", e:"🌍", name:"Khi nào dùng the", sub:"Vật duy nhất, so sánh nhất, sông biển, nhạc cụ",
 cards:[C("Những chỗ cần the","Vật chỉ có một: <b>the sun, the moon</b>. So sánh nhất và số thứ tự: <b>the best, the first</b>. Sông, biển, đại dương: <b>the Mekong, the Pacific</b>. Chơi nhạc cụ: <b>play the piano</b> (tiếng Anh Mỹ đôi khi bỏ the). Môn thể thao thì không: <b>play football</b>. Hồ và một ngọn núi đơn lẻ cũng không: <b>Lake Ba Be, Mount Fuji</b>.",
  [["The sun rises in the east.","Mặt trời mọc ở đằng đông."],["It's the cheapest option.","Đó là lựa chọn rẻ nhất."],["The Red River runs through Hanoi.","Sông Hồng chảy qua Hà Nội."],["He plays the guitar.","Anh ấy chơi ghi-ta."]])],
 qs:[
  G("Look at ___ moon. It's so bright tonight.","the","Mặt trăng của Trái Đất là duy nhất: the moon."),
  G("This is ___ best coffee I've ever had.","the","So sánh nhất đi với the."),
  G("We took a boat trip on ___ Mekong River.","the","Tên sông đi với the."),
  G("My daughter is learning to play ___ violin.",["the","a","an"],"Chơi nhạc cụ: play the + nhạc cụ."),
  G("On Sundays we play ___ football in the park.","–","Môn thể thao không dùng mạo từ."),
  G("They want to climb ___ Mount Fuji next year.","–","Một ngọn núi đơn lẻ có chữ Mount: không mạo từ."),
  G("Our office is on ___ third floor.","the","Số thứ tự chỉ một vị trí xác định: the third floor."),
  S(["Vietnam has","a long coastline","along East Sea."],2,"along the East Sea.","Tên biển cần the: the East Sea."),
  S(["She is","a youngest manager","in our company."],1,"the youngest manager","So sánh nhất: the youngest."),
  S(["The Earth goes","around sun","once a year."],1,"around the sun","Mặt trời là duy nhất: the sun."),
  S(["Today is","a first day","of my new job."],1,"the first day","Số thứ tự đi với the: the first day."),
  S(["The ship crossed","Pacific Ocean","in three weeks."],1,"the Pacific Ocean","Tên đại dương đi với the.")
 ]},
{id:"count", e:"🔢", name:"Đếm được và không đếm được", sub:"advice, information, furniture, news…",
 cards:[C("Không đếm được thì không có s","<b>advice, information, furniture, equipment, news, luggage, homework</b> là danh từ không đếm được: không dùng a/an, không thêm s, động từ chia số ít. Muốn đếm thì thêm <b>a piece of</b>. “news” có s nhưng vẫn là số ít.",
  [["Thanks for the information.","Cảm ơn về thông tin."],["The news is good.","Tin tốt đấy."],["We need new furniture.","Chúng tôi cần đồ nội thất mới."],["Let me give you some advice.","Để mình khuyên bạn một chút."]])],
 qs:[
  G("Can you give me ___ advice about buying a camera?",["some","an","a","many"],"advice không đếm được: some advice."),
  G("The news ___ very surprising.",["is","are"],"news là danh từ không đếm được, động từ số ít."),
  G("All the office equipment ___ new.",["is","are"],"equipment không đếm được: is."),
  G("We bought three new ___ for the living room.",["chairs","furniture","furnitures"],"Sau three cần danh từ đếm được số nhiều: chairs."),
  G("I have a lot of ___ tonight.",["homework","homeworks"],"homework không đếm được, không thêm s."),
  G("I need ___ about your return policy.",["information","an information","informations"],"information không dùng an, không thêm s."),
  G("She found ___ new job in Da Nang.",["a","some","–"],"job đếm được, số ít nên cần a."),
  S(["Thank you for","the informations","about the order."],1,"the information","information không có số nhiều."),
  S(["We sell","furnitures","for small apartments."],1,"furniture","furniture không thêm s."),
  S(["My teacher gave me","an advice","that I still remember."],1,"some advice","advice không đếm được nên không dùng an."),
  S(["How many luggage","can I take","on the plane?"],0,"How much luggage","luggage không đếm được: how much luggage."),
  S(["The new equipments","will arrive","next Monday."],0,"The new equipment","equipment không thêm s.")
 ]},
{id:"quantity", e:"⚖️", name:"Từ chỉ số lượng", sub:"much, many, a lot of, some, any",
 cards:[C("Chọn từ theo loại danh từ và loại câu","<b>many</b> + đếm được số nhiều. <b>much</b> + không đếm được, hay gặp trong câu hỏi và phủ định. <b>a lot of</b> dùng được cho cả hai. <b>some</b> thường ở câu khẳng định, lời mời, lời nhờ. <b>any</b> thường ở câu phủ định và câu hỏi.",
  [["How many people are coming?","Bao nhiêu người sẽ đến?"],["I don't have much time.","Mình không có nhiều thời gian."],["There's some milk in the fridge.","Trong tủ lạnh còn ít sữa."],["We don't have any questions.","Chúng tôi không có câu hỏi nào."]])],
 qs:[
  G("How ___ money do you need?",["much","many"],"money không đếm được: how much."),
  G("How ___ orders did we get today?",["many","much"],"orders đếm được số nhiều: how many."),
  G("Sorry, I don't have ___ cash on me.",["any","many","a"],"Câu phủ định với danh từ không đếm được: any."),
  G("Would you like ___ tea?",["some","many","a few"],"Lời mời dùng some. many và a few không đi với tea."),
  G("There are ___ people in the showroom today.",["a lot of","much","a lot"],"a lot of + danh từ. “a lot” thiếu of, much không đi với people."),
  G("There aren't ___ chairs in the meeting room.",["many","much"],"chairs đếm được: many."),
  G("I need to buy ___ rice on the way home.",["some","a","many"],"rice không đếm được, câu khẳng định: some."),
  S(["We don't have","many","time before the deadline."],1,"much","time (thời gian) không đếm được: much."),
  S(["She has","much friends","in Ho Chi Minh City."],1,"many friends","friends đếm được: many."),
  S(["There isn't","some sugar","in my coffee."],1,"any sugar","Câu phủ định dùng any."),
  S(["He drinks","a lot of coffee,","but not many milk."],2,"but not much milk.","milk không đếm được: not much milk."),
  S(["I have","any good news","for you."],1,"some good news","Câu khẳng định thông báo tin: some.")
 ]},
{id:"pieces", e:"🍰", name:"a piece of, a cup of…", sub:"Đếm thứ không đếm được",
 cards:[C("Mượn đơn vị để đếm","Đặt đơn vị trước danh từ không đếm được: <b>a cup of coffee, a glass of water, a slice of bread, a piece of advice, a bottle of oil, a bar of chocolate, a sheet of paper</b>. Số nhiều thì thêm s vào <b>đơn vị</b>: <b>two cups of coffee</b>.",
  [["Can I have a glass of water?","Cho mình xin một ly nước."],["That's a useful piece of information.","Đó là một thông tin hữu ích."],["I ate two slices of bread.","Tôi ăn hai lát bánh mì."]])],
 qs:[
  G("Let me give you a ___ of advice.",["piece","slice","cup"],"a piece of advice: một lời khuyên."),
  G("I'd like a ___ of coffee, please.",["cup","slice","sheet"],"Cà phê uống bằng tách: a cup of coffee."),
  G("She cut me a ___ of cake.",["slice","glass","sheet"],"Cắt một lát bánh: a slice of cake."),
  G("Do you have a ___ of paper? I need to write this down.",["sheet","slice","cup"],"a sheet of paper: một tờ giấy."),
  G("He bought a ___ of chocolate at the counter.",["bar","sheet","pair"],"a bar of chocolate: một thanh sô-cô-la."),
  G("We ordered a ___ of wine for the table.",["bottle","slice","bar"],"a bottle of wine: một chai rượu vang."),
  G("There are two ___ of furniture left in the warehouse.",["pieces","slices","bars"],"a piece of furniture: một món đồ nội thất."),
  S(["Can we have","two cup of tea,","please?"],1,"two cups of tea,","Sau two, đơn vị phải ở số nhiều: cups."),
  S(["I have","a news","for the whole team."],1,"a piece of news","news không đếm được: a piece of news."),
  S(["She drinks","three glasses of waters","every morning."],1,"three glasses of water","Chỉ thêm s vào đơn vị (glasses), water giữ nguyên."),
  S(["He ate","a slice bread","with butter."],1,"a slice of bread","Thiếu of: a slice of bread."),
  S(["That is","an piece of","good advice."],1,"a piece of","“piece” bắt đầu bằng âm phụ âm: a piece of.")
 ]},
{id:"office", e:"💼", name:"Mạo từ nơi công sở", sub:"at work, in the office, a report / the report",
 cards:[C("Câu quen ở chỗ làm","<b>at work</b> không có mạo từ. <b>in the office</b> (ở văn phòng công ty mình), <b>at the meeting</b> (cuộc họp mà hai bên đều biết). <b>a report</b> là một bản báo cáo nào đó, <b>the report</b> là đúng bản đang nói tới.",
  [["I'm still at work.","Mình vẫn đang ở chỗ làm."],["I'll send you the report you asked for.","Mình sẽ gửi bản báo cáo bạn yêu cầu."],["We need to write a report every month.","Tháng nào chúng tôi cũng phải viết một bản báo cáo."],["She works as an accountant.","Cô ấy làm kế toán."]])],
 qs:[
  G("I can't talk now. I'm at ___ work.","–","Cụm cố định: at work."),
  G("Have you finished ___ report that I asked for on Monday?","the","Đúng bản báo cáo đã yêu cầu hôm thứ Hai: the report."),
  G("My dream is to work as ___ accountant one day.","an","Nói về một nghề nói chung: work as an accountant."),
  G("Please reply by ___ end of the day.","the","Cụm cố định: by the end of the day."),
  G("I'll check and get back to you as soon as possible. Have ___ nice weekend!","a","Câu chúc: Have a nice weekend."),
  G("Could you send me ___ email with the details? Any short one is fine.","an","Một email bất kỳ, chưa có: an email."),
  G("Our manager is on ___ leave this week.","–","Cụm cố định: on leave (đang nghỉ phép)."),
  S(["I usually go","to the work","by motorbike."],1,"to work","go to work không dùng the."),
  S(["Can we discuss this","in meeting","this afternoon?"],1,"in the meeting","meeting đếm được, số ít phải có mạo từ. Cuộc họp hai bên đều biết thì dùng the meeting; một cuộc họp nào đó thì dùng a meeting."),
  S(["I've attached","a same file","that I sent yesterday."],1,"the same file","same đi với the: the same file."),
  S(["She is in charge of","a marketing department,","the only one in our company."],1,"the marketing department,","Công ty chỉ có đúng một phòng marketing: the."),
  S(["I have","the quick question","for you, if you have a minute."],1,"a quick question","Câu hỏi mới, người nghe chưa biết: a quick question.")
 ]}
];

const cap = s => s.charAt(0).toUpperCase()+s.slice(1);
const full = x => cap((x.p ? x.p.map((t,i)=>i===x.bad?x.fix:t).join(" ") : x.q.replace("___",x.o[0]==="–"?"":x.o[0])).replace(/\s+/g," ").trim());
const ans = x => x.p ? x.p[x.bad] : x.o[0];
const label = o => o==="–" ? "– (không cần)" : o;
const fixText = x => x.p ? (x.fix ? `“${x.p[x.bad]}” → “${x.fix}”` : `bỏ “${x.p[x.bad]}”`) : "";
const say = t => `<button class="btn icon sm" data-say="${esc(t)}" aria-label="Nghe">${A.ic("speaker")}</button>`;
const best = id => ((A.state.flags.articles||{})[id]);
const BASE = "/practice/articles";
const TITLE = "Mạo từ & danh từ đếm được";

route(/^\/practice\/articles$/, ()=>{
  const v=view();
  const done=UNITS.filter(u=>best(u.id)!=null).length;
  v.innerHTML=`<div class="ar">${A.backLink("/train","Luyện tập")}<div class="eyebrow">Bài học và luyện tập</div><h1 class="display">${esc(TITLE)}</h1><p class="sub">8 bài về a, an, the và cách đếm danh từ. Đọc quy tắc, nghe ví dụ rồi làm 12 câu. Bạn đã làm ${done}/${UNITS.length} bài.</p>
    <div class="dr-list">${UNITS.map(u=>{ const b=best(u.id); return `<a class="dr-row" href="#${BASE}/${u.id}"><span class="e">${u.e}</span><span class="t"><b>${esc(u.name)}</b><span>${esc(u.sub)}</span></span><span class="dr-best ${b==null?"none":""}">${b==null?"Chưa làm":"Tốt nhất "+b+"/"+u.qs.length}</span></a>`; }).join("")}</div></div>`;
});

route(/^\/practice\/articles\/(\w+)$/, id=>{
  const v=view(); const u=UNITS.find(x=>x.id===id);
  if(!u){ v.innerHTML=`${A.backLink(BASE,TITLE)}<p class="sub">Không tìm thấy bài này.</p>`; return; }
  const back=A.backLink(BASE,TITLE);
  const top=()=>window.scrollTo({top:0,behavior:"instant"});

  const lesson=()=>{
    v.innerHTML=`<div class="ar">${back}<div class="eyebrow">Bài học</div><h1 class="display">${esc(u.name)}</h1>
      ${u.cards.map(c=>`<div class="ar-card"><h3>${esc(c.h)}</h3><p>${c.vi}</p>${c.ex.map(([en,vi])=>`<div class="ar-ex">${say(en)}<div><b>${esc(en)}</b><span>${esc(vi)}</span></div></div>`).join("")}</div>`).join("")}
      <div class="dr-acts"><button class="btn primary lg" id="arGo">Làm ${u.qs.length} câu</button></div></div>`;
    $("#arGo",v).onclick=quiz;
  };

  const quiz=()=>{
    const qs=A.shuffle(u.qs.slice()); let i=0, score=0; const missed=[];
    const show=()=>{
      const x=qs[i], spot=!!x.p;
      /* mạo từ giữ thứ tự a/an/the/–; phần câu "tìm lỗi sai" giữ thứ tự trong câu */
      const opts = spot ? x.p.map((t,k)=>[String(k),t]) : (x.art ? ART : A.shuffle(x.o.slice())).map(o=>[o,label(o)]);
      const right = spot ? String(x.bad) : x.o[0];
      v.innerHTML=`<div class="ar">${back}<div class="dr-top"><div class="dr-bar"><i style="width:${i/qs.length*100}%"></i></div><div class="dr-n">${i+1}/${qs.length}</div></div><div class="dr-q"><div class="dr-mode">${spot?"Tìm chỗ sai":"Điền vào chỗ trống"}</div><div class="ar-q">${esc(spot?x.p.join(" "):x.q)}</div></div><div class="dr-opts">${opts.map(([val,text])=>`<button class="opt" data-o="${esc(val)}">${esc(text)}</button>`).join("")}</div><div id="arFb" aria-live="polite"></div></div>`;
      top();
      $$(".opt",v).forEach(b=>b.onclick=()=>{
        const ok=b.dataset.o===right;
        $$(".opt",v).forEach(o=>{ o.disabled=true; if(o.dataset.o===right) o.classList.add("right"); });
        if(ok) score++; else { b.classList.add("wrong"); missed.push({x,picked:b.textContent}); }
        try{ Fun.sfx(ok?"right":"wrong"); }catch(e){}
        const s=full(x);
        $("#arFb",v).innerHTML=`<div class="ar-why"><b class="${ok?"ok":"no"}">${ok?"Đúng rồi!":"Chưa đúng."}</b>${spot?`<div>Sửa: ${esc(fixText(x))}</div>`:""}<div>${esc(x.why)}</div><div class="ar-ex">${say(s)}<div><b>${esc(s)}</b></div></div></div>
          <div class="dr-acts"><button class="btn primary" id="arNx">${i+1<qs.length?"Câu tiếp":"Xem kết quả"}</button></div>`;
        const nx=$("#arNx",v); nx.onclick=()=>{ i++; i<qs.length?show():end(); };
        nx.scrollIntoView({behavior:"smooth",block:"nearest"});
      });
    };

    const end=()=>{
      const f=A.state.flags; f.articles=f.articles||{}; const prev=f.articles[u.id]; const isBest=prev==null||score>prev; if(isBest) f.articles[u.id]=score;
      const n=qs.length, xp=5+score;
      A.addXP(xp); A.save();
      if(score>=n*.8){ try{ A.confetti(); Fun.sfx("level"); }catch(e){} }
      const msg=score===n?"Trọn điểm, quá đỉnh!":score>=n*.8?"Rất tốt!":score>=n*.5?"Khá ổn, làm thêm một lượt nữa nhé.":"Chưa chắc lắm, đọc lại quy tắc rồi thử lại nhé.";
      const next=UNITS[UNITS.indexOf(u)+1];
      const review=missed.map(({x,picked})=>{
        const s=full(x);
        return `<div><div class="ar-ex">${say(s)}<div><b>${esc(s)}</b></div></div><small>Bạn chọn: ${esc(picked)} · ${x.p?"Sửa: "+esc(fixText(x)):"Đáp án: "+esc(label(ans(x)))}</small>${esc(x.why)}</div>`;
      }).join("");
      v.innerHTML=`<div class="ar">${back}<div class="dr-end"><div class="dr-big">${score>=n*.8?"🎉":score>=n*.5?"👍":"💪"}</div><div class="dr-score">${score}/${n}</div><p class="sub">${msg}${isBest&&prev!=null&&score>prev?" Kỷ lục mới của bài này.":""}</p><p class="muted small">+${xp} XP</p>
        ${missed.length?`<h3 style="text-align:left;margin:18px 0 0">Xem lại câu sai (${missed.length})</h3><div class="ar-rv">${review}</div>`:`<p class="muted">Không sai câu nào.</p>`}
        <div class="dr-acts">${next?`<a class="btn primary" href="#${BASE}/${next.id}">Bài tiếp: ${esc(next.name)}</a>`:""}<button class="btn" id="arAgain">Làm lại bài này</button><button class="btn" id="arRead">Đọc lại quy tắc</button><a class="btn" href="#${BASE}">Chọn bài khác</a></div></div></div>`;
      top();
      $("#arAgain",v).onclick=quiz;
      $("#arRead",v).onclick=()=>{ lesson(); top(); };
    };
    show();
  };
  lesson();
});
})();
