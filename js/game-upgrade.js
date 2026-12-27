/* Cacao English: "Nâng cấp từ vựng", route #/game/upgrade
   Câu có một từ "thường" được tô sáng, chọn cách nói mạnh hơn để leo thang 10 bậc. 3 tim.
   Kỷ lục: state.flags.upgradeBest = {A2:điểm, B1:điểm, B2:điểm} */
(function(){
const A=window.App; if(!A||!A.route) return;
const {route,view,$,$$,esc}=A;
const STEPS=10, LIVES=3;
const LV={A2:{name:"A2 → B1",vi:"Từ quen thuộc, nâng nhẹ"},B1:{name:"B1 → B2",vi:"Tính từ, động từ giàu sắc thái"},B2:{name:"B2 → C1",vi:"Văn phong công việc, collocation"}};

/* mỗi dòng: câu có [phần cần nâng cấp]|đáp án|3 phương án sai|ghi chú.
   Chỉ đáp án được phép đọc tự nhiên trong câu: phương án sai phải sai dạng từ, sai kết hợp từ
   hoặc lệch hẳn nghĩa. Đừng thêm từ đồng nghĩa "cũng tạm được". */
const RAW={
A2:`The film was [very good].|excellent|goodly|very well|good-looking|"Excellent" đã mang nghĩa "rất tốt" nên không thêm "very" đằng trước.
They live in a [very big] house.|huge|tall-hearted|bulky|much|"Huge" là to hẳn ra, hơn "big" một bậc. Muốn nhấn thêm thì nói "absolutely huge".
Our hotel room was [very small].|tiny|little bit|few|short|"Tiny" là bé xíu, nghe sinh động hơn "very small".
I was [very tired] after the long walk.|exhausted|tiring|sleeping|exhausting|"Exhausted" là mệt rã rời. "Exhausting" dùng cho việc làm người ta mệt.
I'm [very hungry]. Let's eat now!|starving|starved of|hungrily|thirsty|"Starving" là đói meo, rất hay gặp khi nói chuyện thân mật.
The water is [very cold]. I can't swim in it.|freezing|freezer|frozen food|chilled out|"Freezing" là lạnh cóng. "Chilled out" lại có nghĩa là thư giãn.
It's [very hot] in this kitchen.|boiling|boiled|burnt|heated up to|"Boiling" (nóng như đổ lửa) là cách nói quen thuộc khi than trời nóng, phòng nóng.
The children were [very happy] to see the puppy.|delighted|delightful|pleasing|luckily|"Delighted" tả người đang rất vui; "delightful" tả thứ làm người ta vui.
Your bedroom is [very dirty]!|filthy|dirt|muddy-minded|dusted|"Filthy" là bẩn kinh khủng, sắc thái mạnh và hơi chê trách.
The house is [very clean] today.|spotless|clearly|pure-hearted|cleanly|"Spotless" là sạch không một vết bẩn.
That joke was [very funny].|hilarious|funnily|fun of|laughing|"Hilarious" là buồn cười đến mức cười phá lên.
I was [very angry] when he broke my phone.|furious|anger|nervously|angrily|"Furious" là giận điên lên, mạnh hơn "angry" nhiều.
The baby is [very pretty].|gorgeous|prettily|beauty|handsomely|"Gorgeous" là xinh ơi là xinh, dùng rất tự nhiên trong lời khen.
The exam was [very easy].|a piece of cake|a cup of tea|easily|a slice of bread|"A piece of cake" là dễ như ăn bánh, chỉ dùng khi nói thân mật.
The test was [very hard]. Nobody finished it.|extremely difficult|hardly|extreme difficulty|difficultly|Lưu ý "hardly" nghĩa là "hầu như không", không phải "rất khó".
The soup is [very tasty].|delicious|deliciously|tasteless|tasting|"Delicious" đã là rất ngon, không cần "very".
I'm [very sure] that I locked the door.|positive|surely|secure|certainly|"I'm positive" nghĩa là chắc chắn một trăm phần trăm.
The news made her [very sad].|heartbroken|heartbreaking|sadness|sadly|"Heartbroken" là đau lòng; "heartbreaking" tả tin hay câu chuyện.
I am [very scared] of snakes.|terrified|terrible|terrific|terrifying|"Terrified" là sợ khiếp vía. "Terrific" lại có nghĩa là tuyệt vời.
This book is [very interesting].|fascinating|fascinated|interested|fascination|"Fascinating" tả thứ cuốn hút; "fascinated" tả người bị cuốn hút.
The street was [very crowded].|packed|packaged|full up of|crowd|"Packed" là đông nghẹt, chật kín người.
It's [very important] to drink enough water.|essential|necessity|essentially|importance|"Essential" là thiết yếu, không có không được.
The old man is [very rich].|wealthy|wealth|expensive|valuable|"Wealthy" trang trọng hơn "rich". "Expensive" chỉ dùng cho giá cả.
Can I [get] a copy of the receipt, please?|have|become|arrive|take up|"Can I have…?" tự nhiên và lịch sự hơn "Can I get…?" trong nhiều tình huống.
You will [get] an email from us tomorrow.|receive|achieve|accept of|reach to|"Receive" trang trọng hơn "get", hay dùng trong email công việc.
How did you [get] the tickets? They were sold out!|obtain|contain|retain|attain to|"Obtain" là kiếm được, có được, thường sau một chút công sức.
Please [say] your name and address.|state|speak to|tell about|talk|"State" dùng khi khai thông tin một cách rõ ràng, trang trọng.
Can you [help me with] these boxes?|give me a hand with|give me a hand of|assist to me with|support me on|"Give someone a hand with something" là giúp một tay, thân mật và rất tự nhiên.
We need to [ask for] more time.|request|require to|demand for|question|"Request" lịch sự; "demand" thì gắt và không đi với "for" khi là động từ.
The shop will [give you your money back].|refund you|return you|repay you back money|restore you|"Refund" là hoàn tiền: "They refunded me."
I want to [buy] a flat one day.|purchase|purpose|pursue to|pay|"Purchase" trang trọng, hay thấy trên hóa đơn và hợp đồng.
The children [ate] all the pizza in two minutes.|devoured|dined|fed|swallowed up of|"Devour" là ngấu nghiến, ăn sạch rất nhanh.
She [looked at] the old photo for a long time.|gazed at|glanced at|glimpsed|viewed on|"Gaze" là nhìn đăm đắm. "Glance" và "glimpse" chỉ là nhìn lướt.
He [walked] slowly along the beach, enjoying the sunset.|strolled|marched|rushed|stepped on|"Stroll" là đi dạo thong thả. "March" là đi đều, dứt khoát.
The dog [ran] towards us very fast.|dashed|wandered|crept|jogged on|"Dash" là lao vút đi. "Creep" là rón rén, "wander" là đi lang thang.
The weather was [very bad] on our holiday.|awful|badly|awfully|badness|"Awful" là tệ hại. "Awfully" là trạng từ, ví dụ "awfully cold".
This film is [very boring].|dull as dishwater|bored to death|boredom|boringly|"Dull as dishwater" là chán ngắt, cách nói hình ảnh trong văn nói.
The library is [very quiet] at night.|silent|quietness|quite|silently|"Silent" là im phăng phắc. Cẩn thận đừng nhầm "quiet" với "quite".
Thank you, that's [very kind].|most thoughtful|kindness|very kindly|a kind|"That's most thoughtful of you" là lời cảm ơn lịch thiệp.
I [really like] chocolate ice cream.|adore|am fond|enjoy to eat|am keen|"Adore" là mê tít. "Fond" và "keen" phải đi với "of", "on".`,

B1:`The news about the accident was [very bad].|dreadful|dreadfully|dread|bad-tempered|"Dreadful" là khủng khiếp, hay dùng cho tin xấu và thời tiết.
We had a [very good] view from the top.|superb|superbly|superior than|supreme to|"Superb" là tuyệt hảo, hợp với view, meal, performance.
The team made [a very big] effort to finish on time.|an enormous|a tall|a heavy-duty|a wide|"An enormous effort" là kết hợp tự nhiên. "Tall", "wide" không đi với "effort".
I was [very surprised] when I heard my score.|astonished|astonishing|surprisingly|wondered|"Astonished" là sửng sốt; "astonishing" tả điều gây sửng sốt.
His explanation was [very clear].|crystal clear|glass clear|clearly seen|clear-cut off|"Crystal clear" là rõ như pha lê. Đây là cụm cố định, không đổi "crystal" được.
The patient is now [very weak].|frail|fragile-minded|breakable|faintly|"Frail" tả người già hoặc bệnh yếu ớt. "Breakable" dùng cho đồ vật.
The new phone is [very popular] with teenagers.|a huge hit|a big fame|much favourite|popularly known|"A huge hit with" nghĩa là rất được ưa chuộng.
Prices went up [very quickly] last month.|sharply|sharp|hastily|speedy|Với giá cả, tăng giảm đột ngột dùng "sharply". "Hastily" là vội vàng.
The company's sales [went up] last year.|increased|raised|rose up to|grew up|"Raise" cần tân ngữ; "grow up" là lớn lên, dùng cho người.
The number of visitors [went down] in winter.|declined|reduced down|shortened|fell off from|"Decline" là giảm dần, hay gặp trong báo cáo.
We need to [make this process better].|improve this process|increase this process|improvise this process|recover this process|Gộp "make… better" thành "improve" cho gọn.
Scientists are trying to [find out] the cause of the disease.|identify|invent|found|search for out|"Identify the cause" là xác định nguyên nhân. "Invent" là phát minh ra cái chưa có.
The manager will [look into] your complaint. Choose a more formal verb.|investigate|research about|inspect into|examine over|"Investigate" là điều tra, xem xét kỹ, hợp với complaint, problem.
The factory [makes] 500 chairs a day.|produces|productivity|creates up|performs|"Produce" là sản xuất. "Perform" dùng cho biểu diễn hoặc thực hiện nhiệm vụ.
We should [keep] our old customers.|retain|remain|contain|sustain to|"Retain customers" là giữ chân khách. "Remain" là vẫn còn, không có tân ngữ.
The government plans to [get rid of] this tax.|abolish|demolish|vanish|extinguish|"Abolish" là bãi bỏ luật, thuế. "Demolish" là phá dỡ công trình.
They had to [put off] the meeting until Monday.|postpone|prolong|post|preserve|"Postpone" là hoãn sang lúc khác. "Prolong" là kéo dài thêm.
I can't [stand] this noise any longer.|tolerate|suffer from|support with|endurance|"Tolerate" trang trọng hơn "stand", nghĩa là chịu đựng.
He [asked for] her forgiveness. Choose a stronger verb.|begged for|pleaded|requested for|implored to|"Beg for forgiveness" là cầu xin tha thứ, tha thiết hơn "ask". "Plead" phải đi là "plead for".
The doctor [told] him to stop smoking.|urged|suggested|insisted|recommended him|"Urge someone to" là khuyên mạnh. "Suggest" không đi với "someone to".
She [thinks about] her future a lot.|contemplates|considers about|reflects|meditates of|"Contemplate" là ngẫm nghĩ kỹ. "Reflect" phải đi với "on".
The two brothers look [very similar].|almost identical|identically|the same like|alike to each|"Almost identical" là giống nhau như đúc.
The journey was [very long and tiring].|gruelling|lengthy of|tireless|exhaustive|"Gruelling" là mệt bã người. "Exhaustive" nghĩa là đầy đủ, toàn diện.
It was a [very sad] story.|tragic|tragedy|miserably|depressed|"Tragic" là bi thảm. "Depressed" tả người đang chán nản.
The athlete showed [very great] courage.|tremendous|bulky|giant-size|vast-scale|"Tremendous courage/effort/success" đều tự nhiên.
The old building is in a [very bad] condition.|terrible|terribly|terrified|terrorised|"In terrible condition" là xuống cấp nặng.
This information is [very useful].|invaluable|valueless|unvalued|priced|"Invaluable" là vô cùng quý, còn "valueless" mới là vô giá trị.
She is [very interested in] history.|passionate about|passionate of|enthusiastic on|eager in|"Passionate about" là đam mê. Nhớ đúng giới từ "about".
The pain in my back is [very strong].|severe|strict|stiff-necked|stern|"Severe pain" là cơn đau dữ dội. "Strict", "stern" dùng cho người, quy định.
It rained [very hard] all night.|heavily|hardly|strongly|bigly|Mưa to là "rain heavily". "Hardly" là hầu như không.
We are [very grateful for] your support.|deeply appreciative of|deep thankful for|highly thanks for|greatly gratitude for|"Deeply appreciative of" nghe trân trọng, hợp thư công việc.
The room was [very messy].|in complete chaos|a total messy|fully untidiness|in whole disorder|"In complete chaos" là bừa bộn tan hoang.
Her answer was [very quick].|prompt|promptly|hurry|rapidness|"A prompt reply" là trả lời ngay, khen sự đúng hẹn.
The boss was [not happy] about the delay.|displeased|displeasure|displeasing|unhappily|"Displeased" là không hài lòng. "Unpleasant" tả người hoặc việc khó chịu.
I [completely agree] with you.|couldn't agree more|can't agree at all|am agree totally|agree at most|"I couldn't agree more" nghĩa là đồng ý hết mức, không thể hơn.
The mountain air was [very fresh].|crisp|crispy|freshly|fleshy|"Crisp air" là không khí mát lạnh, trong lành. "Crispy" là giòn, dùng cho đồ ăn.
The children were [very noisy] at the party.|rowdy|noise|loudness|aloud|"Rowdy" là ồn ào, quậy phá.
Winning the prize made him [very proud].|immensely proud|immense proud|hugely pride|proudly much|"Immensely" là trạng từ nhấn mạnh trang nhã hơn "very".
The instructions were [very confusing].|baffling|baffled|confusion|puzzle|"Baffling" là khó hiểu đến bó tay; "baffled" tả người đang bối rối.
They [started] a new business together.|launched|opened up to|began off|initialised|"Launch a business/product" là khai trương, tung ra.`,

B2:`Our team will [help] you with the installation.|assist|assist to|aid to|contribute|"Assist someone with something" là cách nói chuẩn trong thư công việc.
The figures [show] that demand is rising.|demonstrate|display off|expose|appear|"Demonstrate that…" dùng khi số liệu chứng minh một điều.
We [need] your signature before we can proceed.|require|request for|necessitate you|oblige|"Require" trang trọng, nghĩa là bắt buộc phải có.
I'd like to [talk about] the budget.|discuss|discuss about|mention about|converse|"Discuss" đi thẳng với tân ngữ, không thêm "about".
We [want] to expand into new markets next year.|aim|desire of|wish for|seek for|"Aim to" là đặt mục tiêu. "Seek" đi thẳng với "to", không có "for".
Please [tell] us of any change of address.|notify|announce|declare|inform about to|"Notify someone of something" là thông báo chính thức.
The new system will [cut] our costs.|reduce|diminish off|decline|decrease down|"Reduce costs" là kết hợp chuẩn. "Decline" không có tân ngữ theo nghĩa này.
We must [deal with] this problem immediately.|tackle|handle with|cope|solve with|"Tackle a problem" là bắt tay giải quyết. "Cope" cần "with".
The report [points out] the main risks.|highlights|enlightens|heightens|spotlights on|"Highlight" là nêu bật. "Heighten" là làm tăng lên.
We will [carry out] a survey next month.|conduct|behave|lead up|operate on|"Conduct a survey" là tiến hành khảo sát. "Operate on" là phẫu thuật.
The delay [caused] a lot of complaints.|prompted|resulted|led|aroused to|"Prompt complaints" là làm dấy lên phàn nàn. "Result", "lead" cần "in", "to".
This policy may [hurt] our reputation.|damage|damaging|wound|harm to|"Damage our reputation" là kết hợp tự nhiên nhất. "Wound" chủ yếu dùng cho thân thể hoặc cảm xúc.
The merger will [make our position stronger].|consolidate our position|solidify up our position|condense our position|strength our position|"Consolidate a position" là củng cố vị thế.
I [think] the deadline is realistic. Choose a formal phrase.|am of the opinion that|have opinion that|am in thought that|consider of|"I am of the opinion that…" rất trang trọng, hợp văn bản hơn là nói chuyện.
We [got] a 20% growth in revenue.|achieved|succeeded|reached to|accomplished at|"Achieve growth" là đạt tăng trưởng. "Succeed" cần "in".
The company [gave each employee] a laptop.|provided each employee with|supplied to each employee with|offered to each employee of|equipped to each employee|"Provide someone with something": cấp cho ai cái gì.
They decided to [stop] the project for good.|terminate|determine|cease from|halt off|"Terminate" là chấm dứt hẳn, hay gặp trong hợp đồng.
The manager [agreed to] our proposal.|approved|accepted to|consented|admitted to|"Approve a proposal" là phê duyệt. "Consent" phải đi với "to".
We need to [check] these figures before the audit.|verify|certify to|testify|justify for|"Verify" là kiểm tra cho chắc là đúng.
The new hire [quickly understood] the workflow.|grasped|gripped|clutched at|seized up|"Grasp a concept" là nắm bắt. "Grip", "clutch" là nắm bằng tay.
The CEO [talked a lot about] the company's future.|elaborated on|elaborated about of|lectured of|expanded|"Elaborate on" là trình bày chi tiết, thêm ý.
Poor planning [made the situation worse].|exacerbated the situation|exasperated the situation|aggressed the situation|worsened off the situation|"Exacerbate" là làm trầm trọng thêm. Đừng nhầm với "exasperate" (làm ai phát bực).
The two departments must [work together] more closely.|collaborate|corroborate|elaborate|collapse|"Collaborate" là hợp tác. "Corroborate" là chứng thực.
Our data [supports] his claim.|corroborates|collaborates|cooperates|confides|"Corroborate a claim" là củng cố, chứng thực lời khẳng định.
The new law will [greatly affect] small businesses.|have a profound impact on|make a deep impact to|do a heavy effect on|give a big affect to|"Have a profound impact on": tác động sâu sắc. Động từ đi kèm là "have".
We should [put customer feedback first].|prioritise customer feedback|priority customer feedback|primarily customer feedback|precede customer feedback|"Prioritise" là đặt lên ưu tiên hàng đầu.
The changes are [very small] and will hardly be noticed.|negligible|negligent|neglected|neglectful|"Negligible" là không đáng kể. "Negligent" là cẩu thả, tắc trách.
His presentation was [very convincing].|compelling|compulsory|compulsive|compelled|"Compelling" là thuyết phục mạnh. "Compulsory" là bắt buộc.
The evidence is [very clear]: the method works.|overwhelming|overwhelmed|overtaking|overruled|"Overwhelming evidence" là bằng chứng áp đảo.
This issue is [very common] in the industry.|widespread|widely|wide-open|widened|"Widespread" là lan rộng, phổ biến khắp nơi.
The market is [very competitive].|cut-throat|cut-price|sharp-edged|sharp-tongued|"Cut-throat" là cạnh tranh khốc liệt. "Cut-price" là giá rẻ.
She has [a very good] knowledge of tax law.|an in-depth|a deeply|a high-up|a profoundness|"In-depth knowledge" là hiểu biết chuyên sâu.
The timeline you suggested is [too hopeful].|overly optimistic|over hopefully|too much optimism|hopeful enough|"Overly optimistic" là cách góp ý khéo rằng kế hoạch quá lạc quan.
We were [very surprised] by the sudden resignation.|taken aback|taken apart|taken in|taken after|"Taken aback" là sững sờ. "Taken in" là bị lừa.
The report is [full of] useful examples.|replete with|complete of|abundant of|filled of|"Replete with" khá văn viết, nghĩa là đầy ắp.
The instructions must be [very exact].|meticulously precise|meticulous precise|precisely meticulousness|exactness|"Meticulously precise": chính xác đến từng li.
Staff are [not willing] to accept the new shifts.|reluctant|reluctance|unwillingly|resistant to|"Reluctant to do" là miễn cưỡng. "Resistant to" đi với danh từ hoặc V-ing.
Sales [rose very fast] after the campaign.|soared|sored|aroused|raised|"Soar" là tăng vọt. "Raise" cần tân ngữ, quá khứ của "rise" là "rose".
The share price [fell very fast] this morning.|plummeted|plunged down of|dropped off from|declined itself|"Plummet" là lao dốc, mạnh hơn "fall" rất nhiều.
This step is [very important] to the success of the launch.|crucial|crucially|crux|critic|"Crucial to" là mang tính then chốt.`
};
const DATA={};
for(const l in RAW) DATA[l]=RAW[l].split("\n").map(r=>{
  const p=r.split("|"), m=p[0].match(/^(.*?)\[(.+?)\](.*)$/);
  return {pre:m[1],weak:m[2],post:m[3],ans:p[1],bad:p.slice(2,5),vi:p[5]};
});

const mascot=(m,s,c)=>window.Fun&&Fun.mascot?Fun.mascot(m,s,c):"";
const sfx=n=>{ try{ window.Fun&&Fun.sfx&&Fun.sfx(n); }catch(e){} };
const buzz=p=>{ try{ window.Fun&&Fun.buzz&&Fun.buzz(p); }catch(e){} };
const speak=t=>{ try{ if(window.Speech) Speech.speak(t,{}); }catch(e){} };
const hush=()=>{ try{ window.Speech&&Speech.stop&&Speech.stop(); }catch(e){} };
const bests=()=>(A.state.flags&&A.state.flags.upgradeBest)||{};
const best=l=>+bests()[l]||0;
const myLevel=()=>{ const l=String((A.state.profile&&A.state.profile.level)||""); return /^(B2|C)/.test(l)?"B2":/^B1/.test(l)?"B1":"A2"; };
const heart=on=>`<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 21l-8.3-8.1a5.3 5.3 0 0 1 8.3-6.6 5.3 5.3 0 0 1 8.3 6.6z" fill="${on?"#B5463A":"none"}" stroke="${on?"#B5463A":"currentColor"}" stroke-width="2" opacity="${on?1:.4}"/></svg>`;

function css(){
  if(document.getElementById("ugCss")) return;
  const s=document.createElement("style"); s.id="ugCss"; s.textContent=`
.ug-wrap{max-width:600px;margin:0 auto}
.ug-wrap .btn{min-height:44px}
.ug-hud{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px}
.ug-hearts{display:flex;gap:2px;min-width:72px;color:var(--ink)}
.ug-ladder{display:flex;align-items:flex-end;gap:4px;height:96px;padding:8px 8px 0;border-radius:var(--r-md);border:1px solid var(--stroke);background:linear-gradient(180deg,#F8ECD8,#E6C6A0)}
[data-theme="dark"] .ug-ladder{background:linear-gradient(180deg,#2B1D17,#56392A)}
.ug-step{position:relative;flex:1;border-radius:6px 6px 0 0;background:rgba(111,74,56,.22);transition:background-color .3s}
.ug-step.on{background:#8C5A43}
.ug-step.now::after{content:"☕";position:absolute;left:50%;bottom:100%;transform:translateX(-50%);font-size:18px;line-height:1.2}
.ug-card{margin:10px 0;padding:16px 14px;border-radius:var(--r-md);border:1px solid var(--stroke);background:var(--surface-hi);color:var(--ink);text-align:center}
.ug-card p{margin:0;font-size:18px;font-weight:700;line-height:1.5;overflow-wrap:anywhere}
.ug-card mark{background:#F1D3A8;color:#4A2E22;border-radius:6px;padding:0 5px;border-bottom:3px solid #A0522D}
.ug-card mark.done{background:#CFE3C4;color:#20401F;border-color:#4C8A5B}
.ug-opts{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.ug-opt{min-width:0;min-height:56px;padding:8px;border:0;border-radius:14px;background:#8C5A43;color:#FFF9F0;font:inherit;font-weight:800;font-size:15px;line-height:1.3;cursor:pointer;touch-action:manipulation;overflow-wrap:anywhere;box-shadow:0 4px 0 #5A3628}
.ug-opt:active{transform:translateY(2px);box-shadow:0 2px 0 #5A3628}
.ug-opt:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
.ug-opt.good{background:#4C8A5B;box-shadow:0 4px 0 #2F5A3A}
.ug-opt.bad{background:#A6493A;box-shadow:0 4px 0 #7A2D25;opacity:.7;text-decoration:line-through}
.ug-opt:disabled{cursor:default}
.ug-msg{min-height:24px;margin-top:10px;text-align:center;font-weight:700;font-size:14px;color:var(--ink2)}
.ug-note{margin-top:6px;padding:10px 12px;border-radius:var(--r-md);border:1px solid var(--stroke);background:var(--surface-hi);color:var(--ink);font-size:14px;line-height:1.5}
#ugNext{width:100%;min-height:50px;margin-top:8px;scroll-margin-bottom:110px}
.ug-levels{display:grid;gap:8px;margin:14px auto 0;max-width:400px}
.ug-levels .btn{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;min-height:56px;text-align:left}
.ug-levels small{display:block;font-weight:600;opacity:.8}
.ug-list{display:grid;gap:6px;margin-top:8px}
.ug-res{display:block;width:100%;text-align:left;padding:9px 12px;border-radius:12px;border:1px solid var(--stroke);background:var(--surface-hi);color:var(--ink);font:inherit;font-size:14px;line-height:1.45;cursor:pointer;overflow-wrap:anywhere}
.ug-res span{display:block;color:var(--ink2)}
@media (prefers-reduced-motion:reduce){.ug-step{transition:none}}`;
  document.head.appendChild(s);
}

route(/^\/game\/upgrade$/, ()=>{ css(); menu(view()); });

function menu(v){
  const mine=myLevel();
  v.innerHTML=`<div class="ug-wrap">${A.backLink("/train","Luyện tập")}<section class="glass gm-end">${mascot("happy",110,"float")}
  <h1 class="display">Nâng cấp từ vựng</h1><p>Đổi phần được tô sáng thành cách nói "xịn" hơn. Mỗi câu đúng leo một bậc, đủ ${STEPS} bậc là thắng. Bạn có ${LIVES} tim.</p>
  <div class="ug-levels">${Object.keys(LV).map(l=>`<button class="btn ${l===mine?"primary":"ghost"}" data-lv="${l}"><span><b>${LV[l].name}</b><small>${LV[l].vi}</small></span><span>Kỷ lục ${best(l)}</span></button>`).join("")}</div></section></div>`;
  $$("[data-lv]",v).forEach(b=>b.onclick=()=>{ sfx("tap"); play(v,b.dataset.lv); });
}

const seen={};   /* tránh lặp câu giữa các lượt trong cùng phiên */
function deal(lv){
  const used=seen[lv]||(seen[lv]=new Set());
  let free=DATA[lv].filter(x=>!used.has(x));
  if(free.length<STEPS+LIVES){ used.clear(); free=DATA[lv].slice(); }
  return A.shuffle(free.slice());
}

/* "Choose a ... verb." ở cuối câu là lời nhắc, không thuộc câu */
const HINT=/ Choose a [^.]+\.$/;
const body=it=>it.post.replace(HINT,"");
const full=it=>it.pre+it.ans+body(it);
const question=it=>esc(it.pre)+`<mark>${esc(it.weak)}</mark>`+esc(body(it));
const upgraded=it=>esc(it.pre)+`<mark class="done">${esc(it.ans)}</mark>`+esc(body(it));

function play(v,level){
  const gen=A._gen, deck=deal(level);
  let r=0, step=0, lives=LIVES, score=0, locked=false, first=true;
  const missed=new Set();
  v.innerHTML=`<div class="ug-wrap">${A.backLink("/train","Thoát")}<div class="ug-hud"><div class="ug-hearts" id="ugH" role="img"></div>
  <div class="gm-stat" style="text-align:center"><small>Điểm</small><span id="ugS">0</span></div>
  <div class="gm-stat" style="text-align:center"><small>Kỷ lục</small><span>${best(level)}</span></div>
  <div class="gm-stat" style="text-align:right;min-width:64px"><small>Bậc</small><span id="ugN"></span></div></div>
  <div class="ug-ladder" id="ugL" aria-hidden="true">${[...Array(STEPS)].map((_,i)=>`<div class="ug-step" style="height:${14+i*6}px"></div>`).join("")}</div>
  <div class="ug-card"><p id="ugQ" lang="en"></p></div>
  <div class="ug-opts" id="ugO"></div><div class="ug-msg" id="ugM" aria-live="polite"></div><div id="ugA"></div></div>`;
  const ladder=$("#ugL",v), msg=$("#ugM",v), opts=$("#ugO",v), after=$("#ugA",v);
  const alive=()=>A._gen===gen&&ladder.isConnected;

  function hud(){
    $("#ugS",v).textContent=score; $("#ugN",v).textContent=step+"/"+STEPS;
    const h=$("#ugH",v); h.innerHTML=[...Array(LIVES)].map((_,i)=>heart(i<lives)).join(""); h.setAttribute("aria-label",`Còn ${lives} tim`);
    $$(".ug-step",ladder).forEach((d,i)=>{ d.classList.toggle("on",i<step); d.classList.toggle("now",i===step-1); });
  }

  function round(){
    const it=deck[r]; seen[level].add(it); locked=false; first=true;
    after.innerHTML=""; msg.textContent=HINT.test(it.post)?"Chọn cách nói mạnh hoặc trang trọng hơn":"Chọn cách nâng cấp đúng";
    $("#ugQ",v).innerHTML=question(it);
    opts.innerHTML=A.shuffle([it.ans,...it.bad]).map(w=>`<button type="button" class="ug-opt" lang="en" data-w="${esc(w)}">${esc(w)}</button>`).join("");
    $$(".ug-opt",opts).forEach(b=>b.onclick=()=>pick(b,it));
    window.scrollTo(0,0);
  }

  /* hiện câu đã nâng cấp và ghi chú, chờ người chơi bấm tiếp để kịp đọc */
  function reveal(it,label,done){
    locked=true; const at=Date.now(), sentence=full(it);
    $$(".ug-opt",opts).forEach(x=>{ x.disabled=true; if(x.dataset.w===it.ans) x.classList.add("good"); });
    $("#ugQ",v).innerHTML=upgraded(it);
    after.innerHTML=`<div class="ug-note">${esc(it.vi)}<div style="margin-top:8px"><button type="button" class="btn sm ghost" data-say="${esc(sentence)}">🔊 Nghe lại</button></div></div>
    <button type="button" class="btn primary" id="ugNext">${label}</button>`;
    speak(sentence);
    const nx=$("#ugNext",v);
    /* chặn bấm đúp lỡ tay */
    nx.onclick=()=>{ if(!alive()||Date.now()-at<400) return; hush(); done(); };
    nx.scrollIntoView({block:"nearest"});
  }

  function pick(b,it){
    if(locked||b.disabled||!alive()) return;
    if(b.dataset.w===it.ans){
      step++; const gain=first?10:5; score+=gain; hud(); sfx(step%5===0?"combo":"right"); buzz(12);
      msg.textContent=step>=STEPS?"Lên đến đỉnh thang!":`Đúng rồi! +${gain}, leo lên bậc ${step}.`;
      reveal(it, step>=STEPS?"Xem kết quả":"Câu tiếp ▶", ()=>{ if(step>=STEPS||r+1>=deck.length) end(); else { r++; round(); } });
    } else {
      b.classList.add("bad"); b.disabled=true; first=false; lives--; missed.add(it); hud(); sfx("wrong"); buzz([40,30,40]);
      if(lives>0){ msg.textContent=`Chưa đúng, mất 1 tim. Còn ${lives} tim, thử lại nhé.`; return; }
      msg.textContent="Hết tim rồi. Xem đáp án nhé.";
      reveal(it,"Xem kết quả",end);
    }
  }

  function end(){
    if(!alive()) return;
    const won=step>=STEPS, bonus=won?lives*10:0; score+=bonus;
    const prev=best(level), nb=score>prev;
    if(nb){ A.state.flags=A.state.flags||{}; A.state.flags.upgradeBest={...bests(),[level]:score}; }
    const xp=step?Math.min(40,3+step*3+(won?lives*2:0)):0;
    if(xp&&A.addXP) A.addXP(xp); A.save&&A.save(); sfx("level"); if((nb||won)&&A.confetti) A.confetti();
    const list=[...missed];
    v.innerHTML=`<div class="ug-wrap">${A.backLink("/train","Luyện tập")}<section class="glass gm-end">${mascot(won?"cheer":step>=5?"happy":"think",110,"float")}
    <div class="big">${score}</div><p>${won?"Bạn đã leo hết thang!":`Dừng ở bậc ${step}/${STEPS}.`} ${nb?"Kỷ lục mới!":"Kỷ lục "+LV[level].name+": "+prev}</p>
    <p>${bonus?`Thưởng tim +${bonus} · `:""}+${xp} XP</p>
    ${list.length?`<h2 style="font-size:16px;margin:18px 0 8px;color:var(--ink)">Câu cần xem lại (${list.length})</h2>
    <div class="ug-list">${list.map(it=>`<button type="button" class="ug-res" data-say="${esc(full(it))}"><b lang="en">🔊 ${esc(full(it))}</b><span>${esc(it.vi)}</span></button>`).join("")}</div>`:""}
    <div class="gm-row"><button class="btn primary" id="gmAgain">Chơi lại</button><button class="btn ghost" id="ugLv">Đổi cấp độ</button><a class="btn ghost" href="#/train">Xong</a></div></section></div>`;
    $("#gmAgain",v).onclick=()=>play(v,level);
    $("#ugLv",v).onclick=()=>menu(v);
    window.scrollTo(0,0);
  }

  hud(); round();
}
window.__upgradeData=DATA;
})();
