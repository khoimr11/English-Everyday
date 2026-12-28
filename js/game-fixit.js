/* Cacao English: "Bắt lỗi sai", route #/game/fixit
   Câu chẻ thành từng ô từ, chạm đúng ô có lỗi người Việt hay mắc. Mỗi lượt 15 câu, 3 tim, có combo.
   Kỷ lục: state.flags.fixitBest = {A1:điểm, A2:điểm, B1:điểm, B2:điểm} */
(function(){
const A=window.App; if(!A||!A.route) return;
const {route,view,$,$$,esc}=A;
const SIZE=15, LIVES=3;

/* mỗi dòng: câu có đúng một chỗ [sai>đúng]|giải thích tiếng Việt
   [từ>] nghĩa là từ đó thừa, phải bỏ. Phần sai luôn là một từ (một ô).
   Sửa hay thêm câu nào thì kiểm tra: ngoài ô đánh dấu, không ô nào khác được xem là sai. */
const RAW={
A1:`She [don't>doesn't] like spicy food.|Chủ ngữ she đi với doesn't, không dùng don't.
I [am>] agree with you.|Agree là động từ thường, không cần am: I agree.
My brother [have>has] a new bike.|Chủ ngữ ngôi thứ ba số ít dùng has.
He [go>goes] to work by bus every day.|He, she, it ở hiện tại đơn thì động từ thêm -s hoặc -es.
They [is>are] in the kitchen right now.|They đi với are.
I have two [childs>children].|Số nhiều của child là children.
She is [a>an] engineer.|Engineer bắt đầu bằng nguyên âm nên dùng an.
I [has>have] a question about the homework.|Chủ ngữ I đi với have.
There [is>are] five people in my family.|People là số nhiều nên dùng there are.
My mother can [cooks>cook] very well.|Sau can dùng động từ nguyên mẫu.
We [am>are] students at the same school.|We đi với are.
[He>His] name is David, and he's my neighbor.|Trước danh từ name phải dùng tính từ sở hữu his.
I like [play>playing] soccer on weekends.|Sau like, nói về sở thích thì dùng playing (hoặc to play).
This is [me>my] phone, not yours.|Trước danh từ dùng my, không dùng me.
Where [do>does] your sister live?|Your sister là số ít nên câu hỏi dùng does.
I go to bed [in>at] ten o'clock.|Giờ cụ thể đi với at.
Her birthday is [on>in] May.|Tháng đi với in.
We don't have class [in>on] Sunday.|Thứ trong tuần đi với on.
I'm twelve years [age>old].|Nói tuổi: twelve years old.
She [have>has] long black hair.|She đi với has.
Can you [to>] help me with this box?|Sau can là động từ nguyên mẫu không to.
There are three [book>books] on the table.|Từ hai trở lên thì danh từ đếm được thêm -s.
My father [are>is] a taxi driver.|My father là số ít nên dùng is.
I don't have [some>any] money today.|Câu phủ định dùng any, không dùng some.
He [doesn't>isn't] hungry right now.|Hungry là tính từ nên đi với be: isn't hungry.
I [no>don't] like getting up early.|Phủ định động từ thường ở hiện tại dùng don't.
Look! The baby [sleep>is sleeping] on the sofa.|Việc đang diễn ra ngay lúc nói dùng hiện tại tiếp diễn.
These [is>are] my new shoes.|These là số nhiều nên dùng are.
She goes to school [by>on] foot.|Đi bộ là on foot.
I [am>] live in Da Nang with my family.|Live là động từ thường, không đi kèm am.
How [many>much] money do you need?|Money không đếm được nên hỏi how much.
How [much>many] brothers do you have?|Brothers đếm được nên hỏi how many.
My sister is good [in>at] drawing.|Giỏi về việc gì: good at.
I want [buy>to buy] a new backpack.|Sau want là to + động từ nguyên mẫu.
Please listen [me>to me] carefully.|Listen cần có to trước người nghe.
My sister and I [am>are] twins.|My sister and I là hai người nên dùng are.
I usually [having>have] breakfast at seven.|Thói quen (usually) dùng hiện tại đơn.
What time [is>does] the movie start?|Start là động từ thường nên câu hỏi dùng does.
I have [a>an] umbrella in my bag.|Umbrella bắt đầu bằng âm nguyên âm nên dùng an.
The [childrens>children] are playing outside.|Children đã là số nhiều, không thêm -s.
[Me>My] favorite color is blue.|Trước danh từ dùng tính từ sở hữu my.
I'm very [interesting>interested] in music.|Người cảm thấy hứng thú thì dùng interested.
Do you [likes>like] ice cream?|Sau do, động từ giữ nguyên mẫu.
We go [to>] home after school.|Go home không cần to.
Our classroom is [in>on] the second floor.|Nói tầng mấy dùng on: on the second floor.
My friends [is>are] very funny.|My friends là số nhiều nên dùng are.
I [having>have] two cats and a dog.|Have nghĩa là sở hữu dùng hiện tại đơn, không thêm -ing.
He [wake>wakes] up at six every morning.|He ở hiện tại đơn thì động từ thêm -s.`,

A2:`He [go>went] to school yesterday.|Yesterday là quá khứ nên dùng went.
I need some [informations>information] about the tour.|Information không đếm được, không thêm -s.
She didn't [came>come] to the party.|Sau didn't dùng động từ nguyên mẫu.
I [buyed>bought] this jacket last week.|Buy là động từ bất quy tắc: bought.
My house is [big>bigger] than yours.|Có than là so sánh hơn: bigger.
This test is [more>] easier than the last one.|Easier đã là so sánh hơn, không thêm more.
I have lived here [since>for] ten years.|For đi với khoảng thời gian, since đi với mốc thời gian.
She is married [with>to] a doctor.|Kết hôn với ai: married to.
I'm afraid [with>of] big dogs.|Sợ cái gì: afraid of.
We arrived [to>at] the airport two hours early.|Arrive đi với at (địa điểm) hoặc in (thành phố).
Can you give me some [advices>advice]?|Advice không đếm được.
I [am>was] born in 2001.|Nói năm sinh: I was born.
I enjoy [read>reading] before bed.|Sau enjoy dùng V-ing.
He drives very [careful>carefully].|Bổ nghĩa cho động từ phải dùng trạng từ.
There weren't [some>any] seats left on the bus.|Câu phủ định dùng any.
I [did>made] a mistake on the last question.|Mắc lỗi là make a mistake.
My mom [makes>does] the laundry on Saturdays.|Giặt đồ là do the laundry.
She [said>told] me a funny story.|Tell đi thẳng với người nghe; say thì cần to.
I'm looking forward to [see>seeing] you.|Look forward to đi với V-ing.
It depends [of>on] the weather.|Cụm đúng là depend on.
The movie was really [bored>boring], so we left early.|Vật gây chán dùng boring; người thấy chán dùng bored.
I have never [ate>eaten] sushi before.|Sau have dùng quá khứ phân từ: eaten.
While I [am>was] cooking dinner last night, the phone rang.|Last night là quá khứ nên dùng was cooking.
If it rains tomorrow, we [stayed>will stay] home.|Câu điều kiện loại 1: mệnh đề chính dùng will.
You must [to>] wear a helmet.|Sau must không có to.
She has [much>many] friends at work.|Friends đếm được nên dùng many.
He is the [most>] tallest boy in our class.|Tallest đã là so sánh nhất, không thêm most.
I [borrowed>lent] my friend some money, and she paid me back.|Cho người khác mượn là lend; borrow là đi mượn.
Don't forget to [close>turn off] the lights before you go to sleep.|Tắt đèn là turn off, không dùng close.
I'm going to the store [for>to] buy some eggs.|Chỉ mục đích dùng to + động từ.
We had a great time [in>at] the party.|Dự tiệc: at the party.
Every student [have>has] a locker.|Every + danh từ số ít đi với động từ số ít.
I haven't [finish>finished] my homework yet.|Sau haven't dùng quá khứ phân từ.
She sings [good>well].|Bổ nghĩa cho động từ sing dùng trạng từ well.
We bought some new [furnitures>furniture] for the living room.|Furniture không đếm được, không thêm -s.
He [speaked>spoke] to the manager this morning.|Quá khứ của speak là spoke.
How long does it [spend>take] to get there?|Hỏi mất bao lâu dùng take.
My brother [don't>didn't] call me last night.|Last night là quá khứ nên dùng didn't.
My English is [gooder>better] now.|So sánh hơn của good là better.
We [was>were] very tired after the trip.|We ở quá khứ đi với were.
What did you [did>do] last weekend?|Đã có did thì động từ chính giữ nguyên mẫu.
I'm [too>] very happy to meet you.|Too mang nghĩa quá mức (tiêu cực), ở đây chỉ cần very.
She asked me [for>] a question.|Ask somebody a question, không cần for.
We had [a>] terrible weather on our trip.|Weather không đếm được nên không dùng a.
He is interested [on>in] history.|Cụm đúng là interested in.
I will call you when I [will>] get home.|Sau when nói về tương lai dùng hiện tại đơn.
Let's [going>go] for a walk.|Sau let's dùng động từ nguyên mẫu.
I forgot [bringing>to bring] my wallet, so I can't pay.|Quên chưa làm việc gì: forget to do.`,

B1:`We need to discuss [about>] the schedule.|Discuss đi thẳng với tân ngữ, không có about.
I [live>have lived] in this city since 2019.|Since + mốc thời gian đi với hiện tại hoàn thành.
If I [will>] have time, I'll call you tonight.|Sau if ở câu điều kiện loại 1 không dùng will.
She suggested [take>taking] a taxi.|Sau suggest dùng V-ing.
He explained [me>to me] how the app works.|Explain something to somebody.
I'm getting used to [work>working] night shifts.|Get used to + V-ing: dần quen với việc gì.
Despite [of>] the rain, we enjoyed the trip.|Despite không đi với of.
[Despite>Although] it was late, they kept working.|Trước mệnh đề có chủ ngữ và động từ dùng although, không dùng despite.
Because I was sick, I [stay>stayed] home.|Was cho biết chuyện trong quá khứ nên dùng stayed.
The news [are>is] better than we expected.|News là danh từ không đếm được, đi với is.
She has been working here [since>for] three months.|Three months là khoảng thời gian nên dùng for.
I'd rather [to>] stay in tonight.|Sau would rather dùng động từ nguyên mẫu không to.
My boss made me [to>] redo the whole report.|Make somebody do something, không có to.
We're thinking about [move>moving] to a bigger apartment.|Sau giới từ about dùng V-ing.
If I were you, I [will>would] talk to her.|Câu điều kiện loại 2: would + động từ.
The man [which>who] lives next door is a chef.|Chỉ người dùng who, không dùng which.
I have [ever>never] been to Japan, but I'd love to go.|Chưa từng làm gì thì dùng never.
He is responsible [of>for] the sales team.|Cụm đúng là responsible for.
Can you tell me why [did>] she left early?|Câu hỏi gián tiếp không dùng trợ động từ did.
I don't know what time [is>] it is.|Câu hỏi gián tiếp chỉ cần một động từ is ở cuối.
She [is>has been] working on this design since Monday.|Việc bắt đầu từ trước và còn tiếp diễn dùng has been working.
By the time we got there, the train [has>had] already left.|Việc xảy ra trước một mốc quá khứ dùng had.
I'm not used to [drive>driving] in heavy traffic.|Be used to + V-ing: quen với việc gì.
You'd better [to>] see a dentist soon.|Sau had better dùng động từ nguyên mẫu không to.
It's worth [visit>visiting] the old town.|It's worth + V-ing.
I can't help [laugh>laughing] when he does that.|Can't help + V-ing: không nhịn được.
We stayed at home [because>because of] the storm.|Trước cụm danh từ dùng because of.
She avoids [drive>driving] during rush hour.|Sau avoid dùng V-ing.
The movie that I watched [it>] last night was great.|That đã thay cho the movie nên không lặp lại it.
He gave me some very useful [advise>advice].|Advice là danh từ, advise là động từ.
I need to [make>take] a shower before dinner.|Đi tắm là take a shower.
The meeting was put [away>off] until Friday.|Hoãn lại là put off.
Each of the rooms [have>has] its own balcony.|Each of + danh từ số nhiều vẫn đi với động từ số ít.
Neither answer [are>is] correct.|Neither + danh từ số ít đi với động từ số ít.
I'm so [exciting>excited] about the concert!|Cảm xúc của người dùng đuôi -ed.
There's only a [few>little] milk left, so we should buy more.|Milk không đếm được nên dùng a little.
He works [hardly>hard] to support his family.|Hard là chăm chỉ; hardly là hầu như không.
I haven't seen him [before>for] a long time.|Lâu rồi không gặp: for a long time.
She apologized for [be>being] late.|Sau giới từ for dùng V-ing.
I was waiting for the bus when I [see>saw] the accident.|Chuyện đã xảy ra trong quá khứ nên dùng saw.
I'm afraid I can't make it [in>on] Friday.|Thứ trong tuần đi với on.
Please remember [locking>to lock] the door when you leave.|Nhớ phải làm gì: remember to do.
I prefer tea [than>to] coffee.|Prefer A to B.
The hotel where we stayed [there>] was lovely.|Đã có where thì không lặp lại there.
This shirt needs to be [wash>washed] before Friday.|Bị động: to be + quá khứ phân từ.
He [said>told] me that he liked his new job.|Có người nghe ngay sau thì dùng tell.
If only I [can>could] speak Korean.|Ước điều không có thật ở hiện tại dùng could.
This is the [worse>worst] coffee I've ever had.|So sánh nhất của bad là worst.`,

B2:`If I had known about the sale, I [will>would] have bought two.|Điều kiện loại 3: would have + quá khứ phân từ.
The company is looking for someone [which>who] can speak Japanese.|Chỉ người dùng who.
Not only is she smart, [and>but] she is also kind.|Cấu trúc not only … but also.
Hardly had we sat down [than>when] the phone rang.|Cấu trúc hardly … when.
No sooner had he left [when>than] it started to pour.|Cấu trúc no sooner … than.
If only you [will>would] stop interrupting me.|Mong người khác thay đổi thói quen: if only + would.
It's high time we [do>did] something about the leak.|It's high time + quá khứ đơn.
The report needs to be finished [until>by] Friday.|Hạn chót dùng by; until là kéo dài đến lúc đó.
Our sales have increased [of>by] twenty percent.|Mức tăng thêm dùng by.
She insisted [in>on] paying for dinner.|Insist on + V-ing.
He was accused [for>of] stealing company data.|Accuse somebody of something.
Her success is the result [from>of] years of hard work.|Cụm đúng là the result of.
The new policy will [effect>affect] every employee.|Affect là động từ; effect thường là danh từ.
The number of online shoppers [have>has] doubled.|The number of đi với động từ số ít.
A number of customers [has>have] complained about the delay.|A number of nghĩa là nhiều, đi với động từ số nhiều.
I object to [be>being] treated like a child.|Object to + V-ing.
He denied [take>taking] the money.|Sau deny dùng V-ing.
We can't afford [losing>to lose] another client.|Sau afford dùng to + động từ.
The manager demanded that the report [was>be] rewritten.|Sau demand that dùng động từ nguyên mẫu.
I recommend that he [sees>see] a specialist.|Sau recommend that, tiếng Anh Mỹ dùng động từ nguyên mẫu.
Had I [knew>known], I would have called you.|Đảo ngữ điều kiện loại 3: had + quá khứ phân từ.
The more you practice, the [most>more] confident you become.|Cấu trúc the more … the more.
She is getting used to [be>being] the center of attention.|Get used to + V-ing: dần quen với việc gì.
This is the first time I [try>have tried] Ethiopian food.|This is the first time đi với hiện tại hoàn thành.
By next June, I will have [work>worked] here for five years.|Tương lai hoàn thành: will have + quá khứ phân từ.
I regret [tell>telling] him my password; now he uses my account.|Hối tiếc việc đã làm: regret + V-ing.
The equipment [were>was] delivered this morning.|Equipment không đếm được, đi với was.
We received a lot of positive [feedbacks>feedback].|Feedback không đếm được.
He is capable [to>of] handling the project alone.|Capable of + V-ing.
The flight was canceled due [of>to] bad weather.|Cụm đúng là due to.
The city, [that>which] has two million people, is growing fast.|Mệnh đề quan hệ có dấu phẩy không dùng that.
I had my car [repair>repaired] yesterday.|Nhờ người khác làm: have something + quá khứ phân từ.
She has difficulty [remember>remembering] names.|Have difficulty + V-ing.
The article [rises>raises] an important question.|Raise cần tân ngữ; rise thì không.
Prices have [raised>risen] sharply this year.|Prices tự tăng nên dùng rise, không có tân ngữ.
I need to [lay>lie] down for a while.|Lie là nằm; lay là đặt vật gì xuống.
You won't get a seat unless you [will>] book early.|Sau unless nói về tương lai dùng hiện tại đơn.
The movie was [so>such] a success that they made a sequel.|Such a + danh từ; so + tính từ.
Scarcely had I [arrive>arrived] when the meeting began.|Sau had dùng quá khứ phân từ.
I'm writing with regard [of>to] your recent order.|Cụm đúng là with regard to.
We should take his age [in>into] account.|Cụm đúng là take into account.
She succeeded [to>in] getting the scholarship.|Succeed in + V-ing.
The staff were made [work>to work] overtime.|Make ở dạng bị động thì dùng to + động từ.
There is no point [to>in] arguing with him.|There is no point in + V-ing.
He would sooner quit than [to>] work weekends.|Would sooner A than B, cả hai dùng nguyên mẫu.
Seldom have I [saw>seen] such a beautiful sunset.|Sau have dùng quá khứ phân từ.
She is by far the [more>most] qualified of all the applicants.|So sánh trong cả nhóm dùng the most.
It was [a>] such a lovely evening that we ate outside.|Thứ tự đúng là such a + tính từ + danh từ.`
};

/* "a [sai>đúng] c" → các ô, vị trí ô sai, câu đã sửa */
function parse(line){
  const [src,vi]=line.split("|"), m=src.match(/\[([^\]>]*)>([^\]]*)\]/);
  const head=src.slice(0,m.index), tail=src.slice(m.index+m[0].length);
  const k=head.split(" ").length-1;
  const words=(head+m[1].replace(/ /g,"\u00a0")+tail).split(" ");
  const en=(head+m[2]+tail).replace(/ {2,}/g," ").replace(/ ([,.?!;])/g,"$1").trim();
  return {words,k,bad:m[1],good:m[2],head,tail,vi,en};
}
const DATA={};
for(const l in RAW) DATA[l]=RAW[l].split("\n").map(parse);
const LV={A1:"Câu cơ bản: be, don't/doesn't, a/an",A2:"Quá khứ, so sánh, giới từ quen thuộc",B1:"Since/for, V-ing hay to V, câu hỏi gián tiếp",B2:"Đảo ngữ, câu điều kiện, raise/rise"};

