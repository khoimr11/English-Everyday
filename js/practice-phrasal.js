/* Cacao English — Cụm động từ theo chủ đề: 8 chủ đề × 12 cụm, thẻ học + bài luyện 12 câu (3 kiểu trộn).
   Route: #/practice/phrasal và #/practice/phrasal/<chủ đề>. Điểm cao nhất lưu ở state.flags.phrasal.
   Mỗi dòng: cụm|nghĩa|ví dụ ([..] = cụm động từ)|dịch|s (tách được) / n (không tách) / i (không có tân ngữ)|2 tiểu từ sai|2 cụm sai cho câu điền (cách nhau bằng /) */
(function(){
const A = window.App; if (!A) return;
const {route,view,$,$$,esc} = A;

if (!document.querySelector('link[href*="css/drill.css"]')){ const l=document.createElement("link"); l.rel="stylesheet"; l.href="css/drill.css"; document.head.appendChild(l); }
if (!document.getElementById("pp-style")){
  const s=document.createElement("style"); s.id="pp-style";
  s.textContent=`
.pp-wrap{padding-bottom:110px}
.pp-card{padding:14px;border-radius:var(--r-lg);border:1px solid var(--stroke);border-left:5px solid var(--accent);background:var(--surface-hi);color:var(--ink);margin-bottom:10px;overflow-wrap:anywhere}
.pp-head{display:flex;gap:10px;align-items:flex-start;justify-content:space-between}
.pp-head>div{min-width:0}
.pp-p{font-size:20px;font-weight:800}
.pp-vi{font-size:14.5px;color:var(--ink2);margin-top:2px}
.pp-tag{display:inline-block;margin-top:6px;font-size:11.5px;font-weight:700;color:var(--ink2);border:1px solid var(--stroke);border-radius:999px;padding:2px 9px}
.pp-ex{flex:1;font-size:15px;line-height:1.45}
.pp-row{margin:10px 0;padding-top:10px;border-top:1px dashed var(--stroke)}
.pp-ex small{display:block;margin-top:3px;font-size:13.5px;color:var(--ink2)}
.pp-wrap mark{background:color-mix(in oklab,var(--accent) 24%,transparent);color:var(--ink);font-weight:800;border-radius:6px;padding:0 3px}
.pp-say{flex:0 0 auto;width:44px;height:44px;border-radius:50%;border:1px solid var(--stroke);background:var(--surface-hi);color:var(--ink);cursor:pointer;font-size:17px;line-height:1}
.pp-main{font-size:21px;line-height:1.5;font-weight:700;overflow-wrap:anywhere}
.pp-hint{margin-top:8px;font-size:14.5px;color:var(--ink2)}
.pp-fb{margin-top:12px;padding:14px;border-radius:var(--r-lg);border:1px solid var(--stroke);border-left:5px solid var(--good);background:var(--surface-hi);color:var(--ink);font-size:14.5px;line-height:1.5;overflow-wrap:anywhere}
.pp-fb.bad{border-left-color:var(--bad)}
#ppNext{scroll-margin-bottom:120px}
.pp-fb .pp-head{margin-top:8px}
.pp-miss{display:grid;gap:8px;margin:14px 0;text-align:left}
.pp-miss>div{padding:10px 12px;border-radius:var(--r-md);border:1px solid var(--stroke);background:var(--surface-hi);color:var(--ink);overflow-wrap:anywhere}
.pp-miss>div>span{display:block;font-size:13.5px;color:var(--ink2);margin-bottom:6px}
`;
  document.head.appendChild(s);
}

const N=12, TITLE="Cụm động từ theo chủ đề", BASE="/practice/phrasal";
const RAW={
daily:{e:"☀️",name:"Sinh hoạt hằng ngày",d:`
wake up|thức giấc, tỉnh dậy|I usually [wake up] before my alarm goes off.|Tôi thường tỉnh giấc trước khi chuông báo thức reo.|i|in,off|give up/look up
get up|ra khỏi giường|It's hard to [get up] on cold mornings.|Những buổi sáng lạnh thật khó chui ra khỏi giường.|i|by,over|get over/get on
put on|mặc vào, đeo vào|[Put on] a jacket before you go outside.|Mặc áo khoác vào trước khi ra ngoài nhé.|s|off,up|Put off/Put away
doze off|ngủ gật, thiếp đi|I sometimes [doze off] on the bus home.|Đôi khi tôi ngủ gật trên xe buýt về nhà.|i|up,on|get off/drop out
turn on|bật (đèn, máy)|Can you [turn on] the light, please? It's dark in here.|Bạn bật đèn giúp được không? Trong này tối quá.|s|in,at|turn off/turn down
turn off|tắt (đèn, máy)|Don't forget to [turn off] the stove before you leave.|Đừng quên tắt bếp trước khi đi nhé.|s|out of,away from|turn on/turn up
eat out|đi ăn ngoài|We're too tired to cook, so let's [eat out] tonight.|Mệt quá không nấu nổi, tối nay mình ra ngoài ăn đi.|i|off,over|eat up/stay in
work out|tập thể dục, tập gym|I [work out] at the gym three times a week.|Tôi đi tập ở phòng gym ba lần một tuần.|i|off,up|work from/give out
tidy up|dọn dẹp cho gọn|Please [tidy up] your room before the guests arrive.|Con dọn phòng cho gọn trước khi khách đến nhé.|s|on,off|give up/turn up
throw away|vứt bỏ|I always [throw away] food that has gone bad.|Đồ ăn đã hỏng là tôi vứt đi ngay.|s|up,on|put away/give back
chill out|thư giãn, xả hơi|On Sundays I just [chill out] at home with a good book.|Chủ nhật tôi chỉ ở nhà thư giãn với một cuốn sách hay.|i|up,off|check out/work out
stay up|thức khuya|I shouldn't [stay up] so late on work nights.|Tối trước ngày đi làm tôi không nên thức khuya như vậy.|i|in,on|stay in/get up
`},
work:{e:"💼",name:"Công việc văn phòng",d:`
carry out|tiến hành, thực hiện|We will [carry out] a customer survey next month.|Tháng tới chúng tôi sẽ tiến hành khảo sát khách hàng.|s|away,off|carry away/look out
hand in|nộp (cho cấp trên, thầy cô)|Please [hand in] your report by Friday.|Vui lòng nộp báo cáo trước thứ Sáu.|s|on,at|hand out/give up
set up|sắp xếp, tổ chức (cuộc họp)|Can you [set up] a meeting with the design team?|Bạn sắp xếp một cuộc họp với nhóm thiết kế được không?|s|on,by|set off/put up
fill in|điền (biểu mẫu)|New staff need to [fill in] this form.|Nhân viên mới cần điền vào mẫu này.|s|off,over|fall in/give up
take on|nhận thêm (việc, trách nhiệm)|I can't [take on] any more work this week.|Tuần này tôi không thể nhận thêm việc nữa.|s|off,in|take off/put down
put off|hoãn lại|They decided to [put off] the meeting until Monday.|Họ quyết định hoãn cuộc họp đến thứ Hai.|s|on,by|put on/take off
go over|xem lại, rà soát|Let's [go over] the figures before we send them.|Mình rà lại số liệu trước khi gửi đi nhé.|n|off,out|go off/get over
draw up|soạn thảo (hợp đồng, kế hoạch)|Our lawyer will [draw up] the contract.|Luật sư của chúng tôi sẽ soạn hợp đồng.|s|off,over|draw back/dress up
catch up on|làm bù, giải quyết việc còn tồn|I came in early to [catch up on] my emails.|Tôi đến sớm để xử lý nốt email còn tồn.|n|out of,away from|look up to/run out of
wrap up|kết thúc, chốt lại|Let's [wrap up] the meeting; it's almost noon.|Mình kết thúc cuộc họp thôi, gần trưa rồi.|s|on,in|warm up/bring up
take over|tiếp quản|Mai will [take over] my duties while I'm on leave.|Mai sẽ đảm nhận công việc của tôi khi tôi nghỉ phép.|s|away,down|take after/hand in
step down|từ chức, rời vị trí|The director plans to [step down] at the end of the year.|Giám đốc dự định rời vị trí vào cuối năm.|i|off,out|sit down/fall down
`},
phone:{e:"📞",name:"Điện thoại và cuộc gọi",d:`
call back|gọi lại|I'm in a meeting now. Can I [call back] later?|Tôi đang họp. Tôi gọi lại sau được không?|s|off,over|call off/come back
call up|gọi điện cho (ai)|I'm going to [call up] an old friend tonight.|Tối nay tôi sẽ gọi điện cho một người bạn cũ.|s|off,out|look after/give up
hang up|cúp máy|Please don't [hang up]; I haven't finished yet.|Đừng cúp máy, tôi chưa nói xong.|i|out,over|hang out/stand up
pick up|nhấc máy|I called twice, but he didn't [pick up].|Tôi gọi hai lần nhưng anh ấy không bắt máy.|i|in,out|pick out/speak up
hold on|chờ máy, đợi một chút|Could you [hold on] for a moment while I check?|Bạn vui lòng giữ máy một lát để tôi kiểm tra nhé?|i|in,by|hold back/carry out
put through|nối máy cho|One moment, I'll [put] you [through] to the sales team.|Xin chờ một chút, tôi sẽ nối máy cho bạn tới bộ phận bán hàng.|s|over to,up with|put … off/put … away
get through|gọi được, liên lạc được|I tried the hotline all morning but couldn't [get through].|Tôi gọi tổng đài cả buổi sáng mà không được.|i|over,up|get over/get by
cut off|làm ngắt cuộc gọi giữa chừng|Sorry, we got [cut off] while you were speaking.|Xin lỗi, lúc bạn đang nói thì cuộc gọi bị ngắt.|s|out of,down|put off/paid off
break up|(sóng) chập chờn, ngắt quãng|You're [breaking up]; I can't hear you clearly.|Tiếng bạn bị ngắt quãng, tôi nghe không rõ.|i|in,on|hanging up/speaking up
speak up|nói to lên|Could you [speak up]? It's very noisy here.|Bạn nói to hơn được không? Ở đây ồn quá.|i|out of,off|hang up/stay up
get back to|phản hồi lại sau|I'll check and [get back to] you this afternoon.|Tôi sẽ kiểm tra rồi phản hồi bạn trong chiều nay.|n|up to,on with|get on with/look up to
top up|nạp thêm tiền điện thoại|I need to [top up] my phone before the trip.|Tôi cần nạp thêm tiền điện thoại trước chuyến đi.|s|in,out|fill in/turn off
`},
travel:{e:"✈️",name:"Du lịch",d:`
set off|khởi hành, lên đường|We [set off] at six to avoid the traffic.|Chúng tôi lên đường lúc sáu giờ để tránh kẹt xe.|i|in,by|set up/put off
check in|làm thủ tục vào (khách sạn, chuyến bay)|You can [check in] online before your flight.|Bạn có thể làm thủ tục trực tuyến trước chuyến bay.|i|on,at|stay up/fill in
check out|trả phòng|We have to [check out] before noon.|Chúng tôi phải trả phòng trước 12 giờ trưa.|i|off,away|work out/turn out
take off|(máy bay) cất cánh|Our plane will [take off] in twenty minutes.|Máy bay của chúng ta sẽ cất cánh sau 20 phút nữa.|i|on,over|take over/get on
get on|lên (xe buýt, tàu, máy bay)|We need to [get on] the train now.|Mình phải lên tàu ngay thôi.|n|at,up|get over/get by
get off|xuống (xe buýt, tàu)|[Get off] the bus at the next stop.|Bạn xuống xe buýt ở trạm kế tiếp nhé.|n|down,out|Get over/Get by
drop off|chở đến rồi cho xuống|Can you [drop off] my parents at the airport?|Bạn chở bố mẹ tôi ra sân bay được không?|s|over,out|drop out/see through
see off|tiễn|My whole family came to [see] me [off].|Cả nhà tôi đến tiễn tôi.|s|away,up|see … through/turn … down
look around|đi một vòng tham quan|We have two hours to [look around] the old town.|Chúng ta có hai tiếng để dạo quanh khu phố cổ.|n|after,into|look after/look into
stop over|quá cảnh, dừng chân giữa đường|We'll [stop over] in Singapore for one night.|Chúng tôi sẽ dừng chân ở Singapore một đêm.|i|up,out|take over/set off
get away|đi nghỉ đâu đó, đổi gió|I just want to [get away] for a few days.|Tôi chỉ muốn đi đâu đó vài hôm cho khuây khỏa.|i|by,on|get by/get up
hold up|làm chậm trễ|Heavy rain may [hold up] our flight.|Mưa lớn có thể làm chuyến bay của chúng ta bị trễ.|s|on,in|speed up/take off
`},
love:{e:"💞",name:"Các mối quan hệ",d:`
get along with|hòa hợp với|I [get along with] all my coworkers.|Tôi hòa hợp với tất cả đồng nghiệp.|n|up to,out of|get away with/put up with
fall out with|cãi nhau, giận nhau với|I don't want to [fall out with] my best friend over money.|Tôi không muốn vì tiền mà cãi nhau với bạn thân.|n|in with,off with|catch up with/come up with
make up|làm hòa|They argued last night, but they'll soon [make up].|Tối qua họ cãi nhau, nhưng rồi sẽ sớm làm hòa thôi.|i|off,over|give up/break down
split up|chia tay|They decided to [split up] after five years together.|Họ quyết định chia tay sau năm năm bên nhau.|i|in,on|grow up/stay up
ask out|rủ đi hẹn hò|He is too shy to [ask] her [out].|Anh ấy quá nhút nhát, không dám rủ cô ấy đi hẹn hò.|s|off,up|ask … for/let … down
go out with|hẹn hò với|She started to [go out with] a guy from her class.|Cô ấy bắt đầu hẹn hò với một anh chàng cùng lớp.|n|off with,over to|run out of/do away with
look after|chăm sóc|My grandparents [look after] the kids while we work.|Ông bà trông bọn trẻ khi chúng tôi đi làm.|n|over,up|look for/look into
look up to|kính trọng, ngưỡng mộ|I have always [looked up to] my older sister.|Tôi luôn ngưỡng mộ chị gái mình.|n|down on,out for|looked down on/looked out for
look down on|coi thường|We shouldn't [look down on] people because of their jobs.|Chúng ta không nên coi thường người khác vì nghề nghiệp của họ.|n|up to,out for|look up to/look out for
let down|làm (ai) thất vọng|I promised to help, and I won't [let] you [down].|Tôi đã hứa giúp và tôi sẽ không làm bạn thất vọng.|s|off,out|let … in/let … out
take after|giống (bố mẹ, người thân)|You really [take after] your mother; you have the same smile.|Bạn giống mẹ thật đấy, nụ cười y hệt.|n|over,off|take over/look after
bring up|nuôi dạy|It isn't easy to [bring up] three children.|Nuôi dạy ba đứa con không hề dễ.|s|on,out|grow up/break up
`},
solve:{e:"🧩",name:"Vấn đề và giải pháp",d:`
figure out|tìm ra, hiểu ra|I can't [figure out] why the app keeps crashing.|Tôi không tìm ra vì sao ứng dụng cứ bị văng.|s|off,in|give up/fill out
sort out|giải quyết cho ổn thỏa|Don't worry, we'll [sort out] the problem today.|Đừng lo, hôm nay chúng tôi sẽ giải quyết xong vấn đề.|s|off,in|sell out/set off
deal with|đối phó, ứng phó với|Our team has to [deal with] many complaints.|Nhóm chúng tôi phải xử lý rất nhiều khiếu nại.|n|off,up|do without/agree with
come up with|nghĩ ra (ý tưởng, giải pháp)|We need to [come up with] a better plan.|Chúng ta cần nghĩ ra một kế hoạch tốt hơn.|n|down with,out of|catch up with/put up with
run into|gặp phải (khó khăn)|If you [run into] any problems, just ask me.|Nếu gặp vấn đề gì, cứ hỏi tôi nhé.|n|onto,up|run over/run after
give up|bỏ cuộc|The puzzle was hard, but she didn't [give up].|Câu đố khó, nhưng cô ấy không bỏ cuộc.|i|off,on|give back/get up
break down|bị hỏng, chết máy|I'm late because my motorbike [broke down] on the way.|Tôi đến muộn vì xe máy bị hỏng giữa đường.|i|off,up|broke up/broke in
look into|điều tra, xem xét|The manager promised to [look into] the complaint.|Quản lý hứa sẽ xem xét khiếu nại đó.|n|after,for|look out/look for
point out|chỉ ra|Thank you for taking the time to [point out] the mistake.|Cảm ơn bạn đã dành thời gian chỉ ra lỗi sai.|s|off,in|put out/make up
rule out|loại trừ (khả năng)|The police can't [rule out] any possibility yet.|Cảnh sát chưa thể loại trừ khả năng nào.|s|off,away|run out/work out
get over|vượt qua (cú sốc, bệnh)|It took him months to [get over] the failure.|Anh ấy mất nhiều tháng mới vượt qua được thất bại đó.|n|off,by|get on/take over
put up with|chịu đựng|I can't [put up with] this noise any longer.|Tôi không thể chịu nổi tiếng ồn này thêm nữa.|n|off with,on with|come up with/keep up with
`},
money:{e:"🛍️",name:"Mua sắm và tiền bạc",d:`
try on|mặc thử, mang thử|Can I [try on] these shoes?|Tôi mang thử đôi giày này được không?|s|in,at|turn on/take off
shop around|tham khảo giá nhiều nơi|You should [shop around] before buying a camera.|Bạn nên tham khảo giá nhiều nơi trước khi mua máy ảnh.|i|after,into|show off/sell out
pick out|chọn ra|Help me [pick out] a gift for my dad.|Giúp tôi chọn một món quà cho bố với.|s|off,in|pick on/sell off
take back|đem trả lại cửa hàng|The shirt was too small, so I had to [take] it [back].|Áo chật quá nên tôi phải đem trả lại.|s|after,over|take … off/put … on
sell out|bán hết sạch|Concert tickets usually [sell out] within an hour.|Vé hòa nhạc thường bán hết trong vòng một tiếng.|i|on,away|show up/give back
run out of|hết, cạn|We've [run out of] milk, so I'll buy some.|Nhà mình hết sữa rồi, để tôi đi mua.|n|off with,away from|run into/come up with
save up|dành dụm|I'm trying to [save up] for a new laptop.|Tôi đang cố dành dụm để mua máy tính xách tay mới.|s|off,out|pay off/give up
pay back|trả lại tiền (đã mượn)|I'll [pay back] the money next week.|Tuần sau tôi sẽ trả lại số tiền đó.|s|away,on|pay for/give up
pay off|trả hết (nợ)|It took us ten years to [pay off] the loan.|Chúng tôi mất mười năm mới trả hết khoản vay.|s|out of,away from|pay for/put off
cut back on|cắt giảm|We need to [cut back on] eating out.|Chúng ta cần bớt đi ăn ngoài.|n|off with,out of|catch up on/look back on
splash out on|chi mạnh tay cho|She decided to [splash out on] a designer bag.|Cô ấy quyết định chi mạnh tay mua một chiếc túi hàng hiệu.|n|off at,in with|run out of/cut back on
come to|tổng cộng là|Your total will [come to] two hundred thousand dong.|Tổng tiền của bạn là hai trăm nghìn đồng.|n|at,for|add to/get to
`},
study:{e:"📚",name:"Học tập",d:`
look up|tra cứu|I [look up] new words in an online dictionary.|Tôi tra từ mới trong từ điển trực tuyến.|s|after,into|look after/look into
write down|ghi lại, chép xuống|[Write down] the answer in your notebook.|Hãy ghi câu trả lời vào vở.|s|off,over|Turn down/Let down
hand out|phát (tài liệu)|The teacher will [hand out] the test papers now.|Bây giờ giáo viên sẽ phát đề kiểm tra.|s|off,away|hand in/hang out
read up on|đọc để tìm hiểu kỹ về|I want to [read up on] Japan before my trip.|Tôi muốn đọc tìm hiểu về Nhật Bản trước chuyến đi.|n|off at,out of|catch up with/sign up for
brush up on|ôn lại, trau dồi lại|I need to [brush up on] my English before the interview.|Tôi cần ôn lại tiếng Anh trước buổi phỏng vấn.|n|off at,out of|drop out of/run out of
keep up with|theo kịp|He speaks so fast that I can't [keep up with] him.|Anh ấy nói nhanh quá, tôi không theo kịp.|n|off with,in with|put up with/come up with
catch up with|đuổi kịp, học bù cho bằng|I studied all weekend to [catch up with] my classmates.|Tôi học cả cuối tuần để đuổi kịp các bạn trong lớp.|n|off with,in with|run out of/put up with
fall behind|bị tụt lại|If you miss too many classes, you'll [fall behind].|Nếu nghỉ học quá nhiều, bạn sẽ bị tụt lại.|i|below,under|fall asleep/stay up
drop out of|bỏ học giữa chừng|He had to [drop out of] college to support his family.|Anh ấy phải bỏ đại học giữa chừng để phụ giúp gia đình.|n|off at,away with|look out of/run out of
sign up for|đăng ký (khóa học)|I'm going to [sign up for] a cooking class.|Tôi sẽ đăng ký một lớp nấu ăn.|n|off at,on with|stand up for/fill up with
cross out|gạch bỏ|[Cross out] the wrong answer and write the correct one.|Gạch bỏ đáp án sai rồi viết đáp án đúng.|s|off with,away|Look after/Hand out
take in|tiếp thu, hiểu được|There was too much information to [take in] at once.|Quá nhiều thông tin, không thể tiếp thu hết một lúc.|s|at,by|take off/give in
`}
};
const SEP={s:"Tách được",n:"Không tách được",i:"Không tách (không có tân ngữ)"};

/* ---- phân tích dữ liệu ---- */
const KEYS=Object.keys(RAW), G={};
KEYS.forEach(k=>{ const r=RAW[k];
  G[k]={e:r.e,name:r.name,items:r.d.trim().split("\n").map(l=>{ const [p,vi,raw,exvi,sep,pd,gd]=l.split("|");
    const [verb,...rest]=p.split(" ");
    return {p,vi,raw,exvi,sep,verb,part:rest.join(" "),ex:raw.replace(/[\[\]]/g,""),
      ans:(raw.match(/\[[^\]]*\]/g)||[]).map(s=>s.slice(1,-1)).join(" … "),pd:pd.split(","),gd:gd.split("/")}; })};
});

/* ---- dựng câu hỏi ---- */
function mk(t,x,pool){
  if(t==="part") return {t,x,label:"Chọn tiểu từ đúng",ans:x.part,opts:A.shuffle([x.part,...x.pd])};
  if(t==="mean") return {t,x,label:"Ghép nghĩa",ans:x.vi,opts:A.shuffle([x.vi,...A.shuffle(pool.filter(o=>o!==x)).slice(0,2).map(o=>o.vi)])};
  return {t,x,label:"Điền vào câu",ans:x.ans,opts:A.shuffle([x.ans,...x.gd])};
}
function makeRound(k){
  const pool=G[k].items, types=A.shuffle(Array.from({length:N},(_,i)=>["part","mean","gap"][i%3]));
  return A.shuffle(pool.slice()).slice(0,N).map((x,i)=>mk(types[i],x,pool));
}

/* ---- giao diện ---- */
const best=k=>(A.state.flags.phrasal||{})[k];
const hl=x=>esc(x.raw).replace(/\[/g,"<mark>").replace(/\]/g,"</mark>");
const gapHtml=x=>esc(x.raw).replace(/\[[^\]]*\]/g,"_____");
const sayBtn=(text,label)=>`<button class="pp-say" data-say="${esc(text)}" aria-label="${label}">🔊</button>`;
const exBlock=x=>`<div class="pp-head"><div class="pp-ex">${hl(x)}<small>${esc(x.exvi)}</small></div>${sayBtn(x.ex,"Nghe câu ví dụ")}</div>`;
const inDeck=x=>!!(A.state.cards&&A.state.cards[x.p.toLowerCase()]);
function addSrs(x){
  if(!(A.SRS&&typeof A.SRS.add==="function")) return false;
  const k=x.p.toLowerCase(), e={w:x.p,ipa:"",vi:x.vi,ex:x.ex,exvi:x.exvi,e:"",src:TITLE};
  A.state.vdict=A.state.vdict||{}; if(!A.state.vdict[k]) A.state.vdict[k]=e;
  if(A.DICT && !A.DICT[k]) A.DICT[k]=e;
  return A.SRS.add(x.p,"Cụm từ",false);
}

