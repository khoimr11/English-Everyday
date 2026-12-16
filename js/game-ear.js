/* Cacao English: "Bắt âm" listening game, route /game/ear */
(function(){
const A=window.App, {route,view,$,$$,esc}=A;
const N=10;
function words(){
  const out=[];
  for(const [k,d] of Object.entries(A.DICT||{})){
    if(!d||!/^[a-z]{3,9}$/.test(k)) continue;
    if(window.Speech&&Speech.hasClip&&Speech.hasClip(k)) out.push(k);
  }
  return out;
}
function distractors(w,W){
  const sc=x=>{ let s=0; if(x[0]===w[0]) s+=2; if(x.slice(0,2)===w.slice(0,2)) s+=3; if(x.slice(0,3)===w.slice(0,3)) s+=3; if(x.slice(-2)===w.slice(-2)) s+=2; if(x.slice(-3)===w.slice(-3)) s+=2; s-=Math.abs(x.length-w.length)*.6; return s+Math.random()*.5; };
  return W.filter(x=>x!==w).map(x=>[sc(x),x]).sort((a,b)=>b[0]-a[0]).slice(0,6).map(a=>a[1]);
}
route(/^\/game\/ear$/, ()=>{
  const v=view(), best=A.state.flags.earBest||0;
  v.innerHTML=`${A.backLink("/train","Luyện tập")}<section class="glass gm-end">${Fun.mascot("happy",110,"float")}
  <h1 class="display">Bắt âm</h1><p>Nghe một từ rồi chọn đúng từ trong 4 từ trông gần giống nhau. ${N} lượt, bấm nút loa để nghe lại.</p>
  <p>Kỷ lục: <b>${best}/${N}</b></p><div class="gm-row"><button class="btn primary" id="gmGo">Bắt đầu</button></div></section>`;
  $("#gmGo").onclick=()=>play(v);
});
function play(v){
  const W=words();
  if(W.length<12){ v.innerHTML=`${A.backLink("/train","Luyện tập")}<p class="muted">Chưa đủ từ có âm thanh để chơi.</p>`; return; }
  const picks=A.shuffle(W).slice(0,N); let r=0, score=0, streak=0, locked=false;
  function round(){
    const w=picks[r], opts=A.shuffle([w,...A.shuffle(distractors(w,W).slice(0,8)).slice(0,3)]); locked=false;
    v.innerHTML=`${A.backLink("/train","Thoát")}<div class="gm-top"><div class="gm-stat"><small>Lượt</small><span>${r+1}/${N}</span></div>
    <div class="gm-stat" style="text-align:right"><small>Điểm</small><span>${score}</span></div></div>
    <div class="gm-bar"><i style="transform:scaleX(${1-r/N})"></i></div>
    <section class="glass gm-end" style="margin-top:12px">${Fun.mascot("think",90,"float")}<p>Bạn nghe được từ nào?</p>
    <div class="gm-row"><button class="btn primary" id="earPlay" aria-label="Nghe lại">🔊 Nghe lại</button></div></section>
    <div class="gm-opts" id="earO">${opts.map(o=>`<button class="gm-opt" data-w="${esc(o)}">${esc(o)}</button>`).join("")}</div><div id="earFb"></div>`;
    $("#earPlay").onclick=()=>Speech.speak(w);
    $$(".gm-opt",v).forEach(b=>b.onclick=()=>{
      if(locked) return;
      if(b.dataset.w!==w){ locked=true; streak=0; b.classList.add("bad"); Fun.sfx&&Fun.sfx("wrong");
        $$(".gm-opt",v).forEach(x=>{ x.disabled=true; if(x.dataset.w===w) x.classList.add("good"); });
        const d=A.DICT[w]; $("#earFb").innerHTML=`<div class="st-fb">Đáp án: <b>${esc(w)}</b>${d&&d.vi?" · "+esc(String(d.vi)):""}</div>`; }
      else { locked=true; score++; streak++; b.classList.add("good"); Fun.sfx&&Fun.sfx("right"); $$(".gm-opt",v).forEach(x=>x.disabled=true); }
      A.later(()=>{ r++; r<N?round():end(); },1300);
    });
    A.later(()=>Speech.speak(w),350);
  }
  function end(){
    const f=A.state.flags, prev=f.earBest||0, nb=score>prev; if(nb) f.earBest=score;
    const xp=Math.min(30,3+score*2); A.addXP(xp); A.save(); Fun.sfx&&Fun.sfx("level"); if(nb&&score>0) A.confetti&&A.confetti();
    v.innerHTML=`${A.backLink("/train","Luyện tập")}<section class="glass gm-end">${Fun.mascot(score>=8?"cheer":score>=5?"happy":"think",110,"float")}
    <div class="big">${score}/${N}</div><p>${nb&&score>0?"Kỷ lục mới!":"Kỷ lục: "+prev+"/"+N}</p><p>+${xp} XP</p>
    <div class="gm-row"><button class="btn primary" id="gmAgain">Chơi lại</button><a class="btn ghost" href="#/train">Xong</a></div></section>`;
    $("#gmAgain").onclick=()=>play(v);
  }
  round();
}
})();
