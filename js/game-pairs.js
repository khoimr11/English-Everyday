/* Cacao English: "Cặp âm dễ nhầm" minimal-pair game, route /game/pairs */
(function(){
const A=window.App, {route,view,$,$$,esc}=A;
const N=12;
const G=[
 {id:"ii",name:"i ngắn / i dài",tip:"i ngắn (ship, sit) đọc nhanh, môi thả lỏng; i dài (sheep, seat) kéo dài, môi kéo ngang như đang cười.",
  p:[["ship","sheep"],["slip","sleep"],["sit","seat"],["bit","beat"],["fill","feel"],["hill","heal"]]},
 {id:"lr",name:"l / r",tip:"l: đầu lưỡi chạm lợi trên. r: cuộn lưỡi lên, không chạm vòm miệng, môi hơi chu tròn.",
  p:[["light","right"],["long","wrong"],["collect","correct"],["lock","rock"],["glass","grass"],["fly","fry"]]},
 {id:"tht",name:"th / t",tip:"th: đặt đầu lưỡi giữa hai hàm răng rồi thổi hơi ra. t: lưỡi chạm lợi trên, bật hơi, không thò lưỡi.",
  p:[["three","tree"],["thin","tin"],["thank","tank"],["thick","tick"]]},
 {id:"ths",name:"th / s",tip:"th: lưỡi thò nhẹ giữa răng. s: lưỡi nằm sau răng, hơi rít qua khe hẹp, lưỡi không lộ ra ngoài.",
  p:[["think","sink"],["theme","seem"],["pass","path"],["mouth","mouse"]]},
 {id:"fv",name:"f / v",tip:"Cả hai đều cắn nhẹ môi dưới bằng răng trên. f chỉ thổi hơi; v có rung dây thanh (đặt tay lên cổ họng sẽ thấy rung).",
  p:[["fan","van"],["fine","vine"],["safe","save"],["fast","vast"]]},
 {id:"fin",name:"Âm cuối",tip:"Người Việt hay nuốt âm cuối. Hãy đọc rõ âm cuối: p/t/k là âm tắt, không rung; b/d/g rung và nguyên âm đứng trước kéo dài hơn.",
  p:[["rice","rights"],["bed","bet"],["cap","cab"],["rope","robe"],["back","bag"]]},
 {id:"ssh",name:"s / sh",tip:"s: môi để tự nhiên, hơi rít mảnh. sh: chu môi về phía trước, lưỡi lùi lại, hơi ra dày và êm hơn.",
  p:[["sea","she"],["sip","ship"],["save","shave"],["sell","shell"]]},
 {id:"ae",name:"a / e",tip:"a (bad, man): há miệng rộng, hàm dưới hạ thấp. e (bed, men): miệng mở vừa, hàm hạ ít hơn.",
  p:[["bad","bed"],["man","men"],["pan","pen"],["sad","said"],["land","lend"]]},
 {id:"s",name:"-s cuối từ",tip:"Số nhiều: đừng bỏ âm -s. Sau âm không rung đọc /s/ (cats), sau âm rung đọc /z/ (dogs). Hãy nghe kỹ đuôi từ.",
  p:[["cat","cats"],["book","books"],["dog","dogs"],["bag","bags"]]},
 {id:"nng",name:"n / ng",tip:"n: đầu lưỡi chạm lợi trên. ng: lưỡi giữ yên, cuống lưỡi nâng chạm vòm mềm, đầu lưỡi không chạm gì.",
  p:[["thin","thing"],["ran","rang"],["sin","sing"],["win","wing"]]}
];
const ALL=[].concat(...G.map(g=>g.p.map(p=>({g:g.id,w:p}))));
function items(gid){
  const src=gid==="mix"?ALL:ALL.filter(x=>x.g===gid), out=[];
  while(out.length<N){
    const b=[]; src.forEach(x=>{ b.push({g:x.g,w:x.w,t:x.w[0]}); b.push({g:x.g,w:x.w,t:x.w[1]}); });
    out.push(...A.shuffle(b));
  }
  return out.slice(0,N);
}
function bests(){ const f=A.state.flags; return f.pairs||(f.pairs={}); }
route(/^\/game\/pairs$/, ()=>{
  const v=view(), b=bests();
  v.innerHTML=`${A.backLink("/train","Luyện tập")}<section class="glass gm-end">${Fun.mascot("happy",100,"float")}
  <h1 class="display">Cặp âm dễ nhầm</h1><p>Nghe một từ rồi chọn đúng từ bạn nghe được trong hai từ gần giống nhau. ${N} lượt, có thể bấm loa để nghe lại.</p></section>
  <div class="gm-opts" style="margin-top:12px"><button class="gm-opt" data-g="mix">Trộn tất cả${b.mix!=null?` <small>(${b.mix}/${N})</small>`:""}</button>
  ${G.map(g=>`<button class="gm-opt" data-g="${g.id}">${esc(g.name)}${b[g.id]!=null?` <small>(${b[g.id]}/${N})</small>`:""}</button>`).join("")}</div>`;
  $$(".gm-opt",v).forEach(x=>x.onclick=()=>play(v,x.dataset.g));
});
function play(v,gid){
  const list=items(gid); let r=0, score=0, locked=false;
  const gname=gid==="mix"?"Trộn":G.find(g=>g.id===gid).name;
  function round(){
    const it=list[r], w=it.t, opts=A.shuffle(it.w.slice()), grp=G.find(g=>g.id===it.g); locked=false;
    v.innerHTML=`${A.backLink("/game/pairs","Thoát")}<div class="gm-top"><div class="gm-stat"><small>Lượt</small><span>${r+1}/${N}</span></div>
    <div class="gm-stat" style="text-align:right"><small>Điểm</small><span>${score}</span></div></div>
    <div class="gm-bar"><i style="transform:scaleX(${1-r/N})"></i></div>
    <section class="glass gm-end" style="margin-top:12px">${Fun.mascot("think",90,"float")}<p>${esc(gname)}: bạn nghe được từ nào?</p>
    <div class="gm-row"><button class="btn primary" id="prPlay" aria-label="Nghe lại">🔊 Nghe lại</button></div></section>
    <div class="gm-opts">${opts.map(o=>`<button class="gm-opt" data-w="${esc(o)}">${esc(o)}</button>`).join("")}</div><div id="prFb"></div>`;
    $("#prPlay").onclick=()=>Speech.speak(w);
    $$(".gm-opt",v).forEach(b=>b.onclick=()=>{
      if(locked) return; locked=true;
      const ok=b.dataset.w===w;
      if(ok){ score++; b.classList.add("good"); Fun.sfx&&Fun.sfx("right"); }
      else { b.classList.add("bad"); Fun.sfx&&Fun.sfx("wrong"); }
      $$(".gm-opt",v).forEach(x=>{ x.disabled=true; if(x.dataset.w===w) x.classList.add("good"); });
      $("#prFb").innerHTML=`<div class="st-fb">${ok?"Đúng rồi!":"Đáp án: <b>"+esc(w)+"</b>"} (${esc(it.w[0])} / ${esc(it.w[1])})<br>${esc(grp.tip)}</div>`;
      A.later(()=>{ r++; r<N?round():end(); },3200);
    });
    A.later(()=>Speech.speak(w),350);
  }
  function end(){
    const b=bests(), prev=b[gid]||0, nb=score>prev; if(nb||b[gid]==null) b[gid]=Math.max(prev,score);
    const xp=5+score; A.addXP(xp); A.save(); Fun.sfx&&Fun.sfx("level"); if(nb&&score>0) A.confetti&&A.confetti();
    v.innerHTML=`${A.backLink("/game/pairs","Chọn nhóm")}<section class="glass gm-end">${Fun.mascot(score>=10?"cheer":score>=6?"happy":"think",110,"float")}
    <div class="big">${score}/${N}</div><p>${nb&&score>0?"Kỷ lục mới!":"Kỷ lục: "+prev+"/"+N}</p><p>+${xp} XP</p>
    <div class="gm-row"><button class="btn primary" id="gmAgain">Chơi lại</button><a class="btn ghost" href="#/train">Xong</a></div></section>`;
    $("#gmAgain").onclick=()=>play(v,gid);
  }
  round();
}
})();
