/* Cacao English: "Đoán từ qua emoji", route #/game/emojiword
   Nhìn 1–3 emoji rồi chạm các ô chữ cái để ghép thành từ tiếng Anh. Mỗi từ có thêm 3 chữ cái gây nhiễu.
   10 từ một lượt. Kỷ lục: state.flags.emojiwordBest = {A2:điểm, B1:điểm, B2:điểm} */
(function(){
const A=window.App; if(!A||!A.route) return;
const {route,view,$,$$,esc}=A;
const ROUNDS=10, FULL=100, HINT=20, MISS=30, FLOOR=10, TRIES=2, DECOYS=3;

/* mỗi dòng: từ|emoji|nghĩa tiếng Việt. Từ chỉ gồm chữ thường a–z, viết liền. */
const RAW={
A2:`sunglasses|☀️🕶️|kính râm
breakfast|🌅🍳|bữa sáng
apple|🍎|quả táo
banana|🍌|quả chuối
elephant|🐘|con voi
rainbow|🌈|cầu vồng
birthday|👶🎂|sinh nhật
football|🦶⚽|bóng đá
basketball|🧺🏀|bóng rổ
snowman|⛄|người tuyết
toothbrush|🦷🪥|bàn chải đánh răng
bedroom|🛏️🚪|phòng ngủ
bathroom|🛁🚽|phòng tắm
cupcake|🧁|bánh nướng nhỏ
sunflower|☀️🌼|hoa hướng dương
butterfly|🦋|con bướm
watermelon|🍉|quả dưa hấu
pineapple|🍍|quả dứa
strawberry|🍓|quả dâu tây
carrot|🥕|củ cà rốt
giraffe|🦒|con hươu cao cổ
penguin|🐧|chim cánh cụt
monkey|🐒|con khỉ
rabbit|🐇|con thỏ
bicycle|🚲|xe đạp
airport|🛫🛄|sân bay
umbrella|☂️|cái ô, cái dù
hospital|🏥|bệnh viện
pizza|🍕|bánh pizza
guitar|🎸|đàn ghi-ta
swim|🏊|bơi
sleep|😴💤|ngủ
dance|💃🕺|nhảy múa
cry|😢💧|khóc
starfish|⭐🐟|con sao biển
keyboard|⌨️|bàn phím
moonlight|🌕💡|ánh trăng
lipstick|💄|son môi
cheese|🧀|phô mai
school|🏫|trường học`,

B1:`firefighter|🔥🚒🧑|lính cứu hỏa
lighthouse|💡🏠🌊|hải đăng
newspaper|🆕📄|tờ báo
raincoat|🌧️🧥|áo mưa
waterfall|💧⬇️|thác nước
earthquake|🌍📳|động đất
volcano|🌋|núi lửa
backpack|🔙🎒|ba lô
suitcase|🧳|va li
battery|🔋|pin
passport|🛂📘|hộ chiếu
honeymoon|🍯🌙|tuần trăng mật
popcorn|💥🌽|bỏng ngô
pancake|🍳🎂|bánh kếp
seafood|🌊🍽️|hải sản
handshake|🤝|cái bắt tay
haircut|💇✂️|việc cắt tóc
eyebrow|👁️🤨|lông mày
fingerprint|☝️🖨️|dấu vân tay
swordfish|🗡️🐟|cá kiếm
honeybee|🍯🐝|ong mật
goldfish|🥇🐟|cá vàng
wheelchair|🛞🪑|xe lăn
skateboard|🛹|ván trượt
snowboard|🏂|ván trượt tuyết
thunderstorm|⛈️|cơn dông
dinosaur|🦕🦖|khủng long
astronaut|🧑🚀🌌|phi hành gia
octopus|🐙|con bạch tuộc
scissors|✂️|cái kéo
microphone|🎤|micrô
ambulance|🚑|xe cứu thương
helicopter|🚁|máy bay trực thăng
telescope|🔭|kính thiên văn
whisper|🤫👂|thì thầm
celebrate|🎉🥂|ăn mừng
climb|🧗|leo trèo
deliver|📦🚚|giao hàng
wedding|👰🤵💒|đám cưới
camping|🏕️|đi cắm trại`,

B2:`microscope|🔬|kính hiển vi
stethoscope|🩺|ống nghe khám bệnh
thermometer|🌡️|nhiệt kế
compass|🧭|la bàn
hourglass|⏳|đồng hồ cát
skyscraper|🏙️☁️|tòa nhà chọc trời
scarecrow|😱🐦🌾|bù nhìn
hedgehog|🦔|con nhím
chameleon|🦎🎨|tắc kè hoa
flamingo|🦩|chim hồng hạc
peacock|🦚|con công
broccoli|🥦|bông cải xanh
mushroom|🍄|cây nấm
avocado|🥑|quả bơ
croissant|🥐|bánh sừng bò
chopsticks|🥢|đôi đũa
parachute|🪂|cái dù nhảy
boomerang|🪃|bu-mê-răng
magnet|🧲|nam châm
ladder|🪜|cái thang
anchor|⚓|mỏ neo
satellite|🛰️|vệ tinh
windmill|🌬️🏭🌷|cối xay gió
sandcastle|🏖️🏰|lâu đài cát
brainstorm|🧠⛈️|động não tìm ý tưởng
deadline|💀📅|hạn chót
bookworm|📚🐛|mọt sách
nightmare|🌙😱🛌|ác mộng
masterpiece|👑🖼️|kiệt tác
heartbreak|💔|nỗi đau lòng
bulldozer|🐂😴🚜|xe ủi đất
pickpocket|🥷👖👛|kẻ móc túi
shipwreck|🚢💥🌊|vụ đắm tàu
hibernate|🐻❄️💤|ngủ đông
evaporate|💧☀️💨|bay hơi
recycle|♻️|tái chế
juggle|🤹|tung hứng
meditate|🧘|thiền
negotiate|🗣️💰🤝|thương lượng
inheritance|👴📜💰|tài sản thừa kế`
};

const DATA={};
for(const l in RAW) DATA[l]=RAW[l].split("\n").map(r=>{ const [w,emo,vi]=r.split("|"); return {w,emo,vi}; });
const LV={A2:["A1–A2","Đồ vật, con vật quen thuộc"],B1:["B1","Từ ghép và hoạt động"],B2:["B2","Từ khó, từ ít gặp"]};

const mascot=(n,s,c)=>window.Fun&&Fun.mascot?Fun.mascot(n,s,c):"";
const sfx=n=>{ try{ window.Fun&&Fun.sfx&&Fun.sfx(n); }catch(e){} };
const buzz=p=>{ try{ window.Fun&&Fun.buzz&&Fun.buzz(p); }catch(e){} };
const speak=(t,slow)=>{ try{ if(window.Speech) Speech.speak(t,slow?{slow:true}:{}); }catch(e){} };
const hush=()=>{ try{ window.Speech&&Speech.stop&&Speech.stop(); }catch(e){} };
const bests=()=>(A.state.flags&&A.state.flags.emojiwordBest)||{};
const best=l=>+bests()[l]||0;

function css(){
  if(document.getElementById("ewCss")) return;
  const s=document.createElement("style"); s.id="ewCss"; s.textContent=`
.ew-wrap{max-width:560px;margin:0 auto}
.ew-wrap .btn{min-height:44px}
.ew-card{margin:10px 0;padding:18px 8px;border-radius:var(--r-xl);border:1px solid var(--stroke);border-bottom:8px solid #6E412E;background:linear-gradient(180deg,#FFF6EA,#EBCFA6);color:#4A2E22;text-align:center;font-size:clamp(46px,15vw,68px);line-height:1.25}
[data-theme="dark"] .ew-card{background:linear-gradient(180deg,#46342A,#33251E);color:#F6E4D1}
.ew-slots{display:flex;flex-wrap:wrap;justify-content:center;gap:5px}
.ew-slot{width:34px;height:44px;padding:0;border:0;border-radius:9px;border-bottom:4px solid #8C5A43;background:var(--surface-hi);color:var(--ink);font:inherit;font-size:21px;font-weight:800;text-transform:uppercase;touch-action:manipulation}
.ew-slot.lock{background:#A8743C;color:#FFF9F0}
.ew-slots.good .ew-slot{background:#DCEBD2;color:#20401F;border-color:#4F7A4A}
.ew-slots.bad .ew-slot{background:#F4D5CD;color:#6A2318;border-color:#A6493A}
.ew-bank{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-top:14px}
.ew-tile{width:48px;height:48px;border-radius:12px;border:0;border-bottom:4px solid rgba(0,0,0,.3);background:#8C5A43;color:#FFF9F0;font:inherit;font-size:22px;font-weight:800;text-transform:uppercase;cursor:pointer;touch-action:manipulation}
.ew-tile:active{transform:translateY(2px)}
.ew-tile:focus-visible,.ew-slot:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
.ew-tile:disabled{opacity:.22;cursor:default}
.ew-acts{display:flex;gap:8px;margin-top:12px}
.ew-acts .btn{flex:1;min-width:0;justify-content:center}
.ew-fb{margin-top:10px;text-align:center;font-weight:700;font-size:15px;color:var(--ink2);min-height:24px}
.ew-why{margin-top:6px;padding:11px 13px;border-radius:var(--r-md);border:1px solid var(--stroke);background:var(--surface-hi);color:var(--ink);font-size:16px;line-height:1.5}
.ew-why b{display:block;font-size:22px;overflow-wrap:anywhere}
.ew-audio{display:flex;gap:8px;justify-content:center;margin-top:8px}
#ewNext{width:100%;min-height:50px;margin-top:8px;scroll-margin-bottom:110px}
.ew-levels{display:grid;gap:8px;margin:14px auto 0;max-width:380px}
.ew-levels .btn{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;min-height:56px;text-align:left}
.ew-levels small{display:block;font-weight:600;opacity:.8}
.ew-res{display:block;width:100%;text-align:left;padding:9px 12px;border-radius:12px;border:1px solid var(--stroke);background:var(--surface-hi);color:var(--ink);font:inherit;font-size:14px;line-height:1.45;cursor:pointer;overflow-wrap:anywhere}
.ew-res span{display:block;color:var(--ink2)}`;
  document.head.appendChild(s);
}

let stopGame=null;
route(/^\/game\/emojiword$/, ()=>{ if(stopGame) stopGame(); css(); menu(view()); });

function menu(v){
  v.innerHTML=`<div class="ew-wrap">${A.backLink("/train","Luyện tập")}<section class="glass gm-end">${mascot("happy",110,"float")}
  <h1 class="display">Đoán từ qua emoji</h1><p>Nhìn emoji, đoán từ tiếng Anh rồi chạm từng chữ cái để ghép. Coi chừng ${DECOYS} chữ cái thừa! Mỗi lượt ${ROUNDS} từ, mỗi từ tối đa ${FULL} điểm. Gợi ý trừ ${HINT} điểm, ghép sai trừ ${MISS} điểm.</p>
  <div class="ew-levels">${Object.keys(LV).map((l,i)=>`<button class="btn ${i?"ghost":"primary"}" data-lv="${l}"><span><b>${LV[l][0]}</b><small>${LV[l][1]}</small></span><span>Kỷ lục ${best(l)}</span></button>`).join("")}</div></section></div>`;
  $$("[data-lv]",v).forEach(b=>b.onclick=()=>{ sfx("tap"); play(v,b.dataset.lv); });
}

const seen=new Set();   /* tránh lặp từ giữa các lượt trong cùng phiên */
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

  v.innerHTML=`<div class="ew-wrap">${A.backLink("/train","Thoát")}<div class="gm-top"><div class="gm-stat"><small>Điểm</small><span id="ewS">0</span></div>
  <div class="gm-stat" style="text-align:center"><small>Cấp độ</small><span>${LV[level][0]}</span></div>
  <div class="gm-stat" style="text-align:right"><small>Từ</small><span id="ewN"></span></div></div>
  <div class="gm-bar" aria-hidden="true"><i id="ewBar"></i></div>
  <div class="ew-card" id="ewCard" role="img"></div>
  <div class="ew-slots" id="ewLine" lang="en" aria-live="polite"></div>
  <div class="ew-bank" id="ewBank" lang="en"></div>
  <div class="ew-acts" id="ewActs"><button type="button" class="btn ghost" id="ewHint">💡 Gợi ý −${HINT}</button><button type="button" class="btn primary" id="ewCheck">Kiểm tra</button></div>
  <div class="ew-fb" id="ewF" aria-live="polite"></div></div>`;
  const line=$("#ewLine",v), bank=$("#ewBank",v), fb=$("#ewF",v);

  const gone=()=>A._gen!==gen||location.hash!==hash||!line.isConnected;
  function cleanup(){
    if(stopped) return; stopped=true;
    removeEventListener("hashchange",onHash); removeEventListener("keydown",onKey);
    if(stopGame===cleanup) stopGame=null;
  }
  const onHash=()=>{ if(location.hash!==hash){ cleanup(); hush(); } };

  function draw(){
    line.innerHTML=q.w.split("").map((_,i)=>{ const id=picked[i]; return `<button type="button" class="ew-slot${i<locks?" lock":""}" data-i="${i}" ${over||i<locks||id===undefined?"disabled":""} aria-label="${id===undefined?"Ô trống":tiles[id]}">${id===undefined?"":tiles[id]}</button>`; }).join("");
    $$(".ew-tile",bank).forEach(b=>b.disabled=over||picked.includes(+b.dataset.t));
    $$(".ew-slot",line).forEach(b=>b.onclick=()=>{ if(over||stopped) return; picked.splice(+b.dataset.i,1); clear(); sfx("tap"); draw(); });
    $("#ewCheck",v).disabled=over||picked.length!==q.w.length;
    $("#ewHint",v).disabled=over;
  }
  const clear=()=>{ fb.textContent=""; line.classList.remove("bad"); };

  function next(){
    q=queue[n]; n++; turn++; seen.add(q);
    const extra=A.shuffle("abcdefghijklmnoprstuvwy".split("").filter(c=>!q.w.includes(c))).slice(0,DECOYS);
    tiles=A.shuffle(q.w.split("").concat(extra));
    picked=[]; locks=0; hints=0; misses=0; over=false;
    $("#ewN",v).textContent=n+"/"+ROUNDS; $("#ewBar",v).style.transform=`scaleX(${n/ROUNDS})`;
    const card=$("#ewCard",v); card.textContent=q.emo; card.setAttribute("aria-label","Emoji gợi ý: "+q.emo);
    bank.innerHTML=tiles.map((c,i)=>`<button type="button" class="ew-tile" data-t="${i}">${c}</button>`).join("");
    $$(".ew-tile",bank).forEach(b=>b.onclick=()=>pick(+b.dataset.t));
    line.className="ew-slots"; fb.innerHTML=""; $("#ewActs",v).style.display="";
    draw();
  }

  function pick(id){
    if(over||stopped||gone()||picked.includes(id)||picked.length>=q.w.length) return;
    picked.push(id); clear(); sfx("tap"); draw();
  }

  /* số chữ cái đúng liên tiếp tính từ đầu từ */
  const prefix=()=>{ let i=0; while(i<picked.length&&tiles[picked[i]]===q.w[i]) i++; return i; };

  function hint(){
    if(over||stopped||gone()) return;
    const k=prefix(); picked=picked.slice(0,k);
    picked.push(tiles.findIndex((c,i)=>c===q.w[k]&&!picked.includes(i)));
    locks=picked.length; hints++; hintsAll++; line.classList.remove("bad"); sfx("tap");
    /* gợi ý đến hết từ thì không được điểm */
    if(picked.length===q.w.length) finish(false);
    else { fb.textContent="Đã mở thêm một chữ cái."; draw(); }
  }

  function check(){
    if(over||stopped||gone()||picked.length!==q.w.length) return;
    if(prefix()===q.w.length){ finish(true); return; }
    misses++; buzz([40,30,40]); sfx("wrong");
    if(misses>=TRIES){ finish(false); return; }
    const k=prefix();
    line.classList.add("bad");
    fb.textContent=`Chưa đúng. ${k?`${k} chữ đầu đã đúng.`:"Sai ngay từ chữ đầu."} Chạm một ô để gỡ ra, còn 1 lần thử.`;
  }

  function finish(ok){
    over=true; const my=turn;
    const gain=ok?Math.max(FLOOR,FULL-hints*HINT-misses*MISS):0;
    score+=gain; if(ok) solved++;
    done.push({q,ok,gain});
    if(!ok){ const used=[]; picked=q.w.split("").map(c=>{ const i=tiles.findIndex((t,j)=>t===c&&!used.includes(j)); used.push(i); return i; }); }
    locks=0; draw(); line.className="ew-slots "+(ok?"good":"bad");
    $("#ewS",v).textContent=score; $("#ewActs",v).style.display="none";
    if(ok){ sfx("right"); buzz(12); }
    const last=n>=ROUNDS;
    fb.innerHTML=`${ok?`Chính xác! +${gain}`:"Từ đúng là:"}<div class="ew-why"><b lang="en">${esc(q.w)}</b>${esc(q.vi)}<div class="ew-audio"><button type="button" class="btn ghost" id="ewRe">🔊 Nghe lại</button><button type="button" class="btn ghost" id="ewSlow">🐢 Chậm</button></div></div><button type="button" class="btn primary" id="ewNext">${last?"Xem kết quả":"Từ tiếp ▶"}</button>`;
    $("#ewRe",v).onclick=()=>speak(q.w);
    $("#ewSlow",v).onclick=()=>speak(q.w,true);
    const at=Date.now(), nx=$("#ewNext",v);
    nx.onclick=()=>{ if(stopped||gone()||my!==turn||Date.now()-at<400) return; hush(); if(last) end(); else { next(); window.scrollTo(0,0); } };
    nx.scrollIntoView({block:"nearest"});
    speak(q.w);
  }

  function onKey(e){
    if(gone()){ cleanup(); return; }
    if(e.repeat||e.ctrlKey||e.metaKey||e.altKey) return;
    const k=e.key.toLowerCase();
    if(!over&&/^[a-z]$/.test(k)){ const i=tiles.findIndex((c,j)=>c===k&&!picked.includes(j)); if(i>=0) pick(i); }
    else if(e.key==="Backspace"&&!over&&picked.length>locks){ e.preventDefault(); picked.pop(); clear(); draw(); }
    else if(e.key==="Enter"&&!e.target.closest("button,a")){
      e.preventDefault(); if(!over) check(); else { const nx=$("#ewNext",v); if(nx) nx.click(); }
    }
  }

  function end(){
    cleanup(); turn++; hush();
    const prev=best(level), nb=score>prev;
    if(nb){ A.state.flags=A.state.flags||{}; A.state.flags.emojiwordBest={...bests(),[level]:score}; }
    /* dùng gợi ý bị trừ; không ghép đúng từ nào thì không có XP */
    const xp=solved?Math.max(2,Math.min(40,3+solved*3-hintsAll)):0;
    if(xp&&A.addXP) A.addXP(xp); A.save&&A.save(); sfx("level"); if(nb&&A.confetti) A.confetti();
    v.innerHTML=`<div class="ew-wrap">${A.backLink("/train","Luyện tập")}<section class="glass gm-end">${mascot(solved>=8?"cheer":solved>=5?"happy":"think",110,"float")}
    <div class="big">${score}</div><p>${nb?"Kỷ lục mới!":"Kỷ lục "+LV[level][0]+": "+prev}</p><p>Đúng ${solved}/${ROUNDS} từ · Gợi ý ${hintsAll} lần · +${xp} XP</p>
    <h2 style="font-size:16px;margin:18px 0 8px;color:var(--ink)">Nghe lại các từ</h2><div style="display:grid;gap:6px">${done.map((d,i)=>`<button type="button" class="ew-res" data-m="${i}"><b lang="en">${d.q.emo} ${esc(d.q.w)} 🔊</b><span>${d.ok?"✓ +"+d.gain:"✗"} · ${esc(d.q.vi)}</span></button>`).join("")}</div>
    <div class="gm-row"><button class="btn primary" id="gmAgain">Chơi lại</button><button class="btn ghost" id="ewLv">Đổi cấp độ</button><a class="btn ghost" href="#/train">Xong</a></div></section></div>`;
    $$("[data-m]",v).forEach(b=>b.onclick=()=>speak(done[+b.dataset.m].q.w));
    $("#gmAgain",v).onclick=()=>play(v,level);
    $("#ewLv",v).onclick=()=>menu(v);
    window.scrollTo(0,0);
  }

  $("#ewHint",v).onclick=hint;
  $("#ewCheck",v).onclick=check;
  stopGame=cleanup; addEventListener("hashchange",onHash); addEventListener("keydown",onKey);
  window.scrollTo(0,0);
  next();
}
window.__emojiwordData=DATA;
})();
