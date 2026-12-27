/* Cacao English — Nói số, ngày tháng, giờ & tiền.
   8 bài, mỗi bài 1 thẻ mẹo + ví dụ nghe được và 12 câu (4 câu mỗi dạng).
   L(chuỗi đọc bằng CHỮ, [ĐÚNG, sai, sai], giải thích) — nghe rồi chọn cách viết
   R(con số hiển thị, [ĐÚNG, sai, sai], giải thích, ngữ cảnh?) — chọn cách đọc
   S([các phần của câu], vị trí phần sai (từ 0), phần sửa lại, giải thích) — tìm chỗ sai
   Chuỗi đưa cho Speech luôn viết bằng chữ, không dùng chữ số. */
(function(){
const A = window.App; if (!A) return;
const {route,view,$,$$,esc} = A;
if (!document.querySelector('link[href*="css/drill.css"]')){ const l=document.createElement("link"); l.rel="stylesheet"; l.href="css/drill.css"; document.head.appendChild(l); }
if (!document.getElementById("nm-css")){ const s=document.createElement("style"); s.id="nm-css"; s.textContent=`
.nm{padding-bottom:110px}
#nmNx{scroll-margin-bottom:120px}
.nm .btn{min-height:44px}
.nm-card{padding:18px 16px;border-radius:var(--r-lg);border:1px solid var(--stroke);background:var(--surface-hi);margin:12px 0}
.nm-card h3{margin:0 0 6px;font-size:18px}
.nm-card p{margin:0 0 6px;line-height:1.55}
.nm-ex{display:flex;gap:10px;align-items:center;padding:10px 0;border-top:1px solid var(--stroke)}
.nm-ex:last-child{padding-bottom:0}
.nm-ex .btn{flex:0 0 auto;min-width:44px}
.nm-ex div{min-width:0;overflow-wrap:anywhere}.nm-ex b{display:block;font-weight:600;line-height:1.4}.nm-ex span{display:block;font-size:13px;color:var(--ink3)}
.nm-q{font-size:20px;font-weight:700;line-height:1.45;overflow-wrap:anywhere}
.nm-fig{font-size:30px;font-weight:800;overflow-wrap:anywhere}
.nm-ctx{font-size:14px;color:var(--ink3);margin-bottom:6px}
.nm-audio{display:flex;gap:8px;justify-content:center;align-items:center;flex-wrap:wrap}
.nm-why{margin-top:14px;padding:14px 16px;border-radius:var(--r-md);border:1px solid var(--stroke);border-left:4px solid var(--accent);background:var(--surface-hi);line-height:1.5}
.nm-why b.ok{color:var(--good)}.nm-why b.no{color:var(--bad)}
.nm-why .nm-ex{border:0;padding:10px 0 0}
.nm-rv{display:grid;gap:10px;text-align:left;margin:10px 0}
.nm-rv>div{padding:12px 14px;border-radius:var(--r-md);border:1px solid var(--stroke);background:var(--surface-hi);line-height:1.5}
.nm-rv .nm-ex{border:0;padding:0 0 6px}
.nm-rv small{display:block;color:var(--ink3)}
`; document.head.appendChild(s); }

const L = (say,o,why) => ({t:"l",say,o,why});
const R = (fig,o,why,ctx) => ({t:"r",fig,o,why,ctx});
const S = (p,bad,fix,why) => ({t:"s",p,bad,fix,why});
/* ví dụ trong thẻ mẹo: [chữ hiển thị, chuỗi đọc, nghĩa] */
const C = (h,vi,ex) => ({h,vi,ex});

const UNITS = [
{id:"big", e:"🔢", name:"Số lớn", sub:"thousand, million, billion và chữ “and”",
 card:C("Đọc theo từng nhóm ba chữ số","Tách số theo dấu phẩy rồi đọc từng nhóm: <b>billion</b> (tỷ), <b>million</b> (triệu), <b>thousand</b> (nghìn). Khi đứng sau một con số, các từ này <b>không thêm s</b>. Người Anh thêm <b>and</b> sau hundred (three hundred <b>and</b> five), người Mỹ thường bỏ; cả hai đều đúng. Tiếng Anh dùng dấu phẩy để tách hàng nghìn, ngược với tiếng Việt.",
  [["305","three hundred and five","Kiểu Mỹ: three hundred five."],["4,200","four thousand two hundred","Bốn nghìn hai trăm."],["2,500,000","two million five hundred thousand","Cũng nói được: two and a half million."],["3,000,000,000","three billion","Ba tỷ."]]),
 qs:[
  L("fifteen thousand",["15,000","50,000","1,500"],"fifteen nhấn âm cuối (fif-TEEN), khác fifty (FIF-ty)."),
  L("three hundred and forty thousand",["340,000","314,000","300,040"],"three hundred and forty nghìn = 340.000."),
  L("seven million and fifty",["7,000,050","7,050,000","7,000,015"],"Không có chữ thousand nên năm mươi nằm ở nhóm cuối."),
  L("one billion two hundred million",["1,200,000,000","1,000,200,000","120,000,000"],"one billion two hundred million = 1,2 tỷ."),
  R("305",["three hundred and five","three hundred and fifty","three hundreds and five"],"hundred không thêm s. Kiểu Mỹ có thể bỏ and: three hundred five."),
  R("80,000",["eighty thousand","eight thousand","eighty thousands"],"Đứng sau con số thì thousand không thêm s."),
  R("6,400,000",["six million four hundred thousand","six millions four hundred thousands","six billion four hundred million"],"million là triệu, billion là tỷ."),
  R("12,012",["twelve thousand and twelve","twelve thousand one hundred and two","twenty thousand and twelve"],"Kiểu Mỹ: twelve thousand twelve."),
  S(["Our city has","about two millions","people."],1,"about two million","million không thêm s khi có con số phía trước."),
  S(["The library owns","five thousand of","books."],1,"five thousand","Không có of giữa con số và danh từ. Chỉ nói thousands of books khi không có số cụ thể."),
  S(["The stadium can hold","forty thousands","fans."],1,"forty thousand","thousand giữ nguyên, không thêm s."),
  S(["We received","hundred of","emails this week."],1,"hundreds of","Nói chung chung “hàng trăm” thì dùng hundreds of.")
 ]},
{id:"decimal", e:"📊", name:"Số thập phân và phần trăm", sub:"point five, per cent",
 card:C("Sau point đọc từng chữ số","Dấu thập phân trong tiếng Anh là dấu chấm, đọc là <b>point</b>. Các chữ số sau point đọc <b>rời từng số</b>: 3.14 là three point one four. Số 0 đứng trước dấu chấm: người Anh hay nói <b>nought</b>, người Mỹ nói <b>zero</b>, hoặc bỏ luôn (point five). Phần trăm: <b>per cent</b> (Anh) hoặc <b>percent</b> (Mỹ), không bao giờ thêm s.",
  [["3.14","three point one four","Không đọc là point fourteen."],["0.5","zero point five","Kiểu Anh: nought point five."],["25%","twenty-five per cent","Kiểu Mỹ viết percent."],["1.05","one point oh five","Sau point, số 0 đọc oh hoặc zero."]]),
 qs:[
  L("two point five",["2.5","2.9","25"],"point là dấu thập phân."),
  L("zero point zero eight",["0.08","0.8","0.008"],"Sau point có một số 0 rồi đến số 8. Kiểu Anh: nought point nought eight."),
  L("thirteen per cent",["13%","30%","3%"],"thirteen nhấn âm cuối, thirty nhấn âm đầu."),
  L("ninety-nine point nine per cent",["99.9%","90.9%","99.5%"],"ninety-nine point nine = 99,9."),
  R("7.25",["seven point two five","seven point twenty-five","seven comma two five"],"Sau point đọc từng chữ số, và dấu thập phân không đọc là comma."),
  R("0.6",["zero point six","zero point sixty","six point zero"],"Cũng đúng: nought point six (Anh) hoặc point six."),
  R("40%",["forty per cent","forty per cents","fourteen per cent"],"per cent không thêm s. 40 là forty."),
  R("16.08",["sixteen point oh eight","sixteen point eight","sixty point oh eight"],"Phải đọc cả số 0 sau point: oh hoặc zero."),
  S(["Prices went up by","five percents","last year."],1,"five percent","percent không có dạng số nhiều."),
  S(["The rate is","three point seventy-five","per cent."],1,"three point seven five","Sau point đọc rời: seven five."),
  S(["The box weighs","one comma five","kilos."],1,"one point five","1.5 đọc là one point five."),
  S(["Only","ten per cent people","chose the blue one."],1,"ten per cent of people","Phần trăm của cái gì thì cần of.")
 ]},
{id:"date", e:"📅", name:"Ngày tháng và năm", sub:"the third of May, May third, twenty twenty-four",
 card:C("Ngày dùng số thứ tự","Ngày trong tháng đọc bằng <b>số thứ tự</b>. Kiểu Anh: <b>the third of May</b>. Kiểu Mỹ: <b>May third</b> (hay May the third). Cả hai đều đúng. Năm thường tách đôi: 1998 là <b>nineteen ninety-eight</b>, 2024 là <b>twenty twenty-four</b>; 2000 đến 2009 đọc <b>two thousand and…</b> Dùng <b>on</b> cho ngày, <b>in</b> cho tháng và năm. Cẩn thận 3/5: người Anh hiểu là 3 tháng 5, người Mỹ hiểu là ngày 5 tháng 3.",
  [["3 May","the third of May","Kiểu Anh."],["May 3","May third","Kiểu Mỹ."],["2024","twenty twenty-four","Cũng nghe: two thousand and twenty-four."],["2005","two thousand and five","Kiểu Mỹ: two thousand five."]]),
 qs:[
  L("the thirteenth of June",["13 June","30 June","3 June"],"thirteenth (ngày 13) khác thirtieth (ngày 30) ở trọng âm và đuôi."),
  L("October the first",["1 October","4 October","31 October"],"the first = mùng một."),
  L("nineteen eighty-five",["1985","1958","9085"],"Năm tách đôi: nineteen | eighty-five."),
  L("the twenty-second of August, two thousand and nine",["22 August 2009","20 August 2009","22 August 2019"],"twenty-second = ngày 22; two thousand and nine = 2009."),
  R("2024",["twenty twenty-four","twenty two four","two hundred and twenty-four"],"Cũng đúng: two thousand and twenty-four.","Năm"),
  R("5 March",["the fifth of March","the five of March","the fifth of May"],"Ngày dùng số thứ tự: fifth. Kiểu Mỹ: March fifth."),
  R("April 12",["April twelfth","April twelve hundred","August twelfth"],"Kiểu Mỹ đặt tháng trước. Kiểu Anh: the twelfth of April."),
  R("1900",["nineteen hundred","nineteen thousand","nineteen oh one"],"Năm tròn thế kỷ đọc là … hundred.","Năm"),
  S(["The meeting is","in the second of July.","Don't be late."],1,"on the second of July.","Ngày cụ thể dùng on."),
  S(["My birthday is on","the twenty-one","of May."],1,"the twenty-first","Ngày dùng số thứ tự: twenty-first."),
  S(["We moved here","on twenty nineteen,","before my daughter was born."],1,"in twenty nineteen,","Năm dùng in."),
  S(["The shop opens on","the three of September.","Come early."],1,"the third of September.","three phải đổi thành third.")
 ]},
{id:"time", e:"⏰", name:"Giờ giấc", sub:"half past, quarter to, giờ 24h",
 card:C("past là hơn, to là kém","<b>half past six</b> là 6 rưỡi. <b>a quarter past six</b> là 6:15, <b>a quarter to seven</b> là 6:45. Người Mỹ cũng nói <b>after</b> thay cho past. Cách đơn giản luôn đúng: đọc giờ rồi đọc phút (six forty-five). Lịch tàu, lịch bay hay dùng giờ 24h: 18:00 là <b>eighteen hundred</b>, 18:20 là <b>eighteen twenty</b>.",
  [["6:30","half past six","Cũng nói: six thirty."],["6:15","a quarter past six","Kiểu Mỹ: a quarter after six."],["6:45","a quarter to seven","7 giờ kém 15."],["18:00","eighteen hundred","Giờ trong lịch trình."]]),
 qs:[
  L("half past nine",["9:30","8:30","9:05"],"half past nine là 9 rưỡi, không phải 8 rưỡi."),
  L("a quarter to five",["4:45","5:15","5:45"],"a quarter to five = 5 giờ kém 15."),
  L("twenty past eleven",["11:20","10:40","11:12"],"twenty past eleven = 11 giờ 20."),
  L("The train leaves at seventeen fifty.",["17:50","17:15","7:50"],"seventeen fifty = 17:50."),
  R("7:45",["a quarter to eight","a quarter past eight","a quarter to seven"],"7:45 còn 15 phút nữa đến 8 giờ. Cũng nói: seven forty-five."),
  R("3:10",["ten past three","ten to three","three past ten"],"Phút đứng trước past, giờ đứng sau."),
  R("8:05",["eight oh five","eight five hundred","eight fifty"],"Phút dưới 10 thêm oh. Cũng nói: five past eight."),
  R("22:00",["twenty-two hundred","two hundred","twenty past two"],"Giờ tròn kiểu 24h đọc … hundred. Nói thường ngày: ten p.m.","Lịch bay, giờ 24h"),
  S(["The class starts","at half to nine","every Monday."],1,"at half past eight","Tiếng Anh không nói half to. 8 giờ rưỡi là half past eight."),
  S(["Let's meet","at a quarter past of two","in the lobby."],1,"at a quarter past two","Sau past không có of."),
  S(["The office closes","in six o'clock","on Fridays."],1,"at six o'clock","Giờ dùng at."),
  S(["I'll call you","at five p.m. o'clock.","Is that all right?"],1,"at five p.m.","o'clock không đi cùng a.m. hay p.m.")
 ]},
{id:"money", e:"💵", name:"Giá cả và tiền tệ", sub:"dollars, cents, dong",
 card:C("Số tiền đọc trước, đơn vị đọc sau","$4.50 đọc là <b>four dollars fifty</b>, gọn hơn là <b>four fifty</b>. <b>dollar</b> và <b>cent</b> thêm s khi nhiều, còn <b>dong</b> giữ nguyên. Khi đứng trước danh từ thì không thêm s: <b>a ten-dollar ticket</b>. Giá tiền Việt rất nhiều số 0, nhớ: 100 nghìn là <b>a hundred thousand</b>.",
  [["$4.50","four dollars fifty","Cũng nói: four fifty."],["$0.75","seventy-five cents","75 xu."],["150,000₫","a hundred and fifty thousand dong","Kiểu Mỹ: a hundred fifty thousand dong."],["$2,000,000","two million dollars","Ký hiệu $ viết trước nhưng đọc sau."]]),
 qs:[
  L("thirteen dollars ninety",["$13.90","$30.90","$13.19"],"thirteen dollars ninety = 13,90 đô."),
  L("sixty cents",["$0.60","$60","$0.16"],"60 xu = 0,60 đô."),
  L("forty-five thousand dong",["45,000₫","450,000₫","54,000₫"],"forty-five thousand = 45.000."),
  L("It's two million three hundred thousand dong.",["2,300,000₫","2,030,000₫","230,000₫"],"two million three hundred thousand = 2,3 triệu."),
  R("150,000₫",["a hundred and fifty thousand dong","a hundred and fifty million dong","a hundred and five thousand dong"],"Cũng đúng: one hundred fifty thousand dong."),
  R("$8.25",["eight dollars twenty-five","eight dollar twenty-five","eighteen dollars twenty-five"],"Hơn một đô thì dollars. Cũng nói: eight twenty-five."),
  R("$1.01",["one dollar and one cent","one dollars and one cents","one dollar and ten cents"],"Đúng một thì dùng dollar, cent số ít."),
  R("500,000₫",["five hundred thousand dong","five hundreds thousand dong","fifty thousand dong"],"hundred không thêm s. Cũng nói: half a million dong."),
  S(["This coffee costs","thirty thousand dongs","at the corner shop."],1,"thirty thousand dong","dong không thêm s."),
  S(["I bought","a fifty-dollars ticket","for the show."],1,"a fifty-dollar ticket","Cụm đứng trước danh từ không thêm s."),
  S(["The bag is","twenty dollar,","but the shoes are cheaper."],1,"twenty dollars,","Từ hai đô trở lên dùng dollars."),
  S(["How much","is it cost","to send this box?"],1,"does it cost","cost là động từ nên câu hỏi mượn does.")
 ]},
{id:"code", e:"📞", name:"Số điện thoại và mã", sub:"double, oh và zero",
 card:C("Đọc từng chữ số, ngắt theo nhóm","Số điện thoại, số phòng, mã đơn hàng đọc <b>rời từng số</b>. Số 0 đọc là <b>oh</b> hoặc <b>zero</b>, cả hai đều đúng (Mỹ hay dùng zero hơn trong mã). Hai số giống nhau liền kề có thể nói <b>double</b> (Anh rất hay dùng, Mỹ thường đọc lặp lại). Ba số giống nhau: <b>triple</b>.",
  [["0903","oh nine oh three","Hoặc: zero nine zero three."],["5566","double five double six","Hoặc: five five six six."],["Room 208","room two oh eight","Phòng 208."],["A-700","A, seven double oh","Hoặc: A seven hundred, A seven zero zero."]]),
 qs:[
  L("oh nine one two, double seven, three eight",["0912 77 38","0912 7 38","0192 77 38"],"double seven = hai số 7."),
  L("Your booking code is B, double four, oh nine.",["B4409","B449","B4490"],"double four = 44, oh = 0."),
  L("Room three one five, on the third floor.",["Room 315","Room 350","Room 305"],"Số phòng đọc rời: three one five."),
  L("triple eight, one oh six",["888 106","88 106","888 160"],"triple eight = 888."),
  R("007",["double oh seven","double seven","two hundred and seven"],"Cũng đúng: zero zero seven."),
  R("6622",["double six double two","six thousand six hundred and twenty-two","double six two"],"Mã số không đọc như số đếm. Cũng đúng: six six two two.","Mã đơn hàng"),
  R("4050",["four oh five oh","four hundred and fifty","four oh fifteen"],"Đọc từng số, 0 là oh hoặc zero.","Mã PIN"),
  R("1190",["double one nine oh","one nine oh","double one ninety-nine"],"double one = 11. Cũng đúng: one one nine zero.","Mã đơn hàng"),
  S(["My number ends in","two fives double.","Please write it down."],1,"double five.","double đứng trước chữ số."),
  S(["Please go to","the room number two oh four","for your interview."],1,"room number two oh four","room number kèm số thì không dùng the."),
  S(["Could you","say me","your order code, please?"],1,"tell me","say không đi thẳng với tân ngữ chỉ người; dùng tell me."),
  S(["I'll give you","my number telephone:","oh nine three, double two, six."],1,"my phone number:","Tiếng Anh đặt từ bổ nghĩa trước: phone number.")
 ]},
{id:"ordinal", e:"🥇", name:"Số thứ tự và phân số", sub:"twenty-first, a third, three quarters",
 card:C("Mẫu số dùng số thứ tự","Số thứ tự: <b>first, second, third</b>, còn lại thêm <b>-th</b> (fifth, ninth, twelfth). Số ghép chỉ đổi từ cuối: <b>twenty-first</b>. Phân số: tử số đọc số đếm, mẫu số đọc số thứ tự, tử lớn hơn 1 thì mẫu thêm s: <b>a third</b>, <b>two thirds</b>. 1/2 là <b>a half</b>, 1/4 là <b>a quarter</b> (Mỹ cũng nói a fourth).",
  [["21st","twenty-first","Thứ 21."],["⅓","a third","Hoặc: one third."],["¾","three quarters","Mỹ cũng nói: three fourths."],["2½","two and a half","Hai rưỡi."]]),
 qs:[
  L("the fortieth floor",["40th floor","14th floor","4th floor"],"fortieth = thứ 40, fourteenth = thứ 14."),
  L("two thirds",["⅔","⅜","2.3"],"two thirds = hai phần ba."),
  L("three and a quarter",["3¼","3¾","¾"],"three and a quarter = 3 và 1/4."),
  L("It's our company's twelfth birthday.",["12th","20th","5th"],"twelfth = thứ 12."),
  R("32nd",["thirty-second","thirtieth-second","thirty-two"],"Chỉ đổi từ cuối sang số thứ tự."),
  R("¾",["three quarters","three quarter","third fours"],"Tử lớn hơn 1 nên quarters thêm s. Mỹ cũng nói three fourths."),
  R("⅕",["a fifth","a five","a fiveth"],"five đổi thành fifth. Cũng nói: one fifth."),
  R("1½",["one and a half","one and half","one a half"],"Phải có đủ and a half."),
  S(["She finished","in the nineth place,","which was a surprise."],1,"in the ninth place,","Số thứ tự của nine viết là ninth, bỏ chữ e."),
  S(["About","two third","of the staff work from home."],1,"two thirds","Tử là hai nên third thêm s."),
  S(["This is","the twenty-oneth","time I've watched it."],1,"the twenty-first","one đổi thành first."),
  S(["The trip takes","an hour and half","by bus."],1,"an hour and a half","half cần mạo từ a.")
 ]},
{id:"work", e:"💼", name:"Con số nơi công sở", sub:"kết quả quý, up 12 per cent, ước lượng",
 card:C("Nói xu hướng và làm tròn","Tăng giảm: <b>up / down twelve per cent</b>. <b>rose by</b> là tăng thêm bao nhiêu, <b>rose to</b> là tăng lên đến mức nào. Quý: <b>the first quarter</b> hoặc <b>Q one</b>. Ước lượng: <b>about, around, roughly</b> (khoảng), <b>just over</b> (hơn một chút), <b>just under</b>, <b>nearly</b> (gần).",
  [["Q3 +12%","In the third quarter, sales were up twelve per cent.","Quý ba doanh số tăng 12%."],["≈ 500","We have roughly five hundred customers.","Khoảng 500 khách."],["1,020","just over a thousand","Hơn một nghìn chút."],["$2.5M","around two and a half million dollars","Khoảng 2,5 triệu đô."]]),
 qs:[
  L("Sales were up fifteen per cent.",["Sales +15%","Sales +50%","Sales −15%"],"up là tăng, fifteen = 15."),
  L("Costs went down by eight per cent in the second quarter.",["Q2: costs −8%","Q2: costs −18%","Q4: costs −8%"],"second quarter = Q2, down by eight = giảm 8."),
  L("Revenue rose to four point two million dollars.",["Revenue → $4.2M","Revenue +$4.2M","Revenue → $4.2B"],"rose to là tăng lên đến mức đó; million khác billion."),
  L("We got roughly sixty orders.",["≈ 60 orders","≈ 16 orders","≈ 600 orders"],"roughly = khoảng, sixty = 60."),
  R("198",["just under two hundred","just over two hundred","just under two thousand"],"198 thấp hơn 200 một chút.","Làm tròn số đơn hàng"),
  R("Q4",["the fourth quarter","the fourteenth quarter","the four quarter"],"Quý dùng số thứ tự. Cũng nói: Q four."),
  R("−3%",["down three per cent","up three per cent","down thirteen per cent"],"Dấu trừ là giảm: down."),
  R("5,040",["just over five thousand","just under five thousand","just over five million"],"5.040 cao hơn 5.000 một chút.","Làm tròn số khách"),
  S(["Sales were a hundred units last month and a hundred and twenty this month, so they rose","to","twenty per cent."],1,"by","Phần tăng thêm dùng by; mức đạt đến mới dùng to."),
  S(["Profit is","up twelve per cents","this quarter."],1,"up twelve per cent","per cent không thêm s."),
  S(["We have","around of","thirty new clients."],1,"around","around đứng thẳng trước con số."),
  S(["Sales fell","in","ten per cent last quarter."],1,"by","Giảm bao nhiêu thì dùng by: fell by ten per cent.")
 ]}
];

const BASE = "/practice/numbers";
const TITLE = "Nói số, ngày tháng, giờ & tiền";
const MODE = {l:"Nghe rồi chọn cách viết",r:"Chọn cách đọc đúng",s:"Tìm chỗ sai"};
const best = id => ((A.state.flags.numbers||{})[id]);
const fixed = x => x.p.map((t,i)=>i===x.bad?x.fix:t).join(" ").replace(/\s+/g," ").trim();
/* chuỗi để đọc đáp án: câu nghe, cách đọc đúng, hoặc câu đã sửa */
const spoken = x => x.t==="l" ? x.say : x.t==="r" ? x.o[0] : fixed(x);
const written = x => x.t==="l" ? `${x.o[0]} · ${x.say}` : x.t==="r" ? `${x.fig} · ${x.o[0]}` : fixed(x);
const fixText = x => `“${x.p[x.bad]}” → “${x.fix}”`;
const say = (t,slow) => `<button type="button" class="btn icon sm" data-nm="${esc(t)}"${slow?" data-nmslow":""} aria-label="${slow?"Đọc chậm":"Nghe"}">${slow?"🐢":A.ic("speaker")}</button>`;

/* Trên iPhone, Speech ghép clip từng từ và bỏ qua từ chưa có clip, làm sai con số.
   Khi thiếu clip thì đọc thẳng bằng giọng máy. */
const IOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform==="MacIntel" && navigator.maxTouchPoints>1);
const clipsAll = t => { const P=window.Speech; return !!P.hasClip && (P.hasClip(t) || t.split(/\s+/).map(w=>w.replace(/^[^A-Za-z0-9']+|[^A-Za-z0-9']+$/g,"")).filter(Boolean).every(w=>P.hasClip(w))); };
const canHear = t => { const P=window.Speech; return !!P && !!(P.ttsOK || clipsAll(t)); };
let spk=0;
function hush(){ spk++; try{ window.Speech&&Speech.stop&&Speech.stop(); }catch(e){} }
function speak(t,slow){
  const P=window.Speech; if(!P) return;
  const my=++spk;
  try{
    if(IOS && P.ttsOK && !clipsAll(t)){
      P.stop();
      setTimeout(()=>{ if(my!==spk) return; const st=A.state.settings||{}, u=new SpeechSynthesisUtterance(t), vo=P.pickVoice(st.voice);
        if(vo) u.voice=vo; u.lang=(vo&&vo.lang)||"en-US"; u.rate=slow?0.68:(st.rate||0.95); speechSynthesis.speak(u); },80);
    } else P.speak(t,slow?{slow:true}:{});
  }catch(e){}
}
const bind = root => $$("[data-nm]",root).forEach(b=>b.onclick=()=>speak(b.dataset.nm,b.hasAttribute("data-nmslow")));

route(/^\/practice\/numbers$/, ()=>{
  const v=view();
  const done=UNITS.filter(u=>best(u.id)!=null).length;
  v.innerHTML=`<div class="nm">${A.backLink("/train","Luyện tập")}<div class="eyebrow">Bài học và luyện tập</div><h1 class="display">${esc(TITLE)}</h1><p class="sub">8 bài về số lớn, phần trăm, ngày tháng, giờ, giá tiền, số điện thoại và con số trong công việc. Đọc mẹo, nghe ví dụ rồi làm 12 câu. Bạn đã làm ${done}/${UNITS.length} bài.</p>
    <div class="dr-list">${UNITS.map(u=>{ const b=best(u.id); return `<a class="dr-row" href="#${BASE}/${u.id}"><span class="e">${u.e}</span><span class="t"><b>${esc(u.name)}</b><span>${esc(u.sub)}</span></span><span class="dr-best ${b==null?"none":""}">${b==null?"Chưa làm":"Tốt nhất "+b+"/"+u.qs.length}</span></a>`; }).join("")}</div></div>`;
});

route(/^\/practice\/numbers\/(\w+)$/, id=>{
  const v=view(); const u=UNITS.find(x=>x.id===id);
  if(!u){ v.innerHTML=`${A.backLink(BASE,TITLE)}<p class="sub">Không tìm thấy bài này.</p>`; return; }
  const back=A.backLink(BASE,TITLE);
  const top=()=>window.scrollTo({top:0,behavior:"instant"});
  const gen=A._gen;

  const lesson=()=>{
    const c=u.card; hush();
    v.innerHTML=`<div class="nm">${back}<div class="eyebrow">Bài học</div><h1 class="display">${esc(u.name)}</h1>
      <div class="nm-card"><h3>${esc(c.h)}</h3><p>${c.vi}</p>${c.ex.map(([txt,en,vi])=>`<div class="nm-ex">${say(en)}<div><b>${esc(txt)}</b>${txt===en?"":`<span lang="en">${esc(en)}</span>`}<span>${esc(vi)}</span></div></div>`).join("")}</div>
      <div class="dr-acts"><button class="btn primary lg" id="nmGo">Làm ${u.qs.length} câu</button></div></div>`;
    bind(v);
    $("#nmGo",v).onclick=quiz;
  };

  const quiz=()=>{
    const qs=A.shuffle(u.qs.slice()); let i=0, score=0; const missed=[];
    const show=()=>{
      const x=qs[i], spot=x.t==="s", turn=i; hush();
      /* phần câu "tìm chỗ sai" giữ thứ tự trong câu, còn lại xáo trộn */
      const opts = spot ? x.p.map((t,k)=>[String(k),t]) : A.shuffle(x.o.slice()).map(o=>[o,o]);
      const right = spot ? String(x.bad) : x.o[0];
      let body;
      if(x.t==="l") body = canHear(x.say)
        ? `<div class="nm-audio"><button type="button" class="dr-ear" data-nm="${esc(x.say)}" aria-label="Nghe lại">🔊</button>${say(x.say,true)}</div><button type="button" class="btn sm ghost" id="nmShow">Không nghe được? Hiện chữ</button>`
        : `<div class="nm-q" lang="en">${esc(x.say)}</div>`;
      else if(x.t==="r") body = `${x.ctx?`<div class="nm-ctx">${esc(x.ctx)}</div>`:""}<div class="nm-fig">${esc(x.fig)}</div>`;
      else body = `<div class="nm-q" lang="en">${esc(x.p.join(" "))}</div>`;
      v.innerHTML=`<div class="nm">${back}<div class="dr-top"><div class="dr-bar"><i style="width:${i/qs.length*100}%"></i></div><div class="dr-n">${i+1}/${qs.length}</div></div><div class="dr-q"><div class="dr-mode">${MODE[x.t]}</div>${body}</div><div class="dr-opts">${opts.map(([val,text])=>`<button class="opt" data-o="${esc(val)}">${esc(text)}</button>`).join("")}</div><div id="nmFb" aria-live="polite"></div></div>`;
      top();
      bind(v);
      const sh=$("#nmShow",v); if(sh) sh.onclick=()=>{ sh.outerHTML=`<div class="nm-q" lang="en">${esc(x.say)}</div>`; };
      if(x.t==="l") A.later(()=>{ if(A._gen===gen && i===turn && $("#nmFb",v) && !$(".opt",v).disabled) speak(x.say); },250);
      $$(".opt",v).forEach(b=>b.onclick=()=>{
        const ok=b.dataset.o===right;
        $$(".opt",v).forEach(o=>{ o.disabled=true; if(o.dataset.o===right) o.classList.add("right"); });
        if(ok) score++; else { b.classList.add("wrong"); missed.push({x,picked:b.textContent}); }
        try{ Fun.sfx(ok?"right":"wrong"); }catch(e){}
        const s=spoken(x);
        $("#nmFb",v).innerHTML=`<div class="nm-why"><b class="${ok?"ok":"no"}">${ok?"Đúng rồi!":"Chưa đúng."}</b>${spot?`<div>Sửa: ${esc(fixText(x))}</div>`:""}<div>${esc(x.why)}</div><div class="nm-ex">${say(s)}<div><b lang="en">${esc(written(x))}</b></div></div></div>
          <div class="dr-acts"><button class="btn primary" id="nmNx">${i+1<qs.length?"Câu tiếp":"Xem kết quả"}</button></div>`;
        bind($("#nmFb",v));
        const nx=$("#nmNx",v); nx.onclick=()=>{ i++; i<qs.length?show():end(); };
        nx.scrollIntoView({behavior:"smooth",block:"nearest"});
      });
    };

    const end=()=>{
      hush();
      const f=A.state.flags; f.numbers=f.numbers||{}; const prev=f.numbers[u.id]; const isBest=prev==null||score>prev; if(isBest) f.numbers[u.id]=score;
      const n=qs.length, xp=5+score;
      A.addXP(xp); A.save();
      if(score>=n*.8){ try{ A.confetti(); Fun.sfx("level"); }catch(e){} }
      const msg=score===n?"Trọn điểm, quá đỉnh!":score>=n*.8?"Rất tốt!":score>=n*.5?"Khá ổn, làm thêm một lượt nữa nhé.":"Chưa chắc lắm, đọc lại mẹo rồi thử lại nhé.";
      const next=UNITS[UNITS.indexOf(u)+1];
      const review=missed.map(({x,picked})=>`<div><div class="nm-ex">${say(spoken(x))}<div><b lang="en">${esc(written(x))}</b></div></div><small>Bạn chọn: ${esc(picked)}${x.t==="s"?" · Sửa: "+esc(fixText(x)):""}</small>${esc(x.why)}</div>`).join("");
      v.innerHTML=`<div class="nm">${back}<div class="dr-end"><div class="dr-big">${score>=n*.8?"🎉":score>=n*.5?"👍":"💪"}</div><div class="dr-score">${score}/${n}</div><p class="sub">${msg}${prev!=null&&score>prev?" Kỷ lục mới của bài này.":""}</p><p class="muted small">+${xp} XP</p>
        ${missed.length?`<h3 style="text-align:left;margin:18px 0 0">Xem lại câu sai (${missed.length})</h3><div class="nm-rv">${review}</div>`:`<p class="muted">Không sai câu nào.</p>`}
        <div class="dr-acts">${next?`<a class="btn primary" href="#${BASE}/${next.id}">Bài tiếp: ${esc(next.name)}</a>`:""}<button class="btn" id="nmAgain">Làm lại bài này</button><button class="btn" id="nmRead">Đọc lại mẹo</button><a class="btn" href="#${BASE}">Chọn bài khác</a></div></div></div>`;
      top();
      bind(v);
      $("#nmAgain",v).onclick=quiz;
      $("#nmRead",v).onclick=()=>{ lesson(); top(); };
    };
    show();
  };
  lesson();
});
window.__numbersData=UNITS;
})();
