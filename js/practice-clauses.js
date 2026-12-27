/* Cacao English — Mệnh đề quan hệ & so sánh.
   8 bài, mỗi bài 1 thẻ quy tắc + ví dụ nghe được, lỗi người Việt hay mắc và 12 câu (4 câu mỗi dạng).
   G(câu có ___, [ĐÚNG, sai, sai], giải thích) — chọn dạng đúng; NONE = chỗ trống không cần từ nào
   S([các phần của câu], vị trí phần sai (từ 0), phần sửa lại, giải thích) — tìm chỗ sai
   R(hai câu rời, [ĐÚNG, sai, sai], giải thích) — ghép câu, chọn bản đúng nhất */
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

const NONE = "(không cần từ nào)";

const UNITS = [
{id:"who", e:"👥", name:"who, which, that", sub:"người, vật và cả hai",
 card:C("Chỉ người hay chỉ vật?","Mệnh đề quan hệ đứng ngay sau danh từ để nói rõ đó là ai, cái gì. <b>who</b> dùng cho người, <b>which</b> dùng cho vật và con vật. <b>that</b> thay được cả hai khi mệnh đề cần thiết để xác định danh từ (không có dấu phẩy). Đã có who, which, that thì không lặp lại <b>he, she, it, they</b>.",
  [["I have a friend who speaks four languages.","Mình có một người bạn nói được bốn thứ tiếng."],["This is the camera which I use for work.","Đây là chiếc máy ảnh mình dùng để làm việc."],["We need a chair that doesn't hurt my back.","Mình cần một cái ghế ngồi không bị đau lưng."]]),
 mis:[["The people which work here are friendly.","The people who work here are friendly.","people là người nên dùng who, không dùng which."],["I know a man who he can fix it.","I know a man who can fix it.","who đã làm chủ ngữ, không thêm he."],["This is the laptop who I bought.","This is the laptop which I bought.","laptop là vật nên không dùng who."]],
 qs:[
  G("The woman ___ lives upstairs is a dentist.",["who","which","whose"],"the woman là người và cần một chủ ngữ cho lives: who."),
  G("I'm looking for an app ___ can scan receipts.",["which","who","where"],"an app là vật, làm chủ ngữ của can scan: which."),
  G("The nurses ___ helped us were very patient.",["who","which","what"],"nurses là người và cần chủ ngữ cho helped: who."),
  G("Is there anything ___ I can do for you?",["that","who","what"],"Sau anything dùng that. what không đứng sau một danh từ hay đại từ để nối như thế này."),
  S(["The people","which work here","are very friendly."],1,"who work here","people là người: who."),
  S(["I have a colleague","who she","sits next to me."],1,"who","who đã là chủ ngữ, bỏ she."),
  S(["The parcel","who arrived this morning","is for you."],1,"which arrived this morning","parcel là vật: which."),
  S(["We bought a printer","what","prints on both sides."],1,"that","what không thay cho danh từ đứng trước. Dùng that hoặc which."),
  R("I met a designer. She used to work in Seoul.",["I met a designer who used to work in Seoul.","I met a designer which used to work in Seoul.","I met a designer who she used to work in Seoul."],"Người thì dùng who và bỏ she."),
  R("The lamp is broken. It is on my desk.",["The lamp which is on my desk is broken.","The lamp is broken which is on my desk it.","The lamp who is on my desk is broken."],"Mệnh đề quan hệ đứng ngay sau the lamp. Vật thì dùng which."),
  R("A man called. He wants to rent the flat.",["A man who wants to rent the flat called.","A man called who he wants to rent the flat.","A man which wants to rent the flat called."],"A man + who + động từ, không lặp he."),
  R("We sell tripods. They fold up very small.",["We sell tripods that fold up very small.","We sell tripods that they fold up very small.","We sell tripods that folds up very small."],"that đã làm chủ ngữ, động từ chia theo tripods (số nhiều): fold.")
 ]},
{id:"whose", e:"🔑", name:"whose, where, when", sub:"của ai, ở đâu, khi nào",
 card:C("Sở hữu, nơi chốn, thời gian","<b>whose</b> + danh từ nói về sở hữu (của người đó, của vật đó). <b>where</b> dùng cho nơi chốn, phía sau là một câu đủ chủ ngữ, động từ và không còn thiếu gì. <b>when</b> dùng cho thời gian. Nếu động từ phía sau còn thiếu tân ngữ, ví dụ <b>visit</b> cái gì, thì không dùng where.",
  [["I have a neighbour whose dog barks all night.","Mình có người hàng xóm mà con chó của họ sủa cả đêm."],["This is the café where we first met.","Đây là quán cà phê nơi chúng mình gặp nhau lần đầu."],["I still remember the day when I got my first job.","Mình vẫn nhớ ngày nhận công việc đầu tiên."],["Hue is a city which I visit every spring.","Huế là thành phố mà xuân nào mình cũng đến."]]),
 mis:[["The city where I visited was beautiful.","The city I visited was beautiful.","visit cần tân ngữ nên không dùng where. Có thể nói which I visited hoặc bỏ luôn đại từ."],["The man who his car was stolen called the police.","The man whose car was stolen called the police.","“mà xe của anh ấy” là whose car."],["That's the house where I live in it.","That's the house where I live.","where đã bao gồm ý “ở đó”, không thêm in it."]],
 qs:[
  G("She's the singer ___ songs my mum loves.",["whose","who","who's"],"“các bài hát của cô ấy”: whose songs. who's là viết tắt của who is."),
  G("That's the office ___ I used to work.",["where","which","whose"],"I used to work đã đủ ý, chỉ thiếu “ở đâu”: where."),
  G("2020 was the year ___ everyone started working from home.",["when","where","whose"],"the year là thời gian: when."),
  G("The museum ___ we saw yesterday was free.",["which","where","when"],"saw còn thiếu tân ngữ (xem cái gì) nên dùng which, không dùng where."),
  S(["The city","where I visited","was beautiful."],1,"which I visited","visit cần tân ngữ: which I visited, hoặc chỉ I visited."),
  S(["I know a girl","who her father","is a pilot."],1,"whose father","“bố của cô ấy”: whose father."),
  S(["This is","the village","which my grandparents live."],2,"where my grandparents live.","Phía sau cần ý “ở đó”: where my grandparents live."),
  S(["The hotel","where we stayed there","was near the beach."],1,"where we stayed","where đã mang nghĩa “ở đó”, bỏ there."),
  R("I have a friend. His brother is a chef.",["I have a friend whose brother is a chef.","I have a friend who his brother is a chef.","I have a friend whose his brother is a chef."],"whose thay cho his, nên không giữ lại his."),
  R("This is the park. I run here every morning.",["This is the park where I run every morning.","This is the park which I go running every morning.","This is the park where I run here every morning."],"here được thay bằng where."),
  R("I'll never forget the summer. We moved to Da Nang then.",["I'll never forget the summer when we moved to Da Nang.","I'll never forget the summer when we moved to Da Nang then.","I'll never forget the summer who we moved to Da Nang."],"then được thay bằng when."),
  R("We have a supplier. Their prices are very good.",["We have a supplier whose prices are very good.","We have a supplier who prices are very good.","We have a supplier whose their prices are very good."],"whose + danh từ, thay cho their.")
 ]},
{id:"commas", e:"✒️", name:"Có dấu phẩy hay không", sub:"defining và non-defining",
 card:C("Bỏ mệnh đề đi, còn biết đang nói ai không?","<b>Mệnh đề xác định</b> (không dấu phẩy) cho biết đang nói người nào, vật nào; bỏ đi thì câu mơ hồ. <b>Mệnh đề không xác định</b> (có dấu phẩy) chỉ thêm thông tin về người, vật đã rõ: tên riêng, người duy nhất như my mother. Loại này <b>không dùng that</b> và không được bỏ đại từ. Nếu nằm giữa câu thì cần hai dấu phẩy.",
  [["The man who lives next door is a doctor.","Người đàn ông ở nhà bên là bác sĩ."],["My mother, who is sixty, still cycles to work.","Mẹ mình, sáu mươi tuổi rồi, vẫn đạp xe đi làm."],["Da Lat, which is famous for flowers, is cool all year.","Đà Lạt, nơi nổi tiếng về hoa, mát mẻ quanh năm."]]),
 mis:[["My father, that is a teacher, loves chess.","My father, who is a teacher, loves chess.","Sau dấu phẩy không dùng that."],["Ha Noi which is the capital is very busy.","Ha Noi, which is the capital, is very busy.","Ha Noi là tên riêng, đã rõ, phần thêm vào phải nằm giữa hai dấu phẩy."],["My boss, who is from Japan speaks Vietnamese.","My boss, who is from Japan, speaks Vietnamese.","Đừng quên dấu phẩy thứ hai."]],
 qs:[
  G("My manager, ___ joined in May, is very organised.",["who","that","which"],"Có dấu phẩy và nói về người: who. that không dùng trong mệnh đề có dấu phẩy."),
  G("Our new office, ___ has a big balcony, is on the tenth floor.",["which","that","who"],"Thông tin thêm về một vật, nằm giữa hai dấu phẩy: which."),
  G("Mr. Tan, ___ car is outside, is waiting for you.",["whose","who","that"],"“xe của ông ấy”: whose, dùng được cả trong mệnh đề có dấu phẩy."),
  G("We stayed in Hoi An, ___ we learned to make lanterns.",["where","which","that"],"Phần sau đã đủ tân ngữ (lanterns), chỉ thiếu nơi chốn: where."),
  S(["Da Lat,","that is famous for flowers,","is cool all year."],1,"which is famous for flowers,","Sau dấu phẩy không dùng that."),
  S(["My father, who is sixty","still cycles","to work."],0,"My father, who is sixty,","Mệnh đề thêm thông tin ở giữa câu cần dấu phẩy ở cả hai đầu."),
  S(["My sister Lan,","who she lives in Hue,","is a nurse."],1,"who lives in Hue,","who đã là chủ ngữ, bỏ she."),
  S(["The Eiffel Tower which is in Paris,","attracts","many visitors."],0,"The Eiffel Tower, which is in Paris,","Tên riêng đã rõ, cần dấu phẩy mở đầu mệnh đề thêm vào."),
  R("I have only one brother. He lives in Canada. He is a chef.",["My brother, who lives in Canada, is a chef.","My brother who lives in Canada is a chef.","My brother, that lives in Canada, is a chef."],"Chỉ có một anh em trai nên đã rõ là ai: thêm thông tin giữa hai dấu phẩy, dùng who. Bỏ dấu phẩy sẽ ngầm hiểu còn anh em khác."),
  R("I have two printers. One is upstairs. That one is broken.",["The printer which is upstairs is broken.","The printer, which is upstairs, is broken.","The printer, that is upstairs, is broken."],"Có hai máy, phải chỉ rõ máy nào: mệnh đề xác định, không có dấu phẩy."),
  R("Sapa is in the north. It is very cold in January.",["Sapa, which is in the north, is very cold in January.","Sapa which is in the north, is very cold in January.","Sapa, that is in the north, is very cold in January."],"Sapa là tên riêng: hai dấu phẩy và which."),
  R("My aunt makes great soup. She is a retired teacher.",["My aunt, who is a retired teacher, makes great soup.","My aunt, who is a retired teacher makes great soup.","My aunt, which is a retired teacher, makes great soup."],"Người thì dùng who, nhớ đóng dấu phẩy thứ hai.")
 ]},
{id:"omit", e:"✂️", name:"Lược bỏ đại từ quan hệ", sub:"khi nào được bỏ who, which, that",
 card:C("Sau đại từ là chủ ngữ mới thì bỏ được","Nếu ngay sau who, which, that là <b>một chủ ngữ khác</b> (I, you, my boss…), đại từ đang làm tân ngữ và <b>bỏ được</b>: the film (that) I watched. Nếu ngay sau nó là <b>động từ</b>, nó đang làm chủ ngữ và <b>không bỏ được</b>: the man who lives here. Trong mệnh đề có dấu phẩy cũng không được bỏ đại từ. Giới từ vẫn giữ lại: the song I told you about.",
  [["The film I watched last night was great.","Bộ phim tối qua mình xem hay lắm."],["The woman you met is my boss.","Người phụ nữ bạn gặp là sếp mình."],["Is this the file you're looking for?","Đây có phải tệp bạn đang tìm không?"]]),
 mis:[["The book I bought it is boring.","The book I bought is boring.","the book đã là tân ngữ của bought, không thêm it."],["The girl sits there is my cousin.","The girl who sits there is my cousin.","who làm chủ ngữ của sits nên không được bỏ."],["The person I talked was helpful.","The person I talked to was helpful.","Bỏ đại từ nhưng vẫn phải giữ giới từ to."]],
 qs:[
  G("The shoes ___ I ordered are too small.",[NONE,"who","whose"],"Sau chỗ trống là chủ ngữ I, đại từ làm tân ngữ nên bỏ được. who và whose không hợp ở đây."),
  G("The woman ___ sits next to me is from Hue.",["who",NONE,"whose"],"Ngay sau chỗ trống là động từ sits: cần chủ ngữ who."),
  G("Do you have a charger ___ fits this phone?",["which",NONE,"who"],"fits cần chủ ngữ, không được bỏ. Vật thì dùng which."),
  G("The man ___ you were talking to is our director.",[NONE,"which","whose"],"you là chủ ngữ mới nên bỏ được đại từ. which không dùng cho người."),
  S(["The book","I bought it","is really boring."],1,"I bought","Không lặp lại tân ngữ it."),
  S(["The man","lives next door","plays the drums."],1,"who lives next door","Đại từ làm chủ ngữ thì không được bỏ."),
  S(["The hotel","we stayed","was very clean."],1,"we stayed at","stay cần giới từ at: the hotel we stayed at."),
  S(["The colleague","which I work with","is very funny."],1,"I work with","colleague là người nên không dùng which. Ở đây bỏ hẳn đại từ được."),
  R("You sent me a link. It doesn't work.",["The link you sent me doesn't work.","The link you sent it to me doesn't work.","The link sent me doesn't work you."],"the link + you sent me, không thêm it."),
  R("A man delivers our water. He is very friendly.",["The man who delivers our water is very friendly.","The man delivers our water is very friendly.","The man who he delivers our water is very friendly."],"Đại từ làm chủ ngữ của delivers nên phải giữ, và không thêm he."),
  R("I told you about a restaurant. It has closed.",["The restaurant I told you about has closed.","The restaurant I told you has closed.","The restaurant I told you about it has closed."],"Giữ giới từ about, bỏ it."),
  R("We interviewed a candidate. She was excellent.",["The candidate we interviewed was excellent.","The candidate we interviewed her was excellent.","The candidate interviewed we was excellent."],"the candidate + we interviewed, không thêm her.")
 ]},
{id:"comparative", e:"📈", name:"So sánh hơn", sub:"-er, more, less, than",
 card:C("Ngắn thì -er, dài thì more","Tính từ ngắn thêm <b>-er</b>: cheaper, bigger, easier. Tính từ dài dùng <b>more</b>: more expensive. <b>less</b> là “kém hơn”. Sau đó là <b>than</b>. Bất quy tắc: good → <b>better</b>, bad → <b>worse</b>. Muốn nói “hơn nhiều” dùng <b>much</b>, “hơn một chút” dùng <b>a bit</b>. Không dùng more cùng -er.",
  [["This bag is cheaper than that one.","Cái túi này rẻ hơn cái kia."],["The new model is more expensive than the old one.","Mẫu mới đắt hơn mẫu cũ."],["My English is better than last year.","Tiếng Anh của mình khá hơn năm ngoái."],["The second test was less difficult than the first.","Bài kiểm tra thứ hai đỡ khó hơn bài đầu."]]),
 mis:[["This one is more better.","This one is better.","better đã là so sánh hơn, không thêm more."],["He is taller me.","He is taller than me.","Thiếu than."],["Today is more hot than yesterday.","Today is hotter than yesterday.","hot là tính từ ngắn: hotter."]],
 qs:[
  G("Flying is ___ than taking the bus.",["faster","more fast","fastest"],"fast là tính từ ngắn: faster than."),
  G("This sofa is ___ than the old one.",["more comfortable","comfortabler","most comfortable"],"comfortable dài: more comfortable."),
  G("The traffic today is ___ than usual.",["worse","more bad","worst"],"bad → worse."),
  G("Her flat is bigger ___ mine.",["than","that","as"],"So sánh hơn đi với than."),
  S(["This phone","is more better","than my old one."],1,"is better","better đã mang nghĩa “tốt hơn”."),
  S(["My brother","is taller","that me."],2,"than me.","than chứ không phải that."),
  S(["The exam was","more easy than","I expected."],1,"easier than","easy → easier."),
  S(["Online classes","are less expensive as","classes at a centre."],1,"are less expensive than","less … than."),
  R("The red dress costs 500,000 dong. The blue one costs 300,000 dong.",["The blue dress is cheaper than the red one.","The red dress is cheaper than the blue one.","The blue dress is more cheaper than the red one."],"Váy xanh rẻ hơn. cheap → cheaper, không thêm more."),
  R("Nam is 1.70 m tall. Minh is 1.80 m tall.",["Minh is taller than Nam.","Nam is taller than Minh.","Minh is more taller than Nam."],"Minh cao hơn: taller than, không thêm more."),
  R("Monday was busy. Friday was very, very busy.",["Friday was much busier than Monday.","Friday was very busier than Monday.","Monday was much busier than Friday."],"“bận hơn nhiều” là much busier. very không đứng trước so sánh hơn."),
  R("The first film was interesting. The second one was not so interesting.",["The second film was less interesting than the first.","The second film was more interesting than the first.","The second film was less interesting that the first."],"less + tính từ + than.")
 ]},
{id:"superlative", e:"🏆", name:"So sánh nhất", sub:"the -est, the most, one of the most",
 card:C("Nhất trong một nhóm","Tính từ ngắn: <b>the + -est</b> (the cheapest). Tính từ dài: <b>the most</b> + tính từ. Bất quy tắc: <b>the best, the worst</b>. “Một trong những… nhất” là <b>one of the most…</b> + <b>danh từ số nhiều</b>, động từ chính vẫn chia số ít theo one. Với địa điểm, nhóm thì thường dùng <b>in</b>: in the world, in my team.",
  [["This is the cheapest ticket.","Đây là vé rẻ nhất."],["She's the most careful person in our team.","Cô ấy là người cẩn thận nhất nhóm."],["Ha Long Bay is one of the most beautiful places in Vietnam.","Vịnh Hạ Long là một trong những nơi đẹp nhất Việt Nam."],["It's the best film I've ever seen.","Đó là phim hay nhất mình từng xem."]]),
 mis:[["He is one of the best student.","He is one of the best students.","Sau one of là danh từ số nhiều."],["It's the most cheapest one.","It's the cheapest one.","Không dùng most cùng -est."],["She is tallest girl in the class.","She is the tallest girl in the class.","So sánh nhất cần the."]],
 qs:[
  G("January is ___ month of the year here.",["the coldest","the most cold","colder"],"cold ngắn: the coldest."),
  G("This is one of the most popular ___ in Vietnam.",["apps","app","app's"],"one of + danh từ số nhiều."),
  G("That was the ___ meal I've ever had.",["worst","worse","baddest"],"bad → worse → the worst."),
  G("It's ___ expensive camera in the shop.",["the most","most","most of"],"Tính từ dài trong một nhóm: the most."),
  S(["He is","one of the best player","in the club."],1,"one of the best players","Sau one of là danh từ số nhiều."),
  S(["This is","the most cheapest","laptop we have."],1,"the cheapest","Chỉ dùng -est, không thêm most."),
  S(["My mum is","best cook","in our family."],1,"the best cook","Trước so sánh nhất cần the."),
  S(["One of my closest friends","live","in Japan."],1,"lives","Chủ ngữ là one (một người) nên động từ số ít: lives."),
  R("No other room in the house is as big as this one.",["This is the biggest room in the house.","This is the bigger room in the house than all.","This is the most big room in the house."],"Không phòng nào to bằng, tức là the biggest."),
  R("Hoi An is very charming. Few towns are as charming.",["Hoi An is one of the most charming towns in the country.","Hoi An is one of the most charming town in the country.","Hoi An is one of most charming towns in the country."],"one of the most + tính từ + danh từ số nhiều."),
  R("I have read many books. This one is better than all the others.",["This is the best book I have ever read.","This is the better book I have ever read.","This is the most good book I have ever read."],"good → the best."),
  R("Linh works very hard. Nobody in the office works harder.",["Linh is the hardest-working person in the office.","Linh is the hardest-working person than the office.","Linh is most hardest-working person in the office."],"the + so sánh nhất + in + nơi chốn.")
 ]},
{id:"asas", e:"⚖️", name:"Bằng, không bằng, giống nhau", sub:"as…as, not as…as, the same as",
 card:C("as đi với as","<b>as + tính từ/trạng từ + as</b>: bằng. <b>not as … as</b>: không bằng. Giữa hai chữ as là dạng gốc, không thêm -er. Với danh từ đếm được dùng <b>as many … as</b>, không đếm được dùng <b>as much … as</b>. “Giống, bằng” là <b>the same as</b> hoặc <b>the same + danh từ + as</b>.",
  [["My desk is as big as yours.","Bàn của mình to bằng bàn bạn."],["It's not as hot as yesterday.","Trời không nóng bằng hôm qua."],["Your phone is the same as mine.","Điện thoại của bạn giống hệt của mình."],["She earns as much money as I do.","Cô ấy kiếm được nhiều tiền bằng mình."]]),
 mis:[["My bag is the same like yours.","My bag is the same as yours.","the same luôn đi với as."],["He is as taller as his dad.","He is as tall as his dad.","Giữa as…as dùng tính từ gốc."],["This one is not as good than that one.","This one is not as good as that one.","as đi với as, than chỉ đi với so sánh hơn."]],
 qs:[
  G("This room is as ___ as the other one.",["quiet","quieter","quietest"],"as + tính từ gốc + as."),
  G("The bus isn't as fast ___ the train.",["as","than","like"],"not as … as."),
  G("Your answer is the same ___ mine.",["as","like","than"],"the same as."),
  G("I don't have as ___ free days as you.",["many","much","more"],"days đếm được: as many … as."),
  S(["My bag is","the same like","yours."],1,"the same as","the same as, không dùng like."),
  S(["He can't run","as faster as","his sister."],1,"as fast as","Giữa as…as không dùng -er."),
  S(["This year's sales","are not as high than","last year's."],1,"are not as high as","not as … as."),
  S(["We don't have","as many time as","we need."],1,"as much time as","time ở đây không đếm được: as much."),
  R("My laptop weighs 1.5 kg. Your laptop weighs 1.5 kg.",["My laptop is as heavy as yours.","My laptop is as heavier as yours.","My laptop is not as heavy as yours."],"Bằng nhau: as heavy as."),
  R("Hue is quiet. Ho Chi Minh City is not quiet at all.",["Ho Chi Minh City is not as quiet as Hue.","Hue is not as quiet as Ho Chi Minh City.","Ho Chi Minh City is not as quiet than Hue."],"Thành phố Hồ Chí Minh không yên tĩnh bằng Huế."),
  R("I am 30. My cousin is 30.",["My cousin is the same age as me.","My cousin is the same age like me.","My cousin is same age than me."],"the same age as."),
  R("Tom made five mistakes. Anna made two.",["Anna didn't make as many mistakes as Tom.","Tom didn't make as many mistakes as Anna.","Anna didn't make as much mistakes as Tom."],"Anna sai ít hơn. mistakes đếm được: as many.")
 ]},
{id:"themore", e:"🚀", name:"Càng… càng và so sánh ở công ty", sub:"the more…, the more, twice as fast, much cheaper",
 card:C("Càng… càng và gấp mấy lần","<b>The</b> + so sánh hơn + chủ ngữ + động từ, <b>the</b> + so sánh hơn + chủ ngữ + động từ: The more you practise, the better you speak. “Gấp đôi” là <b>twice as … as</b>, “gấp ba” là <b>three times as … as</b>, “bằng một nửa” là <b>half as … as</b>. “Hơn nhiều” là <b>much</b> + so sánh hơn.",
  [["The more you practise, the more confident you become.","Càng luyện nhiều, bạn càng tự tin."],["The sooner we start, the sooner we finish.","Bắt đầu càng sớm thì xong càng sớm."],["The new system is twice as fast as the old one.","Hệ thống mới nhanh gấp đôi hệ thống cũ."],["This supplier is much cheaper.","Nhà cung cấp này rẻ hơn nhiều."]]),
 mis:[["More you read, more you learn.","The more you read, the more you learn.","Cả hai vế đều cần the."],["The new machine is twice faster than the old one.","The new machine is twice as fast as the old one.","Trong văn chuẩn, sau twice dùng as … as."],["Sea freight is very cheaper.","Sea freight is much cheaper.","very không đứng trước so sánh hơn."]],
 qs:[
  G("The earlier you book, ___ you pay.",["the less","less","the least"],"Vế sau cũng cần the + so sánh hơn: the less."),
  G("___ the team is, the harder it is to arrange a meeting.",["The bigger","Bigger","The biggest"],"Cấu trúc The + so sánh hơn…, the + so sánh hơn."),
  G("The express service costs twice ___ the standard one.",["as much as","more as","as many than"],"Gấp đôi về tiền: twice as much as."),
  G("Ordering in bulk is ___ cheaper.",["much","very","more"],"“rẻ hơn nhiều”: much cheaper."),
  S(["The more you practise,","more confident","you become."],1,"the more confident","Vế thứ hai cũng cần the."),
  S(["The new printer","is twice faster than","the old one."],1,"is twice as fast as","Trong văn chuẩn: twice as fast as."),
  S(["This month's target","is very higher","than last month's."],1,"is much higher","Dùng much trước so sánh hơn."),
  S(["The longer we wait,","the more it will be expensive","to fix."],1,"the more expensive it will be","the more expensive đi liền nhau, rồi mới đến chủ ngữ it."),
  R("You sleep little. Then you feel very tired.",["The less you sleep, the more tired you feel.","The less you sleep, the more you feel tired than.","Less you sleep, more tired you feel."],"Hai vế đều có the: the less…, the more tired…"),
  R("Last year we had 100 orders a day. Now we have 300.",["We now have three times as many orders as last year.","We now have three times as much orders as last year.","We now have three times as many orders than last year."],"orders đếm được: three times as many … as."),
  R("Plan A costs 10 million dong. Plan B costs 5 million dong.",["Plan B is half as expensive as Plan A.","Plan A is half as expensive as Plan B.","Plan B is half expensive than Plan A."],"Bằng một nửa: half as … as."),
  R("A report gets shorter. As a result, it gets better.",["The shorter the report is, the better it is.","The shorter is the report, the better is it good.","Shorter the report is, better it is."],"The + so sánh hơn + chủ ngữ + động từ, lặp lại ở vế sau.")
 ]}
];

