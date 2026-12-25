/* Cacao English — Mẫu câu công sở: nghe, chọn, nói.
   10 tình huống, mỗi tình huống 8 mẫu câu và một lượt luyện 10 câu (4 nghe, 3 chọn câu hợp cảnh, 3 nói theo).
   Mẫu câu:   [tiếng Anh, nghĩa tiếng Việt, sắc thái c|n|f]
   Chọn câu:  Q(ngữ cảnh, [ĐÚNG, sai, sai], giải thích)  (app tự xáo thứ tự) */
(function(){
const A = window.App; if (!A) return;
const {route,view,$,$$,esc} = A;
if (!document.querySelector('link[href*="css/drill.css"]')){ const l=document.createElement("link"); l.rel="stylesheet"; l.href="css/drill.css"; document.head.appendChild(l); }
if (!document.getElementById("wp-css")){ const s=document.createElement("style"); s.id="wp-css"; s.textContent=`
.wp{padding-bottom:110px}
#wpNx{scroll-margin-bottom:120px}
.wp-card{padding:6px 16px;border-radius:var(--r-lg);border:1px solid var(--stroke);background:var(--surface-hi);margin:12px 0}
.wp-ex{display:flex;gap:10px;align-items:flex-start;padding:12px 0;border-top:1px solid var(--stroke);text-align:left}
.wp-ex:first-child{border-top:0}
.wp-ex .btn{flex:0 0 auto;min-width:44px;min-height:44px}
.wp-ex div{min-width:0;overflow-wrap:anywhere}.wp-ex b{display:block;font-weight:600;line-height:1.4}.wp-ex span{font-size:13px;color:var(--ink3)}
.wp-tone{display:inline-block;margin-left:6px;padding:1px 8px;border-radius:99px;border:1px solid var(--stroke);font-size:11.5px;font-style:normal;font-weight:700;color:var(--ink2);white-space:nowrap}
.wp-tone.c{background:color-mix(in oklab,var(--good) 16%,transparent)}.wp-tone.f{background:color-mix(in oklab,var(--accent) 18%,transparent)}
.wp-q{font-size:18px;font-weight:700;line-height:1.5}
.wp-say{font-size:22px;font-weight:700;line-height:1.45;overflow-wrap:anywhere}
.wp-sub{margin-top:6px;font-size:14px;color:var(--ink3)}
.wp-row{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:12px}
.wp-row .btn{min-height:44px}
.wp-mic.rec{background:var(--bad);color:#fff}
.wp-heard{margin-top:10px;text-align:center;line-height:1.7;overflow-wrap:anywhere}
.wp-heard .ok{color:var(--good);font-weight:700}.wp-heard .bad{color:var(--bad);font-weight:700;text-decoration:underline}
.wp-why{margin-top:14px;padding:14px 16px;border-radius:var(--r-md);border:1px solid var(--stroke);border-left:4px solid var(--accent);background:var(--surface-hi);line-height:1.5}
.wp-why b.ok{color:var(--good)}.wp-why b.no{color:var(--bad)}
.wp-why .wp-ex{border:0;padding:10px 0 0}
`; document.head.appendChild(s); }

const Q = (c,o,why) => ({c,o,why});
const TONE = {c:"Thân mật", n:"Trung tính", f:"Trang trọng"};

const UNITS = [
{id:"greet", e:"👋", name:"Chào đồng nghiệp mới", sub:"Giới thiệu bản thân, chào mừng, mời hỏi thêm",
 p:[["Hi, I'm Linh. I don't think we've met.","Chào bạn, mình là Linh. Hình như mình chưa gặp nhau.","n"],
  ["Welcome to the team!","Chào mừng bạn vào nhóm!","n"],
  ["It's great to have you on board.","Rất vui vì có bạn về cùng làm.","n"],
  ["Which team are you joining?","Bạn về nhóm nào vậy?","n"],
  ["How's your first week going?","Tuần đầu của bạn thế nào rồi?","c"],
  ["Let me show you around.","Để mình dẫn bạn đi một vòng nhé.","c"],
  ["Give me a shout if you need anything.","Cần gì cứ gọi mình nhé.","c"],
  ["It's a pleasure to meet you.","Rất hân hạnh được gặp anh/chị.","f"]],
 q:[Q("Một bạn mới vừa đến ngồi bàn cạnh bạn. Hai người chưa gặp nhau lần nào.",["Hi, I'm Linh. I don't think we've met.","Who are you and why are you here?","See you later, then."],"Tự giới thiệu trước là cách bắt chuyện thân thiện, lịch sự."),
  Q("Bạn muốn đề nghị dẫn người mới đi xem văn phòng.",["Let me show you around.","Let me show you out.","You should look around by yourself."],"show someone around là dẫn đi xem xung quanh; show someone out là tiễn ra cửa."),
  Q("Giám đốc đối tác lần đầu đến công ty. Bạn được giới thiệu với họ.",["It's a pleasure to meet you.","Hey, what's up?","Oh, it's you."],"Gặp khách cấp cao lần đầu nên dùng câu trang trọng."),
  Q("Đồng nghiệp mới làm được vài ngày. Bạn muốn hỏi thăm.",["How's your first week going?","Why are you still here?","How was your last job interview?"],"Hỏi thăm tuần đầu là câu mở chuyện tự nhiên, không tọc mạch.")]},
{id:"help", e:"🙋", name:"Nhờ giúp đỡ", sub:"Hỏi nhờ sao cho dễ được giúp",
 p:[["Could you give me a hand with this?","Bạn giúp mình việc này một tay được không?","n"],
  ["Do you have a minute?","Bạn rảnh một chút không?","n"],
  ["Can I pick your brain for a second?","Mình hỏi ý bạn một chút được không?","c"],
  ["I'm a bit stuck on this report.","Mình đang hơi bí với bản báo cáo này.","c"],
  ["Would you mind taking a look at this?","Bạn xem giúp mình cái này được không?","n"],
  ["Could you walk me through the process?","Bạn hướng dẫn mình từng bước quy trình được không?","n"],
  ["I'd really appreciate your help with this.","Nếu được anh/chị giúp việc này thì tôi cảm ơn nhiều.","f"],
  ["No rush, whenever you get a chance.","Không gấp đâu, khi nào tiện bạn xem giúp nhé.","c"]],
 q:[Q("Đồng nghiệp đang làm việc. Bạn muốn hỏi xem họ có chút thời gian không.",["Do you have a minute?","Stop what you're doing.","Do you have the time?"],"Do you have the time? nghĩa là hỏi giờ."),
  Q("Bạn chưa biết quy trình hoàn tiền và muốn được hướng dẫn từng bước.",["Could you walk me through the process?","Could you walk me to the station?","You must do the process for me."],"walk someone through là giải thích lần lượt từng bước."),
  Q("Việc bạn nhờ không gấp và bạn không muốn gây áp lực.",["No rush, whenever you get a chance.","I need it right now.","Why haven't you done it yet?"],"No rush cho người kia biết họ có thể làm khi rảnh."),
  Q("Bạn viết cho trưởng phòng khác, người bạn ít làm việc cùng, để nhờ hỗ trợ.",["I'd really appreciate your help with this.","Hey, help me out, yeah?","You have to help me with this."],"Với người ít quen hoặc cấp cao hơn, câu I'd really appreciate… vừa lịch sự vừa rõ ý.")]},
{id:"update", e:"📊", name:"Báo cáo tiến độ", sub:"Việc đã xong, đang làm, đang vướng",
 p:[["Just a quick update on the project.","Mình cập nhật nhanh về dự án nhé.","n"],
  ["We're on track to finish by Friday.","Chúng ta đang đúng tiến độ để xong trước thứ Sáu.","n"],
  ["I've finished the first draft.","Mình xong bản nháp đầu tiên rồi.","n"],
  ["I'm still waiting to hear back from the supplier.","Mình vẫn đang chờ nhà cung cấp phản hồi.","n"],
  ["We've run into a small problem.","Bên mình gặp một trục trặc nhỏ.","n"],
  ["I'll keep you posted.","Có gì mới mình báo bạn nhé.","c"],
  ["We're a little behind schedule.","Chúng ta đang hơi chậm tiến độ.","n"],
  ["Please find below a summary of our progress.","Dưới đây là phần tóm tắt tiến độ của chúng tôi.","f"]],
 q:[Q("Dự án đang đúng kế hoạch, bạn báo với sếp trong cuộc họp.",["We're on track to finish by Friday.","We're going to miss Friday by a week.","We haven't even started yet."],"on track nghĩa là đúng tiến độ."),
  Q("Bạn chưa nhận được phản hồi từ nhà cung cấp.",["I'm still waiting to hear back from the supplier.","I'm not going to reply to the supplier.","The supplier is still waiting for me to hear."],"hear back from someone là nhận được phản hồi từ ai."),
  Q("Sếp nhờ bạn theo dõi và báo lại khi có tin mới.",["I'll keep you posted.","I'll post you a letter.","Keep yourself updated."],"keep someone posted là liên tục báo tin cho ai."),
  Q("Bạn gửi email báo cáo cho khách hàng và muốn dẫn vào phần tóm tắt bên dưới.",["Please find below a summary of our progress.","Here's the stuff, check it out.","Look down and you'll see it."],"Email cho khách nên dùng câu trang trọng Please find below…")]},
{id:"extension", e:"⏳", name:"Xin lùi hạn", sub:"Nói sớm, nêu lý do, đề xuất hạn mới",
 p:[["Would it be possible to extend the deadline?","Có thể lùi hạn được không ạ?","f"],
  ["Could I have until Monday to finish it?","Cho mình đến thứ Hai để làm xong được không?","n"],
  ["I'm afraid I won't be able to make Friday.","E là mình không kịp hạn thứ Sáu.","n"],
  ["I need a bit more time to check the figures.","Mình cần thêm chút thời gian để rà lại số liệu.","n"],
  ["Would two extra days work for you?","Thêm hai ngày nữa thì bạn thấy được không?","n"],
  ["I can send you a draft by tomorrow.","Mai mình gửi trước bản nháp cho bạn được.","n"],
  ["Any chance we could push it back a day?","Lùi lại một ngày được không nhỉ?","c"],
  ["Thank you for being flexible.","Cảm ơn bạn đã linh động.","n"]],
 q:[Q("Bạn cần xin khách hàng lùi hạn bằng cách lịch sự nhất.",["Would it be possible to extend the deadline?","Give me more time.","The deadline is too bad, change it."],"Would it be possible to…? là cách hỏi mềm và trang trọng."),
  Q("Bạn biết mình sẽ không kịp thứ Sáu và muốn báo sớm.",["I'm afraid I won't be able to make Friday.","I'm afraid of Friday.","I can't make Friday's coffee."],"make + mốc thời gian nghĩa là kịp hạn đó; I'm afraid ở đây nghĩa là “e là”."),
  Q("Chưa gửi được bản cuối, bạn đề nghị gửi trước một phần để sếp yên tâm.",["I can send you a draft by tomorrow.","You can wait until whenever.","I might send something someday."],"Đưa ra mốc cụ thể giúp người kia yên tâm hơn."),
  Q("Đồng nghiệp thân, bạn muốn hỏi nhẹ nhàng xem có lùi được một ngày không.",["Any chance we could push it back a day?","Any chance we could bring it forward a week?","I hereby request a formal postponement."],"push something back là lùi lịch. Câu quá trang trọng nghe xa cách giữa đồng nghiệp thân.")]},
{id:"disagree", e:"🤔", name:"Phản đối lịch sự", sub:"Ghi nhận trước, nêu ý khác sau",
 p:[["I see your point, but I'm not sure that will work.","Mình hiểu ý bạn, nhưng không chắc cách đó ổn.","n"],
  ["I'm not so sure about that.","Chỗ đó mình chưa chắc lắm.","c"],
  ["Can I offer a different view?","Mình nêu một góc nhìn khác được không?","n"],
  ["I see it a bit differently.","Mình thì nhìn hơi khác một chút.","n"],
  ["That's a fair point, but what about the cost?","Ý đó hợp lý, nhưng còn chi phí thì sao?","n"],
  ["I have some concerns about the timeline.","Mình hơi lo về mốc thời gian.","n"],
  ["With respect, I would suggest another approach.","Xin phép được đề xuất một hướng khác.","f"],
  ["Could we look at this from another angle?","Mình thử nhìn vấn đề này từ góc khác được không?","n"]],
 q:[Q("Đồng nghiệp đề xuất một kế hoạch mà bạn thấy khó khả thi.",["I see your point, but I'm not sure that will work.","That's a silly idea.","You're totally wrong."],"Ghi nhận ý người khác trước rồi mới nêu băn khoăn."),
  Q("Ý tưởng nghe hay nhưng bạn lo tốn kém.",["That's a fair point, but what about the cost?","Who cares about your point?","That's fair, so let's spend everything."],"That's a fair point, but… công nhận ý kiến rồi đặt câu hỏi."),
  Q("Bạn thấy lịch đưa ra quá gấp và muốn nói trong cuộc họp.",["I have some concerns about the timeline.","I have no interest in your timeline.","Your timeline is a joke."],"have concerns about là cách nói lo ngại chuyên nghiệp."),
  Q("Họp với ban giám đốc, bạn muốn đề xuất hướng khác một cách trang trọng.",["With respect, I would suggest another approach.","Nope, let's do it my way.","Seriously? That again?"],"With respect… giữ sự tôn trọng khi không đồng ý.")]},
{id:"suggest", e:"💡", name:"Đề xuất ý kiến", sub:"Gợi ý mà không áp đặt",
 p:[["How about we try a smaller test first?","Hay mình thử nghiệm quy mô nhỏ trước nhé?","n"],
  ["Why don't we ask the sales team?","Sao mình không hỏi nhóm sales nhỉ?","c"],
  ["Maybe we could move the meeting to Thursday.","Hay mình dời họp sang thứ Năm.","n"],
  ["Have you thought about using a shared file?","Bạn đã tính đến chuyện dùng file chung chưa?","n"],
  ["It might be worth checking with finance.","Có lẽ nên hỏi lại bên tài chính.","n"],
  ["I'd like to propose a different schedule.","Tôi xin đề xuất một lịch trình khác.","f"],
  ["What if we split the work?","Hay mình chia việc ra?","c"],
  ["Just a thought, but we could start earlier.","Mình gợi ý thôi nhé, có thể bắt đầu sớm hơn.","c"]],
 q:[Q("Bạn muốn đề xuất chạy thử quy mô nhỏ trước khi làm lớn.",["How about we try a smaller test first?","Let's skip testing altogether.","Testing is a waste of time."],"How about we + động từ nguyên mẫu dùng để gợi ý."),
  Q("Việc nhiều quá, bạn gợi ý đồng nghiệp chia ra cùng làm.",["What if we split the work?","What if you do all the work?","Why did we split up?"],"What if we…? là lời gợi ý thân thiện."),
  Q("Bạn nghĩ nên hỏi phòng tài chính trước khi quyết, nhưng không muốn áp đặt.",["It might be worth checking with finance.","Finance must be checked, obviously.","It's worthless to check with finance."],"It might be worth + V-ing là gợi ý nhẹ nhàng."),
  Q("Trong buổi họp với đối tác, bạn chính thức đề xuất lịch khác.",["I'd like to propose a different schedule.","Your schedule's no good, mate.","Gimme another date."],"I'd like to propose… hợp với bối cảnh trang trọng.")]},
{id:"apology", e:"🙏", name:"Xin lỗi vì sai sót", sub:"Nhận lỗi, sửa lỗi, tránh lặp lại",
 p:[["Sorry, that was my mistake.","Xin lỗi, đó là lỗi của mình.","n"],
  ["I'm really sorry for the confusion.","Mình rất xin lỗi vì đã gây nhầm lẫn.","n"],
  ["My bad, I'll fix it now.","Lỗi mình, mình sửa ngay đây.","c"],
  ["I sent you the wrong file by mistake.","Mình gửi nhầm file cho bạn.","n"],
  ["I'll make sure it doesn't happen again.","Mình sẽ để ý để không bị lại.","n"],
  ["Please accept our apologies for the delay.","Chúng tôi xin lỗi vì sự chậm trễ.","f"],
  ["I should have double-checked the numbers.","Đúng ra mình phải kiểm tra lại số liệu.","n"],
  ["Thanks for pointing that out.","Cảm ơn bạn đã chỉ ra.","n"]],
 q:[Q("Công ty giao hàng trễ. Bạn viết email xin lỗi khách.",["Please accept our apologies for the delay.","My bad about the delay, guys.","Delays happen, so don't worry about us."],"Thư gửi khách cần lời xin lỗi trang trọng."),
  Q("Đồng nghiệp phát hiện một lỗi trong bảng tính của bạn.",["Thanks for pointing that out.","Why are you checking my work?","That's not my problem."],"Cảm ơn người chỉ ra lỗi thể hiện tinh thần cầu thị."),
  Q("Bạn vừa đính kèm nhầm tệp trong email.",["I sent you the wrong file by mistake.","I sent you the wrong file on purpose.","You opened the wrong file again."],"by mistake là do nhầm; on purpose là cố ý."),
  Q("Sau khi xin lỗi sếp, bạn muốn cam đoan không tái diễn.",["I'll make sure it doesn't happen again.","I'm sure it will happen again.","Make sure you don't notice next time."],"I'll make sure… cho thấy bạn chịu trách nhiệm.")]},
{id:"call", e:"📞", name:"Kết thúc cuộc gọi", sub:"Chốt việc, cảm ơn, chào tạm biệt",
 p:[["I think that covers everything.","Mình nghĩ vậy là đủ các ý rồi.","n"],
  ["Let's wrap up here.","Mình chốt ở đây nhé.","c"],
  ["Just to recap, I'll send the quote today.","Tóm lại, hôm nay mình sẽ gửi báo giá.","n"],
  ["Is there anything else you'd like to discuss?","Anh/chị còn muốn trao đổi gì thêm không?","f"],
  ["I'll follow up with an email.","Mình sẽ gửi email tiếp sau nhé.","n"],
  ["I have to jump to another call.","Mình phải sang cuộc gọi khác rồi.","c"],
  ["Thanks for your time today.","Cảm ơn bạn đã dành thời gian hôm nay.","n"],
  ["Talk to you soon.","Hẹn sớm nói chuyện lại nhé.","c"]],
 q:[Q("Các mục đã bàn xong, bạn muốn báo hiệu kết thúc cuộc gọi.",["I think that covers everything.","I'm hanging up now.","I think you should stop talking."],"that covers everything nghĩa là đã bàn đủ."),
  Q("Trước khi cúp máy, bạn muốn nhắc lại việc mình sẽ làm.",["Just to recap, I'll send the quote today.","Just to repeat, you talk too much.","Just to recap, you never sent the quote."],"Just to recap dùng để tóm tắt lại các việc đã thống nhất."),
  Q("Bạn sắp có cuộc gọi khác và cần xin phép dừng.",["I have to jump to another call.","I have to jump on your call.","Another call is more important than you."],"jump to another call là chuyển sang cuộc gọi khác."),
  Q("Gần cuối cuộc gọi với khách hàng quan trọng, bạn hỏi xem họ còn gì cần bàn.",["Is there anything else you'd like to discuss?","Are we done or what?","You don't have more questions, do you?"],"Câu hỏi mở và trang trọng để khách thoải mái nêu thêm.")]},
{id:"lunch", e:"🍜", name:"Tán gẫu giờ ăn trưa", sub:"Đồ ăn, cuối tuần, chuyện ngoài lề",
 p:[["Do you mind if I join you?","Mình ngồi cùng được không?","n"],
  ["That smells amazing. What is it?","Thơm quá. Món gì vậy?","c"],
  ["Have you tried the new noodle place?","Bạn ăn thử quán mì mới chưa?","c"],
  ["Any plans for the weekend?","Cuối tuần có dự định gì không?","c"],
  ["How was your weekend?","Cuối tuần của bạn thế nào?","n"],
  ["What do you like to do in your free time?","Lúc rảnh bạn thích làm gì?","n"],
  ["I'm going to grab a coffee. Want one?","Mình đi mua cà phê đây. Bạn uống không?","c"],
  ["It was nice chatting with you.","Nói chuyện với bạn vui quá.","n"]],
 q:[Q("Bạn thấy đồng nghiệp ngồi ăn một mình và muốn ngồi cùng.",["Do you mind if I join you?","Move over, I'm sitting here.","Do you mind if you leave?"],"Do you mind if I…? là cách xin phép lịch sự."),
  Q("Hôm nay là thứ Sáu, bạn hỏi thăm kế hoạch cuối tuần.",["Any plans for the weekend?","How was your weekend?","Why don't you work this weekend?"],"Any plans…? hỏi về việc sắp tới; How was…? hỏi việc đã qua."),
  Q("Bạn đi mua cà phê và muốn hỏi đồng nghiệp có uống không.",["I'm going to grab a coffee. Want one?","I'm going to grab your coffee.","Go and get me a coffee."],"Want one? là lời mời ngắn gọn, thân mật."),
  Q("Hết giờ nghỉ, bạn chào người vừa nói chuyện.",["It was nice chatting with you.","Finally, that's over.","Please stop talking to me now."],"Câu này khép lại cuộc trò chuyện một cách ấm áp.")]},
{id:"clarify", e:"🔍", name:"Hỏi lại cho rõ", sub:"Chưa nghe rõ, chưa hiểu, xác nhận lại",
 p:[["Sorry, could you say that again?","Xin lỗi, bạn nói lại được không?","n"],
  ["What do you mean by that?","Ý bạn là sao?","n"],
  ["Could you give me an example?","Bạn cho mình một ví dụ được không?","n"],
  ["Just to make sure I understand, you need it today?","Để mình chắc là hiểu đúng: bạn cần nó trong hôm nay à?","n"],
  ["Would you mind clarifying the last point?","Anh/chị làm rõ giúp ý cuối được không ạ?","f"],
  ["Sorry, you lost me there.","Xin lỗi, đến đoạn đó mình chưa theo kịp.","c"],
  ["Could you speak up a little?","Bạn nói to hơn một chút được không?","n"],
  ["So, if I've got this right, we start Monday?","Vậy nếu mình hiểu đúng thì thứ Hai bắt đầu hả?","c"]],
 q:[Q("Đường truyền kém, bạn không nghe được câu vừa rồi.",["Sorry, could you say that again?","Say what you want.","Could you say something else?"],"Đây là cách nhờ nhắc lại lịch sự và phổ biến nhất."),
  Q("Người kia nói nhỏ quá.",["Could you speak up a little?","Could you shut up a little?","Could you type a bit more quietly?"],"speak up là nói to hơn."),
  Q("Trong họp với khách, bạn muốn họ giải thích rõ ý cuối.",["Would you mind clarifying the last point?","Your last point made no sense.","Huh? What?"],"Would you mind + V-ing là lời đề nghị trang trọng."),
  Q("Sếp giao việc, bạn muốn xác nhận lại hạn là hôm nay.",["Just to make sure I understand, you need it today?","Make sure you understand, I need it today.","You can't possibly need it today."],"Nhắc lại ý mình hiểu để tránh làm sai.")]}
];

const BASE = "/practice/work";
const SPEAK_PASS = 70;
const chip = t => `<i class="wp-tone ${t}">${TONE[t]}</i>`;
const say = t => `<button class="btn icon sm" type="button" data-say="${esc(t)}" aria-label="Nghe">${A.ic("speaker")}</button>`;
const card = ([en,vi,t]) => `<div class="wp-ex">${say(en)}<div><b>${esc(en)}</b><span>${esc(vi)}</span>${chip(t)}</div></div>`;
const best = id => ((A.state.flags.work||{})[id]);
const hasSR = () => !!(window.Speech && Speech.srOK);
const sfx = n => { try{ Fun.sfx(n); }catch(e){} };
const speak = (t,slow) => { try{ Speech.speak(t,{slow:!!slow}); }catch(e){} };

/* 10 câu: 4 nghe, 3 chọn câu hợp cảnh, 3 nói theo; xen kẽ để không lặp một dạng liên tục */
function buildRound(u){
  const p = A.shuffle(u.p.slice());
  const listen = p.slice(0,4).map(x=>({t:"listen", x, opts:A.shuffle([x, ...A.shuffle(u.p.filter(y=>y!==x)).slice(0,3)])}));
  const speaking = p.slice(4,7).map(x=>({t:"speak", x}));
  const reply = A.shuffle(u.q.slice()).slice(0,3).map(x=>({t:"reply", x, opts:A.shuffle(x.o.slice())}));
  const out = [];
  for (let k=0;k<4;k++) for (const list of [listen,reply,speaking]) if (list[k]) out.push(list[k]);
  return out;
}

route(/^\/practice\/work$/, ()=>{
  const v=view();
  const done=UNITS.filter(u=>best(u.id)!=null).length;
  v.innerHTML=`<div class="wp">${A.backLink("/train","Luyện tập")}<div class="eyebrow">Nghe, chọn, nói</div><h1 class="display">Mẫu câu công sở</h1><p class="sub">10 tình huống hay gặp ở chỗ làm. Mỗi tình huống có 8 mẫu câu và một lượt luyện 10 câu. Bạn đã luyện ${done}/${UNITS.length} tình huống.</p>
    <div class="dr-list">${UNITS.map(u=>{ const b=best(u.id); return `<a class="dr-row" href="#${BASE}/${u.id}"><span class="e">${u.e}</span><span class="t"><b>${esc(u.name)}</b><span>${esc(u.sub)}</span></span><span class="dr-best ${b==null?"none":""}">${b==null?"Chưa làm":"Tốt nhất "+b+"/10"}</span></a>`; }).join("")}</div></div>`;
});

route(/^\/practice\/work\/(\w+)$/, id=>{
  const v=view(); const u=UNITS.find(x=>x.id===id);
  if(!u){ v.innerHTML=`${A.backLink(BASE,"Mẫu câu công sở")}<p class="sub">Không tìm thấy tình huống này.</p>`; return; }
  const back=A.backLink(BASE,"Mẫu câu công sở");
  const top=()=>window.scrollTo({top:0,behavior:"instant"});
  const gen=A._gen; const gone=()=>A._gen!==gen;
  let mic=null, step=0;   // step: đổi mỗi khi sang màn khác, để bỏ qua kết quả micro đến muộn
  const stopMic=()=>{ step++; const h=mic; mic=null; if(h){ try{ h.stop(); }catch(e){} } };
  const leave=()=>{ stopMic(); removeEventListener("hashchange",leave); };
  addEventListener("hashchange",leave);

  const lesson=()=>{
    stopMic();
    v.innerHTML=`<div class="wp">${back}<div class="eyebrow">Mẫu câu</div><h1 class="display">${esc(u.name)}</h1><p class="sub">Bấm loa để nghe, đọc theo vài lần rồi vào luyện.</p>
      <div class="wp-card">${u.p.map(card).join("")}</div>
      <div class="dr-acts"><button class="btn primary lg" id="wpGo" type="button">Luyện 10 câu</button></div></div>`;
    $("#wpGo",v).onclick=quiz;
  };

  const quiz=()=>{
    const qs=buildRound(u); let i=0, score=0; const missed=[];
    const show=()=>{
      stopMic();
      const it=qs[i], my=step; let body;
      if(it.t==="listen"){
        const noTTS=!(window.Speech && Speech.ttsOK);
        body=`<div class="dr-q"><div class="dr-mode">Nghe rồi chọn câu bạn nghe được</div><button class="dr-ear" id="wpPlay" type="button" aria-label="Nghe">🔊</button>
          <div class="wp-row"><button class="btn sm" id="wpSlow" type="button">🐢 Nghe chậm</button></div>${noTTS?`<div class="wp-sub">Nếu máy không phát được tiếng, chọn câu có nghĩa: ${esc(it.x[1])}</div>`:""}</div>
          <div class="dr-opts">${it.opts.map((o,k)=>`<button class="opt" type="button" data-k="${k}">${esc(o[0])}</button>`).join("")}</div>`;
      } else if(it.t==="reply"){
        body=`<div class="dr-q"><div class="dr-mode">Chọn câu hợp nhất với tình huống</div><div class="wp-q">${esc(it.x.c)}</div></div>
          <div class="dr-opts">${it.opts.map((o,k)=>`<button class="opt" type="button" data-k="${k}">${esc(o)}</button>`).join("")}</div>`;
      } else {
        body=`<div class="dr-q"><div class="dr-mode">Nói theo</div><div class="wp-say">${esc(it.x[0])}</div><div class="wp-sub">${esc(it.x[1])} ${chip(it.x[2])}</div>
          <div class="wp-row"><button class="btn sm" id="wpPlay" type="button">🔊 Nghe mẫu</button><button class="btn sm" id="wpSlow" type="button">🐢 Nghe chậm</button></div></div>
          <div id="wpAct"></div><div class="wp-heard" id="wpHeard" aria-live="polite"></div>`;
      }
      v.innerHTML=`<div class="wp">${back}<div class="dr-top"><div class="dr-bar"><i style="width:${i/qs.length*100}%"></i></div><div class="dr-n">${i+1}/${qs.length}</div></div>${body}<div id="wpFb" aria-live="polite"></div></div>`;
      top();

      const nextBtn=()=>`<div class="dr-acts"><button class="btn primary" id="wpNx" type="button">${i+1<qs.length?"Câu tiếp":"Xem kết quả"}</button></div>`;
      const go=()=>{ i++; i<qs.length?show():end(); };
      const bindNext=()=>{ const nx=$("#wpNx",v); nx.onclick=go; nx.scrollIntoView({behavior:"smooth",block:"nearest"}); };

      if(it.t!=="reply"){
        $("#wpPlay",v).onclick=()=>{ stopListening(); speak(it.x[0]); };
        $("#wpSlow",v).onclick=()=>{ stopListening(); speak(it.x[0],true); };
      }
      if(it.t==="listen") A.later(()=>{ if(!gone() && step===my) speak(it.x[0]); },300);

      if(it.t!=="speak"){
        $$(".opt",v).forEach(b=>b.onclick=()=>{
          const k=+b.dataset.k;
          const right=it.t==="listen"?it.opts.indexOf(it.x):it.opts.indexOf(it.x.o[0]);
          const ok=k===right;
          $$(".opt",v).forEach((o,j)=>{ o.disabled=true; if(j===right) o.classList.add("right"); });
          if(!ok) b.classList.add("wrong");
          const en=it.t==="listen"?it.x[0]:it.x.o[0];
          const found=u.p.find(p=>p[0]===en);
          const note=it.t==="listen"?`${esc(it.x[1])} ${chip(it.x[2])}`:`${esc(it.x.why)}`;
          if(ok) score++; else missed.push({en, vi:it.t==="listen"?it.x[1]:it.x.why, yours:"Bạn chọn: "+(it.t==="listen"?it.opts[k][0]:it.opts[k])});
          sfx(ok?"right":"wrong");
          $("#wpFb",v).innerHTML=`<div class="wp-why"><b class="${ok?"ok":"no"}">${ok?"Đúng rồi!":"Chưa đúng."}</b><div>${note}</div><div class="wp-ex">${say(en)}<div><b>${esc(en)}</b>${it.t==="reply"&&found?`<span>${esc(found[1])}</span>${chip(found[2])}`:""}</div></div></div>${nextBtn()}`;
          bindNext();
        });
        return;
      }

      /* ---------- nói theo ---------- */
      const act=$("#wpAct",v), heard=$("#wpHeard",v);
      let top1=null, settled=false;
      const settle=(ok,yours)=>{
        if(settled) return; settled=true;
        if(ok) score++; else missed.push({en:it.x[0], vi:it.x[1], yours});
      };
      const selfCheck=note=>{
        stopMic();
        act.innerHTML=`${note?`<p class="small muted" style="text-align:center">${note}</p>`:""}<p class="wp-sub" style="text-align:center">Đọc to câu trên, nghe lại mẫu để so rồi tự chấm.</p>
          <div class="dr-acts"><button class="btn primary" id="wpYes" type="button">Mình nói ổn</button><button class="btn" id="wpNo" type="button">Cần luyện thêm</button></div>`;
        $("#wpYes",act).onclick=()=>{ settle(true); sfx("right"); go(); };
        $("#wpNo",act).onclick=()=>{ settle(false,"Bạn tự đánh giá là cần luyện thêm."); go(); };
      };
      if(!hasSR()){ selfCheck("Trình duyệt này chưa nhận dạng được giọng nói."); return; }

      const drawMic=()=>{
        act.innerHTML=`<div class="wp-row"><button class="btn primary lg wp-mic" id="wpRec" type="button">🎙️ ${top1==null?"Nói":"Nói lại"}</button>${top1==null?`<button class="btn sm ghost" id="wpSelf" type="button">Không dùng micro, tự chấm</button>`:""}</div>`;
        const self=$("#wpSelf",act); if(self) self.onclick=()=>{ heard.innerHTML=""; selfCheck(); };
        $("#wpRec",act).onclick=listen;
      };
      const listen=async()=>{
        if(mic){ try{ mic.stop(); }catch(e){} return; }
        const b=$("#wpRec",act); try{ Speech.stop(); }catch(e){}
        let h=null; try{ h=Speech.listen({}); }catch(e){}
        if(!h){ selfCheck("Chưa mở được micro."); return; }
        mic=h; const turn=step;
        b.classList.add("rec"); b.textContent="⏺ Đang nghe… (bấm để dừng)";
        A.later(()=>{ if(mic===h){ try{ h.stop(); }catch(e){} } }, Math.max(5000, it.x[0].split(" ").length*800));
        let r=null; try{ r=await h.promise; }catch(e){}
        if(gone() || step!==turn) return;
        mic=null;
        if(r && /not-allowed|service-not-allowed|audio-capture|network|language-not-supported/.test(r.error||"") && !(r.alts||[]).length){ selfCheck("Micro hoặc dịch vụ nhận dạng giọng nói đang không dùng được."); return; }
        let sc=null; try{ sc=Speech.score(it.x[0], r||{alts:[]}); }catch(e){}
        if(!sc || !sc.heard){ drawMic(); heard.innerHTML=`<span class="small muted">Chưa nghe rõ. Bạn thử nói lại nhé.</span>`; return; }
        const first=top1==null; top1=Math.max(top1||0, sc.total);
        const ok=top1>=SPEAK_PASS; if(first||ok) sfx(ok?"right":"wrong");
        drawMic();
        heard.innerHTML=`<div>${sc.perWord.map(w=>`<span class="${w.s==="ok"?"ok":"bad"}">${esc(w.w)}</span>`).join(" ")}</div><div class="small muted">Máy nghe được: ${esc(sc.heard)}</div>`;
        $("#wpFb",v).innerHTML=`<div class="wp-why"><b class="${sc.total>=SPEAK_PASS?"ok":"no"}">${sc.total}/100</b> · ${sc.total>=SPEAK_PASS?"Nghe rõ rồi đấy!":ok?"Lần trước đã đạt, câu này vẫn được tính.":`Cần từ ${SPEAK_PASS} điểm. Nghe chậm rồi nói lại nhé.`}</div>${nextBtn()}`;
        bindNext();
        $("#wpNx",v).onclick=()=>{ settle(top1>=SPEAK_PASS,`Điểm nói: ${top1}/100`); go(); };
      };
      drawMic();
    };
    /* bấm nghe mẫu thì tắt micro trước, để máy không thu cả tiếng mẫu */
    function stopListening(){
      if(!mic) return; stopMic();
      const b=$("#wpRec",v); if(b){ b.classList.remove("rec"); b.textContent="🎙️ Nói"; }
    }

    const end=()=>{
      stopMic();
      const f=A.state.flags; f.work=f.work||{}; const prev=f.work[u.id]; const isBest=prev==null||score>prev; if(isBest) f.work[u.id]=score;
      const n=qs.length, xp=5+score;
      A.addXP(xp); A.save();
      if(score>=n*.8){ try{ A.confetti(); Fun.sfx("level"); }catch(e){} }
      const msg=score===n?"Trọn điểm, quá đỉnh!":score>=n*.8?"Rất tốt!":score>=n*.5?"Khá ổn, làm thêm một lượt nữa nhé.":"Chưa chắc lắm, nghe lại các mẫu câu rồi thử lại nhé.";
      const next=UNITS[UNITS.indexOf(u)+1];
      const review=missed.map(m=>`<div class="wp-ex">${say(m.en)}<div><b>${esc(m.en)}</b><span>${esc(m.vi)}</span><br><span>${esc(m.yours)}</span></div></div>`).join("");
      v.innerHTML=`<div class="wp">${back}<div class="dr-end"><div class="dr-big">${score>=n*.8?"🎉":score>=n*.5?"👍":"💪"}</div><div class="dr-score">${score}/${n}</div><p class="sub">${msg}${isBest&&prev!=null?" Kỷ lục mới của tình huống này.":""}</p><p class="muted small">+${xp} XP</p>
        ${missed.length?`<h3 style="text-align:left;margin:18px 0 0">Câu cần xem lại (${missed.length})</h3><div class="wp-card">${review}</div>`:`<p class="muted">Không sai câu nào.</p>`}
        <div class="dr-acts">${next?`<a class="btn primary" href="#${BASE}/${next.id}">Tình huống tiếp: ${esc(next.name)}</a>`:""}<button class="btn" id="wpAgain" type="button">Luyện lại</button><button class="btn" id="wpRead" type="button">Xem lại mẫu câu</button><a class="btn" href="#${BASE}">Chọn tình huống khác</a></div></div></div>`;
      top();
      $("#wpAgain",v).onclick=quiz;
      $("#wpRead",v).onclick=()=>{ lesson(); top(); };
    };
    show();
  };
  lesson();
});
})();
