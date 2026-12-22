/* Cacao English — Collocation Lab "Cụm từ đi kèm": 8 nhóm, thẻ học + quiz 3 kiểu, route #/collocations.
   Bổ sung cho js/phrases.js (danh sách ngắn): ở đây tập trung vào lỗi người Việt hay mắc.
   Mỗi dòng: cụm|nghĩa|ví dụ ([..] = cụm cần tô, {..} = từ bị đục lỗ)|cách nói sai (- = không có)|trình độ|từ gốc bị đục|3 từ gây nhiễu (chắc chắn sai) */
(function(){
const A = window.App; if (!A) return;
const {route,view,$,$$,esc} = A;

if (!document.getElementById("cl-style")){
  const s=document.createElement("style"); s.id="cl-style";
  s.textContent=`
.cl-wrap{padding-bottom:110px}
.cl-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px;margin:14px 0}
.cl-grp{display:flex;flex-direction:column;gap:4px;padding:14px;border-radius:var(--r-lg);border:1px solid var(--stroke);background:var(--surface-hi);color:var(--ink);text-decoration:none;min-width:0;border-top:4px solid var(--c)}
.cl-grp .e{font-size:28px;line-height:1.1}
.cl-grp b{font-size:15px;line-height:1.3}
.cl-grp small{font-size:12px;color:var(--ink3)}
.cl-card{padding:14px;border-radius:var(--r-lg);border:1px solid var(--stroke);background:var(--surface-hi);margin-bottom:10px;min-width:0;overflow-wrap:anywhere}
.cl-head{display:flex;gap:10px;align-items:flex-start;justify-content:space-between}
.cl-c{font-size:19px;font-weight:800;color:var(--ink)}
.cl-lv{font-size:11px;font-weight:800;color:var(--ink3);border:1px solid var(--stroke);border-radius:999px;padding:2px 8px;flex:0 0 auto}
.cl-vi{color:var(--ink2);font-size:14.5px;margin-top:2px}
.cl-ex{display:flex;gap:10px;align-items:center;margin-top:10px;padding-top:10px;border-top:1px dashed var(--stroke);color:var(--ink);font-size:15px;line-height:1.45}
.cl-ex span{flex:1;min-width:0}
.cl-wrap mark,.cl-q mark,.cl-fb mark{background:color-mix(in oklab,var(--accent) 24%,transparent);color:var(--ink);font-weight:800;border-radius:6px;padding:0 3px}
.cl-say{flex:0 0 auto;width:40px;height:40px;border-radius:50%;border:1px solid var(--stroke);background:var(--surface-hi);color:var(--ink);cursor:pointer;font-size:16px;line-height:1}
.cl-no{margin-top:8px;font-size:13.5px;color:var(--bad);font-weight:600}
.cl-no s{text-decoration-thickness:2px}
.cl-card .btn{margin-top:10px}
.cl-actions{display:grid;gap:8px;margin:12px 0}
.cl-q{margin-top:6px}
.cl-kind{font-weight:800;font-size:12px;letter-spacing:.06em;color:var(--accent);text-transform:uppercase}
.cl-main{font-size:21px;line-height:1.55;font-weight:700;color:var(--ink);overflow-wrap:anywhere;margin-top:8px}
.cl-gap{display:inline-block;min-width:60px;border-bottom:3px solid var(--accent);color:var(--accent);text-align:center}
.cl-fb{margin-top:12px;padding:14px;border-radius:var(--r-lg);border:1px solid var(--stroke);border-left:5px solid var(--good);background:var(--surface-hi);color:var(--ink);font-size:14.5px;line-height:1.5;overflow-wrap:anywhere}
.cl-fb.bad{border-left-color:var(--bad)}
.cl-miss{display:grid;gap:8px;margin:14px 0;text-align:left}
.cl-miss div{padding:10px 12px;border-radius:var(--r-md);border:1px solid var(--stroke);background:var(--surface-hi);color:var(--ink);overflow-wrap:anywhere}
.cl-miss span{display:block;font-size:13.5px;color:var(--ink2)}
`;
  document.head.appendChild(s);
}
if (!document.querySelector('link[href*="css/game.css"]')){ const l=document.createElement("link"); l.rel="stylesheet"; l.href="css/game.css"; document.head.appendChild(l); }

const N=10, TITLE="Cụm từ đi kèm";
const RAW={
makedo:{e:"⚖️",name:"Make hay Do?",c:"#B8654A",d:`
make a mistake|mắc lỗi|I [{made} a mistake] in the report.|do a mistake|A2|make|do,have,take
make a decision|đưa ra quyết định|We need to [{make} a decision] today.|do a decision|A2|make|do,put,open
make an effort|cố gắng, nỗ lực|Please [{make} an effort] to arrive on time.|do an effort|B1|make|do,say,open
make progress|tiến bộ|You are [{making} great progress] in English.|do progress|B1|make|do,say,open
make a phone call|gọi điện thoại|Excuse me, I have to [{make} a phone call].|do a phone call|A2|make|do,say,open
make friends|kết bạn|It is easy to [{make} friends] in this class.|do friends|A2|make|do,say,open
make noise|làm ồn|The children are [{making} too much noise].|do noise|A2|make|do,say,open
make money|kiếm tiền|She [{makes} money] by selling cakes online.|do money|A2|make|do,say,open
make an excuse|viện cớ|He always [{makes} an excuse] when he is late.|do an excuse|B1|make|do,play,open
make a suggestion|đưa ra gợi ý|Can I [{make} a suggestion]?|do a suggestion|B1|make|do,play,open
make a difference|tạo ra khác biệt|A kind word can [{make} a big difference].|do a difference|B1|make|do,say,open
make the bed|dọn giường|I [{make} the bed] every morning.|-|A2|make|say,play,open
do homework|làm bài tập về nhà|My son [{does} his homework] after dinner.|make homework|A2|do|make,take,give
do the housework|làm việc nhà|We [{do} the housework] together on Sundays.|make the housework|A2|do|make,take,give
do the dishes|rửa bát|If you cook, I will [{do} the dishes].|make the dishes|A2|do|make,play,say
do the laundry|giặt giũ|I usually [{do} the laundry] on Saturdays.|make the laundry|A2|do|make,play,say
do your best|cố gắng hết sức|Don't worry, just [{do} your best].|make your best|A2|do|make,take,have
do business|làm ăn, kinh doanh|Our company [{does} business] with Japan.|make business|B1|do|make,take,say
do research|nghiên cứu|They are [{doing} research] on online shopping.|make research|B1|do|make,take,give
do exercise|tập thể dục|You should [{do} more exercise].|make exercise|A2|do|make,play,say
do someone a favour|giúp ai một việc|Could you [{do} me a favour]?|make someone a favour|B1|do|make,take,have
do damage|gây thiệt hại|The storm [{did} a lot of damage] to the roof.|make damage|B2|do|make,take,give
`},
take:{e:"🤲",name:"Take, Have, Get",c:"#5B7FA6",d:`
take a break|nghỉ giải lao|Let's [{take} a short break].|make a break|A2|take|make,do,say
take a photo|chụp ảnh|Can you [{take} a photo] of us?|make a photo|A2|take|make,do,play
take notes|ghi chép|Please [{take} notes] during the training.|-|B1|take|do,say,open
take medicine|uống thuốc|[{Take} this medicine] after meals.|drink medicine|A2|take|do,play,say
take a taxi|đi taxi|We [{took} a taxi] to the airport.|catch up a taxi|A2|take|make,do,play
take part in|tham gia|Many people [{took} part in] the charity run.|join in part|B1|take|make,do,play
take care of|chăm sóc|I [{take} care of] my little sister.|make care of|A2|take|make,do,say
take a seat|ngồi xuống|Please [{take} a seat] and wait a moment.|sit a seat|B1|take|do,say,open
take an exam|đi thi|I will [{take} an exam] next Friday.|join an exam|A2|take|play,say,open
take your time|cứ từ từ|There is no rush, [{take} your time].|make your time|B1|take|make,do,say
have breakfast|ăn sáng|I usually [{have} breakfast] at seven.|-|A2|have|play,say,open
have a rest|nghỉ ngơi|You look tired, so [{have} a rest].|make a rest|A2|have|make,do,say
have a good time|vui vẻ|We [{had} a really good time] at the party.|make a good time|A2|have|make,do,play
have a headache|bị đau đầu|I [{have} a bad headache] today.|be headache|A2|have|make,do,take
have a look|xem thử|Can I [{have} a look] at your new phone?|do a look|A2|have|do,say,make
have a chat|trò chuyện|We [{had} a nice chat] over coffee.|do a chat|B1|have|do,say,play
get married|kết hôn|They are going to [{get} married] in May.|do married|A2|get|do,make,take
get ready|chuẩn bị sẵn sàng|Give me ten minutes to [{get} ready].|do ready|A2|get|do,take,open
get a job|tìm được việc|She [{got} a job] at a travel company.|catch a job|A2|get|make,play,say
get lost|bị lạc|We [{got} lost] in the old town.|be lose|A2|get|do,make,take
get sick|bị ốm|He [{got} sick] after the long trip.|become to sick|A2|get|do,make,have
get better|đỡ hơn, khá hơn|I hope you [{get} better] soon.|get more better|A2|get|make,take,say
`},
work:{e:"💼",name:"Động từ ở chỗ làm",c:"#6B7152",d:`
meet a deadline|kịp hạn chót|We worked late to [{meet} the deadline].|catch the deadline on time|B1|meet|do,take,say
miss a deadline|trễ hạn|If we [{miss} this deadline], the client will be upset.|lose a deadline|B1|miss|lose,fail,fall
raise an issue|nêu vấn đề|I want to [{raise} an issue] about shipping.|rise an issue|B2|raise|rise,grow,stand
solve a problem|giải quyết vấn đề|We need to [{solve} this problem] quickly.|solve out a problem|A2|solve|repair,open,heal
hold a meeting|tổ chức họp|We [{hold} a meeting] every Monday.|organize out a meeting|B1|hold|make,say,play
reach an agreement|đạt được thỏa thuận|The two sides finally [{reached} an agreement].|arrive an agreement|B2|reach|arrive,catch,go
set a goal|đặt mục tiêu|[{Set} a clear goal] for this month.|put a goal|B1|set|put,do,say
achieve a goal|đạt mục tiêu|Our team [{achieved} its sales goal].|success a goal|B1|achieve|succeed,win,arrive
gain experience|tích lũy kinh nghiệm|This job helps me [{gain} experience].|take experience|B1|gain|take,make,do
apply for a job|nộp đơn xin việc|I want to [apply {for} a job] in marketing.|apply a job|A2|for|in,with,of
quit a job|nghỉ việc|He [{quit} his job] to start a shop.|out a job|B1|quit|go,leave out,cut off
run a business|điều hành việc kinh doanh|My aunt [{runs} a small business].|manage up a business|B1|run|go,walk,play
launch a product|ra mắt sản phẩm|We will [{launch} a new product] in June.|open a new product|B1|launch|open,throw,start up
place an order|đặt hàng|The customer [{placed} a large order].|book an order|B1|place|book,buy,take up
give a presentation|thuyết trình|I have to [{give} a presentation] tomorrow.|speak a presentation|B1|give|say,speak,tell
work overtime|làm thêm giờ|We often [{work} overtime] in December.|over work time|B1|work|play,say,open
take a day off|xin nghỉ một ngày|I need to [{take} a day off] next week.|make a day off|A2|take|make,do,say
earn a salary|nhận lương|She [{earns} a good salary].|receive salary money|B1|earn|win,gain up,collect up
get a promotion|được thăng chức|He [{got} a promotion] last month.|up a position|B1|get|do,make,go
follow instructions|làm theo hướng dẫn|Please [{follow} the instructions] carefully.|follow to instructions|A2|follow|go,walk,listen
`},
adj:{e:"🎨",name:"Tính từ + danh từ",c:"#8C6BA8",d:`
heavy traffic|giao thông đông đúc|There was [{heavy} traffic] this morning.|crowded traffic|B1|heavy|crowded,strong,big
heavy rain|mưa to|We stayed home because of the [{heavy} rain].|big rain|A2|heavy|big,large,thick
strong coffee|cà phê đậm|I need a cup of [{strong} coffee].|thick coffee|A2|strong|heavy,solid,tough
strong wind|gió mạnh|A [{strong} wind] broke the old tree.|a large wind|A2|strong|thick,solid,tough
high price|giá cao|We paid a [{high} price] for that mistake.|expensive price|A2|high|expensive,tall,long
low salary|lương thấp|He left because of the [{low} salary].|cheap salary|A2|low|cheap,weak,short
fast food|đồ ăn nhanh|Eating too much [{fast} food] is bad for you.|quick food|A2|fast|quick,rapid,speedy
quick shower|tắm nhanh|I had a [{quick} shower] before work.|-|A2|quick|hurry,soon,rush
deep sleep|giấc ngủ sâu|The baby fell into a [{deep} sleep].|thick sleep|B1|deep|thick,strong,low
light meal|bữa ăn nhẹ|I only want a [{light} meal] tonight.|weak meal|B1|light|weak,thin,pale
serious problem|vấn đề nghiêm trọng|Late delivery is a [{serious} problem].|heavy problem|A2|serious|heavy,strong,thick
bright future|tương lai tươi sáng|The young team has a [{bright} future].|light future|B1|bright|light,lighting,shine
close friend|bạn thân|She is a [{close} friend] of mine.|near friend|A2|close|near,nearly,next
big mistake|sai lầm lớn|Selling the house was a [{big} mistake].|heavy mistake|A2|big|heavy,tall,thick
great success|thành công lớn|The event was a [{great} success].|high success|B1|great|high,tall,long
high quality|chất lượng cao|Our furniture is made of [{high} quality] wood.|tall quality|A2|high|tall,big,long
common sense|lẽ thường, sự khôn ngoan|Just use your [{common} sense].|normal sense|B2|common|normal,usual,popular
hard work|sự chăm chỉ, việc vất vả|Success comes from [{hard} work].|hardly work|A2|hard|hardly,strongly,stiff
fresh air|không khí trong lành|Let's go out and get some [{fresh} air].|cool clean wind air|A2|fresh|new,young,green
busy street|con phố tấp nập|Our shop is on a [{busy} street].|bustle street|A2|busy|bustle,crowd,noise
`},
prep:{e:"🔗",name:"Động từ + giới từ",c:"#C2566E",d:`
listen to|lắng nghe|I [listen {to} music] on the bus.|listen music|A2|to|at,in,on
wait for|đợi|We are [waiting {for} the next bus].|wait someone|A2|for|to,of,about
depend on|phụ thuộc vào|The price [depends {on} the size].|depend of|A2|on|of,in,at
belong to|thuộc về|This bag [belongs {to} Lan].|belong of|B1|to|of,for,at
agree with|đồng ý với (ai)|I [agree {with} you] about the design.|agree you|A2|with|of,in,for
look at|nhìn vào|[Look {at} this photo].|look to a photo|A2|at|to,of,with
look for|tìm kiếm|I am [looking {for} my keys].|find for|A2|for|to,of,by
pay for|trả tiền cho|Let me [pay {for} the coffee].|pay the coffee money for you|A2|for|to,of,at
think about|nghĩ về|I often [think {about} my hometown].|think to|A2|about|to,at,by
talk about|nói về|Let's [talk {about} the new plan].|discuss about|A2|about|to,at,for
arrive at|đến (một nơi nhỏ)|We [arrived {at} the station] at noon.|arrive to|A2|at|to,on,of
apologize for|xin lỗi vì|I [apologize {for} the delay].|apologize because of|B1|for|of,at,with
succeed in|thành công trong|She [succeeded {in} finding a better job].|succeed to do|B2|in|to,for,of
insist on|khăng khăng đòi|He [insisted {on} paying the bill].|insist to|B2|on|to,at,for
suffer from|bị, chịu đựng (bệnh)|Many office workers [suffer {from} back pain].|suffer by|B2|from|of,at,to
worry about|lo lắng về|Don't [worry {about} the exam].|worry of|A2|about|at,to,of
spend on|chi tiền vào|I [spend too much money {on} clothes].|spend for|B1|on|to,at,of
explain to|giải thích cho|Can you [explain this {to} me]?|explain me|B1|to|at,of,with
complain about|phàn nàn về|Guests [complained {about} the noise].|complain the noise|B1|about|at,to,for
congratulate on|chúc mừng về|We [congratulated her {on} her new job].|congratulate for|B2|on|to,at,of
`},
money:{e:"💳",name:"Tiền bạc và mua sắm",c:"#A88A5C",d:`
save money|tiết kiệm tiền|I cook at home to [{save} money].|economize money|A2|save|economize,keep up,collect up
spend money|tiêu tiền|Don't [{spend} all your money] on games.|use out money|A2|spend|pass,throw up,do
waste money|lãng phí tiền|Buying things you never use [{wastes} money].|-|B1|waste|lose out,spoil,ruin
borrow money|vay, mượn tiền|Can I [{borrow} some money] from you?|lend money from a friend|A2|borrow|lend,loan,give
lend money|cho vay tiền|My brother [{lent} me some money].|borrow someone money|B1|lend|borrow,rent,hire
owe money|nợ tiền|I still [{owe} him some money].|debt money|B1|owe|debt,borrow,lack
pay the bill|thanh toán hóa đơn|It's my turn to [{pay} the bill].|pay for the bill money|A2|pay|give,buy,spend
pay in cash|trả tiền mặt|Can I [pay {in} cash] here?|pay by cash money|B1|in|of,on,at
pay by card|trả bằng thẻ|Most people [pay {by} card] now.|pay with by card|A2|by|in,of,to
get a discount|được giảm giá|Members [{get} a ten percent discount].|have discounted price off|A2|get|make,do,buy
get a refund|được hoàn tiền|You can [{get} a refund] within seven days.|take back money refund|B1|get|do,buy,open
ask for a receipt|xin biên lai|Remember to [ask {for} a receipt].|ask a receipt|B1|for|to,of,at
try on|thử (quần áo)|Can I [{try} this jacket on]?|try wear this jacket|A2|try|test,check,wear
on sale|đang giảm giá|These shoes are [{on} sale] this week.|in sale off|A2|on|in,at,by
out of stock|hết hàng|Sorry, that size is [out {of} stock].|out stock|B1|of|from,off,to
make a profit|có lãi|The shop started to [{make} a profit] this year.|do a profit|B1|make|do,say,play
set a budget|đặt ngân sách|We should [{set} a budget] for the trip.|put a budget|B1|set|put,do,say
go shopping|đi mua sắm|Let's [{go} shopping] this weekend.|go to shopping|A2|go|make,walk,play
good value for money|đáng đồng tiền|This camera is [good {value} for money].|good price of money|B2|value|price,cost,worth
open a bank account|mở tài khoản ngân hàng|I need to [{open} a bank account].|register a bank account card|B1|open|unlock,begin,turn on
`},
email:{e:"✉️",name:"Email và họp",c:"#5E8A5A",d:`
send an email|gửi email|I will [{send} an email] this afternoon.|post an email|A2|send|post,throw,give up
attach a file|đính kèm tệp|Don't forget to [{attach} the file].|enclose up a file|B1|attach|add up,tie,stick
reply to an email|trả lời email|Please [reply {to} this email] by Friday.|reply this email|A2|to|for,with,at
look forward to|mong chờ|I [look forward {to} hearing] from you.|look forward to hear|B1|to|for,at,of
keep in touch|giữ liên lạc|Let's [{keep} in touch] after the project.|keep touching|B1|keep|hold,make,do
get back to someone|phản hồi lại ai sau|I will check and [{get} back to you].|return back to you|B1|get|take,make,do
keep someone posted|cập nhật cho ai|I will [{keep} you posted] on the delivery.|keep you posting|B2|keep|take,do,make
schedule a meeting|lên lịch họp|Can we [{schedule} a meeting] for Tuesday?|make schedule a meeting|B1|schedule|note,list,date
attend a meeting|dự họp|All managers must [{attend} the meeting].|attend to the meeting|B1|attend|assist,follow,go
cancel a meeting|hủy họp|They had to [{cancel} the meeting].|cancel off a meeting|A2|cancel|destroy,refuse,break
put off a meeting|hoãn họp|Can we [put {off} the meeting] until Friday?|delay off a meeting|B1|off|out,down,up
take the minutes|ghi biên bản họp|Who will [{take} the minutes] today?|write the minute meeting|B2|take|say,give,have
join a call|tham gia cuộc gọi|Please [{join} the call] five minutes early.|join to a call|A2|join|attend to,enter to,go
share your screen|chia sẻ màn hình|Could you [{share} your screen]?|divide your screen|B1|share|divide,split,give out
make a point|nêu một ý đáng chú ý|You [{made} a good point] just now.|do a point|B2|make|do,say,open
come up with an idea|nghĩ ra ý tưởng|She [{came} up with a great idea].|think out with an idea|B2|come|go,get,take
find attached|xem tệp đính kèm|Please [{find} attached] the price list.|find attach|B2|find|search,watch,open
copy someone in|đồng gửi (CC) cho ai|Please [{copy} me in] on your reply.|CC to me in|B2|copy|write,note,type
ask a question|đặt câu hỏi|May I [{ask} a question]?|make a question|A2|ask|make,do,speak
reach a decision|đi đến quyết định|The board has not [{reached} a decision] yet.|arrive a decision|B2|reach|arrive,come,go
`},
travel:{e:"✈️",name:"Du lịch",c:"#3E8E94",d:`
book a flight|đặt vé máy bay|I [{booked} a flight] to Da Nang.|order a flight|A2|book|order,put,set
book a room|đặt phòng|We need to [{book} a room] for two nights.|order a room|A2|book|order,put,place
pack a suitcase|xếp va li|I haven't [{packed} my suitcase] yet.|arrange clothes suitcase|B1|pack|stuff up,arrange,crowd
catch a flight|đón chuyến bay|I have to leave now to [{catch} my flight].|follow my flight on time|B1|catch|follow,hold,chase
miss the bus|lỡ xe buýt|Hurry up or we will [{miss} the bus].|lose the bus|A2|miss|lose,fail,drop
get on the bus|lên xe buýt|You can [get {on} the bus] here.|get up the bus|A2|on|up,at,of
get off the train|xuống tàu|We [get {off} the train] at the next stop.|get down the train|A2|off|down,away,of
get in a taxi|lên taxi|She [got {in} a taxi] outside the hotel.|get up a taxi|A2|in|up,at,of
check in|làm thủ tục nhận phòng, lên máy bay|You can [check {in}] after two o'clock.|check up the room|A2|in|to,at,up to
check out|trả phòng|We have to [check {out}] before noon.|return the room key out|A2|out|away,off to,outside
go sightseeing|đi tham quan|We [{went} sightseeing] in Hue.|go to sightseeing|B1|go|make,walk,play
go on holiday|đi nghỉ|My family [{goes} on holiday] every summer.|go to holiday|A2|go|make,do,take
take a trip|đi một chuyến|Let's [{take} a trip] to Sa Pa.|go a trip|B1|take|go,play,say
ask for directions|hỏi đường|Don't be shy to [ask {for} directions].|ask the direction way|B1|for|to,of,at
show your passport|xuất trình hộ chiếu|Please [{show} your passport] at the desk.|present out your passport|A2|show|look,watch,appear
board a plane|lên máy bay|Passengers can [{board} the plane] now.|go up the plane|B1|board|climb up,ride,mount up
rent a car|thuê ô tô|It is cheaper to [{rent} a car] for a week.|borrow a car with money|B1|rent|lend,owe,charge
have a safe trip|đi đường bình an|Goodbye and [{have} a safe trip]!|go safe trip|A2|have|go,do,make
apply for a visa|xin visa|You should [apply {for} a visa] early.|apply a visa|B1|for|to,in,with
round-trip ticket|vé khứ hồi|A [{round-trip} ticket] is often cheaper.|two-way trip ticket|B1|round-trip|two-trip,go-back,turn-back
`}
};

/* ---- phân tích dữ liệu ---- */
const IRR={do:"does,did,done,doing",make:"makes,made,made,making",take:"takes,took,taken,taking",have:"has,had,had,having",get:"gets,got,got,getting",give:"gives,gave,given,giving",go:"goes,went,gone,going",say:"says,said,said,saying",put:"puts,put,put,putting",set:"sets,set,set,setting",run:"runs,ran,run,running",quit:"quits,quit,quit,quitting",hold:"holds,held,held,holding",find:"finds,found,found,finding",come:"comes,came,come,coming",keep:"keeps,kept,kept,keeping",lose:"loses,lost,lost,losing",lend:"lends,lent,lent,lending",send:"sends,sent,sent,sending",spend:"spends,spent,spent,spending",pay:"pays,paid,paid,paying",buy:"buys,bought,bought,buying",catch:"catches,caught,caught,catching",tell:"tells,told,told,telling",speak:"speaks,spoke,spoken,speaking",win:"wins,won,won,winning",rise:"rises,rose,risen,rising",grow:"grows,grew,grown,growing",stand:"stands,stood,stood,standing",leave:"leaves,left,left,leaving",see:"sees,saw,seen,seeing",drop:"drops,dropped,dropped,dropping",throw:"throws,threw,thrown,throwing",split:"splits,split,split,splitting",stick:"sticks,stuck,stuck,sticking",ride:"rides,rode,ridden,riding",begin:"begins,began,begun,beginning",hit:"hits,hit,hit,hitting",wear:"wears,wore,worn,wearing",stuff:"stuffs,stuffed,stuffed,stuffing",wrap:"wraps,wrapped,wrapped,wrapping",turn:"turns,turned,turned,turning",tie:"ties,tied,tied,tying"};
const reg=v=>{ const s=/(s|x|ch|sh)$/.test(v)?v+"es":/[^aeiou]y$/.test(v)?v.slice(0,-1)+"ies":v+"s";
  const ed=/e$/.test(v)?v+"d":/[^aeiou]y$/.test(v)?v.slice(0,-1)+"ied":v+"ed";
  const ing=/[^e]e$/.test(v)?v.slice(0,-1)+"ing":v+"ing"; return [s,ed,ed,ing]; };
const forms=v=>{ const [h,...t]=v.split(" "); const f=IRR[h]?IRR[h].split(","):reg(h); return [h,...f].map(x=>[x,...t].join(" ")); }; // base, 3s, past, pp, ing
function conj(d, key, form, before){
  const k=forms(key); let i=k.indexOf(form.toLowerCase()); if(i<0) i=0;
  if(i===2 && k[3]===k[2] && /\b(have|has|had|haven't|hasn't|be|been|is|are|was|were)\b/i.test(before)) i=3;
  const out=forms(d)[i];
  return /^[A-Z]/.test(form)?out[0].toUpperCase()+out.slice(1):out;
}
const KEYS=Object.keys(RAW);
const G={};
const ALL=[];
KEYS.forEach(gk=>{ const r=RAW[gk];
  G[gk]={...r, items:r.d.trim().split("\n").map(l=>{ const [c,vi,raw,wrong,lv,key,d]=l.split("|");
    const clean=s=>s.replace(/[\[\]{}]/g,"");
    const m=/\{([^}]*)\}/.exec(raw), before=clean(raw.slice(0,m.index)), after=clean(raw.slice(m.index+m[0].length));
    const x={c,vi,ex:clean(raw),raw,wrong:wrong==="-"?null:wrong,lv,key,d:d.split(","),g:gk,form:m[1],before,after};
    ALL.push(x); return x; })};
});

/* ---- dựng câu hỏi ---- */
const re=s=>new RegExp("(^|\\s)"+s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"(?=\\s|$)");
function mkPick(x){
  return {t:"pick",x,label:"Chọn từ đúng",q:x.c.replace(re(x.key),"$1___"),ans:x.key,opts:A.shuffle([x.key,...x.d])};
}
function mkGap(x){
  return {t:"gap",x,label:"Điền vào câu",q:x.before+"___"+x.after,ans:x.form,opts:A.shuffle([x.form,...x.d.map(d=>conj(d,x.key,x.form,x.before))])};
}
function mkSpot(x, pool){
  const others=A.shuffle(pool.filter(o=>o!==x && o.c!==x.c)).slice(0,3);
  return {t:"spot",x,label:"Tìm cụm SAI",q:"Cụm nào người bản xứ không nói?",ans:x.wrong,opts:A.shuffle([x.wrong,...others.map(o=>o.c)])};
}
function makeRound(gk){
  const pool = gk==="mix" ? ALL : G[gk].items;
  const items=A.shuffle(pool.slice()).slice(0,N);
  const types=A.shuffle(["pick","pick","pick","pick","gap","gap","gap","spot","spot","spot"]);
  return items.map((x,i)=>{ let t=types[i]; if(t==="spot"&&!x.wrong) t="gap";
    return t==="pick"?mkPick(x):t==="gap"?mkGap(x):mkSpot(x, gk==="mix"?G[x.g].items:pool); });
}

/* ---- giao diện ---- */
const best=k=>(A.state.flags.colloc||{})[k];
const bestTxt=k=>best(k)==null?"Chưa làm quiz":"Tốt nhất "+best(k)+"/"+N;
const hl=x=>esc(x.raw.replace(/[{}]/g,"")).replace("[","<mark>").replace("]","</mark>");
const sayBtn=x=>`<button class="cl-say" data-say="${esc(x.ex)}" aria-label="Nghe câu">🔊</button>`;
const noLine=x=>x.wrong?`<div class="cl-no">✗ đừng nói: <s>${esc(x.wrong)}</s></div>`:"";
function addSrs(x){
  if(!(A.SRS&&typeof A.SRS.add==="function")) return null;
  const k=x.c.toLowerCase(), e={w:x.c,ipa:"",vi:x.vi,ex:x.ex,exvi:"",e:"",src:TITLE};
  A.state.vdict=A.state.vdict||{}; if(!A.state.vdict[k]) A.state.vdict[k]=e;
  if(A.DICT && !A.DICT[k]) A.DICT[k]=e;
  return A.SRS.add(x.c,"Cụm từ",false);
}

route(/^\/collocations$/, ()=>{
  const v=view();
  v.innerHTML=`<div class="cl-wrap">${A.backLink("/train","Luyện tập")}<div class="eyebrow">Collocation Lab</div><h1 class="display">${TITLE}</h1>
    <p class="sub">${ALL.length} cụm từ đi liền nhau như người bản xứ nói, kèm những lỗi người Việt hay mắc. Chọn một nhóm để học thẻ rồi làm quiz.</p>
    <div class="cl-actions"><button class="btn primary" id="clMix">Quiz trộn 10 câu · ${bestTxt("mix")}</button></div>
    <div class="cl-grid">${KEYS.map(k=>{ const g=G[k]; return `<a class="cl-grp" style="--c:${g.c}" href="#/collocations/${k}"><span class="e">${g.e}</span><b>${esc(g.name)}</b><small>${g.items.length} cụm · ${bestTxt(k)}</small></a>`; }).join("")}</div></div>`;
  $("#clMix",v).onclick=()=>quiz("mix");
});

route(new RegExp("^/collocations/("+KEYS.join("|")+")$"), k=>{
  const v=view(), g=G[k];
  v.innerHTML=`<div class="cl-wrap">${A.backLink("/collocations",TITLE)}<div class="eyebrow">${g.e} ${g.items.length} cụm từ</div><h1 class="display">${esc(g.name)}</h1>
    <div class="cl-actions"><button class="btn primary" id="clQuiz">Làm quiz 10 câu · ${bestTxt(k)}</button></div>
    ${g.items.map((x,i)=>`<div class="cl-card"><div class="cl-head"><div class="cl-c">${esc(x.c)}</div><span class="cl-lv">${x.lv}</span></div><div class="cl-vi">${esc(x.vi)}</div>
      <div class="cl-ex"><span>${hl(x)}</span>${sayBtn(x)}</div>${noLine(x)}
      <button class="btn sm ghost" data-add="${i}">${A.state.cards[x.c.toLowerCase()]?"✓ Đã có trong ôn tập":"+ Thêm vào ôn tập"}</button></div>`).join("")}</div>`;
  $("#clQuiz",v).onclick=()=>quiz(k);
  $$("[data-add]",v).forEach(b=>b.onclick=()=>{ const r=addSrs(g.items[+b.dataset.add]);
    if(r===null){ A.toast("Chưa thêm được vào ôn tập"); return; }
    A.save(); b.textContent="✓ Đã có trong ôn tập"; A.toast(r?"Đã thêm vào ôn tập":"Cụm này đã có trong ôn tập"); });
});

function quiz(gk){
  const v=view(), hash=location.hash;
  const backHref=gk==="mix"?"/collocations":"/collocations/"+gk;
  const qs=makeRound(gk); let i=0, score=0, locked=false; const missed=[];
  v.innerHTML=`<div class="cl-wrap">${A.backLink(backHref,"Thoát")}<div class="gm-top"><div class="gm-stat"><small>Câu</small><span id="clN"></span></div><div class="gm-stat" style="text-align:right"><small>Điểm</small><span id="clS">0</span></div></div>
    <div class="gm-bar"><i></i></div><div id="clQ"></div><div id="clFb"></div></div>`;
  // "Thoát" trỏ về đúng hash hiện tại thì hashchange không chạy, nên vẽ lại thủ công
  const exit=$("a.btn",v); if(exit) exit.onclick=()=>{ if(location.hash===exit.getAttribute("href")) setTimeout(()=>A.render(),0); };
  const show=()=>{
    const c=qs[i]; locked=false;
    $("#clN",v).textContent=`${i+1}/${qs.length}`; $(".gm-bar i",v).style.transform=`scaleX(${(i+1)/qs.length})`;
    $("#clFb",v).innerHTML="";
    const main=c.t==="spot"?esc(c.q):esc(c.q).replace("___",'<span class="cl-gap">&nbsp;?&nbsp;</span>');
    $("#clQ",v).innerHTML=`<section class="glass gm-end cl-q"><div class="cl-kind">${c.label}</div><div class="cl-main">${main}</div>${c.t==="spot"?"":`<p>${esc(c.x.vi)}</p>`}</section>
      <div class="gm-opts">${c.opts.map(o=>`<button class="gm-opt" data-w="${esc(o)}">${esc(o)}</button>`).join("")}</div>`;
    $$(".gm-opt",v).forEach(b=>b.onclick=()=>pick(b,c));
  };
  const pick=(b,c)=>{
    if(locked) return; locked=true;
    const ok=b.dataset.w===c.ans, x=c.x;
    $$(".gm-opt",v).forEach(o=>{ o.disabled=true; if(o===b&&!ok) o.classList.add("bad"); if(o.dataset.w===c.ans) o.classList.add("good"); });
    if(ok){ score++; $("#clS",v).textContent=score; } else missed.push(x);
    try{ Fun.sfx(ok?"right":"wrong"); }catch(e){}
    const head=c.t==="spot"?`${ok?"Chính xác!":"Chưa đúng."} <b>“${esc(c.ans)}”</b> là cách nói sai.<br>Nói đúng: <b>${esc(x.c)}</b>`
      :`${ok?"Chính xác!":"Đáp án: <b>"+esc(c.ans)+"</b>."} Cụm đúng: <b>${esc(x.c)}</b>`;
    const last=i>=qs.length-1;
    $("#clFb",v).innerHTML=`<div class="cl-fb ${ok?"":"bad"}">${head} = ${esc(x.vi)}<div class="cl-ex"><span>${hl(x)}</span>${sayBtn(x)}</div>${c.t==="spot"?"":noLine(x)}</div>
      <div class="gm-row"><button class="btn primary" id="clNext">${last?"Xem kết quả":"Câu tiếp"}</button></div>`;
    $("#clNext",v).onclick=()=>{ if(last) end(); else { i++; show(); } };
    A.later(()=>{ if(location.hash===hash && window.Speech) Speech.speak(x.ex); },250);
  };
  const end=()=>{
    const f=A.state.flags; f.colloc=f.colloc||{}; const prev=f.colloc[gk], isBest=prev==null||score>prev; if(isBest) f.colloc[gk]=score;
    const xp=5+score; A.addXP(xp); A.save();
    if(score>=8){ try{ A.confetti(); Fun.sfx("level"); }catch(e){} }
    const msg=score===qs.length?"Trọn điểm, quá đỉnh!":score>=8?"Rất tốt!":score>=5?"Khá ổn, thêm một lượt nữa nhé.":"Chưa chắc lắm, xem lại các cụm bên dưới nhé.";
    v.innerHTML=`<div class="cl-wrap">${A.backLink("/collocations",TITLE)}<section class="glass gm-end">${window.Fun?Fun.mascot(score>=8?"cheer":score>=5?"happy":"think",110,"float"):""}
      <div class="big">${score}/${qs.length}</div><p>${msg}${isBest&&prev!=null?" Kỷ lục mới!":""}</p><p>+${xp} XP</p>
      ${missed.length?`<h3 style="text-align:left;margin:16px 0 0">Cần xem lại (${missed.length})</h3><div class="cl-miss">${missed.map(m=>`<div><b>${esc(m.c)}</b><span>${esc(m.vi)}</span><span>${esc(m.ex)}</span>${noLine(m)}</div>`).join("")}</div>`:`<p>Không sai câu nào.</p>`}
      <div class="gm-row">${missed.length?`<button class="btn" id="clAddMiss">Thêm cụm sai vào ôn tập</button>`:""}<button class="btn primary" id="clAgain">Làm lượt nữa</button><a class="btn ghost" href="#/collocations">Chọn nhóm khác</a></div></section></div>`;
    const add=$("#clAddMiss",v); if(add) add.onclick=()=>{ let n=0; missed.forEach(m=>{ if(addSrs(m)) n++; }); A.save(); add.disabled=true; add.textContent=n?`Đã thêm ${n} cụm`:"Đã có trong ôn tập"; };
    $("#clAgain",v).onclick=()=>quiz(gk);
    $$('a[href="#/collocations"]',v).forEach(a=>a.onclick=()=>{ if(location.hash==="#/collocations") setTimeout(()=>A.render(),0); });
  };
  show();
}
window.Collocations={groups:G,all:ALL,makeRound,mkPick,mkGap,conj};
})();
