/* Cacao English: "Chọn thì nhanh" game, route /game/tense (60 giây, combo) */
(function(){
const A=window.App; if(!A||!A.route) return;
const {route,view,$,$$,esc}=A;
const T=60;
// câu|đáp án đúng; nhiễu; nhiễu; nhiễu|lý do|mức   (đáp án đúng luôn đứng đầu, game sẽ xáo lại)
const RAW=`My brother ___ to work by bus every day.|goes;go;has gone;going|every day → thói quen → hiện tại đơn (he + goes)|A2
Water ___ at 100 degrees Celsius.|boils;is boiling;has boiled;boil|sự thật hiển nhiên → hiện tại đơn|A2
The train to Hue ___ at 6:30 tomorrow morning, according to the timetable.|leaves;left;has left;leave|lịch trình cố định → hiện tại đơn (tomorrow nên không dùng quá khứ)|B1
Mai never ___ coffee after 3 p.m.|drinks;drink;drinking;is drinking|never → thói quen → hiện tại đơn (Mai + drinks)|A2
How often ___ you visit your grandparents?|do;are;is;does|How often + thói quen → hiện tại đơn, mượn trợ động từ do|A2
The shop ___ at 9 a.m. every day except Sunday.|opens;open;has opened;opening|every day → thói quen → hiện tại đơn (shop + opens)|A2
She ___ French, so she can help us with the menu.|speaks;speak;is speak;speaking|khả năng hiện tại → hiện tại đơn (she + speaks)|A2
Look! The baby ___ across the room right now.|is walking;walks;walked;walking|Look! → đang xảy ra ngay lúc nói → hiện tại tiếp diễn|A2
Be quiet, please. I ___ on the phone right now.|am talking;talk;talked;have talked|right now → hiện tại tiếp diễn|A2
Why ___ that jacket right now? It's 35 degrees outside.|are you wearing;do you wear;did you wear;have you worn|right now → đang diễn ra → hiện tại tiếp diễn|A2
Nam can't come to the phone. He ___ a shower at the moment.|is taking;takes;took;has taken|at the moment → hiện tại tiếp diễn|A2
Listen! Someone ___ at the door.|is knocking;knocks;knocked;knocking|Listen! → đang xảy ra → hiện tại tiếp diễn|A2
Sorry, I can't go out. I ___ my homework at the moment.|am doing;do;did;have done|at the moment → hiện tại tiếp diễn|A2
The children ___ in the garden now. Can you hear them?|are playing;play;played;have played|now + đang nghe thấy → hiện tại tiếp diễn|A2
Tom ___ his motorbike at the moment, so he can't answer.|is washing;washes;washed;has washed|at the moment → hiện tại tiếp diễn|A2
Right now, I ___ the answer to this question!|know;am knowing;knew;will know|know là động từ chỉ trạng thái → không chia tiếp diễn, dùng hiện tại đơn|B1
My phone is ringing, but I ___ who is calling.|don't know;am not knowing;didn't know;haven't known|know là động từ trạng thái → hiện tại đơn (không dùng tiếp diễn)|B1
We ___ a great movie last night.|watched;watch;have watched;are watching|last night → quá khứ đơn|A2
She ___ to Da Nang last summer.|went;goes;has gone;is going|last summer → quá khứ đơn|A2
I ___ my keys yesterday, so I couldn't open the door.|lost;lose;have lost;am losing|yesterday → quá khứ đơn|A2
Lan ___ her first job in 2018.|started;starts;has started;is starting|in 2018 (mốc đã qua) → quá khứ đơn|A2
They ___ married three years ago.|got;get;have got;are getting|ago → quá khứ đơn|A2
When ___ you last see your grandmother?|did;do;are;is|last + hỏi thời điểm đã qua → quá khứ đơn, trợ động từ did|A2
Mozart ___ his first symphony when he was eight.|wrote;writes;has written;is writing|when he was eight → mốc quá khứ → quá khứ đơn|B1
He ___ the exam last week and was very happy.|passed;passes;has passed;is passing|last week → quá khứ đơn|A2
My parents ___ in Hue until 1995.|lived;live;have lived;are living|until 1995 (đã kết thúc) → quá khứ đơn|A2
How ___ you get here yesterday?|did;do;have;are|yesterday → quá khứ đơn, trợ động từ did|A2
I ___ him at the market yesterday.|saw;see;have seen;am seeing|yesterday → quá khứ đơn|A2
Last year, our sales ___ by 20%.|rose;rise;have risen;are rising|Last year → quá khứ đơn (rose)|B1
Her grandfather ___ in 1998.|died;has died;dies;is dying|in 1998 → quá khứ đơn|A2
The company ___ its new app last March.|launched;has launched;launches;will launch|last March → quá khứ đơn|B1
She ___ along the river when she saw an old friend.|was walking;is walking;has walked;will walk|đang làm thì bị cắt ngang (when she saw) → quá khứ tiếp diễn|B1
I ___ TV when the power went out.|was watching;am watching;have watched;will watch|đang làm thì mất điện (went out) → quá khứ tiếp diễn|B1
It ___ heavily when we left the house, so we took a taxi.|was raining;is raining;has rained;rains|hành động đang diễn ra tại mốc quá khứ → quá khứ tiếp diễn|B1
The kids ___ in the yard when their mother called them for dinner.|were playing;are playing;have played;play|đang chơi thì mẹ gọi → quá khứ tiếp diễn|B1
What ___ you doing at 9 o'clock last night?|were;are;have;did|at 9 o'clock last night + doing → quá khứ tiếp diễn (were + V-ing)|B1
While Mai ___ for the bus, it started to rain.|was waiting;is waiting;has waited;waits|While + hành động đang diễn ra trong quá khứ → quá khứ tiếp diễn|B1
He ___ a video call when his laptop suddenly crashed.|was making;is making;makes;has made|đang gọi thì máy sập (crashed) → quá khứ tiếp diễn|B1
I saw Linh at the station yesterday. She ___ a large suitcase.|was carrying;is carrying;carries;has carried|miêu tả cảnh đang diễn ra lúc đó trong quá khứ → quá khứ tiếp diễn|B1
At this time yesterday, I ___ over the Pacific Ocean.|was flying;am flying;fly;have flown|At this time yesterday → đang diễn ra tại thời điểm quá khứ → quá khứ tiếp diễn|B1
When the teacher came in, the students ___ loudly.|were talking;are talking;talk;have talked|đang nói thì cô vào (came in) → quá khứ tiếp diễn|B1
I ___ in Ho Chi Minh City since 2020.|have lived;lived;live;am living|since 2020 → còn kéo dài đến nay → hiện tại hoàn thành|B1
We ___ each other since we were children.|have known;knew;know;are knowing|since + mốc quá khứ → hiện tại hoàn thành|B1
How long ___ your sister lived in Canada?|has;did;does;is|How long + đến tận bây giờ → hiện tại hoàn thành (has + V3)|B1
My sister ___ in Canada for five years now, and she still loves it there.|has lived;lived;lives;is living|for five years, vẫn đang sống → hiện tại hoàn thành|B1
___ you ever been to Japan?|Have;Did;Do;Are|ever + trải nghiệm đến nay → hiện tại hoàn thành (Have you ever been)|A2
He ___ to Singapore three times in his life.|has been;was;goes;is being|in his life (cuộc đời chưa kết thúc) → hiện tại hoàn thành|B1
This is the first time she ___ a motorbike.|has ridden;had ridden;rides;riding|This is the first time → hiện tại hoàn thành|B1
I ___ Lan since 2015.|have known;knew;know;am knowing|since 2015 → hiện tại hoàn thành|B1
Our team ___ more than 500 orders since the start of the sale.|has shipped;ships;shipped;is shipping|since the start of the sale → hiện tại hoàn thành|B1
They ___ in the same house since they got married.|have lived;lived;live;are living|since + mốc quá khứ → hiện tại hoàn thành|B1
She ___ ill since last Friday.|has been;was;is;is being|since last Friday → hiện tại hoàn thành|B1
This is the best pho I ___ ever eaten.|have;had;did;will|the best ... I have ever + V3 → hiện tại hoàn thành|B1
I ___ for the bus since 7 o'clock, and it still hasn't come.|have been waiting;waited;wait;am waiting|since 7 o'clock, vẫn đang chờ → hiện tại hoàn thành tiếp diễn|B2
Mai ___ English since she moved to Hanoi.|has been studying;studied;studies;is studying|since + hành động kéo dài đến nay → hiện tại hoàn thành tiếp diễn|B2
It ___ since breakfast, and the streets are flooded.|has been raining;rained;rains;is raining|since breakfast, mưa vẫn tiếp tục → hiện tại hoàn thành tiếp diễn|B2
How long ___ you been learning Korean?|have;did;do;are|How long ... been learning → hiện tại hoàn thành tiếp diễn (have been V-ing)|B1
We ___ the website since January, and it's almost ready.|have been building;built;build;are building|since January, vẫn đang làm → hiện tại hoàn thành tiếp diễn|B2
He ___ to lose weight for the past three months, but nothing has changed.|has been trying;tried;tries;is trying|for the past three months → kéo dài đến nay → hiện tại hoàn thành tiếp diễn|B2
My eyes hurt. I ___ at the screen since morning.|have been staring;stared;stare;am staring|since morning → hiện tại hoàn thành tiếp diễn|B2
She ___ a novel since last month, and she's on chapter 10.|has been writing;wrote;writes;is writing|since last month, vẫn đang viết → hiện tại hoàn thành tiếp diễn|B2
Linh ___ at this café since she was a student.|has been working;worked;works;is working|since + mốc quá khứ, đến nay vẫn làm → hiện tại hoàn thành tiếp diễn|B2
By the time we arrived, the film ___.|had started;has started;starts;will start|By the time + quá khứ → xảy ra trước đó → quá khứ hoàn thành|B1
By the time Linh got home, her family ___ dinner.|had finished;has finished;finishes;will finish|By the time + quá khứ → xảy ra trước đó → quá khứ hoàn thành|B1
I couldn't open the door because I ___ my key at the office.|had left;have left;leave;am leaving|lý do xảy ra trước lúc không mở được cửa → quá khứ hoàn thành|B1
She told me she ___ never tried pho before that day.|had;has;did;was|never ... before that day → quá khứ hoàn thành (had never tried)|B1
By the end of 2019, they ___ in the city for ten years.|had lived;have lived;live;will live|By the end of 2019 (mốc quá khứ) → quá khứ hoàn thành|B2
When we got to the airport, the plane ___ already left.|had;has;was;did|already left trước khi tới sân bay → quá khứ hoàn thành (had left)|B1
We were late. By the time we got to the station, the last train ___.|had gone;goes;has gone;is going|By the time + quá khứ → quá khứ hoàn thành|B1
I didn't recognize him because he ___ so much since I last saw him.|had changed;have changed;changes;is changing|since I last saw him (mốc quá khứ) → quá khứ hoàn thành|B2
She was exhausted because she ___ since 5 a.m.|had been working;has been working;was working;works|since 5 a.m. + kéo dài đến mốc quá khứ → quá khứ hoàn thành tiếp diễn|B2
When the manager arrived, we ___ for him for an hour.|had been waiting;have been waiting;wait;are waiting|for an hour, kéo dài tới lúc manager đến → quá khứ hoàn thành tiếp diễn|B2
His eyes were red. He ___ for hours.|had been crying;has been crying;is crying;will cry|nguyên nhân kéo dài trước mốc quá khứ → quá khứ hoàn thành tiếp diễn|B2
That bag looks heavy. I ___ you.|will help;help;helped;have helped|quyết định tại chỗ lúc nói → will|A2
I promise I ___ you tomorrow.|will call;call;called;have called|I promise + tomorrow → lời hứa → will|A2
I think it ___ tomorrow, so take an umbrella.|will rain;rains;rained;has rained|I think + tomorrow → dự đoán → will|A2
Next year, I'm sure Vietnam ___ more tourists than ever.|will welcome;welcomed;has welcomed;welcomes|I'm sure + Next year → dự đoán tương lai → will|B1
In 2050, many people ___ electric cars.|will drive;drove;have driven;are driving|In 2050 → dự đoán xa → will|B1
I'm sure you ___ the exam next week.|will pass;passed;have passed;pass|I'm sure + next week → dự đoán → will|A2
Perhaps Lan ___ us at the party tonight.|will join;joined;has joined;join|Perhaps + tonight → dự đoán → will|B1
Stop! That car is driving straight at the tree. It ___ into it!|is going to crash;crashed;crash;crashing|thấy dấu hiệu ngay trước mắt (đang lao thẳng vào cây) → be going to|B1
My sister has just decided: she ___ study medicine.|is going to;will to;going to;is go to|vừa quyết định, ý định cho tương lai → be going to|B1
We ___ a baby next June, so we're very excited.|are going to have;had;have had;has|next June + ý định/kế hoạch → be going to|B1
Be careful! You ___ the glass!|are going to drop;drop;dropping;are drop|thấy dấu hiệu sắp xảy ra → be going to|B1
She ___ be a doctor when she grows up. She has said so since she was five.|is going to;was going to;has gone to;goes to|when she grows up (tương lai) + ý định → is going to|B1
I ___ my cousin in Hanoi next weekend. We booked the tickets already.|am visiting;visit;visited;have visited|đã sắp xếp (đặt vé rồi) → hiện tại tiếp diễn cho kế hoạch|B1
What ___ you doing tonight? Do you want to see a movie?|are;do;did;have|hỏi kế hoạch tối nay → hiện tại tiếp diễn (are you doing)|A2
We ___ dinner with my boss next Friday; it's already in my calendar.|are having;had;have had;having|đã có lịch (in my calendar) → hiện tại tiếp diễn cho kế hoạch|B1
Hoa ___ to Singapore next Monday. She has already bought her ticket.|is flying;flew;has flown;was flying|next Monday + đã mua vé → hiện tại tiếp diễn cho kế hoạch|B1
Sorry, I can't come on Saturday. I ___ my sister move house.|am helping;helped;have helped;helping|kế hoạch đã định cho thứ Bảy → hiện tại tiếp diễn|B1
They ___ a new office next month. The contract is signed.|are opening;opened;have opened;were opening|next month + đã ký hợp đồng → hiện tại tiếp diễn cho kế hoạch|B1
If it ___ tomorrow, we'll cancel the picnic.|rains;will rain;rained;would rain|điều kiện loại 1: If + hiện tại đơn, will + V|B1
If you ___ hard, you'll pass the exam.|study;will study;studied;would study|điều kiện loại 1: If + hiện tại đơn, will + V|A2
I'll call you as soon as I ___ home.|get;will get;got;would get|as soon as + hiện tại đơn (nói về tương lai)|B1
Unless you ___ now, you'll miss the last bus.|leave;will leave;left;would leave|Unless + hiện tại đơn, will + V (loại 1)|B1
If she ___ late again, her boss will be angry.|is;will be;were;would be|điều kiện loại 1: If + hiện tại đơn, will + V|B1
If we ___ the deal, we will open a second shop.|win;won;would win;winning|điều kiện loại 1: If + hiện tại đơn, will + V|B1
What will you do if you ___ your job?|lose;will lose;would lose;had lost|vế chính dùng will → If + hiện tại đơn (loại 1)|B1
If the weather ___ nice on Sunday, I'll take you to the beach.|is;will be;were;would be|điều kiện loại 1: If + hiện tại đơn, will + V|A2
If I ___ a million dollars, I would travel the world.|had;have;will have;would have|điều kiện loại 2: If + quá khứ đơn, would + V|B1
If I were you, I ___ that offer.|would accept;will accept;accepted;accept|If I were you → loại 2 → would + V|B1
She would buy a house if she ___ more money.|had;has;will have;would have|vế chính would → If + quá khứ đơn (loại 2)|B1
If it ___ so cold, we would go to the beach.|weren't;isn't;won't be;wouldn't be|vế chính would → If + quá khứ (loại 2), weren't|B2
What would you do if you ___ the lottery?|won;win;will win;would win|vế chính would → If + quá khứ đơn (loại 2)|B1
I would help you if I ___ the answer.|knew;know;will know;would know|vế chính would → If + quá khứ đơn (loại 2)|B1
If Nam ___ English better, he would get a job at that firm.|spoke;speaks;will speak;has spoken|vế chính would → If + quá khứ đơn (loại 2)|B1
If I lived in Da Lat, I ___ a coffee shop.|would open;will open;opened;open|If + quá khứ đơn → would + V (loại 2)|B1
If they ___ cheaper tickets, more people would fly.|offered;offer;will offer;would offer|vế chính would → If + quá khứ đơn (loại 2)|B2
We wouldn't be late if the bus ___ on time.|came;comes;will come;has come|vế chính wouldn't → If + quá khứ đơn (loại 2)|B2`;
const ITEMS=RAW.split("\n").map(l=>{ const p=l.split("|"); return {s:p[0],o:(p[1]||"").split(";"),why:p[2]||"",lv:p[3]||"B1"}; });
const OK=ITEMS.filter(x=>x&&typeof x.s==="string"&&x.s.indexOf("___")>-1&&Array.isArray(x.o)&&x.o.length===4&&new Set(x.o).size===4&&x.o.every(Boolean)&&x.why);
const shuf=a=>A.shuffle?A.shuffle(a):a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(p=>p[1]);
const mascot=(n,s,c)=>window.Fun&&Fun.mascot?Fun.mascot(n,s,c):"";
const sfx=n=>{ try{ window.Fun&&Fun.sfx&&Fun.sfx(n); }catch(e){} };
const flags=()=>(A.state&&A.state.flags)||{};
const best=()=>flags().tenseBest||0;
const gap=(s,fill)=>esc(s).replace("___",fill===undefined?`<span style="display:inline-block;min-width:72px;border-bottom:3px solid var(--accent);text-align:center;color:var(--accent);font-weight:800">&nbsp;?&nbsp;</span>`:`<mark style="background:color-mix(in oklab,var(--accent) 28%,transparent);color:var(--ink);font-weight:800;border-radius:6px;padding:0 4px">${esc(fill)}</mark>`);
const mult=c=>Math.min(1+Math.floor(c/3),5);

route(/^\/game\/tense$/, ()=>{
  const v=view();
  if(OK.length<10){ v.innerHTML=`${A.backLink("/train","Luyện tập")}<section class="glass gm-end"><p>Chưa có dữ liệu cho game này.</p></section>`; return; }
  v.innerHTML=`${A.backLink("/train","Luyện tập")}<section class="glass gm-end">${mascot("happy",110,"float")}
  <h1 class="display">Chọn thì nhanh</h1><p>Đọc dấu hiệu thời gian trong câu rồi chọn đúng thì. ${T} giây, trả lời đúng liên tiếp để nhân điểm (tối đa x5).</p>
  <p>Kỷ lục: ${best()}</p><div class="gm-row"><button class="btn primary" id="tnGo">Bắt đầu</button></div></section>`;
  $("#tnGo",v).onclick=()=>play(v);
});
function play(v){
  let score=0, left=T, combo=0, right=0, locked=false, done=false, q=null, deck=[], last=null; const missed=[];
  const next=()=>{ if(!deck.length){ deck=shuf(OK.slice()); if(last&&deck.length>1&&deck[deck.length-1]===last){ deck.unshift(deck.pop()); } }
    return deck.pop(); };
  function hud(){ const s=$("#tnS",v), c=$("#tnC",v); if(s) s.textContent=score; if(c) c.textContent="x"+mult(combo); }
  function tick(){ if(done) return; left--; const b=$(".gm-bar i",v), t=$("#tnT",v);
    if(b) b.style.transform=`scaleX(${Math.max(0,left/T)})`; if(t) t.textContent=left+"s";
    if(left<=0) end(); else A.later(tick,1000); }
  v.innerHTML=`${A.backLink("/train","Thoát")}<div class="gm-top"><div class="gm-stat"><small>Còn lại</small><span id="tnT">${left}s</span></div>
  <div class="gm-stat" style="text-align:center"><small>Combo</small><span id="tnC">x1</span></div>
  <div class="gm-stat" style="text-align:right"><small>Điểm</small><span id="tnS">0</span></div></div>
  <div class="gm-bar"><i></i></div><div id="tnQ"></div><div id="tnFb"></div>`;
  function round(){
    if(done) return; q=next(); if(!q){ end(); return; } last=q; locked=false;
    q.opts=shuf(q.o.slice());
    $("#tnFb",v).innerHTML="";
    $("#tnQ",v).innerHTML=`<section class="glass gm-end" style="margin-top:12px"><p style="font-weight:800;font-size:12px;letter-spacing:.06em;color:var(--accent)">CHỌN THÌ ĐÚNG · ${esc(q.lv)}</p>
    <div id="tnSent" style="font-size:20px;line-height:1.6;font-weight:600;color:var(--ink);overflow-wrap:anywhere">${gap(q.s)}</div></section>
    <div class="gm-opts">${q.opts.map(o=>`<button class="gm-opt" data-w="${esc(o)}" style="overflow-wrap:anywhere">${esc(o)}</button>`).join("")}</div>`;
    $$(".gm-opt",v).forEach(b=>b.onclick=()=>pick(b));
  }
  function pick(b){
    if(locked||done) return; locked=true;
    const ans=q.o[0], ok=b.dataset.w===ans;
    $$(".gm-opt",v).forEach(x=>{ x.disabled=true; if(x.dataset.w===b.dataset.w&&!ok) x.classList.add("bad"); if(x.dataset.w===ans) x.classList.add("good"); });
    const sent=$("#tnSent",v); if(sent) sent.innerHTML=gap(q.s,ans);
    if(ok){ combo++; right++; const g=10*mult(combo); score+=g; sfx("right"); hud();
      $("#tnFb",v).innerHTML=`<div class="st-fb"><b>+${g}</b> · ${esc(q.why)}</div>`; A.later(round,1100); return; }
    combo=0; sfx("wrong"); hud(); missed.push(q);
    $("#tnFb",v).innerHTML=`<div class="st-fb">Đáp án: <b>${esc(ans)}</b><br>${esc(q.why)}</div>`;
    A.later(round,2200);
  }
  function end(){
    if(done) return; done=true;
    const f=flags(), prev=f.tenseBest||0, nb=score>prev; if(nb&&A.state&&A.state.flags) A.state.flags.tenseBest=score;
    const xp=5+right; A.addXP&&A.addXP(xp); A.save&&A.save(); sfx("level"); if(nb&&score>0&&A.confetti) A.confetti();
    const seen=new Set(), uniq=missed.filter(m=>!seen.has(m.s)&&seen.add(m.s)), show=uniq.slice(0,10);
    const list=uniq.length?`<h2 style="font-size:16px;margin:18px 0 8px;color:var(--ink)">Câu cần xem lại (${uniq.length})</h2>
    <div style="display:grid;gap:8px;text-align:left">${show.map(m=>`<div style="padding:10px 12px;border-radius:var(--r-md);border:1px solid var(--stroke);background:var(--surface-hi);color:var(--ink);font-size:14px;line-height:1.5;overflow-wrap:anywhere">${gap(m.s,m.o[0])}<div style="color:var(--ink2);margin-top:4px">${esc(m.why)}</div></div>`).join("")}
    ${uniq.length>show.length?`<p style="text-align:center">và ${uniq.length-show.length} câu nữa</p>`:""}</div>`
      :(right>0?`<p>Không sai câu nào, quá đỉnh!</p>`:"");
    v.innerHTML=`${A.backLink("/train","Luyện tập")}<section class="glass gm-end">${mascot(score>=150?"cheer":score>=60?"happy":"think",110,"float")}
    <div class="big">${score}</div><p>${nb&&score>0?"Kỷ lục mới!":"Kỷ lục: "+(nb?score:prev)}</p><p>Đúng ${right}/${right+missed.length} câu · +${xp} XP</p>
    ${list}
    <div class="gm-row"><button class="btn primary" id="gmAgain">Chơi lại</button><a class="btn ghost" href="#/train">Xong</a></div></section>`;
    const again=$("#gmAgain",v); if(again) again.onclick=()=>A.render();
  }
  hud(); round(); A.later(tick,1000);
}
window.__tenseData={ITEMS:OK};
})();
