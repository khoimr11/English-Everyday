/* Cacao English — Thành ngữ thông dụng: 8 chủ đề × 10 câu, thẻ học + bài luyện 10 câu (3 kiểu trộn).
   Route: #/practice/idioms và #/practice/idioms/<chủ đề>. Điểm cao nhất lưu ở state.flags.idioms.
   Mỗi dòng: thành ngữ|nghĩa|c (thân mật) / n (trung tính)|ví dụ ([..] = thành ngữ)|dịch|từ bị khuyết|2 từ sai|tình huống|giải thích */
(function(){
const A = window.App; if (!A) return;
const {route,view,$,$$,esc} = A;

if (!document.querySelector('link[href*="css/drill.css"]')){ const l=document.createElement("link"); l.rel="stylesheet"; l.href="css/drill.css"; document.head.appendChild(l); }
if (!document.getElementById("id-style")){
  const s=document.createElement("style"); s.id="id-style";
  s.textContent=`
.id-wrap{padding-bottom:110px}
.id-card{padding:14px;border-radius:var(--r-lg);border:1px solid var(--stroke);border-left:5px solid var(--accent);background:var(--surface-hi);color:var(--ink);margin-bottom:10px;overflow-wrap:anywhere}
.id-head{display:flex;gap:10px;align-items:flex-start;justify-content:space-between}
.id-head>div{min-width:0}
.id-p{font-size:20px;font-weight:800}
.id-vi{font-size:14.5px;color:var(--ink2);margin-top:2px}
.id-tag{display:inline-block;margin-top:6px;font-size:11.5px;font-weight:700;color:var(--ink2);border:1px solid var(--stroke);border-radius:999px;padding:2px 9px}
.id-ex{flex:1;font-size:15px;line-height:1.45}
.id-row{margin:10px 0;padding-top:10px;border-top:1px dashed var(--stroke)}
.id-ex small{display:block;margin-top:3px;font-size:13.5px;color:var(--ink2)}
.id-wrap mark{background:color-mix(in oklab,var(--accent) 24%,transparent);color:var(--ink);font-weight:800;border-radius:6px;padding:0 3px}
.id-say{flex:0 0 auto;width:44px;height:44px;border-radius:50%;border:1px solid var(--stroke);background:var(--surface-hi);color:var(--ink);cursor:pointer;font-size:17px;line-height:1}
.id-main{font-size:21px;line-height:1.5;font-weight:700;overflow-wrap:anywhere}
.id-hint{margin-top:8px;font-size:14.5px;color:var(--ink2)}
.id-fb{margin-top:12px;padding:14px;border-radius:var(--r-lg);border:1px solid var(--stroke);border-left:5px solid var(--good);background:var(--surface-hi);color:var(--ink);font-size:14.5px;line-height:1.5;overflow-wrap:anywhere}
.id-fb.bad{border-left-color:var(--bad)}
#idNext{scroll-margin-bottom:120px}
.id-fb .id-head{margin-top:8px}
.id-miss{display:grid;gap:8px;margin:14px 0;text-align:left}
.id-miss>div{padding:10px 12px;border-radius:var(--r-md);border:1px solid var(--stroke);background:var(--surface-hi);color:var(--ink);overflow-wrap:anywhere}
.id-miss>div>span{display:block;font-size:13.5px;color:var(--ink2);margin-bottom:6px}
`;
  document.head.appendChild(s);
}

const N=10, TITLE="Thành ngữ thông dụng", BASE="/practice/idioms";
const RAW={
work:{e:"💼",name:"Công việc",d:`
on the same page|hiểu giống nhau, thống nhất cách hiểu|n|Before we start, let's make sure we're all [on the same page].|Trước khi bắt đầu, hãy chắc là mọi người đều hiểu giống nhau.|page|line,road|Đầu buổi họp, bạn muốn chắc cả nhóm hiểu mục tiêu như nhau.|Hình ảnh mọi người cùng đọc một trang sách nên nắm cùng một nội dung.
touch base|liên lạc nhanh để cập nhật tình hình|c|I'll [touch base] with you on Friday.|Thứ Sáu tôi sẽ liên lạc với bạn để cập nhật nhé.|base|floor,ground|Bạn hẹn đồng nghiệp tuần sau nhắn nhanh một câu xem việc tới đâu rồi.|Lấy từ bóng chày (chạm gôn). Dùng khi chỉ cần trao đổi ngắn.
call it a day|nghỉ tay, dừng việc cho hôm nay|c|It's almost seven; let's [call it a day].|Gần bảy giờ rồi, hôm nay làm đến đây thôi.|day|date,hour|Cả nhóm đã mệt và bạn đề nghị dừng việc, mai làm tiếp.|Dùng khi quyết định ngừng làm, dù việc có thể chưa xong.
get the ball rolling|khởi động, bắt tay vào việc đầu tiên|c|To [get the ball rolling], I'll share last month's numbers.|Để mở đầu, tôi sẽ trình bày số liệu tháng trước.|ball|wheel,stone|Cuộc họp chưa ai lên tiếng, bạn nói trước để mọi thứ bắt đầu.|Đẩy cho quả bóng lăn, tức là làm cho công việc bắt đầu chạy.
learn the ropes|học việc, làm quen cách làm|c|It took me a month to [learn the ropes] in my new job.|Tôi mất một tháng để quen việc ở chỗ làm mới.|ropes|strings,cables|Nhân viên mới đang tập làm quen quy trình của công ty.|Gốc từ thủy thủ phải học cách dùng dây thừng trên tàu.
pull your weight|làm đủ phần việc của mình|c|Everyone on the team needs to [pull their weight].|Ai trong nhóm cũng phải làm tròn phần việc của mình.|weight|height,load|Một thành viên cứ để người khác làm hết, bạn muốn người đó góp sức tương xứng.|Đổi tính từ sở hữu theo chủ ngữ: pull my/his/their weight.
cut corners|làm tắt, làm ẩu để đỡ tốn công, tốn tiền|n|We can't [cut corners] on safety.|Chúng ta không thể làm ẩu chuyện an toàn.|corners|edges,sides|Để kịp giao hàng, xưởng bỏ qua bước kiểm tra chất lượng.|Đi cắt qua góc cho nhanh. Luôn mang nghĩa chê.
think outside the box|nghĩ khác lối mòn, sáng tạo|n|This campaign needs us to [think outside the box].|Chiến dịch này cần chúng ta nghĩ khác đi.|box|room,frame|Cách cũ không còn hiệu quả, sếp muốn những ý tưởng thật mới.|"Cái hộp" là khuôn suy nghĩ quen thuộc.
burn the midnight oil|thức khuya làm việc, học bài|n|She's been [burning the midnight oil] to finish the report.|Cô ấy thức khuya suốt để làm xong báo cáo.|oil|lamp,candle|Ai đó làm việc đến tận khuya cho kịp hạn.|Thời chưa có điện, làm đêm thì phải đốt đèn dầu.
in the loop|được cập nhật thông tin|c|Please keep me [in the loop] about the launch.|Có gì về đợt ra mắt thì báo tôi biết nhé.|loop|circle,ring|Bạn đi công tác nhưng vẫn muốn được báo mọi diễn biến của dự án.|Hay đi với keep: keep someone in the loop. Trái nghĩa: out of the loop.
`},
time:{e:"⏰",name:"Thời gian",d:`
in the nick of time|vừa kịp lúc, suýt nữa thì trễ|n|We got to the station [in the nick of time].|Chúng tôi đến ga vừa kịp giờ.|nick|cut,edge|Bạn nộp hồ sơ đúng một phút trước khi cổng đóng.|"Nick" là vết khía nhỏ, ý nói đúng ngay vạch chót.
once in a blue moon|hiếm khi, năm thì mười họa|c|My brother calls me [once in a blue moon].|Anh tôi họa hoằn lắm mới gọi cho tôi.|blue|red,silver|Một người bạn cả năm mới rủ bạn đi ăn một lần.|"Trăng xanh" là hiện tượng rất hiếm gặp.
around the clock|suốt ngày đêm, liên tục 24 giờ|n|Nurses work [around the clock] to care for patients.|Các y tá thay nhau chăm bệnh nhân suốt ngày đêm.|clock|watch,hour|Tổng đài hỗ trợ hoạt động cả ngày lẫn đêm, không nghỉ.|Kim đồng hồ chạy hết vòng này đến vòng khác. Anh-Anh cũng nói round the clock.
behind the times|lạc hậu, không theo kịp thời đại|n|Our website is a bit [behind the times].|Trang web của chúng ta hơi lạc hậu rồi.|times|days,years|Một công ty vẫn nhận đơn bằng fax và không chịu dùng phần mềm.|Đi sau thời đại. Luôn dùng times số nhiều.
in the long run|về lâu dài|n|Buying good shoes saves money [in the long run].|Mua giày tốt thì về lâu dài lại đỡ tốn.|run|walk,road|Một khoản đầu tư ban đầu tốn kém nhưng nhiều năm sau mới thấy lợi.|So sánh với một cuộc chạy đường dài.
for the time being|tạm thời, trước mắt|n|You can use my desk [for the time being].|Trước mắt bạn cứ dùng tạm bàn của tôi.|being|staying,going|Máy mới chưa về nên tạm dùng máy cũ.|Hàm ý sau này sẽ thay đổi.
time flies|thời gian trôi nhanh thật|n|[Time flies] when you're having fun.|Đang vui thì thời gian trôi nhanh thật.|flies|runs,jumps|Bạn giật mình nhận ra mình đã làm ở công ty được năm năm rồi.|Thời gian như có cánh bay đi.
against the clock|chạy đua với thời gian|n|We're working [against the clock] to fix the website.|Chúng tôi đang chạy đua với thời gian để sửa trang web.|against|over,across|Còn đúng một tiếng mà việc còn cả đống, ai cũng cuống lên làm.|"Against" là đối đầu: đồng hồ là đối thủ.
kill time|giết thời gian|c|I played games to [kill time] at the airport.|Tôi chơi game ở sân bay cho hết giờ.|kill|beat,cut|Chuyến bay hoãn hai tiếng, bạn lướt điện thoại cho đỡ sốt ruột.|Làm việc gì đó chỉ để thời gian trôi qua.
about time|đáng lẽ phải xảy ra từ lâu rồi|c|You've finally cleaned your room. [About time]!|Cuối cùng con cũng dọn phòng. Đáng lẽ phải dọn lâu rồi!|About|Near,Over|Công ty rốt cuộc cũng thay cái máy in hỏng suốt cả năm, bạn thốt lên.|Thường có chút trách móc: "giờ mới chịu làm à".
`},
money:{e:"💰",name:"Tiền bạc",d:`
break the bank|tốn quá nhiều tiền, làm cháy túi|c|A weekend in Da Lat won't [break the bank].|Đi Đà Lạt cuối tuần không tốn kém lắm đâu.|bank|wallet,safe|Bạn trấn an bạn mình rằng món quà này không làm cạn túi đâu.|Hay dùng ở câu phủ định: won't break the bank.
cost an arm and a leg|tốn cả đống tiền|c|That sofa [cost an arm and a leg].|Cái sofa đó đắt cắt cổ.|leg|foot,hand|Tiền sửa xe ngốn mất gần ba tháng lương của bạn.|Đắt đến mức như phải đổi bằng tay chân.
make ends meet|xoay xở đủ sống|n|With two kids, it's hard to [make ends meet].|Nuôi hai con, xoay đủ tiền sống thật khó.|ends|sides,tips|Lương thấp, một gia đình chật vật lắm mới đủ trả các khoản hằng tháng.|Làm cho đầu thu khớp với đầu chi.
save for a rainy day|để dành phòng khi khó khăn|n|I put some money aside to [save for a rainy day].|Tôi bỏ riêng một ít tiền phòng lúc khó khăn.|rainy|snowy,windy|Bạn trích một phần lương cất đi, lỡ sau này có chuyện bất trắc.|"Ngày mưa" là lúc gặp chuyện không may.
tighten your belt|thắt lưng buộc bụng|n|Prices are up, so we have to [tighten our belts].|Giá tăng nên chúng tôi phải thắt lưng buộc bụng.|belts|shoes,ties|Thu nhập giảm, cả nhà quyết định cắt bớt chi tiêu.|Giống hệt cách nói của tiếng Việt.
money down the drain|tiền đổ sông đổ biển|c|The gym card I never use is [money down the drain].|Cái thẻ tập tôi chẳng bao giờ dùng đúng là tiền đổ sông đổ biển.|drain|pipe,road|Trả tiền cho một khóa học rồi không học buổi nào.|"Drain" là ống thoát nước: tiền trôi mất.
rip-off|vụ chém giá, thứ không đáng đồng tiền|c|Ten dollars for a bottle of water? What a [rip-off]!|Mười đô một chai nước? Chém đẹp quá!|rip|tear,cut|Một quán bán ly trà đá đắt gấp mười lần bình thường.|Từ lóng phổ biến, chê giá quá đáng so với chất lượng.
on a shoestring|với ngân sách eo hẹp|n|They started the business [on a shoestring].|Họ khởi nghiệp với số vốn rất ít.|shoestring|ribbon,thread|Nhóm bạn làm cả một bộ phim ngắn với kinh phí gần như không có gì.|"Shoestring" là dây giày, ý nói vốn mỏng.
loaded|rất giàu, nhiều tiền|c|Her uncle is [loaded]; he owns three hotels.|Chú cô ấy giàu lắm, có tới ba khách sạn.|loaded|packed,stuffed|Một người mua liền hai chiếc xe sang mà chẳng cần hỏi giá.|Tiếng lóng thân mật; không dùng khi nói chuyện trang trọng.
foot the bill|đứng ra trả tiền|n|The company will [foot the bill] for the trip.|Công ty sẽ chi tiền cho chuyến đi.|foot|leg,toe|Sau bữa liên hoan, sếp là người thanh toán toàn bộ.|Thường là khoản khá lớn mà ai đó phải gánh.
`},
feelings:{e:"💗",name:"Cảm xúc và sức khỏe",d:`
over the moon|vui sướng tột độ|c|She was [over the moon] about her new job.|Cô ấy mừng rơn vì có việc mới.|moon|sun,star|Bạn thân vừa biết mình đậu học bổng mơ ước.|Phổ biến nhất ở Anh, người Mỹ cũng hiểu.
under the weather|thấy không khỏe trong người|c|I'm feeling a bit [under the weather] today.|Hôm nay tôi thấy người hơi mệt.|weather|cloud,rain|Bạn nhắn xin nghỉ vì hơi sốt và uể oải.|Chỉ mệt, ốm nhẹ, không dùng cho bệnh nặng.
fed up|chán ngấy, bực mình|c|I'm [fed up] with all this traffic.|Tôi ngán cảnh kẹt xe này lắm rồi.|fed|eaten,filled|Nhiều tháng liền làm đi làm lại một việc nhàm chán, bạn ngán đến tận cổ.|Đi với with: fed up with something.
get on someone's nerves|làm ai khó chịu, ngứa mắt|c|His constant tapping [gets on my nerves].|Cái kiểu gõ bàn liên tục của anh ta làm tôi khó chịu.|nerves|veins,bones|Đồng nghiệp cứ bấm bút lách cách cả buổi làm bạn phát cáu.|Dẫm lên dây thần kinh của người khác.
have butterflies in your stomach|bồn chồn, hồi hộp|n|I always [have butterflies in my stomach] before a presentation.|Lần nào sắp thuyết trình tôi cũng bồn chồn.|butterflies|bees,birds|Vài phút trước buổi phỏng vấn, bụng bạn cứ nôn nao.|Cảm giác như có bướm bay trong bụng.
lose your temper|nổi nóng, mất bình tĩnh|n|Try not to [lose your temper] with the customer.|Cố đừng nổi nóng với khách nhé.|temper|mood,tone|Ai đó đang nói chuyện thì bỗng quát ầm lên vì giận.|"Temper" là tính khí; mất kiểm soát nó là nổi giận.
a weight off your shoulders|trút được gánh nặng|n|Paying off the loan was [a weight off my shoulders].|Trả xong khoản vay, tôi như trút được gánh nặng.|shoulders|arms,knees|Lo lắng mấy tháng trời, cuối cùng chuyện cũng được giải quyết và bạn nhẹ cả người.|Cũng nói a load off my mind.
freak out|hoảng lên, cuống cuồng|c|Don't [freak out], but I've lost the keys.|Đừng hoảng nhé, mình làm mất chìa khóa rồi.|freak|scare,shock|Thấy con gián bay vào phòng, bạn la hét loạn xạ.|Văn nói thân mật; tránh dùng trong email công việc.
feel blue|thấy buồn, xuống tinh thần|c|I [feel blue] when it rains all week.|Trời mưa cả tuần làm tôi buồn buồn.|blue|grey,green|Chủ nhật một mình, bạn thấy buồn man mác mà không rõ lý do.|Trong tiếng Anh màu xanh dương gắn với nỗi buồn.
on edge|căng thẳng, dễ giật mình cáu gắt|n|Everyone was [on edge] while waiting for the results.|Ai cũng căng như dây đàn khi chờ kết quả.|edge|side,line|Công ty sắp cắt giảm nhân sự, cả tuần nay ai cũng nơm nớp, động một tí là giật mình.|Như đang đứng sát mép vực.
`},
difficulty:{e:"🧗",name:"Khó và dễ",d:`
a piece of cake|dễ ợt|c|The test was [a piece of cake].|Bài kiểm tra dễ ợt.|cake|pie,bread|Bạn làm xong bài tập trong hai phút mà chẳng cần nghĩ.|Đừng nhầm: "easy as pie" mới dùng pie.
an uphill battle|cuộc chiến gian nan, việc rất chật vật|n|Getting new customers has been [an uphill battle].|Tìm khách mới lâu nay rất chật vật.|uphill|downhill,upstairs|Một thương hiệu nhỏ cố giành thị phần từ những ông lớn, tiến từng chút rất khó.|Đánh trận mà phải leo dốc.
out of your depth|gặp việc quá tầm, vượt quá khả năng|n|I felt [out of my depth] in my first week as a manager.|Tuần đầu làm quản lý, tôi thấy việc quá tầm mình.|depth|deep,height|Bạn được giao một mảng chuyên môn chưa hề biết, loay hoay mãi không hiểu gì.|Như lội ra chỗ nước sâu, chân không còn chạm đáy.
in hot water|gặp rắc rối, sắp bị khiển trách|c|He's [in hot water] for missing the deadline.|Anh ấy đang gặp rắc rối vì trễ hạn.|water|milk,oil|Bạn làm mất hồ sơ quan trọng và sắp bị sếp hỏi tội.|Rắc rối do mình gây ra, thường sẽ bị trách.
a tough nut to crack|bài toán khó, người khó thuyết phục|c|This bug is [a tough nut to crack].|Lỗi này đúng là khó nhằn.|nut|egg,shell|Đội kỹ thuật thử mọi cách mà vấn đề vẫn chưa có lời giải.|Quả hạch cứng khó đập vỡ.
easier said than done|nói thì dễ, làm mới khó|n|Saving half your salary is [easier said than done].|Để dành nửa tháng lương thì nói dễ hơn làm.|done|made,worked|Bạn bè khuyên "cứ bớt lo đi là được", bạn thấy đâu có đơn giản thế.|Dùng để đáp lại một lời khuyên nghe hay mà khó làm.
get the hang of|bắt đầu quen tay, nắm được cách làm|c|You'll soon [get the hang of] it.|Bạn sẽ sớm quen tay thôi.|hang|hand,hold|Tập lái xe vài buổi, bạn bắt đầu thấy điều khiển thuận hơn.|Theo sau là it hoặc V-ing.
jump through hoops|phải qua đủ thủ tục rắc rối|c|We had to [jump through hoops] to get the visa.|Chúng tôi phải qua đủ thứ thủ tục mới xin được visa.|hoops|rings,circles|Xin một chữ ký mà phải đi năm phòng ban, nộp cả xấp giấy.|Như thú làm xiếc phải nhảy qua vòng.
back to square one|trở lại vạch xuất phát|c|The client rejected the plan, so we're [back to square one].|Khách bác kế hoạch, thế là chúng tôi quay về con số không.|square|circle,line|Làm cả tháng thì hỏng, phải bắt đầu lại từ đầu.|Như quay lại ô đầu tiên trong một trò chơi.
the last straw|giọt nước tràn ly|n|When they cut our lunch break, it was [the last straw].|Đến khi họ cắt giờ nghỉ trưa thì đúng là giọt nước tràn ly.|straw|stick,leaf|Sau nhiều chuyện bực mình, thêm một chuyện nhỏ nữa khiến bạn quyết định nghỉ việc.|Cọng rơm cuối cùng làm gãy lưng lạc đà.
`},
communication:{e:"💬",name:"Giao tiếp",d:`
beat around the bush|nói vòng vo|c|Stop [beating around the bush] and tell me.|Đừng vòng vo nữa, nói đi.|bush|tree,grass|Ai đó muốn mượn tiền nhưng ngại, cứ né mà hỏi thăm chuyện đâu đâu.|Người Anh cũng nói beat about the bush.
get to the point|đi thẳng vào vấn đề chính|n|We're short of time, so please [get to the point].|Chúng ta ít thời gian, mời bạn vào thẳng ý chính.|point|dot,end|Bạn đề nghị người thuyết trình bỏ phần dẫn dắt và nói luôn kết luận.|"Point" là ý chính cần nói.
spill the beans|lỡ tiết lộ bí mật|c|Who [spilled the beans] about the surprise party?|Ai để lộ vụ tiệc bất ngờ vậy?|beans|peas,rice|Một người buột miệng nói ra món quà đang được giấu.|Làm đổ hạt đậu ra ngoài thì không giấu được nữa.
keep someone posted|cập nhật tin mới cho ai|n|I'll [keep you posted] on the delivery.|Có tin gì về đơn giao tôi sẽ báo bạn.|posted|mailed,sent|Bạn hứa hễ có diễn biến mới sẽ báo ngay cho khách.|"Posted" ở đây nghĩa là được báo tin.
get your wires crossed|hiểu lầm ý nhau|c|We [got our wires crossed] about the meeting time.|Chúng tôi hiểu nhầm nhau về giờ họp.|wires|ropes,cords|Bạn tưởng hẹn ở quán A, bạn kia lại tưởng quán B.|Như dây điện thoại bị đấu chéo.
word of mouth|truyền miệng|n|Most of our customers come through [word of mouth].|Phần lớn khách biết đến chúng tôi nhờ truyền miệng.|mouth|lips,tongue|Quán không quảng cáo nhưng đông khách vì người này kể cho người kia.|Hay đi với by hoặc through.
speak your mind|nói thẳng suy nghĩ của mình|n|She's not afraid to [speak her mind].|Cô ấy không ngại nói thẳng điều mình nghĩ.|mind|brain,head|Trong họp, một người dám nói rõ rằng mình không đồng ý.|Nói ra điều trong đầu, không rào đón.
small talk|chuyện xã giao|n|We made [small talk] while waiting for the lift.|Chúng tôi nói chuyện xã giao trong lúc đợi thang máy.|small|little,tiny|Gặp người lạ, bạn hỏi han thời tiết, đường sá cho đỡ ngại.|Đi với make: make small talk.
read between the lines|hiểu ẩn ý|n|[Reading between the lines], I think he wants to quit.|Đọc ẩn ý thì tôi nghĩ anh ấy muốn nghỉ.|lines|words,pages|Email viết rất lịch sự nhưng bạn nhận ra khách đang không hài lòng.|Nghĩa nằm giữa các dòng chữ.
on the tip of my tongue|sắp nhớ ra mà chưa nói được|n|Her name is [on the tip of my tongue].|Tên cô ấy ở ngay đầu lưỡi mà tôi chưa nhớ ra.|tongue|lip,mouth|Bạn biết chắc tên bộ phim nhưng nhất thời không bật ra được.|Giống "ở ngay đầu lưỡi" trong tiếng Việt.
`},
people:{e:"🧑‍🤝‍🧑",name:"Con người",d:`
a people person|người thích và giỏi giao tiếp|c|She's [a people person], so sales suits her.|Cô ấy rất giỏi giao thiệp nên hợp làm bán hàng.|people|human,crowd|Một người đi đâu cũng làm quen được và thích làm việc với khách.|Lời khen về tính hòa đồng.
lend a hand|giúp một tay|n|Could you [lend a hand] with these boxes?|Bạn giúp một tay bê mấy thùng này được không?|hand|arm,finger|Đồng nghiệp đang khuân đồ nặng, bạn chạy lại phụ.|Cũng nói give a hand.
a couch potato|người lười, suốt ngày nằm xem TV|c|Don't be [a couch potato]; come for a walk.|Đừng nằm ì một chỗ nữa, đi dạo đi.|potato|tomato,carrot|Cuối tuần nào anh bạn cũng chỉ nằm dài trên ghế xem phim.|"Couch" là ghế sofa.
the life of the party|người khuấy động bữa tiệc|c|Minh is always [the life of the party].|Minh lúc nào cũng là cây hài của bữa tiệc.|life|face,root|Có người đến là buổi tiệc rộn hẳn lên, ai cũng cười.|Anh-Anh hay nói the life and soul of the party.
a big mouth|người hay bép xép|c|Don't tell Tom; he has [a big mouth].|Đừng kể cho Tom, cậu ấy bép xép lắm.|mouth|tongue,lip|Kể bí mật cho người này thì hôm sau cả văn phòng đều biết.|Lời chê, chỉ dùng với người thân quen.
an early bird|người hay dậy sớm, đến sớm|c|My mum is [an early bird]; she's up at five.|Mẹ tôi quen dậy sớm, năm giờ đã thức.|bird|fish,cat|Năm giờ sáng bà đã dậy tập thể dục, ngày nào cũng vậy.|Trái nghĩa: a night owl (cú đêm).
down-to-earth|giản dị, thực tế, dễ gần|n|For a director, she's very [down-to-earth].|Là giám đốc nhưng chị ấy rất bình dị.|earth|floor,land|Một người nổi tiếng mà cư xử giản dị, không hề chảnh.|Chân chạm đất, không bay bổng kiêu kỳ.
a pain in the neck|người hoặc việc gây phiền phức|c|My neighbour can be [a pain in the neck].|Ông hàng xóm của tôi nhiều lúc phiền thật.|neck|back,leg|Một người cứ hay bắt bẻ, đòi hỏi làm ai cũng mệt.|Thân mật, hơi gắt; không nói thẳng vào mặt người đó.
a team player|người biết phối hợp vì tập thể|n|We're looking for [a team player].|Chúng tôi đang tìm người biết làm việc tập thể.|player|actor,gamer|Người này sẵn sàng chia việc và đặt mục tiêu chung lên trước.|Rất hay gặp trong tin tuyển dụng.
give someone the cold shoulder|cố tình lạnh nhạt với ai|c|After the argument, she [gave me the cold shoulder].|Sau trận cãi, cô ấy lạnh nhạt với tôi.|shoulder|back,arm|Bạn chào mà người kia cố tình quay đi, không đáp.|Chìa bờ vai lạnh lùng thay vì đón tiếp.
`},
decisions:{e:"⚖️",name:"Quyết định",d:`
on the fence|còn lưỡng lự, chưa ngả bên nào|c|I'm still [on the fence] about moving.|Tôi vẫn lưỡng lự chuyện chuyển nhà.|fence|wall,gate|Được hỏi chọn phương án nào, bạn vẫn chưa nghiêng về bên nào.|Ngồi trên hàng rào, chưa bước xuống bên nào.
sleep on it|để qua đêm suy nghĩ rồi quyết|n|Don't answer now; [sleep on it].|Đừng trả lời vội, để qua đêm nghĩ đã.|on|at,in|Được mời một công việc mới, bạn xin đến sáng mai mới trả lời.|Ngủ một giấc cho đầu óc tỉnh táo.
make up your mind|quyết định dứt khoát|n|[Make up your mind]: tea or coffee?|Quyết đi: trà hay cà phê?|mind|head,brain|Bạn mình đứng trước quầy mãi không chọn được, bạn giục chọn đi.|Đổi your theo chủ ngữ: make up my/her mind.
have second thoughts|đắn đo lại, đổi ý|n|He's [having second thoughts] about selling the car.|Anh ấy đang đắn đo lại chuyện bán xe.|thoughts|ideas,minds|Đã đồng ý rồi nhưng giờ bạn bắt đầu nghi ngờ quyết định đó.|Luôn dùng số nhiều: second thoughts.
up in the air|chưa ngã ngũ, còn bỏ ngỏ|c|Our holiday plans are still [up in the air].|Kế hoạch đi nghỉ vẫn chưa đâu vào đâu.|air|sky,wind|Chưa ai biết sự kiện có tổ chức không, mọi thứ còn treo.|Nói về kế hoạch, sự việc; on the fence nói về người.
call the shots|là người ra quyết định|c|In this house, my grandma [calls the shots].|Trong nhà này bà tôi là người quyết.|shots|hits,moves|Mọi việc lớn nhỏ trong dự án đều do một người quyết.|Người hô cú đánh là người nắm quyền.
go with your gut|làm theo trực giác|c|If you're not sure, [go with your gut].|Nếu không chắc thì cứ theo trực giác.|gut|belly,chest|Số liệu hai bên ngang nhau, bạn chọn theo linh cảm.|"Gut" là ruột, chỉ cảm giác bản năng.
play it by ear|tùy cơ ứng biến|c|We haven't booked anything; we'll [play it by ear].|Chúng tôi chưa đặt gì cả, đến đâu tính đến đó.|ear|eye,hand|Đi chơi không lên lịch trước, tới nơi thấy sao thì làm vậy.|Gốc là chơi nhạc bằng tai, không nhìn bản nhạc.
take the plunge|đánh liều làm một việc lớn|n|They finally [took the plunge] and got married.|Cuối cùng họ cũng quyết định cưới.|plunge|jump,drop|Ấp ủ mãi, bạn rốt cuộc dám nghỉ việc để mở quán riêng.|"Plunge" là lao mình xuống nước.
weigh up the pros and cons|cân nhắc được và mất|n|Let's [weigh up the pros and cons] first.|Mình cân nhắc lợi hại trước đã.|cons|negatives,costs|Trước khi mua nhà, bạn liệt kê điểm lợi và điểm hại ra giấy.|Người Mỹ thường nói weigh the pros and cons.
`}
};
const FORM={c:"Thân mật (casual)",n:"Trung tính (neutral)"};

const KEYS=Object.keys(RAW), G={};
KEYS.forEach(k=>{ const r=RAW[k];
  G[k]={e:r.e,name:r.name,items:r.d.trim().split("\n").map(l=>{ const [p,vi,form,raw,exvi,word,wrong,sit,note]=l.split("|");
    return {p,vi,form,raw,exvi,word,wrong:wrong.split(","),sit,note,ex:raw.replace(/[\[\]]/g,"")}; })};
});

/* ---- dựng câu hỏi ---- */
function mk(t,x,pool){
  const others=()=>A.shuffle(pool.filter(o=>o!==x)).slice(0,2);
  if(t==="mean") return {t,x,label:"Chọn nghĩa đúng",ans:x.vi,opts:A.shuffle([x.vi,...others().map(o=>o.vi)])};
  if(t==="sit") return {t,x,label:"Chọn tình huống phù hợp",ans:x.sit,opts:A.shuffle([x.sit,...others().map(o=>o.sit)])};
  return {t,x,label:"Hoàn thành thành ngữ",ans:x.word,opts:A.shuffle([x.word,...x.wrong])};
}
function makeRound(k){
  const pool=G[k].items, types=A.shuffle(Array.from({length:N},(_,i)=>["mean","gap","sit"][i%3]));
  return A.shuffle(pool.slice()).slice(0,N).map((x,i)=>mk(types[i],x,pool));
}

/* ---- giao diện ---- */
const best=k=>(A.state.flags.idioms||{})[k];
const hl=x=>esc(x.raw).replace(/\[/g,"<mark>").replace(/\]/g,"</mark>");
/* chỉ khoét đúng một từ bên trong phần thành ngữ */
const gapHtml=x=>esc(x.raw).replace(/\[([^\]]*)\]/,(m,s)=>s.replace(new RegExp("\\b"+x.word+"\\b"),"_____"));
const sayBtn=(text,label)=>`<button class="id-say" data-say="${esc(text)}" aria-label="${label}">🔊</button>`;
const exBlock=x=>`<div class="id-head"><div class="id-ex">${hl(x)}<small>${esc(x.exvi)}</small></div>${sayBtn(x.ex,"Nghe câu ví dụ")}</div>`;

route(/^\/practice\/idioms$/, ()=>{
  const v=view(), total=KEYS.reduce((n,k)=>n+G[k].items.length,0);
  v.innerHTML=`<div class="id-wrap">${A.backLink("/train","Luyện tập")}<div class="eyebrow">Idioms</div><h1 class="display">${TITLE}</h1>
    <p class="sub">${total} thành ngữ người Anh, Mỹ hay dùng, chia theo ${KEYS.length} chủ đề. Học thẻ trước, rồi làm ${N} câu: chọn nghĩa, hoàn thành thành ngữ và chọn tình huống.</p>
    <div class="dr-list">${KEYS.map(k=>{ const g=G[k], b=best(k); return `<a class="dr-row" href="#${BASE}/${k}"><span class="e">${g.e}</span><span class="t"><b>${esc(g.name)}</b><span>${g.items.length} thành ngữ</span></span><span class="dr-best ${b==null?"none":""}">${b==null?"Chưa làm":"Tốt nhất "+b+"/"+N}</span></a>`; }).join("")}</div></div>`;
});

route(new RegExp("^"+BASE+"/("+KEYS.join("|")+")$"), k=>{
  const v=view(), g=G[k], b=best(k);
  v.innerHTML=`<div class="id-wrap">${A.backLink(BASE,"Chủ đề")}<div class="eyebrow">${g.e} ${g.items.length} thành ngữ</div><h1 class="display">${esc(g.name)}</h1>
    <p class="sub">"Thân mật" hợp khi nói chuyện với bạn bè, đồng nghiệp quen. "Trung tính" dùng được cả ở chỗ làm.</p>
    <div class="dr-acts" style="margin:0 0 14px"><button class="btn primary" data-go>Luyện ${N} câu${b==null?"":" · Tốt nhất "+b+"/"+N}</button></div>
    ${g.items.map(x=>`<div class="id-card"><div class="id-head"><div><div class="id-p">${esc(x.p)}</div><div class="id-vi">${esc(x.vi)}</div><span class="id-tag">${FORM[x.form]}</span></div>${sayBtn(x.p,"Nghe thành ngữ")}</div>
      <div class="id-row">${exBlock(x)}</div></div>`).join("")}
    <div class="dr-acts"><button class="btn primary" data-go>Bắt đầu luyện tập</button></div></div>`;
  $$("[data-go]",v).forEach(el=>el.onclick=()=>quiz(k));
});

function quiz(k){
  const v=view(), hash=location.hash, qs=makeRound(k); let i=0, score=0; const missed=[];
  const back=()=>A.backLink(BASE+"/"+k,"Thoát");
  const show=()=>{
    const c=qs[i], x=c.x; let locked=false;
    const main = c.t==="gap" ? `<div class="id-main">${gapHtml(x)}</div><div class="id-hint">${esc(x.exvi)}</div>`
      : `<div class="dr-word">${esc(x.p)}</div>`;
    v.innerHTML=`<div class="id-wrap">${back()}<div class="dr-top"><div class="dr-bar"><i style="width:${(i+1)/qs.length*100}%"></i></div><div class="dr-n">${i+1}/${qs.length}</div></div>
      <div class="dr-q"><div class="dr-mode">${c.label}</div>${main}</div>
      <div class="dr-opts">${c.opts.map(o=>`<button class="opt" data-o="${esc(o)}">${esc(o)}</button>`).join("")}</div><div id="idFb"></div></div>`;
    window.scrollTo(0,0);
    $$(".opt",v).forEach(b=>b.onclick=()=>{
      if(locked) return; locked=true;
      const ok=b.dataset.o===c.ans, last=i>=qs.length-1;
      $$(".opt",v).forEach(o=>{ o.disabled=true; if(o.dataset.o===c.ans) o.classList.add("right"); });
      if(ok) score++; else { b.classList.add("wrong"); missed.push(x); }
      try{ Fun.sfx(ok?"right":"wrong"); }catch(e){}
      $("#idFb",v).innerHTML=`<div class="id-fb ${ok?"":"bad"}">${ok?"Chính xác!":"Chưa đúng."} <b>${esc(x.p)}</b> = ${esc(x.vi)} · ${FORM[x.form]}<div>${esc(x.note)}</div>${exBlock(x)}</div>
        <div class="dr-acts"><button class="btn primary" id="idNext">${last?"Xem kết quả":"Câu tiếp"}</button></div>`;
      const next=$("#idNext",v); next.onclick=()=>{ if(last) end(); else { i++; show(); } };
      next.scrollIntoView({block:"nearest",behavior:"smooth"});
      const n=i; A.later(()=>{ if(location.hash===hash && i===n && window.Speech) Speech.speak(x.ex); },250);
    });
  };
  const end=()=>{
    const f=A.state.flags; f.idioms=f.idioms||{}; const prev=f.idioms[k], isBest=prev==null||score>prev; if(isBest) f.idioms[k]=score;
    const xp=5+score, great=score>=8, fine=score>=6; A.addXP(xp); A.save();
    if(great){ try{ A.confetti(); Fun.sfx("level"); }catch(e){} }
    const msg=score===qs.length?"Trọn điểm, quá đỉnh!":great?"Rất tốt!":fine?"Khá ổn, thêm một lượt nữa nhé.":"Chưa chắc lắm, ôn lại các thành ngữ bên dưới nhé.";
    v.innerHTML=`<div class="id-wrap">${A.backLink(BASE,"Chủ đề")}<div class="dr-end"><div class="dr-big">${great?"🎉":fine?"👍":"💪"}</div><div class="dr-score">${score}/${qs.length}</div><p class="sub">${msg}${isBest&&prev!=null?" Kỷ lục mới!":""}</p><p class="muted small">+${xp} XP</p>
      ${missed.length?`<h3 style="text-align:left;margin:18px 0 0">Thành ngữ cần ôn (${missed.length})</h3><div class="id-miss">${missed.map(m=>`<div><b>${esc(m.p)}</b><span>${esc(m.vi)} · ${FORM[m.form]}</span>${exBlock(m)}</div>`).join("")}</div>`:`<p class="muted">Không sai câu nào.</p>`}
      <div class="dr-acts"><button class="btn primary" id="idAgain">Làm lượt nữa</button><a class="btn" href="#${BASE}/${k}">Xem lại thẻ học</a><a class="btn ghost" href="#${BASE}">Chọn chủ đề khác</a></div></div></div>`;
    window.scrollTo(0,0);
    $("#idAgain",v).onclick=()=>quiz(k);
  };
  show();
}
window.IdiomTopics={groups:G,makeRound};
})();
