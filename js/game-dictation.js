/* Cacao English: "Chính tả nghe nhanh", route #/game/dictation
   Nghe một câu ngắn rồi ghép lại bằng cách chạm các ô chữ theo thứ tự. Mỗi câu có thêm 2 ô "nghe na ná" để gây nhiễu.
   8 câu một lượt. Kỷ lục: state.flags.dictationBest = {A2:điểm, B1:điểm, B2:điểm} */
(function(){
const A=window.App; if(!A||!A.route) return;
const {route,view,$,$$,esc}=A;
const ROUNDS=8, FULL=100, HINT=20, MISS=30, FLOOR=10, TRIES=2;

/* mỗi dòng: câu đọc|từ đúng:ô nhiễu,từ đúng:ô nhiễu|nghĩa tiếng Việt
   Câu chỉ có MỘT trật tự tự nhiên: không dùng trạng ngữ thời gian, mệnh đề if/when/because,
   "please", cụm động từ tách được hay hai vế đổi chỗ được. Ô nhiễu không thay được vào câu. */
const RAW={
A2:`Their house is very big.|their:there,very:vary|Nhà của họ rất to.
There is a cat under my chair.|there:they're,my:by|Có một con mèo dưới ghế của tôi.
This present is for your mother.|for:four,your:you're|Món quà này dành cho mẹ bạn.
My brother has four small dogs.|four:for,has:as|Anh trai tôi có bốn con chó nhỏ.
Can you write your name here?|write:right,here:hear|Bạn viết tên mình vào đây được không?
I can't hear the music.|hear:here,the:they|Tôi không nghe thấy tiếng nhạc.
We need to buy some bread.|buy:by,some:sum|Chúng ta cần mua ít bánh mì.
She wants to meet your family.|meet:meat,your:you're|Cô ấy muốn gặp gia đình bạn.
He doesn't eat red meat.|meat:meet,red:read|Anh ấy không ăn thịt đỏ.
I know the new teacher.|know:no,the:they|Tôi biết giáo viên mới.
We sat in the warm sun.|sun:son,warm:worm|Chúng tôi ngồi dưới nắng ấm.
Their son is a good student.|son:sun,their:there|Con trai họ là một học sinh giỏi.
Which hat will you wear to the party?|wear:where,which:witch|Bạn sẽ đội mũ nào đi dự tiệc?
I would like a cup of tea.|would:wood,tea:tee|Tôi muốn một tách trà.
This table is made of wood.|wood:would,made:maid|Cái bàn này làm bằng gỗ.
The shop is over there.|there:they're,the:they|Cửa hàng ở đằng kia.
Our room is on the third floor.|our:are,floor:flour|Phòng chúng tôi ở tầng ba.
There isn't enough flour for a cake.|flour:flower,for:four|Không đủ bột mì để làm bánh.
What a beautiful red flower!|flower:flour,red:read|Bông hoa đỏ đẹp quá!
The blue bag is mine.|blue:blew,mine:mind|Cái túi màu xanh là của tôi.
I have two older sisters.|two:too,have:half|Tôi có hai chị gái.
This soup is too salty.|too:two,is:his|Món súp này mặn quá.
Turn right at the bank.|right:write,at:hat|Rẽ phải ở chỗ ngân hàng.
Which bus goes to the beach?|which:witch,bus:buzz|Xe buýt nào đi ra bãi biển?
I don't know the answer.|know:no,the:they|Tôi không biết câu trả lời.
There are seven days in a week.|week:weak,there:they're|Một tuần có bảy ngày.
My legs feel very weak.|weak:week,feel:fill|Chân tôi thấy rất yếu.
Would you like a piece of cake?|piece:peace,would:wood|Bạn ăn một miếng bánh nhé?
Can I pay by card?|by:bye,pay:pair|Tôi trả bằng thẻ được không?
The children are in the sea.|sea:see,are:or|Bọn trẻ đang ở dưới biển.
I can see the tall green mountains.|see:sea,tall:toll|Tôi nhìn thấy những ngọn núi cao xanh.
Is your sister at home?|your:you're,home:hope|Chị bạn có ở nhà không?
You're my very best friend.|you're:your,best:vest|Bạn là bạn thân nhất của tôi.
It's a very long road.|it's:its,road:rode|Đó là một con đường rất dài.
The dog is eating its food.|its:it's,dog:dock|Con chó đang ăn thức ăn của nó.
We walk to school with our friends.|walk:work,our:are|Chúng tôi đi bộ đến trường cùng bạn bè.
My parents work at a hospital.|work:wok,at:hat|Bố mẹ tôi làm việc ở bệnh viện.
I want a pair of black shoes.|pair:pear,want:won't|Tôi muốn một đôi giày đen.
Would you like a ripe pear?|pear:pair,would:wood|Bạn ăn một quả lê chín nhé?
Our team won the game.|won:one,our:are|Đội chúng tôi đã thắng trận đấu.`,

B1:`I wonder whether the weather will change.|wonder:wander,will:well|Tôi tự hỏi liệu thời tiết có thay đổi không.
You're going to lose your ticket.|lose:loose,to:too|Bạn sẽ làm mất vé cho mà xem.
These trousers are too loose for me.|loose:lose,too:two|Cái quần này rộng quá so với tôi.
They're waiting for their luggage.|their:there,for:four|Họ đang đợi hành lý của mình.
The library is a very quiet place.|quiet:quite,place:plays|Thư viện là một nơi rất yên tĩnh.
The exam was quite difficult.|quite:quiet,was:wars|Bài thi khá khó.
My boss didn't accept the offer.|accept:except,boss:bus|Sếp tôi không chấp nhận lời đề nghị.
I agree with everything except the last point.|except:accept,the:they|Tôi đồng ý với mọi thứ trừ ý cuối cùng.
We drove past the old church.|past:passed,old:owed|Chúng tôi lái xe ngang qua nhà thờ cổ.
She has passed her driving test.|passed:past,her:here|Cô ấy đã thi đỗ bằng lái.
Could you give me some advice?|advice:advise,some:sum|Bạn cho tôi vài lời khuyên được không?
Your new coat is warmer than mine.|than:then,new:knew|Áo khoác mới của bạn ấm hơn áo của tôi.
The price includes breakfast for two guests.|two:too,guests:guessed|Giá đã gồm bữa sáng cho hai khách.
Have you ever been to our city?|been:bean,our:are|Bạn đã bao giờ đến thành phố chúng tôi chưa?
The flight to Paris was full.|flight:fright,full:fool|Chuyến bay đi Paris đã kín chỗ.
I've read the whole report.|whole:hole,read:reed|Tôi đã đọc hết bản báo cáo.
There is a hole in my sock.|hole:whole,there:they're|Tất của tôi bị thủng một lỗ.
He threw the ball through an open window.|ball:bawl,an:and|Cậu ấy ném quả bóng qua một ô cửa sổ đang mở.
The nurse told me to get some rest.|some:sum,told:tolled|Y tá bảo tôi nghỉ ngơi một chút.
The manager allowed us to leave early.|allowed:aloud,leave:live|Quản lý cho phép chúng tôi về sớm.
The teacher asked him to read aloud.|aloud:allowed,read:red|Giáo viên bảo cậu ấy đọc to lên.
We're looking for a cheaper place to stay.|we're:were,for:four|Chúng tôi đang tìm chỗ ở rẻ hơn.
The guests were very happy with their rooms.|were:we're,their:there|Khách rất hài lòng với phòng của họ.
I'd rather not wait in the rain.|rain:rein,wait:weight|Tôi không muốn đứng chờ dưới mưa.
Have you checked the weight of your suitcase?|weight:wait,your:you're|Bạn đã kiểm tra cân nặng vali chưa?
The company sells its products online.|sells:cells,its:it's|Công ty bán sản phẩm của mình trên mạng.
It's much easier than I expected.|it's:its,than:then|Nó dễ hơn tôi tưởng nhiều.
Who's going to drive us to the airport?|who's:whose,to:too|Ai sẽ lái xe đưa chúng ta ra sân bay?
Whose car is parked outside our house?|whose:who's,our:are|Xe của ai đang đỗ ngoài nhà chúng ta vậy?
You should wear a warm coat.|wear:where,should:showed|Bạn nên mặc áo khoác ấm.
The store is having a big sale.|sale:sail,is:his|Cửa hàng đang giảm giá lớn.
I need to break this bad habit.|break:brake,need:knead|Tôi cần bỏ thói quen xấu này.
The new brakes on my bike work well.|brakes:breaks,new:knew|Phanh mới của xe đạp tôi ăn tốt.
She knew the right answer.|knew:new,right:write|Cô ấy đã biết đáp án đúng.
He rode his horse along the beach.|rode:road,horse:hoarse|Anh ấy cưỡi ngựa dọc bãi biển.
My voice is hoarse from shouting.|hoarse:horse,from:form|Giọng tôi khản đi vì hò hét.
We shouldn't waste so much paper.|waste:waist,so:sew|Chúng ta không nên lãng phí nhiều giấy như vậy.
This skirt is tight around the waist.|waist:waste,tight:tide|Chiếc váy này chật ở phần eo.
The room has a lovely sea view.|sea:see,view:few|Căn phòng có tầm nhìn ra biển rất đẹp.
Is there a fee for changing flights?|is:his,there:they're|Đổi chuyến bay có mất phí không?`,

B2:`The new policy will affect all our employees.|affect:effect,our:are|Chính sách mới sẽ ảnh hưởng đến toàn bộ nhân viên.
The medicine had no effect on him.|effect:affect,no:know|Thuốc không có tác dụng gì với anh ấy.
I'm not sure whether they've received our invoice.|whether:weather,our:are|Tôi không chắc họ đã nhận hóa đơn của chúng tôi chưa.
The delay was caused by severe weather.|weather:whether,by:buy|Sự chậm trễ là do thời tiết khắc nghiệt.
She paid me a lovely compliment.|compliment:complement,paid:played|Cô ấy dành cho tôi một lời khen rất dễ thương.
The sauce is a perfect complement to the fish.|complement:compliment,sauce:source|Nước sốt kết hợp với món cá thật hoàn hảo.
Our principal concern is the safety of passengers.|principal:principle,our:are|Mối quan tâm chính của chúng tôi là sự an toàn của hành khách.
He refuses to lie as a matter of principle.|principle:principal,matter:madder|Anh ấy không chịu nói dối vì đó là nguyên tắc.
The traffic on the bridge was completely stationary.|stationary:stationery,was:wars|Xe cộ trên cầu hoàn toàn đứng yên.
We've ordered new stationery for the whole office.|stationery:stationary,whole:hole|Chúng tôi đã đặt văn phòng phẩm mới cho cả văn phòng.
The board has approved the revised budget.|board:bored,has:as|Hội đồng quản trị đã phê duyệt ngân sách sửa đổi.
The audience looked bored by his long speech.|bored:board,by:buy|Khán giả trông chán ngán vì bài phát biểu dài của anh ấy.
You're expected to submit your own work.|own:owe,to:too|Bạn phải nộp bài do chính mình làm.
The committee couldn't reach a fair decision.|fair:fare,reach:rich|Ủy ban không thể đưa ra quyết định công bằng.
The bus fare has risen by ten percent.|fare:fair,by:buy|Giá vé xe buýt đã tăng mười phần trăm.
The construction site is closed to the public.|site:sight,to:too|Công trường không mở cửa cho công chúng.
She fainted at the sight of blood.|sight:site,at:hat|Cô ấy ngất xỉu khi nhìn thấy máu.
They're likely to raise their prices again.|raise:rays,their:there|Nhiều khả năng họ sẽ lại tăng giá.
The city council plans to ban private cars.|council:counsel,plans:planes|Hội đồng thành phố định cấm ô tô cá nhân.
The hotel is situated near the main station.|main:mane,near:knee|Khách sạn nằm gần ga chính.
I would have preferred to travel by plane.|plane:plain,would:wood|Lẽ ra tôi thích đi máy bay hơn.
The instructions were written in plain English.|plain:plane,were:we're|Hướng dẫn được viết bằng tiếng Anh dễ hiểu.
He seems to have mistaken me for someone else.|seems:seams,for:four|Có vẻ anh ấy đã nhầm tôi với người khác.
The thief was seen leaving through the back door.|seen:scene,through:threw|Tên trộm bị nhìn thấy chuồn ra bằng cửa sau.
The police refused to leave the crime scene.|scene:seen,to:too|Cảnh sát không chịu rời hiện trường vụ án.
We can't afford to waste any more time.|waste:waist,more:moor|Chúng ta không thể lãng phí thêm thời gian nữa.
She's the colleague whose advice I value most.|whose:who's,advice:advise|Cô ấy là đồng nghiệp mà tôi coi trọng lời khuyên nhất.
Who's responsible for updating the customer database?|who's:whose,for:four|Ai chịu trách nhiệm cập nhật dữ liệu khách hàng?
The museum doesn't allow visitors to take photos.|allow:aloud,to:too|Bảo tàng không cho khách tham quan chụp ảnh.
The wedding ceremony took place in a tiny chapel.|place:plaice,in:inn|Lễ cưới được tổ chức trong một nhà nguyện nhỏ xíu.
Our sales figures have been rising for months.|sales:sails,been:bean|Số liệu bán hàng của chúng tôi đã tăng suốt nhiều tháng.
The patient has made a remarkably quick recovery.|made:maid,patient:patience|Bệnh nhân đã hồi phục nhanh đáng kinh ngạc.
Learning a language requires a lot of patience.|patience:patients,a:ay|Học ngoại ngữ đòi hỏi rất nhiều kiên nhẫn.
The doctor has too many patients to see.|patients:patience,too:two|Bác sĩ có quá nhiều bệnh nhân phải khám.
The job involves dealing with difficult clients.|involves:evolves,dealing:dialling|Công việc này phải làm việc với những khách hàng khó tính.
We were led to believe the tickets were free.|led:lead,were:we're|Chúng tôi đã tưởng là vé miễn phí.
The farmers are worried about losing their crops.|losing:loosing,their:there|Nông dân đang lo bị mất mùa.
Neither of them knew the way to the station.|knew:new,way:weigh|Cả hai người họ đều không biết đường ra ga.
He couldn't bear the thought of moving abroad.|bear:bare,thought:taught|Anh ấy không chịu nổi ý nghĩ phải ra nước ngoài sống.
The walls of the flat were completely bare.|bare:bear,walls:wars|Tường trong căn hộ hoàn toàn trống trơn.`
};

const bare=w=>w.replace(/[.,!?]+$/,"");
/* chữ cái đầu câu viết thường để ô chữ không lộ từ đứng đầu; giữ I và tên riêng */
const KEEP=/^(I|I'm|I've|I'd|I'll|Paris|English)$/;
const DATA={};
for(const l in RAW) DATA[l]=RAW[l].split("\n").map(r=>{
  const [en,d,vi]=r.split("|");
  const words=en.split(" ").map(bare).map((w,i)=>i||KEEP.test(w)?w:w.toLowerCase());
  const traps=d.split(",").map(p=>p.split(":"));
  return {en,vi,words,traps,end:en.slice(-1)};
});
const LV={A2:"Câu ngắn, từ quen thuộc",B1:"Câu dài hơn, cặp từ dễ lẫn",B2:"Công việc, từ học thuật"};

const mascot=(n,s,c)=>window.Fun&&Fun.mascot?Fun.mascot(n,s,c):"";
const sfx=n=>{ try{ window.Fun&&Fun.sfx&&Fun.sfx(n); }catch(e){} };
const buzz=p=>{ try{ window.Fun&&Fun.buzz&&Fun.buzz(p); }catch(e){} };
const speak=(t,slow)=>{ try{ if(window.Speech) Speech.speak(t,slow?{slow:true}:{}); }catch(e){} };
const hush=()=>{ try{ window.Speech&&Speech.stop&&Speech.stop(); }catch(e){} };
const canHear=t=>{ const S=window.Speech; return !!S&&!!(S.ttsOK||(S.hasClip&&S.hasClip(t))); };
const bests=()=>(A.state.flags&&A.state.flags.dictationBest)||{};
const best=l=>+bests()[l]||0;

function css(){
  if(document.getElementById("dcCss")) return;
  const s=document.createElement("style"); s.id="dcCss"; s.textContent=`
.dc-wrap{max-width:560px;margin:0 auto}
.dc-wrap .btn{min-height:44px}
.dc-audio{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:10px 0}
.dc-note{margin:6px 0;text-align:center;font-weight:700;font-size:14px;color:var(--ink2)}
.dc-line{display:flex;flex-wrap:wrap;align-content:flex-start;align-items:center;gap:6px;min-height:132px;padding:12px;border-radius:var(--r-xl);border:1px solid var(--stroke);border-bottom:8px solid #6E412E;background:linear-gradient(180deg,#FFF6EA,#EBCFA6);color:#4A2E22}
[data-theme="dark"] .dc-line{background:linear-gradient(180deg,#46342A,#33251E);color:#F6E4D1}
.dc-line.good{background:#DCEBD2;color:#20401F;border-color:#4F7A4A}
.dc-line.bad{background:#F4D5CD;color:#6A2318;border-color:#A6493A}
.dc-end{font-size:24px;font-weight:800}
.dc-bank{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-top:12px}
.dc-tile{min-height:46px;min-width:46px;max-width:100%;padding:8px 13px;border-radius:12px;border:0;border-bottom:4px solid rgba(0,0,0,.3);background:#8C5A43;color:#FFF9F0;font:inherit;font-size:18px;font-weight:800;cursor:pointer;touch-action:manipulation;overflow-wrap:anywhere}
.dc-tile:active{transform:translateY(2px)}
.dc-tile:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
.dc-tile:disabled{cursor:default}
.dc-bank .dc-tile:disabled{opacity:.22}
.dc-line .dc-tile.lock{background:#A8743C}
.dc-acts{display:flex;gap:8px;margin-top:12px}
.dc-acts .btn{flex:1;min-width:0;justify-content:center}
.dc-fb{margin-top:10px;text-align:center;font-weight:700;font-size:15px;color:var(--ink2);min-height:24px}
.dc-why{text-align:left;margin-top:6px;padding:11px 13px;border-radius:var(--r-md);border:1px solid var(--stroke);background:var(--surface-hi);color:var(--ink);font-size:15px;line-height:1.5;font-weight:600}
.dc-why b{display:block;font-size:17px;overflow-wrap:anywhere}
.dc-why small{display:block;color:var(--ink2);font-size:13px;margin-top:4px}
#dcNext{width:100%;min-height:50px;margin-top:8px;scroll-margin-bottom:110px}
.dc-levels{display:grid;gap:8px;margin:14px auto 0;max-width:380px}
.dc-levels .btn{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;min-height:56px;text-align:left}
.dc-levels small{display:block;font-weight:600;opacity:.8}
.dc-res{display:block;width:100%;text-align:left;padding:9px 12px;border-radius:12px;border:1px solid var(--stroke);background:var(--surface-hi);color:var(--ink);font:inherit;font-size:14px;line-height:1.45;cursor:pointer;overflow-wrap:anywhere}
.dc-res span{display:block;color:var(--ink2)}`;
  document.head.appendChild(s);
}

let stopGame=null;
route(/^\/game\/dictation$/, ()=>{ if(stopGame) stopGame(); css(); menu(view()); });

function menu(v){
  v.innerHTML=`<div class="dc-wrap">${A.backLink("/train","Luyện tập")}<section class="glass gm-end">${mascot("happy",110,"float")}
  <h1 class="display">Chính tả nghe nhanh</h1><p>Nghe một câu tiếng Anh rồi chạm các ô chữ theo đúng thứ tự. Coi chừng 2 ô nghe na ná! Mỗi lượt ${ROUNDS} câu, mỗi câu tối đa ${FULL} điểm. Gợi ý trừ ${HINT} điểm, ghép sai trừ ${MISS} điểm.</p>
  <div class="dc-levels">${Object.keys(LV).map((l,i)=>`<button class="btn ${i?"ghost":"primary"}" data-lv="${l}"><span><b>${l}</b><small>${LV[l]}</small></span><span>Kỷ lục ${best(l)}</span></button>`).join("")}</div></section></div>`;
  $$("[data-lv]",v).forEach(b=>b.onclick=()=>{ sfx("tap"); play(v,b.dataset.lv); });
}

const seen=new Set();   /* tránh lặp câu giữa các lượt trong cùng phiên */
function deal(level){
  let free=DATA[level].filter(x=>!seen.has(x));
  if(free.length<ROUNDS){ DATA[level].forEach(x=>seen.delete(x)); free=DATA[level]; }
  return A.shuffle(free).slice(0,ROUNDS);
}

function play(v,level){
  if(stopGame) stopGame();
  const gen=A._gen, hash=location.hash, queue=deal(level), done=[];
  let q=null, n=0, score=0, solved=0, hintsAll=0, turn=0;
  let tiles=[], picked=[], locks=0, hints=0, misses=0, over=true, stopped=false;

  v.innerHTML=`<div class="dc-wrap">${A.backLink("/train","Thoát")}<div class="gm-top"><div class="gm-stat"><small>Điểm</small><span id="dcS">0</span></div>
  <div class="gm-stat" style="text-align:center"><small>Cấp độ</small><span>${level}</span></div>
  <div class="gm-stat" style="text-align:right"><small>Câu</small><span id="dcN"></span></div></div>
  <div class="gm-bar" aria-hidden="true"><i id="dcBar"></i></div>
  <div class="dc-audio"><button type="button" class="btn primary" id="dcRe">🔊 Nghe lại</button><button type="button" class="btn ghost" id="dcSlow">🐢 Chậm</button></div>
  <div class="dc-note" id="dcNote"></div>
  <div class="dc-line" id="dcLine" lang="en" aria-live="polite"></div>
  <div class="dc-bank" id="dcBank" lang="en"></div>
  <div class="dc-acts" id="dcActs"><button type="button" class="btn ghost" id="dcHint">💡 Gợi ý −${HINT}</button><button type="button" class="btn primary" id="dcCheck">Kiểm tra</button></div>
  <div class="dc-fb" id="dcF" aria-live="polite"></div></div>`;
  const line=$("#dcLine",v), bank=$("#dcBank",v), fb=$("#dcF",v);

  const gone=()=>A._gen!==gen||location.hash!==hash||!line.isConnected;
  function cleanup(){
    if(stopped) return; stopped=true;
    removeEventListener("hashchange",onHash); removeEventListener("keydown",onKey);
    if(stopGame===cleanup) stopGame=null;
  }
  const onHash=()=>{ if(location.hash!==hash){ cleanup(); hush(); } };

  function draw(){
    line.innerHTML=picked.map((id,i)=>`<button type="button" class="dc-tile${i<locks?" lock":""}" data-i="${i}" ${over||i<locks?"disabled":""}>${esc(tiles[id])}</button>`).join("")+`<span class="dc-end">${q.end}</span>`;
    $$(".dc-tile",bank).forEach(b=>b.disabled=over||picked.includes(+b.dataset.t));
    $$(".dc-tile",line).forEach(b=>b.onclick=()=>{ if(over||stopped) return; picked.splice(+b.dataset.i,1); fb.textContent=""; line.classList.remove("bad"); sfx("tap"); draw(); });
    $("#dcCheck",v).disabled=over||picked.length!==q.words.length;
    $("#dcHint",v).disabled=over;
  }

  function next(){
    q=queue[n]; n++; turn++; seen.add(q);
    tiles=A.shuffle(q.words.concat(q.traps.map(t=>t[1])));
    picked=[]; locks=0; hints=0; misses=0; over=false;
    $("#dcN",v).textContent=n+"/"+ROUNDS; $("#dcBar",v).style.transform=`scaleX(${n/ROUNDS})`;
    /* máy không đọc được thì cho dựa vào nghĩa tiếng Việt */
    $("#dcNote",v).textContent=canHear(q.en)?"":"Máy này không đọc được câu. Hãy ghép theo nghĩa: "+q.vi;
    bank.innerHTML=tiles.map((w,i)=>`<button type="button" class="dc-tile" data-t="${i}">${esc(w)}</button>`).join("");
    $$(".dc-tile",bank).forEach(b=>b.onclick=()=>pick(+b.dataset.t));
    line.className="dc-line"; fb.innerHTML=""; $("#dcActs",v).hidden=false; $("#dcActs",v).style.display="";
    draw();
    const my=turn;
    A.later(()=>{ if(my===turn&&!stopped&&!gone()) speak(q.en); },200);
  }

  function pick(id){
    if(over||stopped||gone()||picked.includes(id)||picked.length>=q.words.length) return;
    picked.push(id); line.classList.remove("bad"); fb.textContent=""; sfx("tap"); draw();
  }

  /* số từ đúng liên tiếp tính từ đầu câu */
  const prefix=()=>{ let i=0; while(i<picked.length&&tiles[picked[i]]===q.words[i]) i++; return i; };

  function hint(){
    if(over||stopped||gone()) return;
    const k=prefix(); picked=picked.slice(0,k);
    picked.push(tiles.findIndex((w,i)=>w===q.words[k]&&!picked.includes(i)));
    locks=picked.length; hints++; hintsAll++; line.classList.remove("bad"); sfx("tap");
    /* gợi ý đến hết câu thì không được điểm */
    if(picked.length===q.words.length) finish(false);
    else { fb.textContent="Đã mở thêm một từ."; draw(); }
  }

  function check(){
    if(over||stopped||gone()||picked.length!==q.words.length) return;
    if(prefix()===q.words.length){ finish(true); return; }
    misses++; buzz([40,30,40]); sfx("wrong");
    if(misses>=TRIES){ finish(false); return; }
    const k=prefix();
    line.classList.add("bad");
    fb.textContent=`Chưa đúng. ${k?`${k} từ đầu đã đúng.`:"Sai ngay từ đầu câu."} Chạm một ô để gỡ ra, còn 1 lần thử.`;
  }

  function finish(ok){
    over=true; const my=turn;
    const gain=ok?Math.max(FLOOR,FULL-hints*HINT-misses*MISS):0;
    score+=gain; if(ok) solved++;
    done.push({q,ok,gain});
    if(!ok){ const used=[]; picked=q.words.map(w=>{ const i=tiles.findIndex((t,j)=>t===w&&!used.includes(j)); used.push(i); return i; }); }
    locks=0; draw(); line.className="dc-line "+(ok?"good":"bad");
    $("#dcS",v).textContent=score; $("#dcActs",v).style.display="none";
    if(ok){ sfx("right"); buzz(12); }
    const last=n>=ROUNDS;
    fb.innerHTML=`${ok?`Chính xác! +${gain}`:"Câu đúng là:"}<div class="dc-why"><b lang="en">${esc(q.en)}</b>${esc(q.vi)}<small>Ô gài bẫy: ${q.traps.map(([w,t])=>`<span lang="en">${esc(t)}</span> (câu dùng <span lang="en">${esc(w)}</span>)`).join(", ")}</small></div><button type="button" class="btn primary" id="dcNext">${last?"Xem kết quả":"Câu tiếp ▶"}</button>`;
    const at=Date.now(), nx=$("#dcNext",v);
    nx.onclick=()=>{ if(stopped||gone()||my!==turn||Date.now()-at<400) return; hush(); if(last) end(); else { next(); window.scrollTo(0,0); } };
    nx.scrollIntoView({block:"nearest"});
  }

  function onKey(e){
    if(gone()){ cleanup(); return; }
    if(e.repeat||e.ctrlKey||e.metaKey||e.altKey) return;
    if(e.key.toLowerCase()==="r") speak(q.en);
    else if(e.key==="Backspace"&&!over&&picked.length>locks){ e.preventDefault(); picked.pop(); line.classList.remove("bad"); fb.textContent=""; draw(); }
    else if(e.key==="Enter"&&!e.target.closest("button,a")){
      e.preventDefault(); if(!over) check(); else { const nx=$("#dcNext",v); if(nx) nx.click(); }
    }
  }

  function end(){
    cleanup(); turn++; hush();
    const prev=best(level), nb=score>prev;
    if(nb){ A.state.flags=A.state.flags||{}; A.state.flags.dictationBest={...bests(),[level]:score}; }
    /* dùng gợi ý bị trừ; không ghép đúng câu nào thì không có XP */
    const xp=solved?Math.max(2,Math.min(40,3+solved*4-hintsAll)):0;
    if(xp&&A.addXP) A.addXP(xp); A.save&&A.save(); sfx("level"); if(nb&&A.confetti) A.confetti();
    v.innerHTML=`<div class="dc-wrap">${A.backLink("/train","Luyện tập")}<section class="glass gm-end">${mascot(solved>=7?"cheer":solved>=4?"happy":"think",110,"float")}
    <div class="big">${score}</div><p>${nb?"Kỷ lục mới!":"Kỷ lục "+level+": "+prev}</p><p>Đúng ${solved}/${ROUNDS} câu · Gợi ý ${hintsAll} lần · +${xp} XP</p>
    <h2 style="font-size:16px;margin:18px 0 8px;color:var(--ink)">Nghe lại các câu</h2><div style="display:grid;gap:6px">${done.map((d,i)=>`<button type="button" class="dc-res" data-m="${i}"><b lang="en">🔊 ${esc(d.q.en)}</b><span>${d.ok?"✓ +"+d.gain:"✗"} · ${esc(d.q.vi)}</span></button>`).join("")}</div>
    <div class="gm-row"><button class="btn primary" id="gmAgain">Chơi lại</button><button class="btn ghost" id="dcLv">Đổi cấp độ</button><a class="btn ghost" href="#/train">Xong</a></div></section></div>`;
    $$("[data-m]",v).forEach(b=>b.onclick=()=>speak(done[+b.dataset.m].q.en));
    $("#gmAgain",v).onclick=()=>play(v,level);
    $("#dcLv",v).onclick=()=>menu(v);
    window.scrollTo(0,0);
  }

  $("#dcRe",v).onclick=()=>{ if(!stopped&&q) speak(q.en); };
  $("#dcSlow",v).onclick=()=>{ if(!stopped&&q) speak(q.en,true); };
  $("#dcHint",v).onclick=hint;
  $("#dcCheck",v).onclick=check;
  stopGame=cleanup; addEventListener("hashchange",onHash); addEventListener("keydown",onKey);
  window.scrollTo(0,0);
  next();
}
window.__dictationData=DATA;
})();
