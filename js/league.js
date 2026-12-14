/* Cacao English — weekly leagues (Đồng → Kim cương). 20 players: real friends from the cloud + Cacao's study cats.
   Top 5 move up, bottom 5 move down when a new week starts. */
(function(){
const A = window.App, {route,view,$,$$,esc} = A;
const TIERS = [["Đồng","🥉","#B87333"],["Bạc","🥈","#9AA4AE"],["Vàng","🥇","#E2B13C"],["Ngọc lục bảo","💎","#2FA37A"],["Kim cương","👑","#5B8DEF"]];
const BOTS = ["Mèo Mướp","Bông","Sữa","Mochi","Tôm","Bơ","Gạo","Khoai","Nấm","Mật Ong","Đậu","Tiêu","Me","Cốm","Xoài","Na","Kem","Bánh Bao","Su Su","Mít","Cam","Quýt","Bắp","Hạt Dẻ"];
const FURS = ["cacao","ginger","black","grey","cream","calico"];
const monday = (d=new Date()) => { const m=new Date(d); m.setHours(0,0,0,0); m.setDate(m.getDate()-((m.getDay()+6)%7)); return m; };
const wkKey = d => A.ymd(monday(d));
const myWeekXP = () => { const wk=wkKey(); return Object.entries(A.state.days||{}).filter(([d])=>d>=wk).reduce((a,[,x])=>a+(x.xp||0),0); };
const rnd = seed => () => { seed = (seed*1664525+1013904223)>>>0; return seed/4294967296; };
const hash = s => { let h=2166136261; for (const c of s){ h^=c.charCodeAt(0); h=Math.imul(h,16777619)>>>0; } return h; };
function lg(){ const f=A.state.flags; f.league=f.league||{tier:0,week:wkKey(),history:[]}; return f.league; }
// settle the previous week when a new week begins
function settle(){
  const L=lg(), wk=wkKey(); if (L.week===wk) return null;
  const prevXP = Object.entries(A.state.days||{}).filter(([d])=>d>=L.week && d<wk).reduce((a,[,x])=>a+(x.xp||0),0);
  const board = buildBoard(L.week, L.tier, prevXP, null, true); const rank = board.findIndex(r=>r.me)+1;
  let move=0; if (rank<=5 && L.tier<4) move=1; else if (rank>=16 && L.tier>0) move=-1;
  if (prevXP===0) move = L.tier>0?-1:0;
  L.history.unshift({week:L.week,tier:L.tier,rank,move}); L.history=L.history.slice(0,12); L.tier+=move; L.week=wk; L.pending={rank,move}; A.save(); return L.pending;
}
function buildBoard(week, tier, xp, friends, final){
  const r=rnd(hash(week+":"+tier+":"+(A.state.profile.name||""))); const now=new Date(); const start=new Date(week+"T00:00:00");
  const progress = final?1:Math.min(1, Math.max(0.05,(now-start)/(7*864e5)));
  const scale=[1,1.5,2.2,3,4][tier];
  const rows=[];
  (friends||[]).slice(0,8).forEach(f=>rows.push({name:f.display_name||f.username, xp:f.xp_week||0, real:true, fur:FURS[hash(f.username||"x")%FURS.length]}));
  const pool=A.shuffle(BOTS.slice()).sort(()=>r()-.5);
  while (rows.length<19){ const nm=pool[rows.length%pool.length]; const target=Math.round((40+r()*520)*scale); rows.push({name:nm, xp:Math.round(target*Math.pow(progress,0.85)*(0.7+r()*0.6)), fur:FURS[Math.floor(r()*FURS.length)], bot:true}); }
  rows.push({name:A.state.profile.name||"Bạn", xp, me:true, fur:"cacao"});
  return rows.sort((a,b)=>b.xp-a.xp||(a.me?-1:1));
}
A.leagueTier = () => TIERS[lg().tier];
A.leagueCard = () => { const L=lg(); const [n,e,c]=TIERS[L.tier]; return `<a class="glass task reveal lg-card" href="#/league" style="margin-top:14px;--lc:${c}"><span class="tile-ic">${e}</span><span class="t"><b>Giải ${n}</b><span>${myWeekXP()} XP tuần này · top 5 lên hạng</span></span><span class="go">›</span></a>`; };
route(/^\/league$/, async ()=>{
  const v=view(); const moved=settle(); const L=lg(); const [n,e,c]=TIERS[L.tier];
  const days=7-((new Date().getDay()+6)%7);
  v.innerHTML=`${A.backLink("/","Hôm nay")}<section class="lg-hero reveal" style="--lc:${c}"><div class="lg-tiers">${TIERS.map((t,k)=>`<span class="${k===L.tier?"on":k<L.tier?"past":""}" title="${t[0]}">${t[1]}</span>`).join("")}</div>
    <h1 class="display">Giải ${n}</h1><p class="sub">Top 5 lên hạng · 5 người cuối xuống hạng · còn ${days} ngày</p></section><div id="board" class="glass lg-board reveal"><div class="vw-loading"><div class="dots"><i></i><i></i><i></i></div></div></div>
    <p class="small muted reveal" style="text-align:center">Bảng gồm bạn bè thật (khi đăng nhập) và các chú mèo học cùng Cacao. XP tính từ thứ Hai.</p>`;
  if (moved){ setTimeout(()=>{ if(moved.move>0){ A.confetti&&A.confetti(); Fun.celebrate&&Fun.celebrate({mood:"proud",title:"Lên hạng "+TIERS[L.tier][0]+"!",sub:"Tuần trước bạn đứng hạng "+moved.rank+". Giỏi lắm!",sfx:"level"}); } else if(moved.move<0) A.toast("Tuần trước bạn đứng hạng "+moved.rank+", tạm xuống giải "+TIERS[L.tier][0]+". Tuần này lấy lại nhé!"); },500); }
  let friends=[]; try{ if (window.Cloud&&Cloud.enabled&&Cloud.user){ await Cloud.push(); friends=(await Cloud.leaderboard()).filter(r=>r.id!==Cloud.user.id); } }catch(e){}
  const rows=buildBoard(L.week,L.tier,myWeekXP(),friends);
  const box=$("#board",v); if(!box) return;
  box.innerHTML=rows.map((r,i)=>{ const zone=i<5?"up":i>=15?"down":""; return `${i===5?'<div class="lg-line up">▲ Vùng lên hạng</div>':""}${i===15?'<div class="lg-line down">▼ Vùng xuống hạng</div>':""}<div class="lg-row ${r.me?"me":""} ${zone}"><span class="lg-rk">${i<3?["🥇","🥈","🥉"][i]:i+1}</span><span class="lg-av">${Fun.cat(r.me?"cheer":"happy",40,{fur:r.fur,wear:r.me?undefined:{}})}</span><span class="lg-nm">${esc(r.name)}${r.real?' <small>bạn bè</small>':""}${r.me?' <small>bạn</small>':""}</span><b>${r.xp} XP</b></div>`; }).join("");
  const meRow=$(".lg-row.me",box); if(meRow) meRow.scrollIntoView({block:"center"});
});
})();