const cap = s => s.charAt(0).toUpperCase()+s.slice(1);
const full = x => x.t==="r" ? x.o[0] : cap((x.t==="s" ? x.p.map((t,i)=>i===x.bad?x.fix:t).join(" ") : x.q.replace("___",x.o[0]===NONE?"":x.o[0])).replace(/\s+/g," ").trim());
const ans = x => x.t==="s" ? x.p[x.bad] : x.o[0];
const fixText = x => x.t==="s" ? `“${x.p[x.bad]}” → “${x.fix}”` : "";
const MODE = {g:"Chọn dạng đúng",s:"Tìm chỗ sai",r:"Ghép câu: chọn bản đúng nhất"};
const say = t => `<button class="btn icon sm" data-say="${esc(t)}" aria-label="Nghe">${A.ic("speaker")}</button>`;
const best = id => ((A.state.flags.clauses||{})[id]);
const BASE = "/practice/clauses";
const TITLE = "Mệnh đề quan hệ & so sánh";

route(/^\/practice\/clauses$/, ()=>{
  const v=view();
  const done=UNITS.filter(u=>best(u.id)!=null).length;
  v.innerHTML=`<div class="cz">${A.backLink("/train","Luyện tập")}<div class="eyebrow">Bài học và luyện tập</div><h1 class="display">${esc(TITLE)}</h1><p class="sub">8 bài về who, which, that, whose, where, dấu phẩy và các kiểu so sánh, kể cả khi nói số liệu ở công ty. Đọc quy tắc, nghe ví dụ rồi làm 12 câu. Bạn đã làm ${done}/${UNITS.length} bài.</p>
    <div class="dr-list">${UNITS.map(u=>{ const b=best(u.id); return `<a class="dr-row" href="#${BASE}/${u.id}"><span class="e">${u.e}</span><span class="t"><b>${esc(u.name)}</b><span>${esc(u.sub)}</span></span><span class="dr-best ${b==null?"none":""}">${b==null?"Chưa làm":"Tốt nhất "+b+"/"+u.qs.length}</span></a>`; }).join("")}</div></div>`;
});

route(/^\/practice\/clauses\/(\w+)$/, id=>{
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
      const f=A.state.flags; f.clauses=f.clauses||{}; const prev=f.clauses[u.id]; const isBest=prev==null||score>prev; if(isBest) f.clauses[u.id]=score;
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
