/* Cacao English — Tổng kết tuần (/recap). Read-only on state; only writes flags.recapSeen.
   Note: sharecard.js already registers an older /recap route (first match wins in the router),
   so this file also takes over the view when the hash is #/recap. */
(function(){
const A=window.App; if(!A||A._weeklyRecap) return; A._weeklyRecap=1;
const {route,esc}=A, DAY=864e5, LBL=["CN","T2","T3","T4","T5","T6","T7"];

if(!document.getElementById("rc-style")){ const s=document.createElement("style"); s.id="rc-style"; s.textContent=`
.rcw{max-width:720px;margin:0 auto;display:flex;flex-direction:column;gap:14px;min-width:0}
.rcw *{box-sizing:border-box}
.rcw h1{font-size:clamp(26px,7vw,40px);margin:4px 0 0;line-height:1.1}
.rcw h2{font-size:17px;margin:0 0 10px}
.rcw .rcw-card{padding:16px;border-radius:var(--r-lg,20px);min-width:0}
.rcw .rcw-sub{color:var(--ink2);font-size:14px;margin:6px 0 0}
.rcw-svg{width:100%;height:auto;display:block;overflow:visible}
.rcw-svg text{font:600 11px var(--font,system-ui);fill:var(--ink2)}
.rcw-svg .rv{font-size:10px;fill:var(--ink)}
.rcw-svg .rb{fill:var(--accent)}
.rcw-svg .rb.hit{fill:var(--good)}
.rcw-svg .rb.today{stroke:var(--ink);stroke-width:1.5}
.rcw-svg .rg{stroke:var(--ink3);stroke-opacity:.25;stroke-width:1}
.rcw-svg .rgoal{stroke:var(--warn);stroke-width:1.6;stroke-dasharray:5 4}
.rcw-svg .rgl{fill:var(--warn)}
.rcw-leg{display:flex;flex-wrap:wrap;gap:6px 14px;font-size:12px;color:var(--ink2);margin-top:8px}
.rcw-leg i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:5px;vertical-align:-1px}
.rcw-k{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.rcw-k>div{padding:12px 14px;border-radius:var(--r-md,16px);background:color-mix(in oklab,var(--surface,#fff),transparent 20%);border:1px solid var(--stroke,rgba(0,0,0,.1));min-width:0}
.rcw-k b{display:block;font-size:26px;line-height:1.1;color:var(--ink)}
.rcw-k small{display:block;color:var(--ink2);font-size:12.5px;margin-top:2px}
.rcw-k em{display:block;font-style:normal;font-weight:700;font-size:12.5px;margin-top:4px}
.rcw .up{color:var(--good)}.rcw .dn{color:var(--bad)}.rcw .eq{color:var(--ink3)}
.rcw-mix{display:flex;height:14px;border-radius:99px;overflow:hidden;background:color-mix(in oklab,var(--ink),transparent 90%)}
.rcw-mix i{display:block;height:100%}
.rcw-plan{display:flex;flex-direction:column;gap:10px}
.rcw-plan a{display:flex;gap:12px;align-items:center;padding:12px 14px;border-radius:var(--r-md,16px);border:1px solid var(--stroke,rgba(0,0,0,.12));background:color-mix(in oklab,var(--surface,#fff),transparent 25%);color:var(--ink);min-width:0}
.rcw-plan .n{flex:none;width:28px;height:28px;border-radius:50%;background:var(--accent);color:var(--accent-ink);display:grid;place-items:center;font-weight:800;font-size:14px}
.rcw-plan b{display:block;font-size:15px}.rcw-plan span{display:block;font-size:13px;color:var(--ink2)}
.rcw-plan .t{min-width:0;flex:1}
.rcw-empty{text-align:center;padding:26px 18px}
.rcw-empty .m{display:flex;justify-content:center}
.rcw-row{display:flex;flex-wrap:wrap;gap:8px}
`; document.head.appendChild(s); }

const pct=(a,b)=>b>0?Math.round((a-b)/b*100):(a>0?null:0);
const cmp=(a,b)=>{ if(!a&&!b) return `<em class="eq">– chưa có dữ liệu</em>`; const p=pct(a,b);
  if(p===null) return `<em class="up">▲ mới, tuần trước chưa có</em>`;
  if(p===0) return `<em class="eq">– bằng tuần trước</em>`;
  return `<em class="${p>0?"up":"dn"}">${p>0?"▲":"▼"} ${Math.abs(p)}% so với tuần trước</em>`; };
const n0=n=>Number(n||0).toLocaleString("vi-VN");

const SKILLS=[["vocab","Từ vựng","#6B7152"],["listen","Nghe","#5B7FA6"],["speak","Nói","#5E8A5A"],["read","Đọc","#B8654A"],["write","Viết","#8C6BA8"],["gram","Ngữ pháp & bài tập","#A88A5C"]];
const PART2={vocab:"vocab",listen:"listen",speak:"speak",read:"read",write:"write",grammar:"gram",ex:"gram"};
const EX2={mm:"vocab",words:"vocab",practice:"vocab",read:"read",dict:"listen",sound:"speak",fluency:"speak",dialog:"speak",chat:"speak",travel:"speak",write:"write"};

function data(){
  const st=A.state||{}, days=st.days||{}, goal=Math.max(1,(st.profile&&st.profile.goalMin)||30), now=Date.now();
  const rec=k=>{ const r=days[A.ymd(new Date(now-k*DAY))]||{}; return {key:A.ymd(new Date(now-k*DAY)),dow:new Date(now-k*DAY).getDay(),xp:+r.xp||0,sec:+r.sec||0,min:Math.round((+r.sec||0)/60),rev:+r.reviewed||0,nw:+r.newSeen||0,parts:Array.isArray(r.parts)?r.parts:[],extras:Array.isArray(r.extras)?r.extras:[]}; };
  const wk=[6,5,4,3,2,1,0].map(rec), pv=[13,12,11,10,9,8,7].map(rec);
  const tot=a=>({xp:a.reduce((s,x)=>s+x.xp,0),min:a.reduce((s,x)=>s+x.min,0),rev:a.reduce((s,x)=>s+x.rev,0),nw:a.reduce((s,x)=>s+x.nw,0),hit:a.filter(x=>x.sec/60>=goal).length,act:a.filter(x=>x.xp>0||x.sec>0).length});
  const mix={}; SKILLS.forEach(s=>mix[s[0]]=0);
  wk.forEach(d=>{ d.parts.forEach(p=>{ const k=PART2[String(p).split(":")[1]]; if(k) mix[k]++; }); d.extras.forEach(e=>{ const k=EX2[e]; if(k) mix[k]++; }); });
  return {st,goal,wk,pv,t:tot(wk),p:tot(pv),mix,mixTotal:Object.values(mix).reduce((a,b)=>a+b,0)};
}

function chart(D){
  const W=340,H=190,L=26,R=8,T=18,B=26, cw=W-L-R, ch=H-T-B;
  const max=Math.max(D.goal*1.15,...D.wk.map(d=>d.min),5), y=v=>T+ch-(v/max)*ch, bw=cw/7;
  const bars=D.wk.map((d,i)=>{ const x=L+i*bw+bw*.17, w=bw*.66, h=Math.max(d.min?3:0,(d.min/max)*ch), hit=d.sec/60>=D.goal;
    return `<rect class="rb${hit?" hit":""}${i===6?" today":""}" x="${x.toFixed(1)}" y="${(T+ch-h).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="5"><title>${LBL[d.dow]}: ${d.min} phút</title></rect>`
      +(d.min?`<text class="rv" x="${(x+w/2).toFixed(1)}" y="${(T+ch-h-4).toFixed(1)}" text-anchor="middle">${d.min}</text>`:"")
      +`<text x="${(x+w/2).toFixed(1)}" y="${H-8}" text-anchor="middle"${i===6?' style="font-weight:800;fill:var(--ink)"':""}>${LBL[d.dow]}</text>`; }).join("");
  const gy=y(D.goal).toFixed(1);
  return `<svg class="rcw-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Số phút học mỗi ngày trong 7 ngày qua"><line class="rg" x1="${L}" x2="${W-R}" y1="${T+ch}" y2="${T+ch}"/>${bars}<line class="rgoal" x1="${L}" x2="${W-R}" y1="${gy}" y2="${gy}"/><text class="rgl" x="${L-3}" y="${(+gy+4).toFixed(1)}" text-anchor="end" style="fill:var(--warn)">${D.goal}</text></svg>
  <div class="rcw-leg"><span><i style="background:var(--accent)"></i>Phút học</span><span><i style="background:var(--good)"></i>Đạt mục tiêu</span><span><i style="background:var(--warn)"></i>Mục tiêu ${D.goal} phút/ngày</span></div>`;
}

function plan(D){
  const out=[], used=new Set(), add=(href,title,sub)=>{ if(used.has(href)||out.length>=3) return; used.add(href); out.push({href,title,sub}); };
  const due=(A.SRS&&A.SRS.due?A.SRS.due().length:0);
  const t=D.t, goal=D.goal;
  // 1) Memory upkeep
  if(due>=10) add("/review",`Ôn ${due} thẻ đang đến hạn`,"Dọn thẻ tồn trước khi quên, mỗi ngày khoảng 15 thẻ là nhẹ nhàng.");
  else if(t.rev<20) add("/smart","Ôn thông minh 5 phút mỗi ngày",`Tuần này mới ôn ${t.rev} lượt, thử nâng lên 30 lượt.`);
  else add("/drill","Luyện nhanh từ vựng 10 câu",`Bạn đã ôn ${t.rev} lượt, giờ thử đổi cách luyện cho đỡ chán.`);
  // 2) Weakest skill
  const cand=[["listen","/library","Nghe bài đọc, bật “Nghe trước, ẩn chữ”","Kỹ năng Nghe tuần này còn ít, mỗi ngày 1 bài ngắn là đủ."],["speak","/chat","Trò chuyện với Cacao 3 lần","Kỹ năng Nói còn ít, nói thành tiếng sẽ giúp phản xạ nhanh hơn."],["write","/writecheck","Viết 1 đoạn và nhờ app chấm lỗi","Kỹ năng Viết còn ít, chọn 1 đoạn 5 câu về công việc của bạn."],["read","/library","Đọc 2 bài trong Thư viện","Kỹ năng Đọc còn ít, chọn bài đúng trình độ và tra từ ngay khi đọc."]];
  const have=D.mixTotal>0; const order=cand.slice().sort((a,b)=>D.mix[a[0]]-D.mix[b[0]]);
  const w=have?order.find(c=>!used.has(c[1])):cand[1]; if(w) add(w[1],w[2],w[3]);
  // 3) Consistency / challenge
  if(t.hit<4) add("/translate",`Học đều hơn: đạt ${Math.min(7,t.hit+2)} ngày/tuần`,`Tuần này mới đạt ${t.hit}/7 ngày. Dịch 5 câu Việt → Anh mỗi ngày chỉ mất khoảng 5 phút.`);
  else add("/translate","Thử thách dịch câu Việt → Anh",`Bạn đạt mục tiêu ${t.hit}/7 ngày, tuần tới thử tăng độ khó với câu dài hơn.`);
  ["/chat","/writecheck","/library","/smart","/drill"].forEach(h=>add(h,{"/chat":"Trò chuyện với Cacao","/writecheck":"Chấm đoạn viết","/library":"Đọc một bài ngắn","/smart":"Ôn thông minh 5 phút","/drill":"Luyện nhanh từ vựng"}[h],"Một bài ngắn là đủ để giữ nhịp học."));
  return out.slice(0,3);
}

function render(v){
  const D=data(), t=D.t, p=D.p, st=D.st;
  const empty=t.xp===0&&t.min===0&&t.rev===0&&t.nw===0;
  let h=`${A.backLink("/me","Tôi")}<div class="rcw" data-rc="1"><section class="reveal"><div class="eyebrow">Tổng kết tuần</div><h1 class="display">${empty?"Tuần mới đang chờ bạn":t.hit>=5?"Một tuần rất chăm chỉ!":t.act>=3?"Tuần này ổn đấy!":"Tuần này hơi nhẹ, tuần sau bứt lên nhé"}</h1><p class="rcw-sub">7 ngày gần nhất · ${t.act}/7 ngày có học</p></section>`;
  if(empty){
    h+=`<section class="glass rcw-card rcw-empty reveal"><div class="m">${window.Fun&&Fun.mascot?Fun.mascot("wow",110,"float"):"🐻"}</div><h2 style="margin-top:8px">Chưa có dữ liệu học trong 7 ngày qua</h2><p class="rcw-sub">Chỉ cần 5 phút hôm nay là Cacao bắt đầu ghi lại tiến bộ cho bạn. Tuần sau quay lại đây để xem biểu đồ nhé.</p><div class="rcw-row" style="justify-content:center;margin-top:14px"><a class="btn primary lg" href="#/smart">Ôn thông minh 5 phút</a><a class="btn lg" href="#/">Về trang Hôm nay</a></div></section></div>`;
    return h; }
  const bestI=D.wk.reduce((b,d,i)=>d.xp+d.min*5>D.wk[b].xp+D.wk[b].min*5?i:b,0), best=D.wk[bestI];
  h+=`<section class="glass rcw-card reveal"><h2>Phút học mỗi ngày</h2>${chart(D)}</section>
  <section class="rcw-k reveal">
    <div><b>${n0(t.xp)}</b><small>XP</small>${cmp(t.xp,p.xp)}</div>
    <div><b>${n0(t.min)}</b><small>phút học</small>${cmp(t.min,p.min)}</div>
    <div><b>${n0(t.rev)}</b><small>từ đã ôn</small>${cmp(t.rev,p.rev)}</div>
    <div><b>${n0(t.nw)}</b><small>từ mới</small>${cmp(t.nw,p.nw)}</div>
    <div style="grid-column:1/-1"><b>${t.hit}<span style="font-size:15px;font-weight:600"> / 7 ngày đạt mục tiêu ${D.goal} phút</span></b>${cmp(t.hit,p.hit)}</div>
  </section>
  <section class="glass rcw-card reveal"><h2>Ngày học tốt nhất</h2>${best.xp||best.min?`<p style="margin:0;font-size:16px"><b>${LBL[best.dow]}</b> · ${best.min} phút · ${best.xp} XP${best.sec/60>=D.goal?" · đạt mục tiêu":""}</p>`:`<p class="rcw-sub" style="margin:0">Chưa có ngày nào nổi bật.</p>`}</section>
  <section class="glass rcw-card reveal"><h2>Bạn đã luyện kỹ năng nào</h2>${D.mixTotal?`<div class="rcw-mix" role="img" aria-label="Tỉ lệ kỹ năng">${SKILLS.filter(s=>D.mix[s[0]]).map(s=>`<i style="width:${D.mix[s[0]]/D.mixTotal*100}%;background:${s[2]}" title="${s[1]}"></i>`).join("")}</div><div class="rcw-leg">${SKILLS.map(s=>`<span><i style="background:${s[2]}"></i>${s[1]} ${Math.round(D.mix[s[0]]/D.mixTotal*100)}%</span>`).join("")}</div>`:`<p class="rcw-sub" style="margin:0">Chưa đủ dữ liệu theo kỹ năng. Làm vài bài trong Lộ trình hoặc mục Luyện tập, biểu đồ sẽ hiện ở đây.</p>`}</section>
  <section class="glass rcw-card reveal"><h2>Kế hoạch tuần tới</h2><div class="rcw-plan">${plan(D).map((s,i)=>`<a href="#${s.href}"><span class="n">${i+1}</span><span class="t"><b>${esc(s.title)}</b><span>${esc(s.sub)}</span></span>${A.ic?A.ic("chev",'width="18" height="18"'):"›"}</a>`).join("")}</div></section>
  <div class="rcw-row"><a class="btn lg" href="#/share" style="flex:1;justify-content:center">Chia sẻ</a></div></div>`;
  return h;
}

function show(){
  const v=A.view?A.view():document.getElementById("view"); if(!v) return;
  v.innerHTML=render(v);
  try{ const f=A.state.flags||(A.state.flags={}), k=A.ymd(); if(f.recapSeen!==k){ f.recapSeen=k; A.save&&A.save(); } }catch(e){}
  if(A.reveal) try{ A.reveal(v); }catch(e){}
}
route(/^\/recap$/,show);

// Take over from the older /recap route in sharecard.js (registered earlier, so it wins).
const isRecap=()=>(location.hash.slice(1)||"/")==="/recap";
function takeover(){ const v=document.getElementById("view"); if(!v||!isRecap()||v.querySelector("[data-rc]")) return; if(A.state.profile&&A.state.profile.onboarded) show(); }
const v0=document.getElementById("view");
if(v0) new MutationObserver(()=>{ if(isRecap()&&!v0.querySelector("[data-rc]")) setTimeout(takeover,0); }).observe(v0,{childList:true});
takeover();
})();
