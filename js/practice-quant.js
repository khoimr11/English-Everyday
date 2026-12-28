/* Cacao English — Lượng từ (some/any, much/many/a lot of, (a) few/(a) little, đếm được hay không, each/every…, none of/enough).
   6 bài, mỗi bài 1 thẻ giải thích + 4 ví dụ nghe được và 12 câu.
   G(câu có ___, [ĐÚNG, sai, sai], giải thích) — chọn dạng đúng
   B(câu có ___, [ĐÚNG, sai, sai], giải thích) — điền vào chỗ trống
   S([các phần của câu], vị trí phần sai (từ 0), phần sửa lại, giải thích) — sửa lỗi sai
   K([[từ, 1 = đếm được | 0 = không đếm được]], giải thích) — xếp nhóm
   (app tự xáo thứ tự câu và đáp án) */
(function(){
const A = window.App; if (!A) return;
const {route,view,$,$$,esc} = A;
if (!document.querySelector('link[href*="css/drill.css"]')){ const l=document.createElement("link"); l.rel="stylesheet"; l.href="css/drill.css"; document.head.appendChild(l); }
if (!document.getElementById("qt-css")){ const s=document.createElement("style"); s.id="qt-css"; s.textContent=`
.qt{padding-bottom:110px}
#qtNx{scroll-margin-bottom:120px}
.qt-card{padding:18px 16px;border-radius:var(--r-lg);border:1px solid var(--stroke);background:var(--surface-hi);margin:12px 0}
.qt-card h3{margin:0 0 6px;font-size:18px}
.qt-card p{margin:0 0 6px;line-height:1.55}
.qt-ex{display:flex;gap:10px;align-items:center;padding:10px 0;border-top:1px solid var(--stroke)}
.qt-ex:last-child{padding-bottom:0}
.qt-ex .btn{flex:0 0 auto;min-width:44px;min-height:44px}
.qt-ex div{min-width:0}.qt-ex b{display:block;font-weight:600;line-height:1.4}.qt-ex span{font-size:13px;color:var(--ink3)}
.qt-q{font-size:20px;font-weight:700;line-height:1.45}
.qt-why{margin-top:14px;padding:14px 16px;border-radius:var(--r-md);border:1px solid var(--stroke);border-left:4px solid var(--accent);background:var(--surface-hi);line-height:1.5}
.qt-why b.ok{color:var(--good)}.qt-why b.no{color:var(--bad)}
.qt-why .qt-ex{border:0;padding:10px 0 0}
.qt-rv{display:grid;gap:10px;text-align:left;margin:10px 0}
.qt-rv>div{padding:12px 14px;border-radius:var(--r-md);border:1px solid var(--stroke);background:var(--surface-hi);line-height:1.5}
.qt-rv .qt-ex{border:0;padding:0 0 6px}
.qt-rv small{display:block;color:var(--ink3)}
.qt-sort{display:grid;gap:10px;margin:12px 0}
.qt-word{display:grid;gap:8px;padding:12px;border-radius:var(--r-md);border:1px solid var(--stroke);background:var(--surface-hi)}
.qt-word>div{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.qt-word .opt{min-height:44px;margin:0;text-align:center;justify-content:center}
.qt-word .opt.on{border-color:var(--accent);box-shadow:inset 0 0 0 2px var(--accent)}
`; document.head.appendChild(s); }

const C = (h,vi,ex) => ({h,vi,ex});
const G = (q,o,why) => ({t:"g",q,o,why});
const B = (q,o,why) => ({t:"b",q,o,why});
const S = (p,bad,fix,why) => ({t:"s",p,bad,fix,why});
const K = (words,why) => ({t:"k",words,why});

const UNITS = [
{id:"some-any", e:"🧺", name:"some và any", sub:"câu khẳng định, phủ định, câu hỏi, lời mời",
 card:C("Một ít, vài… hay bất kỳ","<b>some</b> thường dùng trong câu khẳng định: some milk, some friends. <b>any</b> thường dùng trong câu phủ định và câu hỏi: not any milk, any questions? Khi <b>mời</b> hoặc <b>xin</b> thứ gì, ta hay dùng <b>some</b> dù là câu hỏi. Trong câu khẳng định, <b>any</b> còn có nghĩa “bất kỳ”.",
  [["I bought some oranges at the market.","Mình mua mấy quả cam ở chợ."],["We don't have any bread left.","Nhà mình hết bánh mì rồi."],["Would you like some tea?","Bạn uống chút trà nhé?"],["You can call me any time.","Bạn gọi cho mình lúc nào cũng được."]]),
 qs:[
  G("I have ___ good news for you.",["some","any","a"],"Câu khẳng định dùng some. news không đếm được nên không dùng a."),
  G("We can't make an omelette. There aren't ___ eggs.",["any","some","a"],"Câu phủ định dùng any."),
  G("Would you like ___ tea? I've just made a pot.",["some","many","a few"],"Lời mời dùng some. tea không đếm được nên không dùng many hay a few."),
  G("___ of these buses goes to the center, so just take the first one.",["Any","Some","None"],"Any ở đây nghĩa là “xe nào cũng được”."),
  B("There are ___ letters for you on the table.",["some","any","much"],"Câu khẳng định với danh từ số nhiều: some letters."),
  B("Do you have ___ brothers or sisters?",["any","much","a"],"Câu hỏi thông tin thường dùng any."),
  B("I left home without ___ money, so I couldn't buy lunch.",["any","some","many"],"without mang nghĩa phủ định nên đi với any."),
  B("Can I have ___ water, please?",["some","many","a few"],"Khi xin thứ gì, dùng some. water không đếm được."),
  S(["I need to buy","any apples","for the cake."],1,"some apples","Câu khẳng định dùng some, không dùng any với nghĩa “vài”."),
  S(["She doesn't have","some free time","this week."],1,"any free time","Câu phủ định dùng any."),
  S(["There is","any milk","in the fridge, so help yourself."],1,"some milk","Câu khẳng định báo là có sữa: some milk."),
  K([["orange",1],["bread",0],["cup",1],["money",0],["letter",1],["news",0]],"Danh từ đếm được dùng some với dạng số nhiều (some oranges). Danh từ không đếm được giữ nguyên (some bread, some news).")
 ]},
{id:"much-many", e:"🛒", name:"much, many và a lot of", sub:"how much, how many, too many",
 card:C("Nhiều: đếm được hay không?","<b>many</b> đi với danh từ đếm được số nhiều: many books. <b>much</b> đi với danh từ không đếm được: much time; thường gặp trong câu hỏi và phủ định. <b>a lot of</b> đi được với cả hai. Hỏi số lượng: <b>How many</b> + danh từ số nhiều, <b>How much</b> + danh từ không đếm được. Đứng một mình thì nói <b>a lot</b>, không có of.",
  [["How many languages do you speak?","Bạn nói được mấy thứ tiếng?"],["I don't have much time today.","Hôm nay mình không có nhiều thời gian."],["There are a lot of motorbikes on this street.","Đường này có rất nhiều xe máy."],["I like this song a lot.","Mình rất thích bài này."]]),
 qs:[
  G("How ___ sugar do you take in your coffee?",["much","many","a lot of"],"sugar không đếm được: How much."),
  G("How ___ people are there in your team?",["many","much","a lot"],"people là danh từ số nhiều: How many."),
  G("We don't have ___ time, so let's start now.",["much","many","a few"],"time (thời gian) không đếm được: much."),
  G("I have ___ homework tonight.",["a lot of","many","a lot"],"homework không đếm được nên không dùng many. Trước danh từ cần a lot of."),
  B("There aren't ___ chairs in this room. We need more.",["many","much","a little"],"chairs đếm được, câu phủ định: many."),
  B("Stop! You've put too ___ salt in the soup.",["much","many","lot"],"salt không đếm được: too much."),
  B("She has visited so ___ countries that she can't remember them all.",["many","much","lot of"],"countries đếm được: so many."),
  B("Thanks ___ for your help.",["a lot","a lot of","many"],"Sau Thanks không có danh từ nên dùng a lot."),
  S(["She doesn't have","much friends","in this city."],1,"many friends","friends đếm được nên dùng many."),
  S(["How many money","do you need","for the trip?"],0,"How much money","money không đếm được: How much."),
  S(["There is","a lot traffic","on the bridge this morning."],1,"a lot of traffic","Trước danh từ phải là a lot of."),
  K([["coin",1],["money",0],["song",1],["music",0],["suitcase",1],["luggage",0]],"coin, song, suitcase đếm được (how many). money, music, luggage không đếm được (how much).")
 ]},
{id:"few-little", e:"🤏", name:"a few, few, a little, little", sub:"có một ít hay gần như không",
 card:C("Có chữ a là “có một ít”","<b>a few</b> + danh từ số nhiều: có vài cái. <b>a little</b> + danh từ không đếm được: có một chút. Bỏ chữ a đi, <b>few</b> và <b>little</b> mang ý tiêu cực: rất ít, gần như không. Hay gặp: <b>only a few</b>, <b>only a little</b>, <b>very few</b>, <b>very little</b>, <b>quite a few</b> (khá nhiều).",
  [["I have a few questions.","Mình có vài câu hỏi."],["Could I have a little more rice?","Cho mình thêm chút cơm được không?"],["Very few people know about this place.","Rất ít người biết chỗ này."],["We have very little time left.","Chúng ta còn rất ít thời gian."]]),
 qs:[
  G("There are only ___ tickets left, so book today.",["a few","a little","much"],"tickets đếm được: only a few (chỉ còn vài vé)."),
  G("Add ___ milk to the sauce, about two spoonfuls.",["a little","a few","few"],"milk không đếm được: a little."),
  G("Very ___ people know this café, so it's always quiet.",["few","a few","little"],"Sau very dùng few, không có a. people là số nhiều."),
  G("Hurry up! We have very ___ time.",["little","few","a little"],"time không đếm được; sau very dùng little."),
  B("I'll be back in ___ minutes.",["a few","a little","few"],"in a few minutes: vài phút nữa."),
  B("She speaks ___ French, enough to order food.",["a little","a few","few"],"French (tiếng Pháp) không đếm được: a little."),
  B("Quite ___ of my classmates work abroad now. At least half of them!",["a few","few","a little"],"quite a few nghĩa là khá nhiều."),
  B("The battery has very ___ power left. Charge it now.",["little","few","a little"],"power không đếm được; sau very dùng little."),
  S(["I have","a little questions","about the contract."],1,"a few questions","questions đếm được: a few."),
  S(["There is","a few rice","left in the pot."],1,"a little rice","rice không đếm được: a little."),
  S(["Very a few students","passed","the difficult test."],0,"Very few students","Nói very few, không chen chữ a."),
  K([["minute",1],["homework",0],["spoonful",1],["milk",0],["question",1],["rice",0]],"a few đi với nhóm đếm được, a little đi với nhóm không đếm được.")
 ]},
{id:"countable", e:"🔢", name:"Đếm được hay không đếm được", sub:"information, advice, furniture…",
 card:C("Những từ người Việt hay thêm -s nhầm","<b>information, advice, furniture, luggage, equipment, homework, news</b> là danh từ không đếm được: không có a/an, không thêm -s, động từ chia số ít. Muốn đếm thì thêm <b>a piece of</b>: a piece of advice, two pieces of furniture. Còn <b>suggestion, chair, suitcase, report</b> thì đếm được.",
  [["Can you give me some information?","Bạn cho mình xin ít thông tin được không?"],["Let me give you a piece of advice.","Để mình khuyên bạn một điều."],["The furniture in this room is new.","Đồ nội thất trong phòng này còn mới."],["The news is good.","Tin tốt đây."]]),
 qs:[
  G("Can you give me ___ about the visa?",["some advice","an advice","some advices"],"advice không đếm được: some advice."),
  G("We bought new ___ for the living room.",["furniture","furnitures","a furniture"],"furniture không đếm được: không có a, không thêm -s."),
  G("The news ___ very good today.",["is","are","were"],"news có s nhưng là danh từ không đếm được, động từ chia số ít."),
  B("He gave me a useful ___ of advice.",["piece","slice","sheet"],"Đơn vị đếm của advice là a piece of."),
  B("How much ___ are you taking on the plane?",["luggage","suitcases","bags"],"How much đi với danh từ không đếm được: luggage."),
  B("I have two ___ to finish before Friday.",["reports","homeworks","homework"],"Sau two cần danh từ đếm được số nhiều: reports."),
  S(["We got","a lot of useful informations","from the guide."],1,"a lot of useful information","information không thêm -s."),
  S(["All the office furniture","are","brand new."],1,"is","furniture không đếm được: động từ chia số ít."),
  S(["Let me give you","an advice:","go to bed early."],1,"a piece of advice:","Không nói an advice. Dùng a piece of advice hoặc some advice."),
  K([["information",0],["suggestion",1],["advice",0],["chair",1],["furniture",0]],"suggestion và chair đếm được. information, advice, furniture thì không."),
  K([["suitcase",1],["luggage",0],["job",1],["homework",0],["tool",1],["equipment",0]],"suitcase, job, tool đếm được. luggage, homework, equipment thì không."),
  K([["banknote",1],["money",0],["song",1],["music",0],["fact",1],["knowledge",0]],"banknote, song, fact đếm được. money, music, knowledge thì không.")
 ]},
{id:"each-every", e:"👥", name:"each, every, all, both, either, neither", sub:"mỗi, mọi, tất cả, cả hai",
 card:C("Đếm xem có bao nhiêu","<b>each, every</b> + danh từ số ít, động từ số ít; chỉ <b>each</b> đi được với of (each of the rooms). <b>all</b>: tất cả, đi với danh từ số nhiều hoặc không đếm được. Với hai người, hai vật: <b>both</b> là cả hai, <b>either</b> là một trong hai (cái nào cũng được), <b>neither</b> là không cái nào. Cặp đi cùng: <b>either … or</b>, <b>neither … nor</b>.",
  [["Every room has a window.","Phòng nào cũng có cửa sổ."],["Each of the players gets five cards.","Mỗi người chơi được năm lá bài."],["Both my parents are teachers.","Bố mẹ mình đều là giáo viên."],["Neither answer is correct.","Cả hai đáp án đều không đúng."]]),
 qs:[
  G("___ room in this hotel has a balcony.",["Every","All","Both"],"room số ít và has: dùng Every."),
  G("___ of the rooms has its own key.",["Each","Every","All"],"Every không đi thẳng với of. All of the rooms thì phải dùng have."),
  G("They're proud that ___ their sons are doctors. They have two.",["both","every","either"],"Hai người con, cả hai: both their sons."),
  G("Tea or coffee? ___ is fine. I don't mind.",["Either","Both","Neither"],"Either: cái nào cũng được. Động từ is nên không dùng Both."),
  B("I go jogging ___ morning before work.",["every","both","either"],"every morning: sáng nào cũng vậy."),
  B("We spent ___ the money on the trip.",["all","every","each"],"money không đếm được: all the money."),
  B("I tried two shirts, but ___ of them fit me, so I bought nothing.",["neither","both","either"],"Không mua gì nghĩa là cả hai đều không vừa: neither."),
  B("You can pay ___ in cash or by card.",["either","neither","both"],"either … or: cách này hoặc cách kia."),
  S(["Every student have","a locker","at school."],0,"Every student has","Sau every + danh từ số ít, động từ chia số ít."),
  S(["He speaks","neither English or French,","only Vietnamese."],1,"neither English nor French,","neither đi với nor."),
  S(["Every of my friends","likes","this song."],0,"Every one of my friends","Không nói every of. Dùng every one of hoặc each of."),
  K([["student",1],["furniture",0],["room",1],["information",0],["player",1],["luggage",0]],"each và every chỉ đi với danh từ đếm được số ít (every student). Với danh từ không đếm được thì dùng all (all the furniture).")
 ]},
{id:"none-enough", e:"🎯", name:"none of, most of, plenty of, enough (B1–B2)", sub:"không cái nào, phần lớn, dư dả, đủ",
 card:C("Phần lớn, không chút nào, đủ hay dư","<b>most</b> + danh từ (nói chung); <b>most of + the/my/these</b> + danh từ (một nhóm cụ thể). <b>none of</b> + the/my/them: không ai, không cái nào; trước danh từ không có the/my thì dùng <b>no</b>. <b>plenty of</b>: nhiều, dư dả. <b>enough</b> đứng trước danh từ (enough money) nhưng đứng sau tính từ (old enough).",
  [["Most of my colleagues live nearby.","Phần lớn đồng nghiệp của mình ở gần đây."],["None of the shops were open.","Không cửa hàng nào mở cửa."],["Don't worry, we have plenty of time.","Đừng lo, mình còn nhiều thời gian lắm."],["Is the room big enough for two?","Phòng có đủ rộng cho hai người không?"]]),
 qs:[
  G("___ children like ice cream.",["Most","Most of","The most"],"Nói về trẻ em nói chung: Most + danh từ."),
  G("___ of the shops were open, so we couldn't buy anything.",["None","No","Not"],"Trước of the dùng None."),
  G("This bag isn't ___ for all my books.",["big enough","enough big","enough bigger"],"enough đứng sau tính từ: big enough."),
  G("Don't rush. We have ___ time before the film starts.",["plenty of","many","a few"],"time không đếm được nên không dùng many hay a few."),
  B("I can't buy it. I don't have ___ money.",["enough","many","none"],"enough money: đủ tiền."),
  B("___ of the people I work with are very friendly.",["Most","Almost","The most"],"Most of the…: phần lớn trong một nhóm cụ thể."),
  B("There's ___ coffee left, so I'll go and buy some.",["no","none","not"],"Trước danh từ không có the/my dùng no."),
  B("There are ___ places to eat near the station, so we won't go hungry.",["plenty of","plenty","much"],"plenty luôn cần of khi đứng trước danh từ."),
  S(["Most of people","in my office","cycle to work."],0,"Most of the people","Sau most of cần the, my, these… Nếu nói chung thì dùng Most people."),
  S(["None my friends","live","near here."],0,"None of my friends","Trước my friends cần None of."),
  S(["My son isn't","enough old","to drive."],1,"old enough","enough đứng sau tính từ."),
  K([["shop",1],["traffic",0],["colleague",1],["equipment",0],["place",1],["bread",0]],"enough, plenty of và most of đi với cả hai nhóm: danh từ đếm được để số nhiều (enough shops), không đếm được giữ nguyên (enough bread).")
 ]}
];

const cap = s => s.charAt(0).toUpperCase()+s.slice(1);
const full = x => x.t==="k" ? "" : cap((x.t==="s" ? x.p.map((t,i)=>i===x.bad?x.fix:t).join(" ") : x.q.replace("___",x.o[0])).replace(/\s+/g," ").trim());
const LBL = ["Không đếm được","Đếm được"];
const group = (x,n) => x.words.filter(w=>w[1]===n).map(w=>w[0]).join(", ");
const key = x => `Đếm được: ${group(x,1)} · Không đếm được: ${group(x,0)}`;
const sentence = s => s ? `<div class="qt-ex">${say(s)}<div><b>${esc(s)}</b></div></div>` : "";
const ans = x => x.t==="s" ? x.p[x.bad] : x.o[0];
const fixText = x => x.t==="s" ? `“${x.p[x.bad]}” → “${x.fix}”` : "";
const MODE = {g:"Chọn dạng đúng",b:"Điền vào chỗ trống",s:"Sửa lỗi: chạm vào phần sai",k:"Đếm được hay không? Xếp từng từ vào nhóm"};
const say = t => `<button class="btn icon sm" data-say="${esc(t)}" aria-label="Nghe">${A.ic("speaker")}</button>`;
const best = id => ((A.state.flags.quant||{})[id]);
const BASE = "/practice/quant";
const TITLE = "Lượng từ";

route(/^\/practice\/quant$/, ()=>{
  const v=view();
  const done=UNITS.filter(u=>best(u.id)!=null).length;
  v.innerHTML=`<div class="qt">${A.backLink("/train","Luyện tập")}<div class="eyebrow">Bài học và luyện tập</div><h1 class="display">${esc(TITLE)}</h1><p class="sub">6 bài từ some, any, much, many đến none of, plenty of, enough. Đọc giải thích, nghe ví dụ rồi làm 12 câu. Bạn đã làm ${done}/${UNITS.length} bài.</p>
    <div class="dr-list">${UNITS.map(u=>{ const b=best(u.id); return `<a class="dr-row" href="#${BASE}/${u.id}"><span class="e">${u.e}</span><span class="t"><b>${esc(u.name)}</b><span>${esc(u.sub)}</span></span><span class="dr-best ${b==null?"none":""}">${b==null?"Chưa làm":"Tốt nhất "+b+"/"+u.qs.length}</span></a>`; }).join("")}</div></div>`;
});

route(/^\/practice\/quant\/([\w-]+)$/, id=>{
  const v=view(); const u=UNITS.find(x=>x.id===id);
  if(!u){ v.innerHTML=`${A.backLink(BASE,TITLE)}<p class="sub">Không tìm thấy bài này.</p>`; return; }
  const back=A.backLink(BASE,TITLE);
  const top=()=>window.scrollTo({top:0,behavior:"instant"});

  const lesson=()=>{
    const c=u.card;
    v.innerHTML=`<div class="qt">${back}<div class="eyebrow">Bài học</div><h1 class="display">${esc(u.name)}</h1>
      <div class="qt-card"><h3>${esc(c.h)}</h3><p>${c.vi}</p>${c.ex.map(([en,vi])=>`<div class="qt-ex">${say(en)}<div><b>${esc(en)}</b><span>${esc(vi)}</span></div></div>`).join("")}</div>
      <div class="dr-acts"><button class="btn primary lg" id="qtGo">Làm ${u.qs.length} câu</button></div></div>`;
    $("#qtGo",v).onclick=quiz;
  };

  const quiz=()=>{
    const qs=A.shuffle(u.qs.slice()); let i=0, score=0; const missed=[];
    const feedback=(x,ok)=>{
      if(ok) score++;
      try{ Fun.sfx(ok?"right":"wrong"); }catch(e){}
      const extra = x.t==="s" ? `<div>Sửa: ${esc(fixText(x))}</div>` : x.t==="k" ? `<div>${esc(key(x))}</div>` : "";
      $("#qtFb",v).innerHTML=`<div class="qt-why"><b class="${ok?"ok":"no"}">${ok?"Đúng rồi!":"Chưa đúng."}</b>${extra}<div>${esc(x.why)}</div>${sentence(full(x))}</div>
          <div class="dr-acts"><button class="btn primary" id="qtNx">${i+1<qs.length?"Câu tiếp":"Xem kết quả"}</button></div>`;
      const nx=$("#qtNx",v); nx.onclick=()=>{ i++; i<qs.length?show():end(); };
      nx.scrollIntoView({behavior:"smooth",block:"nearest"});
    };

    const frame=(x,question,body)=>{
      v.innerHTML=`<div class="qt">${back}<div class="dr-top"><div class="dr-bar"><i style="width:${i/qs.length*100}%"></i></div><div class="dr-n">${i+1}/${qs.length}</div></div><div class="dr-q"><div class="dr-mode">${MODE[x.t]}</div>${question}</div>${body}<div id="qtFb" aria-live="polite"></div></div>`;
      top();
    };

    const sortWords=x=>{
      const words=A.shuffle(x.words.slice()), pick=words.map(()=>null);
      frame(x,"",`<div class="qt-sort">${words.map(([w],k)=>`<div class="qt-word" data-k="${k}"><b>${esc(w)}</b><div>${[1,0].map(n=>`<button class="opt" data-n="${n}" aria-pressed="false">${LBL[n]}</button>`).join("")}</div></div>`).join("")}</div><div class="dr-acts"><button class="btn primary" id="qtCheck" disabled>Kiểm tra</button></div>`);
      const check=$("#qtCheck",v);
      $$(".qt-word",v).forEach(row=>{
        const k=+row.dataset.k;
        $$(".opt",row).forEach(b=>b.onclick=()=>{
          pick[k]=+b.dataset.n;
          $$(".opt",row).forEach(o=>{ o.classList.toggle("on",o===b); o.setAttribute("aria-pressed",o===b); });
          check.disabled=pick.includes(null);
        });
      });
      check.onclick=()=>{
        let ok=true;
        $$(".qt-word",v).forEach(row=>{
          const k=+row.dataset.k, right=words[k][1];
          if(pick[k]!==right) ok=false;
          $$(".opt",row).forEach(o=>{ const n=+o.dataset.n; o.disabled=true; o.classList.remove("on"); if(n===right) o.classList.add("right"); else if(n===pick[k]) o.classList.add("wrong"); });
        });
        if(!ok) missed.push({x,picked:words.map((w,k)=>`${w[0]} (${LBL[pick[k]].toLowerCase()})`).join(", ")});
        check.parentNode.remove();
        feedback(x,ok);
      };
    };

    const show=()=>{
      const x=qs[i], spot=x.t==="s";
      if(x.t==="k") return sortWords(x);
      /* phần câu "tìm chỗ sai" giữ thứ tự trong câu, còn lại xáo trộn */
      const opts = spot ? x.p.map((t,k)=>[String(k),t]) : A.shuffle(x.o.slice()).map(o=>[o,o]);
      const right = spot ? String(x.bad) : x.o[0];
      frame(x,`<div class="qt-q">${esc(spot?x.p.join(" "):x.q)}</div>`,`<div class="dr-opts">${opts.map(([val,text])=>`<button class="opt" data-o="${esc(val)}">${esc(text)}</button>`).join("")}</div>`);
      $$(".opt",v).forEach(b=>b.onclick=()=>{
        const ok=b.dataset.o===right;
        $$(".opt",v).forEach(o=>{ o.disabled=true; if(o.dataset.o===right) o.classList.add("right"); });
        if(!ok){ b.classList.add("wrong"); missed.push({x,picked:b.textContent}); }
        feedback(x,ok);
      });
    };

    const end=()=>{
      const f=A.state.flags; f.quant=f.quant||{}; const prev=f.quant[u.id]; const isBest=prev==null||score>prev; if(isBest) f.quant[u.id]=score;
      const n=qs.length, xp=5+score;
      A.addXP(xp); A.save();
      if(score>=n*.8){ try{ A.confetti(); Fun.sfx("level"); }catch(e){} }
      const msg=score===n?"Trọn điểm, quá đỉnh!":score>=n*.8?"Rất tốt!":score>=n*.5?"Khá ổn, làm thêm một lượt nữa nhé.":"Chưa chắc lắm, đọc lại giải thích rồi thử lại nhé.";
      const next=UNITS[UNITS.indexOf(u)+1];
      const review=missed.map(({x,picked})=>{
        const right = x.t==="s" ? "Sửa: "+esc(fixText(x)) : "Đáp án: "+esc(x.t==="k"?key(x):ans(x));
        return `<div>${sentence(full(x))}<small>Bạn chọn: ${esc(picked)} · ${right}</small>${esc(x.why)}</div>`;
      }).join("");
      v.innerHTML=`<div class="qt">${back}<div class="dr-end"><div class="dr-big">${score>=n*.8?"🎉":score>=n*.5?"👍":"💪"}</div><div class="dr-score">${score}/${n}</div><p class="sub">${msg}${isBest&&prev!=null&&score>prev?" Kỷ lục mới của bài này.":""}</p><p class="muted small">+${xp} XP</p>
        ${missed.length?`<h3 style="text-align:left;margin:18px 0 0">Xem lại câu sai (${missed.length})</h3><div class="qt-rv">${review}</div>`:`<p class="muted">Không sai câu nào.</p>`}
        <div class="dr-acts">${next?`<a class="btn primary" href="#${BASE}/${next.id}">Bài tiếp: ${esc(next.name)}</a>`:""}<button class="btn" id="qtAgain">Làm lại bài này</button><button class="btn" id="qtRead">Đọc lại giải thích</button><a class="btn" href="#${BASE}">Chọn bài khác</a></div></div></div>`;
      top();
      $("#qtAgain",v).onclick=quiz;
      $("#qtRead",v).onclick=()=>{ lesson(); top(); };
    };
    show();
  };
  lesson();
});
})();
