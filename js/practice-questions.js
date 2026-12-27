/* Cacao English — Đặt câu hỏi đúng.
   8 bài, mỗi bài 1 thẻ quy tắc + 4 ví dụ nghe được, lỗi người Việt hay mắc và 12 câu (4 câu mỗi dạng).
   Q(ý muốn hỏi, [ĐÚNG, sai, sai], giải thích) — chọn câu hỏi đúng
   S([các phần của câu], vị trí phần sai (từ 0), phần sửa lại, giải thích) — tìm chỗ sai
   U(câu trả lời có [phần gạch chân], [ĐÚNG, sai, sai], giải thích) — đặt câu hỏi cho phần gạch chân */
(function(){
const A = window.App; if (!A) return;
const {route,view,$,$$,esc} = A;
if (!document.querySelector('link[href*="css/drill.css"]')){ const l=document.createElement("link"); l.rel="stylesheet"; l.href="css/drill.css"; document.head.appendChild(l); }
if (!document.getElementById("qq-css")){ const s=document.createElement("style"); s.id="qq-css"; s.textContent=`
.qq{padding-bottom:110px}
#qqNx{scroll-margin-bottom:120px}
.qq-card{padding:18px 16px;border-radius:var(--r-lg);border:1px solid var(--stroke);background:var(--surface-hi);margin:12px 0}
.qq-card h3{margin:0 0 6px;font-size:18px}
.qq-card p{margin:0 0 6px;line-height:1.55}
.qq-ex{display:flex;gap:10px;align-items:center;padding:10px 0;border-top:1px solid var(--stroke)}
.qq-ex:last-child{padding-bottom:0}
.qq .btn{min-height:44px}
.qq-q,.qq-ex div,.qq-mis,.qq-why,.qq-rv>div{overflow-wrap:anywhere}
.qq-ex .btn{flex:0 0 auto;min-width:44px;min-height:44px}
.qq-ex div{min-width:0}.qq-ex b{display:block;font-weight:600;line-height:1.4}.qq-ex span{font-size:13px;color:var(--ink3)}
.qq-q{font-size:20px;font-weight:700;line-height:1.45}
.qq u{text-decoration-thickness:2px;text-underline-offset:4px;text-decoration-color:var(--accent)}
.qq-why{margin-top:14px;padding:14px 16px;border-radius:var(--r-md);border:1px solid var(--stroke);border-left:4px solid var(--accent);background:var(--surface-hi);line-height:1.5}
.qq-why b.ok{color:var(--good)}.qq-why b.no{color:var(--bad)}
.qq-why .qq-ex{border:0;padding:10px 0 0}
.qq-rv{display:grid;gap:10px;text-align:left;margin:10px 0}
.qq-rv>div{padding:12px 14px;border-radius:var(--r-md);border:1px solid var(--stroke);background:var(--surface-hi);line-height:1.5}
.qq-rv .qq-ex{border:0;padding:0 0 6px}
.qq-rv small{display:block;color:var(--ink3)}
.qq-mis{padding:10px 0;border-top:1px solid var(--stroke);line-height:1.5}
.qq-mis s{color:var(--bad)}.qq-mis b{color:var(--good)}.qq-mis span{display:block;font-size:13px;color:var(--ink3)}
`; document.head.appendChild(s); }

const C = (h,vi,ex) => ({h,vi,ex});
const Q = (q,o,why) => ({t:"q",q,o,why});
const S = (p,bad,fix,why) => ({t:"s",p,bad,fix,why});
const U = (q,o,why) => ({t:"u",q,o,why});

const UNITS = [
{id:"yesno", e:"✅", name:"Câu hỏi Yes/No", sub:"be, do/does/did, have/has",
 card:C("Đưa trợ động từ lên đầu","Câu có <b>be</b> (am, is, are, was, were): đưa be lên trước chủ ngữ. Câu có động từ thường: thêm <b>do, does</b> hoặc <b>did</b> ở đầu, động từ chính về nguyên mẫu. Thì hoàn thành: đưa <b>have, has</b> lên đầu, sau đó là phân từ hai.",
  [["Are you busy this afternoon?","Chiều nay bạn bận không?"],["Does she work here?","Cô ấy làm ở đây phải không?"],["Did you get my email?","Bạn nhận được email của mình chưa?"],["Have you ever been to Hue?","Bạn đã đến Huế bao giờ chưa?"]]),
 mis:[["Are you like coffee?","Do you like coffee?","like là động từ thường nên hỏi bằng do, không dùng are."],["Does he lives near here?","Does he live near here?","Đã có does thì động từ không thêm s."],["Did you went home?","Did you go home?","Sau did là động từ nguyên mẫu."]],
 qs:[
  Q("Bạn muốn hỏi: “Bạn có thích trà không?”",["Do you like tea?","Are you like tea?","Do you likes tea?"],"like là động từ thường: Do + chủ ngữ + nguyên mẫu."),
  Q("Bạn muốn hỏi: “Anh ấy có ở văn phòng không?”",["Is he in the office?","Does he in the office?","Does he be in the office?"],"Câu không có động từ thường, chỉ có be: đưa is lên đầu."),
  Q("Bạn muốn hỏi: “Tối qua bạn ngủ ngon không?”",["Did you sleep well last night?","Did you slept well last night?","Were you sleep well last night?"],"Chuyện đã qua với động từ thường: Did + nguyên mẫu."),
  Q("Bạn muốn hỏi: “Chị ấy ăn trưa chưa?”",["Has she had lunch yet?","Has she have lunch yet?","Does she had lunch yet?"],"Thì hiện tại hoàn thành: Has + chủ ngữ + phân từ hai (had)."),
  S(["Does your brother","plays","football?"],1,"play","Đã có does thì động từ về nguyên mẫu."),
  S(["Do","your parents","at home now?"],0,"Are","Câu dùng be thì đưa be lên đầu: Are your parents at home now?"),
  S(["Did","she","bought the tickets?"],2,"buy the tickets?","Sau did dùng nguyên mẫu buy."),
  S(["Have you","ever eat","Korean food?"],1,"ever eaten","Have you ever + phân từ hai."),
  U("Yes, [she speaks] English.",["Does she speak English?","Does she speaks English?","Is she speak English?"],"Trả lời Yes, she speaks: câu hỏi dùng Does + nguyên mẫu."),
  U("No, [they weren't] at the party.",["Were they at the party?","Did they at the party?","Was they at the party?"],"Câu trả lời dùng weren't nên hỏi bằng Were."),
  U("Yes, [I finished] the report yesterday.",["Did you finish the report yesterday?","Have you finish the report yesterday?","Did you finished the report yesterday?"],"Có yesterday: hỏi bằng quá khứ đơn, Did + finish."),
  U("Yes, [he has] a driving licence.",["Does he have a driving licence?","Does he has a driving licence?","Is he have a driving licence?"],"have ở đây là “có”: Does he have…?")
 ]},
{id:"wh", e:"❔", name:"Câu hỏi Wh-", sub:"what, where, when, why, how",
 card:C("Từ để hỏi đứng đầu, rồi mới đến trợ động từ","Thứ tự: <b>từ để hỏi + trợ động từ (hoặc be) + chủ ngữ + động từ</b>. Ví dụ: Where <b>do</b> you <b>live</b>? Tiếng Việt để “ở đâu, cái gì” cuối câu, còn tiếng Anh đưa lên đầu và không được bỏ trợ động từ.",
  [["Where do you live?","Bạn sống ở đâu?"],["What are you doing?","Bạn đang làm gì?"],["When does the meeting start?","Khi nào cuộc họp bắt đầu?"],["Why did you leave so early?","Sao bạn về sớm vậy?"]]),
 mis:[["Where you live?","Where do you live?","Thiếu trợ động từ do."],["What you are doing?","What are you doing?","are phải đứng trước you."],["How to say this in English?","How do you say this in English?","Câu hỏi đầy đủ cần trợ động từ và chủ ngữ."]],
 qs:[
  Q("Bạn muốn hỏi: “Bạn làm nghề gì?”",["What do you do?","What you do?","What are you do?"],"What + do + you + do. Chữ do sau cùng là động từ chính."),
  Q("Bạn muốn hỏi: “Cô ấy đang đi đâu?”",["Where is she going?","Where she is going?","Where does she going?"],"Thì tiếp diễn: Where + is + she + V-ing."),
  Q("Bạn muốn hỏi: “Bạn đến đây khi nào?”",["When did you get here?","When you got here?","When did you got here?"],"Quá khứ: When + did + you + nguyên mẫu."),
  Q("Bạn muốn hỏi: “Cái từ này nghĩa là gì?”",["What does this word mean?","What means this word?","What is this word mean?"],"mean là động từ thường: What does … mean?"),
  S(["Why","you are","so tired?"],1,"are you","Trong câu hỏi, are đứng trước chủ ngữ."),
  S(["Where","does your sister","works?"],2,"work?","Đã có does thì động từ không thêm s."),
  S(["How","you go","to work every day?"],1,"do you go","Cần trợ động từ do trước chủ ngữ."),
  S(["What time","the shop does","open?"],1,"does the shop","Trợ động từ does đứng trước chủ ngữ the shop."),
  U("I live [in Da Nang].",["Where do you live?","Where you live?","When do you live?"],"Phần gạch chân là nơi chốn: Where do you live?"),
  U("The train leaves [at six o'clock].",["When does the train leave?","When does the train leaves?","Where does the train leave?"],"Hỏi thời gian bằng When; sau does là leave."),
  U("I'm learning English [because I need it for work].",["Why are you learning English?","Why you are learning English?","How are you learning English?"],"Phần gạch chân là lý do: Why."),
  U("We travelled [by train].",["How did you travel?","How did you travelled?","Why did you travel?"],"Hỏi phương tiện, cách thức: How.")
 ]},
{id:"howm", e:"🔢", name:"How much, many, long, often", sub:"số lượng, giá, thời gian, tần suất",
 card:C("Mỗi cụm hỏi một thứ","<b>How much</b> + danh từ không đếm được, hoặc hỏi giá. <b>How many</b> + danh từ đếm được số nhiều. <b>How long</b> hỏi bao lâu. <b>How often</b> hỏi mấy lần, thường xuyên không. Đã hỏi “bao lâu” thì không nói How long time.",
  [["How much is this jacket?","Cái áo khoác này giá bao nhiêu?"],["How many people are there in your team?","Nhóm bạn có bao nhiêu người?"],["How long have you worked here?","Bạn làm ở đây bao lâu rồi?"],["How often do you exercise?","Bạn tập thể dục bao lâu một lần?"]]),
 mis:[["How much people came?","How many people came?","people là danh từ đếm được số nhiều."],["How long time does it take?","How long does it take?","How long đã bao gồm nghĩa thời gian."],["How long do you live here? (đã ở đến giờ)","How long have you lived here?","Việc bắt đầu trong quá khứ và còn tiếp diễn dùng hiện tại hoàn thành."]],
 qs:[
  Q("Bạn muốn hỏi giá đôi giày.",["How much are these shoes?","How many are these shoes?","How much these shoes are?"],"Hỏi giá: How much + be + món đồ."),
  Q("Bạn muốn hỏi: “Bạn có mấy anh chị em?”",["How many brothers and sisters do you have?","How much brothers and sisters do you have?","How many brother and sister you have?"],"How many + danh từ số nhiều + do + chủ ngữ."),
  Q("Bạn muốn hỏi: “Đi đến đó mất bao lâu?”",["How long does it take to get there?","How long time does it take to get there?","How long it takes to get there?"],"How long + does it take…?"),
  Q("Bạn muốn hỏi: “Bạn bao lâu về thăm nhà một lần?”",["How often do you visit your family?","How often you visit your family?","How often are you visit your family?"],"Hỏi tần suất: How often + do + chủ ngữ + động từ."),
  S(["How much","meetings","do you have a day?"],0,"How many","meetings đếm được: How many."),
  S(["How many","money","do you need?"],0,"How much","money không đếm được: How much."),
  S(["How long","have you","know her?"],2,"known her?","Sau have dùng phân từ hai: known."),
  S(["How often","does he","goes to the gym?"],2,"go to the gym?","Đã có does thì động từ về nguyên mẫu."),
  U("I go swimming [twice a week].",["How often do you go swimming?","How long do you go swimming?","How often you go swimming?"],"twice a week là tần suất: How often."),
  U("The course lasts [three months].",["How long does the course last?","How often does the course last?","How long does the course lasts?"],"Khoảng thời gian kéo dài: How long."),
  U("This bag costs [200,000 dong].",["How much does this bag cost?","How many does this bag cost?","How much does this bag costs?"],"Hỏi giá: How much does … cost?"),
  U("We need [five] chairs.",["How many chairs do you need?","How much chairs do you need?","How many chair do you need?"],"Số đếm với danh từ số nhiều: How many chairs.")
 ]},
{id:"subject", e:"👥", name:"Hỏi chủ ngữ và tân ngữ", sub:"Who called you? / Who did you call?",
 card:C("Who làm, hay làm với who?","Hỏi <b>chủ ngữ</b> (ai/cái gì làm): Who/What đứng thay chủ ngữ, <b>không dùng do, does, did</b>: <b>Who called you?</b> (ai gọi bạn). Hỏi <b>tân ngữ</b> (làm với ai/cái gì): cần trợ động từ: <b>Who did you call?</b> (bạn gọi ai).",
  [["Who called you?","Ai gọi cho bạn?"],["Who did you call?","Bạn đã gọi cho ai?"],["What happened?","Có chuyện gì vậy?"],["What did you buy?","Bạn đã mua gì?"]]),
 mis:[["What did happen?","What happened?","What là chủ ngữ nên không cần did trong câu hỏi thường."],["Who you met yesterday?","Who did you meet yesterday?","Who là tân ngữ nên cần did."],["Who does want coffee?","Who wants coffee?","Hỏi chủ ngữ: chia động từ trực tiếp."]],
 qs:[
  Q("Bạn muốn biết ai là người làm vỡ cửa sổ.",["Who broke the window?","Who did broke the window?","Who did the window break?"],"Who là người làm, tức chủ ngữ: Who + động từ quá khứ."),
  Q("Bạn muốn biết Mai đã mời ai.",["Who did Mai invite?","Who invited Mai?","Who Mai invited?"],"Mai là người mời, Who là người được mời: cần did. “Who invited Mai?” nghĩa là ai mời Mai."),
  Q("Bạn muốn biết ai sống ở căn nhà đó.",["Who lives in that house?","Who living in that house?","Who does lives in that house?"],"Who chủ ngữ thường đi với động từ số ít: lives."),
  Q("Bạn muốn hỏi sếp đã nói gì.",["What did the boss say?","What said the boss?","What the boss said?"],"the boss là chủ ngữ, What là tân ngữ: What did … say?"),
  S(["What","did happened","at the meeting?"],1,"happened","What là chủ ngữ: dùng thẳng happened."),
  S(["Who","you saw","at the airport?"],1,"did you see","Who là tân ngữ: cần did + see."),
  S(["Who","teach","you English last year?"],1,"taught","Hỏi chủ ngữ về quá khứ: Who taught…?"),
  S(["What","do you","usually ate for breakfast?"],2,"usually eat for breakfast?","Sau do là động từ nguyên mẫu."),
  U("[Tom] paid the bill.",["Who paid the bill?","Who did pay for Tom?","What did Tom pay?"],"Phần gạch chân là chủ ngữ: Who paid…?"),
  U("I phoned [my manager].",["Who did you phone?","Who phoned you?","Who you phoned?"],"Phần gạch chân là tân ngữ: Who did you phone?"),
  U("[A loud noise] woke me up.",["What woke you up?","What did you wake up?","What did wake up you?"],"Cái gì đánh thức bạn: What là chủ ngữ."),
  U("She is reading [a detective story].",["What is she reading?","Who is reading a detective story?","What she is reading?"],"Phần gạch chân là vật được đọc: What is she reading?")
 ]},
{id:"prep", e:"🔚", name:"Giới từ ở cuối câu hỏi", sub:"Who are you talking to?",
 card:C("Giới từ ở lại sau động từ","Trong văn nói thường ngày, từ để hỏi đứng đầu còn giới từ <b>ở lại cuối câu</b>: <b>Who are you talking to?</b> Đừng bỏ giới từ. Văn rất trang trọng có thể viết “To whom are you talking?”.",
  [["Who are you talking to?","Bạn đang nói chuyện với ai?"],["What are you looking for?","Bạn đang tìm gì?"],["Where are you from?","Bạn quê ở đâu?"],["What is this used for?","Cái này dùng để làm gì?"]]),
 mis:[["Who did you go with whom?","Who did you go with?","Chỉ cần một từ để hỏi."],["What are you listening?","What are you listening to?","listen đi với to, hỏi vẫn phải giữ to."],["With who are you going?","Who are you going with?","Văn nói đặt with cuối câu."]],
 qs:[
  Q("Bạn muốn hỏi: “Bạn đang chờ ai?”",["Who are you waiting for?","Who are you waiting?","Who you are waiting for?"],"wait đi với for, giữ for ở cuối."),
  Q("Bạn muốn hỏi: “Họ đang nói về cái gì?”",["What are they talking about?","What are they talking?","About what they are talking?"],"talk about: about ở cuối câu."),
  Q("Bạn muốn hỏi: “Bạn đã đi với ai?”",["Who did you go with?","Who did you go?","Who you went with?"],"Quá khứ: Who did you go + with?"),
  Q("Bạn muốn hỏi: “Email này gửi từ ai?”",["Who is this email from?","Who is this email?","Who this email is from?"],"from đứng cuối để hỏi nguồn gốc."),
  S(["What","are you","looking?"],2,"looking for?","Muốn hỏi “đang tìm gì” phải có for: looking for."),
  S(["Who","does this bag","belong?"],2,"belong to?","belong đi với to."),
  S(["Which company","do you","work for it?"],2,"work for?","Đã hỏi Which company thì không thêm it."),
  S(["What","you are","interested in?"],1,"are you","are đứng trước chủ ngữ you."),
  U("I'm writing to [a customer].",["Who are you writing to?","Who you are writing to?","Who is writing to you?"],"Phần gạch chân đứng sau to nên câu hỏi giữ to ở cuối."),
  U("He comes from [Canada].",["Where does he come from?","Where does he come?","Where he comes from?"],"come from: Where does he come from?"),
  U("We were laughing at [a funny video].",["What were you laughing at?","What were you laughing?","Who was laughing at you?"],"laugh at: giữ at ở cuối."),
  U("She shares a flat with [her cousin].",["Who does she share a flat with?","Who does she share a flat?","Who she shares a flat with?"],"share with: Who … with?")
 ]},
{id:"indirect", e:"🔁", name:"Câu hỏi gián tiếp", sub:"Could you tell me where…?",
 card:C("Sau cụm mở đầu, trở lại trật tự câu kể","Sau <b>Could you tell me…, Do you know…, I wonder…</b> thì viết <b>chủ ngữ trước động từ</b> và <b>bỏ do, does, did</b>. Câu hỏi Yes/No thì dùng <b>if</b> hoặc <b>whether</b>.",
  [["Could you tell me where the station is?","Bạn chỉ giúp nhà ga ở đâu được không?"],["Do you know what time it starts?","Bạn biết mấy giờ bắt đầu không?"],["I wonder why he left.","Không biết sao anh ấy đi."],["Can you tell me if this seat is free?","Cho mình hỏi ghế này còn trống không?"]]),
 mis:[["Can you tell me where is it?","Can you tell me where it is?","Sau Can you tell me, it đứng trước is."],["Do you know where does she live?","Do you know where she lives?","Bỏ does, động từ thêm s trở lại."],["I want to know do you agree.","I want to know if you agree.","Câu Yes/No gián tiếp dùng if."]],
 qs:[
  Q("Bạn muốn hỏi lịch sự nhà vệ sinh ở đâu.",["Could you tell me where the toilet is?","Could you tell me where is the toilet?","Could you tell me where the toilet?"],"where + chủ ngữ + is."),
  Q("Bạn muốn hỏi: “Bạn có biết khi nào họ đến không?”",["Do you know when they will arrive?","Do you know when will they arrive?","Do you know when will arrive they?"],"Sau Do you know: when + they + will."),
  Q("Bạn muốn hỏi: “Cho mình hỏi cửa hàng còn mở không?”",["Can you tell me if the shop is still open?","Can you tell me is the shop still open?","Can you tell me if is the shop still open?"],"Câu Yes/No: if + chủ ngữ + động từ."),
  Q("Bạn muốn hỏi: “Bạn biết cái này giá bao nhiêu không?”",["Do you know how much this costs?","Do you know how much does this cost?","Do you know how much costs this?"],"Bỏ does: how much this costs."),
  S(["Can you tell me","where","is the post office?"],2,"the post office is?","Chủ ngữ đứng trước is."),
  S(["Do you know","what time","does the film start?"],2,"the film starts?","Bỏ does, viết the film starts."),
  S(["I wonder","why","did she say no."],2,"she said no.","Bỏ did, chia quá khứ: she said."),
  S(["Could you tell me","do you have","any rooms free?"],1,"if you have","Câu Yes/No gián tiếp: if + you have."),
  U("The bank is [next to the market].",["Do you know where the bank is?","Do you know where is the bank?","Do you know where does the bank?"],"Hỏi nơi chốn: where the bank is."),
  U("The class finishes [at nine].",["Can you tell me when the class finishes?","Can you tell me when does the class finish?","Can you tell me where the class finishes?"],"Hỏi giờ: when the class finishes."),
  U("[Yes], Lan speaks French.",["Do you know if Lan speaks French?","Do you know does Lan speak French?","Do you know if does Lan speak French?"],"Trả lời Yes nên là câu Yes/No: if Lan speaks."),
  U("He is crying [because he lost his phone].",["Do you know why he is crying?","Do you know why is he crying?","Do you know when he is crying?"],"Hỏi lý do: why he is crying.")
 ]},
{id:"tag", e:"🏷️", name:"Câu hỏi đuôi", sub:"isn't it? don't you?",
 card:C("Trước khẳng định, đuôi phủ định","Câu trước khẳng định thì đuôi phủ định, câu trước phủ định thì đuôi khẳng định. Đuôi <b>lặp lại trợ động từ hoặc be</b> và dùng đại từ. Động từ thường thì dùng <b>do, does, did</b>. Đặc biệt: <b>I'm late, aren't I?</b> và <b>Let's go, shall we?</b>",
  [["It's hot today, isn't it?","Hôm nay nóng nhỉ?"],["You work here, don't you?","Bạn làm ở đây đúng không?"],["She didn't call, did she?","Cô ấy không gọi, phải không?"],["Let's take a break, shall we?","Mình nghỉ chút nhé?"]]),
 mis:[["You are Vietnamese, is it?","You are Vietnamese, aren't you?","Không dùng “is it” cho mọi câu như “phải không” trong tiếng Việt."],["He likes football, isn't he?","He likes football, doesn't he?","likes là động từ thường nên đuôi dùng does."],["They can't swim, can't they?","They can't swim, can they?","Câu trước phủ định thì đuôi khẳng định."]],
 qs:[
  Q("Bạn muốn xác nhận người kia đến từ Huế.",["You're from Hue, aren't you?","You're from Hue, isn't it?","You're from Hue, don't you?"],"Câu dùng are nên đuôi là aren't you."),
  Q("Bạn muốn xác nhận cô ấy làm ở ngân hàng.",["She works at a bank, doesn't she?","She works at a bank, isn't she?","She works at a bank, don't she?"],"works, ngôi she: doesn't she."),
  Q("Bạn muốn xác nhận họ chưa ăn.",["They haven't eaten, have they?","They haven't eaten, haven't they?","They haven't eaten, did they?"],"Câu phủ định với haven't: đuôi have they."),
  Q("Bạn muốn rủ cả nhóm bắt đầu.",["Let's start, shall we?","Let's start, don't we?","Let's start, aren't we?"],"Let's đi với đuôi shall we."),
  S(["The weather","is lovely,","doesn't it?"],2,"isn't it?","Câu dùng is nên đuôi dùng isn't."),
  S(["Your brother","went home,","wasn't he?"],2,"didn't he?","went là động từ thường quá khứ: didn't he."),
  S(["You don't","like durian either,","don't you?"],2,"do you?","Câu phủ định thì đuôi khẳng định."),
  S(["I'm","next,","isn't I?"],2,"aren't I?","Tiếng Anh chuẩn dùng aren't I."),
  U("Yes, [it is] a nice café.",["It's a nice café, isn't it?","It's a nice café, doesn't it?","It's a nice café, isn't this café?"],"Đuôi dùng be và đại từ it."),
  U("No, [he can't] drive.",["He can't drive, can he?","He can't drive, can't he?","He can't drive, does he?"],"Phủ định can't: đuôi can he."),
  U("Yes, [we met] last year.",["We met last year, didn't we?","We met last year, haven't we?","We met last year, weren't we?"],"met là quá khứ đơn: didn't we."),
  U("Yes, [she will] be there.",["She'll be there, won't she?","She'll be there, isn't she?","She'll be there, doesn't she?"],"'ll là will: đuôi won't she.")
 ]},
{id:"polite", e:"💼", name:"Câu hỏi lịch sự nơi công sở", sub:"Would you mind…, Do you happen to know…",
 card:C("Hỏi mềm, nghe dễ chịu","<b>Would you mind + V-ing?</b> (phiền bạn… được không; đáp “Not at all” là đồng ý). <b>Could you possibly + V?</b> <b>Do you happen to know + câu gián tiếp?</b> <b>Would it be possible to + V?</b> <b>I was wondering if you could + V.</b>",
  [["Would you mind closing the door?","Phiền bạn đóng cửa giúp được không?"],["Do you happen to know where Mr. Nam is?","Bạn có tình cờ biết anh Nam ở đâu không?"],["Would it be possible to reschedule?","Mình dời lịch được không ạ?"],["Could you possibly send me the file?","Bạn gửi giúp mình tệp được không?"]]),
 mis:[["Would you mind to help me?","Would you mind helping me?","Sau mind là V-ing."],["Do you happen to know where is the file?","Do you happen to know where the file is?","Đây là câu gián tiếp: the file đứng trước is."],["Could you possible send it?","Could you possibly send it?","Cần trạng từ possibly."]],
 qs:[
  Q("Bạn muốn nhờ đồng nghiệp gửi lại báo cáo.",["Would you mind sending the report again?","Would you mind to send the report again?","Would you mind send the report again?"],"Would you mind + V-ing."),
  Q("Bạn muốn hỏi xem người kia có biết số máy lẻ của phòng kế toán không.",["Do you happen to know the accounts extension?","Are you happen to know the accounts extension?","Do you happen know the accounts extension?"],"Do you happen to + nguyên mẫu."),
  Q("Bạn muốn xin dời buổi họp.",["Would it be possible to move the meeting?","Would it possible to move the meeting?","Would it be possible move the meeting?"],"Would it be possible to + động từ."),
  Q("Bạn muốn nhờ sếp xem bản nháp.",["Could you possibly look at my draft?","Could you possible look at my draft?","Could you possibly to look at my draft?"],"Could you possibly + nguyên mẫu không to."),
  S(["Would you mind","wait","a few minutes?"],1,"waiting","mind đi với V-ing."),
  S(["Do you happen to know","when","is the deadline?"],2,"the deadline is?","Câu gián tiếp: chủ ngữ đứng trước is."),
  S(["I was wondering","if could you","join the call."],1,"if you could","Sau if là chủ ngữ rồi mới đến could."),
  S(["Would it be possible","having","the figures today?"],1,"to have","Would it be possible to + động từ."),
  U("The client is arriving [at ten].",["Do you happen to know what time the client is arriving?","Do you happen to know what time is the client arriving?","Do you happen to know where the client is arriving?"],"Hỏi giờ, giữ trật tự câu kể: the client is arriving."),
  U("The spare keys are [in the top drawer].",["Could you tell me where the spare keys are?","Could you tell me where are the spare keys?","Could you tell me what the spare keys are?"],"Hỏi nơi chốn: where the spare keys are."),
  U("We can offer [a ten percent discount].",["Could you tell me what discount you can offer?","Could you tell me what discount can you offer?","Could you tell me when you can offer a discount?"],"Hỏi mức giảm giá: what discount you can offer."),
  U("[Ms. Hoa] is in charge of this project.",["Do you happen to know who is in charge of this project?","Do you happen to know who does in charge of this project?","Do you happen know who is in charge of this project?"],"who là chủ ngữ của is nên giữ who is in charge.")
 ]}
];
const cap = s => s.charAt(0).toUpperCase()+s.slice(1);
const full = x => x.t==="s" ? cap(x.p.map((t,i)=>i===x.bad?x.fix:t).join(" ").replace(/\s+/g," ").trim()) : x.o[0];
/* phần trong [ ] là phần được gạch chân */
const mark = t => esc(t).replace(/\[(.+?)\]/g,"<u>$1</u>");
const ans = x => x.t==="s" ? x.p[x.bad] : x.o[0];
const fixText = x => x.t==="s" ? `“${x.p[x.bad]}” → “${x.fix}”` : "";
const MODE = {q:"Chọn câu hỏi đúng",s:"Tìm chỗ sai",u:"Đặt câu hỏi cho phần gạch chân"};
const say = t => `<button class="btn icon sm" data-say="${esc(t)}" aria-label="Nghe">${A.ic("speaker")}</button>`;
const best = id => ((A.state.flags.questions||{})[id]);
const BASE = "/practice/questions";
const TITLE = "Đặt câu hỏi đúng";

route(/^\/practice\/questions$/, ()=>{
  const v=view();
  const done=UNITS.filter(u=>best(u.id)!=null).length;
  v.innerHTML=`<div class="qq">${A.backLink("/train","Luyện tập")}<div class="eyebrow">Bài học và luyện tập</div><h1 class="display">${esc(TITLE)}</h1><p class="sub">8 bài về câu hỏi Yes/No, Wh-, câu hỏi gián tiếp, câu hỏi đuôi và cách hỏi lịch sự nơi công sở. Đọc quy tắc, nghe ví dụ rồi làm 12 câu. Bạn đã làm ${done}/${UNITS.length} bài.</p>
    <div class="dr-list">${UNITS.map(u=>{ const b=best(u.id); return `<a class="dr-row" href="#${BASE}/${u.id}"><span class="e">${u.e}</span><span class="t"><b>${esc(u.name)}</b><span>${esc(u.sub)}</span></span><span class="dr-best ${b==null?"none":""}">${b==null?"Chưa làm":"Tốt nhất "+b+"/"+u.qs.length}</span></a>`; }).join("")}</div></div>`;
});

route(/^\/practice\/questions\/(\w+)$/, id=>{
  const v=view(); const u=UNITS.find(x=>x.id===id);
  if(!u){ v.innerHTML=`${A.backLink(BASE,TITLE)}<p class="sub">Không tìm thấy bài này.</p>`; return; }
  const back=A.backLink(BASE,TITLE);
  const top=()=>window.scrollTo({top:0,behavior:"instant"});

  const lesson=()=>{
    const c=u.card;
    v.innerHTML=`<div class="qq">${back}<div class="eyebrow">Bài học</div><h1 class="display">${esc(u.name)}</h1>
      <div class="qq-card"><h3>${esc(c.h)}</h3><p>${c.vi}</p>${c.ex.map(([en,vi])=>`<div class="qq-ex">${say(en)}<div><b>${esc(en)}</b><span>${esc(vi)}</span></div></div>`).join("")}</div>
      <div class="qq-card"><h3>Lỗi người Việt hay mắc</h3>${u.mis.map(([no,yes,note])=>`<div class="qq-mis"><s>${esc(no)}</s><br><b>${esc(yes)}</b><span>${esc(note)}</span></div>`).join("")}</div>
      <div class="dr-acts"><button class="btn primary lg" id="qqGo">Làm ${u.qs.length} câu</button></div></div>`;
    $("#qqGo",v).onclick=quiz;
  };

  const quiz=()=>{
    const qs=A.shuffle(u.qs.slice()); let i=0, score=0; const missed=[];
    const show=()=>{
      const x=qs[i], spot=x.t==="s";
      /* phần câu "tìm chỗ sai" giữ thứ tự trong câu, còn lại xáo trộn */
      const opts = spot ? x.p.map((t,k)=>[String(k),t]) : A.shuffle(x.o.slice()).map(o=>[o,o]);
      const right = spot ? String(x.bad) : x.o[0];
      v.innerHTML=`<div class="qq">${back}<div class="dr-top"><div class="dr-bar"><i style="width:${i/qs.length*100}%"></i></div><div class="dr-n">${i+1}/${qs.length}</div></div><div class="dr-q"><div class="dr-mode">${MODE[x.t]}</div><div class="qq-q">${spot?esc(x.p.join(" ")):mark(x.q)}</div></div><div class="dr-opts">${opts.map(([val,text])=>`<button class="opt" data-o="${esc(val)}">${esc(text)}</button>`).join("")}</div><div id="qqFb" aria-live="polite"></div></div>`;
      top();
      $$(".opt",v).forEach(b=>b.onclick=()=>{
        const ok=b.dataset.o===right;
        $$(".opt",v).forEach(o=>{ o.disabled=true; if(o.dataset.o===right) o.classList.add("right"); });
        if(ok) score++; else { b.classList.add("wrong"); missed.push({x,picked:b.textContent}); }
        try{ Fun.sfx(ok?"right":"wrong"); }catch(e){}
        const s=full(x);
        $("#qqFb",v).innerHTML=`<div class="qq-why"><b class="${ok?"ok":"no"}">${ok?"Đúng rồi!":"Chưa đúng."}</b>${spot?`<div>Sửa: ${esc(fixText(x))}</div>`:""}<div>${esc(x.why)}</div><div class="qq-ex">${say(s)}<div><b>${esc(s)}</b></div></div></div>
          <div class="dr-acts"><button class="btn primary" id="qqNx">${i+1<qs.length?"Câu tiếp":"Xem kết quả"}</button></div>`;
        const nx=$("#qqNx",v); nx.onclick=()=>{ i++; i<qs.length?show():end(); };
        nx.scrollIntoView({behavior:"smooth",block:"nearest"});
      });
    };

    const end=()=>{
      const f=A.state.flags; f.questions=f.questions||{}; const prev=f.questions[u.id]; const isBest=prev==null||score>prev; if(isBest) f.questions[u.id]=score;
      const n=qs.length, xp=5+score;
      A.addXP(xp); A.save();
      if(score>=n*.8){ try{ A.confetti(); Fun.sfx("level"); }catch(e){} }
      const msg=score===n?"Trọn điểm, quá đỉnh!":score>=n*.8?"Rất tốt!":score>=n*.5?"Khá ổn, làm thêm một lượt nữa nhé.":"Chưa chắc lắm, đọc lại quy tắc rồi thử lại nhé.";
      const next=UNITS[UNITS.indexOf(u)+1];
      const review=missed.map(({x,picked})=>{
        const s=full(x);
        return `<div><div class="qq-ex">${say(s)}<div><b>${esc(s)}</b></div></div>${x.t==="s"?"":`<small>${x.t==="u"?"Câu trả lời: ":""}${mark(x.q)}</small>`}<small>Bạn chọn: ${esc(picked)} · ${x.t==="s"?"Sửa: "+esc(fixText(x)):"Đáp án: "+esc(ans(x))}</small>${esc(x.why)}</div>`;
      }).join("");
      v.innerHTML=`<div class="qq">${back}<div class="dr-end"><div class="dr-big">${score>=n*.8?"🎉":score>=n*.5?"👍":"💪"}</div><div class="dr-score">${score}/${n}</div><p class="sub">${msg}${isBest&&prev!=null&&score>prev?" Kỷ lục mới của bài này.":""}</p><p class="muted small">+${xp} XP</p>
        ${missed.length?`<h3 style="text-align:left;margin:18px 0 0">Xem lại câu sai (${missed.length})</h3><div class="qq-rv">${review}</div>`:`<p class="muted">Không sai câu nào.</p>`}
        <div class="dr-acts">${next?`<a class="btn primary" href="#${BASE}/${next.id}">Bài tiếp: ${esc(next.name)}</a>`:""}<button class="btn" id="qqAgain">Làm lại bài này</button><button class="btn" id="qqRead">Đọc lại quy tắc</button><a class="btn" href="#${BASE}">Chọn bài khác</a></div></div></div>`;
      top();
      $("#qqAgain",v).onclick=quiz;
      $("#qqRead",v).onclick=()=>{ lesson(); top(); };
    };
    show();
  };
  lesson();
});
})();
