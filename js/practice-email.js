/* Cacao English — Luyện viết email công việc (B1–B2).
   8 bài, mỗi bài một thẻ mẹo, 6 mẫu câu và 10 câu luyện (4 chọn, 3 sắp xếp, 3 điền chỗ trống).
   Mẫu câu:  [tiếng Anh, nghĩa tiếng Việt, sắc thái c|n|f]
   P(ngữ cảnh, [ĐÚNG, sai, sai], giải thích)          chọn câu chuyên nghiệp nhất (app tự xáo)
   O(ngữ cảnh, [các dòng theo ĐÚNG thứ tự], giải thích) sắp xếp email
   G(email có ___, [ĐÚNG, sai, sai], giải thích)        điền chỗ trống */
(function(){
const A = window.App; if (!A) return;
const {route,view,$,$$,esc} = A;
if (!document.querySelector('link[href*="css/drill.css"]')){ const l=document.createElement("link"); l.rel="stylesheet"; l.href="css/drill.css"; document.head.appendChild(l); }
if (!document.getElementById("em-css")){ const s=document.createElement("style"); s.id="em-css"; s.textContent=`
.em{padding-bottom:110px}
#emNx{scroll-margin-bottom:120px}
.em-card{padding:6px 16px;border-radius:var(--r-lg);border:1px solid var(--stroke);background:var(--surface-hi);margin:12px 0}
.em-card ul{margin:0;padding:10px 0 10px 18px;display:grid;gap:6px;line-height:1.5}
.em-ex{display:flex;gap:10px;align-items:flex-start;padding:12px 0;border-top:1px solid var(--stroke);text-align:left}
.em-ex:first-child{border-top:0}
.em-ex .btn{flex:0 0 auto;min-width:44px;min-height:44px}
.em-ex div{min-width:0;overflow-wrap:anywhere}.em-ex b{display:block;font-weight:600;line-height:1.4}.em-ex span{font-size:13px;color:var(--ink3)}
.em-tone{display:inline-block;margin-left:6px;padding:1px 8px;border-radius:99px;border:1px solid var(--stroke);font-size:11.5px;font-style:normal;font-weight:700;color:var(--ink2);white-space:nowrap}
.em-tone.c{background:color-mix(in oklab,var(--good) 16%,transparent)}.em-tone.f{background:color-mix(in oklab,var(--accent) 18%,transparent)}
.em-q{font-size:17px;font-weight:700;line-height:1.5;overflow-wrap:anywhere}
.em-mail{margin:0 0 14px;padding:14px 16px;border-radius:var(--r-md);border:1px solid var(--stroke);background:var(--surface-hi);line-height:1.7;white-space:pre-line;overflow-wrap:anywhere}
.em-gap{display:inline-block;min-width:64px;padding:0 6px;border-bottom:2px dashed var(--accent);font-weight:700;text-align:center}
.em-line{display:grid;gap:8px;align-content:start;min-height:120px;margin-bottom:12px;padding:10px;border-radius:var(--r-md);border:2px dashed var(--stroke)}
.em-line.right{border-style:solid;border-color:var(--good);background:color-mix(in oklab,var(--good) 14%,transparent)}
.em-line.wrong{border-style:solid;border-color:var(--bad);background:color-mix(in oklab,var(--bad) 12%,transparent)}
.em-pool{display:grid;gap:8px}
.em-tile{font:inherit;font-size:15px;line-height:1.45;text-align:left;color:var(--ink);min-height:44px;padding:8px 14px;border-radius:12px;border:1px solid var(--stroke);background:var(--surface-hi);box-shadow:0 2px 0 var(--stroke);cursor:pointer;overflow-wrap:anywhere}
.em-line .em-tile{border-color:var(--accent)}
.em-tile:disabled{cursor:default;opacity:1;color:var(--ink)}
.em-why{margin-top:14px;padding:14px 16px;border-radius:var(--r-md);border:1px solid var(--stroke);border-left:4px solid var(--accent);background:var(--surface-hi);line-height:1.5;overflow-wrap:anywhere}
.em-why b.ok{color:var(--good)}.em-why b.no{color:var(--bad)}
.em-model{margin-top:8px;white-space:pre-line;font-weight:600}
`; document.head.appendChild(s); }

const P = (c,o,why) => ({t:"pick",c,o,why});
const O = (c,l,why) => ({t:"order",c,l,why});
const G = (m,o,why) => ({t:"gap",m,o,why});
const TONE = {c:"Thân mật", n:"Trung tính", f:"Trang trọng"};

const UNITS = [
{id:"subject", e:"🏷️", name:"Dòng tiêu đề", sub:"Ngắn, cụ thể, nhìn là biết cần làm gì",
 tips:["Nêu <b>chủ đề + việc cần làm + mốc thời gian</b> nếu có.","Tránh tiêu đề mơ hồ như “Hello”, “Question”, “Important”.","Không viết hoa toàn bộ và không dùng nhiều dấu chấm than."],
 p:[["Meeting request: Q3 budget review","Đề nghị họp: rà soát ngân sách quý 3","n"],["Action required: Sign the contract by Friday","Cần xử lý: ký hợp đồng trước thứ Sáu","f"],["Quick question about the new schedule","Hỏi nhanh về lịch mới","c"],["Follow-up: Our call on Tuesday","Trao đổi tiếp sau cuộc gọi hôm thứ Ba","n"],["Updated: Training agenda for 12 May","Bản cập nhật: chương trình đào tạo ngày 12/5","n"],["For your approval: Marketing plan","Trình duyệt: kế hoạch marketing","f"]],
 q:[
 P("Bạn cần sếp duyệt ngân sách sự kiện trước thứ Năm. Chọn tiêu đề tốt nhất.",["Approval needed by Thursday: Event budget","PLEASE REPLY NOW!!!","Some money things"],"Tiêu đề tốt cho biết việc cần làm, hạn và chủ đề."),
 P("Bạn gửi biên bản cuộc họp ngày 3/6 với nhóm dự án Orion.",["Minutes: Orion project meeting, 3 June","Here you go","About the thing we did"],"Ghi rõ loại tài liệu, dự án và ngày để sau này dễ tìm lại."),
 P("Buổi họp thứ Tư dời từ 10 giờ sang 2 giờ chiều.",["New time: Wednesday meeting now at 2 p.m.","Change!!!","I have something to tell you"],"Đưa thông tin mới ngay trên tiêu đề để người nhận không bỏ lỡ."),
 P("Bạn gửi hoá đơn số 2041 cho công ty Bluepine.",["Invoice 2041 for Bluepine Ltd","Money","Please look at my attachment, thank you very much"],"Số hoá đơn và tên khách giúp phòng kế toán tra cứu nhanh."),
 O("Sắp xếp email đề nghị họp.",["Subject: Meeting request: Website redesign","Dear Ms. Carter,","I would like to arrange a meeting about the website redesign.","Would Monday at 10 a.m. suit you?","Kind regards, Minh"],"Thứ tự: tiêu đề, lời chào, mục đích, đề xuất cụ thể, lời kết."),
 O("Sắp xếp email gửi bản kế hoạch để duyệt.",["Subject: For your approval: Spring campaign plan","Hi David,","I've attached the plan for the spring campaign.","Could you approve it by Friday?","Many thanks, Lan"],"Giới thiệu tệp đính kèm trước, rồi mới nhờ duyệt “it”."),
 O("Sắp xếp email báo đổi phòng.",["Subject: Room change: Tuesday's workshop","Hello everyone,","Tuesday's workshop has moved to Room 5.","However, the time remains the same.","Best, Hana"],"Báo thay đổi chính trước, sau đó mới nói phần giữ nguyên."),
 G("Subject: ___ required: Submit your timesheet by 5 p.m.",["Action","Act","Active"],"Cụm cố định là “Action required”: người nhận cần làm gì đó."),
 G("Subject: ___: Our meeting last Thursday\n\nHi Tom,\nThank you for your time. As promised, here are the next steps.",["Follow-up","Follow","Following up to"],"“Follow-up” là danh từ, dùng cho email trao đổi tiếp sau cuộc gặp."),
 G("Subject: Request ___ a quotation: 50 office chairs",["for","of","to"],"Ta nói “a request for something”.")]},

{id:"greeting", e:"👋", name:"Lời chào và mở đầu", sub:"Chào đúng mức, vào việc gọn",
 tips:["Chưa quen hoặc trang trọng: <b>Dear Mr./Ms. + họ</b>. Đồng nghiệp: <b>Hi + tên</b>.","Không biết tên người nhận: <b>Dear Sir or Madam</b> hoặc <b>Dear Hiring Manager</b> (khi xin việc).","Câu mở đầu nên nói lý do viết: <b>I'm writing to…</b>"],
 p:[["Dear Ms. Bennett,","Kính gửi bà Bennett,","f"],["Hi Sam,","Chào Sam,","c"],["I hope you're doing well.","Chúc anh/chị mọi việc tốt đẹp.","n"],["I'm writing to ask about your services.","Tôi viết thư để hỏi về dịch vụ của quý công ty.","f"],["Thank you for your email.","Cảm ơn email của anh/chị.","n"],["It was great to meet you last week.","Rất vui được gặp bạn tuần trước.","n"]],
 q:[
 P("Lần đầu viết cho khách hàng tên Laura Hughes.",["Dear Ms. Hughes,","Hey Laura!","Dear Ms. Laura,"],"Ms. đi với họ (Hughes), không đi với tên. “Hey” quá suồng sã cho lần đầu."),
 P("Bạn nộp hồ sơ nhưng không biết tên người tuyển dụng.",["Dear Hiring Manager,","Hello there,","Dear Mr. Manager,"],"“Dear Hiring Manager” vừa lịch sự vừa đúng người nhận. “Mr. Manager” là sai."),
 P("Câu mở đầu nào phù hợp khi viết cho một công ty chưa từng liên hệ?",["I'm writing to enquire about your catering services.","I want to know about your food stuff.","So, tell me about your catering."],"“I'm writing to enquire about…” là câu mở trang trọng, rõ mục đích."),
 P("Đối tác vừa gửi báo giá, bạn trả lời.",["Thank you for sending the quotation.","Got it.","I have received your thing."],"Cảm ơn và nhắc đúng tài liệu cho thấy bạn đã đọc đúng email."),
 O("Sắp xếp phần mở đầu email hỏi về khoá đào tạo.",["Dear Sir or Madam,","I'm writing to ask about your Excel training course.","In particular, I'd like to know the price for a group of ten.","I look forward to hearing from you.","Yours faithfully, Tran Thu Ha"],"Hỏi chung trước, “In particular” đi sau. Theo lối Anh, “Dear Sir or Madam” đi với “Yours faithfully”."),
 O("Sắp xếp email gửi người bạn vừa gặp ở hội chợ thương mại.",["Hi Daniel,","It was great to meet you at the trade show yesterday.","During our chat, you asked about our delivery times.","They are usually three to five working days.","Best regards, Phuong"],"Nhắc lần gặp, nhắc câu hỏi, rồi trả lời. “They” chỉ “delivery times”."),
 O("Sắp xếp email trả lời khách.",["Dear Mr. Ortiz,","Thank you for your email of 4 March.","You asked whether we ship to Canada.","I'm pleased to confirm that we do.","Kind regards, Quang"],"Cảm ơn, nhắc lại câu hỏi, trả lời, rồi ký tên."),
 G("Dear Mr. Novak,\nI hope this email ___ you well.",["finds","meets","sees"],"Cụm cố định: “I hope this email finds you well”."),
 G("Hi Anna,\nI'm writing ___ you know that the new printers have arrived.",["to let","for letting","let"],"Dùng to + V để nêu mục đích: “I'm writing to let you know”."),
 G("Dear Ms. Lee,\nThank you for ___ in touch with Greenfield Studio.",["getting","to get","get"],"Sau giới từ “for” dùng V-ing: “Thank you for getting in touch”.")]},

{id:"request", e:"🙋", name:"Đề nghị, yêu cầu", sub:"Nhờ việc lịch sự mà vẫn rõ",
 tips:["Dùng <b>Could you…?</b> hoặc <b>Would you mind + V-ing…?</b> thay cho câu mệnh lệnh.","Nói rõ <b>cần gì</b> và <b>trước khi nào</b>.","<b>I would appreciate it if you could…</b> dùng cho thư trang trọng."],
 p:[["Could you send me the latest price list?","Anh/chị gửi giúp tôi bảng giá mới nhất được không?","n"],["Would you mind checking these figures?","Bạn kiểm tra giúp mấy số liệu này được không?","n"],["I would appreciate it if you could reply by Friday.","Rất mong anh/chị phản hồi trước thứ Sáu.","f"],["Can you take a look when you get a chance?","Khi nào rảnh bạn xem giúp nhé?","c"],["Would it be possible to reschedule our meeting?","Liệu có thể dời lịch họp của chúng ta không ạ?","f"],["Please could you confirm your attendance?","Vui lòng xác nhận việc tham dự giúp tôi.","n"]],
 q:[
 P("Bạn cần khách gửi lại hợp đồng đã ký.",["Could you please return the signed contract by Monday?","Send the contract back.","I want the contract. Monday."],"Câu hỏi với “Could you please” kèm hạn rõ ràng là lịch sự nhất."),
 P("Bạn xin giám đốc đối tác một buổi gặp.",["I would be grateful if you could spare 30 minutes next week.","Are you free or what?","You need to meet me next week."],"“I would be grateful if you could…” phù hợp khi nhờ người cấp cao."),
 P("Câu nào dùng đúng “Would you mind”?",["Would you mind sending the file again?","Would you mind to send the file again?","Would you mind send the file again?"],"Sau “Would you mind” dùng V-ing."),
 P("Bạn cần số liệu gấp trong hôm nay nhưng vẫn muốn lịch sự.",["Could you send the figures by 3 p.m. today? The report is due at 5.","Figures. Now.","Send me the figures whenever, but actually today."],"Nêu hạn và lý do giúp người nhận hiểu vì sao gấp."),
 O("Sắp xếp email xin bảng giá.",["Dear Ms. Patel,","We are planning to order new desks for our office.","Could you send us your latest price list for them?","We would appreciate receiving it by 10 June.","Kind regards, Hoang"],"Bối cảnh, yêu cầu, hạn, lời kết. “them” là bàn, “it” là bảng giá."),
 O("Sắp xếp email nhờ đồng nghiệp xem bản thảo.",["Hi Grace,","I've just finished the draft of the client proposal.","Would you mind looking over it?","When you do, please pay particular attention to the budget section.","Thanks a lot, Nam"],"Nói đã xong gì, nhờ xem, rồi chỉ phần cần chú ý."),
 O("Sắp xếp email xin dời lịch họp.",["Dear Mr. Fischer,","We are due to meet this Thursday.","Unfortunately, I now have an urgent commitment on that day.","Would it be possible to move our meeting to Friday?","Best regards, Vy"],"Nhắc lịch cũ, nêu lý do, rồi mới đề nghị đổi."),
 G("Hi Ben,\n___ you send me the slides before the meeting?",["Could","May","Must"],"Nhờ người khác làm: “Could you…?”. “May” dùng khi xin phép cho chính mình (May I…?)."),
 G("Dear Ms. Kim,\nI would appreciate ___ if you could confirm the delivery date.",["it","this","that"],"Cấu trúc cố định: “I would appreciate it if…”."),
 G("Hello team,\nPlease send me your holiday requests ___ Friday, so I can plan next month's schedule.",["by","until","at"],"“by Friday” là hạn chót. “until” chỉ việc kéo dài liên tục đến một mốc.")]},

{id:"followup", e:"🔔", name:"Nhắc việc, theo dõi", sub:"Nhắc khéo mà không trách",
 tips:["Mở bằng <b>I'm just following up on…</b> và nhắc rõ việc gì, gửi ngày nào.","Cho người nhận một lối lui: <b>In case you missed it…</b>","Kết bằng một việc cụ thể: hạn mới hoặc câu hỏi dễ trả lời."],
 p:[["I'm just following up on my email of 5 May.","Tôi xin hỏi lại về email ngày 5/5.","n"],["Just a gentle reminder that the report is due tomorrow.","Nhắc nhẹ là mai đến hạn nộp báo cáo.","n"],["Have you had a chance to look at the proposal?","Anh/chị đã có dịp xem đề xuất chưa?","n"],["Just checking in on this.","Mình hỏi thăm việc này chút nhé.","c"],["I would be grateful for an update at your earliest convenience.","Rất mong nhận được cập nhật sớm nhất có thể.","f"],["Please ignore this message if you have already paid.","Nếu đã thanh toán, xin vui lòng bỏ qua thư này.","f"]],
 q:[
 P("Khách chưa trả lời báo giá gửi tuần trước.",["I'm just following up on the quotation I sent last week.","Why haven't you replied to me?","Did you even read my email?"],"Nhắc lại sự việc trung tính, không trách người nhận."),
 P("Hoá đơn đã quá hạn 5 ngày. Đây là lần nhắc đầu.",["This is a friendly reminder that invoice 118 was due on 1 April.","Pay invoice 118 or else.","You are very late with our money."],"Lần nhắc đầu nên nhẹ nhàng, ghi rõ số hoá đơn và ngày đến hạn."),
 P("Bạn hỏi đồng nghiệp thân về tệp họ hứa gửi.",["Hi Jo, any news on that file?","Dear Sir, I hereby demand the file.","Jo. File. Still waiting."],"Với đồng nghiệp thân, câu hỏi ngắn, thân thiện là đủ."),
 P("Câu nào kết email nhắc việc tốt nhất?",["Could you let me know where things stand by Wednesday?","Reply immediately.","I suppose you will never answer."],"Một câu hỏi cụ thể kèm mốc thời gian giúp người nhận dễ trả lời."),
 O("Sắp xếp email hỏi lại về đề xuất.",["Hi Rachel,","Last Monday, I sent you our proposal for the new packaging.","Have you had a chance to look at it?","If you have any questions, I'd be happy to answer them.","Best wishes, Duc"],"Nhắc đã gửi gì, hỏi đã xem chưa, đề nghị hỗ trợ."),
 O("Sắp xếp email nhắc thanh toán.",["Dear Mr. Silva,","Our records show that invoice 305 is still unpaid.","It was due on 15 July.","Could you arrange payment this week?","Kind regards, Accounts Team, Northlake Supplies"],"Nêu hoá đơn, hạn của nó, rồi đề nghị hành động."),
 O("Sắp xếp email nhắc cả nhóm làm khảo sát.",["Hello all,","This is a quick reminder about the staff survey.","It closes at 6 p.m. on Friday, so please complete it before then.","If you've already done so, thank you!","Best, Mia"],"Nhắc việc, nêu hạn, rồi cảm ơn người đã làm."),
 G("Hi Leo,\nI'm just following ___ on the contract I sent on Tuesday.",["up","over","after"],"“follow up on something”: hỏi tiếp về một việc."),
 G("Dear Ms. Grant,\nI look forward to ___ from you.",["hearing","hear","heard"],"“look forward to” + V-ing."),
 G("Hi team,\nJust a gentle ___ that expense claims are due on Monday.",["reminder","remember","remind"],"Cần danh từ sau “a gentle”: reminder.")]},

{id:"apology", e:"🙏", name:"Xin lỗi và khắc phục", sub:"Nhận lỗi, nói cách sửa, hẹn mốc",
 tips:["Xin lỗi <b>một lần, rõ ràng</b>, nói đúng lỗi gì.","Đưa ngay <b>cách khắc phục và thời điểm</b>.","Không đổ lỗi cho người khác, cũng không xin lỗi dài dòng."],
 p:[["I apologise for the delay in replying.","Tôi xin lỗi vì phản hồi chậm.","f"],["Sorry, I attached the wrong file.","Xin lỗi, mình đính kèm nhầm tệp.","c"],["Please accept our apologies for the inconvenience.","Mong quý khách thứ lỗi vì sự bất tiện.","f"],["I've now corrected the error.","Tôi đã sửa lỗi rồi.","n"],["We will send a replacement today.","Chúng tôi sẽ gửi hàng thay thế trong hôm nay.","n"],["We have taken steps to prevent this from happening again.","Chúng tôi đã có biện pháp để việc này không tái diễn.","f"]],
 q:[
 P("Khách nhận nhầm màu ghế.",["I'm very sorry we sent the wrong colour. A replacement will leave our warehouse today.","Oops! These things happen.","That was the warehouse's fault, not mine."],"Câu tốt nhận đúng lỗi và nêu ngay cách xử lý."),
 P("Bạn trả lời email trễ ba ngày.",["Apologies for my late reply.","Sorry for reply late.","I was too busy to bother with your email."],"“Apologies for my late reply” gọn và đúng ngữ pháp."),
 P("Bạn gửi nhầm bảng giá cũ cho khách.",["Please disregard my previous email. The correct price list is attached.","Ignore that junk I sent.","Maybe you noticed something weird."],"“Please disregard…” rồi đính kèm bản đúng là cách sửa chuyên nghiệp."),
 P("Hệ thống lỗi khiến khách bị trừ tiền hai lần.",["We apologise for the double charge and have already issued a refund.","Calm down, it's only money.","Our system did it, so we can't really say anything."],"Xin lỗi kèm thông báo đã hoàn tiền giúp khách yên tâm."),
 O("Sắp xếp email xin lỗi vì giao hàng trễ.",["Dear Mrs. Adams,","I'm sorry that your order has not arrived on time.","The delay was caused by a problem at our warehouse.","It has now been solved, and your parcel will arrive tomorrow.","Kind regards, Customer Care, Maple & Stone"],"Xin lỗi, giải thích ngắn, nêu cách giải quyết. “It” chỉ sự cố ở kho."),
 O("Sắp xếp email sửa lỗi đính kèm.",["Hi Chris,","In my last email, I attached the wrong report.","Here is the correct one.","Please use it instead of the first file.","Sorry for the confusion, Linh"],"Nói rõ lỗi, gửi bản đúng, nhờ dùng bản đó thay tệp đầu tiên."),
 O("Sắp xếp email xin lỗi vì lỡ cuộc họp.",["Dear Mr. Brown,","Please accept my apologies for missing our call this morning.","I had entered the wrong time in my calendar.","Could we try again tomorrow at the same hour?","Best regards, An"],"Xin lỗi, lý do ngắn, đề xuất lịch mới."),
 G("Dear Customer,\nWe apologise ___ any inconvenience this may have caused.",["for","about of","to"],"“apologise for something”; “apologise to” đi với người."),
 G("Hi Sara,\nSorry, the link in my email didn't work. I've ___ it now.",["fixed","fix","fixing"],"Hiện tại hoàn thành: have + V3."),
 G("Dear Mr. Young,\nI will make ___ that this does not happen again.",["sure","secure","certain of"],"“make sure that…”: đảm bảo rằng.")]},

{id:"badnews", e:"🌧️", name:"Báo tin không vui", sub:"Mềm mại nhưng không mập mờ",
 tips:["Mở bằng lời cảm ơn hoặc ghi nhận, rồi mới <b>Unfortunately…</b> / <b>I'm afraid…</b>","Nói lý do ngắn gọn.","Đưa <b>phương án thay thế</b> nếu có."],
 p:[["Unfortunately, we are unable to offer a discount.","Rất tiếc, chúng tôi không thể giảm giá.","f"],["I'm afraid I won't be able to attend.","Tôi e là không tham dự được.","n"],["After careful consideration, we have decided not to proceed.","Sau khi cân nhắc kỹ, chúng tôi quyết định không tiếp tục.","f"],["I'm sorry to say that the event has been cancelled.","Rất tiếc phải báo là sự kiện đã bị huỷ.","n"],["What we can do is offer free delivery.","Điều chúng tôi làm được là miễn phí giao hàng.","n"],["I wish I could help, but I'm fully booked this week.","Mình muốn giúp lắm nhưng tuần này kín lịch rồi.","c"]],
 q:[
 P("Khách xin giảm 30% nhưng công ty không thể.",["Unfortunately, we can't offer 30%, but we could give you 10% on orders over 100 units.","No way. That's far too much.","You must be joking about 30%."],"Từ chối rõ, rồi đưa phương án thay thế."),
 P("Bạn từ chối lời mời dự hội thảo.",["Thank you for the invitation. Unfortunately, I won't be able to attend.","I'm not coming.","I have better things to do that day."],"Cảm ơn trước, rồi “Unfortunately” giúp lời từ chối nhẹ hơn."),
 P("Báo ứng viên rằng họ không trúng tuyển.",["We have decided to move forward with another candidate.","You didn't get it.","Someone much better than you applied."],"Câu trung tính, không so sánh hay hạ thấp ứng viên."),
 P("Hàng khách đặt đã hết đến tháng sau.",["I'm afraid that model is out of stock until next month.","Sold out. Bad luck.","You ordered too late, so there is none left."],"“I'm afraid…” báo tin xấu lịch sự và không đổ lỗi cho khách."),
 O("Sắp xếp email từ chối đề xuất hợp tác.",["Dear Ms. Romero,","Thank you for sending us your partnership proposal.","After careful consideration, we have decided not to proceed with it.","However, we would be happy to talk again next year.","Kind regards, Khanh"],"Cảm ơn, báo quyết định, rồi mở ra cơ hội sau."),
 O("Sắp xếp email báo tăng giá.",["Dear Valued Customer,","We are writing to inform you of a change to our prices.","Due to higher material costs, they will rise by 5% from 1 August.","Orders placed before that date will keep the current rate.","Kind regards, Riverside Print Co."],"Thông báo, lý do và mức tăng, rồi phần khách được giữ giá."),
 O("Sắp xếp email báo huỷ buổi đào tạo.",["Hi everyone,","I'm sorry to say that Friday's training has been cancelled.","This is because our trainer is unwell.","We will send you a new date next week.","Best, Trang"],"Tin chính, lý do, bước tiếp theo."),
 G("Dear Mr. Evans,\nI ___ to inform you that your application has not been successful.",["regret","sorry","apology"],"“I regret to inform you” là cách báo tin xấu trang trọng."),
 G("Hi Paul,\nI'm ___ we can't finish the design by Monday. Would Wednesday work?",["afraid","fear","scary"],"“I'm afraid (that)…” nghĩa là “e rằng”."),
 G("Dear Ms. Wood,\nWe are unable to refund the ticket. ___, we can move your booking to another date.",["However","Because","Unless"],"“However” nối sang phương án thay thế.")]},

{id:"confirm", e:"✅", name:"Xác nhận chi tiết", sub:"Chốt ngày, giờ, số lượng cho chắc",
 tips:["Mở bằng <b>I'm writing to confirm…</b> hoặc <b>Just to confirm,…</b>","Liệt kê đủ <b>ngày, giờ, địa điểm, số lượng</b>.","Kết bằng lời mời sửa nếu có sai: <b>Please let me know if anything is incorrect.</b>"],
 p:[["I'm writing to confirm our meeting on 8 June.","Tôi viết để xác nhận cuộc họp ngày 8/6.","f"],["Just to confirm, we're meeting at 3 p.m.","Xác nhận lại nhé, mình họp lúc 3 giờ chiều.","c"],["Please find the details below.","Chi tiết ở bên dưới.","n"],["Could you confirm the delivery address?","Anh/chị xác nhận giúp địa chỉ giao hàng được không?","n"],["Please let me know if anything is incorrect.","Nếu có gì sai, vui lòng báo cho tôi.","n"],["That works for me.","Vậy ổn với mình.","c"]],
 q:[
 P("Xác nhận lịch phỏng vấn cho ứng viên.",["I'm writing to confirm your interview on Tuesday, 14 May, at 9 a.m.","Interview next week, don't forget.","So you're coming sometime, right?"],"Ghi đủ thứ, ngày và giờ để không hiểu nhầm."),
 P("Đồng nghiệp đề xuất họp lúc 4 giờ, bạn đồng ý.",["4 p.m. works for me. See you then.","If you say so.","I'm working for 4 p.m."],"“… works for me” là cách đồng ý tự nhiên."),
 P("Bạn chưa chắc khách đặt 40 hay 400 hộp.",["Could you confirm the quantity: is it 40 boxes or 400?","You wrote the number wrong.","I'll just send 400 and see."],"Hỏi lại cụ thể, nêu cả hai con số, không trách khách."),
 P("Câu nào mời người nhận sửa nếu có sai sót?",["Please let me know if any of these details are incorrect.","Don't tell me it's wrong later.","I am never wrong about details."],"Câu này lịch sự và mở cho người nhận phản hồi."),
 O("Sắp xếp email xác nhận đặt phòng họp.",["Dear Mr. Tanaka,","I'm writing to confirm your booking of our meeting room.","The details are as follows: 20 June, 9 a.m. to noon, 12 people.","Please let me know if any of this is incorrect.","Kind regards, Harbour View Business Centre"],"Mục đích, chi tiết, lời mời sửa, lời kết."),
 O("Sắp xếp email xác nhận đơn hàng.",["Hi Olivia,","Thanks for your order this morning.","Just to confirm, you'd like 25 blue folders.","We'll deliver them to your Hill Street office on Thursday.","Best, Tuan"],"Cảm ơn đơn hàng, xác nhận món, rồi nói “them” giao ở đâu."),
 O("Sắp xếp email chốt việc sau cuộc gọi.",["Hello Marco,","Here is a summary of what we agreed on the phone.","First, you will send the floor plan by Monday.","Then we will prepare a quotation based on it.","Regards, Yen"],"“First” trước, “Then” sau; “it” là bản vẽ mặt bằng."),
 G("Dear Ms. Clark,\nThis email is to confirm ___ we have received your payment.",["that","what","which"],"“confirm that + mệnh đề”."),
 G("Hi Eva,\nPlease find the meeting agenda ___.",["attached","attaching","attach"],"“Please find … attached”: xin xem tệp đính kèm."),
 G("Hello Mr. Reed,\nYour appointment is ___ Monday, 3 September, at 11 a.m.",["on","in","at"],"Ngày cụ thể dùng “on”; giờ dùng “at”.")]},

{id:"closing", e:"✍️", name:"Kết thư và ký tên", sub:"Câu chốt và lời chào đúng mức",
 tips:["<b>Yours sincerely</b> khi đã viết tên (Dear Mr. Smith); <b>Yours faithfully</b> khi không (Dear Sir or Madam). Đây là lối Anh.","An toàn trong hầu hết trường hợp: <b>Kind regards</b>, <b>Best regards</b>.","Câu chốt nên nói bước tiếp theo trước khi ký tên."],
 p:[["I look forward to hearing from you.","Mong sớm nhận được hồi âm.","f"],["Please don't hesitate to contact me.","Cần gì xin cứ liên hệ với tôi.","f"],["Let me know if you have any questions.","Có thắc mắc gì cứ báo mình nhé.","n"],["Kind regards,","Trân trọng,","n"],["Yours sincerely,","Kính thư,","f"],["Have a nice weekend!","Cuối tuần vui vẻ nhé!","c"]],
 q:[
 P("Thư trang trọng bắt đầu bằng “Dear Sir or Madam”. Chọn lời ký (lối Anh).",["Yours faithfully,","See ya,","Yours sincerely,"],"Không nêu tên người nhận thì dùng “Yours faithfully”."),
 P("Email gửi khách hàng bạn mới làm việc vài lần.",["Kind regards,","Love,","Bye bye,"],"“Kind regards” lịch sự, ấm áp vừa đủ."),
 P("Chọn câu chốt trang trọng và đúng ngữ pháp.",["I look forward to meeting you.","I look forward to meet you.","Can't wait, hurry up!"],"“look forward to” đi với V-ing."),
 P("Bạn muốn mời khách hỏi thêm.",["Please don't hesitate to contact me if you need more information.","Ask if you really must.","Don't hesitate contacting with me."],"“don't hesitate to contact me”; “contact” không đi với “with”."),
 O("Sắp xếp phần cuối email xin việc.",["I have attached my CV for your review.","I would welcome the chance to discuss it at an interview.","I look forward to hearing from you about a possible date.","Yours sincerely,","Pham Gia Bao"],"Tệp đính kèm, mong được trao đổi, mong hồi âm, lời ký rồi tên."),
 O("Sắp xếp email ngắn gửi đồng nghiệp chiều thứ Sáu.",["Hi Kate,","The files you asked for are now in the shared folder.","Let me know if anything is missing.","Have a great weekend,","Son"],"Báo việc, hỏi còn thiếu gì, chúc, rồi ký tên."),
 O("Sắp xếp email kết thúc việc hỗ trợ khách.",["Dear Mrs. Hall,","I'm glad we were able to solve the login problem.","Should it happen again, please contact us straight away.","Best regards, IT Support, Cedar Works"],"Báo đã xử lý, dặn nếu lỗi lặp lại (“it”), rồi ký."),
 G("If you need anything else, please do not ___ to contact me.",["hesitate","doubt","delay me"],"Cụm cố định: “do not hesitate to…”."),
 G("Thank you in ___ for your help.\nBest regards,\nMai",["advance","before","front"],"“Thank you in advance”: cảm ơn trước."),
 G("Dear Mr. Scott,\nPlease find our brochure attached.\nYours ___,\nHelen Ward",["sincerely","faithfully","truthfully"],"Theo lối Anh, đã nêu tên người nhận (Mr. Scott) thì dùng “Yours sincerely”.")]}
];

const BASE = "/practice/email";
const chip = t => `<i class="em-tone ${t}">${TONE[t]}</i>`;
const say = t => `<button class="btn icon sm" type="button" data-say="${esc(t)}" aria-label="Nghe">${A.ic("speaker")}</button>`;
const card = ([en,vi,t]) => `<div class="em-ex">${say(en)}<div><b>${esc(en)}</b><span>${esc(vi)}</span>${chip(t)}</div></div>`;
const best = id => ((A.state.flags.email||{})[id]);
const sfx = n => { try{ Fun.sfx(n); }catch(e){} };
const TYPE = {pick:"Chọn câu chuyên nghiệp nhất", order:"Sắp xếp email", gap:"Điền vào chỗ trống"};
const gapHTML = (m,word) => esc(m).replace("___", `<span class="em-gap">${word?esc(word):"&nbsp;"}</span>`);
const model = q => q.t==="order" ? q.l.join("\n") : q.t==="gap" ? q.m.replace("___",q.o[0]) : q.o[0];

/* xen kẽ chọn / điền / sắp xếp; trong mỗi dạng thì xáo thứ tự */
function buildRound(u){
  const of = t => A.shuffle(u.q.filter(q=>q.t===t));
  const lists=[of("pick"),of("gap"),of("order")], out=[];
  for (let k=0;k<4;k++) for (const list of lists) if (list[k]) out.push(list[k]);
  return out;
}

route(/^\/practice\/email$/, ()=>{
  const v=view();
  const done=UNITS.filter(u=>best(u.id)!=null).length;
  v.innerHTML=`<div class="em">${A.backLink("/train","Luyện tập")}<div class="eyebrow">B1–B2</div><h1 class="display">Luyện viết email công việc</h1><p class="sub">8 bài từ dòng tiêu đề đến lời ký. Mỗi bài có mẹo, 6 mẫu câu và 10 câu luyện. Bạn đã luyện ${done}/${UNITS.length} bài.</p>
    <div class="dr-list">${UNITS.map(u=>{ const b=best(u.id); return `<a class="dr-row" href="#${BASE}/${u.id}"><span class="e">${u.e}</span><span class="t"><b>${esc(u.name)}</b><span>${esc(u.sub)}</span></span><span class="dr-best ${b==null?"none":""}">${b==null?"Chưa làm":"Tốt nhất "+b+"/10"}</span></a>`; }).join("")}</div></div>`;
});

route(/^\/practice\/email\/(\w+)$/, id=>{
  const v=view(); const u=UNITS.find(x=>x.id===id);
  if(!u){ v.innerHTML=`${A.backLink(BASE,"Email công việc")}<p class="sub">Không tìm thấy bài này.</p>`; return; }
  const back=A.backLink(BASE,"Email công việc");
  const top=()=>window.scrollTo({top:0,behavior:"instant"});

  const lesson=()=>{
    v.innerHTML=`<div class="em">${back}<div class="eyebrow">Mẹo và mẫu câu</div><h1 class="display">${esc(u.name)}</h1><p class="sub">${esc(u.sub)}. Bấm loa để nghe từng mẫu.</p>
      <div class="em-card"><ul>${u.tips.map(t=>`<li>${t}</li>`).join("")}</ul></div>
      <div class="em-card">${u.p.map(card).join("")}</div>
      <div class="dr-acts"><button class="btn primary lg" id="emGo" type="button">Luyện 10 câu</button></div></div>`;
    $("#emGo",v).onclick=quiz;
  };

  const quiz=()=>{
    const qs=buildRound(u); let i=0, score=0; const missed=[];
    const show=()=>{
      const q=qs[i];
      let body;
      if(q.t==="order"){
        body=`<div class="dr-q"><div class="dr-mode">${TYPE.order}</div><div class="em-q">${esc(q.c)}</div></div>
          <p class="small muted">Chạm lần lượt các dòng theo đúng thứ tự. Chạm dòng đã xếp để gỡ ra.</p>
          <div class="em-line" id="emLine" aria-live="polite"></div><div class="em-pool" id="emPool"></div>
          <div class="dr-acts" id="emChk"><button class="btn primary" id="emOk" type="button" disabled>Kiểm tra</button></div>`;
      } else {
        const opts=A.shuffle(q.o.slice());
        body=(q.t==="pick"
          ? `<div class="dr-q"><div class="dr-mode">${TYPE.pick}</div><div class="em-q">${esc(q.c)}</div></div>`
          : `<div class="dr-mode" style="text-align:center">${TYPE.gap}</div><div class="em-mail" id="emMail">${gapHTML(q.m)}</div>`)
          + `<div class="dr-opts">${opts.map(o=>`<button class="opt" type="button" data-o="${esc(o)}">${esc(o)}</button>`).join("")}</div>`;
      }
      v.innerHTML=`<div class="em">${back}<div class="dr-top"><div class="dr-bar"><i style="width:${i/qs.length*100}%"></i></div><div class="dr-n">${i+1}/${qs.length}</div></div>${body}<div id="emFb" aria-live="polite"></div></div>`;
      top();

      const finish=(ok,yours)=>{
        if(ok) score++; else missed.push({q,yours});
        sfx(ok?"right":"wrong");
        const ans=model(q);
        $("#emFb",v).innerHTML=`<div class="em-why"><b class="${ok?"ok":"no"}">${ok?"Đúng rồi!":"Chưa đúng."}</b><div>${esc(q.why)}</div>${ok&&q.t!=="order"?"":`<div class="em-model">${esc(ans)}</div>`}</div>
          <div class="dr-acts"><button class="btn primary" id="emNx" type="button">${i+1<qs.length?"Câu tiếp":"Xem kết quả"}</button></div>`;
        const nx=$("#emNx",v);
        nx.onclick=()=>{ i++; i<qs.length?show():end(); };
        nx.scrollIntoView({behavior:"smooth",block:"nearest"});
      };

      if(q.t!=="order"){
        $$(".opt",v).forEach(b=>b.onclick=()=>{
          const pick=b.dataset.o, ok=pick===q.o[0];
          $$(".opt",v).forEach(o=>{ o.disabled=true; if(o.dataset.o===q.o[0]) o.classList.add("right"); });
          if(!ok) b.classList.add("wrong");
          if(q.t==="gap") $("#emMail",v).innerHTML=gapHTML(q.m,q.o[0]);
          finish(ok,pick);
        });
        return;
      }

      /* ---------- sắp xếp ---------- */
      let pool=A.shuffle(q.l.slice()); const built=[]; let locked=false;
      if(pool.join("\n")===q.l.join("\n")) pool=[...pool.slice(1),pool[0]];
      const line=$("#emLine",v), box=$("#emPool",v), check=$("#emOk",v);
      const tile=(t,k)=>`<button class="em-tile" type="button" data-k="${k}"${locked?" disabled":""}>${esc(t)}</button>`;
      const draw=()=>{
        line.innerHTML=built.map((k,n)=>tile(pool[k],n)).join("");
        box.innerHTML=pool.map((t,k)=>built.includes(k)?"":tile(t,k)).join("");
        check.disabled=built.length<pool.length;
        $$(".em-tile",line).forEach(b=>b.onclick=()=>{ built.splice(+b.dataset.k,1); draw(); });
        $$(".em-tile",box).forEach(b=>b.onclick=()=>{ built.push(+b.dataset.k); draw(); });
      };
      check.onclick=()=>{
        if(locked) return; locked=true;
        const yours=built.map(k=>pool[k]).join("\n"), ok=yours===q.l.join("\n");
        draw(); line.classList.add(ok?"right":"wrong"); $("#emChk",v).remove();
        finish(ok,yours);
      };
      draw();
    };

    const end=()=>{
      const f=A.state.flags; f.email=f.email||{}; const prev=f.email[u.id]; const isBest=prev==null||score>prev; if(isBest) f.email[u.id]=score;
      const n=qs.length, xp=5+score;
      A.addXP(xp); A.save();
      if(score>=n*.8){ try{ A.confetti(); Fun.sfx("level"); }catch(e){} }
      const msg=score===n?"Trọn điểm, quá đỉnh!":score>=n*.8?"Rất tốt!":score>=n*.5?"Khá ổn, làm thêm một lượt nữa nhé.":"Chưa chắc lắm, xem lại mẹo và mẫu câu rồi thử lại nhé.";
      const next=UNITS[UNITS.indexOf(u)+1];
      const review=missed.map(m=>`<div class="em-ex"><div><span>${esc(m.q.c||m.q.m)}</span><div class="em-model">${esc(model(m.q))}</div>${m.q.t==="order"?"":`<span>Bạn chọn: ${esc(m.yours)}</span><br>`}<span>${esc(m.q.why)}</span></div></div>`).join("");
      v.innerHTML=`<div class="em">${back}<div class="dr-end"><div class="dr-big">${score>=n*.8?"🎉":score>=n*.5?"👍":"💪"}</div><div class="dr-score">${score}/${n}</div><p class="sub">${msg}${isBest&&prev!=null?" Kỷ lục mới của bài này.":""}</p><p class="muted small">+${xp} XP</p>
        ${missed.length?`<h3 style="text-align:left;margin:18px 0 0">Câu cần xem lại (${missed.length})</h3><div class="em-card">${review}</div>`:`<p class="muted">Không sai câu nào.</p>`}
        <div class="dr-acts">${next?`<a class="btn primary" href="#${BASE}/${next.id}">Bài tiếp: ${esc(next.name)}</a>`:""}<button class="btn" id="emAgain" type="button">Luyện lại</button><button class="btn" id="emRead" type="button">Xem lại mẫu câu</button><a class="btn" href="#${BASE}">Chọn bài khác</a></div></div></div>`;
      top();
      $("#emAgain",v).onclick=quiz;
      $("#emRead",v).onclick=()=>{ lesson(); top(); };
    };
    show();
  };
  lesson();
});
})();
