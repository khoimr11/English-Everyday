/* Cacao English — Email tasks: 12 scenario-based email writing practices (/email-task). */
(function(){
const A = window.App; if(!A) return;
const {route,view,$,$$,esc} = A;

if(!document.getElementById("et-style")){
  const st=document.createElement("style"); st.id="et-style";
  st.textContent=`
.et-list{display:grid;gap:10px;max-width:680px;margin:0 auto}
.et-card{display:flex;align-items:center;gap:12px;padding:14px;border-radius:var(--r-lg);text-decoration:none;color:var(--ink);box-sizing:border-box;max-width:100%}
.et-n{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;background:var(--surface-lo);font-weight:700;font-size:14px;flex:none}
.et-card .t{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}
.et-card .t span{font-size:13px;color:var(--ink3)}
.et-best{font-size:12px;font-weight:700;color:var(--warn);white-space:nowrap}
.et-best.ok{color:var(--good)}
.et-wrap{max-width:680px;margin:0 auto}
.et-card2{padding:16px;box-sizing:border-box;max-width:100%}
.et-brief{white-space:pre-line;line-height:1.55;margin:6px 0}
.et-pts{list-style:none;margin:6px 0;padding:0;display:grid;gap:4px}
.et-pts li{display:flex;gap:8px;font-size:14px;line-height:1.4}
.et-pts li i{font-style:normal;font-weight:700;flex:none;width:18px;text-align:center;color:var(--ink3)}
.et-pts li.y i{color:var(--good)}.et-pts li.n i{color:var(--bad)}
.et-chips{display:flex;flex-direction:column;gap:6px;margin:8px 0}
.et-chip{display:flex;gap:8px;align-items:center;text-align:left;border:1px solid var(--stroke);background:var(--surface-hi);color:var(--ink);padding:8px 12px;border-radius:var(--r-md);font:600 14px var(--font);cursor:pointer;min-height:40px;width:100%;box-sizing:border-box}
.et-chip small{display:block;font-weight:400;color:var(--ink3);font-size:12px}
.et-chip:active{transform:scale(.98)}
.et-ta{width:100%;box-sizing:border-box;min-height:200px;resize:vertical;font:inherit;line-height:1.55;margin-top:8px}
.et-bar{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:8px}
.et-res{margin-top:14px}
.et-score{display:flex;align-items:center;gap:12px;padding:12px;border-radius:var(--r-md);background:var(--surface-lo);margin-bottom:10px}
.et-score b{font-size:30px;flex:none;color:var(--bad)}.et-score.ok b{color:var(--good)}
.et-score span{font-size:14px;color:var(--ink2)}
.et-row{display:flex;gap:8px;font-size:14px;line-height:1.45;margin:4px 0}
.et-row i{font-style:normal;font-weight:700;flex:none;width:18px;text-align:center}
.et-row.y i{color:var(--good)}.et-row.n i{color:var(--bad)}
.et-row em{font-style:normal;color:var(--ink3);margin-left:auto;white-space:nowrap;padding-left:8px}
.et-hint{padding:10px 12px;border-radius:var(--r-md);background:var(--surface-lo);color:var(--ink2);font-size:14px}
.et-s{display:flex;gap:8px;align-items:flex-start;padding:6px 0;border-bottom:1px dashed var(--stroke);line-height:1.5;font-size:15px}
.et-s:last-child{border:0}.et-s button{flex:none;border:0;background:var(--surface-lo);border-radius:999px;width:34px;height:34px;cursor:pointer;font-size:15px}
.et-s.g{color:var(--ink3)}
[data-theme=dark] .et-chip,[data-theme=dark] .et-score,[data-theme=dark] .et-hint{color:var(--ink)}
`;
  document.head.appendChild(st);
}

const T = [
{id:"deadline",title:"Xin gia hạn deadline",
 brief:"Bạn phải nộp báo cáo doanh số Q4 cho chị Lopez (quản lý) vào thứ Sáu 18/12. Dữ liệu từ kho đến trễ 2 ngày.\nHãy xin gia hạn đến thứ Ba 22/12 và hứa gửi bản nháp vào thứ Hai.",
 pts:[["Xin gia hạn",["extension","extend","more time","postpone","push back"]],["Ngày mới (22/12 hoặc thứ Ba)",["\\b22\\b","tuesday","dec(ember|\\.)? ?22"]],["Lý do (dữ liệu trễ)",["because","due to","since","delay","late","data"]],["Xin lỗi hoặc cảm ơn",["sorry","apolog","understand","appreciate","thank"]]],
 phrases:[["Would it be possible to extend the deadline?","Liệu có thể gia hạn deadline không?"],["I apologize for the inconvenience.","Tôi xin lỗi vì sự bất tiện này."],["I would appreciate your understanding.","Tôi rất mong chị thông cảm."]],
 model:"Hi Ms. Lopez,\n\nI'm writing to ask for a short extension on the Q4 sales report, which is due on Friday, December 18. Our warehouse data arrived two days late, so I need until Tuesday, December 22 to finish the analysis. Would it be possible to extend the deadline? I apologize for the inconvenience. I can send you a draft on Monday so you can review it early.\n\nThank you for your understanding.\n\nBest regards,\nKhoi"},
{id:"supplier",title:"Hỏi thăm lô hàng trễ",
 brief:"Đơn đặt hàng PO #7731 gồm 300 chiếc ghế từ Sunrise Wood, hẹn giao ngày 10/12 nhưng chưa thấy hàng.\nHãy viết cho anh Tran (nhà cung cấp) để hỏi tình trạng và ngày giao mới.",
 pts:[["Số đơn PO #7731",["7731","purchase order","\\bpo\\b","order"]],["Hàng chưa đến / hỏi tình trạng",["status","update","tracking","delay","late","not (yet )?(arrived|received)","haven't received","hasn't arrived"]],["Hỏi ngày giao mới",["when","new (delivery )?date","\\beta\\b","expect","by (monday|tuesday|wednesday|thursday|friday)"]],["Nêu mức khẩn",["urgent","asap","as soon as possible","customers?","need","deadline"]]],
 phrases:[["I'm following up on purchase order #7731.","Tôi nhắn để hỏi lại về đơn PO #7731."],["Could you please send me a status update?","Anh vui lòng cập nhật tình trạng giúp tôi?"],["We need the goods as soon as possible.","Chúng tôi cần hàng càng sớm càng tốt."]],
 model:"Dear Mr. Tran,\n\nI'm following up on purchase order #7731 for 300 chairs. The shipment was due on December 10, but we haven't received it yet. Could you please send me a status update and the tracking number? We have customers waiting for these chairs, so we need them as soon as possible. Please let me know the new delivery date by Friday.\n\nThank you for your help.\n\nBest regards,\nKhoi Bui"},
{id:"late",title:"Xin lỗi giao hàng trễ",
 brief:"Đơn hàng #5520 của chị Hart bị trễ 5 ngày vì kho thiếu nhân viên. Hàng sẽ đến ngày 21/12.\nHãy xin lỗi, giải thích ngắn và tặng mã giảm giá 15% cho lần mua sau.",
 pts:[["Xin lỗi",["sorry","apolog","regret"]],["Lý do trễ",["because","due to","since","shortage","staff","warehouse"]],["Ngày giao mới (21/12)",["\\b21\\b","december 21","dec(\\.)? 21","new (delivery )?date"]],["Đền bù (giảm 15%)",["15 ?%","15 percent","discount","coupon","code","voucher"]]],
 phrases:[["We sincerely apologize for the delay.","Chúng tôi chân thành xin lỗi vì sự chậm trễ."],["Your order is now scheduled to arrive on December 21.","Đơn của chị dự kiến đến ngày 21/12."],["As a token of our apology, here is a 15% discount.","Xin gửi chị mã giảm 15% như lời xin lỗi."]],
 model:"Dear Ms. Hart,\n\nWe sincerely apologize for the delay with your order #5520. Because our warehouse was short of staff this week, your package left five days later than planned. It is now scheduled to arrive on December 21.\n\nAs a token of our apology, we would like to give you a 15% discount on your next order. Just use the code SORRY15 at checkout. Please let me know if you have any questions.\n\nSincerely,\nKhoi, Customer Care"},
{id:"refund",title:"Yêu cầu hoàn tiền",
 brief:"Bạn mua máy xay sinh tố (đơn #8842, 89 USD) nhưng nhận được hàng bị vỡ nắp. Bạn đã chụp ảnh.\nHãy viết cho bộ phận hỗ trợ để xin hoàn tiền về thẻ ban đầu.",
 pts:[["Số đơn #8842",["8842","order"]],["Mô tả hàng hỏng",["broken","cracked","damaged","defective","lid"]],["Yêu cầu hoàn tiền",["refund","money back","reimburse"]],["Ảnh làm bằng chứng",["photo","picture","image","attach"]]],
 phrases:[["I'd like to request a full refund.","Tôi muốn yêu cầu hoàn tiền toàn bộ."],["The item arrived damaged.","Hàng đến nơi đã bị hỏng."],["I have attached photos as proof.","Tôi đã đính kèm ảnh làm bằng chứng."]],
 model:"Hello Support Team,\n\nI'm writing about order #8842, a blender that I bought for $89. The item arrived damaged, and the lid is cracked, so I can't use it. I have attached photos as proof.\n\nI'd like to request a full refund to my original credit card. Please let me know if you need anything else from me. I would appreciate a reply within three business days.\n\nThank you,\nKhoi Bui"},
{id:"confirm",title:"Xác nhận cuộc họp",
 brief:"Bạn hẹn họp với anh Park (đối tác) vào thứ Năm 17/12 lúc 2 giờ chiều, qua Zoom, để bàn về bảng giá năm mới.\nHãy viết email xác nhận, nhắc lại giờ, link họp và nội dung chính.",
 pts:[["Xác nhận cuộc họp",["confirm","looking forward","see you","meeting"]],["Ngày giờ (thứ Năm 17/12, 2 pm)",["thursday","\\b17\\b","2 ?(pm|p\\.m)","2:00","14:00"]],["Địa điểm hoặc Zoom",["zoom","link","online","room","video"]],["Nội dung họp (bảng giá)",["pric","agenda","discuss","topic","rates"]]],
 phrases:[["I'm writing to confirm our meeting.","Tôi viết để xác nhận cuộc họp của chúng ta."],["Here is the Zoom link.","Đây là link Zoom."],["I look forward to speaking with you.","Mong được trao đổi với anh."]],
 model:"Hi Mr. Park,\n\nI'm writing to confirm our meeting on Thursday, December 17, at 2:00 pm. We will meet on Zoom, and I will send the link in a separate invitation. The main topic is next year's price list. I will also share a short agenda before the call. Please let me know if you would like to change the time.\n\nI look forward to speaking with you.\n\nBest regards,\nKhoi"},
{id:"decline",title:"Từ chối lời mời lịch sự",
 brief:"Chị Wong (nhà cung cấp lâu năm) mời bạn dự tiệc kỷ niệm công ty vào tối 19/12. Bạn đã có lịch gia đình hôm đó.\nHãy cảm ơn, từ chối nhẹ nhàng và đề nghị gặp cà phê vào tuần sau.",
 pts:[["Cảm ơn lời mời",["thank","appreciate","invit","kind"]],["Từ chối rõ ràng",["unable","can't","cannot","won't be able","unfortunately","regret"]],["Lý do ngắn",["because","another","prior","family","commitment","plan"]],["Gợi ý gặp lại hoặc chúc mừng",["congrat","coffee","next week","another time","meet","wish"]]],
 phrases:[["Thank you so much for the invitation.","Cảm ơn chị rất nhiều vì lời mời."],["Unfortunately, I won't be able to attend.","Tiếc là tôi không thể tham dự."],["Let's catch up over coffee next week.","Tuần sau mình cà phê gặp nhau nhé."]],
 model:"Dear Ms. Wong,\n\nThank you so much for inviting me to your anniversary dinner on December 19. Unfortunately, I won't be able to attend because I have a family commitment that evening. Congratulations to you and your team on this big milestone!\n\nI would love to celebrate with you in person. Let's catch up over coffee next week if you have time. I hope the evening goes well for everyone.\n\nWarm regards,\nKhoi"},
{id:"intro",title:"Giới thiệu bản thân với khách mới",
 brief:"Công ty bạn (VHG Pacific, sản xuất tủ phòng tắm) vừa có khách mới là anh Evans của Brightline. Bạn là account manager mới, có 8 năm kinh nghiệm.\nHãy giới thiệu bản thân và đề nghị một cuộc gọi 20 phút.",
 pts:[["Giới thiệu tên",["my name","i'm khoi","i am khoi","introduce"]],["Vai trò và công ty",["account manager","vhg","manager","company","work"]],["Kinh nghiệm hoặc sản phẩm",["8 years","eight years","vanit","bathroom","experience","cabinet"]],["Đề nghị gọi 20 phút",["call","20","twenty","meeting","chat","available"]]],
 phrases:[["I'd like to introduce myself.","Tôi xin tự giới thiệu."],["I will be your main point of contact.","Tôi sẽ là đầu mối liên hệ chính của anh."],["Are you available for a 20-minute call?","Anh có rảnh cho một cuộc gọi 20 phút không?"]],
 model:"Dear Mr. Evans,\n\nMy name is Khoi Bui, and I'd like to introduce myself. I am the new account manager at VHG Pacific, where we make bathroom vanities. I have eight years of experience in this industry, and I will be your main point of contact from now on.\n\nAre you available for a 20-minute call this week? I would like to learn about your needs for next year.\n\nBest regards,\nKhoi Bui\nVHG Pacific"},
{id:"it",title:"Báo lỗi laptop cho IT",
 brief:"Laptop Dell của bạn (mã tài sản A-204) không lên nguồn từ sáng nay dù đã sạc 1 tiếng. Chiều 3 giờ bạn phải thuyết trình cho khách.\nHãy viết email cho bộ phận IT, nói rõ việc đã thử và xin hỗ trợ gấp.",
 pts:[["Mô tả lỗi (không bật được)",["won't (turn|start)","doesn't (turn|start)","not (turning|starting|working)","laptop","problem","issue"]],["Việc đã thử",["tried","charg","restart","plugged"]],["Mức khẩn (3 pm)",["3 ?(pm|p\\.m)","urgent","asap","presentation","today"]],["Xin hỗ trợ",["help","assist","support","could you","please","replacement"]]],
 phrases:[["My laptop won't turn on.","Laptop của tôi không bật lên được."],["I have already tried charging it for an hour.","Tôi đã thử sạc một tiếng rồi."],["Could someone take a look today?","Hôm nay có ai xem giúp được không?"]],
 model:"Hi IT Team,\n\nI have a problem with my Dell laptop, asset tag A-204. It won't turn on since this morning. I have already tried charging it for an hour and holding the power button, but nothing happens.\n\nThis is urgent because I have a client presentation at 3 pm today. Could someone take a look as soon as possible? If it can't be fixed, I would also need a loan laptop.\n\nThanks for your help,\nKhoi"},
{id:"quote",title:"Hỏi báo giá nhà cung cấp",
 brief:"Bạn cần 200 tủ gương kích thước 60x80 cm từ chị Chen, giao về TP.HCM trước 15/1.\nHãy xin báo giá, hỏi thời gian sản xuất và điều khoản thanh toán.",
 pts:[["Sản phẩm và số lượng (200)",["200","mirror","cabinet"]],["Kích thước 60x80",["60","80","size","dimension"]],["Hạn giao (15/1)",["january 15","jan(\\.)? 15","\\b15\\b","deliver"]],["Xin giá hoặc điều khoản",["quote","price","pricing","payment","lead time","terms"]]],
 phrases:[["I would like to request a quote for 200 units.","Tôi muốn xin báo giá cho 200 chiếc."],["Could you also confirm the lead time?","Chị cũng xác nhận giúp thời gian sản xuất nhé?"],["What are your payment terms?","Điều khoản thanh toán của chị là gì?"]],
 model:"Dear Ms. Chen,\n\nI would like to request a quote for 200 mirror cabinets, size 60 x 80 cm. We need them delivered to Ho Chi Minh City by January 15.\n\nCould you please send me your unit price and confirm the lead time for production? Also, what are your payment terms? If there is a discount for larger orders, please let me know.\n\nI would be grateful for your reply by next Wednesday.\n\nBest regards,\nKhoi Bui"},
{id:"thanks",title:"Cảm ơn đồng nghiệp",
 brief:"Trang đã đi làm thứ Bảy vừa rồi để đóng gói 300 đơn trong đợt Black Friday, nhờ vậy cả đội giao hàng đúng hạn.\nHãy viết email cảm ơn chân thành và hứa mời cô ấy ăn trưa.",
 pts:[["Lời cảm ơn",["thank","appreciate","grateful"]],["Việc cô ấy đã làm",["saturday","pack","300","orders","weekend","worked"]],["Tác động tích cực",["on time","deadline","team","customer","difference","helped"]],["Đề nghị đáp lễ (ăn trưa)",["lunch","treat","buy you","coffee","dinner"]]],
 phrases:[["I just wanted to say thank you.","Mình chỉ muốn nói lời cảm ơn."],["We couldn't have done it without you.","Không có bạn thì tụi mình đã không làm được."],["Lunch is on me this week.","Tuần này mình mời bạn ăn trưa."]],
 model:"Hi Trang,\n\nI just wanted to say thank you for working last Saturday. You helped us pack 300 orders during Black Friday, and because of you, every package left on time. We couldn't have done it without you. Our customers are happy, and the whole team really appreciates your effort.\n\nLunch is on me this week. Let me know which day works best for you! You truly made our week.\n\nThanks again,\nKhoi"},
{id:"invoice",title:"Nhắc thanh toán hóa đơn",
 brief:"Hóa đơn INV-1049 trị giá 2.450 USD gửi cho công ty Delta Home (anh Adams) đã quá hạn từ 30/11.\nHãy nhắc lịch sự, đính kèm bản sao hóa đơn và đề nghị thanh toán trước 23/12.",
 pts:[["Số hóa đơn và số tiền",["1049","2,?450","invoice"]],["Đã quá hạn (30/11)",["overdue","past due","november 30","nov(\\.)? 30","due on","outstanding","unpaid"]],["Yêu cầu thanh toán (trước 23/12)",["payment","pay","december 23","dec(\\.)? 23","\\b23\\b"]],["Đính kèm hoặc mời phản hồi",["attach","copy","let me know","if you have","questions"]]],
 phrases:[["This is a friendly reminder.","Đây là lời nhắc thân thiện."],["Our records show that the invoice is still unpaid.","Hồ sơ cho thấy hóa đơn vẫn chưa được thanh toán."],["Please let me know if there is any issue.","Nếu có vấn đề gì xin cho tôi biết."]],
 model:"Dear Mr. Adams,\n\nThis is a friendly reminder about invoice INV-1049 for $2,450. Our records show that it was due on November 30 and is still unpaid. I have attached a copy for your reference.\n\nCould you please arrange the payment by December 23? If you have already paid, please ignore this message. Please let me know if there is any issue with the invoice.\n\nThank you for your cooperation.\n\nBest regards,\nKhoi Bui\nVHG Pacific"},
{id:"review",title:"Trả lời đánh giá xấu của khách",
 brief:"Khách Linda để lại đánh giá 2 sao: ghế sofa giao trễ 1 tuần và đệm bị xẹp. Bạn trả lời công khai dưới đánh giá.\nHãy xin lỗi, nhận trách nhiệm và mời khách liên hệ để đổi đệm miễn phí.",
 pts:[["Cảm ơn và xin lỗi",["sorry","apolog","thank","regret"]],["Nhắc đúng vấn đề (trễ, đệm xẹp)",["late","delay","cushion","flat","sofa"]],["Giải pháp (đổi miễn phí)",["replace","free","refund","fix","new cushion","make (it|this) right"]],["Mời liên hệ",["contact","email","reach out","message","call","@"]]],
 phrases:[["Thank you for your honest feedback.","Cảm ơn góp ý thẳng thắn của chị."],["We are truly sorry about your experience.","Chúng tôi thật sự xin lỗi về trải nghiệm này."],["Please reach out to us so we can make this right.","Xin chị liên hệ để chúng tôi khắc phục."]],
 model:"Hi Linda,\n\nThank you for your honest feedback. We are truly sorry that your sofa arrived a week late and that the cushion went flat. This is not the experience we want for our customers.\n\nWe would like to send you a new cushion free of charge. Please reach out to us at support@example.com with your order number so we can make this right.\n\nSincerely,\nKhoi, Customer Care"}
];
T.forEach(t=>{ t.re=t.pts.map(p=>p[1].map(k=>new RegExp(k,"i"))); });

const wc = s => (s.match(/[A-Za-z0-9']+/g)||[]).length;
const VI = /[ăâđêôơưàáảãạằắẳẵặầấẩẫậèéẻẽẹềếểễệìíỉĩịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵ]/gi;
const today = () => { const d=new Date(); return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"); };
const store = k => (A.state.flags[k] = A.state.flags[k] || {});
const sents = m => { const o=[]; m.replace(/\b(Mr|Ms|Mrs|Dr|St|vs|etc|e\.g|i\.e)\./g,"$1\u2024").split(/\n+/).forEach(l=>{ (l.match(/[^.!?]+(?:[.!?]+(?=\s|$)|$)/g)||[]).forEach(s=>{ s=s.trim().replace(/\u2024/g,"."); if(s) o.push(s); }); }); return o; };
const enRatio = t => { const w=(t.toLowerCase().match(/\b[a-z]+\b/g)||[]); if(w.length<8) return 1; const S=/^(the|a|an|is|are|was|were|be|and|or|but|to|of|in|on|at|for|with|i|you|we|they|it|this|that|have|has|my|your|our|not|can|will|would|please|if|so|as|from|by|do|does|did)$/; return w.filter(x=>S.test(x)).length/w.length; };

const GREET = /^\s*(hi|hello|dear|hey|good (morning|afternoon|evening))\b/i;
const CLOSE = /^(?:[.!?\s]*)(best regards|kind regards|warm regards|regards|best wishes|best|sincerely|yours (sincerely|truly|faithfully)|thanks again|thanks|thank you|many thanks|cheers)\b/i;
function closing(text){
  const ls = text.split(/\n|(?<=[.!?])\s+(?=[A-Z])/).map(s=>s.trim()).filter(Boolean), tail = ls.slice(-4);
  for(let i=tail.length-1;i>=0;i--){
    if(!CLOSE.test(tail[i])) continue;
    const rest = tail[i].replace(CLOSE,"").replace(/^[\s,.!-]*(for [^,]*,)?/i,"").trim();
    const same = /^[A-Z][\p{L}.'-]+/u.test(rest) && rest.length<40;
    const next = tail[i+1] && /^[A-Z][\p{L}.'-]+(\s+\S+){0,3}$/u.test(tail[i+1]) && !CLOSE.test(tail[i+1]);
    return {has:true, name:!!(same||next)};
  }
  return {has:false,name:false};
}
function grade(t, text){
  const n = wc(text), low = text.toLowerCase();
  const hits = t.re.map(rs=>rs.some(r=>r.test(low)));
  const nh = hits.filter(Boolean).length;
  const greet = GREET.test(text), cl = closing(text);
  const lenOk = n>=50 && n<=180;
  let issues = null, gs = 100;
  try{ if(window.WriteCheck){ issues = WriteCheck.check(text); gs = WriteCheck.score(issues,text); } }catch(e){ issues=null; gs=100; }
  const pPts = Math.round(50*nh/hits.length), gPts = greet?8:0, cPts = (cl.has?6:0)+(cl.name?6:0);
  const lPts = lenOk?10:Math.round(10*Math.max(0,n<50?n/50:Math.max(0,1-(n-180)/60)));
  const grPts = Math.round(20*gs/100*Math.min(1,n/50));
  return {n,hits,greet,cl,lenOk,issues,gs,total:Math.min(n>260?70:100,pPts+gPts+cPts+lPts+grPts)};
}
const row = (ok,txt,extra) => `<div class="et-row ${ok?"y":"n"}"><i>${ok?"✓":"✗"}</i><span>${txt}</span>${extra?`<em>${extra}</em>`:""}</div>`;

route(/^\/email-task(?:\/([a-z]+))?$/, id=>{
  const v = view();
  if(!id){
    const f = store("emailTask"), done = T.filter(t=>f[t.id]>=70).length;
    v.innerHTML = `${A.backLink("/train","Luyện tập")}<div class="eyebrow reveal">Luyện viết</div><h1 class="display reveal" style="margin:4px 0">Viết email theo tình huống</h1><p class="sub reveal">12 tình huống công sở, mỗi bài có đề, ý cần có và email mẫu. Điểm cao nhất được lưu lại. Đã đạt 70+ điểm: ${done}/12.</p>
    <div class="et-list section">${T.map((t,i)=>{ const s=f[t.id]; return `<a class="glass et-card reveal" href="#/email-task/${t.id}"><span class="et-n">${i+1}</span><span class="t"><b>${esc(t.title)}</b><span>${t.pts.length} ý cần có</span></span>${s!=null?`<span class="et-best ${s>=70?"ok":""}">${s}/100</span>`:""}</a>`; }).join("")}</div>`;
    A.reveal && A.reveal(v); return;
  }
  const t = T.find(x=>x.id===id); if(!t) return A.go("/email-task");
  v.innerHTML = `${A.backLink("/email-task","Danh sách tình huống")}<div class="et-wrap"><section class="glass et-card2 reveal"><div class="eyebrow">Tình huống</div><h1 class="display" style="font-size:26px;margin:4px 0 6px">${esc(t.title)}</h1>
    <p class="sub et-brief">${esc(t.brief)}</p>
    <div class="small muted" style="margin-top:8px">Cần có trong email:</div>
    <ul class="et-pts" id="etPts">${t.pts.map(p=>`<li><i>•</i><span>${esc(p[0])}</span></li>`).join("")}</ul>
    <div class="small muted" style="margin-top:8px">Cụm nên dùng (chạm để nghe):</div>
    <div class="et-chips">${t.phrases.map((p,i)=>`<button class="et-chip" type="button" data-i="${i}"><span>🔊</span><span>${esc(p[0])}<small>${esc(p[1])}</small></span></button>`).join("")}</div>
    <textarea class="input et-ta" id="etTa" placeholder="Viết email bằng tiếng Anh..." spellcheck="false" autocapitalize="sentences"></textarea>
    <div class="et-bar"><span class="small muted"><span id="etWc">0</span> từ (nên 50–180)</span><button class="btn primary" id="etGo" type="button">Chấm</button></div>
    <div class="et-res" id="etRes" aria-live="polite"></div></section></div>`;
  const say = s => { try{ Speech.speak(s); }catch(e){} };
  $$(".et-chip",v).forEach(b=>b.onclick=()=>say(t.phrases[+b.dataset.i][0]));
  const ta=$("#etTa",v), res=$("#etRes",v); ta.oninput=()=>{ $("#etWc",v).textContent=wc(ta.value); };
  $("#etGo",v).onclick=()=>{
    const text = ta.value.replace(/\r\n?/g,"\n");
    if(wc(text)<3){ res.innerHTML=`<div class="et-hint">Bạn hãy viết vài câu email tiếng Anh trước đã nhé.</div>`; return; }
    const viPlain=new Set((text.toLowerCase().match(/\b(toi|muon|cua|khong|duoc|nhung|minh|nay|chung|cam on|xin loi|vui long|bao cao|gui|nhan|hang|ngay|thang)\b/g)||[]));
    if((text.match(VI)||[]).length>=3||viPlain.size>=3||enRatio(text)<.12){ res.innerHTML=`<div class="et-hint">Đoạn này có vẻ đang viết bằng tiếng Việt. Hãy viết email bằng tiếng Anh để được chấm điểm.</div>`; return; }
    const g = grade(t,text), f = store("emailTask"), xpd = store("emailTaskXP"), d = today();
    if(f[t.id]==null || g.total>f[t.id]) f[t.id]=g.total;
    let xp = false; if(xpd[t.id]!==d){ xpd[t.id]=d; A.addXP(5); xp=true; }
    A.save();
    const ok = g.total>=70, ni = g.issues?g.issues.length:null;
    const labels = g.issues?[...new Set(g.issues.map(x=>x.label))].slice(0,6):[];
    const msg = g.total>=85?"Rất tốt! Email đủ ý và đúng cấu trúc.":ok?"Khá ổn. Xem lại các mục còn thiếu bên dưới.":"Chưa đạt. Bổ sung các ý còn thiếu rồi chấm lại nhé.";
    res.innerHTML = `<div class="et-score ${ok?"ok":""}"><b>${g.total}</b><span>${msg}${xp?" +5 XP":""}<br>Điểm cao nhất: ${f[t.id]}/100</span></div>
      <div class="small muted"><b>Ý cần có (${g.hits.filter(Boolean).length}/${g.hits.length})</b></div>
      ${t.pts.map((p,i)=>row(g.hits[i],esc(p[0]))).join("")}
      <div class="small muted" style="margin-top:8px"><b>Cấu trúc</b></div>
      ${row(g.greet,"Lời chào (Hi / Dear / Hello ...)")}
      ${row(g.cl.has&&g.cl.name,g.cl.has?(g.cl.name?"Lời kết và tên người gửi":"Có lời kết nhưng thiếu tên bên dưới"):"Lời kết (Best regards / Thanks ...) và tên")}
      ${row(g.lenOk,"Độ dài 50–180 từ",g.n+" từ")}
      <div class="small muted" style="margin-top:8px"><b>Ngữ pháp</b></div>
      ${ni==null?row(true,"Chưa có công cụ kiểm tra ngữ pháp"):row(ni===0,ni===0?"Không thấy lỗi nào":`${ni} gợi ý: ${esc(labels.join(", "))}`)}
      <button class="btn" id="etModelBtn" type="button" style="margin-top:12px">Xem email mẫu</button><div id="etModel"></div>`;
    $("#etModelBtn",res).onclick=e=>{
      e.target.remove();
      $("#etModel",res).innerHTML = `<h3 style="margin:14px 0 6px">Email mẫu</h3>${sents(t.model).map((s,i)=>`<div class="et-s ${/^(hi|hello|dear)\b.*,$|,$/i.test(s)&&s.split(" ").length<5?"g":""}"><button type="button" data-i="${i}" aria-label="Nghe">🔊</button><span>${esc(s)}</span></div>`).join("")}`;
      const ss = sents(t.model); $$("#etModel button",res).forEach(b=>b.onclick=()=>say(ss[+b.dataset.i]));
    };
    res.scrollIntoView({behavior:"smooth",block:"start"});
  };
  A.reveal && A.reveal(v);
});
window.EmailTasks = {list:T, sents};
})();