const mascot=(n,s,c)=>window.Fun&&Fun.mascot?Fun.mascot(n,s,c):"";
const sfx=n=>{ try{ window.Fun&&Fun.sfx&&Fun.sfx(n); }catch(e){} };
const buzz=p=>{ try{ window.Fun&&Fun.buzz&&Fun.buzz(p); }catch(e){} };
const speak=t=>{ try{ if(window.Speech) Speech.speak(t,{}); }catch(e){} };
const hush=()=>{ try{ window.Speech&&Speech.stop&&Speech.stop(); }catch(e){} };
const bests=()=>(A.state.flags&&A.state.flags.fixitBest)||{};
const best=l=>+bests()[l]||0;
const myLevel=()=>{ const l=String((A.state.profile&&A.state.profile.level)||""); return /^(B2|C)/.test(l)?"B2":/^B1/.test(l)?"B1":/^A1/.test(l)?"A1":"A2"; };

function css(){
  if(document.getElementById("fxiCss")) return;
  const s=document.createElement("style"); s.id="fxiCss"; s.textContent=`
.fxi-wrap{max-width:560px;margin:0 auto}
.fxi-wrap .btn{min-height:44px}
.fxi-hearts{font-size:17px;letter-spacing:2px;color:#A6493A}
.fxi-stage{min-height:170px;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:14px 10px;border-radius:var(--r-xl);border:1px solid var(--stroke);box-shadow:var(--shadow);background:linear-gradient(180deg,#FBEFDD,#F1D6B8);color:#4A2E22;text-align:center}
[data-theme="dark"] .fxi-stage{background:linear-gradient(180deg,#46342A,#33251E);color:#F6E4D1}
.fxi-hint{font-size:12px;font-weight:700;opacity:.8}
.fxi-words{display:flex;flex-wrap:wrap;justify-content:center;gap:10px 7px;margin-top:12px}
.fxi-w{min-width:44px;max-width:100%;min-height:46px;padding:8px 11px;border-radius:var(--r-md);border:2px solid var(--stroke);border-bottom-width:5px;background:var(--surface-hi);color:var(--ink);font:inherit;font-size:19px;font-weight:800;overflow-wrap:anywhere;cursor:pointer;touch-action:manipulation}
.fxi-w:disabled{cursor:default;color:var(--ink)}
.fxi-w.good{border-color:var(--good);background:color-mix(in oklab,var(--good) 35%,var(--surface-hi))}
.fxi-w.bad{border-color:var(--bad);background:color-mix(in oklab,var(--bad) 30%,var(--surface-hi))}
.fxi-fb{margin-top:10px;text-align:center;font-weight:700;font-size:15px;color:var(--ink2);overflow-wrap:anywhere}
#fxiNext{width:100%;min-height:50px;margin-top:8px;scroll-margin-bottom:110px}
.fxi-levels{display:grid;gap:8px;margin:14px auto 0;max-width:400px}
.fxi-levels .btn{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;min-height:56px;text-align:left}
.fxi-levels small{display:block;font-weight:600;opacity:.8}
.fxi-list{display:grid;gap:6px;margin-top:10px}
.fxi-res{display:block;width:100%;text-align:left;padding:9px 12px;border-radius:12px;border:1px solid var(--stroke);background:var(--surface-hi);color:var(--ink);font:inherit;font-size:14px;line-height:1.45;cursor:pointer;overflow-wrap:anywhere}
.fxi-res span{display:block;color:var(--ink2)}
.fxi-res s{color:var(--bad)}`;
  document.head.appendChild(s);
}

