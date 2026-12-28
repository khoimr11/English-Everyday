/* Cacao English — So sánh (-er/more, so sánh nhất, bất quy tắc, as…as, much/a bit, càng… càng).
   6 bài, mỗi bài 1 thẻ công thức + 4 ví dụ nghe được và 12 câu.
   G(câu có ___, [ĐÚNG, sai, sai], giải thích) — chọn dạng đúng
   B(câu có ___, [ĐÚNG, sai, sai], giải thích) — điền vào chỗ trống
   S([các phần của câu], vị trí phần sai (từ 0), phần sửa lại, giải thích) — sửa lỗi sai
   T(hàng tiêu đề, các hàng, câu có ___, [ĐÚNG, sai, sai], giải thích) — so sánh từ bảng
   (app tự xáo thứ tự câu và đáp án) */
(function(){
const A = window.App; if (!A) return;
const {route,view,$,$$,esc} = A;
if (!document.querySelector('link[href*="css/drill.css"]')){ const l=document.createElement("link"); l.rel="stylesheet"; l.href="css/drill.css"; document.head.appendChild(l); }
if (!document.getElementById("cmp-css")){ const s=document.createElement("style"); s.id="cmp-css"; s.textContent=`
.cmp{padding-bottom:110px}
#cmpNx{scroll-margin-bottom:120px}
.cmp-card{padding:18px 16px;border-radius:var(--r-lg);border:1px solid var(--stroke);background:var(--surface-hi);margin:12px 0}
.cmp-card h3{margin:0 0 6px;font-size:18px}
.cmp-card p{margin:0 0 6px;line-height:1.55}
.cmp-ex{display:flex;gap:10px;align-items:center;padding:10px 0;border-top:1px solid var(--stroke)}
.cmp-ex:last-child{padding-bottom:0}
.cmp-ex .btn{flex:0 0 auto;min-width:44px;min-height:44px}
.cmp-ex div{min-width:0}.cmp-ex b{display:block;font-weight:600;line-height:1.4}.cmp-ex span{font-size:13px;color:var(--ink3)}
.cmp-q{font-size:20px;font-weight:700;line-height:1.45}
.cmp-why{margin-top:14px;padding:14px 16px;border-radius:var(--r-md);border:1px solid var(--stroke);border-left:4px solid var(--accent);background:var(--surface-hi);line-height:1.5}
.cmp-why b.ok{color:var(--good)}.cmp-why b.no{color:var(--bad)}
.cmp-why .cmp-ex{border:0;padding:10px 0 0}
.cmp-rv{display:grid;gap:10px;text-align:left;margin:10px 0}
.cmp-rv>div{padding:12px 14px;border-radius:var(--r-md);border:1px solid var(--stroke);background:var(--surface-hi);line-height:1.5}
.cmp-rv .cmp-ex{border:0;padding:0 0 6px}
.cmp-rv small{display:block;color:var(--ink3)}
.cmp-tb{width:100%;border-collapse:collapse;margin:0 0 12px;font-size:14px;line-height:1.35}
.cmp-tb th,.cmp-tb td{border:1px solid var(--stroke);padding:8px;text-align:left;overflow-wrap:anywhere}
.cmp-tb th{background:var(--surface-hi);font-weight:700}
`; document.head.appendChild(s); }

const C = (h,vi,ex) => ({h,vi,ex});
const G = (q,o,why) => ({t:"g",q,o,why});
const B = (q,o,why) => ({t:"b",q,o,why});
const S = (p,bad,fix,why) => ({t:"s",p,bad,fix,why});
const T = (head,rows,q,o,why) => ({t:"t",head,rows,q,o,why});

const UNITS = [
{id:"er-more", e:"📈", name:"So sánh hơn: -er và more", sub:"cheaper than, more comfortable than",
 card:C("Tính từ ngắn thêm -er, tính từ dài dùng more","Tính từ một âm tiết thêm <b>-er</b>: fast → faster, big → bigger (gấp đôi phụ âm cuối), large → larger. Tính từ hai âm tiết tận cùng bằng <b>-y</b> đổi y thành i: busy → busier. Đa số tính từ từ hai âm tiết trở lên dùng <b>more</b>: more useful, more expensive. So sánh với ai, cái gì thì thêm <b>than</b>. Không dùng more cùng lúc với -er.",
  [["The train is faster than the bus.","Tàu hỏa nhanh hơn xe buýt."],["My new desk is bigger than the old one.","Bàn mới của mình to hơn bàn cũ."],["Mondays are busier than Fridays.","Thứ Hai bận hơn thứ Sáu."],["This chair is more comfortable than that one.","Cái ghế này thoải mái hơn cái kia."]]),
 qs:[
  G("A plane is ___ than a car.",["faster","more fast","fastest"],"fast là tính từ ngắn: faster than."),
  G("This laptop is ___ than my old one.",["more powerful","powerfuller","most powerful"],"powerful là tính từ dài: more powerful than."),
  G("August is usually ___ than December in Hanoi.",["hotter","hoter","more hot"],"hot → hotter, gấp đôi chữ t."),
  B("My suitcase is heavier ___ yours.",["than","that","then"],"Sau so sánh hơn dùng than. then nghĩa là “sau đó”."),
  B("The second exercise is ___ than the first one.",["easier","easyer","easiest"],"easy → easier: đổi y thành i rồi thêm -er."),
  B("Online banking is ___ convenient than going to the bank.",["more","most","very"],"convenient là tính từ dài: more convenient than."),
  S(["This road","is more wider","than that one."],1,"is wider","wider đã là so sánh hơn, không thêm more."),
  S(["Today's meeting","was shorter","that yesterday's."],2,"than yesterday's.","So sánh hơn đi với than, không phải that."),
  S(["The blue sofa","is beautifuller","than the grey one."],1,"is more beautiful","beautiful dài nên dùng more, không thêm -er."),
  T(["","Phòng A","Phòng B"],[["Giá một đêm","$40","$65"],["Diện tích","18 m²","25 m²"]],"Room A is ___ than Room B.",["cheaper","more expensive","bigger"],"Phòng A giá $40, thấp hơn $65, nên rẻ hơn (cheaper). Phòng A cũng không to hơn."),
  T(["","Phone X","Phone Y"],[["Khối lượng","170 g","210 g"],["Giá","$500","$350"]],"Phone Y is ___ than Phone X.",["heavier","lighter","more expensive"],"210 g nặng hơn 170 g: heavier. Phone Y lại rẻ hơn Phone X."),
  T(["","Café Lan","Café Minh"],[["Điểm đánh giá","4.8","4.1"],["Giá cà phê","35.000đ","35.000đ"]],"Café Lan is ___ than Café Minh.",["more highly rated","cheaper","less highly rated"],"Điểm của Café Lan là 4.8, cao hơn 4.1: được đánh giá cao hơn. Giá hai quán bằng nhau.")
 ]},
{id:"superlative", e:"🏆", name:"So sánh nhất", sub:"the -est, the most",
 card:C("Nhất trong một nhóm","Tính từ ngắn: <b>the + -est</b> (the tallest, the biggest, the busiest). Tính từ dài: <b>the most + tính từ</b> (the most expensive). Ngược lại là <b>the least</b>. Dùng <b>in</b> với nơi chốn hoặc tập thể (in the city, in my class), dùng <b>of</b> với số lượng hoặc khoảng thời gian (of the three, of the year).",
  [["This is the oldest building in the city.","Đây là tòa nhà cổ nhất thành phố."],["It was the happiest day of my life.","Đó là ngày hạnh phúc nhất đời tôi."],["She chose the most expensive dress in the shop.","Cô ấy chọn chiếc váy đắt nhất cửa hàng."],["This is the least crowded time of the day.","Đây là lúc vắng nhất trong ngày."]]),
 qs:[
  G("Mount Everest is ___ mountain in the world.",["the highest","the higher","the most high"],"high là tính từ ngắn: the highest."),
  G("That was ___ film I saw last year.",["the most interesting","the interestingest","the more interesting"],"interesting là tính từ dài: the most interesting."),
  G("June has ___ days of the year here.",["the longest","the most longest","the most long"],"So trong cả năm: the longest."),
  B("He is the tallest student ___ the class.",["in","than","from"],"Nói về một tập thể thì dùng in: the tallest in the class."),
  B("Of the three bags, the black one is ___.",["the smallest","smaller than","the most small"],"Ba cái trở lên, chọn cái nhỏ nhất: the smallest."),
  B("This is ___ most useful app on my phone.",["the","a more","than"],"So sánh nhất với tính từ dài: the most + tính từ."),
  S(["It is","the most cheap","hotel in this area."],1,"the cheapest","cheap ngắn nên thêm -est, không dùng most."),
  S(["My office is","the biggest","room than the building."],2,"room in the building.","So sánh nhất không đi với than. Nói về nơi chốn thì dùng in."),
  S(["August is","the most busiest","month for our shop."],1,"the busiest","Đã có -est thì không thêm most."),
  T(["Khách sạn","Giá một đêm","Điểm"],[["Sun","$30","4.2"],["Moon","$55","4.9"],["Star","$80","4.5"]],"Moon has ___ rating of the three.",["the highest","the lowest","the higher"],"4.9 là điểm cao nhất trong ba khách sạn: the highest."),
  T(["Khách sạn","Giá một đêm","Điểm"],[["Sun","$30","4.2"],["Moon","$55","4.9"],["Star","$80","4.5"]],"Star is ___ hotel of the three.",["the most expensive","the cheapest","the most highly rated"],"Star giá $80, cao nhất trong ba. Điểm cao nhất thì thuộc về Moon."),
  T(["Chuyến bay","Thời gian bay","Giá vé"],[["Sáng","2 giờ","$90"],["Trưa","3 giờ","$60"],["Tối","5 giờ","$75"]],"The midday flight is ___ of all.",["the cheapest","the fastest","the slowest"],"Vé trưa $60 là thấp nhất: the cheapest. Nhanh nhất là chuyến sáng, chậm nhất là chuyến tối.")
 ]},
{id:"irregular", e:"🔀", name:"Dạng bất quy tắc", sub:"good, bad, far, little, much/many",
 card:C("Những từ phải học thuộc","<b>good / well → better → the best</b>. <b>bad → worse → the worst</b>. <b>far → farther / further → the farthest / furthest</b>; khi nghĩa là “thêm” thì dùng <b>further</b>. <b>little → less → the least</b> (dùng với danh từ không đếm được). <b>much / many → more → the most</b>.",
  [["Your English is better than mine.","Tiếng Anh của bạn giỏi hơn của mình."],["This is the worst traffic of the week.","Đây là đợt kẹt xe tệ nhất trong tuần."],["Please contact us for further information.","Vui lòng liên hệ với chúng tôi để biết thêm thông tin."],["I have less free time than before.","Mình có ít thời gian rảnh hơn trước."]]),
 qs:[
  G("The weather today is ___ than yesterday, so let's stay in.",["worse","worst","more bad"],"bad → worse. Sau đó có than nên dùng so sánh hơn."),
  G("She cooks ___ than anyone else in my family.",["better","more well","best"],"well → better."),
  G("That was the ___ meal I've had all year. It was delicious.",["best","better","goodest"],"good → the best."),
  G("For ___ details, please see our website.",["further","farther","farthest"],"“Thêm chi tiết” dùng further, không dùng farther."),
  B("I drink ___ coffee than I did last year. Now it's only one cup a day.",["less","fewer","little"],"coffee không đếm được: little → less."),
  B("Of all my subjects, I like math the ___. It's my weakest one.",["least","less","little"],"So sánh nhất của little là the least."),
  B("The station is two kilometers away, but the airport is much ___.",["farther","more far","farthest"],"far → farther (khoảng cách xa hơn)."),
  S(["My cold","is more bad","than it was yesterday."],1,"is worse","bad → worse, không nói more bad."),
  S(["Who is","the goodest","singer in your office?"],1,"the best","good → the best."),
  S(["This month","we sold much","than last month."],1,"we sold more","So sánh hơn của much là more."),
  T(["Bài thi","Tháng 3","Tháng 6"],[["Nghe","5/10","8/10"],["Đọc","7/10","6/10"]],"Her listening score in June was ___ than in March.",["better","worse","best"],"Điểm nghe tăng từ 5 lên 8: better."),
  T(["Quán","Điểm đồ ăn","Điểm phục vụ"],[["Sen","4.7","3.9"],["Tre","4.3","4.4"],["Cau","3.5","4.1"]],"Cau has ___ food of the three.",["the worst","the best","the worse"],"Điểm đồ ăn của Cau là 3.5, thấp nhất: the worst.")
 ]},
{id:"as-as", e:"⚖️", name:"as…as và not as…as", sub:"bằng nhau và không bằng",
 card:C("Bằng nhau thì as…as","<b>as + tính từ / trạng từ gốc + as</b>: ngang bằng. <b>not as … as</b>: không bằng. Giữa hai chữ as không dùng -er hay more. Với danh từ: <b>as much + danh từ không đếm được + as</b>, <b>as many + danh từ số nhiều + as</b>. Gấp đôi là <b>twice as … as</b>.",
  [["My sister is as tall as my mother.","Em gái mình cao bằng mẹ."],["This phone isn't as expensive as that one.","Điện thoại này không đắt bằng cái kia."],["Please reply as soon as you can.","Bạn trả lời sớm nhất có thể nhé."],["I don't have as much time as you.","Mình không có nhiều thời gian bằng bạn."]]),
 qs:[
  G("My phone isn't as ___ as yours.",["new","newer","newest"],"Giữa as…as dùng tính từ gốc: new."),
  G("Nga speaks English as ___ as a tour guide.",["fluently","more fluently","most fluently"],"Bổ nghĩa cho speaks cần trạng từ gốc: as fluently as."),
  G("We don't have as ___ chairs as we need.",["many","much","more"],"chairs đếm được: as many … as."),
  B("This box is as heavy ___ that one.",["as","than","like"],"Cấu trúc as … as."),
  B("The new office is twice as big ___ the old one.",["as","than","to"],"twice as big as: to gấp đôi."),
  B("I can't save as ___ money as my brother.",["much","many","more"],"money không đếm được: as much … as."),
  S(["Winter here","is not as colder as","in Sa Pa."],1,"is not as cold as","Giữa as…as không dùng -er."),
  S(["The second test","was as difficult than","the first one."],1,"was as difficult as","as đi với as, không đi với than."),
  S(["Our team","is as more careful as","theirs."],1,"is as careful as","Giữa as…as không dùng more."),
  T(["","Vali đỏ","Vali xanh"],[["Khối lượng","12 kg","12 kg"],["Giá","$45","$70"]],"The red suitcase is ___ the blue one.",["as heavy as","heavier than","as expensive as"],"Cả hai cùng 12 kg: as heavy as. Giá thì khác nhau."),
  T(["","Lớp A","Lớp B"],[["Số học viên","15","30"],["Học phí","$100","$100"]],"Class A is not as ___ as Class B.",["large","expensive","larger"],"Lớp A có 15 người, lớp B 30 người: lớp A không đông bằng (not as large as). Học phí hai lớp bằng nhau."),
  T(["","Căn hộ 1","Căn hộ 2"],[["Diện tích","40 m²","80 m²"],["Tiền thuê","$300","$450"]],"Apartment 2 is ___ Apartment 1.",["twice as big as","as big as","twice as expensive as"],"80 m² gấp đôi 40 m². Tiền thuê $450 chỉ gấp rưỡi $300.")
 ]},
{id:"modify", e:"🎚️", name:"Hơn nhiều hay hơn một chút", sub:"much, far, a lot, a bit, slightly",
 card:C("Nói rõ hơn bao nhiêu","Trước so sánh hơn, dùng <b>much, far, a lot</b> khi chênh lệch lớn; <b>a bit, a little, slightly</b> khi chênh lệch nhỏ. Ví dụ: much cheaper, far more useful, a bit longer. <b>Không dùng very</b> trước so sánh hơn. Câu hỏi và phủ định có thể dùng <b>any</b>: Do you feel any better?",
  [["This route is much shorter than the old one.","Đường này ngắn hơn đường cũ nhiều."],["The second option is far more useful.","Phương án thứ hai hữu ích hơn hẳn."],["Can you speak a bit more slowly?","Bạn nói chậm hơn một chút được không?"],["Prices are slightly higher this month.","Giá tháng này nhỉnh hơn một chút."]]),
 qs:[
  G("This bag is ___ heavier than that one.",["much","very","more"],"Trước so sánh hơn dùng much, không dùng very hay more."),
  G("The new system is ___ more reliable than the old one.",["far","very","too"],"far nhấn mạnh chênh lệch lớn; very và too không đứng trước more."),
  G("Do you feel ___ better today?",["any","very","many"],"Trong câu hỏi: any better, tức là có đỡ hơn chút nào không."),
  B("It's ___ colder today than yesterday, so take a warm coat.",["a lot","a lot of","lot"],"a lot colder. a lot of chỉ đi với danh từ."),
  B("Could you come ___ earlier tomorrow? Ten minutes is enough.",["a bit","very","bit of"],"Chênh lệch nhỏ: a bit earlier."),
  B("Her second video was ___ better than her first one.",["so much","so","very"],"so much better: hay hơn rất nhiều."),
  S(["This exercise is","very easier","than the last one."],1,"much easier","very không đứng trước so sánh hơn."),
  S(["Our new flat is","a bit of bigger","than the old one."],1,"a bit bigger","Dùng a bit trực tiếp trước so sánh hơn, không có of."),
  S(["Flying is","much more faster","than going by train."],1,"much faster","faster đã là so sánh hơn, chỉ thêm much."),
  T(["","Tai nghe A","Tai nghe B"],[["Giá","$20","$95"]],"Headphones A are ___ than headphones B.",["much cheaper","slightly cheaper","much more expensive"],"$20 so với $95 là rẻ hơn rất nhiều: much cheaper."),
  T(["","Quán Mây","Quán Gió"],[["Điểm đánh giá","4.6","4.5"]],"Quán Mây's rating is ___ than Quán Gió's.",["slightly higher","far higher","slightly lower"],"4.6 chỉ hơn 4.5 một chút: slightly higher."),
  T(["","Đi xe buýt","Đi xe máy"],[["Thời gian đến công ty","50 phút","20 phút"]],"Going by bus is ___ than going by motorbike.",["a lot slower","a bit slower","a lot faster"],"50 phút so với 20 phút là chậm hơn nhiều: a lot slower.")
 ]},
{id:"the-the", e:"🚀", name:"Càng… càng và ngày càng… (B1–B2)", sub:"the more…the more, better and better",
 card:C("Hai thứ cùng thay đổi, hoặc thay đổi dần dần","<b>Càng… càng</b>: <b>The + so sánh hơn + S + V, the + so sánh hơn + S + V</b>. <b>Ngày càng</b>: lặp lại so sánh hơn, <b>better and better</b>, <b>hotter and hotter</b>. Với tính từ dài: <b>more and more + tính từ</b> (more and more expensive). Thường đi với get, become hoặc thì tiếp diễn.",
  [["The more you practice, the better you get.","Càng luyện nhiều, bạn càng giỏi."],["The earlier we leave, the sooner we will arrive.","Mình đi càng sớm thì đến càng sớm."],["Your pronunciation is getting better and better.","Phát âm của bạn ngày càng tốt."],["Houses are becoming more and more expensive.","Nhà cửa ngày càng đắt."]]),
 qs:[
  G("The days are getting ___ as summer comes.",["longer and longer","long and longer","more and more long"],"Tính từ ngắn: lặp lại so sánh hơn, longer and longer."),
  G("Online shopping is becoming ___ popular.",["more and more","most and most","much and much"],"Tính từ dài: more and more + tính từ."),
  G("The ___ I read about the city, the more I want to visit it.",["more","most","much"],"Cấu trúc The more…, the more…"),
  B("The harder you work, ___ you will earn.",["the more","more","the most"],"Vế sau cũng cần the + so sánh hơn."),
  B("___ the weather is, the more ice cream we sell.",["The hotter","Hotter","The hottest"],"Vế đầu: The + so sánh hơn."),
  B("His health is getting ___.",["worse and worse","bad and worse","more and more bad"],"bad → worse and worse."),
  S(["The more I exercise,","the good","I sleep."],1,"the better","Vế sau cần so sánh hơn: the better."),
  S(["My English","is getting more and more better","every month."],1,"is getting better and better","better lặp lại: better and better, không thêm more."),
  S(["The longer he waited,","more nervous","he became."],1,"the more nervous","Vế sau thiếu the."),
  S(["The older I get,","the more I become careful","with money."],1,"the more careful I become","more careful đi liền nhau, rồi mới đến chủ ngữ và động từ."),
  T(["Đặt vé trước","Giá vé"],[["1 tuần","$120"],["1 tháng","$90"],["3 tháng","$60"]],"The earlier you book, ___ you pay.",["the less","the more","less"],"Đặt càng sớm, giá càng thấp: the less you pay."),
  T(["Năm","Số khách mỗi ngày"],[["2023","40"],["2024","70"],["2025","120"]],"The shop is getting ___.",["busier and busier","quieter and quieter","busy and busier"],"Khách tăng từ 40 lên 70 rồi 120: ngày càng đông, busier and busier.")
 ]}
];


const cap = s => s.charAt(0).toUpperCase()+s.slice(1);
const full = x => cap((x.t==="s" ? x.p.map((t,i)=>i===x.bad?x.fix:t).join(" ") : x.q.replace("___",x.o[0])).replace(/\s+/g," ").trim());
const ans = x => x.t==="s" ? x.p[x.bad] : x.o[0];
const fixText = x => x.t==="s" ? `“${x.p[x.bad]}” → “${x.fix}”` : "";
const MODE = {g:"Chọn dạng đúng",b:"Điền vào chỗ trống",s:"Sửa lỗi: chạm vào phần sai",t:"So sánh theo bảng"};
const table = x => x.t==="t" ? `<table class="cmp-tb"><thead><tr>${x.head.map(h=>`<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${x.rows.map(r=>`<tr>${r.map(c=>`<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table>` : "";
const say = t => `<button class="btn icon sm" data-say="${esc(t)}" aria-label="Nghe">${A.ic("speaker")}</button>`;
const best = id => ((A.state.flags.compare||{})[id]);
const BASE = "/practice/compare";
const TITLE = "So sánh";

route(/^\/practice\/compare$/, ()=>{
  const v=view();
  const done=UNITS.filter(u=>best(u.id)!=null).length;
  v.innerHTML=`<div class="cmp">${A.backLink("/train","Luyện tập")}<div class="eyebrow">Bài học và luyện tập</div><h1 class="display">${esc(TITLE)}</h1><p class="sub">6 bài từ cheaper, the best, as…as đến càng… càng. Đọc công thức, nghe ví dụ rồi làm 12 câu. Bạn đã làm ${done}/${UNITS.length} bài.</p>
    <div class="dr-list">${UNITS.map(u=>{ const b=best(u.id); return `<a class="dr-row" href="#${BASE}/${u.id}"><span class="e">${u.e}</span><span class="t"><b>${esc(u.name)}</b><span>${esc(u.sub)}</span></span><span class="dr-best ${b==null?"none":""}">${b==null?"Chưa làm":"Tốt nhất "+b+"/"+u.qs.length}</span></a>`; }).join("")}</div></div>`;
});

route(/^\/practice\/compare\/([\w-]+)$/, id=>{
  const v=view(); const u=UNITS.find(x=>x.id===id);
  if(!u){ v.innerHTML=`${A.backLink(BASE,TITLE)}<p class="sub">Không tìm thấy bài này.</p>`; return; }
  const back=A.backLink(BASE,TITLE);
  const top=()=>window.scrollTo({top:0,behavior:"instant"});

  const lesson=()=>{
    const c=u.card;
    v.innerHTML=`<div class="cmp">${back}<div class="eyebrow">Bài học</div><h1 class="display">${esc(u.name)}</h1>
      <div class="cmp-card"><h3>${esc(c.h)}</h3><p>${c.vi}</p>${c.ex.map(([en,vi])=>`<div class="cmp-ex">${say(en)}<div><b>${esc(en)}</b><span>${esc(vi)}</span></div></div>`).join("")}</div>
      <div class="dr-acts"><button class="btn primary lg" id="cmpGo">Làm ${u.qs.length} câu</button></div></div>`;
    $("#cmpGo",v).onclick=quiz;
  };

  const quiz=()=>{
    const qs=A.shuffle(u.qs.slice()); let i=0, score=0; const missed=[];
    const show=()=>{
      const x=qs[i], spot=x.t==="s";
      /* phần câu "tìm chỗ sai" giữ thứ tự trong câu, còn lại xáo trộn */
      const opts = spot ? x.p.map((t,k)=>[String(k),t]) : A.shuffle(x.o.slice()).map(o=>[o,o]);
      const right = spot ? String(x.bad) : x.o[0];
      v.innerHTML=`<div class="cmp">${back}<div class="dr-top"><div class="dr-bar"><i style="width:${i/qs.length*100}%"></i></div><div class="dr-n">${i+1}/${qs.length}</div></div><div class="dr-q"><div class="dr-mode">${MODE[x.t]}</div>${table(x)}<div class="cmp-q">${esc(spot?x.p.join(" "):x.q)}</div></div><div class="dr-opts">${opts.map(([val,text])=>`<button class="opt" data-o="${esc(val)}">${esc(text)}</button>`).join("")}</div><div id="cmpFb" aria-live="polite"></div></div>`;
      top();
      $$(".opt",v).forEach(b=>b.onclick=()=>{
        const ok=b.dataset.o===right;
        $$(".opt",v).forEach(o=>{ o.disabled=true; if(o.dataset.o===right) o.classList.add("right"); });
        if(ok) score++; else { b.classList.add("wrong"); missed.push({x,picked:b.textContent}); }
        try{ Fun.sfx(ok?"right":"wrong"); }catch(e){}
        const s=full(x);
        $("#cmpFb",v).innerHTML=`<div class="cmp-why"><b class="${ok?"ok":"no"}">${ok?"Đúng rồi!":"Chưa đúng."}</b>${spot?`<div>Sửa: ${esc(fixText(x))}</div>`:""}<div>${esc(x.why)}</div><div class="cmp-ex">${say(s)}<div><b>${esc(s)}</b></div></div></div>
          <div class="dr-acts"><button class="btn primary" id="cmpNx">${i+1<qs.length?"Câu tiếp":"Xem kết quả"}</button></div>`;
        const nx=$("#cmpNx",v); nx.onclick=()=>{ i++; i<qs.length?show():end(); };
        nx.scrollIntoView({behavior:"smooth",block:"nearest"});
      });
    };

    const end=()=>{
      const f=A.state.flags; f.compare=f.compare||{}; const prev=f.compare[u.id]; const isBest=prev==null||score>prev; if(isBest) f.compare[u.id]=score;
      const n=qs.length, xp=5+score;
      A.addXP(xp); A.save();
      if(score>=n*.8){ try{ A.confetti(); Fun.sfx("level"); }catch(e){} }
      const msg=score===n?"Trọn điểm, quá đỉnh!":score>=n*.8?"Rất tốt!":score>=n*.5?"Khá ổn, làm thêm một lượt nữa nhé.":"Chưa chắc lắm, đọc lại công thức rồi thử lại nhé.";
      const next=UNITS[UNITS.indexOf(u)+1];
      const review=missed.map(({x,picked})=>{
        const s=full(x);
        return `<div><div class="cmp-ex">${say(s)}<div><b>${esc(s)}</b></div></div>${table(x)}<small>Bạn chọn: ${esc(picked)} · ${x.t==="s"?"Sửa: "+esc(fixText(x)):"Đáp án: "+esc(ans(x))}</small>${esc(x.why)}</div>`;
      }).join("");
      v.innerHTML=`<div class="cmp">${back}<div class="dr-end"><div class="dr-big">${score>=n*.8?"🎉":score>=n*.5?"👍":"💪"}</div><div class="dr-score">${score}/${n}</div><p class="sub">${msg}${isBest&&prev!=null&&score>prev?" Kỷ lục mới của bài này.":""}</p><p class="muted small">+${xp} XP</p>
        ${missed.length?`<h3 style="text-align:left;margin:18px 0 0">Xem lại câu sai (${missed.length})</h3><div class="cmp-rv">${review}</div>`:`<p class="muted">Không sai câu nào.</p>`}
        <div class="dr-acts">${next?`<a class="btn primary" href="#${BASE}/${next.id}">Bài tiếp: ${esc(next.name)}</a>`:""}<button class="btn" id="cmpAgain">Làm lại bài này</button><button class="btn" id="cmpRead">Đọc lại công thức</button><a class="btn" href="#${BASE}">Chọn bài khác</a></div></div></div>`;
      top();
      $("#cmpAgain",v).onclick=quiz;
      $("#cmpRead",v).onclick=()=>{ lesson(); top(); };
    };
    show();
  };
  lesson();
});
})();