route(/^\/practice\/phrasal$/, ()=>{
  const v=view(), total=KEYS.reduce((n,k)=>n+G[k].items.length,0);
  v.innerHTML=`<div class="pp-wrap">${A.backLink("/train","Luyện tập")}<div class="eyebrow">Phrasal verbs</div><h1 class="display">${TITLE}</h1>
    <p class="sub">${total} cụm động từ chia theo ${KEYS.length} chủ đề. Học thẻ trước, rồi làm ${N} câu: chọn tiểu từ, ghép nghĩa và điền vào câu.</p>
    <div class="dr-list">${KEYS.map(k=>{ const g=G[k], b=best(k); return `<a class="dr-row" href="#${BASE}/${k}"><span class="e">${g.e}</span><span class="t"><b>${esc(g.name)}</b><span>${g.items.length} cụm động từ</span></span><span class="dr-best ${b==null?"none":""}">${b==null?"Chưa làm":"Tốt nhất "+b+"/"+N}</span></a>`; }).join("")}</div></div>`;
});

route(new RegExp("^"+BASE+"/("+KEYS.join("|")+")$"), k=>{
  const v=view(), g=G[k], b=best(k);
  v.innerHTML=`<div class="pp-wrap">${A.backLink(BASE,"Chủ đề")}<div class="eyebrow">${g.e} ${g.items.length} cụm động từ</div><h1 class="display">${esc(g.name)}</h1>
    <p class="sub">"Tách được" nghĩa là tân ngữ có thể đứng giữa động từ và tiểu từ; nếu tân ngữ là đại từ (it, them…) thì bắt buộc đứng giữa.</p>
    <div class="dr-acts" style="margin:0 0 14px"><button class="btn primary" data-go>Luyện ${N} câu${b==null?"":" · Tốt nhất "+b+"/"+N}</button></div>
    ${g.items.map((x,i)=>`<div class="pp-card"><div class="pp-head"><div><div class="pp-p">${esc(x.p)}</div><div class="pp-vi">${esc(x.vi)}</div><span class="pp-tag">${SEP[x.sep]}</span></div>${sayBtn(x.p,"Nghe cụm từ")}</div>
      <div class="pp-row">${exBlock(x)}</div><button class="btn sm ghost" data-add="${i}">${inDeck(x)?"✓ Đã có trong ôn tập":"+ Thêm vào ôn tập"}</button></div>`).join("")}
    <div class="dr-acts"><button class="btn primary" data-go>Bắt đầu luyện tập</button></div></div>`;
  $$("[data-go]",v).forEach(el=>el.onclick=()=>quiz(k));
  $$("[data-add]",v).forEach(el=>el.onclick=()=>{ const added=addSrs(g.items[+el.dataset.add]); A.save(); el.textContent="✓ Đã có trong ôn tập"; A.toast(added?"Đã thêm vào ôn tập":"Cụm này đã có trong ôn tập"); });
});

