/* Cacao English — 12 thì trên trục thời gian.
   12 bài (công thức, cách dùng, dấu hiệu, trục thời gian, ví dụ, lỗi hay gặp), mỗi bài 10 câu, thêm thử thách trộn 20 câu.
   F(câu có ___, [ĐÚNG, sai, sai…], giải thích)          chọn dạng đúng
   S(câu, [ĐÚNG dấu hiệu, cụm khác…], giải thích)        tìm dấu hiệu
   N / Q(câu gốc, [ĐÚNG, sai, sai…], giải thích)         chuyển sang phủ định / nghi vấn
   (app tự xáo thứ tự đáp án) */
(function(){
const A = window.App; if (!A) return;
const {route,view,$,$$,esc} = A;
if (!document.querySelector('link[href*="css/drill.css"]')){ const l=document.createElement("link"); l.rel="stylesheet"; l.href="css/drill.css"; document.head.appendChild(l); }
if (!document.getElementById("tn-css")){ const s=document.createElement("style"); s.id="tn-css"; s.textContent=`
.tn{padding-bottom:110px}
#tnNx{scroll-margin-bottom:120px}
.tn-card{padding:18px 16px;border-radius:var(--r-lg);border:1px solid var(--stroke);background:var(--surface-hi);margin:12px 0;line-height:1.55}
.tn-card ul{margin:8px 0 0;padding-left:18px;display:grid;gap:6px}
.tn-form{display:flex;gap:10px;padding:10px 0;border-top:1px solid var(--stroke)}
.tn-card>b+.tn-form{margin-top:8px}
.tn-form i{flex:0 0 28px;height:28px;border-radius:9px;display:grid;place-items:center;font-style:normal;font-weight:800;background:var(--accent);color:var(--accent-ink)}
.tn-form div{min-width:0}.tn-form b{display:block}.tn-form span{color:var(--ink2);font-size:14px}
.tn-chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
.tn-chips span{padding:5px 11px;border-radius:99px;border:1px solid var(--stroke);background:color-mix(in oklab,var(--accent) 12%,var(--surface-hi));font-size:14px;font-weight:600}
.tn-ex{display:flex;gap:10px;align-items:center;padding:10px 0;border-top:1px solid var(--stroke)}
.tn-ex:last-child{padding-bottom:0}
.tn-ex .btn{flex:0 0 auto;min-width:44px;min-height:44px}
.tn-ex div{min-width:0}.tn-ex b{display:block;font-weight:600;line-height:1.4}.tn-ex span{font-size:13px;color:var(--ink3)}
.tn-err{padding:10px 0;border-top:1px solid var(--stroke)}
.tn-err s{color:var(--bad);display:block}.tn-err b{color:var(--good);display:block}.tn-err span{font-size:13.5px;color:var(--ink2)}
.tn-svg{display:block;width:100%;max-width:520px;height:auto;margin:6px auto 0;font-family:var(--font)}
.tn-svg .ax{stroke:var(--ink3);stroke-width:2;fill:none}
.tn-svg .gd{stroke:var(--stroke);stroke-width:1.5;stroke-dasharray:4 5}
.tn-svg .now{stroke:var(--accent);stroke-width:2.5}
.tn-svg text{fill:var(--ink);font-size:12px}
.tn-svg .hd{font-weight:800;font-size:13px}
.tn-svg .sm{fill:var(--ink3);font-size:10px}
.tn-svg .ev{fill:var(--accent)}
.tn-svg .dur{fill:var(--accent);opacity:.38}
.tn-svg .ref{fill:var(--surface-hi);stroke:var(--ink2);stroke-width:2}
.tn-svg .arc{stroke:var(--accent);stroke-width:2;stroke-dasharray:5 4;fill:none}
.tn-svg a{cursor:pointer}
.tn-svg a rect{fill:var(--surface-hi);stroke:var(--stroke);stroke-width:1.5}
.tn-svg a text{font-weight:700;pointer-events:none}
.tn-svg a.done rect{stroke:var(--good);stroke-width:2.5}
.tn-svg a:hover rect,.tn-svg a:focus-visible rect{stroke:var(--accent);stroke-width:2.5}
.tn-src{font-size:19px;font-weight:700;line-height:1.45}
.tn-ask{color:var(--ink2);margin-top:8px;font-size:14px}
.tn-why{margin-top:14px;padding:14px 16px;border-radius:var(--r-md);border:1px solid var(--stroke);border-left:4px solid var(--accent);background:var(--surface-hi);line-height:1.5}
.tn-why b.ok{color:var(--good)}.tn-why b.no{color:var(--bad)}
.tn-why .tn-ex{border:0;padding:10px 0 0}
.tn-rv{display:grid;gap:10px;text-align:left;margin:10px 0}
.tn-rv>div{padding:12px 14px;border-radius:var(--r-md);border:1px solid var(--stroke);background:var(--surface-hi);line-height:1.5}
.tn-rv .tn-ex{border:0;padding:0 0 6px}
.tn-rv small{display:block;color:var(--ink3)}
`; document.head.appendChild(s); }

const F = (q,o,why) => ({t:"form",q,o,why});
const S = (q,o,why) => ({t:"sig",q,o,why});
const N = (q,o,why) => ({t:"neg",q,o,why});
const Q = (q,o,why) => ({t:"que",q,o,why});

const TENSES = [
{id:"present-simple", col:1, row:0, name:"Hiện tại đơn", en:"Present Simple",
 pos:["S + V(s/es)","She works in a bank."], neg:["S + do/does not + V","She doesn't work on Sundays."], ask:["Do/Does + S + V?","Does she work here?"],
 use:["Thói quen, việc lặp đi lặp lại.","Sự thật hiển nhiên, quy luật tự nhiên.","Lịch cố định (giờ tàu, giờ mở cửa) và trạng thái như like, know, want."],
 signals:["always","usually","often","sometimes","never","every day","on Mondays","twice a week"],
 line:{dot:[50,105,160,215,270], cap:"Việc lặp lại đều đặn: trước đây, bây giờ và cả sau này."},
 ex:[["I drink coffee every morning.","Sáng nào mình cũng uống cà phê."],["The shop opens at eight.","Cửa hàng mở lúc 8 giờ."],["Water boils at 100 degrees Celsius.","Nước sôi ở 100 độ C."],["He doesn't eat meat.","Anh ấy không ăn thịt."]],
 bad:[["She go to work by bus.","She goes to work by bus.","Chủ ngữ he, she, it thì động từ thêm -s/-es."],["He doesn't likes fish.","He doesn't like fish.","Sau doesn't, động từ để nguyên."],["I am agree with you.","I agree with you.","agree là động từ, không cần am."]],
 qs:[
 F("My father ___ the newspaper every morning.",["reads","read","is read","reading"],"every morning chỉ thói quen, chủ ngữ số ít nên động từ thêm -s."),
 F("Water ___ at 100 degrees Celsius.",["boils","boil","is boil","boiling"],"Sự thật khoa học dùng hiện tại đơn; water không đếm được nên chia số ít."),
 F("They usually ___ lunch at noon.",["have","has","having","are have"],"usually chỉ thói quen; they đi với động từ nguyên mẫu."),
 F("The library ___ at 9 a.m. every day.",["opens","open","has open","opening"],"Giờ giấc cố định hằng ngày dùng hiện tại đơn."),
 F("My brother ___ TV on weekdays.",["never watches","watches never","never watch","is never watch"],"Trạng từ tần suất đứng trước động từ thường; my brother là số ít."),
 F("___ your sister speak French?",["Does","Do","Is","Has"],"Chủ ngữ số ít, câu hỏi hiện tại đơn dùng Does + V."),
 S("Lan goes to the gym twice a week.",["twice a week","to the gym","goes","Lan"],"twice a week (mỗi tuần hai lần) cho biết việc lặp lại."),
 S("My boss often works from home.",["often","from home","My boss","works"],"often là trạng từ tần suất, dấu hiệu của hiện tại đơn."),
 N("He plays football on Sundays.",["He doesn't play football on Sundays.","He doesn't plays football on Sundays.","He don't play football on Sundays.","He isn't play football on Sundays."],"He + doesn't + động từ nguyên mẫu."),
 Q("They live near the office.",["Do they live near the office?","Does they live near the office?","Are they live near the office?","Do they lives near the office?"],"They đi với Do, động từ giữ nguyên mẫu.")
]},
{id:"present-continuous", col:1, row:1, name:"Hiện tại tiếp diễn", en:"Present Continuous",
 pos:["S + am/is/are + V-ing","I am working now."], neg:["S + am/is/are not + V-ing","He isn't working today."], ask:["Am/Is/Are + S + V-ing?","Are you working?"],
 use:["Việc đang diễn ra ngay lúc nói.","Việc tạm thời trong giai đoạn này.","Kế hoạch đã sắp xếp trong tương lai gần."],
 signals:["now","right now","at the moment","Look!","Listen!","these days","this week"],
 line:{bar:[132,188], cap:"Đang diễn ra quanh thời điểm hiện tại, chưa xong."},
 ex:[["She is talking on the phone right now.","Cô ấy đang nói chuyện điện thoại."],["Look! It's raining.","Nhìn kìa! Trời đang mưa."],["I'm staying with a friend this week.","Tuần này mình ở nhờ nhà bạn."],["We're meeting the client tomorrow.","Mai chúng tôi gặp khách hàng."]],
 bad:[["I working now.","I am working now.","Đừng quên am/is/are trước V-ing."],["I am knowing the answer.","I know the answer.","Động từ chỉ trạng thái (know, like, want) thường không chia tiếp diễn."],["She is cook dinner.","She is cooking dinner.","Sau is phải là V-ing."]],
 qs:[
 F("Please be quiet. The baby ___.",["is sleeping","sleeps","sleeping","is sleep"],"Em bé đang ngủ ngay lúc này nên dùng is + V-ing."),
 F("Look! The bus ___.",["is coming","come","coming","are coming"],"Look! báo hiệu việc đang xảy ra trước mắt."),
 F("I can't talk right now. I ___.",["am driving","drive","driving","am drive"],"right now: hành động đang diễn ra."),
 F("We ___ for the exam at the moment.",["are studying","study","studies","are study"],"at the moment đi với hiện tại tiếp diễn."),
 F("Listen! Someone ___ at the door.",["is knocking","knock","are knocking","is knock"],"Listen! việc đang diễn ra; someone chia số ít."),
 F("My parents ___ in a hotel this week while their house is being painted.",["are staying","stays","is staying","are stay"],"Tình huống tạm thời trong tuần này; my parents là số nhiều."),
 S("The children are playing in the yard now.",["now","in the yard","The children","playing"],"now cho biết việc đang diễn ra."),
 S("Our team is testing a new app at the moment.",["at the moment","a new app","Our team","testing"],"at the moment nghĩa là lúc này."),
 N("She is wearing glasses today.",["She isn't wearing glasses today.","She doesn't wearing glasses today.","She isn't wear glasses today.","She not is wearing glasses today."],"Thêm not ngay sau is, giữ V-ing."),
 Q("You are waiting for someone.",["Are you waiting for someone?","Do you waiting for someone?","Are you wait for someone?","You are waiting for someone is it?"],"Đảo are lên trước chủ ngữ.")
]},
{id:"present-perfect", col:1, row:2, name:"Hiện tại hoàn thành", en:"Present Perfect",
 pos:["S + have/has + V3","I have finished the report."], neg:["S + have/has not + V3","She hasn't called yet."], ask:["Have/Has + S + V3?","Have you ever been to Hue?"],
 use:["Việc đã xảy ra, kết quả còn liên quan đến hiện tại.","Trải nghiệm từ trước tới nay, không nói rõ lúc nào.","Việc bắt đầu trong quá khứ và còn kéo dài (với for, since)."],
 signals:["just","already","yet","ever","never","since","for","so far","recently"],
 line:{dot:[80], arc:[80,160], cap:"Xảy ra trước đây, còn nối với hiện tại."},
 ex:[["I have lost my keys.","Mình làm mất chìa khóa rồi."],["Have you ever tried durian?","Bạn đã ăn sầu riêng bao giờ chưa?"],["She has worked here since 2020.","Cô ấy làm ở đây từ năm 2020."],["We haven't received the parcel yet.","Chúng tôi vẫn chưa nhận được bưu kiện."]],
 bad:[["I have seen him yesterday.","I saw him yesterday.","Có mốc quá khứ rõ ràng (yesterday) thì dùng quá khứ đơn."],["She has went home.","She has gone home.","Sau has là V3 (gone), không phải V2 (went)."],["I live here since 2019.","I have lived here since 2019.","since đi với hiện tại hoàn thành."]],
 qs:[
 F("I ___ this film three times so far.",["have seen","see","am seeing","have saw"],"so far (tính đến nay) dùng have + V3."),
 F("She ___ in this company since 2021.",["has worked","works","is working","have worked"],"since + mốc thời gian, việc còn tiếp diễn; she đi với has."),
 F("___ you ever been to Da Lat?",["Have","Did","Are","Has"],"ever + been hỏi về trải nghiệm: Have you ever been…?"),
 F("We ___ the results yet.",["haven't received","don't received","aren't received","haven't receive"],"yet trong câu phủ định: haven't + V3."),
 F("My sister ___ her homework, so now she can go out.",["has finished","finish","is finish","have finished"],"Đã làm xong và bây giờ được đi chơi: kết quả ở hiện tại."),
 F("They ___ each other for ten years, and they are still good friends.",["have known","know","are knowing","knew"],"Quen được mười năm và vẫn còn: hiện tại hoàn thành."),
 S("I have just sent you the file.",["just","you","the file","sent"],"just (vừa mới) là dấu hiệu của hiện tại hoàn thành."),
 S("He has lived in Can Tho since 2018.",["since 2018","in Can Tho","lived","He"],"since + mốc thời gian."),
 N("She has visited Japan.",["She hasn't visited Japan.","She doesn't have visited Japan.","She hasn't visit Japan.","She haven't visited Japan."],"She + hasn't + V3."),
 Q("They have eaten lunch.",["Have they eaten lunch?","Did they have eaten lunch?","Have they ate lunch?","Has they eaten lunch?"],"Đảo have lên trước they, giữ V3.")
]},
{id:"present-perfect-continuous", col:1, row:3, name:"Hiện tại hoàn thành tiếp diễn", en:"Present Perfect Continuous",
 pos:["S + have/has been + V-ing","I have been waiting for an hour."], neg:["S + have/has not been + V-ing","He hasn't been sleeping well."], ask:["Have/Has + S + been + V-ing?","Have you been crying?"],
 use:["Việc bắt đầu trong quá khứ, kéo dài liên tục đến giờ, nhấn mạnh quá trình.","Việc vừa dừng và còn để lại dấu vết (ướt, mệt, mắt đỏ)."],
 signals:["for two hours","since this morning","all day","all week","lately","How long…?"],
 line:{bar:[70,160], cap:"Kéo dài liên tục từ quá khứ đến bây giờ."},
 ex:[["I have been studying English for two years.","Mình học tiếng Anh được hai năm rồi."],["It has been raining all day.","Trời mưa suốt cả ngày."],["How long have you been waiting?","Bạn đợi bao lâu rồi?"],["She hasn't been feeling well lately.","Dạo này cô ấy không được khỏe."]],
 bad:[["I am learning English for two years.","I have been learning English for two years.","Có for + khoảng thời gian tính đến nay thì không dùng hiện tại tiếp diễn."],["He has working since 7.","He has been working since 7.","Thiếu been."],["I have been knowing her for years.","I have known her for years.","know là trạng thái, dùng hiện tại hoàn thành."]],
 qs:[
 F("I ___ for the bus for forty minutes, and it still hasn't come.",["have been waiting","am waiting","wait","have been wait"],"Đợi liên tục từ trước đến giờ: have been + V-ing."),
 F("It ___ since early morning, and the streets are still getting wetter.",["has been raining","is raining","rains","has raining"],"since + mốc, mưa chưa ngớt."),
 F("Your eyes are red. ___ crying?",["Have you been","Do you","Have you","Did you been"],"Dấu vết còn thấy (mắt đỏ): Have you been + V-ing."),
 F("How long ___ for this company?",["have you been working","are you work","do you been working","you have been working"],"How long hỏi quá trình tính đến nay, đảo have lên trước you."),
 F("She ___ Korean since January and she practises every night.",["has been learning","is learning","learns","have been learning"],"since January, vẫn đang học; she đi với has."),
 F("I'm exhausted. I ___ boxes all afternoon.",["have been carrying","am carry","carry","have been carry"],"Mệt là kết quả của việc làm suốt buổi chiều."),
 S("They have been arguing for an hour.",["for an hour","They","arguing","have been"],"for an hour cho biết việc đã kéo dài bao lâu."),
 S("My phone has been acting strangely lately.",["lately","strangely","My phone","acting"],"lately (dạo gần đây) hay đi với hoàn thành tiếp diễn."),
 N("He has been sleeping well.",["He hasn't been sleeping well.","He doesn't have been sleeping well.","He hasn't been sleep well.","He haven't been sleeping well."],"Thêm not sau has: hasn't been + V-ing."),
 Q("They have been living here for years.",["Have they been living here for years?","Have they living here for years?","Do they have been living here for years?","Has they been living here for years?"],"Đảo have lên trước they, giữ been + V-ing.")
]},
{id:"past-simple", col:0, row:0, name:"Quá khứ đơn", en:"Past Simple",
 pos:["S + V2/V-ed","I visited Hue last year."], neg:["S + did not + V","I didn't visit Hue."], ask:["Did + S + V?","Did you visit Hue?"],
 use:["Việc đã xảy ra và kết thúc ở một thời điểm trong quá khứ.","Chuỗi việc xảy ra nối tiếp nhau khi kể chuyện."],
 signals:["yesterday","last week","last year","two days ago","in 2015","when I was a child"],
 line:{dot:[80], cap:"Một việc đã xong hẳn trong quá khứ."},
 ex:[["We moved to Hanoi in 2019.","Năm 2019 chúng tôi chuyển ra Hà Nội."],["She called me two hours ago.","Cô ấy gọi cho mình hai tiếng trước."],["I didn't sleep well last night.","Tối qua mình ngủ không ngon."],["Did you enjoy the party?","Bạn đi tiệc có vui không?"]],
 bad:[["I didn't went there.","I didn't go there.","Sau did/didn't, động từ để nguyên."],["Yesterday I go to the market.","Yesterday I went to the market.","Có yesterday thì phải chia quá khứ."],["Did you saw it?","Did you see it?","Câu hỏi đã có did thì không chia động từ chính."]],
 qs:[
 F("We ___ a great film last night.",["watched","watch","have watched","are watching"],"last night là mốc quá khứ đã kết thúc."),
 F("She ___ her wallet two days ago.",["lost","loses","has lost","losed"],"ago đi với quá khứ đơn; lose → lost."),
 F("I ___ to work yesterday because I was ill.",["didn't go","didn't went","don't go","haven't gone"],"yesterday: phủ định là didn't + V."),
 F("___ you meet the new manager last Friday?",["Did","Do","Have","Were"],"last Friday, câu hỏi dùng Did + V."),
 F("My parents ___ this shop in 1996.",["opened","open","have opened","were open"],"in 1996 là mốc quá khứ đã kết thúc."),
 F("He got up, ___ a shower and left the house.",["took","takes","has taken","taking"],"Chuỗi việc nối tiếp trong quá khứ, cùng thì với got up và left."),
 S("My cousin got married in 2022.",["in 2022","My cousin","got","married"],"in + năm đã qua là dấu hiệu quá khứ đơn."),
 S("I saw your brother at the market yesterday.",["yesterday","at the market","your brother","saw"],"yesterday (hôm qua) là mốc đã kết thúc."),
 N("She bought a new phone.",["She didn't buy a new phone.","She didn't bought a new phone.","She doesn't bought a new phone.","She wasn't buy a new phone."],"didn't + động từ nguyên mẫu (buy)."),
 Q("He left early.",["Did he leave early?","Did he left early?","Does he left early?","Was he leave early?"],"Did + S + V nguyên mẫu (leave).")
]},
{id:"past-continuous", col:0, row:1, name:"Quá khứ tiếp diễn", en:"Past Continuous",
 pos:["S + was/were + V-ing","I was cooking at seven."], neg:["S + was/were not + V-ing","They weren't listening."], ask:["Was/Were + S + V-ing?","Were you sleeping?"],
 use:["Việc đang diễn ra tại một thời điểm trong quá khứ.","Việc đang diễn ra thì việc khác chen vào (việc chen vào dùng quá khứ đơn).","Hai việc diễn ra song song, thường với while."],
 signals:["at 8 p.m. last night","at this time yesterday","while","when + quá khứ đơn","all evening"],
 line:{bar:[45,120], ref:88, reflbl:"việc chen vào", cap:"Đang dở dang tại một lúc trong quá khứ."},
 ex:[["I was having dinner when you called.","Mình đang ăn tối thì bạn gọi."],["At nine last night, she was still working.","9 giờ tối qua cô ấy vẫn đang làm việc."],["While I was cooking, he was cleaning.","Trong lúc mình nấu ăn thì anh ấy dọn dẹp."],["What were you doing at this time yesterday?","Giờ này hôm qua bạn đang làm gì?"]],
 bad:[["When you called, I watched TV.","When you called, I was watching TV.","Việc đang dở lúc bị chen vào dùng tiếp diễn."],["They was playing.","They were playing.","they, we, you đi với were."],["While I walking home, it rained.","While I was walking home, it rained.","Thiếu was."]],
 qs:[
 F("I ___ a shower when the phone rang.",["was having","am having","have","was have"],"Đang tắm thì điện thoại reo: was + V-ing."),
 F("At 10 p.m. last night, we ___ still driving home.",["were","are","was","have been"],"Một thời điểm cụ thể trong quá khứ; we đi với were."),
 F("While my mother ___, my father was laying the table.",["was cooking","is cooking","cooks","were cooking"],"Hai việc song song trong quá khứ; my mother là số ít."),
 F("What ___ at this time yesterday?",["were you doing","are you doing","do you do","was you doing"],"at this time yesterday: đang làm gì lúc đó."),
 F("It ___ heavily when we left the office, so we took a taxi.",["was raining","is raining","rains","were raining"],"Lúc rời đi trời đang mưa."),
 F("The students ___ when the teacher walked in.",["were talking","are talking","was talking","were talk"],"Đang nói chuyện thì thầy cô bước vào."),
 S("She was reading while I was cooking.",["while","She","reading","cooking"],"while (trong khi) nối hai việc đang diễn ra."),
 S("At this time last Sunday, we were flying to Bangkok.",["At this time last Sunday","to Bangkok","flying","we"],"Cụm này chỉ đúng một thời điểm trong quá khứ."),
 N("They were watching the news.",["They weren't watching the news.","They didn't watching the news.","They weren't watch the news.","They wasn't watching the news."],"They + weren't + V-ing."),
 Q("He was sleeping at noon.",["Was he sleeping at noon?","Did he sleeping at noon?","Was he sleep at noon?","Were he sleeping at noon?"],"Đảo was lên trước he.")
]},
{id:"past-perfect", col:0, row:2, name:"Quá khứ hoàn thành", en:"Past Perfect",
 pos:["S + had + V3","The train had left."], neg:["S + had not + V3","I hadn't met her before."], ask:["Had + S + V3?","Had you finished?"],
 use:["Việc xảy ra trước một việc khác (hoặc một mốc) trong quá khứ.","Việc xảy ra sau thì dùng quá khứ đơn."],
 signals:["by the time + quá khứ","before","after","already","by then","by 2015","never … before"],
 line:{dot:[62], ref:118, reflbl:"mốc quá khứ", cap:"Xong trước một mốc khác cũng nằm trong quá khứ."},
 ex:[["When I arrived, they had already left.","Lúc mình đến thì họ đã đi rồi."],["She had never flown before that trip.","Trước chuyến đó cô ấy chưa bao giờ đi máy bay."],["He went out after he had done his homework.","Làm bài xong cậu ấy mới đi chơi."],["By 2015, we had opened three shops.","Đến năm 2015, chúng tôi đã mở ba cửa hàng."]],
 bad:[["When I got there, the film has started.","When I got there, the film had started.","Mốc ở quá khứ thì dùng had, không dùng has."],["He had went home.","He had gone home.","Sau had là V3."],["I had visited Hue last year.","I visited Hue last year.","Chỉ một việc quá khứ, không có mốc so sánh thì dùng quá khứ đơn."]],
 qs:[
 F("By the time we got to the cinema, the film ___.",["had started","has started","starts","had start"],"Phim chiếu trước khi mình tới: had + V3."),
 F("I couldn't get in because I ___ my keys at the office.",["had left","have left","leave","had leave"],"Để quên chìa khóa xảy ra trước khi không vào được."),
 F("She was nervous because she ___ on a plane before.",["had never been","has never been","is never","had never be"],"Tính đến lúc đó trong quá khứ, cô ấy chưa từng đi."),
 F("After he ___ the email, he noticed the mistake.",["had sent","has sent","sends","had send"],"Gửi xong rồi mới thấy lỗi."),
 F("When I phoned at midnight, they ___ to bed, so the house was dark.",["had already gone","have already gone","already go","had already went"],"Đi ngủ trước lúc mình gọi."),
 F("___ you finished the report before the meeting began?",["Had","Have","Did","Were"],"Mốc là lúc họp bắt đầu (quá khứ) và sau chỗ trống là V3."),
 S("By the time the police arrived, the thief had escaped.",["By the time","the police","the thief","escaped"],"By the time + quá khứ: việc kia đã xong trước đó."),
 S("I had never tasted snails before that night.",["before that night","snails","tasted","I"],"before + mốc quá khứ cho thấy việc xảy ra trước mốc đó."),
 N("The bus had left.",["The bus hadn't left.","The bus didn't had left.","The bus hadn't leave.","The bus hasn't leave."],"hadn't + V3 (left)."),
 Q("She had packed her bag.",["Had she packed her bag?","Did she had packed her bag?","Had she pack her bag?","Has she pack her bag?"],"Đảo had lên trước she, giữ V3.")
]},
{id:"past-perfect-continuous", col:0, row:3, name:"Quá khứ hoàn thành tiếp diễn", en:"Past Perfect Continuous",
 pos:["S + had been + V-ing","She had been working all day."], neg:["S + had not been + V-ing","I hadn't been sleeping well."], ask:["Had + S + been + V-ing?","Had you been waiting long?"],
 use:["Việc đã kéo dài liên tục cho đến một mốc trong quá khứ.","Giải thích nguyên nhân của một kết quả trong quá khứ (mệt, ướt, hết tiền)."],
 signals:["for … before","since … (đến một lúc trong quá khứ)","by the time","until then","all day"],
 line:{bar:[40,115], ref:115, reflbl:"mốc quá khứ", cap:"Kéo dài liên tục đến một mốc trong quá khứ."},
 ex:[["I had been waiting for an hour when she finally came.","Mình đợi cả tiếng thì cô ấy mới đến."],["He was tired because he had been driving all night.","Anh ấy mệt vì đã lái xe cả đêm."],["They had been talking for hours before they noticed the time.","Họ nói chuyện hàng giờ rồi mới để ý đến thời gian."],["The ground was wet. It had been raining.","Mặt đất ướt. Trời vừa mưa trước đó."]],
 bad:[["I was waiting for an hour when he arrived.","I had been waiting for an hour when he arrived.","Nói rõ đã kéo dài bao lâu trước một mốc quá khứ."],["She had been work there.","She had been working there.","Sau been là V-ing."],["He has been running, so he was out of breath.","He had been running, so he was out of breath.","Kết quả ở quá khứ thì dùng had been."]],
 qs:[
 F("Her eyes were sore because she ___ at the screen all day.",["had been staring","has been staring","is staring","had been stare"],"Nguyên nhân kéo dài trước một kết quả trong quá khứ."),
 F("We ___ for two hours when the train finally arrived.",["had been waiting","have been waiting","are waiting","had been wait"],"Đợi liên tục đến lúc tàu tới."),
 F("Before he retired last year, he ___ at the school for thirty years.",["had been teaching","has been teaching","is teaching","had been teach"],"Kéo dài đến mốc nghỉ hưu trong quá khứ."),
 F("The kitchen was a mess. The children ___.",["had been baking","have been baking","will be baking","had baking"],"Bếp bừa bộn (quá khứ) do việc làm trước đó."),
 F("How long ___ before you found a job?",["had you been looking","have you looking","are you looking","you had been looking"],"Hỏi quá trình trước một mốc quá khứ, đảo had lên trước you."),
 F("I ___ well for weeks, so I finally went to the doctor.",["hadn't been sleeping","haven't been sleeping","am not sleeping","hadn't been sleep"],"Mất ngủ kéo dài trước khi đi khám."),
 S("She had been saving for three years before she bought the car.",["for three years before","the car","saving","She"],"Khoảng thời gian + before + mốc quá khứ."),
 S("Until then, I had been working in a restaurant.",["Until then","in a restaurant","working","I"],"Until then (cho đến lúc đó) chỉ mốc trong quá khứ."),
 N("He had been feeling well.",["He hadn't been feeling well.","He didn't had been feeling well.","He hadn't been feel well.","He hasn't been feel well."],"Thêm not sau had."),
 Q("They had been arguing.",["Had they been arguing?","Did they been arguing?","Had they been argue?","Had been they arguing?"],"Đảo had lên trước they, giữ been + V-ing.")
]},
{id:"future-simple", col:2, row:0, name:"Tương lai đơn", en:"Future Simple",
 pos:["S + will + V","I will call you."], neg:["S + will not (won't) + V","I won't be late."], ask:["Will + S + V?","Will you help me?"],
 use:["Quyết định ngay lúc nói.","Dự đoán theo ý kiến cá nhân (I think, probably).","Lời hứa, lời đề nghị giúp đỡ. (Kế hoạch có sẵn thường dùng be going to.)"],
 signals:["tomorrow","next week","soon","I think","probably","I promise","in the future"],
 line:{dot:[240], cap:"Một việc sẽ xảy ra sau thời điểm hiện tại."},
 ex:[["That bag looks heavy. I'll help you.","Túi đó trông nặng đấy. Để mình giúp."],["I think it will rain tomorrow.","Mình nghĩ mai trời mưa."],["I promise I won't tell anyone.","Mình hứa sẽ không kể với ai."],["Will you be at home tonight?","Tối nay bạn có ở nhà không?"]],
 bad:[["I will to call you.","I will call you.","Sau will là động từ nguyên mẫu, không có to."],["When he will arrive, I will tell him.","When he arrives, I will tell him.","Mệnh đề when, if nói về tương lai dùng hiện tại."],["She wills help us.","She will help us.","will không thêm -s."]],
 qs:[
 F("The phone is ringing. I ___ it.",["will answer","answered","have answered","will answering"],"Quyết định ngay lúc nói: will + V."),
 F("I think robots ___ many jobs in the future.",["will do","did","have done","will doing"],"Dự đoán cá nhân với I think, in the future."),
 F("Don't worry. I promise I ___ your secret.",["won't tell","didn't tell","haven't told","won't to tell"],"Lời hứa dùng will / won't."),
 F("If it rains tomorrow, we ___ at home.",["will stay","stayed","would stayed","will staying"],"Câu điều kiện loại 1: if + hiện tại, will + V."),
 F("___ you help me carry this table, please?",["Will","Are","Have","Is"],"Lời nhờ: Will you + V…?"),
 F("I'll text you when I ___ there.",["get","will get","got","getting"],"Sau when nói về tương lai dùng hiện tại đơn."),
 S("I will probably visit my parents.",["probably","my parents","visit","I"],"probably (có lẽ) hay đi với dự đoán dùng will."),
 S("The new store will open next month.",["next month","The new store","open","will"],"next month chỉ thời gian trong tương lai."),
 N("She will come to the party.",["She won't come to the party.","She doesn't will come to the party.","She won't to come to the party.","She willn't come to the party."],"will not viết tắt là won't."),
 Q("They will be here soon.",["Will they be here soon?","Do they will be here soon?","Will they are here soon?","Will be they here soon?"],"Đảo will lên trước they, giữ be.")
]},
{id:"future-continuous", col:2, row:1, name:"Tương lai tiếp diễn", en:"Future Continuous",
 pos:["S + will be + V-ing","I will be working at nine."], neg:["S + won't be + V-ing","I won't be using the car."], ask:["Will + S + be + V-ing?","Will you be coming?"],
 use:["Việc sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai.","Hỏi lịch trình của người khác một cách lịch sự."],
 signals:["at this time tomorrow","at 8 p.m. tonight","this time next week","when you arrive","all day tomorrow"],
 line:{bar:[212,280], ref:246, reflbl:"mốc tương lai", cap:"Đang dở dang tại một lúc trong tương lai."},
 ex:[["This time tomorrow, I'll be flying to Tokyo.","Giờ này ngày mai mình đang bay đi Tokyo."],["Don't call at eight. I'll be having dinner.","Đừng gọi lúc 8 giờ. Lúc đó mình đang ăn tối."],["She'll be waiting for you when you arrive.","Lúc bạn đến cô ấy sẽ đang đợi sẵn."],["Will you be using the meeting room this afternoon?","Chiều nay bạn có dùng phòng họp không?"]],
 bad:[["I will be work at 9.","I will be working at 9.","Sau will be là V-ing."],["At this time tomorrow I will working.","At this time tomorrow I will be working.","Thiếu be."],["When you will come, I'll be cooking.","When you come, I'll be cooking.","Sau when dùng hiện tại đơn."]],
 qs:[
 F("This time next week, we ___ on the beach.",["will be lying","were lying","have lain","will be lie"],"Đang diễn ra tại một lúc trong tương lai."),
 F("Don't phone me at 7. I ___ dinner then.",["will be having","was having","have had","will having"],"Lúc 7 giờ đang ăn dở: will be + V-ing."),
 F("At 10 a.m. tomorrow, she ___ her exam.",["will be taking","was taking","has taken","will be take"],"Mốc tương lai cụ thể, lúc đó đang thi."),
 F("When you get off the train, I ___ for you by the gate.",["will be waiting","was waiting","have waited","will waiting"],"Lúc bạn xuống tàu mình đã đang đợi."),
 F("___ be using your laptop this evening? I'd like to borrow it.",["Will you","Do you","Are you","Have you"],"Hỏi lịch trình lịch sự: Will you be + V-ing?"),
 F("I can't join you at three. I ___ in a meeting.",["will be sitting","was sitting","sat","will be sit"],"Ba giờ tới sẽ đang ngồi họp."),
 S("At this time tomorrow, he will be driving to Hue.",["At this time tomorrow","to Hue","driving","he"],"Cụm này chỉ một thời điểm cụ thể trong tương lai."),
 S("This time next year, I will be studying abroad.",["This time next year","abroad","studying","I"],"This time next year: giờ này năm sau."),
 N("I will be working on Saturday.",["I won't be working on Saturday.","I won't working on Saturday.","I don't will be working on Saturday.","I won't be work on Saturday."],"won't + be + V-ing."),
 Q("She will be staying with us.",["Will she be staying with us?","Will she staying with us?","Does she will be staying with us?","Will she be stay with us?"],"Đảo will lên trước she, giữ be + V-ing.")
]},
{id:"future-perfect", col:2, row:2, name:"Tương lai hoàn thành", en:"Future Perfect",
 pos:["S + will have + V3","I will have finished by five."], neg:["S + won't have + V3","They won't have arrived."], ask:["Will + S + have + V3?","Will you have finished?"],
 use:["Việc sẽ hoàn tất trước một thời điểm hoặc một việc khác trong tương lai."],
 signals:["by tomorrow","by next week","by the end of the month","by the time + hiện tại đơn","by then"],
 line:{dot:[212], ref:266, reflbl:"hạn", cap:"Sẽ xong trước một mốc trong tương lai."},
 ex:[["By Friday, I will have finished the report.","Trước thứ Sáu mình sẽ làm xong báo cáo."],["By the time you arrive, we will have eaten.","Lúc bạn đến thì chúng tôi ăn xong rồi."],["She will have saved enough money by June.","Đến tháng Sáu cô ấy sẽ để dành đủ tiền."],["Will they have repaired the road by then?","Đến lúc đó họ sửa xong đường chưa?"]],
 bad:[["I will have finish it by noon.","I will have finished it by noon.","Sau will have là V3."],["By next year, she will has graduated.","By next year, she will have graduated.","Sau will luôn là have."],["By the time you will come, I will have left.","By the time you come, I will have left.","Sau by the time dùng hiện tại đơn."]],
 qs:[
 F("By the end of this month, we ___ all the old stock.",["will have sold","have sold","sold","will have sell"],"by the end of this month: xong trước mốc tương lai."),
 F("By the time you get home, I ___ dinner.",["will have cooked","have cooked","cooked","will have cook"],"Nấu xong trước khi bạn về."),
 F("She ___ from university by this time next year.",["will have graduated","has graduated","graduated","will has graduated"],"Tốt nghiệp trước mốc năm sau."),
 F("Don't come before six. We ___ cleaning by then.",["won't have finished","didn't finish","haven't finished","won't have finish"],"Trước 6 giờ vẫn chưa dọn xong."),
 F("___ you have signed the contract by Monday?",["Will","Do","Did","Are"],"Cấu trúc hỏi: Will + S + have + V3?"),
 F("Two years from now, they ___ paying off the house.",["will have finished","have finished","finished","will have finish"],"Hai năm nữa thì đã trả xong."),
 S("I will have answered all the emails by 5 p.m.",["by 5 p.m.","all the emails","answered","I"],"by + mốc: hạn phải xong."),
 S("By the time the guests arrive, we will have set the table.",["By the time","the guests","the table","set"],"By the time + hiện tại đơn đi với tương lai hoàn thành."),
 N("He will have left by noon.",["He won't have left by noon.","He won't has left by noon.","He won't have leave by noon.","He doesn't will have left by noon."],"won't + have + V3."),
 Q("They will have built the bridge by 2030.",["Will they have built the bridge by 2030?","Will they has built the bridge by 2030?","Do they will have built the bridge by 2030?","Will have they built the bridge by 2030?"],"Đảo will lên trước they, giữ have + V3.")
]},
{id:"future-perfect-continuous", col:2, row:3, name:"Tương lai hoàn thành tiếp diễn", en:"Future Perfect Continuous",
 pos:["S + will have been + V-ing","By May, I will have been working here for a year."], neg:["S + won't have been + V-ing","He won't have been waiting long."], ask:["Will + S + have been + V-ing?","Will you have been studying long?"],
 use:["Tính đến một mốc trong tương lai, việc đã kéo dài liên tục được bao lâu.","Thường có cả hai phần: by + mốc và for + khoảng thời gian."],
 signals:["by … for …","by next month … for","by the time … for","when … , for"],
 line:{bar:[105,252], ref:252, reflbl:"mốc tương lai", cap:"Tính đến mốc tương lai thì đã kéo dài được một khoảng."},
 ex:[["By June, I will have been working here for five years.","Đến tháng Sáu là mình làm ở đây tròn năm năm."],["By nine, she will have been studying for three hours.","Đến 9 giờ là cô ấy đã học được ba tiếng."],["When he lands, he will have been travelling for a whole day.","Khi hạ cánh là anh ấy đã đi suốt một ngày."],["How long will you have been living here by December?","Đến tháng Mười Hai là bạn ở đây được bao lâu?"]],
 bad:[["By May I will have been work here for a year.","By May I will have been working here for a year.","Sau been là V-ing."],["By May I will be working here for a year.","By May I will have been working here for a year.","Tính tổng thời gian đến một mốc thì cần have been."],["By then I will have been knowing him for ten years.","By then I will have known him for ten years.","know là trạng thái, dùng tương lai hoàn thành."]],
 qs:[
 F("By next April, he ___ for this company for ten years.",["will have been working","has been working","is working","will have been work"],"by next April + for ten years: tổng thời gian đến mốc tương lai."),
 F("By midnight, we ___ for eight hours straight.",["will have been driving","have been driving","are driving","will have driving"],"Đến nửa đêm là lái liên tục tám tiếng."),
 F("When the class ends, I ___ for three hours.",["will have been sitting","have been sitting","am sitting","will been sitting"],"Đến lúc tan học (tương lai) thì đã ngồi ba tiếng."),
 F("By the time the doctor sees us, we ___ for over an hour.",["will have been waiting","had been waiting","are waiting","will have been wait"],"Mốc là lúc bác sĩ khám, vẫn ở tương lai."),
 F("How long ___ English by the end of this year?",["will you have been learning","are you learning","you will have been learning","will you have been learn"],"Câu hỏi: How long will + S + have been + V-ing."),
 F("By 2030, my parents ___ that shop for twenty-five years.",["will have been running","have been running","are running","will has been running"],"Sau will luôn là have, không dùng has."),
 S("By next week, I will have been jogging for a month.",["By next week … for a month","jogging","I","will"],"by + mốc tương lai đi cùng for + khoảng thời gian."),
 S("She will have been teaching for twenty years by this September.",["for twenty years by this September","teaching","She","will"],"for cho biết độ dài, by cho biết mốc."),
 N("He will have been working all night.",["He won't have been working all night.","He won't been working all night.","He won't have working all night.","He won't have been work all night."],"won't + have been + V-ing."),
 Q("They will have been travelling for a week.",["Will they have been travelling for a week?","Will they been travelling for a week?","Will have they been travelling for a week?","Do they will have been travelling for a week?"],"Đảo will lên trước they, giữ have been + V-ing.")
]}
];
TENSES.forEach(u=>u.qs.forEach(x=>x.u=u));

const BASE = "/practice/tenses", NAME = "12 thì", MIXN = 20;
const say = t => `<button class="btn icon sm" data-say="${esc(t)}" aria-label="Nghe">${A.ic("speaker")}</button>`;
const best = id => ((A.state.flags.tenses||{})[id]);
const top = () => window.scrollTo({top:0,behavior:"instant"});
/* câu hoàn chỉnh đúng, dùng cho phần nghe và ôn lại */
const full = x => x.t==="form" ? x.q.replace("___",x.o[0]) : x.t==="sig" ? x.q : x.o[0];
const MODE = {form:"Chọn dạng đúng", sig:"Tìm dấu hiệu nhận biết", neg:"Chuyển sang câu phủ định", que:"Chuyển sang câu hỏi"};

/* trục thời gian tổng: 3 cột thời gian, 4 hàng thể */
const overviewSvg = () => {
  const X=[60,180,300], Y=[72,130,188,246], ROW=["Đơn","Tiếp diễn","Hoàn thành","HT tiếp diễn"];
  return `<svg class="tn-svg" viewBox="0 0 360 298" role="group" aria-label="Trục thời gian 12 thì">
    ${X.map((x,i)=>`<line class="${i===1?"now":"gd"}" x1="${x}" y1="36" x2="${x}" y2="292"/>`).join("")}
    <path class="ax" d="M6 36H352M344 30l9 6-9 6"/>
    ${X.map((x,i)=>`<circle class="ev" cx="${x}" cy="36" r="${i===1?7:5}"/><text class="hd" x="${x}" y="20" text-anchor="middle">${["Quá khứ","Hiện tại","Tương lai"][i]}</text>`).join("")}
    ${TENSES.map(u=>{ const x=X[u.col], y=Y[u.row], d=best(u.id)!=null; return `<a href="#${BASE}/${u.id}" class="${d?"done":""}" aria-label="${u.name}"><rect x="${x-55}" y="${y-24}" width="110" height="48" rx="13"/><text x="${x}" y="${y-2}" text-anchor="middle">${ROW[u.row]}</text><text class="sm" x="${x}" y="${y+13}" text-anchor="middle">${d?"✓ "+best(u.id)+"/"+u.qs.length:["Simple","Continuous","Perfect","Perfect Cont."][u.row]}</text></a>`; }).join("")}
  </svg>`;
};

/* trục thời gian nhỏ của từng thì */
const miniSvg = u => {
  const L=u.line, y=48;
  return `<svg class="tn-svg" viewBox="0 0 320 96" role="img" aria-label="${esc(L.cap)}">
    <path class="ax" d="M8 ${y}H310M302 ${y-6}l9 6-9 6"/>
    <line class="now" x1="160" y1="22" x2="160" y2="66"/>
    <text class="hd" x="160" y="14" text-anchor="middle">Bây giờ</text>
    <text class="sm" x="30" y="82" text-anchor="middle">Quá khứ</text><text class="sm" x="290" y="82" text-anchor="middle">Tương lai</text>
    ${L.bar?`<rect class="dur" x="${L.bar[0]}" y="${y-9}" width="${L.bar[1]-L.bar[0]}" height="18" rx="9"/><circle class="ev" cx="${L.bar[0]+5}" cy="${y}" r="4"/>`:""}
    ${L.arc?`<path class="arc" d="M${L.arc[0]} ${y-8}Q${(L.arc[0]+L.arc[1])/2} ${y-34} ${L.arc[1]} ${y-8}"/>`:""}
    ${(L.dot||[]).map(x=>`<circle class="ev" cx="${x}" cy="${y}" r="8"/>`).join("")}
    ${L.ref?`<circle class="ref" cx="${L.ref}" cy="${y}" r="7"/><text class="sm" x="${L.ref}" y="72" text-anchor="middle">${L.reflbl}</text>`:""}
  </svg>`;
};

route(/^\/practice\/tenses$/, ()=>{
  const v=view();
  const done=TENSES.filter(u=>best(u.id)!=null).length, mb=best("mix");
  v.innerHTML=`<div class="tn">${A.backLink("/train","Luyện tập")}<div class="eyebrow">Bài học và luyện tập</div><h1 class="display">12 thì trên trục thời gian</h1><p class="sub">Chạm vào một thì để xem công thức, dấu hiệu, ví dụ rồi làm 10 câu. Bạn đã làm ${done}/${TENSES.length} thì.</p>
    <div class="tn-card">${overviewSvg()}</div>
    <div class="dr-list"><a class="dr-row" href="#${BASE}/mix"><span class="e">🔀</span><span class="t"><b>Trộn 12 thì</b><span>${MIXN} câu ngẫu nhiên từ tất cả các thì</span></span><span class="dr-best ${mb==null?"none":""}">${mb==null?"Chưa làm":"Tốt nhất "+mb+"/"+MIXN}</span></a></div></div>`;
});

route(/^\/practice\/tenses\/([\w-]+)$/, id=>{
  const v=view(); const mix=id==="mix"; const u=TENSES.find(x=>x.id===id);
  const back=A.backLink(BASE,NAME);
  if(!u && !mix){ v.innerHTML=`${back}<p class="sub">Không tìm thấy bài này.</p>`; return; }

  const lesson=()=>{
    if(mix){
      v.innerHTML=`<div class="tn">${back}<div class="eyebrow">Thử thách</div><h1 class="display">Trộn 12 thì</h1><p class="sub">${MIXN} câu lấy ngẫu nhiên từ cả 12 thì. Đọc kỹ dấu hiệu thời gian rồi hãy chọn.</p>
        <div class="dr-acts"><button class="btn primary lg" id="tnGo">Bắt đầu ${MIXN} câu</button></div></div>`;
    } else {
      const form=[["+",u.pos],["−",u.neg],["?",u.ask]];
      v.innerHTML=`<div class="tn">${back}<div class="eyebrow">${u.en}</div><h1 class="display">${u.name}</h1>
        <div class="tn-card">${miniSvg(u)}<p class="muted small" style="margin:6px 0 0;text-align:center">${esc(u.line.cap)}</p></div>
        <div class="tn-card"><b>Công thức</b>${form.map(([s,[p,e]])=>`<div class="tn-form"><i>${s}</i><div><b>${esc(p)}</b><span>${esc(e)}</span></div></div>`).join("")}</div>
        <div class="tn-card"><b>Khi nào dùng</b><ul>${u.use.map(r=>`<li>${esc(r)}</li>`).join("")}</ul></div>
        <div class="tn-card"><b>Dấu hiệu nhận biết</b><div class="tn-chips">${u.signals.map(s=>`<span>${esc(s)}</span>`).join("")}</div></div>
        <div class="tn-card"><b>Ví dụ</b>${u.ex.map(([en,vi])=>`<div class="tn-ex">${say(en)}<div><b>${esc(en)}</b><span>${esc(vi)}</span></div></div>`).join("")}</div>
        <div class="tn-card"><b>Người Việt hay sai</b>${u.bad.map(([w,r,n])=>`<div class="tn-err"><s>${esc(w)}</s><b>${esc(r)}</b><span>${esc(n)}</span></div>`).join("")}</div>
        <div class="dr-acts"><button class="btn primary lg" id="tnGo">Làm ${u.qs.length} câu</button></div></div>`;
    }
    $("#tnGo",v).onclick=quiz;
  };

  const quiz=()=>{
    const qs=mix ? A.shuffle(TENSES.flatMap(t=>t.qs)).slice(0,MIXN) : A.shuffle(u.qs.slice());
    let i=0, score=0; const missed=[];
    const show=()=>{
      const x=qs[i];
      const ask=x.t==="sig"?`<div class="tn-ask">Cụm từ nào là dấu hiệu nhận biết thì (không tính động từ)?</div>`:x.t==="form"?"":`<div class="tn-ask">Chọn câu chuyển đúng, giữ nguyên thì.</div>`;
      v.innerHTML=`<div class="tn">${back}<div class="dr-top"><div class="dr-bar"><i style="width:${i/qs.length*100}%"></i></div><div class="dr-n">${i+1}/${qs.length}</div></div><div class="dr-q"><div class="dr-mode">${MODE[x.t]}</div><div class="tn-src">${esc(x.q)}</div>${ask}</div><div class="dr-opts">${A.shuffle(x.o.slice()).map(o=>`<button class="opt" data-o="${esc(o)}">${esc(o)}</button>`).join("")}</div><div id="tnFb" aria-live="polite"></div></div>`;
      top();
      $$(".opt",v).forEach(b=>b.onclick=()=>{
        const picked=b.dataset.o, ok=picked===x.o[0];
        $$(".opt",v).forEach(o=>{ o.disabled=true; if(o.dataset.o===x.o[0]) o.classList.add("right"); });
        if(ok) score++; else { b.classList.add("wrong"); missed.push({x,picked}); }
        try{ Fun.sfx(ok?"right":"wrong"); }catch(e){}
        const s=full(x);
        $("#tnFb",v).innerHTML=`<div class="tn-why"><b class="${ok?"ok":"no"}">${ok?"Đúng rồi!":"Chưa đúng."}</b><div>${esc(x.why)}</div>${mix?`<div class="muted small">Thì: <a href="#${BASE}/${x.u.id}">${x.u.name}</a></div>`:""}<div class="tn-ex">${say(s)}<div><b>${esc(s)}</b></div></div></div>
          <div class="dr-acts"><button class="btn primary" id="tnNx">${i+1<qs.length?"Câu tiếp":"Xem kết quả"}</button></div>`;
        const nx=$("#tnNx",v); nx.onclick=()=>{ i++; i<qs.length?show():end(); };
        nx.scrollIntoView({behavior:"smooth",block:"nearest"});
      });
    };

    const end=()=>{
      const f=A.state.flags; f.tenses=f.tenses||{}; const prev=f.tenses[id]; const isBest=prev==null||score>prev; if(isBest) f.tenses[id]=score;
      const n=qs.length, xp=5+score;
      A.addXP(xp); A.save();
      if(score>=n*.8){ try{ A.confetti(); Fun.sfx("level"); }catch(e){} }
      const msg=score===n?"Trọn điểm, quá đỉnh!":score>=n*.8?"Rất tốt!":score>=n*.5?"Khá ổn, làm thêm một lượt nữa nhé.":"Chưa chắc lắm, xem lại công thức rồi thử lại nhé.";
      const next=mix?null:TENSES[TENSES.indexOf(u)+1];
      const review=missed.map(({x,picked})=>{
        const s=full(x);
        return `<div><div class="tn-ex">${say(s)}<div><b>${esc(s)}</b></div></div><small>${x.u.name} · Bạn chọn: ${esc(picked)} · Đáp án: ${esc(x.o[0])}</small>${esc(x.why)}</div>`;
      }).join("");
      v.innerHTML=`<div class="tn">${back}<div class="dr-end"><div class="dr-big">${score>=n*.8?"🎉":score>=n*.5?"👍":"💪"}</div><div class="dr-score">${score}/${n}</div><p class="sub">${msg}${isBest&&prev!=null?" Kỷ lục mới của bạn.":""}</p><p class="muted small">+${xp} XP</p>
        ${missed.length?`<h3 style="text-align:left;margin:18px 0 0">Xem lại câu sai (${missed.length})</h3><div class="tn-rv">${review}</div>`:`<p class="muted">Không sai câu nào.</p>`}
        <div class="dr-acts">${next?`<a class="btn primary" href="#${BASE}/${next.id}">Thì tiếp: ${next.name}</a>`:""}<button class="btn" id="tnAgain">${mix?"Làm lượt mới":"Làm lại bài này"}</button>${mix?"":`<button class="btn" id="tnRead">Đọc lại bài học</button>`}<a class="btn" href="#${BASE}">Về trục thời gian</a></div></div></div>`;
      top();
      $("#tnAgain",v).onclick=quiz;
      const rd=$("#tnRead",v); if(rd) rd.onclick=()=>{ lesson(); top(); };
    };
    show();
  };
  lesson();
});
})();
