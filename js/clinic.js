/* Cacao English — Pronunciation clinic for Vietnamese speakers (the sounds we most often get wrong) */
(function(){
const A = window.App, {route,view,$,$$,esc} = A;
const CLINIC = [
 {id:"th", e:"👅", name:"Âm TH /θ/ và /ð/", why:"Tiếng Việt không có âm này nên ta hay đọc thành “t”, “th” Việt hoặc “đ”.",
  how:"Đặt đầu lưỡi nhẹ giữa hai hàm răng, thổi hơi ra. /θ/ không rung cổ (think), /ð/ có rung cổ (this).",
  pairs:[["think","sink"],["three","tree"],["thank","tank"],["mouth","mouse"],["this","dis"],["they","day"]],
  drill:["I think it's Thursday.","Thank you for these three things.","My mother and father are together."]},
 {id:"s", e:"🐍", name:"Âm S cuối từ", why:"Người Việt hay bỏ âm cuối, nên “books” nghe thành “book”, “likes” thành “like”.",
  how:"Kết thúc từ bằng tiếng “xì” rõ ràng như rắn kêu. Sau âm hữu thanh thì đọc /z/ (dogs), sau s, x, ch, sh thì đọc /ɪz/ (watches).",
  pairs:[["book","books"],["cat","cats"],["dog","dogs"],["bus","buses"],["watch","watches"],["like","likes"]],
  drill:["She likes cats and dogs.","He works six days a week.","My friends watch movies on Sundays."]},
 {id:"ed", e:"⏪", name:"Đuôi -ED quá khứ", why:"Ta hay đọc thành “ét” cho mọi từ, hoặc bỏ hẳn.",
  how:"Ba cách: /t/ sau âm vô thanh (worked), /d/ sau âm hữu thanh (played), /ɪd/ sau t, d (wanted, needed).",
  pairs:[["work","worked"],["play","played"],["want","wanted"],["need","needed"],["stop","stopped"],["call","called"]],
  drill:["I worked late and walked home.","She played the piano and smiled.","We waited and wanted to leave."]},
 {id:"ln", e:"🔁", name:"Âm L và N", why:"Nhiều vùng miền lẫn L và N, nên “light” nghe thành “night”.",
  how:"L: đầu lưỡi chạm lợi trên, hơi đi ra hai bên lưỡi. N: đầu lưỡi chạm lợi, hơi đi ra mũi (bịt mũi sẽ không nói được N).",
  pairs:[["light","night"],["low","no"],["lice","nice"],["long","nong"],["late","Nate"],["line","nine"]],
  drill:["Turn on the light at night.","I need nine new lines.","Look at the lovely lake."]},
 {id:"vowel", e:"🐑", name:"Nguyên âm ngắn và dài", why:"“ship” và “sheep”, “full” và “fool” nghe giống nhau nếu không kéo dài.",
  how:"/iː/ kéo dài và căng môi như cười (sheep). /ɪ/ ngắn, môi thả lỏng (ship). Tương tự /uː/ dài (fool), /ʊ/ ngắn (full).",
  pairs:[["ship","sheep"],["live","leave"],["sit","seat"],["full","fool"],["pull","pool"],["bit","beat"]],
  drill:["Please leave the sheep on the ship.","I live near the sea.","The pool is full of people."]},
 {id:"final", e:"✂️", name:"Phụ âm cuối T, K, P, D", why:"Tiếng Việt nuốt âm cuối, nên “cat”, “cap”, “can't” dễ nghe như nhau.",
  how:"Giữ âm cuối thật nhẹ nhưng rõ: chặn hơi ở môi (p), ở lợi (t, d) hay cuống lưỡi (k). Nói chậm trước, nhanh dần sau.",
  pairs:[["cat","cap"],["back","bag"],["can","can't"],["white","wide"],["hot","hop"],["lock","log"]],
  drill:["I can't find my black bag.","Put the cat on the bed.","Stop at the bus stop."]}
,
 {id:"sh", e:"🤫", name:"Âm SH /ʃ/ và S /s/", why:"Nhiều người đọc “she” thành “si”, “ship” thành “síp”, nghe như từ khác.",
  how:"SH: chu môi ra trước như khi suỵt “shhh”, lưỡi lùi ra sau một chút. S: môi dẹt, kẽ răng khép, hơi thoát ra như tiếng rắn.",
  pairs:[["she","see"],["ship","sip"],["shoe","sue"],["sheet","seat"],["shell","sell"],["shine","sign"]],
  drill:["She sells seashells by the seashore.","Show me the shop on Sunday.","Sorry, she should sit here."]},
 {id:"stress", e:"🎯", name:"Trọng âm từ", why:"Tiếng Việt mỗi chữ một thanh, tiếng Anh thì nhấn mạnh một âm tiết. Đặt sai trọng âm, người nghe dễ không hiểu.",
  how:"Âm tiết được nhấn đọc to hơn, dài hơn, cao hơn; các âm còn lại đọc lướt nhẹ. Danh từ hai âm tiết thường nhấn âm đầu, động từ thường nhấn âm sau.",
  pairs:[["desert","dessert"],["photograph","photographer"],["economy","economic"],["history","historic"],["Japan","Japanese"],["China","Chinese"]],
  drill:["I want to record a new record.","Let me present your birthday present.","Photography is my favourite hobby."]},
 {id:"r", e:"🐯", name:"Âm R kiểu Mỹ", why:"Người Việt hay đọc R như “r” rung hoặc như “z”, hoặc bỏ hẳn R ở cuối từ (car nghe như “ca”).",
  how:"Cong đầu lưỡi lên và lùi về sau, KHÔNG chạm vào đâu, môi hơi tròn. Ở cuối từ (car, water) vẫn giữ lưỡi cong một chút.",
  pairs:[["right","light"],["rice","lice"],["road","load"],["wrong","long"],["pray","play"],["red","led"]],
  drill:["The red car is right there.","Read the report before Friday.","Our water is very hard here."]}
,
 {id:"silent", e:"🤐", name:"Chữ câm (silent letters)", why:"Người Việt hay đọc theo mặt chữ: “know” thành “k-nâu”, “hour” thành “h-ao”.",
  how:"Nhiều chữ cái viết ra nhưng không đọc: k trong kn-, w trong wr-, h trong hour/honest, b sau m (climb), l trong talk/walk. Mỗi cặp dưới đây đọc GIỐNG HỆT nhau.",
  pairs:[["know","no"],["knight","night"],["write","right"],["hour","our"],["whole","hole"],["wrap","rap"]],
  drill:["I know the knight wrote the right answer.","We walked and talked for an hour.","My honest friend climbed the hill."]}
];
window.CLINIC = CLINIC;
const done = id => ((A.state.flags.clinic||{})[id]||0);
route(/^\/clinic$/, ()=>{
  const v=view();
  v.innerHTML=`${A.backLink("/train","Luyện tập")}<section class="tp-hero reveal" style="--c:#5E8A5A"><div class="tp-art">${Art.img("👄",110,"floaty")}</div><div class="tp-t"><div class="eyebrow">Phòng khám phát âm</div><h1 class="display">Sửa 10 lỗi phát âm người Việt hay mắc</h1><p class="muted">Nghe cặp từ dễ nhầm, xem cách đặt lưỡi, rồi đọc to để Cacao chấm.</p></div></section>
    <div class="wc-grid" style="grid-template-columns:repeat(auto-fill,minmax(160px,1fr))">${CLINIC.map((c,k)=>`<a class="wc reveal" href="#/clinic/${c.id}" style="--k:${k};--c:#5E8A5A;text-decoration:none"><span class="wc-art">${Art.img(c.e,64)}</span><b>${esc(c.name)}</b><small>${done(c.id)?`Điểm cao nhất ${done(c.id)}`:"Chưa luyện"}</small></a>`).join("")}</div>`;
});
route(/^\/clinic\/(\w+)$/, id=>{
  const c=CLINIC.find(x=>x.id===id); if(!c) return A.go("/clinic"); const v=view();
  v.innerHTML=`${A.backLink("/clinic","Phòng khám phát âm")}<div class="cl reveal"><div class="row" style="gap:12px;align-items:center">${Art.img(c.e,72)}<h1 class="display" style="margin:0;font-size:clamp(26px,5vw,40px)">${esc(c.name)}</h1></div>
    <div class="cl-box warn"><b>Vì sao hay sai</b><p>${esc(c.why)}</p></div><div class="cl-box tip"><b>Cách đặt miệng</b><p>${esc(c.how)}</p></div>
    <h2 style="margin:18px 0 8px">Nghe cặp từ dễ nhầm</h2><div class="cl-pairs">${c.pairs.map(([a,b])=>`<div class="cl-pair"><button class="cl-w" data-say="${esc(a)}">🔊 ${esc(a)}<small>${(window.IPA||{})[a]?"/"+esc(IPA[a])+"/":""}</small></button><span>vs</span><button class="cl-w" data-say="${esc(b)}">🔊 ${esc(b)}<small>${(window.IPA||{})[b]?"/"+esc(IPA[b])+"/":""}</small></button></div>`).join("")}</div>
    <h2 style="margin:18px 0 8px">Đọc to để Cacao chấm</h2><div id="drills">${c.drill.map((s,k)=>`<div class="cl-drill glass" data-k="${k}"><p>${esc(s)}</p><div class="row" style="gap:8px"><button class="btn sm" data-say="${esc(s)}">🔊 Nghe</button><button class="btn sm" data-say="${esc(s)}" data-slow>🐢 Chậm</button>${Speech.srOK?`<button class="btn sm primary" data-rec="${k}">🎙️ Nói</button>`:""}</div><div class="cl-res" id="r${k}"></div></div>`).join("")}</div>
    ${Speech.srOK?"":`<p class="small muted">Trình duyệt này chưa hỗ trợ nhận giọng nói. Hãy nghe và nhắc lại theo mẫu.</p>`}</div>`;
  $$("[data-rec]",v).forEach(b=>b.onclick=async()=>{ const k=+b.dataset.rec, target=c.drill[k]; b.classList.add("rec"); b.textContent="⏺ Đang nghe…"; const h=Speech.listen({}); const tm=setTimeout(()=>h.stop(),Math.max(3500,target.split(" ").length*700)); const r=await h.promise; clearTimeout(tm); b.classList.remove("rec"); b.textContent="🎙️ Nói lại";
    const sc=(Speech.score(target,r)||{heard:"",total:0,perWord:[]}); const box=$("#r"+k,v); box.innerHTML=sc.heard?`<div class="cl-score" style="--s:${sc.total}">${sc.total}</div><div class="cl-words">${(sc.perWord||[]).map(p=>`<span class="${p.s==="ok"?"ok":"bad"}">${esc(p.w)}</span>`).join(" ")}</div>`:`<p class="small muted">Chưa nghe rõ, thử lại nhé.</p>`;
    if(sc.heard){ const f=A.state.flags; f.clinic=f.clinic||{}; f.clinic[id]=Math.max(f.clinic[id]||0,sc.total); A.weekBump&&A.weekBump("clinic"); A.addXP(5); A.save(); Fun.sfx(sc.total>=80?"right":"tap"); } });
});
})();
