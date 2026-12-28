/* Cacao English — Câu tường thuật (reported speech).
   6 bài, mỗi bài 1 thẻ giải thích + 4 ví dụ nghe được, lỗi hay mắc và 12 câu.
   G(câu nói trực tiếp, [ĐÚNG, sai, sai], giải thích) — chọn câu tường thuật đúng
   F(câu nói trực tiếp, câu có ___, [ĐÚNG, sai, sai], giải thích) — điền chỗ trống
   S(câu nói trực tiếp, [các phần của câu], vị trí phần sai (từ 0), phần sửa lại, giải thích) — tìm chỗ sai
   M([[trực tiếp, tường thuật] x3], giải thích) — nối cặp
   Lưu ý khi thêm câu: không dùng dạng “không lùi thì” làm phương án sai, vì nhiều khi nó vẫn đúng. */
(function(){
const A = window.App; if (!A) return;
const {route,view,$,$$,esc} = A;
if (!document.querySelector('link[href*="css/drill.css"]')){ const l=document.createElement("link"); l.rel="stylesheet"; l.href="css/drill.css"; document.head.appendChild(l); }
if (!document.getElementById("rp-css")){ const s=document.createElement("style"); s.id="rp-css"; s.textContent=`
.rp{padding-bottom:110px}
#rpNx{scroll-margin-bottom:120px}
.rp-card{padding:18px 16px;border-radius:var(--r-lg);border:1px solid var(--stroke);background:var(--surface-hi);margin:12px 0}
.rp-card h3{margin:0 0 6px;font-size:18px}
.rp-card p{margin:0 0 6px;line-height:1.55}
.rp-ex{display:flex;gap:10px;align-items:center;padding:10px 0;border-top:1px solid var(--stroke)}
.rp-ex:last-child{padding-bottom:0}
.rp-ex .btn{flex:0 0 auto;min-width:44px;min-height:44px}
.rp-ex div{min-width:0}.rp-ex b{display:block;font-weight:600;line-height:1.4}.rp-ex span{font-size:13px;color:var(--ink3)}
.rp-q{font-size:20px;font-weight:700;line-height:1.45}
.rp-d{margin:0 0 8px;line-height:1.5;color:var(--ink3)}
.rp-why{margin-top:14px;padding:14px 16px;border-radius:var(--r-md);border:1px solid var(--stroke);border-left:4px solid var(--accent);background:var(--surface-hi);line-height:1.5}
.rp-why b.ok{color:var(--good)}.rp-why b.no{color:var(--bad)}
.rp-why .rp-ex{border:0;padding:10px 0 0}
.rp-match{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.rp-match>div{display:grid;gap:10px;align-content:start}
.rp-match .opt{min-width:0;font-size:14px;text-align:left;overflow-wrap:anywhere}
.rp-match .opt.sel{border-color:var(--accent);box-shadow:0 0 0 2px var(--accent)}
.rp-match .opt.right{border-color:var(--good);box-shadow:0 0 0 2px var(--good)}
.rp-match .opt.wrong{border-color:var(--bad);box-shadow:0 0 0 2px var(--bad)}
.rp-rv{display:grid;gap:10px;text-align:left;margin:10px 0}
.rp-rv>div{padding:12px 14px;border-radius:var(--r-md);border:1px solid var(--stroke);background:var(--surface-hi);line-height:1.5}
.rp-rv .rp-ex{border:0;padding:0 0 6px}
.rp-rv small{display:block;color:var(--ink3)}
.rp-mis{padding:10px 0;border-top:1px solid var(--stroke);line-height:1.5}
.rp-mis s{color:var(--bad)}.rp-mis b{color:var(--good)}.rp-mis span{display:block;font-size:13px;color:var(--ink3)}
`; document.head.appendChild(s); }

const C = (h,vi,ex) => ({h,vi,ex});
const G = (d,o,why) => ({t:"g",d,o,why});
const F = (d,q,o,why) => ({t:"f",d,q,o,why});
const S = (d,p,bad,fix,why) => ({t:"s",d,p,bad,fix,why});
const M = (pairs,why) => ({t:"m",pairs,why});

const UNITS = [
{id:"saytell", e:"🗣️", name:"said và told", sub:"Có người nghe hay không",
 card:C("Nhìn xem phía sau có người nghe không","<b>tell</b> đi ngay với người nghe: <b>told me</b>, <b>told Lan</b>. <b>say</b> không đi thẳng với người nghe: <b>said (that)…</b>, muốn nhắc người nghe thì viết <b>said to me</b> (cũng đúng, nhưng ít gặp hơn told me khi tường thuật). Một số cụm cố định: <b>tell the truth, tell a lie, tell a story</b>; <b>say hello, say sorry, say goodbye</b>.",
  [["She said she was busy.","Cô ấy nói cô ấy bận. (không nhắc người nghe)"],["She told me she was busy.","Cô ấy bảo tôi là cô ấy bận."],["He said goodbye to everyone.","Anh ấy chào tạm biệt mọi người."],["My grandfather told us a funny story.","Ông tôi kể cho chúng tôi một câu chuyện vui."]]),
 mis:[["He said me he was tired.","He told me he was tired.","say không đi thẳng với người nghe."],["She told that she was late.","She said that she was late.","tell cần có người nghe phía sau."],["Tell to him the news.","Tell him the news.","Sau tell không có to trước người nghe."]],
 qs:[
  G("Nam: “I am hungry.” (Nam đang nói với bạn.)",["Nam told me he was hungry.","Nam said me he was hungry.","Nam told that he was hungry."],"Có người nghe (me) thì dùng told me. said me và told that đều sai."),
  G("Lan: “I like my new job.” (Không nhắc người nghe.)",["Lan said she liked her new job.","Lan told she liked her new job.","Lan said her she liked her new job."],"Không có người nghe thì dùng said."),
  F("Minh: “I can help you.”","Minh ___ me that he could help me.",["told","said","spoke"],"Ngay sau chỗ trống là người nghe (me): told."),
  F("Hoa: “The shop is closed.”","Hoa ___ that the shop was closed.",["said","told","talked"],"Sau chỗ trống là that, không có người nghe: said."),
  F("Cậu bé không nói dối.","The boy always ___ the truth.",["tells","says","speaks to"],"Cụm cố định: tell the truth."),
  F("Cô ấy chào lúc đến.","She came in and ___ hello to the whole team.",["said","told","talked"],"Cụm cố định: say hello (to someone)."),
  S("Mai: “I am leaving.”",["Mai","said me","that she was leaving."],1,"told me","Có người nghe thì dùng told me."),
  S("Tom: “I have a meeting.”",["Tom told","to me","that he had a meeting."],1,"me","told đi thẳng với người nghe, không có to."),
  S("The manager: “The report is good.”",["The manager","told","that the report was good."],1,"said","Không có người nghe nên không dùng told."),
  S("Bà kể chuyện cho cháu nghe.",["My grandma","said us a story","before bed."],1,"told us a story","Kể chuyện là tell a story: told us a story."),
  M([["An, to me: “I'm ready.”","An told me she was ready."],["An: “I'm tired.”","An said she was tired."],["An: “Sorry!”","An said sorry."]],"Có người nghe dùng told, không có thì said. Lời xin lỗi là say sorry."),
  M([["Ben, to us: “I live here.”","Ben told us he lived there."],["Ben: “Goodbye!”","Ben said goodbye."],["Ben, to Kim: “I need money.”","Ben told Kim he needed money."]],"Người nghe đứng ngay sau told. say goodbye là cụm cố định.")
 ]},
{id:"tense", e:"⏪", name:"Lùi thì", sub:"am → was, will → would, did → had done",
 card:C("Động từ tường thuật ở quá khứ thì thường lùi một bậc","Sau <b>said / told</b>: am/is → <b>was</b>, do → <b>did</b>, am doing → <b>was doing</b>, did / have done → <b>had done</b>, will → <b>would</b>, can → <b>could</b>, may → <b>might</b>. <b>could, would, should, might</b> giữ nguyên.<br><b>Không bắt buộc lùi:</b> nếu điều đó đến giờ vẫn đúng hoặc là sự thật hiển nhiên (He said Hanoi <b>is</b> the capital), hay khi câu gốc ở quá khứ đơn (She said she <b>saw</b> it cũng được). <b>must</b> có thể giữ nguyên hoặc đổi thành <b>had to</b>. Trong bài này, các dạng không lùi còn đúng không bao giờ bị tính là sai.",
  [["He said he was working.","Trực tiếp: “I am working.”"],["She said she had lost her keys.","Trực tiếp: “I have lost my keys.”"],["They said they would wait.","Trực tiếp: “We will wait.”"],["The teacher said water boils at one hundred degrees.","Sự thật hiển nhiên nên giữ hiện tại được; boiled cũng đúng."]]),
 mis:[["He said he will came.","He said he would come.","Sau would là động từ nguyên mẫu."],["She said she had went home.","She said she had gone home.","Sau had là phân từ hai."],["He said I am a student. (kể lại lời của anh ấy)","He said he was a student.","Tường thuật thì phải đổi ngôi I thành he."]],
 qs:[
  G("Linh: “I am very tired.”",["Linh said she was very tired.","Linh said she were very tired.","Linh said I was very tired."],"am lùi thành was, I đổi thành she."),
  G("Paul: “I will send the file.”",["Paul said he would send the file.","Paul said he would sent the file.","Paul said he would sending the file."],"will lùi thành would, sau đó là động từ nguyên mẫu."),
  G("Vy: “I have finished my homework.”",["Vy said she had finished her homework.","Vy said she had finish her homework.","Vy said she had finishing her homework."],"have finished lùi thành had finished."),
  F("Huy: “I can't swim.”","Huy said he ___ swim.",["couldn't","didn't can","couldn't to"],"can't lùi thành couldn't, không có to."),
  F("Nga: “I am cooking dinner.”","Nga said she ___ dinner.",["was cooking","was cook","were cooking"],"am cooking lùi thành was cooking."),
  F("Sam: “I saw that film.”","Sam said he ___ that film.",["had seen","had saw","had see"],"Quá khứ đơn lùi thành had seen. Giữ nguyên saw cũng được chấp nhận trong thực tế."),
  F("Ann: “It may rain.”","Ann said it ___ rain.",["might","might to","mights"],"may lùi thành might. might không thêm s, không có to."),
  S("Jack: “I don't eat meat.”",["Jack said","he didn't","ate meat."],2,"eat meat.","Sau didn't là động từ nguyên mẫu."),
  S("Bình: “I have broken my phone.”",["Bình said","he had broke","his phone."],1,"he had broken","Sau had là phân từ hai: broken."),
  S("Emma: “I will be late.”",["Emma told me","she would","is late."],2,"be late.","Sau would là be."),
  M([["“I am happy.”","She said she was happy."],["“I will be happy.”","She said she would be happy."],["“I have been happy here.”","She said she had been happy there."]],"am → was, will → would, have been → had been. here thường đổi thành there."),
  M([["“I work at night.”","He said he worked at night."],["“I am working tonight.”","He said he was working that night."],["“I have worked all night.”","He said he had worked all night."]],"Mỗi thì lùi một bậc: work → worked, am working → was working, have worked → had worked.")
 ]},
{id:"timeplace", e:"🗓️", name:"Đổi thời gian, nơi chốn", sub:"tomorrow → the next day, here → there",
 card:C("Kể lại lúc khác, ở chỗ khác thì đổi mốc","Khi kể lại muộn hơn: <b>today → that day</b>, <b>tonight → that night</b>, <b>tomorrow → the next day / the following day</b>, <b>yesterday → the day before / the previous day</b>, <b>next week → the following week</b>, <b>last week → the week before</b>, <b>now → then</b>, <b>ago → before</b>, <b>here → there</b>, <b>this → that</b>.<br>Nếu kể lại ngay trong ngày hoặc ngay tại chỗ đó thì giữ nguyên <b>tomorrow, here</b> vẫn đúng. Vì vậy các câu dưới đây đều được kể lại <b>vài tuần sau, ở một nơi khác</b>.",
  [["He said he would call the next day.","Trực tiếp: “I will call tomorrow.”"],["She said she had arrived the day before.","Trực tiếp: “I arrived yesterday.”"],["They said they were busy that week.","Trực tiếp: “We are busy this week.”"],["He said he had moved there two years before.","Trực tiếp: “I moved here two years ago.”"]]),
 mis:[["She said she would come the next tomorrow.","She said she would come the next day.","Đổi cả cụm, không ghép next với tomorrow."],["He said he had left the before day.","He said he had left the day before.","before đứng sau day."],["She said she had met him two days before ago.","She said she had met him two days before.","before đã thay cho ago."]],
 qs:[
  G("Vài tuần sau, ở nơi khác. Tú: “I will pay tomorrow.”",["Tú said he would pay the next day.","Tú said he would pay the day before.","Tú said he would pay the previous day."],"tomorrow đổi thành the next day."),
  G("Vài tuần sau, ở nơi khác. Hà: “I was sick yesterday.”",["Hà said she had been sick the day before.","Hà said she had been sick the next day.","Hà said she had been sick the following day."],"yesterday đổi thành the day before."),
  G("Vài tuần sau, ở nơi khác. Leo: “I like working here.”",["Leo said he liked working there.","Leo said he liked working the there.","Leo said he liked working at there."],"here đổi thành there, trước there không thêm at hay the."),
  F("Vài tuần sau. Mia: “I am leaving today.”","Mia said she was leaving ___.",["that day","the day that","that the day"],"today đổi thành that day."),
  F("Vài tuần sau. Đức: “I got married two years ago.”","Đức said he had got married two years ___.",["before","ago before","the before"],"ago đổi thành before."),
  F("Vài tuần sau. Kim: “We will move next month.”","Kim said they would move ___ month.",["the following","the previous","following the"],"next month đổi thành the following month."),
  F("Vài tuần sau. Bảo: “I am busy now.”","Bảo said he was busy ___.",["then","than","the then"],"now đổi thành then. than là từ dùng để so sánh."),
  S("Vài tuần sau. Nhi: “I bought it last week.”",["Nhi said","she had bought it","the week ago."],2,"the week before.","last week đổi thành the week before."),
  S("Vài tuần sau, ở nơi khác. Ken: “I will finish this week.”",["Ken said","he would finish","that the week."],2,"that week.","this week đổi thành that week."),
  S("Vài tuần sau. Thu: “I have an exam tomorrow.”",["Thu said she had","an exam","the following tomorrow."],2,"the following day.","Dùng the following day, không ghép với tomorrow."),
  M([["“I'll do it tomorrow.”","He said he would do it the next day."],["“I did it yesterday.”","He said he had done it the day before."],["“I'm doing it today.”","He said he was doing it that day."]],"tomorrow → the next day, yesterday → the day before, today → that day."),
  M([["“I met her here.”","He said he had met her there."],["“I met her last year.”","He said he had met her the year before."],["“I'll meet her next year.”","He said he would meet her the following year."]],"here → there, last year → the year before, next year → the following year.")
 ]},
{id:"questions", e:"❓", name:"Tường thuật câu hỏi", sub:"asked if…, asked where I lived",
 card:C("Câu hỏi được kể lại có trật tự như câu kể","Câu hỏi Yes/No: <b>asked (me) if / whether</b> + chủ ngữ + động từ. Câu hỏi có từ để hỏi: <b>asked (me) where / what / why…</b> + chủ ngữ + động từ. Không đảo ngữ, không mượn <b>do / does / did</b>, cuối câu dùng dấu chấm. Lùi thì như câu kể, và cũng được giữ nguyên nếu thông tin vẫn còn đúng.",
  [["He asked me if I was free.","Trực tiếp: “Are you free?”"],["She asked where I lived.","Trực tiếp: “Where do you live?”"],["They asked whether I had eaten.","Trực tiếp: “Have you eaten?”"],["He asked me what time the meeting started.","Trực tiếp: “What time does the meeting start?”"]]),
 mis:[["He asked where did I live.","He asked where I lived.","Không đảo ngữ, không mượn did."],["She asked me do I like tea.","She asked me if I liked tea.","Câu hỏi Yes/No cần if hoặc whether."],["He asked that what I wanted.","He asked what I wanted.","Đã có từ để hỏi thì không thêm that."]],
 qs:[
  G("He asked me: “Where do you work?”",["He asked me where I worked.","He asked me where did I work.","He asked me where worked I."],"Sau từ để hỏi là chủ ngữ rồi mới đến động từ."),
  G("She asked me: “Are you hungry?”",["She asked me if I was hungry.","She asked me if was I hungry.","She asked me that I was hungry."],"Câu hỏi Yes/No: asked if + chủ ngữ + động từ."),
  G("He asked me: “Did you lock the door?”",["He asked me if I had locked the door.","He asked me if had I locked the door.","He asked me did I had locked the door."],"Dùng if, không đảo ngữ. did lock lùi thành had locked."),
  F("She asked me: “Can you drive?”","She asked me ___ drive.",["whether I could","whether could I","that could I"],"whether + chủ ngữ + could."),
  F("The guard asked us: “What are you doing?”","The guard asked us what ___.",["we were doing","were we doing","did we do"],"Không đảo ngữ: what we were doing."),
  F("Mum asked me: “Why are you late?”","Mum asked me why ___ late.",["I was","was I","did I be"],"why + chủ ngữ + động từ: why I was late."),
  F("He asked her: “How old is your son?”","He asked her how old ___.",["her son was","was her son","did her son be"],"how old + chủ ngữ + was."),
  S("She asked me: “Where is the station?”",["She asked me","where was","the station."],1,"where the station was (đưa was ra cuối câu)","Câu tường thuật không đảo ngữ: where the station was."),
  S("He asked me: “Do you speak French?”",["He asked me","do I speak","French."],1,"if I spoke","Bỏ do, thêm if."),
  S("They asked: “When will the train arrive?”",["They asked","when would","the train arrive."],1,"when the train would arrive (would đứng sau the train)","Chủ ngữ đứng trước would: when the train would arrive."),
  M([["“Are you OK?”","She asked if I was OK."],["“Where are you?”","She asked where I was."],["“Who are you?”","She asked who I was."]],"Câu Yes/No dùng if. Câu có từ để hỏi giữ nguyên từ đó, rồi đến I was."),
  M([["“What do you want?”","He asked what I wanted."],["“Do you want it?”","He asked if I wanted it."],["“Why do you want it?”","He asked why I wanted it."]],"Không còn do. Câu Yes/No thêm if.")
 ]},
{id:"requests", e:"🙏", name:"Yêu cầu và mệnh lệnh", sub:"asked me to…, told me not to…",
 card:C("Người nghe + to + động từ","Lời nhờ: <b>asked someone to do</b>. Mệnh lệnh: <b>told someone to do</b>. Câu phủ định: đặt <b>not</b> trước <b>to</b> (<b>told me not to go</b>). Lời khuyên, cảnh báo, nhắc nhở cũng theo mẫu này: <b>advised / warned / reminded someone (not) to do</b>. Các từ như <b>please</b> bỏ đi khi kể lại.",
  [["She asked me to open the window.","Trực tiếp: “Can you open the window, please?”"],["The doctor told him to rest.","Trực tiếp: “Get some rest.”"],["Dad told us not to stay up late.","Trực tiếp: “Don't stay up late.”"],["He reminded me to bring my passport.","Trực tiếp: “Remember to bring your passport.”"]]),
 mis:[["He told me open the door.","He told me to open the door.","Thiếu to."],["She asked me don't be late.","She asked me not to be late.","Kể lại câu phủ định dùng not to + động từ, không giữ don't."],["He said me to wait.","He told me to wait.","say không dùng theo mẫu say someone to do."]],
 qs:[
  G("The teacher said to us: “Sit down.”",["The teacher told us to sit down.","The teacher told us sit down.","The teacher said us to sit down."],"Mệnh lệnh: told someone to + động từ."),
  G("Lan said to me: “Please help me.”",["Lan asked me to help her.","Lan asked me helping her.","Lan asked to me to help her."],"Lời nhờ: asked me to help. Sau asked không có to trước me."),
  G("The nurse said to him: “Don't eat anything.”",["The nurse told him not to eat anything.","The nurse told him don't eat anything.","The nurse told him to don't eat anything."],"Phủ định: told him not to + động từ."),
  F("My boss said to me: “Can you send the file, please?”","My boss asked me ___ the file.",["to send","send","sending"],"asked someone to + động từ nguyên mẫu."),
  F("Mum said to me: “Don't touch the stove.”","Mum told me ___ the stove.",["not to touch","to not touching","don't touch"],"not đứng trước to."),
  F("Phúc said to me: “Remember to call your father.”","Phúc ___ me to call my father.",["reminded","remembered","said"],"Nhắc người khác nhớ làm gì: remind someone to do."),
  F("The guard said to them: “Don't go in there. It's dangerous.”","The guard warned them ___ in there.",["not to go","not go","to not going"],"warn someone not to do."),
  S("The coach said to us: “Run faster.”",["The coach","told to us","to run faster."],1,"told us","told đi thẳng với người nghe."),
  S("She said to me: “Please wait here.”",["She asked me","waiting","there."],1,"to wait","asked me to wait."),
  S("Dad said to Tí: “Don't play in the street.”",["Dad told Tí","to not playing","in the street."],1,"not to play","Phủ định: not to + động từ nguyên mẫu."),
  M([["“Close the door.”","He told me to close the door."],["“Don't close the door.”","He told me not to close the door."],["“Could you open the window, please?”","He asked me to open the window."]],"Mệnh lệnh dùng told, lời nhờ lịch sự dùng asked, phủ định thêm not trước to."),
  M([["“You should see a doctor.”","She advised me to see a doctor."],["“Don't forget to see the doctor.”","She reminded me to see the doctor."],["“Please take me to a doctor.”","She asked me to take her to a doctor."]],"Lời khuyên: advise. Lời nhắc: remind. Lời nhờ: ask.")
 ]},
{id:"verbs", e:"🎯", name:"Động từ tường thuật (B2)", sub:"suggest, promise, refuse, admit và hơn thế",
 card:C("Mỗi động từ đi với một mẫu","<b>+ to V</b>: promise, refuse, offer, agree.<br><b>+ V-ing</b>: suggest, admit, deny (suggest và admit còn đi được với <b>that</b> + mệnh đề).<br><b>+ người + to V</b>: advise, warn, invite, persuade.<br><b>+ giới từ + V-ing</b>: apologize for, insist on, accuse someone of.<br>Không nói <b>suggest to do</b> hay <b>suggest someone to do</b>.",
  [["He suggested taking a taxi.","Trực tiếp: “Let's take a taxi.”"],["She promised to pay me back.","Trực tiếp: “I'll pay you back, I promise.”"],["They refused to sign the contract.","Trực tiếp: “No, we won't sign the contract.”"],["He admitted breaking the window.","Trực tiếp: “Yes, I broke the window.”"]]),
 mis:[["She suggested to go out.","She suggested going out.","suggest không đi với to V."],["He refused helping us.","He refused to help us.","refuse đi với to V."],["He apologized to be late.","He apologized for being late.","apologize for + V-ing."]],
 qs:[
  G("Quân: “Let's eat out tonight.”",["Quân suggested eating out that night.","Quân suggested to eat out that night.","Quân suggested us to eat out that night."],"suggest + V-ing."),
  G("Trâm: “I will never lie to you again.”",["Trâm promised never to lie to me again.","Trâm promised never lying to me again.","Trâm promised me never lie again."],"promise + (never) to V."),
  G("Khang: “No, I won't apologize.”",["Khang refused to apologize.","Khang refused apologizing.","Khang refused that he apologize."],"refuse + to V."),
  F("Yến: “Yes, I took your umbrella.”","Yến admitted ___ my umbrella.",["taking","to take","take"],"admit + V-ing."),
  F("Long: “I didn't read your messages.”","Long denied ___ my messages.",["reading","to read","read"],"deny + V-ing: chối là đã làm."),
  F("Hân: “Shall I carry your bag?”","Hân offered ___ my bag.",["to carry","carrying","carry"],"Đề nghị giúp: offer to V."),
  F("Tuấn: “I'm sorry I forgot your birthday.”","Tuấn apologized ___ my birthday.",["for forgetting","to forget","of forgetting"],"apologize for + V-ing."),
  S("Oanh: “Why don't we take a break?”",["Oanh suggested","to take","a break."],1,"taking","suggest + V-ing."),
  S("Sơn: “You should save some money.”",["Sơn advised me","saving","some money."],1,"to save","advise someone to V."),
  S("Chi: “You broke my cup!”",["Chi accused me","to break","her cup."],1,"of breaking","accuse someone of + V-ing."),
  M([["“I'll help you, I promise.”","He promised to help me."],["“No, I won't help you.”","He refused to help me."],["“Shall I help you?”","He offered to help me."]],"Hứa: promise. Từ chối: refuse. Đề nghị giúp: offer."),
  M([["“Yes, I lied.”","She admitted lying."],["“No, I didn't lie!”","She denied lying."],["“I'm sorry I lied.”","She apologized for lying."]],"Nhận: admit. Chối: deny. Xin lỗi: apologize for.")
 ]}
];

const cap = s => s.charAt(0).toUpperCase()+s.slice(1);
/* câu đúng hoàn chỉnh để hiện và đọc; phần sửa có ghi chú trong ngoặc thì dùng câu viết sẵn */
const WHOLE = {"She asked me|where was|the station.":"She asked me where the station was.","They asked|when would|the train arrive.":"They asked when the train would arrive."};
const full = x => x.t==="g" ? x.o[0] : cap((x.t==="s" ? (WHOLE[x.p.join("|")] || x.p.map((t,i)=>i===x.bad?x.fix:t).join(" ")) : x.q.replace("___",x.o[0])).replace(/\s+/g," ").trim());
const ans = x => x.t==="s" ? x.p[x.bad] : x.o[0];
const fixText = x => `“${x.p[x.bad]}” → “${x.fix}”`;
const MODE = {g:"Chọn câu tường thuật đúng",f:"Điền vào chỗ trống",s:"Tìm chỗ sai",m:"Nối câu trực tiếp với câu tường thuật"};
const say = t => `<button class="btn icon sm" data-say="${esc(t)}" aria-label="Nghe">${A.ic("speaker")}</button>`;
const sayRow = s => `<div class="rp-ex">${say(s)}<div><b>${esc(s)}</b></div></div>`;
const best = id => ((A.state.flags.reported||{})[id]);
const BASE = "/practice/reported";
const TITLE = "Câu tường thuật";

route(/^\/practice\/reported$/, ()=>{
  const v=view();
  const done=UNITS.filter(u=>best(u.id)!=null).length;
  v.innerHTML=`<div class="rp">${A.backLink("/train","Luyện tập")}<div class="eyebrow">Bài học và luyện tập</div><h1 class="display">${esc(TITLE)}</h1><p class="sub">6 bài về said và told, lùi thì, đổi mốc thời gian, kể lại câu hỏi, lời yêu cầu và các động từ tường thuật. Đọc giải thích, nghe ví dụ rồi làm 12 câu. Bạn đã làm ${done}/${UNITS.length} bài.</p>
    <div class="dr-list">${UNITS.map(u=>{ const b=best(u.id); return `<a class="dr-row" href="#${BASE}/${u.id}"><span class="e">${u.e}</span><span class="t"><b>${esc(u.name)}</b><span>${esc(u.sub)}</span></span><span class="dr-best ${b==null?"none":""}">${b==null?"Chưa làm":"Tốt nhất "+b+"/"+u.qs.length}</span></a>`; }).join("")}</div></div>`;
});

route(/^\/practice\/reported\/(\w+)$/, id=>{
  const v=view(); const u=UNITS.find(x=>x.id===id);
  if(!u){ v.innerHTML=`${A.backLink(BASE,TITLE)}<p class="sub">Không tìm thấy bài này.</p>`; return; }
  const back=A.backLink(BASE,TITLE);
  const top=()=>window.scrollTo({top:0,behavior:"instant"});

  const lesson=()=>{
    const c=u.card;
    v.innerHTML=`<div class="rp">${back}<div class="eyebrow">Bài học</div><h1 class="display">${esc(u.name)}</h1>
      <div class="rp-card"><h3>${esc(c.h)}</h3><p>${c.vi}</p>${c.ex.map(([en,vi])=>`<div class="rp-ex">${say(en)}<div><b>${esc(en)}</b><span>${esc(vi)}</span></div></div>`).join("")}</div>
      <div class="rp-card"><h3>Lỗi người Việt hay mắc</h3>${u.mis.map(([no,yes,note])=>`<div class="rp-mis"><s>${esc(no)}</s><br><b>${esc(yes)}</b><span>${esc(note)}</span></div>`).join("")}</div>
      <div class="dr-acts"><button class="btn primary lg" id="rpGo">Làm ${u.qs.length} câu</button></div></div>`;
    $("#rpGo",v).onclick=quiz;
  };

  const quiz=()=>{
    const qs=A.shuffle(u.qs.slice()); let i=0, score=0; const missed=[];
    const show=()=>{
      const x=qs[i], spot=x.t==="s", match=x.t==="m";
      const head=`<div class="rp">${back}<div class="dr-top"><div class="dr-bar"><i style="width:${i/qs.length*100}%"></i></div><div class="dr-n">${i+1}/${qs.length}</div></div>`;
      const feedback=(ok,body)=>{
        if(ok) score++;
        try{ Fun.sfx(ok?"right":"wrong"); }catch(e){}
        $("#rpFb",v).innerHTML=`<div class="rp-why"><b class="${ok?"ok":"no"}">${ok?"Đúng rồi!":"Chưa đúng."}</b>${body}</div>
          <div class="dr-acts"><button class="btn primary" id="rpNx">${i+1<qs.length?"Câu tiếp":"Xem kết quả"}</button></div>`;
        const nx=$("#rpNx",v); nx.onclick=()=>{ i++; i<qs.length?show():end(); };
        nx.scrollIntoView({behavior:"smooth",block:"nearest"});
      };

      if(match){
        /* chọn một câu bên trái rồi chọn câu tương ứng bên phải; nối sai lần nào thì câu này không được điểm */
        const idx=x.pairs.map((_,k)=>k);
        const col=(side,order)=>`<div>${order.map(k=>`<button class="opt" data-s="${side}" data-k="${k}">${esc(x.pairs[k][side])}</button>`).join("")}</div>`;
        v.innerHTML=`${head}<div class="dr-q"><div class="dr-mode">${MODE.m}</div><p class="rp-d">Chọn một câu bên trái, rồi chọn câu tương ứng bên phải.</p></div><div class="rp-match">${col(0,A.shuffle(idx.slice()))}${col(1,A.shuffle(idx.slice()))}</div><div id="rpFb" aria-live="polite"></div></div>`;
        top();
        let sel=null, left=idx.length, slips=0;
        $$(".opt",v).forEach(b=>b.onclick=()=>{
          if(b.dataset.s==="0"){ $$(".opt",v).forEach(o=>o.classList.remove("sel","wrong")); sel=b; b.classList.add("sel"); return; }
          if(!sel) return;
          $$(".opt",v).forEach(o=>o.classList.remove("wrong"));
          if(b.dataset.k!==sel.dataset.k){ slips++; b.classList.add("wrong"); try{ Fun.sfx("wrong"); }catch(e){} return; }
          [sel,b].forEach(o=>{ o.classList.remove("sel"); o.classList.add("right"); o.disabled=true; });
          sel=null;
          if(--left) return;
          if(slips) missed.push({x});
          feedback(!slips,`<div>${esc(x.why)}</div>${x.pairs.map(p=>sayRow(p[1])).join("")}`);
        });
        return;
      }

      /* phần câu "tìm chỗ sai" giữ thứ tự trong câu, còn lại xáo trộn */
      const opts = spot ? x.p.map((t,k)=>[String(k),t]) : A.shuffle(x.o.slice()).map(o=>[o,o]);
      const right = spot ? String(x.bad) : x.o[0];
      const prompt = x.t==="g" ? x.d : spot ? x.p.join(" ") : x.q;
      v.innerHTML=`${head}<div class="dr-q"><div class="dr-mode">${MODE[x.t]}</div>${x.t==="g"?"":`<p class="rp-d">${esc(x.d)}</p>`}<div class="rp-q">${esc(prompt)}</div></div><div class="dr-opts">${opts.map(([val,text])=>`<button class="opt" data-o="${esc(val)}">${esc(text)}</button>`).join("")}</div><div id="rpFb" aria-live="polite"></div></div>`;
      top();
      $$(".opt",v).forEach(b=>b.onclick=()=>{
        const ok=b.dataset.o===right;
        $$(".opt",v).forEach(o=>{ o.disabled=true; if(o.dataset.o===right) o.classList.add("right"); });
        if(!ok){ b.classList.add("wrong"); missed.push({x,picked:b.textContent}); }
        feedback(ok,`${spot?`<div>Sửa: ${esc(fixText(x))}</div>`:""}<div>${esc(x.why)}</div>${sayRow(full(x))}`);
      });
    };

    const end=()=>{
      const f=A.state.flags; f.reported=f.reported||{}; const prev=f.reported[u.id]; const isBest=prev==null||score>prev; if(isBest) f.reported[u.id]=score;
      const n=qs.length, xp=5+score;
      A.addXP(xp); A.save();
      if(score>=n*.8){ try{ A.confetti(); Fun.sfx("level"); }catch(e){} }
      const msg=score===n?"Trọn điểm, quá đỉnh!":score>=n*.8?"Rất tốt!":score>=n*.5?"Khá ổn, làm thêm một lượt nữa nhé.":"Chưa chắc lắm, đọc lại quy tắc rồi thử lại nhé.";
      const next=UNITS[UNITS.indexOf(u)+1];
      const review=missed.map(({x,picked})=>{
        if(x.t==="m") return `<div>${x.pairs.map(([d,r])=>`${sayRow(r)}<small>${esc(d)}</small>`).join("")}${esc(x.why)}</div>`;
        const s=full(x);
        return `<div>${sayRow(s)}<small>${esc(x.d)}</small><small>Bạn chọn: ${esc(picked)} · ${x.t==="s"?"Sửa: "+esc(fixText(x)):"Đáp án: "+esc(ans(x))}</small>${esc(x.why)}</div>`;
      }).join("");
      v.innerHTML=`<div class="rp">${back}<div class="dr-end"><div class="dr-big">${score>=n*.8?"🎉":score>=n*.5?"👍":"💪"}</div><div class="dr-score">${score}/${n}</div><p class="sub">${msg}${isBest&&prev!=null&&score>prev?" Kỷ lục mới của bài này.":""}</p><p class="muted small">+${xp} XP</p>
        ${missed.length?`<h3 style="text-align:left;margin:18px 0 0">Xem lại câu sai (${missed.length})</h3><div class="rp-rv">${review}</div>`:`<p class="muted">Không sai câu nào.</p>`}
        <div class="dr-acts">${next?`<a class="btn primary" href="#${BASE}/${next.id}">Bài tiếp: ${esc(next.name)}</a>`:""}<button class="btn" id="rpAgain">Làm lại bài này</button><button class="btn" id="rpRead">Đọc lại quy tắc</button><a class="btn" href="#${BASE}">Chọn bài khác</a></div></div></div>`;
      top();
      $("#rpAgain",v).onclick=quiz;
      $("#rpRead",v).onclick=()=>{ lesson(); top(); };
    };
    show();
  };
  lesson();
});
})();