let stopGame=null;
route(/^\/game\/fixit$/, ()=>{ if(stopGame) stopGame(); css(); menu(view()); });

function menu(v){
  const mine=myLevel();
  v.innerHTML=`<div class="fxi-wrap">${A.backLink("/train","Luyện tập")}<section class="glass gm-end">${mascot("happy",110,"float")}
  <h1 class="display">Bắt lỗi sai</h1><p>Mỗi câu có đúng một lỗi người Việt hay mắc. Chạm vào từ sai, rồi nghe câu đúng và đọc giải thích. Một lượt ${SIZE} câu, có ${LIVES} tim. Đúng liên tiếp được thêm điểm.</p>
  <div class="fxi-levels">${Object.keys(LV).map(l=>`<button class="btn ${l===mine?"primary":"ghost"}" data-lv="${l}"><span><b>${l}</b><small>${LV[l]}</small></span><span>Kỷ lục ${best(l)}</span></button>`).join("")}</div></section></div>`;
  $$("[data-lv]",v).forEach(b=>b.onclick=()=>{ sfx("tap"); play(v,b.dataset.lv); });
}

const seen={};   /* tránh lặp câu giữa các lượt trong cùng phiên */
function deal(lv){
  const used=seen[lv]||(seen[lv]=new Set());
  let free=DATA[lv].filter(x=>!used.has(x));
  if(free.length<SIZE){ used.clear(); free=DATA[lv].slice(); }
  return A.shuffle(free.slice()).slice(0,SIZE);
}