function quiz(k){
  const v=view(), hash=location.hash, qs=makeRound(k); let i=0, score=0; const missed=[];
  const back=()=>A.backLink(BASE+"/"+k,"Thoát");
  const show=()=>{
    const c=qs[i], x=c.x; let locked=false;
    const main = c.t==="part" ? `<div class="dr-word">${esc(x.verb)} _____</div><div class="pp-hint">${esc(x.vi)}</div>`
      : c.t==="mean" ? `<div class="dr-word">${esc(x.p)}</div>`
      : `<div class="pp-main">${gapHtml(x)}</div><div class="pp-hint">${esc(x.exvi)}</div>`;
    v.innerHTML=`<div class="pp-wrap">${back()}<div class="dr-top"><div class="dr-bar"><i style="width:${(i+1)/qs.length*100}%"></i></div><div class="dr-n">${i+1}/${qs.length}</div></div>
      <div class="dr-q"><div class="dr-mode">${c.label}</div>${main}</div>
      <div class="dr-opts">${c.opts.map(o=>`<button class="opt" data-o="${esc(o)}">${esc(o)}</button>`).join("")}</div><div id="ppFb"></div></div>`;
    window.scrollTo(0,0);
    $$(".opt",v).forEach(b=>b.onclick=()=>{
      if(locked) return; locked=true;
      const ok=b.dataset.o===c.ans, last=i>=qs.length-1;
      $$(".opt",v).forEach(o=>{ o.disabled=true; if(o.dataset.o===c.ans) o.classList.add("right"); });
      if(ok) score++; else { b.classList.add("wrong"); missed.push(x); }
      try{ Fun.sfx(ok?"right":"wrong"); }catch(e){}
      $("#ppFb",v).innerHTML=`<div class="pp-fb ${ok?"":"bad"}">${ok?"Chính xác!":"Chưa đúng."} <b>${esc(x.p)}</b> = ${esc(x.vi)} · ${SEP[x.sep]}${exBlock(x)}</div>
        <div class="dr-acts"><button class="btn primary" id="ppNext">${last?"Xem kết quả":"Câu tiếp"}</button></div>`;
      const next=$("#ppNext",v); next.onclick=()=>{ if(last) end(); else { i++; show(); } };
      next.scrollIntoView({block:"nearest",behavior:"smooth"});
      const n=i; A.later(()=>{ if(location.hash===hash && i===n && window.Speech) Speech.speak(x.ex); },250);
    });
  };
  const end=()=>{
    const f=A.state.flags; f.phrasal=f.phrasal||{}; const prev=f.phrasal[k], isBest=prev==null||score>prev; if(isBest) f.phrasal[k]=score;
    const xp=5+score, great=score>=10, fine=score>=7; A.addXP(xp); A.save();
    if(great){ try{ A.confetti(); Fun.sfx("level"); }catch(e){} }
    const msg=score===qs.length?"Trọn điểm, quá đỉnh!":great?"Rất tốt!":fine?"Khá ổn, thêm một lượt nữa nhé.":"Chưa chắc lắm, ôn lại các cụm bên dưới nhé.";
    v.innerHTML=`<div class="pp-wrap">${A.backLink(BASE,"Chủ đề")}<div class="dr-end"><div class="dr-big">${great?"🎉":fine?"👍":"💪"}</div><div class="dr-score">${score}/${qs.length}</div><p class="sub">${msg}${isBest&&prev!=null?" Kỷ lục mới!":""}</p><p class="muted small">+${xp} XP</p>
      ${missed.length?`<h3 style="text-align:left;margin:18px 0 0">Cụm cần ôn (${missed.length})</h3><div class="pp-miss">${missed.map(m=>`<div><b>${esc(m.p)}</b><span>${esc(m.vi)} · ${SEP[m.sep]}</span>${exBlock(m)}</div>`).join("")}</div>`:`<p class="muted">Không sai câu nào.</p>`}
      <div class="dr-acts">${missed.length?`<button class="btn primary" id="ppAdd">Thêm cụm sai vào ôn tập</button>`:""}<button class="btn" id="ppAgain">Làm lượt nữa</button><a class="btn" href="#${BASE}/${k}">Xem lại thẻ học</a><a class="btn ghost" href="#${BASE}">Chọn chủ đề khác</a></div></div></div>`;
    window.scrollTo(0,0);
    const add=$("#ppAdd",v); if(add) add.onclick=()=>{ let n=0; missed.forEach(m=>{ if(addSrs(m)) n++; }); A.save(); add.disabled=true; add.textContent=n?`Đã thêm ${n} cụm`:"Đã có trong ôn tập"; };
    $("#ppAgain",v).onclick=()=>quiz(k);
  };
  show();
}
window.PhrasalTopics={groups:G,makeRound};
})();
