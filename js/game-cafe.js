/* Cacao English: "Quầy cà phê Cacao", route /game/cafe.
   Khách gọi món bằng tiếng Anh (TTS), người chơi chạm chọn đồ uống, cỡ, nóng/đá, yêu cầu thêm.
   Kỷ lục: state.flags.cafe = {A2:tip, B1:tip, B2:tip} */
(function(){
const A=window.App; if(!A||!A.route) return;
const {route,view,$,$$,esc}=A;

const SHIFT=6;
/* wait: số giây khách chịu chờ (tính sau khi nghe xong lần đầu); tip: tiền boa cơ bản */
const LV={
  A2:{vi:"Gọi món đơn giản",wait:45,tip:10},
  B1:{vi:"Khách đổi ý giữa chừng",wait:38,tip:15},
  B2:{vi:"Hai người gọi cùng lúc, nói vòng lịch sự",wait:34,tip:25}
};

/* ---------- thực đơn ---------- */
const DRINKS=[["lat","Latte"],["cap","Cappuccino"],["ame","Americano"],["moc","Mocha"],["fla","Flat white"],["cho","Chocolate"],["gre","Green tea"],["pea","Peach tea"],["mil","Milk tea"],["lem","Lemonade"]];
const SIZES=[["S","Small"],["M","Medium"],["L","Large"]];
const TEMPS=[["H","Hot"],["I","Iced"]];
/* [mã, nhãn, nhóm]: cùng nhóm thì chỉ chọn một */
const EXTRAS=[["ns","No sugar","sugar"],["ls","Less sugar","sugar"],["es","Extra sugar","sugar"],
  ["oat","Oat milk","milk"],["soy","Soy milk","milk"],["alm","Almond milk","milk"],
  ["li","Less ice","ice"],["ni","No ice","ice"],["shot","Extra shot"],["dec","Decaf"],
  ["cream","Whipped cream"],["van","Vanilla syrup"],["car","Caramel syrup"],["go","To go"]];

/* ---------- đơn gọi món: [câu nói, nghĩa, "món cỡ H|I yêu-cầu…", (món của người thứ hai)] ---------- */
const DATA={
A2:[
["Can I get a large iced latte with no sugar, please?","Cho mình một latte đá cỡ lớn, không đường nhé.","lat L I ns"],
["A small hot cappuccino, please.","Cho một cappuccino nóng cỡ nhỏ.","cap S H"],
["I'd like a medium hot chocolate with whipped cream, please.","Mình muốn một sô cô la nóng cỡ vừa, có kem tươi.","cho M H cream"],
["Could I have a large iced americano, please?","Cho mình một americano đá cỡ lớn được không?","ame L I"],
["One medium iced milk tea with less sugar, please.","Cho một trà sữa đá cỡ vừa, ít đường.","mil M I ls"],
["Hi! Can I get a small hot latte with oat milk?","Chào bạn! Cho mình một latte nóng cỡ nhỏ, dùng sữa yến mạch.","lat S H oat"],
["I'll have a large iced peach tea with less ice, please.","Mình lấy một trà đào đá cỡ lớn, ít đá nhé.","pea L I li"],
["A medium hot green tea to go, please.","Cho một trà xanh nóng cỡ vừa, mang đi.","gre M H go"],
["Can I have a small iced mocha with whipped cream?","Cho mình một mocha đá cỡ nhỏ, thêm kem tươi.","moc S I cream"],
["A large hot americano with an extra shot, please.","Cho một americano nóng cỡ lớn, thêm một shot.","ame L H shot"],
["I'd like a medium iced lemonade with no sugar.","Mình muốn một nước chanh đá cỡ vừa, không đường.","lem M I ns"],
["Could I get a small flat white with soy milk, please? Hot.","Cho mình một flat white cỡ nhỏ, sữa đậu nành. Loại nóng nhé.","fla S H soy"],
["One large iced chocolate, please.","Cho một sô cô la đá cỡ lớn.","cho L I"],
["Can I get a medium hot latte with vanilla syrup?","Cho mình một latte nóng cỡ vừa, thêm siro vani.","lat M H van"],
["A large iced milk tea with no ice, please.","Cho một trà sữa lạnh cỡ lớn, không bỏ đá.","mil L I ni"],
["I'll take a small hot cappuccino with extra sugar.","Mình lấy một cappuccino nóng cỡ nhỏ, thêm đường.","cap S H es"],
["Can I get a medium iced latte with caramel syrup to take away?","Cho mình một latte đá cỡ vừa, thêm siro caramel, mang đi nhé.","lat M I car go"],
["A small hot mocha with almond milk, please.","Cho một mocha nóng cỡ nhỏ, dùng sữa hạnh nhân.","moc S H alm"],
["Could I have a medium decaf americano? Hot, please.","Cho mình một americano decaf cỡ vừa, loại nóng.","ame M H dec"],
["I'd like a large iced green tea with less sugar and less ice.","Mình muốn một trà xanh đá cỡ lớn, ít đường và ít đá.","gre L I ls li"]
],
B1:[
["Can I get a small hot latte? Actually, make that a medium.","Cho mình latte nóng cỡ nhỏ. À thôi, đổi sang cỡ vừa nhé.","lat M H"],
["A large iced americano, please. Sorry, not iced. Make it hot.","Cho một americano đá cỡ lớn. Xin lỗi, không lấy đá, làm nóng nhé.","ame L H"],
["I'll have a medium hot cappuccino. Oh, and could you add an extra shot?","Mình lấy cappuccino nóng cỡ vừa. À, thêm giúp mình một shot nữa nhé?","cap M H shot"],
["Could I get a large iced mocha? Hmm, on second thought, I'll just have a latte, same size, still iced.","Cho mình mocha đá cỡ lớn. Ừm, nghĩ lại thì mình lấy latte thôi, vẫn cỡ đó, vẫn đá.","lat L I"],
["A medium iced milk tea with no sugar. Actually, a little is fine, so less sugar, please.","Cho trà sữa đá cỡ vừa, không đường. Mà thôi, có chút cũng được, ít đường nhé.","mil M I ls"],
["Small hot chocolate with whipped cream, please. No, wait, skip the cream.","Cho sô cô la nóng cỡ nhỏ có kem tươi. À không, khoan, bỏ kem đi.","cho S H"],
["Can I have a medium hot latte with soy milk? Oh, you're out of soy? Then oat milk is fine.","Cho mình latte nóng cỡ vừa với sữa đậu nành. Hết sữa đậu nành à? Vậy sữa yến mạch cũng được.","lat M H oat"],
["I'd like a large iced peach tea with less ice. And could you make it to go?","Mình muốn trà đào đá cỡ lớn, ít đá. Cho mình mang đi được không?","pea L I li go"],
["A large flat white, please, hot. Actually, that's too much coffee for me. Make it a small one.","Cho một flat white nóng cỡ lớn. Mà thôi, nhiều cà phê quá, đổi sang cỡ nhỏ nhé.","fla S H"],
["Could I get an iced lemonade, medium? Sorry, I meant large. And no sugar, please.","Cho mình nước chanh đá cỡ vừa. Xin lỗi, ý mình là cỡ lớn. Không đường nhé.","lem L I ns"],
["One small hot green tea. Hang on, it's so warm today. Can I have it iced instead?","Một trà xanh nóng cỡ nhỏ. Khoan đã, hôm nay nóng quá, đổi sang đá được không?","gre S I"],
["A medium hot americano. I didn't sleep well, so add a shot. No decaf today!","Cho americano nóng cỡ vừa. Đêm qua mình ngủ không ngon nên thêm một shot. Hôm nay không uống decaf đâu!","ame M H shot"],
["Can I get a large iced latte with vanilla? Actually, caramel instead of vanilla, please.","Cho mình latte đá cỡ lớn với vani. À, đổi vani thành caramel nhé.","lat L I car"],
["I'll have a small cappuccino, hot, with almond milk. And it's to stay, not to go.","Mình lấy cappuccino nóng cỡ nhỏ với sữa hạnh nhân. Mình uống tại quán, không mang đi.","cap S H alm"],
["A medium iced mocha, please. It's after five, so could you make it decaf?","Cho mocha đá cỡ vừa. Hơn năm giờ rồi, bạn làm loại decaf được không?","moc M I dec"],
["Large milk tea, iced, extra sugar. Oh no, my dentist would be upset. Just less sugar, then.","Trà sữa đá cỡ lớn, thêm đường. Ôi không, nha sĩ của mình sẽ giận mất. Vậy ít đường thôi.","mil L I ls"],
["Could I have a small iced americano with no ice? Sorry, that sounds odd, but my teeth are sensitive.","Cho mình americano lạnh cỡ nhỏ, không đá. Nghe hơi lạ, nhưng răng mình bị ê buốt.","ame S I ni"],
["A medium hot chocolate to go. Actually, I've got time, so I'll drink it here. With cream, please.","Một sô cô la nóng cỡ vừa mang đi. Mà mình còn thời gian nên uống ở đây luôn. Thêm kem nhé.","cho M H cream"],
["I was going to order a latte, but the flat white sounds nice. Medium, hot, with oat milk, please.","Mình định gọi latte, nhưng flat white nghe hấp dẫn hơn. Cỡ vừa, nóng, sữa yến mạch nhé.","fla M H oat"],
["Can I get a large peach tea? Iced, please. And instead of less sugar, make it no sugar at all.","Cho mình trà đào cỡ lớn, có đá. Thay vì ít đường thì đừng bỏ chút đường nào nhé.","pea L I ns"]
],
B2:[
["Could we possibly get a small hot latte for me, and a large iced peach tea for my friend?","Cho tụi mình một latte nóng cỡ nhỏ cho mình, và một trà đào đá cỡ lớn cho bạn mình nhé?","lat S H","pea L I"],
["I was wondering if I could have a medium hot americano. And she'd love a large iced mocha with whipped cream.","Không biết mình gọi được một americano nóng cỡ vừa không. Còn cô ấy thì muốn một mocha đá cỡ lớn có kem tươi.","ame M H","moc L I cream"],
["Would you mind making me a small flat white, hot? He'll have the same, but with oat milk.","Phiền bạn làm cho mình một flat white nóng cỡ nhỏ. Anh ấy lấy y hệt, nhưng dùng sữa yến mạch.","fla S H","fla S H oat"],
["If it's not too much trouble, we'd like two medium iced lemonades, one of them without sugar.","Nếu không phiền, tụi mình muốn hai nước chanh đá cỡ vừa, một ly không đường.","lem M I","lem M I ns"],
["Do you think you could do a large hot cappuccino for me? My colleague would like a green tea, hot as well, but a small one.","Bạn làm cho mình một cappuccino nóng cỡ lớn được không? Đồng nghiệp mình muốn trà xanh, cũng nóng, nhưng cỡ nhỏ.","cap L H","gre S H"],
["I don't suppose you have decaf? You do? Great, a medium hot decaf latte, then, and an iced milk tea, large, for him.","Chắc quán không có decaf nhỉ? Có à? Tuyệt quá, vậy cho một latte decaf nóng cỡ vừa, và một trà sữa đá cỡ lớn cho anh ấy.","lat M H dec","mil L I"],
["Could I trouble you for an iced chocolate, small? And my son would like a hot one, also small, with cream on top.","Phiền bạn cho mình một sô cô la đá cỡ nhỏ. Con trai mình muốn loại nóng, cũng cỡ nhỏ, có kem ở trên.","cho S I","cho S H cream"],
["We're in a bit of a hurry, so if you could pack these to go: a medium hot americano and a medium iced latte, please.","Tụi mình hơi vội nên bạn gói mang đi giúp: một americano nóng cỡ vừa và một latte đá cỡ vừa.","ame M H go","lat M I go"],
["I'd be grateful for a large iced green tea with less sugar. She can't have dairy, so a soy latte, medium and hot, for her.","Cho mình xin một trà xanh đá cỡ lớn, ít đường. Cô ấy không uống được sữa bò nên lấy latte đậu nành nóng cỡ vừa.","gre L I ls","lat M H soy"],
["Would it be possible to get a mocha, medium, hot? And whenever you're ready, a small iced americano with an extra shot for my boss.","Cho mình một mocha nóng cỡ vừa được không? Và lúc nào tiện, một americano đá cỡ nhỏ thêm shot cho sếp mình.","moc M H","ame S I shot"],
["May I have a large milk tea, iced, with less ice? My partner was hoping for a peach tea, same size, with no ice at all.","Cho mình trà sữa đá cỡ lớn, ít đá. Người yêu mình thì muốn trà đào cùng cỡ, hoàn toàn không đá.","mil L I li","pea L I ni"],
["I hate to be fussy, but could mine be a small cappuccino with almond milk, hot? Hers is just a plain medium flat white, hot too.","Mình không muốn khó tính đâu, nhưng ly của mình là cappuccino nóng cỡ nhỏ, sữa hạnh nhân nhé? Của cô ấy chỉ là flat white nóng cỡ vừa bình thường.","cap S H alm","fla M H"],
["Any chance of a large iced latte with vanilla syrup? And a caramel one for him, only his should be hot and medium.","Cho mình một latte đá cỡ lớn thêm siro vani được không? Thêm một latte caramel cho anh ấy, nhưng ly đó nóng, cỡ vừa.","lat L I van","lat M H car"],
["I was going to ask for two hot chocolates, but it's boiling out there, so could we have them cold? One large, one small.","Mình định gọi hai sô cô la nóng, nhưng ngoài trời nóng quá, làm lạnh giúp được không? Một ly lớn, một ly nhỏ.","cho L I","cho S I"],
["Would you be so kind as to make us a medium iced mocha and, for my mum, a small hot green tea? Actually, make her tea a medium.","Bạn làm giúp tụi mình một mocha đá cỡ vừa, và cho mẹ mình một trà xanh nóng cỡ nhỏ nhé? À, trà của mẹ đổi sang cỡ vừa.","moc M I","gre M H"],
["If you wouldn't mind, I'll have an americano, large and iced. My friend can't decide... okay, an iced lemonade, small, less sugar.","Nếu bạn không phiền, mình lấy americano đá cỡ lớn. Bạn mình chưa chọn được... rồi, một nước chanh cỡ nhỏ, có đá, ít đường.","ame L I","lem S I ls"],
["Could you sort us out with a small hot latte with extra sugar, and a large cappuccino, also hot, to take away for our driver?","Bạn làm giúp tụi mình một latte nóng cỡ nhỏ thêm đường, và một cappuccino nóng cỡ lớn mang đi cho bác tài nhé?","lat S H es","cap L H go"],
["I'm after a flat white, medium, iced if you can. He was thinking of a mocha, but no, he'll stick with a large hot americano.","Mình muốn một flat white cỡ vừa, làm đá được thì tốt. Anh ấy định gọi mocha, nhưng thôi, lấy americano nóng cỡ lớn.","fla M I","ame L H"],
["We'd really appreciate two medium milk teas, iced. Could one have less sugar and the other no sugar whatsoever?","Cho tụi mình xin hai trà sữa đá cỡ vừa. Một ly ít đường, ly kia tuyệt đối không đường được không?","mil M I ls","mil M I ns"],
["Sorry to bother you, but might we have a small peach tea, hot, and a large latte with oat milk and an extra shot, iced, please?","Xin lỗi đã làm phiền, cho tụi mình một trà đào nóng cỡ nhỏ, và một latte đá cỡ lớn, sữa yến mạch, thêm một shot.","pea S H","lat L I oat shot"]
]
};

/* ---------- helpers ---------- */
const sfx=n=>{ try{ window.Fun&&Fun.sfx&&Fun.sfx(n); }catch(e){} };
const buzz=p=>{ try{ window.Fun&&Fun.buzz&&Fun.buzz(p); }catch(e){} };
const mascot=(m,s,c)=>window.Fun&&Fun.mascot?Fun.mascot(m,s,c):"";
const speak=(t,slow)=>{ try{ if(window.Speech) return Speech.speak(t,slow?{slow:true}:{}); }catch(e){} return Promise.resolve(); };
const bests=()=>(A.state.flags&&A.state.flags.cafe)||{};
const best=l=>+bests()[l]||0;
const stars=n=>"★".repeat(n)+"☆".repeat(3-n);
const parse=spec=>{ const [d,s,t,...x]=spec.split(" "); return {d,s,t,x}; };
const key=c=>[c.d,c.s,c.t,...c.x.slice().sort()].join(" ");
const label=(list,id)=>(list.find(x=>x[0]===id)||[,id])[1];
const describe=c=>`${label(SIZES,c.s)} · ${label(TEMPS,c.t)} · ${label(DRINKS,c.d)}${c.x.length?" · "+c.x.map(i=>label(EXTRAS,i)).join(", "):""}`;
const FACES=["🧑","👩","👨","👵","🧔","👱","👩‍🦰","👨‍🦱"];

function css(){
  if(document.getElementById("cqCss")) return;
  const s=document.createElement("style"); s.id="cqCss"; s.textContent=`
.cq-wrap{max-width:620px;margin:0 auto;--cq-cacao:#6E412E;--cq-milk:#EBCFA6;--cq-cream:#FFF6EA}
.cq-counter{display:flex;align-items:center;gap:12px;padding:10px 14px;border-radius:var(--r-xl);border:1px solid var(--stroke);background:linear-gradient(180deg,color-mix(in oklab,#E9B98F 42%,var(--surface-hi)),var(--surface-lo));border-bottom:8px solid var(--cq-cacao)}
.cq-face{font-size:44px;line-height:1;flex:none}
.cq-say{flex:1;min-width:0;font-weight:700;font-size:15px;line-height:1.45;color:var(--ink);overflow-wrap:anywhere}
.cq-say .vi{display:block;font-weight:600;color:var(--ink2);margin-top:4px;font-size:14px}
.cq-bar{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:8px 0}
.cq-bar .btn{min-height:44px}
.cq-cups{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px}
.cq-cup{min-height:52px;padding:7px 10px;border-radius:var(--r-md);border:2px solid var(--stroke);background:var(--surface-hi);color:var(--ink);font:inherit;font-size:13px;line-height:1.35;text-align:left;cursor:pointer}
.cq-cup b{display:block;font-size:14px}
.cq-cup[aria-pressed="true"]{border-color:var(--accent);box-shadow:0 0 0 3px color-mix(in oklab,var(--accent) 30%,transparent)}
.cq-lab{font-size:11px;font-weight:700;color:var(--ink3);text-transform:uppercase;letter-spacing:.04em;margin:10px 0 5px}
.cq-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(98px,1fr));gap:6px}
.cq-grid.three{grid-template-columns:repeat(3,1fr)}
.cq-grid.two{grid-template-columns:repeat(2,1fr)}
.cq-chip{min-height:46px;min-width:44px;padding:6px 8px;border-radius:12px;border:2px solid #A9765A;border-bottom-width:4px;background:var(--surface-hi);color:var(--ink);font:inherit;font-weight:700;font-size:14px;line-height:1.2;cursor:pointer;touch-action:manipulation}
.cq-chip[aria-pressed="true"]{background:var(--cq-cacao);border-color:#4A2E22;color:var(--cq-cream)}
.cq-chip:disabled{cursor:default;opacity:.6}
.cq-chip[aria-pressed="true"]:disabled{opacity:.9}
.cq-serve{width:100%;min-height:52px;margin-top:12px}
.cq-fb{margin-top:10px;text-align:center;font-weight:700;font-size:14px;color:var(--ink2);line-height:1.45}
.cq-fb.good{color:#3F7A4E}.cq-fb.bad{color:#B5463A}
[data-theme="dark"] .cq-fb.good{color:#9ED0A8}
[data-theme="dark"] .cq-fb.bad{color:#FF9C8C}
.cq-ans{margin-top:8px;padding:9px 12px;border-radius:var(--r-md);background:color-mix(in oklab,var(--cq-milk) 30%,var(--surface-hi));color:var(--ink);font-size:14px;text-align:left}
.cq-levels{display:grid;gap:8px;margin:14px auto 0;max-width:380px}
.cq-levels .btn{min-height:56px;display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;text-align:left}
.cq-levels small{display:block;font-weight:600;opacity:.8}
.cq-miss{display:block;width:100%;min-height:44px;text-align:left;padding:9px 12px;border-radius:var(--r-md);border:1px solid var(--stroke);background:var(--surface-hi);color:var(--ink);font:inherit;font-size:14px;cursor:pointer}
.cq-miss span{display:block;color:var(--ink2)}`;
  document.head.appendChild(s);
}

/* ---------- màn hình ---------- */
let stopGame=null;
route(/^\/game\/cafe$/, ()=>{
  if(stopGame) stopGame();
  css(); menu(view());
});

function menu(v){
  v.innerHTML=`${A.backLink("/train","Luyện tập")}<section class="glass gm-end cq-wrap">${mascot("happy",110,"float")}
  <h1 class="display">Quầy cà phê Cacao</h1><p>Nghe khách gọi món rồi chọn đúng đồ uống, cỡ, nóng hay đá và yêu cầu thêm. Mỗi ca ${SHIFT} khách, làm đúng và nhanh thì được nhiều tip và sao.</p>
  <div class="cq-levels">${Object.keys(LV).map((l,i)=>`<button class="btn ${i?"ghost":"primary"}" data-lv="${l}"><span><b>${l}</b><small>${LV[l].vi}</small></span><span>Kỷ lục $${best(l)}</span></button>`).join("")}</div></section>`;
  $$("[data-lv]",v).forEach(b=>b.onclick=()=>play(v,b.dataset.lv));
}

function play(v,level){
  if(stopGame) stopGame();
  const gen=A._gen, hash=location.hash, cfg=LV[level];
  const queue=A.shuffle(DATA[level]).slice(0,SHIFT), faces=A.shuffle(FACES);
  let idx=0, tips=0, starSum=0, served=0, raf=0, last=0, stopped=false;
  /* trạng thái của lượt khách hiện tại */
  let turn=0, text="", vi="", want=[], cups=[], cur=0, left=0, running=false, done=true, tries=0, peeked=false;
  const missed=[];

  v.innerHTML=`<div class="cq-wrap">${A.backLink("/train","Thoát")}<div class="gm-top"><div class="gm-stat"><small>Tip</small><span id="cqTip">$0</span></div>
  <div class="gm-stat" style="text-align:center"><small>Khách</small><span id="cqN"></span></div>
  <div class="gm-stat" style="text-align:right"><small>Sao</small><span id="cqSt">★ 0</span></div></div>
  <div class="gm-bar" role="progressbar" aria-label="Độ kiên nhẫn của khách"><i id="cqT"></i></div><div id="cqQ"></div></div>`;
  const bar=$("#cqT",v);

  const gone=()=>A._gen!==gen||location.hash!==hash||!bar.isConnected;
  function cleanup(){
    if(stopped) return; stopped=true; if(raf) cancelAnimationFrame(raf); raf=0;
    removeEventListener("hashchange",onHash); if(stopGame===cleanup) stopGame=null;
  }
  const onHash=()=>{ if(location.hash!==hash) cleanup(); };
  /* dt bị chặn trên nên chuyển sang tab khác không làm khách bỏ đi */
  function frame(now){
    raf=0; if(stopped) return; if(gone()){ cleanup(); return; }
    const dt=document.hidden?0:Math.min(.1,Math.max(0,(now-(last||now))/1000)); last=now;
    if(running&&!done){
      left-=dt; bar.style.transform=`scaleX(${Math.max(0,left/cfg.wait).toFixed(3)})`;
      if(left<=0) finish(false,true);
    }
    raf=requestAnimationFrame(frame);
  }
  const startClock=t=>{ if(t===turn&&!done&&!stopped) running=true; };

  function hud(){ $("#cqTip",v).textContent="$"+tips; $("#cqSt",v).textContent="★ "+starSum; $("#cqN",v).textContent=(idx+1)+"/"+SHIFT; }

  function customer(){
    const [t,m,...specs]=queue[idx];
    text=t; vi=m; want=specs.map(parse); cups=want.map(()=>({d:"",s:"",t:"",x:[]}));
    cur=0; tries=0; peeked=false; done=false; running=false; left=cfg.wait; turn++;
    bar.style.transform="scaleX(1)"; hud();
    const two=want.length>1;
    const group=(title,list,field,cls)=>`<div class="cq-lab">${title}</div><div class="cq-grid ${cls||""}" role="group" aria-label="${title}">${list.map(([id,n])=>`<button type="button" class="cq-chip" data-f="${field}" data-v="${id}" aria-pressed="false">${n}</button>`).join("")}</div>`;
    $("#cqQ",v).innerHTML=`<div class="cq-counter"><span class="cq-face" aria-hidden="true">${faces[idx%faces.length]}${two?faces[(idx+3)%faces.length]:""}</span><div class="cq-say" id="cqSay" aria-live="polite">${two?"Hai khách đang gọi món, nghe nhé…":"Khách đang gọi món, nghe nhé…"}</div></div>
    <div class="cq-bar"><button class="btn primary" id="cqRe">🔊 Nghe lại</button><button class="btn ghost" id="cqSlow">🐢 Đọc chậm</button><button class="btn ghost" id="cqPeek">👀 Xem chữ</button></div>
    ${two?`<div class="cq-cups">${cups.map((_,i)=>`<button type="button" class="cq-cup" data-c="${i}"></button>`).join("")}</div>`:""}
    ${group("Đồ uống",DRINKS,"d")}${group("Cỡ ly",SIZES,"s","three")}${group("Nóng hay đá",TEMPS,"t","two")}${group("Yêu cầu thêm",EXTRAS,"x")}
    <button class="btn primary cq-serve" id="cqServe">Giao món</button><div class="cq-fb" id="cqF" aria-live="polite"></div>`;
    const my=turn;
    $("#cqRe",v).onclick=()=>speak(text);
    $("#cqSlow",v).onclick=()=>speak(text,true);
    $("#cqPeek",v).onclick=()=>{ if(done) return; peeked=true; $("#cqSay",v).textContent=text; $("#cqPeek",v).disabled=true; startClock(my); };
    $$("[data-c]",v).forEach(b=>b.onclick=()=>{ cur=+b.dataset.c; draw(); });
    $$("[data-f]",v).forEach(b=>b.onclick=()=>pick(b.dataset.f,b.dataset.v));
    $("#cqServe",v).onclick=serve;
    draw();
    /* đồng hồ chỉ chạy khi khách nói xong; hẹn giờ dự phòng nếu máy không báo kết thúc */
    A.later(()=>{ if(my!==turn||stopped||done) return; speak(text).then(()=>startClock(my)); },350);
    A.later(()=>startClock(my),14000);
  }

  function pick(f,val){
    if(done||stopped) return; const c=cups[cur];
    if(f==="x"){
      if(c.x.includes(val)) c.x=c.x.filter(i=>i!==val);
      else { const g=EXTRAS.find(e=>e[0]===val)[2]; c.x=c.x.filter(i=>!g||EXTRAS.find(e=>e[0]===i)[2]!==g).concat(val); }
    } else c[f]=val;
    sfx("tap"); buzz(8); startClock(turn); draw();
  }
  function draw(){
    const c=cups[cur];
    $$("[data-f]",v).forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.f==="x"?c.x.includes(b.dataset.v):c[b.dataset.f]===b.dataset.v)));
    $$("[data-c]",v).forEach(b=>{ const i=+b.dataset.c, k=cups[i];
      const parts=[k.s&&label(SIZES,k.s),k.t&&label(TEMPS,k.t),k.d&&label(DRINKS,k.d),...k.x.map(e=>label(EXTRAS,e))].filter(Boolean);
      b.setAttribute("aria-pressed",String(i===cur)); b.innerHTML=`<b>Ly ${i+1}</b>${esc(parts.join(" · ")||"Chưa chọn")}`; });
  }

  const feedback=(html,cls)=>{ const f=$("#cqF",v); f.className="cq-fb"+(cls?" "+cls:""); f.innerHTML=html; };
  function serve(){
    if(done||stopped) return;
    const empty=cups.findIndex(c=>!c.d||!c.s||!c.t);
    if(empty>=0){ cur=empty; draw(); feedback(`${cups.length>1?"Ly "+(empty+1)+": c":"C"}họn đủ đồ uống, cỡ ly và nóng hay đá đã nhé.`); return; }
    /* hai ly xếp theo thứ tự nào cũng được */
    const a=cups.map(key).sort().join("|"), b=want.map(key).sort().join("|");
    if(a===b){ finish(true); return; }
    tries++; sfx("wrong"); buzz([40,30,40]); startClock(turn);
    if(tries>=2){ finish(false); return; }
    feedback("Khách lắc đầu: chưa đúng món. Nghe lại rồi sửa nhé, còn 1 lần giao.","bad");
  }

  function finish(ok,timeout){
    if(done) return; done=true; running=false;
    let msg;
    if(ok){
      const frac=left/cfg.wait;
      const n=peeked||tries?1:frac>.5?3:frac>.2?2:1;
      let tip=cfg.tip+Math.round(cfg.tip*Math.max(0,frac)); if(peeked||tries) tip=Math.ceil(tip/2);
      tips+=tip; starSum+=n; served++; sfx("right"); buzz(12);
      msg=`${stars(n)} &nbsp;·&nbsp; Đúng món! Tip +$${tip}`;
    } else {
      if(timeout) sfx("wrong");
      msg=timeout?"Khách chờ lâu quá nên đi mất rồi.":"Vẫn chưa đúng món.";
    }
    if(!ok||tries||peeked) missed.push([text,vi,want]);
    hud(); feedback(msg,ok?"good":"bad");
    $("#cqSay",v).innerHTML=`${esc(text)}<span class="vi">${esc(vi)}</span>`;
    $$("[data-f],[data-c]",v).forEach(x=>x.disabled=true); $("#cqPeek",v).disabled=true;
    $("#cqF",v).insertAdjacentHTML("beforeend",`<div class="cq-ans">${want.map((c,i)=>`<div><b>${want.length>1?"Ly "+(i+1):"Món đúng"}:</b> ${esc(describe(c))}</div>`).join("")}</div>`);
    const btn=$("#cqServe",v); btn.textContent=idx+1<SHIFT?"Khách tiếp theo":"Xem kết quả ca";
    const shown=Date.now();   /* chạm đúp không được bỏ qua phần đáp án */
    btn.onclick=()=>{ if(stopped||gone()||Date.now()-shown<500) return; try{ Speech.stop(); }catch(e){} idx++; if(idx>=SHIFT) end(); else { customer(); window.scrollTo(0,0); } };
    $("#cqSay",v).scrollIntoView({block:"nearest"});
  }

  function end(){
    cleanup();
    const prev=best(level), nb=tips>prev;
    if(nb) A.state.flags.cafe={...bests(),[level]:tips};
    const xp=5+Math.min(35,starSum*2); A.addXP&&A.addXP(xp); A.save&&A.save(); sfx("level"); if(nb&&A.confetti) A.confetti();
    v.innerHTML=`${A.backLink("/train","Luyện tập")}<section class="glass gm-end cq-wrap">${mascot(served>=5?"cheer":served>=3?"happy":"think",110,"float")}
    <div class="big">$${tips}</div><p>${nb?"Kỷ lục mới!":"Kỷ lục "+level+": $"+prev}</p><p>Đúng ${served}/${SHIFT} khách · ★ ${starSum}/${SHIFT*3} · +${xp} XP</p>
    ${missed.length?`<h2 style="font-size:16px;margin:18px 0 8px;color:var(--ink)">Đơn nên nghe lại (${missed.length})</h2><div style="display:grid;gap:6px">${missed.map(([t,m],i)=>`<button type="button" class="cq-miss" data-m="${i}"><b>🔊 ${esc(t)}</b><span>${esc(m)}</span></button>`).join("")}</div>`:""}
    <div class="gm-row"><button class="btn primary" id="gmAgain">Ca mới</button><button class="btn ghost" id="cqLv">Đổi cấp độ</button><a class="btn ghost" href="#/train">Xong</a></div></section>`;
    $$("[data-m]",v).forEach(b=>b.onclick=()=>speak(missed[+b.dataset.m][0]));
    $("#gmAgain",v).onclick=()=>play(v,level);
    $("#cqLv",v).onclick=()=>menu(v);
    window.scrollTo(0,0);
  }

  stopGame=cleanup;
  addEventListener("hashchange",onHash);
  window.scrollTo(0,0);
  customer(); raf=requestAnimationFrame(frame);
}
window.__cafeData=DATA;
})();