/* câu có đánh dấu: chỗ sai gạch đi, chỗ sửa gạch chân */
const fixed=m=>`${esc(m.head)}<s>${esc(m.bad)}</s>${m.good?` <u>${esc(m.good)}</u>`:""}${esc(m.tail)}`;
/* nút data-say được app đọc sẵn */
const row=m=>`<button type="button" class="fxi-res" data-say="${esc(m.en)}"><span lang="en">${fixed(m)}</span><b lang="en">🔊 ${esc(m.en)}</b><span>${esc(m.vi)}</span></button>`;

function play(v,level){
  if(stopGame) stopGame();
  const gen=A._gen, hash=location.hash, deck=deal(level);
  let n=0, q=null, lives=LIVES, score=0, combo=0, top=0, right=0, asked=0, over=true, shown=0, stopped=false;
  const missed=[];

  v.innerHTML=`<div class="fxi-wrap">${A.backLink("/train","Thoát")}<div class="gm-top"><div class="gm-stat"><small>Điểm</small><span id="fxiS">0</span></div>
  <div class="gm-stat" style="text-align:center"><small>Câu · ${level}</small><span id="fxiN"></span></div>
  <div class="gm-stat" style="text-align:right"><small>Tim</small><span id="fxiH" class="fxi-hearts"></span></div></div>
  <div class="gm-bar" aria-hidden="true"><i id="fxiBar"></i></div>
  <div class="fxi-stage" id="fxiQ"></div>
  <div class="fxi-fb" id="fxiF" aria-live="polite"></div><div id="fxiA"></div></div>`;
  const bar=$("#fxiBar",v);

  const gone=()=>A._gen!==gen||location.hash!==hash||!bar.isConnected;
  function cleanup(){
    if(stopped) return; stopped=true;
    removeEventListener("hashchange",onHash);
    if(stopGame===cleanup) stopGame=null;
  }
  const onHash=()=>{ if(location.hash!==hash){ cleanup(); hush(); } };
  const hearts=()=>{ const h=$("#fxiH",v); h.textContent="♥".repeat(lives)+"♡".repeat(LIVES-lives); h.setAttribute("aria-label",`Còn ${lives} tim`); };

  function ask(){
    q=deck[n]; seen[level].add(q); over=false; shown=Date.now();
    $("#fxiN",v).textContent=(n+1)+"/"+deck.length; bar.style.transform=`scaleX(${n/deck.length})`;
    $("#fxiQ",v).innerHTML=`<div class="fxi-hint">Chạm vào từ bị sai</div><div class="fxi-words" lang="en">${q.words.map((w,k)=>`<button type="button" class="fxi-w" data-k="${k}">${esc(w)}</button>`).join("")}</div>`;
    $$(".fxi-w",v).forEach(b=>b.onclick=()=>answer(+b.dataset.k));
    $("#fxiF",v).textContent=""; $("#fxiA",v).innerHTML="";
    window.scrollTo(0,0);
  }

  function answer(k){
    if(over||stopped||gone()) return;
    if(Date.now()-shown<250) return;   /* chặn chạm đúp lọt sang câu mới */
    over=true; asked++;
    const ok=k===q.k, btn=$$(".fxi-w",v);
    btn.forEach(b=>b.disabled=true);
    btn[q.k].classList.add("good");
    let head;
    if(ok){
      right++; combo++; top=Math.max(top,combo);
      const gain=10+Math.min(10,(combo-1)*2); score+=gain;
      head=`Đúng! +${gain}${combo>1?` · Combo x${combo}`:""}`; sfx(combo%5===0?"combo":"right"); buzz(12);
    } else {
      combo=0; lives--; missed.push(q); btn[k].classList.add("bad");
      head="Chưa đúng, từ sai là ô màu xanh."; sfx("wrong"); buzz([40,30,40]);
    }
    $("#fxiS",v).textContent=score; hearts(); bar.style.transform=`scaleX(${(n+1)/deck.length})`;
    $("#fxiF",v).textContent=head;
    const lastOne=!lives||n===deck.length-1, at=Date.now(), my=n;
    $("#fxiA",v).innerHTML=`<div class="fxi-list">${row(q)}</div><button type="button" class="btn primary" id="fxiNext">${lastOne?"Xem kết quả":"Câu tiếp ▶"}</button>`;
    $("#fxiNext",v).onclick=()=>{
      if(stopped||gone()||my!==n||Date.now()-at<400) return;
      hush(); if(lastOne) end(lives>0); else { n++; ask(); }
    };
    speak(q.en);
  }

  function end(finished){
    cleanup();
    const stars=finished?lives:(right>=10?1:0);
    const prev=best(level), nb=score>prev;
    if(nb){ A.state.flags=A.state.flags||{}; A.state.flags.fixitBest={...bests(),[level]:score}; }
    const xp=right?Math.max(2,Math.min(40,3+right+stars*3)):0;
    if(xp&&A.addXP) A.addXP(xp); A.save&&A.save(); sfx("level"); if((nb||stars===3)&&A.confetti) A.confetti();
    v.innerHTML=`<div class="fxi-wrap">${A.backLink("/train","Luyện tập")}<section class="glass gm-end">${mascot(stars>=3?"cheer":stars?"happy":"think",110,"float")}
    <div role="img" aria-label="${stars} trên 3 sao" style="font-size:38px;letter-spacing:6px;color:#C48A2C">${"★".repeat(stars)}${"☆".repeat(3-stars)}</div>
    <div class="big">${score}</div><p>${finished?"Hoàn thành cả "+deck.length+" câu!":"Hết tim rồi."} ${nb?"Kỷ lục mới!":"Kỷ lục "+level+": "+prev}</p>
    <p>Đúng ${right}/${asked} câu · Combo cao nhất x${top} · +${xp} XP</p>
    ${missed.length?`<p><b>Câu cần ôn (${missed.length})</b></p><div class="fxi-list">${missed.map(row).join("")}</div>`:"<p>Bạn không sai câu nào.</p>"}
    <div class="gm-row"><button class="btn primary" id="gmAgain">Chơi lại</button><button class="btn ghost" id="fxiLv">Đổi cấp độ</button><a class="btn ghost" href="#/train">Xong</a></div></section></div>`;
    $("#gmAgain",v).onclick=()=>play(v,level);
    $("#fxiLv",v).onclick=()=>menu(v);
    window.scrollTo(0,0);
  }

  stopGame=cleanup; addEventListener("hashchange",onHash);
  hearts(); ask();
}
window.__fixitData=DATA;
})();
