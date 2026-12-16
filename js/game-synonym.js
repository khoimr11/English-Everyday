/* Cacao English: "Đồng nghĩa – trái nghĩa" game, route /game/synonym */
(function(){
const A=window.App, {route,view,$,$$,esc}=A;
const T=60;
// word|pos(a adj,v verb,r adverb)|nghĩa|đồng nghĩa|trái nghĩa
const D=`big|a|to, lớn|large,huge|small
small|a|nhỏ|little|big,large
huge|a|rất lớn, khổng lồ|enormous|tiny
tiny|a|rất nhỏ, bé xíu||huge,enormous
begin|v|bắt đầu|start|finish,end
start|v|bắt đầu|begin|finish,end
finish|v|kết thúc, hoàn thành|complete,end|begin,start
cheap|a|rẻ|inexpensive|expensive
expensive|a|đắt|costly|cheap,inexpensive
quick|a|nhanh|fast|slow
fast|a|nhanh|quick,rapid|slow
slow|a|chậm||fast,quick
happy|a|vui, hạnh phúc|glad,cheerful|sad,unhappy
sad|a|buồn|unhappy|happy,glad
buy|v|mua|purchase|sell
sell|v|bán||buy,purchase
increase|v|tăng|rise|decrease,reduce
decrease|v|giảm|reduce|increase,rise
arrive|v|đến nơi|reach|leave,depart
leave|v|rời đi|depart|arrive
accept|v|chấp nhận||refuse,reject
refuse|v|từ chối|decline,reject|accept
easy|a|dễ|simple|difficult,hard
difficult|a|khó|hard|easy,simple
simple|a|đơn giản, dễ|easy|complex,complicated
complicated|a|phức tạp|complex|simple,easy
new|a|mới||old
old|a|già, cũ||young,new
young|a|trẻ||old
rich|a|giàu|wealthy|poor
poor|a|nghèo||rich,wealthy
clean|a|sạch||dirty
dirty|a|bẩn||clean
hot|a|nóng||cold
cold|a|lạnh||hot
beautiful|a|đẹp|lovely,pretty|ugly
ugly|a|xấu xí|unattractive|beautiful,lovely
smart|a|thông minh|clever,intelligent|stupid
brave|a|dũng cảm|courageous|cowardly
afraid|a|sợ|scared|brave
strong|a|khỏe, mạnh|powerful|weak
weak|a|yếu||strong,powerful
high|a|cao||low
low|a|thấp||high
tall|a|cao (người, tòa nhà)||short
short|a|ngắn|brief|long
long|a|dài||short,brief
wide|a|rộng|broad|narrow
narrow|a|hẹp||wide,broad
thick|a|dày||thin
thin|a|mỏng||thick
heavy|a|nặng||light
light|a|nhẹ||heavy
full|a|đầy||empty
empty|a|trống, rỗng|vacant|full
open|v|mở||close,shut
close|v|đóng|shut|open
win|v|thắng||lose
lose|v|thua||win
hate|v|ghét|detest|love
love|v|yêu, rất thích||hate
like|v|thích||dislike
answer|v|trả lời|reply,respond|
help|v|giúp đỡ|assist|
continue|v|tiếp tục|proceed|stop
stop|v|dừng lại|halt|continue
choose|v|chọn|select|
show|v|cho xem, trình bày|display|hide,conceal
hide|v|giấu|conceal|show,reveal
find|v|tìm thấy|discover|
remember|v|nhớ||forget
forget|v|quên||remember
give|v|đưa, cho||take,receive
take|v|lấy||give
receive|v|nhận|get|give,send
send|v|gửi||receive
build|v|xây dựng|construct|destroy,demolish
destroy|v|phá hủy|ruin|build,create
create|v|tạo ra||destroy
repair|v|sửa chữa|fix|break
break|v|làm hỏng, làm vỡ||repair,fix
keep|v|giữ|retain|
allow|v|cho phép|permit|forbid,prohibit
forbid|v|cấm|prohibit,ban|allow,permit
agree|v|đồng ý||disagree
disagree|v|không đồng ý||agree
push|v|đẩy||pull
pull|v|kéo||push
shout|v|hét|yell|whisper
whisper|v|thì thầm||shout,yell
smile|v|mỉm cười||frown
correct|a|đúng|right|wrong,incorrect
wrong|a|sai|incorrect|right,correct
true|a|đúng sự thật||false
false|a|sai, giả|untrue|true
safe|a|an toàn||dangerous
dangerous|a|nguy hiểm|risky|safe
possible|a|có thể xảy ra||impossible
impossible|a|không thể||possible
important|a|quan trọng|significant|minor,unimportant
common|a|phổ biến|usual|rare
rare|a|hiếm|uncommon|common
busy|a|bận||free
famous|a|nổi tiếng|well-known|unknown
quiet|a|yên tĩnh|silent|loud,noisy
loud|a|ồn ào|noisy|quiet,silent
near|a|gần|nearby|far
far|a|xa|distant|near
wet|a|ướt||dry
dry|a|khô||wet
alive|a|còn sống||dead
dead|a|đã chết||alive
awake|a|thức||asleep
lazy|a|lười||hardworking,diligent
hardworking|a|chăm chỉ|diligent|lazy
polite|a|lịch sự|courteous|rude,impolite
rude|a|thô lỗ|impolite|polite,courteous
honest|a|trung thực|truthful|dishonest
clear|a|rõ ràng|obvious|unclear,vague
wonderful|a|tuyệt vời|great,fantastic|terrible,awful
terrible|a|tệ hại|awful|wonderful,great
soft|a|mềm||hard
smooth|a|mượt, nhẵn||rough
calm|a|bình tĩnh|relaxed|
enough|a|đủ|sufficient|
almost|r|gần như|nearly|
quickly|r|một cách nhanh chóng|rapidly|slowly
slowly|r|một cách chậm rãi||quickly,rapidly
always|r|luôn luôn||never
never|r|không bao giờ||always
often|r|thường xuyên|frequently|rarely,seldom
rarely|r|hiếm khi|seldom|often,frequently
early|r|sớm||late
late|r|muộn||early
soon|r|sớm, chẳng bao lâu nữa|shortly|`;
// nghĩa của các từ chỉ xuất hiện làm đáp án
const X={complete:"hoàn thành",large:"lớn",little:"nhỏ, bé",enormous:"rất lớn",finish:"kết thúc",end:"kết thúc",inexpensive:"không đắt, rẻ",costly:"tốn kém, đắt",rapid:"nhanh",glad:"vui mừng",cheerful:"vui vẻ",unhappy:"không vui, buồn",purchase:"mua",reduce:"giảm",rise:"tăng lên",reach:"đến",depart:"khởi hành, rời đi",reject:"bác bỏ, từ chối",decline:"từ chối",hard:"khó",complex:"phức tạp",wealthy:"giàu có",warm:"ấm",lovely:"đáng yêu, đẹp",pretty:"xinh",clever:"khéo léo, thông minh",intelligent:"thông minh",stupid:"ngốc",courageous:"can đảm",cowardly:"hèn nhát",scared:"sợ hãi",powerful:"mạnh mẽ",brief:"ngắn gọn",broad:"rộng",vacant:"bỏ trống",shut:"đóng",detest:"ghét cay ghét đắng",dislike:"không thích",reply:"đáp lại",respond:"phản hồi",assist:"hỗ trợ",proceed:"tiếp tục",halt:"dừng lại",select:"lựa chọn",display:"trưng bày",conceal:"che giấu",reveal:"tiết lộ",discover:"khám phá, tìm ra",get:"nhận được",construct:"xây dựng",demolish:"phá dỡ",ruin:"làm hỏng, phá hủy",fix:"sửa",retain:"giữ lại",permit:"cho phép",prohibit:"cấm",ban:"cấm",yell:"la hét",frown:"cau mày",right:"đúng",incorrect:"không đúng",untrue:"không đúng sự thật",risky:"rủi ro",significant:"đáng kể, quan trọng",minor:"nhỏ, thứ yếu",unimportant:"không quan trọng",usual:"thông thường",uncommon:"không phổ biến",free:"rảnh","well-known":"nổi tiếng",unknown:"không ai biết",silent:"im lặng",noisy:"ồn ào",nearby:"ở gần",distant:"xa xôi",dry:"khô",dead:"chết",asleep:"đang ngủ",diligent:"siêng năng",courteous:"nhã nhặn",impolite:"bất lịch sự",truthful:"trung thực",dishonest:"không trung thực",obvious:"hiển nhiên",unclear:"không rõ",vague:"mơ hồ",great:"tuyệt, rất tốt",fantastic:"tuyệt vời",awful:"tồi tệ",relaxed:"thư giãn",sufficient:"đủ",nearly:"gần như",rapidly:"rất nhanh",frequently:"thường xuyên",seldom:"hiếm khi",shortly:"chẳng bao lâu nữa",unattractive:"kém hấp dẫn",rough:"gồ ghề, thô",cheap:"rẻ"};
const E=D.split("\n").map(l=>{ const p=l.split("|"); return {w:p[0],pos:p[1],vi:p[2],syn:p[3]?p[3].split(","):[],ant:p[4]?p[4].split(","):[]}; });
const VI={}; E.forEach(e=>VI[e.w]=e.vi); Object.keys(X).forEach(k=>{ if(!VI[k]) VI[k]=X[k]; }); VI.hard="cứng; khó"; VI.short="ngắn; thấp (chiều cao)";
const POS={}; E.forEach(e=>POS[e.w]=e.pos);
// cụm đồng nghĩa (union-find) + quan hệ trái nghĩa → tập từ KHÔNG được làm đáp án nhiễu
const par={}; const f=x=>par[x]===undefined||par[x]===x?(par[x]=x):(par[x]=f(par[x]));
const un=(a,b)=>{ par[f(a)]=f(b); };
const antE=[]; E.forEach(e=>{ f(e.w); e.syn.forEach(s=>un(e.w,s)); e.ant.forEach(a=>{ f(a); antE.push([e.w,a]); }); });
const cl={}; Object.keys(par).forEach(w=>{ (cl[f(w)]=cl[f(w)]||[]).push(w); });
const antC={}; antE.forEach(([a,b])=>{ (antC[f(a)]=antC[f(a)]||new Set()).add(f(b)); (antC[f(b)]=antC[f(b)]||new Set()).add(f(a)); });
function banned(w){ const c=f(w), s=new Set(cl[c]); (antC[c]||[]).forEach(k=>cl[k].forEach(x=>s.add(x))); return s; }
const ALLW=[...new Set(E.flatMap(e=>[e.w,...e.syn,...e.ant]))];
function makeQ(prev){
  let e,k=0; do{ e=E[Math.floor(Math.random()*E.length)]; k++; }while(e.w===prev&&k<20);
  const types=[]; if(e.syn.length) types.push("syn"); if(e.ant.length) types.push("ant");
  const type=types[Math.floor(Math.random()*types.length)], valid=type==="syn"?e.syn:e.ant;
  const ans=valid[Math.floor(Math.random()*valid.length)], ban=banned(e.w);
  let pool=E.map(x=>x.w).filter(w=>!ban.has(w)&&w!==ans);
  const same=pool.filter(w=>POS[w]===e.pos); if(same.length>=3) pool=same;
  const d=A.shuffle(pool).slice(0,3);
  return {e,type,ans,valid,opts:A.shuffle([ans,...d])};
}
const best=()=>A.state.flags.synBest||0;
route(/^\/game\/synonym$/, ()=>{
  const v=view();
  v.innerHTML=`${A.backLink("/train","Luyện tập")}<section class="glass gm-end">${Fun.mascot("happy",110,"float")}
  <h1 class="display">Đồng nghĩa – trái nghĩa</h1><p>Chọn từ đồng nghĩa hoặc trái nghĩa với từ cho trước. ${T} giây, mỗi câu đúng được 1 điểm. Bấm 🔊 để nghe từ.</p>
  <p>Kỷ lục: ${best()}</p><div class="gm-row"><button class="btn primary" id="synGo">Bắt đầu</button></div></section>`;
  $("#synGo",v).onclick=()=>play(v);
});
function play(v){
  let score=0, left=T, locked=false, done=false, q=null, last="";
  function tick(){ if(done) return; left--; const b=$(".gm-bar i",v), t=$("#synT",v);
    if(b) b.style.transform=`scaleX(${Math.max(0,left/T)})`; if(t) t.textContent=left+"s";
    if(left<=0) end(); else A.later(tick,1000); }
  v.innerHTML=`${A.backLink("/train","Thoát")}<div class="gm-top"><div class="gm-stat"><small>Còn lại</small><span id="synT">${left}s</span></div>
  <div class="gm-stat" style="text-align:right"><small>Điểm</small><span id="synS">0</span></div></div>
  <div class="gm-bar"><i></i></div><div id="synQ"></div><div id="synFb"></div>`;
  function say(){ if(!done&&q) Speech.speak(q.e.w); }
  function round(){
    if(done) return; q=makeQ(last); last=q.e.w; locked=false;
    $("#synFb",v).innerHTML="";
    $("#synQ",v).innerHTML=`<section class="glass gm-end" style="margin-top:12px"><p style="font-weight:800;font-size:12px;letter-spacing:.06em;color:var(--accent)">${q.type==="syn"?"ĐỒNG NGHĨA":"TRÁI NGHĨA"}</p>
    <div class="big" style="font-size:36px;overflow-wrap:anywhere">${esc(q.e.w)}</div>
    <div class="gm-row"><button class="btn ghost" id="synPlay" aria-label="Nghe từ">🔊</button></div></section>
    <div class="gm-opts">${q.opts.map(o=>`<button class="gm-opt" data-w="${esc(o)}">${esc(o)}</button>`).join("")}</div>`;
    $("#synPlay",v).onclick=say;
    $$(".gm-opt",v).forEach(b=>b.onclick=()=>pick(b));
    A.later(say,300);
  }
  function pick(b){
    if(locked||done) return; locked=true;
    const ok=q.valid.includes(b.dataset.w), ans=q.ans;
    $$(".gm-opt",v).forEach(x=>{ x.disabled=true; if(x.dataset.w===b.dataset.w&&!ok) x.classList.add("bad"); if(x.dataset.w===ans) x.classList.add("good"); });
    if(ok){ score++; b.classList.add("good"); Fun.sfx&&Fun.sfx("right"); $("#synS",v).textContent=score; A.later(round,600); return; }
    Fun.sfx&&Fun.sfx("wrong");
    const rel=q.type==="syn"?"đồng nghĩa với":"trái nghĩa với";
    $("#synFb",v).innerHTML=`<div class="st-fb">Đáp án: <b>${esc(ans)}</b> ${rel} ${esc(q.e.w)}<br>${esc(q.e.w)}: ${esc(VI[q.e.w])}; ${esc(ans)}: ${esc(VI[ans]||"")}</div>`;
    A.later(round,2800);
  }
  function end(){
    if(done) return; done=true;
    const f2=A.state.flags, prev=f2.synBest||0, nb=score>prev; if(nb) f2.synBest=score;
    const xp=5+score; A.addXP(xp); A.save(); Fun.sfx&&Fun.sfx("level"); if(nb&&score>0) A.confetti&&A.confetti();
    v.innerHTML=`${A.backLink("/train","Luyện tập")}<section class="glass gm-end">${Fun.mascot(score>=10?"cheer":score>=5?"happy":"think",110,"float")}
    <div class="big">${score}</div><p>${nb&&score>0?"Kỷ lục mới!":"Kỷ lục: "+prev}</p><p>+${xp} XP</p>
    <div class="gm-row"><button class="btn primary" id="gmAgain">Chơi lại</button><a class="btn ghost" href="#/train">Xong</a></div></section>`;
    $("#gmAgain").onclick=()=>A.render();
  }
  round(); A.later(tick,1000);
}
window.__synData={E,VI,banned,makeQ,ALLW};
})();
