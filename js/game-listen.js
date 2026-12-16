/* Cacao English: "Nghe số & giá" listening game, route /game/listen */
(function(){
const A=window.App, {route,view,$,$$,esc}=A;
const T=60;
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[R(0,a.length-1)];
const ONES=["zero","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve","thirteen","fourteen","fifteen","sixteen","seventeen","eighteen","nineteen"];
const TENS=["","","twenty","thirty","forty","fifty","sixty","seventy","eighty","ninety"];
const MON=["January","February","March","April","May","June","July","August","September","October","November","December"];
const ORD=["","first","second","third","fourth","fifth","sixth","seventh","eighth","ninth","tenth","eleventh","twelfth","thirteenth","fourteenth","fifteenth","sixteenth","seventeenth","eighteenth","nineteenth","twentieth","twenty-first","twenty-second","twenty-third","twenty-fourth","twenty-fifth","twenty-sixth","twenty-seventh","twenty-eighth","twenty-ninth","thirtieth","thirty-first"];
function num(n){ if(n<20) return ONES[n]; if(n<100) return TENS[Math.floor(n/10)]+(n%10?"-"+ONES[n%10]:""); if(n<1000) return ONES[Math.floor(n/100)]+" hundred"+(n%100?" "+num(n%100):""); return num(Math.floor(n/1000))+" thousand"+(n%1000?" "+num(n%1000):""); }
const suf=n=>(n%100>=11&&n%100<=13)?"th":["th","st","nd","rd"][n%10<4?n%10:0];
const ord=n=>n+suf(n);
const sw=(s,i)=>{ const a=s.split(""); [a[i],a[i+1]]=[a[i+1],a[i]]; return a.join(""); };
const CONF={1:7,7:1,3:8,8:3,6:9,9:6,5:0,0:5,2:7,4:9,13:30};
const TIP_TY="-teen nhấn âm cuối (thir-TEEN), -ty nhấn âm đầu (THIR-ty). Nghe kỹ âm /n/ kéo dài ở -teen.";
// fill options to 4 unique values (strings), answer first in list
function build(ans,cands){
  const set=[ans]; for(const c of A.shuffle(cands.slice())){ if(!set.includes(c)&&set.length<4) set.push(c); }
  return A.shuffle(set);
}
const GEN={
  teen(){
    const k=R(3,9), a=k+10, b=k*10, ansIsTeen=Math.random()<.5, ans=ansIsTeen?a:b, o=ansIsTeen?b:a;
    const c=[String(o)]; if(k>3) c.push(String(a-1)); c.push(String(ans+1),String(ans-1<10?ans+2:ans-1),String(R(3,9)*10+R(1,9)));
    const s=String(ans); return {say:num(ans),ans:s,opts:build(s,[String(o),String(o+1),String(R(1,9)*10+k),String(ans+1),String(ans-1)]),tip:TIP_TY};
  },
  price(){
    if(Math.random()<.3){
      const n=pick([15,50,13,30,40,14,45,60,16,17,70])*1000+pick([0,500]), f=x=>x.toLocaleString("en-US")+" dong";
      const base=Math.floor(n/1000), alt=base%10===0?base/10+10:(base>=20?Math.floor(base/10)+10*(base%10):base*10);
      return {say:num(Math.floor(n/1000))+(n%1000?" and a half":"")+" thousand dong",ans:f(n),opts:build(f(n),[f(swapK(base)*1000+n%1000),f(n+5000),f(n-5000>0?n-5000:n+10000),f(alt*1000)]),tip:"Số nghìn: fifty = 50, fifteen = 15. "+TIP_TY};
    }
    const d=R(2,98), c=pick([99,95,50,49,25,75,90,19]), f=(x,y)=>"$"+x+"."+String(y).padStart(2,"0");
    const say=num(d)+" "+(c===0?"":num(c))+" dollars"; const alt=swapK(d);
    return {say:num(d)+" dollars and "+num(c)+" cents",ans:f(d,c),opts:build(f(d,c),[f(alt,c),f(d,c===99?90:c===90?99:c===50?15:c===15?50:c+1),f(d,c===19?90:c===90?19:c===75?57:c+5),f(alt+1,c),f(d+10,c)]),tip:"Giá tiền: đọc phần đô trước, phần xu sau. "+TIP_TY};
  },
  phone(){
    let s="0"+pick([9,3,7,8,5])+R(0,9)+R(0,9)+R(0,9)+R(0,9)+R(0,9)+R(0,9)+R(0,9)+R(0,9); s=s.slice(0,10);
    const f=x=>x.slice(0,4)+" "+x.slice(4,7)+" "+x.slice(7);
    const say=s.split("").map(ch=>ONES[+ch]).join(" ").replace(/(\w+ \w+ \w+ \w+) (\w+ \w+ \w+) /,"$1, $2, ");
    const c=[]; for(let i=4;i<9;i++) if(s[i]!==s[i+1]) c.push(f(sw(s,i)));
    for(let k=0;k<4;k++){ const i=R(4,9), d=CONF[+s[i]]; const nd=d!==undefined&&d<10?d:(+s[i]+R(1,8))%10; c.push(f(s.slice(0,i)+nd+s.slice(i+1))); }
    return {say,ans:f(s),opts:build(f(s),c),tip:"Số điện thoại đọc từng chữ số: 0 = zero (hoặc oh). Hai chữ số giống nhau đọc \"double\" hoặc lặp lại. Dễ nhầm 5/9, 1/7, 3/8."};
  },
  time(){
    const h=R(1,12), m=pick([0,5,10,15,20,30,40,45,50,55]), f=(a,b)=>a+":"+String(b).padStart(2,"0"), h2=h%12+1;
    let say; if(m===0) say=num(h)+" o'clock"; else if(m===15) say=pick(["quarter past "+num(h),num(h)+" fifteen"]); else if(m===30) say=pick(["half past "+num(h),num(h)+" thirty"]); else if(m===45) say=pick(["quarter to "+num(h2),num(h)+" forty-five"]); else say=num(h)+" "+(m<10?"oh "+num(m):num(m));
    const alt={15:50,50:15,45:40,40:45,5:50,50:5,10:15,20:50,55:15}[m]; const c=[f(h,alt===undefined?(m+5)%60:alt),f(h2,m),f(h,m===15?45:m===45?15:(m+30)%60),f(h,m===0?30:m===30?0:(m+15)%60),f(h===1?12:h-1,m)];
    return {say,ans:f(h,m),opts:build(f(h,m),c),tip:"fifteen = :15, fifty = :50. quarter past = :15, quarter to = :45 của giờ trước. "+TIP_TY};
  },
  date(){
    const mo=R(0,11), d=pick([2,3,12,13,22,23,30,3,13,15,5,21,31]), mm=mo===1?Math.min(d,28):d, f=(m,x)=>MON[m]+" "+ord(x);
    const dd=mm, alt=dd>=13&&dd<=19?dd*0+(dd-10)*10:(dd<10?dd+10:dd>20&&dd<30?dd-20:dd>10&&dd<20?dd-10:dd);
    const c=[f(mo,alt>0&&alt<=28?alt:dd+1),f(mo,dd%10+ (dd<10?20:0)||dd+2),f(mo,dd+1),f(mo,dd>1?dd-1:dd+2),f((mo+1)%12,dd),f((mo+11)%12,dd),f(mo,dd<10?dd+10:dd-10)];
    return {say:MON[mo]+" "+ORD[dd],ans:f(mo,dd),opts:build(f(mo,dd),c),tip:"Ngày tháng đọc số thứ tự: third = 3rd, thirteenth = 13th, thirtieth = 30th. "+TIP_TY};
  },
  year(){
    const y=pick([1990,1919,1980,1908,2005,2015,2050,1999,1960,1916,2012,1950,2019,1991,2009]), f=String, a=Math.floor(y/100), b=y%100;
    const say=y>=2000&&y<2010?"two thousand"+(b?" "+num(b):""):(a===20?"twenty ":num(a)+" ")+(b===0?"hundred":b<10?"oh "+num(b):num(b));
    const t=String(y), c=[a+""+String(b<10?b:b>=13&&b<=19?b*10%100:b>=30&&b%10===0?b/10+10:b).padStart(2,"0"),(b%10===0?a+""+String(b+9).padStart(2,"0"):a+""+(b-b%10).toString().padStart(2,"0")),a+""+String(b<=19&&b>=10?"0"+(b-10):b+10).padStart(2,"0"),String(y===1990?1919:y===1919?1990:y+10),String(y-10),t.slice(0,2)+t.slice(2).split("").reverse().join("")];
    return {say,ans:t,opts:build(t,c.filter(x=>x.length===4)),tip:"Năm đọc theo cặp hai số: 1990 = nineteen ninety, 1919 = nineteen nineteen. "+TIP_TY};
  }
};
function swapK(n){ const s=String(n); return s.length===2?+(s[1]+s[0])||n+1:n+1; }
function item(){
  let it, k=0; const type=A.shuffle(["teen","price","price","phone","time","time","date","year","teen"])[0];
  do{ it=GEN[type](); k++; }while((it.opts.length<4||!it.opts.includes(it.ans))&&k<20);
  while(it.opts.length<4){ const x=it.ans+R(1,9); if(!it.opts.includes(x)) it.opts.push(x); }
  it.type=type; return it;
}
route(/^\/game\/listen$/, ()=>{
  const v=view(), best=A.state.flags.listenBest||0;
  v.innerHTML=`${A.backLink("/train","Luyện tập")}<section class="glass gm-end">${Fun.mascot("happy",110,"float")}
  <h1 class="display">Nghe số &amp; giá</h1><p>Nghe giá tiền, số điện thoại, giờ, ngày, năm rồi chọn đúng dạng viết. ${T} giây, bấm nút loa để nghe lại.</p>
  <p>Kỷ lục: <b>${best}</b></p><div class="gm-row"><button class="btn primary" id="gmGo">Bắt đầu</button></div></section>`;
  $("#gmGo").onclick=()=>play(v);
});
function play(v){
  let score=0, left=T, locked=false, done=false, cur=null;
  function tick(){ if(done) return; left--; const b=$(".gm-bar i",v), t=$("#liT",v);
    if(b) b.style.transform=`scaleX(${Math.max(0,left/T)})`; if(t) t.textContent=left+"s";
    if(left<=0) end(); else A.later(tick,1000); }
  function round(){
    if(done) return; cur=item(); locked=false; const it=cur;
    v.innerHTML=`${A.backLink("/train","Thoát")}<div class="gm-top"><div class="gm-stat"><small>Còn lại</small><span id="liT">${left}s</span></div>
    <div class="gm-stat" style="text-align:right"><small>Điểm</small><span id="liS">${score}</span></div></div>
    <div class="gm-bar"><i style="transform:scaleX(${Math.max(0,left/T)})"></i></div>
    <section class="glass gm-end" style="margin-top:12px">${Fun.mascot("think",90,"float")}<p>Bạn nghe được gì?</p>
    <div class="gm-row"><button class="btn primary" id="liPlay" aria-label="Nghe lại">🔊 Nghe lại</button></div></section>
    <div class="gm-opts" id="liO">${it.opts.map(o=>`<button class="gm-opt" data-w="${esc(o)}">${esc(o)}</button>`).join("")}</div><div id="liFb"></div>`;
    $("#liPlay").onclick=()=>Speech.speak(it.say);
    $$(".gm-opt",v).forEach(b=>b.onclick=()=>{
      if(locked||done) return; locked=true; $$(".gm-opt",v).forEach(x=>x.disabled=true);
      if(b.dataset.w===it.ans){ score++; b.classList.add("good"); Fun.sfx&&Fun.sfx("right"); const s=$("#liS",v); if(s) s.textContent=score; A.later(round,700); }
      else { b.classList.add("bad"); Fun.sfx&&Fun.sfx("wrong");
        $$(".gm-opt",v).forEach(x=>{ if(x.dataset.w===it.ans) x.classList.add("good"); });
        $("#liFb").innerHTML=`<div class="st-fb">Đáp án: <b>${esc(it.ans)}</b> · nghe là "${esc(it.say)}"<br>${esc(it.tip)}</div>`; A.later(round,2400); }
    });
    A.later(()=>Speech.speak(it.say),350);
  }
  function end(){
    if(done) return; done=true;
    const f=A.state.flags, prev=f.listenBest||0, nb=score>prev; if(nb) f.listenBest=score;
    const xp=5+score; A.addXP(xp); A.save(); Fun.sfx&&Fun.sfx("level"); if(nb&&score>0) A.confetti&&A.confetti();
    v.innerHTML=`${A.backLink("/train","Luyện tập")}<section class="glass gm-end">${Fun.mascot(score>=12?"cheer":score>=6?"happy":"think",110,"float")}
    <div class="big">${score}</div><p>${nb&&score>0?"Kỷ lục mới!":"Kỷ lục: "+prev}</p><p>+${xp} XP</p>
    <div class="gm-row"><button class="btn primary" id="gmAgain">Chơi lại</button><a class="btn ghost" href="#/train">Xong</a></div></section>`;
    $("#gmAgain").onclick=()=>play(v);
  }
  round(); A.later(tick,1000);
}
})();
