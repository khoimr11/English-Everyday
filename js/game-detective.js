/* Cacao English: "Thám tử ngữ pháp" game, route /game/detective (tìm từ sai rồi sửa) */
(function(){
const A=window.App; if(!A||!A.route) return;
const {route,view,$,$$,esc}=A;
const ROUNDS=10, SECS=20;
/* câu có [chỗ sai]|sửa đúng;nhiễu;nhiễu|giải thích|loại lỗi
   Đáp án đúng luôn đứng đầu (game sẽ xáo lại). "-" nghĩa là bỏ từ đó.
   [hai từ] = lỗi nằm ở cụm, chạm từ nào trong cụm cũng được tính. */
const RAW={
A2:`She [go] to school by bike every day.|goes;going;gone|every day → hiện tại đơn, chủ ngữ She nên dùng goes.|sva
My father [don't] like spicy food.|doesn't;isn't;aren't|My father là ngôi thứ ba số ít → doesn't + V.|sva
They [is] my new neighbours.|are;am;be|Chủ ngữ They đi với are.|sva
Tom and Lisa [has] a small dog.|have;having;is having|Hai người là chủ ngữ số nhiều → have.|sva
Everyone in my class [like] the new teacher.|likes;liking;are liking|Everyone được tính là số ít → likes.|sva
We [go] to the beach last Sunday.|went;gone;going|last Sunday → quá khứ đơn: went.|tense
I [see] a good film yesterday.|saw;seen;seeing|yesterday → quá khứ đơn: saw.|tense
Look! The cat [sleep] on my laptop.|is sleeping;sleeping;are sleeping|Look! → đang diễn ra → is + V-ing.|tense
She didn't [went] to work this morning.|go;gone;going|Sau didn't dùng động từ nguyên mẫu.|tense
I [am visit] my grandma tomorrow.|am going to visit;am visited;was visit|Kế hoạch ngày mai → be going to + V.|tense
He is [a] honest man.|an;some;many|honest có h câm, bắt đầu bằng âm nguyên âm → an.|art
I have [an] uniform for work.|a;some;many|uniform đọc là /juː/, âm phụ âm → a.|art
[A] sun rises in the east.|The;An;Some|Mặt trời chỉ có một → the sun.|art
My sister is [a] engineer.|an;some;many|engineer bắt đầu bằng nguyên âm → an.|art
The meeting starts [in] Monday.|on;at;of|Thứ trong tuần đi với on.|prep
I usually get up [on] six o'clock.|at;in;of|Giờ cụ thể đi với at.|prep
My birthday is [on] July.|in;at;of|Tháng đi với in.|prep
She is afraid [from] dogs.|of;at;to|afraid of: sợ cái gì.|prep
Are you interested [on] music?|in;at;for|interested in: hứng thú với.|prep
There are three [childs] in the park.|children;childrens;child|Số nhiều của child là children.|plural
I brush my [tooths] twice a day.|teeth;teeths;toothes|Số nhiều của tooth là teeth.|plural
We need two [box] for these books.|boxes;boxs;boxies|two → danh từ số nhiều: boxes.|plural
Five [mans] are waiting outside.|men;mens;man|Số nhiều của man là men.|plural
An elephant is [more big] than a horse.|bigger;more bigger;biggest|Tính từ ngắn thêm -er, riêng big gấp đôi g → bigger.|comp
This test is [more] easier than the last one.|-;most;very|easier đã là so sánh hơn, không thêm more.|comp
He is the [taller] boy in our class.|tallest;more tall;most tallest|the ... in our class → so sánh nhất: tallest.|comp
My phone is [gooder] than yours.|better;more good;best|good → better → the best.|comp
She [comes always] late on Fridays.|always comes;coming always;always coming|Trạng từ tần suất đứng trước động từ thường.|order
I have [a car red].|a red car;red a car;car a red|Thứ tự: mạo từ + tính từ + danh từ.|order
Can you tell me where [is the station]?|the station is;is station the;station the is|Câu hỏi gián tiếp: chủ ngữ đứng trước động từ.|order
I [like very much] ice cream.|very much like;like much very;much like very|very much không chen giữa động từ và tân ngữ.|order
How [many] money do you have?|much;lot;few|money không đếm được → How much.|count
There isn't [many] water in the bottle.|much;a few;few|water không đếm được → much.|count
I don't have [much] friends here.|many;little;a lot|friends đếm được, số nhiều → many.|count
I enjoy [to swim] in summer.|swimming;swim;swam|enjoy + V-ing.|ger
She wants [buying] a new bag.|to buy;buy;bought|want + to V.|ger
Thank you for [help] me.|helping;to help;helped|Sau giới từ dùng V-ing.|ger`,
B1:`I [have seen] him at the gym yesterday.|saw;have been seeing;seeing|Có mốc yesterday → quá khứ đơn, không dùng hiện tại hoàn thành.|tense
She [lives] here since 2019.|has lived;is living;lived|since 2019, đến giờ vẫn ở → hiện tại hoàn thành.|tense
While I [am cooking] dinner, the phone rang.|was cooking;have cooked;cook|Việc đang diễn ra thì bị chen ngang → quá khứ tiếp diễn.|tense
If it [will rain] tomorrow, we will stay home.|rains;rained;would rain|Câu điều kiện loại 1: mệnh đề if dùng hiện tại đơn.|tense
I will call you when I [will arrive].|arrive;arrived;am arrive|Sau when nói về tương lai dùng hiện tại đơn.|tense
This is the first time I [eat] sushi.|have eaten;had eaten;eating|This is the first time + hiện tại hoàn thành.|tense
One of my friends [live] in Japan.|lives;living;are living|Chủ ngữ chính là One → động từ số ít.|sva
The list of prices [are] on the wall.|is;be;were being|Chủ ngữ chính là The list (số ít) → is.|sva
Each of the rooms [have] a balcony.|has;having;are having|Each of ... → động từ số ít.|sva
The news [are] very surprising.|is;be;were|news là danh từ không đếm được → is.|sva
She plays [the] tennis every weekend.|-;a;an|Tên môn thể thao không dùng mạo từ.|art
He is [a] only child in his family.|an;one;some|only bắt đầu bằng nguyên âm → an only child.|art
Mount Everest is [a] highest mountain in the world.|the;an;one|So sánh nhất đi với the.|art
It depends [of] the weather.|on;in;at|depend on: tùy thuộc vào.|prep
She has been married [with] a doctor for two years.|to;for;at|married to someone, không dùng with.|prep
We arrived [to] the airport very late.|at;on;of|arrive at + địa điểm cụ thể.|prep
I'm really looking forward [for] the holiday.|to;on;at|look forward to: mong chờ.|prep
You should apologise [with] her for being late.|to;at;on|apologise to someone for something.|prep
We have a lot of [informations] about the tour.|information;an information;informationes|information không đếm được, không thêm -s.|count
Can you give me [an] advice?|some;many;a few|advice không đếm được → some advice.|count
They bought new [furnitures] for the flat.|furniture;a furniture;furniturs|furniture không đếm được.|count
There were [less] people than we expected.|fewer;little;much|people đếm được → fewer.|count
The [womans] in my office are very friendly.|women;womens;woman|Số nhiều của woman là women.|plural
The leaves turn yellow and the [leafs] fall in autumn.|leaves;leavs;leaf|Số nhiều của leaf là leaves.|plural
The farmer has twenty [sheeps].|sheep;sheepes;sheepies|sheep giữ nguyên ở số nhiều.|plural
The more you practise, [the more good] you become.|the better;the more better;the best|The more..., the + so sánh hơn: good → better.|comp
Today is [more hot] than yesterday.|hotter;more hotter;hottest|Tính từ một âm tiết: gấp đôi t rồi thêm -er.|comp
My bag is not as [heavier] as yours.|heavy;heaviest;more heavy|not as + tính từ nguyên mẫu + as.|comp
This is the [most bad] coffee I've ever had.|worst;worse;baddest|bad → worse → the worst.|comp
I don't know what [does he want].|he wants;wants he;does want he|Câu hỏi gián tiếp không đảo ngữ, không dùng does.|order
She speaks [very well English].|English very well;very English well;well very English|Tân ngữ đứng ngay sau động từ.|order
The soup is [enough hot] to eat now.|hot enough;enough hotter;hot than enough|enough đứng sau tính từ.|order
He suggested [to go] to a different restaurant.|going;go;went|suggest + V-ing.|ger
I can't afford [buying] a new car this year.|to buy;buy;bought|afford + to V.|ger
My boss made me [to stay] late.|stay;staying;stayed|make someone + V nguyên mẫu.|ger
Have you finished [to write] the report?|writing;write;wrote|finish + V-ing.|ger
I'm not used to [get] up early.|getting;got;gets|be used to + V-ing: quen làm gì.|ger`,
B2:`By the time we got there, the film [has] already started.|had;have;having|Xảy ra trước một mốc quá khứ → quá khứ hoàn thành.|tense
If I [would have] known, I would have told you.|had;have;has|Câu điều kiện loại 3: if + had + V3.|tense
By next June, I [will work] here for ten years.|will have worked;have worked;am working|By next June + khoảng thời gian → tương lai hoàn thành.|tense
I wish I [know] the answer now.|knew;am knowing;will know|wish về điều trái với hiện tại → quá khứ đơn.|tense
It's high time we [leave] for the station.|left;will leave;have left|It's high time + chủ ngữ + quá khứ đơn.|tense
Look at her red eyes! She [had been] crying.|has been;is being;will be|Dấu vết còn thấy ở hiện tại → hiện tại hoàn thành tiếp diễn.|tense
The number of tourists [have] risen sharply.|has;are;were|The number of ... → động từ số ít.|sva
A number of students [has] complained about the schedule.|have;is;was|A number of ... (nhiều) → động từ số nhiều.|sva
The quality of these products [are] excellent.|is;be;being|Chủ ngữ chính là The quality (số ít) → is.|sva
Not only the players but also the coach [were] interviewed.|was;be;being|not only A but also B: động từ hòa hợp với B (the coach, số ít).|sva
Physics [were] my favourite subject at school.|was;are;have been|Physics là môn học, tính là số ít.|sva
Many people believe that [the] happiness cannot be bought.|-;a;an|Danh từ trừu tượng nói chung không dùng mạo từ.|art
What [the] pity you can't come!|a;an;some|Câu cảm thán: What a pity! (Tiếc quá!)|art
We had [the] such a wonderful time.|-;an;one|such a + tính từ + danh từ, không thêm the.|art
He insisted [to] paying the bill.|on;at;for|insist on + V-ing.|prep
The company is responsible [of] any damage.|for;to;with|responsible for: chịu trách nhiệm về.|prep
I prefer tea [than] coffee.|to;from;of|prefer A to B.|prep
Despite [of] the rain, they kept playing.|-;from;for|despite đi thẳng với danh từ, không có of.|prep
She congratulated me [for] passing the exam.|on;to;with|congratulate someone on something.|prep
The police [is] looking for two men.|are;be;am|police luôn đi với động từ số nhiều.|plural
The scientists studied several strange [phenomenons].|phenomena;phenomenas;phenomenon|Số nhiều của phenomenon là phenomena.|plural
We judge the projects by different [criterions].|criteria;criterias;criterion|Số nhiều của criterion là criteria.|plural
The lab bought two new pieces of [equipments].|equipment;an equipment;equipmentes|equipment không đếm được, không thêm -s; đếm bằng pieces of.|count
I have very [few] patience with rude people.|little;a few;many|patience không đếm được → little.|count
The city has a large [amount] of cars.|number;deal;much|Danh từ đếm được → a large number of.|count
The harder he tried, [the little] he achieved.|the less;the least;the few|The + so sánh hơn..., the + so sánh hơn.|comp
His house is twice as [bigger] as mine.|big;biggest;more big|twice as + tính từ nguyên mẫu + as.|comp
This model is far [most] expensive than that one.|more;very;much|far + more + tính từ dài + than.|comp
Never [I have seen] such a beautiful sunset.|have I seen;I seen have;seen I have|Never đứng đầu câu → đảo trợ động từ lên trước chủ ngữ.|order
Hardly [he had] sat down when the phone rang.|had he;he has;has he|Hardly đứng đầu câu → đảo ngữ: had he.|order
Not until midnight [we could] leave the office.|could we;we can;did we could|Not until ... đứng đầu → đảo ngữ, giữ thì quá khứ.|order
I remember [to meet] her at a party years ago.|meeting;meet;met|remember + V-ing: nhớ việc đã làm.|ger
Please remember [locking] the door when you leave tonight.|to lock;lock;locked|remember + to V: nhớ phải làm.|ger
The house needs [to paint] before winter.|painting;paint;painted|need + V-ing mang nghĩa bị động.|ger
It's no use [to complain] about it now.|complaining;complain;complained|It's no use + V-ing.|ger
They let us [to use] their kitchen.|use;using;used|let someone + V nguyên mẫu.|ger`
};
const TYPES={tense:"Thì của động từ",art:"Mạo từ",prep:"Giới từ",sva:"Hòa hợp chủ vị",plural:"Số nhiều",comp:"So sánh",order:"Trật tự từ",count:"Đếm được / không đếm được",ger:"V-ing hay to V"};
const split=s=>s.trim().split(/\s+/).filter(Boolean);
function parse(line,lv){
  const p=line.split("|"), m=(p[0]||"").match(/^(.*?)\[([^\]]+)\](\S*)(.*)$/);
  if(!m) return null;
  const head=split(m[1]), bad=split(m[2]), tail=m[3], rest=split(m[4]);
  bad[bad.length-1]+=tail;
  return {lv,w:head.concat(bad,rest),i:head.length,n:bad.length,punct:tail,o:(p[1]||"").split(";"),why:p[2]||"",type:p[3]||""};
}
const DATA={};
Object.keys(RAW).forEach(lv=>{ DATA[lv]=RAW[lv].split("\n").map(l=>parse(l,lv)).filter(x=>x&&x.o.length===3&&new Set(x.o).size===3&&x.why&&TYPES[x.type]); });
const LEVELS=Object.keys(DATA);
const shuf=a=>A.shuffle?A.shuffle(a):a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(p=>p[1]);
const mascot=(n,s,c)=>window.Fun&&Fun.mascot?Fun.mascot(n,s,c):"";
const sfx=n=>{ try{ window.Fun&&Fun.sfx&&Fun.sfx(n); }catch(e){} };
const buzz=p=>{ try{ window.Fun&&Fun.buzz&&Fun.buzz(p); }catch(e){} };
const flags=()=>(A.state&&A.state.flags)||{};
const best=()=>flags().detectiveBest||0;
const mult=c=>Math.min(1+Math.floor(c/3),5);
const myLevel=()=>{ const l=String((A.state&&A.state.profile&&A.state.profile.level)||""); return /^(B2|C)/.test(l)?"B2":/^B1/.test(l)?"B1":"A2"; };
const optLabel=o=>o==="-"?"Bỏ từ này":o;
const isBad=(q,k)=>k>=q.i&&k<q.i+q.n;
/* câu đã sửa; mark=true thì tô phần vừa sửa */
function fixed(q,mark){
  const hi=t=>mark?`<mark class="dt-mk">${esc(t)}</mark>`:esc(t), out=[];
  q.w.forEach((w,k)=>{
    if(k===q.i){ if(q.o[0]!=="-") out.push(hi(q.o[0])+esc(q.punct)); else if(q.punct&&out.length) out[out.length-1]+=esc(q.punct); return; }
    if(k>q.i&&k<q.i+q.n) return;
    out.push(esc(w));
  });
  return out.join(" ");
}
const original=q=>q.w.map((w,k)=>isBad(q,k)?`<s class="dt-old">${esc(w)}</s>`:esc(w)).join(" ");

function css(){
  if(document.getElementById("dtCss")) return;
  const s=document.createElement("style"); s.id="dtCss"; s.textContent=`
.dt-wrap{max-width:620px;margin:0 auto}
.dt-wrap .btn{min-height:44px}
#dtNext{scroll-margin-bottom:110px}
.dt-lvs{display:flex;gap:8px;justify-content:center;margin:12px 0}
.dt-lv{min-width:72px;min-height:48px;border-radius:999px;border:1px solid var(--stroke);background:var(--surface-hi);color:var(--ink);font:800 15px var(--font);cursor:pointer}
.dt-lv[aria-pressed="true"]{background:var(--accent);color:var(--accent-ink);border-color:transparent}
.dt-card{margin-top:12px;padding:18px 14px;text-align:center}
.dt-eye{font-weight:800;font-size:12px;letter-spacing:.06em;color:var(--accent);text-transform:uppercase;margin:0 0 12px}
.dt-sent{display:flex;flex-wrap:wrap;gap:8px 6px;justify-content:center}
.dt-w{min-width:44px;min-height:46px;max-width:100%;padding:8px 10px;border-radius:14px;border:1px solid var(--stroke);border-bottom-width:3px;background:var(--surface-hi);color:var(--ink);font:700 18px var(--font);cursor:pointer;overflow-wrap:anywhere;touch-action:manipulation}
.dt-w:active:not(:disabled){transform:scale(.95)}
.dt-w:disabled{cursor:default;opacity:1;color:var(--ink)}
.dt-w.hit{border-color:var(--accent);background:color-mix(in oklab,var(--accent) 30%,var(--surface-hi))}
.dt-w.bad{border-color:var(--bad);background:color-mix(in oklab,var(--bad) 30%,var(--surface-hi))}
.dt-mk{background:color-mix(in oklab,var(--good) 35%,transparent);color:var(--ink);font-weight:800;border-radius:6px;padding:0 4px}
.dt-old{color:var(--bad);text-decoration-thickness:2px}
.dt-full{font-size:18px;line-height:1.6;font-weight:600;color:var(--ink);margin:12px 0 0;overflow-wrap:anywhere}
.dt-miss{padding:10px 12px;border-radius:var(--r-md);border:1px solid var(--stroke);background:var(--surface-hi);color:var(--ink);font-size:14px;line-height:1.55;overflow-wrap:anywhere;text-align:left}
.dt-miss div+div{margin-top:4px}
.dt-miss small{display:block;color:var(--ink2);font-size:13px}`;
  document.head.appendChild(s);
}

route(/^\/game\/detective$/, ()=>{
  css();
  const v=view(); let lv=myLevel();
  v.innerHTML=`<div class="dt-wrap">${A.backLink("/train","Luyện tập")}<section class="glass gm-end">${mascot("think",110,"float")}
  <h1 class="display">Thám tử ngữ pháp</h1><p>Mỗi câu có đúng một lỗi. Chạm vào chỗ sai, rồi chọn cách sửa. ${ROUNDS} câu một lượt, trả lời trong ${SECS} giây để được cộng điểm thưởng.</p>
  <div class="dt-lvs" role="group" aria-label="Chọn trình độ">${LEVELS.map(l=>`<button class="dt-lv" data-l="${l}" aria-pressed="${l===lv}">${l}</button>`).join("")}</div>
  <p>Kỷ lục: ${best()}</p><div class="gm-row"><button class="btn primary" id="dtGo">Bắt đầu</button></div></section></div>`;
  $$(".dt-lv",v).forEach(b=>b.onclick=()=>{ lv=b.dataset.l; $$(".dt-lv",v).forEach(x=>x.setAttribute("aria-pressed",x===b)); sfx("tap"); });
  $("#dtGo",v).onclick=()=>play(v,lv);
});

const recent={};  // tránh lặp câu giữa các lượt trong cùng phiên
function deal(lv){
  const seen=recent[lv]||(recent[lv]=new Set());
  let free=DATA[lv].filter(x=>!seen.has(x));
  if(free.length<ROUNDS){ seen.clear(); free=DATA[lv].slice(); }
  const out=shuf(free.slice()).slice(0,ROUNDS); out.forEach(x=>seen.add(x)); return out;
}

function play(v,lv){
  const deck=deal(lv), missed=[];
  let n=0, score=0, streak=0, top=0, right=0, q=null, left=SECS, step="", tid=0;
  v.innerHTML=`<div class="dt-wrap">${A.backLink("/train","Thoát")}<div class="gm-top"><div class="gm-stat"><small>Câu</small><span id="dtN">1/${deck.length}</span></div>
  <div class="gm-stat" style="text-align:center"><small>Chuỗi đúng</small><span id="dtC">0</span></div>
  <div class="gm-stat" style="text-align:right"><small>Điểm</small><span id="dtS">0</span></div></div>
  <div class="gm-bar" aria-hidden="true"><i></i></div><div id="dtQ"></div><div id="dtA" aria-live="polite"></div></div>`;
  const set=(id,t)=>{ const e=$(id,v); if(e) e.textContent=t; };
  const hud=()=>{ set("#dtS",score); set("#dtC",streak+(mult(streak)>1?" · x"+mult(streak):"")); };
  const bar=()=>{ const b=$(".gm-bar i",v); if(b) b.style.transform=`scaleX(${left/SECS})`; };
  function tick(id){ if(id!==tid||!step) return; left=Math.max(0,left-.25); bar(); if(left>0) A.later(()=>tick(id),250); }
  function round(){
    q=deck[n]; step="find"; left=SECS; const id=++tid;
    set("#dtN",(n+1)+"/"+deck.length); bar(); $("#dtA",v).innerHTML="";
    $("#dtQ",v).innerHTML=`<section class="glass dt-card"><p class="dt-eye" id="dtEye">Chạm vào chỗ sai · ${esc(lv)}</p>
    <div class="dt-sent">${q.w.map((w,k)=>`<button class="dt-w" data-k="${k}">${esc(w)}</button>`).join("")}</div></section>`;
    $$(".dt-w",v).forEach(b=>b.onclick=()=>find(+b.dataset.k,b));
    A.later(()=>tick(id),250);
  }
  function find(k,b){
    if(step!=="find") return;
    const words=$$(".dt-w",v); words.forEach((x,j)=>{ x.disabled=true; if(isBad(q,j)) x.classList.add("hit"); });
    if(!isBad(q,k)){ b.classList.add("bad"); answer(false,false); return; }
    step="fix"; sfx("tap"); buzz(10);
    set("#dtEye","Sửa lại thế nào?");
    $("#dtA",v).innerHTML=`<div class="gm-opts">${shuf(q.o.slice()).map(o=>`<button class="gm-opt" data-o="${esc(o)}">${esc(optLabel(o))}</button>`).join("")}</div>`;
    $$(".gm-opt",v).forEach(x=>x.onclick=()=>{ if(step!=="fix") return; answer(true,x.dataset.o===q.o[0],x.dataset.o); });
  }
  function answer(found,ok,chosen){
    step=""; let head;
    if(ok){ streak++; top=Math.max(top,streak); right++; const bonus=Math.ceil(left/SECS*10), g=10*mult(streak)+bonus; score+=g;
      sfx(streak%3===0?"combo":"right"); buzz(12); head=`<b>+${g}</b>${bonus?` (thưởng nhanh +${bonus})`:""}`; }
    else { streak=0; missed.push(q); sfx("wrong"); buzz([40,30,40]);
      if(found){ score+=5; head=`<b>+5</b> · Tìm đúng chỗ sai, nhưng cách sửa chưa đúng.`; } else head=`<b>Chưa đúng chỗ sai.</b>`; }
    hud();
    const opts=$$(".gm-opt",v); opts.forEach(x=>{ x.disabled=true; if(x.dataset.o===q.o[0]) x.classList.add("good"); else if(x.dataset.o===chosen) x.classList.add("bad"); });
    const last=n===deck.length-1;
    $("#dtA",v).insertAdjacentHTML("beforeend",`<div class="st-fb">${head}<p class="dt-full">${fixed(q,true)}</p><p style="margin:8px 0 0"><b>${esc(TYPES[q.type])}:</b> ${esc(q.why)}</p></div>
    <div class="gm-row"><button class="btn primary" id="dtNext">${last?"Xem kết quả":"Câu tiếp"}</button></div>`);
    const nx=$("#dtNext",v); nx.onclick=()=>{ n++; if(last) end(); else { round(); window.scrollTo(0,0); } };
    nx.scrollIntoView&&nx.scrollIntoView({block:"nearest"});
  }
  function end(){
    step=""; tid++;
    const prev=best(), nb=score>prev; if(nb&&A.state&&A.state.flags) A.state.flags.detectiveBest=score;
    const xp=5+right; A.addXP&&A.addXP(xp); A.save&&A.save(); sfx("level"); if(nb&&score>0&&A.confetti) A.confetti();
    const list=missed.length?`<h2 style="font-size:16px;margin:18px 0 8px;color:var(--ink)">Câu cần xem lại (${missed.length})</h2>
    <div style="display:grid;gap:8px">${missed.map(m=>`<div class="dt-miss"><div>${original(m)}</div><div>${fixed(m,true)}</div><small>${esc(TYPES[m.type])}: ${esc(m.why)}</small></div>`).join("")}</div>`
      :`<p>Không sai câu nào, thám tử xuất sắc!</p>`;
    v.innerHTML=`<div class="dt-wrap">${A.backLink("/train","Luyện tập")}<section class="glass gm-end">${mascot(right>=8?"cheer":right>=5?"happy":"think",110,"float")}
    <div class="big">${score}</div><p>${nb&&score>0?"Kỷ lục mới!":"Kỷ lục: "+prev}</p><p>Đúng ${right}/${deck.length} câu · Chuỗi dài nhất ${top} · +${xp} XP</p>
    ${list}
    <div class="gm-row"><button class="btn primary" id="gmAgain">Chơi lại</button><a class="btn ghost" href="#/train">Xong</a></div></section></div>`;
    const again=$("#gmAgain",v); if(again) again.onclick=()=>A.render();
    window.scrollTo(0,0);
  }
  hud(); round();
}
window.__detectiveData={DATA,TYPES};
})();
