/* Cacao English: "Tháp từ vựng", route /game/tower.
   Cho từ gốc và câu khuyết, chọn đúng dạng từ để xếp thêm một tầng. Chọn sai 3 lần thì tháp đổ.
   Kỷ lục: state.flags.tower = {A2:số tầng, B1:số tầng, B2:số tầng}
   js/data-core-a.js, data-core-b.js (tải khi cần) chỉ dùng để hiện nghĩa của từ gốc. */
(function(){
const A=window.App; if(!A||!A.route) return;
const {route,view,$,$$,esc}=A;
const cur=(document.currentScript&&document.currentScript.src)||"";
const VER=(cur.match(/[?&]v=(\d+)/)||[])[1]||"";

const LIVES=3, BH=38; /* BH: chiều cao một tầng (px) */
const LV={A2:{vi:"Cơ bản"},B1:{vi:"Trung cấp"},B2:{vi:"Trung cao cấp"}};
/* [từ gốc, câu, đáp án, 3 dạng sai, nghĩa của đáp án] */
const Q={
A2:[
["create","She is very ___. She always has new ideas.","creative",["creation","creatively","create"],"sáng tạo"],
["care","Please be ___ with that glass. It breaks easily.","careful",["carefully","careless","care"],"cẩn thận"],
["care","He made a silly mistake because he was ___.","careless",["careful","carelessly","care"],"bất cẩn"],
["slow","The old man walked ___ up the stairs.","slowly",["slow","slowness","slows"],"một cách chậm rãi"],
["happy","Money cannot always buy ___.","happiness",["happy","happily","happier"],"hạnh phúc"],
["happy","The children played ___ in the garden all afternoon.","happily",["happy","happiness","happier"],"một cách vui vẻ"],
["teach","My English ___ is from Canada.","teacher",["teach","teaching","teaches"],"giáo viên"],
["drive","The bus ___ waited for us at the corner.","driver",["drive","driving","driven"],"tài xế"],
["act","Tom Lee is a famous ___. He has been in many films.","actor",["action","active","act"],"diễn viên"],
["friend","The hotel staff were very ___ and helpful.","friendly",["friend","friendship","friends"],"thân thiện"],
["use","This dictionary is very ___. I look up words in it every day.","useful",["useless","use","usefully"],"hữu ích"],
["use","This phone is ___ now. It is broken and nobody can fix it.","useless",["useful","use","uselessly"],"vô dụng"],
["happy","She was ___ with her test score, so she cried.","unhappy",["happiness","happily","unhappily"],"không vui"],
["health","Fruit and vegetables are very ___ food.","healthy",["health","healthily","unhealthily"],"lành mạnh, tốt cho sức khỏe"],
["decide","It was a hard ___, but I chose the red one.","decision",["decide","decisive","decidedly"],"quyết định"],
["invite","Thank you for the ___ to your wedding.","invitation",["invitingly","inviting","invited"],"lời mời"],
["inform","Can you give me some ___ about the course?","information",["inform","informative","informed"],"thông tin"],
["quick","We ate ___ and ran to the station.","quickly",["quick","quickness","quicker"],"một cách nhanh chóng"],
["beauty","What a ___ day! Let's go to the park.","beautiful",["beauty","beautifully","beautify"],"đẹp"],
["danger","It is ___ to swim in this river.","dangerous",["danger","dangerously","endanger"],"nguy hiểm"],
["sun","It was warm and ___, so we had a picnic.","sunny",["sun","sunshine","sunnily"],"có nắng"],
["visit","The museum gets many ___ every summer.","visitors",["visit","visiting","visited"],"khách tham quan"],
["possible","It is ___ to finish all this work in one hour. There is far too much.","impossible",["possibility","possibly","possible"],"không thể"],
["kind","Thank you for your ___. I will never forget your help.","kindness",["kind","kindly","unkind"],"lòng tốt"],
["comfort","This sofa is so ___ that I often fall asleep on it.","comfortable",["comfort","comfortably","uncomfortably"],"thoải mái"],
["sing","My favourite ___ has a beautiful voice.","singer",["sing","singing","sang"],"ca sĩ"],
["like","I ___ getting up early. I hate it.","dislike",["likeness","likely","unlikely"],"không thích"],
["music","Anna is very ___. She plays three instruments.","musical",["music","musician","musically"],"có năng khiếu âm nhạc"],
["move","Her parents' ___ to Da Nang surprised everyone.","move",["movable","moved","movingly"],"việc chuyển nhà"],
["easy","She passed the exam ___. It was no problem for her.","easily",["easy","ease","easier"],"một cách dễ dàng"]
],
B1:[
["develop","The ___ of the new app took six months.","development",["develop","developed","developmental"],"sự phát triển"],
["agree","After a long meeting, they finally reached an ___.","agreement",["agree","agreeable","agreeably"],"thỏa thuận"],
["improve","There has been a big ___ in your writing.","improvement",["improve","improved","improving"],"sự tiến bộ"],
["educate","Every child has the right to a good ___.","education",["educate","educational","educated"],"nền giáo dục"],
["pollute","Air ___ is a serious problem in big cities.","pollution",["pollute","pollutant","polluted"],"sự ô nhiễm"],
["able","She has the ___ to learn languages very fast.","ability",["able","ably","unable"],"khả năng"],
["active","My grandfather enjoys outdoor ___ such as fishing.","activities",["actively","actives","activate"],"các hoạt động"],
["polite","It is ___ to talk with your mouth full.","impolite",["politeness","politely","impolitely"],"bất lịch sự"],
["honest","I don't trust him because he is ___.","dishonest",["honesty","honestly","dishonestly"],"không trung thực"],
["appear","We were worried by the sudden ___ of our cat. We looked everywhere for it.","disappearance",["disappeared","disappear","apparent"],"sự biến mất"],
["success","The party was very ___. Everyone had a great time.","successful",["success","succeed","successfully"],"thành công"],
["success","He ___ fixed the computer, so now it works.","successfully",["successful","success","succeed"],"một cách thành công"],
["weak","Everyone has strengths and at least one ___.","weakness",["weak","weakly","weaken"],"điểm yếu"],
["hope","The doctors tried everything, but the situation was ___.","hopeless",["hopeful","hope","hopelessly"],"vô vọng"],
["pain","Don't worry, the injection is completely ___. You won't feel a thing.","painless",["painful","pain","painlessly"],"không đau"],
["wash","Is this jacket ___, or must it be dry-cleaned?","washable",["washer","washing","wash"],"giặt được"],
["employ","The factory is the biggest ___ in the town. It pays 900 workers.","employer",["employee","employment","employable"],"người sử dụng lao động"],
["invent","The telephone was a very important ___.","invention",["invent","inventive","inventor"],"phát minh"],
["compete","She won first prize in a singing ___.","competition",["compete","competitive","competitor"],"cuộc thi"],
["popular","The ___ of this game has grown quickly.","popularity",["popular","popularly","popularize"],"sự phổ biến"],
["luck","___, nobody was hurt in the accident.","Luckily",["Lucky","Luck","Luckier"],"may mắn thay"],
["fortunate","___, we missed the last train and had to walk home.","Unfortunately",["Unfortunate","Fortune","Misfortune"],"không may là"],
["excite","We felt a lot of ___ before the trip.","excitement",["excite","excited","exciting"],"sự phấn khích"],
["lock","I can't open the door. Can you ___ it for me?","unlock",["locker","unlocked","locking"],"mở khóa"],
["direct","The film's ___ won an award for her work.","director",["direction","directly","directive"],"đạo diễn"],
["dark","The room was in complete ___, so I couldn't see anything.","darkness",["darkest","darkly","darken"],"bóng tối"],
["nerve","I always feel ___ before an interview.","nervous",["nerve","nervously","nervousness"],"hồi hộp, lo lắng"],
["safe","For your own ___, please wear a helmet.","safety",["safe","safely","save"],"sự an toàn"],
["relax","A warm bath is very ___ after a long day.","relaxing",["relaxed","relaxation","relax"],"giúp thư giãn"],
["perform","The dancers gave a wonderful ___ last night.","performance",["perform","performer","performing"],"buổi biểu diễn"]
],
B2:[
["rely","Our old car isn't very ___. It often breaks down.","reliable",["reliably","reliance","rely"],"đáng tin cậy"],
["responsible","Parents have a ___ to look after their children.","responsibility",["responsible","response","responsive"],"trách nhiệm"],
["responsible","It was very ___ of him to leave the gas on.","irresponsible",["irresponsibly","responsibility","response"],"vô trách nhiệm"],
["effect","Exercise is an ___ way to reduce stress.","effective",["effect","effectively","effectiveness"],"hiệu quả"],
["efficient","The new system has greatly increased our ___.","efficiency",["efficient","efficiently","inefficient"],"hiệu suất"],
["achieve","Climbing that mountain was a remarkable ___.","achievement",["achieve","achievable","achiever"],"thành tựu"],
["aware","The campaign aims to raise ___ of mental health.","awareness",["aware","unaware","unawares"],"nhận thức"],
["rely","Some people worry about our growing ___ on smartphones.","reliance",["reliable","reliably","rely"],"sự phụ thuộc"],
["convenient","We booked online for the sake of ___.","convenience",["convenient","conveniently","inconvenient"],"sự tiện lợi"],
["vary","The shop sells a wide ___ of cheeses.","variety",["various","vary","variable"],"sự đa dạng"],
["create","The human mind has great powers of ___.","creativity",["creative","creatively","creator"],"óc sáng tạo"],
["like","It is very ___ to rain, so you can leave your umbrella at home.","unlikely",["likeness","dislike","likelihood"],"khó xảy ra"],
["mature","He is 30, but his behaviour is still very ___.","immature",["maturity","maturely","maturing"],"chưa chín chắn"],
["patient","After waiting two hours, she began to show signs of ___.","impatience",["impatient","impatiently","patiently"],"sự mất kiên nhẫn"],
["satisfy","The hotel apologised for the customer's ___ with the dirty room.","dissatisfaction",["satisfaction","dissatisfied","unsatisfying"],"sự không hài lòng"],
["predict","The weather here is so ___ that you never know what to wear.","unpredictable",["predictable","prediction","unpredictably"],"khó đoán"],
["value","Thank you for your advice. It has been ___ to me.","invaluable",["valueless","valuably","valuation"],"vô giá, cực kỳ quý"],
["economy","Buying a smaller car was more ___, as it used less fuel.","economical",["economic","economy","economically"],"tiết kiệm"],
["consider","It was very ___ of you to turn the music down while I was studying.","considerate",["considerable","considering","consideration"],"chu đáo, biết nghĩ cho người khác"],
["consider","The storm caused ___ damage to the roof.","considerable",["considerate","considerably","consider"],"đáng kể"],
["significant","Prices have risen ___ since last year.","significantly",["significant","significance","signify"],"một cách đáng kể"],
["apology","You should ___ to her for what you said.","apologise",["apology","apologetic","apologetically"],"xin lỗi"],
["strong","Regular practice will ___ your memory.","strengthen",["strength","strongly","strong"],"làm mạnh lên"],
["wide","The council plans to ___ the road to reduce traffic jams.","widen",["width","widely","wide"],"mở rộng"],
["commit","The job requires a serious ___ of time and energy.","commitment",["commit","committed","committing"],"sự cam kết, sự đầu tư công sức"],
["curious","Out of ___, I opened the mysterious box.","curiosity",["curious","curiously","incurious"],"sự tò mò"],
["resist","The new material is highly ___ to heat.","resistant",["resistance","resist","resistor"],"chịu được, kháng"],
["accurate","Please check that the figures are recorded ___.","accurately",["accurate","accuracy","inaccurate"],"một cách chính xác"],
["sustain","We need more ___ sources of energy that will not run out.","sustainable",["sustainably","sustainability","sustain"],"bền vững"],
["meaning","Without friends, his success felt empty and ___.","meaningless",["meaningful","meaningfully","meaning"],"vô nghĩa"]
]};

const rnd=(a,b)=>a+Math.random()*(b-a);
const sfx=n=>{ try{ window.Fun&&Fun.sfx&&Fun.sfx(n); }catch(e){} };
const buzz=p=>{ try{ window.Fun&&Fun.buzz&&Fun.buzz(p); }catch(e){} };
const mascot=(m,s,c)=>window.Fun&&Fun.mascot?Fun.mascot(m,s,c):"";
const speak=w=>{ try{ window.Speech&&Speech.speak(w,{}); }catch(e){} };
const bests=()=>(A.state.flags&&A.state.flags.tower)||{};
const best=l=>+bests()[l]||0;
const heart=on=>`<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 21l-8.3-8.1a5.3 5.3 0 0 1 8.3-6.6 5.3 5.3 0 0 1 8.3 6.6z" fill="${on?"#E4505A":"none"}" stroke="${on?"#E4505A":"currentColor"}" stroke-width="2" opacity="${on?1:.4}"/></svg>`;
const COLORS=["#8C4F3D","#B8654A","#A87422","#6F4A38","#9A6A4A","#5E7F6B","#7E5A78"];

/* ---------- từ vựng lõi (nghĩa của từ gốc) ---------- */
function loadOne(f){
  return new Promise(res=>{
    const s=document.createElement("script");
    s.src="js/"+f+(VER?"?v="+VER:""); s.async=false;
    s.onload=()=>res(); s.onerror=()=>{ s.remove(); res(); };
    document.head.appendChild(s);
  });
}
let loading=null;
function load(){
  const has=()=>["A1","A2","B1"].every(l=>(window.CORE_WORDS||[]).some(x=>x&&x.lv===l));
  if(has()||loading) return;
  loading=Promise.all(["data-core-a.js","data-core-b.js"].map(loadOne)).then(()=>{ loading=null; });
}
function rootVi(w){
  const x=(window.CORE_WORDS||[]).find(c=>c&&c.w===w&&c.vi);
  return x?String(x.vi).split(/[;(]/)[0].trim():"";
}

function css(){
  if(document.getElementById("twCss")) return;
  const s=document.createElement("style"); s.id="twCss"; s.textContent=`
.tw-wrap{max-width:620px;margin:0 auto}
.tw-hud{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px}
.tw-hearts{display:flex;gap:2px;min-width:72px;color:var(--ink)}
.tw-stage{position:relative;overflow:hidden;height:clamp(180px,32vh,300px);border-radius:var(--r-xl);border:1px solid var(--stroke);box-shadow:var(--shadow);background:linear-gradient(180deg,#F8ECD8,#E6C6A0)}
[data-theme="dark"] .tw-stage{background:linear-gradient(180deg,#2B1D17,#56392A)}
.tw-world{position:absolute;inset:0;transition:transform .5s ease}
.tw-ground{position:absolute;left:-10px;right:-10px;bottom:0;height:22px;background:#6B4433;border-top:5px solid #7F9A5E}
.tw-tower{position:absolute;left:0;right:0;bottom:22px;top:0;transform-origin:50% 100%}
.tw-block{position:absolute;left:50%;width:min(190px,62%);height:${BH-2}px;margin-left:calc(min(190px,62%) / -2);border-radius:9px;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:15px;color:#FFF9F0;box-shadow:inset 0 -5px 0 rgba(0,0,0,.16),inset 0 4px 0 rgba(255,255,255,.16);white-space:nowrap;animation:twDrop .45s cubic-bezier(.3,1.4,.6,1) both}
.tw-tower.wob{animation:twWob .7s ease-in-out}
.tw-tower.fall .tw-block{transition:transform .9s cubic-bezier(.5,0,.9,.6),opacity .9s .3s;opacity:0}
.tw-card{margin:10px 0;padding:12px 14px;border-radius:var(--r-md);border:1px solid var(--stroke);background:var(--surface-hi);text-align:center;color:var(--ink)}
.tw-card small{display:block;color:var(--ink2);font-size:13px;margin-bottom:4px}
.tw-card p{margin:0;font-size:17px;font-weight:700;line-height:1.45}
.tw-gap{color:#A0522D;border-bottom:2px solid currentColor;padding:0 4px}
[data-theme="dark"] .tw-gap{color:#F0B48C}
.tw-opts{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.tw-opt{min-height:56px;padding:8px;border:0;border-radius:14px;background:#8C5A43;color:#FFF9F0;font:inherit;font-weight:800;font-size:16px;cursor:pointer;touch-action:manipulation;overflow-wrap:anywhere;box-shadow:0 4px 0 #5A3628}
.tw-opt:active{transform:translateY(2px);box-shadow:0 2px 0 #5A3628}
.tw-opt:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
.tw-opt.good{background:#4C8A5B;box-shadow:0 4px 0 #2F5A3A}
.tw-opt.bad{background:#B5463A;box-shadow:0 4px 0 #7A2D25;opacity:.75}
.tw-opt:disabled{cursor:default}
.tw-msg{min-height:44px;display:flex;align-items:center;justify-content:center;text-align:center;font-weight:700;font-size:14px;line-height:1.35;color:var(--ink2);margin-top:8px}
.tw-levels{display:grid;gap:8px;margin:14px auto 0;max-width:360px}
.tw-levels .btn{min-height:52px;justify-content:space-between;display:flex;align-items:center;gap:10px;width:100%}
.tw-row{padding:9px 12px;border-radius:var(--r-md);border:1px solid var(--stroke);background:var(--surface-hi);color:var(--ink);font-size:14px;text-align:left;line-height:1.45}
.tw-row span{display:block;color:var(--ink2)}
@keyframes twDrop{from{transform:translateY(-140px);opacity:0}to{transform:none;opacity:1}}
@keyframes twWob{15%{transform:rotate(4deg)}35%{transform:rotate(-3.5deg)}55%{transform:rotate(2.5deg)}75%{transform:rotate(-1.5deg)}}
@media (prefers-reduced-motion:reduce){.tw-block,.tw-tower.wob{animation:none}.tw-world,.tw-tower.fall .tw-block{transition:none}}`;
  document.head.appendChild(s);
}

/* ---------- màn hình ---------- */
route(/^\/game\/tower$/, ()=>{ css(); load(); menu(view()); });

function menu(v){
  v.innerHTML=`${A.backLink("/train","Luyện tập")}<section class="glass gm-end tw-wrap">${mascot("happy",110,"float")}
  <h1 class="display">Tháp từ vựng</h1><p>Chọn đúng dạng của từ gốc để xếp thêm một tầng tháp. Chọn sai thì tháp lắc, lắc ${LIVES} lần là đổ.</p>
  <div class="tw-levels">${Object.keys(LV).map((l,i)=>`<button class="btn ${i?"ghost":"primary"}" data-lv="${l}"><b>${l} · ${LV[l].vi}</b><span>Cao nhất ${best(l)} tầng</span></button>`).join("")}</div></section>`;
  $$("[data-lv]",v).forEach(b=>b.onclick=()=>play(v,b.dataset.lv));
}

function play(v,level){
  const gen=A._gen, items=A.shuffle(Q[level].slice()), total=items.length;
  v.innerHTML=`<div class="tw-wrap">${A.backLink("/train","Thoát")}<div class="tw-hud"><div class="tw-hearts" id="twH" role="img"></div>
  <div class="gm-stat" style="text-align:center"><small>Cấp</small><span>${level}</span></div>
  <div class="gm-stat" style="text-align:center"><small>Kỷ lục</small><span id="twB">${best(level)}</span></div>
  <div class="gm-stat" style="text-align:right;min-width:56px"><small>Tầng</small><span id="twN">0</span></div></div>
  <div class="tw-stage" id="twStage" aria-hidden="true"><div class="tw-world" id="twW"><div class="tw-ground"></div><div class="tw-tower" id="twT"></div></div></div>
  <div class="tw-card"><small id="twRoot"></small><p id="twQ" lang="en"></p></div>
  <div class="tw-opts" id="twO"></div><div class="tw-msg" id="twM" aria-live="polite"></div></div>`;
  const stage=$("#twStage",v), world=$("#twW",v), tower=$("#twT",v), msg=$("#twM",v), opts=$("#twO",v);
  let r=0, floors=0, lives=LIVES, locked=false;
  const missed=new Map();
  const alive=()=>A._gen===gen&&stage.isConnected;

  function hud(){
    $("#twN",v).textContent=floors;
    const h=$("#twH",v); h.innerHTML=[0,1,2].map(i=>heart(i<lives)).join(""); h.setAttribute("aria-label",`Còn ${lives} lần lắc`);
  }
  /* máy quay nâng lên để đỉnh tháp luôn nằm trong khung */
  function pan(){ world.style.transform=`translateY(${Math.max(0,22+floors*BH-stage.clientHeight*.6)}px)`; }
  const sentence=(it,fill)=>esc(it[1]).replace("___",`<span class="tw-gap">${fill?esc(fill):"&nbsp;?&nbsp;"}</span>`);

  function round(){
    const it=items[r], root=it[0], vi=rootVi(root);
    locked=false; msg.textContent="Chọn dạng từ đúng";
    $("#twRoot",v).textContent=`Từ gốc: ${root}${vi?" ("+vi+")":""}`;
    $("#twQ",v).innerHTML=sentence(it);
    opts.innerHTML=A.shuffle([it[2],...it[3]]).map(w=>`<button type="button" class="tw-opt" data-w="${esc(w)}">${esc(w)}</button>`).join("");
    $$(".tw-opt",opts).forEach(b=>b.onclick=()=>pick(b,it));
  }

  function pick(b,it){
    if(locked||b.disabled||!alive()) return;
    if(b.dataset.w===it[2]){
      locked=true; floors++; b.classList.add("good"); $$(".tw-opt",opts).forEach(x=>x.disabled=true);
      const d=document.createElement("div"); d.className="tw-block"; d.textContent=it[2];
      d.style.cssText=`bottom:${(floors-1)*BH}px;background:${COLORS[floors%COLORS.length]};translate:${rnd(-9,9).toFixed(0)}px 0`;
      tower.appendChild(d); pan(); hud(); sfx(floors%5===0?"combo":"right"); buzz(12);
      $("#twQ",v).innerHTML=sentence(it,it[2]);
      msg.innerHTML=`${esc(it[2])} = ${esc(it[4])}`; speak(it[2]);
      A.later(next,1500);
    } else {
      b.classList.add("bad"); b.disabled=true; lives--; missed.set(it[1],it); hud(); sfx("wrong"); buzz([40,30,40]);
      tower.classList.remove("wob"); void tower.offsetWidth; tower.classList.add("wob");
      if(lives>0){ msg.textContent=`Chưa đúng, tháp đang lắc! Còn ${lives} lần.`; return; }
      locked=true; $$(".tw-opt",opts).forEach(x=>{ x.disabled=true; if(x.dataset.w===it[2]) x.classList.add("good"); });
      msg.innerHTML=`Tháp đổ rồi! Đáp án: ${esc(it[2])} = ${esc(it[4])}`;
      A.later(()=>{
        if(!alive()) return;
        tower.classList.remove("wob"); tower.classList.add("fall");
        $$(".tw-block",tower).forEach((d,i)=>{ d.style.animation="none"; void d.offsetWidth; d.style.transform=`translate(${rnd(-160,160).toFixed(0)}px,${i*BH}px) rotate(${rnd(-90,90).toFixed(0)}deg)`; });
        world.style.transform="none";
      },600);
      A.later(end,2600);
    }
  }
  function next(){ if(!alive()) return; if(r+1>=total) end(); else { r++; round(); } }

  function end(){
    if(!alive()) return;
    const prev=best(level), nb=floors>prev;
    if(nb){ A.state.flags=A.state.flags||{}; A.state.flags.tower={...bests(),[level]:floors}; }
    const xp=5+Math.min(35,floors*2); A.addXP&&A.addXP(xp); A.save&&A.save(); sfx("level"); if(nb&&A.confetti) A.confetti();
    const list=[...missed.values()], full=floors>=total;
    v.innerHTML=`${A.backLink("/train","Luyện tập")}<section class="glass gm-end tw-wrap">${mascot(floors>=15?"cheer":floors>=7?"happy":"think",110,"float")}
    <div class="big">${floors} tầng</div><p>${full?"Xây xong cả tòa tháp!":lives<=0?"Tháp đã đổ.":""} ${nb?"Kỷ lục mới!":"Kỷ lục "+level+": "+prev+" tầng"}</p><p>+${xp} XP</p>
    ${list.length?`<h2 style="font-size:16px;margin:18px 0 8px;color:var(--ink)">Câu cần xem lại (${list.length})</h2>
    <div style="display:grid;gap:6px">${list.map(it=>`<div class="tw-row"><b lang="en">${sentence(it,it[2])}</b><span>${esc(it[2])} = ${esc(it[4])}</span></div>`).join("")}</div>`:""}
    <div class="gm-row"><button class="btn primary" id="gmAgain">Chơi lại</button><button class="btn ghost" id="twLv">Đổi cấp độ</button><a class="btn ghost" href="#/train">Xong</a></div></section>`;
    $("#gmAgain",v).onclick=()=>play(v,level);
    $("#twLv",v).onclick=()=>menu(v);
    window.scrollTo(0,0);
  }

  window.scrollTo(0,0);
  hud(); round();
}
})();
