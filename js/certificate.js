/* Cacao English — weekly certificate (1080×1350 PNG drawn on canvas) */
(function(){
const A=window.App, {route,view,$,esc}=A;
const W=1080, H=1350, F="Inter,system-ui,sans-serif", WD=["CN","T2","T3","T4","T5","T6","T7"];
const nf=n=>Number(n||0).toLocaleString("vi-VN");
const pad=n=>String(n).padStart(2,"0");
const ymdOf=d=>d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());
const dm=d=>pad(d.getDate())+"/"+pad(d.getMonth()+1);
function svgImg(svg){ return new Promise(res=>{ const i=new Image(); i.onload=()=>res(i); i.onerror=()=>res(null); i.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg); }); }
function rr(c,x,y,w,h,r){ c.beginPath(); c.moveTo(x+r,y); c.arcTo(x+w,y,x+w,y+h,r); c.arcTo(x+w,y+h,x,y+h,r); c.arcTo(x,y+h,x,y,r); c.arcTo(x,y,x+w,y,r); c.closePath(); }
if(!document.getElementById("ce-style")){ const s=document.createElement("style"); s.id="ce-style";
  s.textContent=`.ce{max-width:520px;margin:0 auto;text-align:center;overflow:hidden}.ce canvas{display:block;width:100%;max-width:390px;height:auto;aspect-ratio:1080/1350;margin:10px auto 0;border-radius:24px;box-shadow:0 24px 50px -28px rgba(60,40,20,.8)}.ce .ce-row{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:14px}`;
  document.head.appendChild(s); }
function weekData(){ const st=A.state, days=st.days||{}, out=[];
  for(let i=6;i>=0;i--){ const d=new Date(); d.setHours(12,0,0,0); d.setDate(d.getDate()-i); const r=days[ymdOf(d)]||{};
    out.push({d,xp:r.xp||0,min:Math.round((r.sec||0)/60),rev:r.reviewed||0,sec:r.sec||0}); }
  const active=out.filter(x=>x.xp>0||x.sec>0||x.rev>0).length, sum=f=>out.reduce((s,x)=>s+x[f],0);
  return {days:out,active,min:Math.round(out.reduce((s,x)=>s+x.sec,0)/60),xp:sum("xp"),rev:sum("rev"),streak:(st.streak&&st.streak.count)||0}; }
function badge(D){ if(!D.active&&!D.xp) return "Tuần mới bắt đầu!"; if(D.active>=7) return "Học đủ 7/7 ngày"; if(D.rev>100) return "Chiến binh từ vựng"; return "Khởi đầu tốt"; }
async function draw(cv){
  const st=A.state, c=cv.getContext("2d"); cv.width=W; cv.height=H;
  try{ if(document.fonts&&document.fonts.load){ await Promise.race([Promise.all([document.fonts.load("800 40px Inter"),document.fonts.load("600 30px Inter")]),new Promise(r=>setTimeout(r,1200))]); } }catch(e){}
  const D=weekData(), empty=!D.active&&!D.xp&&!D.min&&!D.rev;
  const g=c.createLinearGradient(0,0,W,H); g.addColorStop(0,"#F6E7D2"); g.addColorStop(.55,"#EFD3BC"); g.addColorStop(1,"#D9A88A"); c.fillStyle=g; c.fillRect(0,0,W,H);
  c.globalAlpha=.12; [[120,200,90],[960,120,110],[900,700,70],[80,900,100],[980,1150,120],[200,1250,60]].forEach(([x,y,r])=>{ c.beginPath(); c.arc(x,y,r,0,7); c.fillStyle="#fff"; c.fill(); }); c.globalAlpha=1;
  c.strokeStyle="#D9A21F"; c.lineWidth=4; rr(c,36,36,W-72,H-72,40); c.stroke();
  c.textAlign="center"; c.textBaseline="alphabetic";
  c.fillStyle="#B8654A"; c.font=`800 76px ${F}`; c.fillText("CHỨNG NHẬN TUẦN",W/2,150);
  c.fillStyle="#6B5444"; c.font=`600 36px ${F}`; c.fillText(`${dm(D.days[0].d)} – ${dm(D.days[6].d)}`,W/2,208);
  const tmp=document.createElement("div"); let drawn=false;
  try{ tmp.innerHTML=Fun.mascot(empty?"happy":"cheer",200,""); const svg=tmp.querySelector("svg"); if(svg){ svg.setAttribute("xmlns","http://www.w3.org/2000/svg"); svg.setAttribute("width","200"); svg.setAttribute("height","200"); const im=await svgImg(svg.outerHTML); if(im){ c.drawImage(im,W/2-110,232,220,220); drawn=true; } } }catch(e){}
  if(!drawn){ c.font="150px serif"; c.fillStyle="#3A2619"; c.fillText("🐱",W/2,400); }
  c.fillStyle="#6B5444"; c.font=`500 34px ${F}`; c.fillText("Trao cho",W/2,500);
  let name=((st.profile&&st.profile.name)||"").trim()||"Bạn học"; let fs=88; c.fillStyle="#3A2619";
  for(;fs>28;fs-=2){ c.font=`800 ${fs}px ${F}`; if(c.measureText(name).width<=880) break; }
  if(c.measureText(name).width>880){ while(name.length>1&&c.measureText(name+"…").width>880) name=name.slice(0,-1); name+="…"; }
  c.fillText(name,W/2,500+20+Math.round(fs*.85));
  const by=500+20+Math.round(fs*.85)+34, bt=badge(D); c.font=`800 36px ${F}`; const bw=Math.min(900,c.measureText(bt).width+90);
  rr(c,W/2-bw/2,by,bw,70,35); c.fillStyle="#D9A21F"; c.fill(); c.fillStyle="#fff"; c.fillText(bt,W/2,by+48);
  const sy=by+112, stats=[[D.min,"Phút học"],[D.xp,"XP"],[D.rev,"Từ đã ôn"],[D.streak,"Chuỗi ngày"]];
  stats.forEach(([n,l],k)=>{ const x=60+(k%2)*480, y=sy+Math.floor(k/2)*136; rr(c,x,y,480-20,120,32); c.fillStyle="rgba(255,251,244,.88)"; c.fill(); const ns=nf(n); c.textAlign="left"; c.fillStyle="#B8654A"; c.font=`900 ${ns.length>6?46:ns.length>4?56:68}px ${F}`; c.fillText(ns,x+32,y+74); c.fillStyle="#6B5444"; c.font=`600 28px ${F}`; c.fillText(l,x+32,y+108); });
  const cy=sy+2*136+10, ch=H-cy-160; rr(c,60,cy,W-120,ch,32); c.fillStyle="rgba(255,251,244,.88)"; c.fill();
  const mx=Math.max(1,...D.days.map(x=>x.xp)), bw2=84, gap=(W-120-80-7*bw2)/6, base=cy+ch-52, top=cy+50, bh=base-top;
  D.days.forEach((x,i)=>{ const bx=100+i*(bw2+gap), h=x.xp?Math.max(10,x.xp/mx*bh):8; rr(c,bx,base-h,bw2,h,Math.min(12,h/2)); c.fillStyle=x.xp?"#B8654A":"rgba(107,84,68,.25)"; c.fill();
    c.textAlign="center"; c.fillStyle="#6B5444"; c.font=`600 26px ${F}`; c.fillText(WD[x.d.getDay()],bx+bw2/2,base+36); if(x.xp){ c.font=`700 22px ${F}`; c.fillText(nf(x.xp),bx+bw2/2,base-h-10); } });
  c.textAlign="center"; c.fillStyle="#3A2619"; c.font=`800 38px ${F}`; if(empty){ c.textAlign="center"; c.fillStyle="#B8654A"; c.font=`700 34px ${F}`; c.fillText("Học 5 phút hôm nay để thắp sáng biểu đồ nhé!",W/2,cy+ch/2-20); }
  c.textAlign="center"; c.fillStyle="#3A2619"; c.font=`800 38px ${F}`; c.fillText("Cacao English",W/2,H-100);
  c.fillStyle="#B8654A"; c.font=`700 32px ${F}`; c.fillText("khoimr11.github.io/English-Everyday",W/2,H-58);
}
route(/^\/certificate$/, async ()=>{
  document.title="Chứng nhận tuần"; const v=view();
  v.innerHTML=`${A.backLink("/me","Tôi")}<div class="ce reveal"><h1 class="display" style="font-size:clamp(26px,6vw,40px);margin:6px 0">Chứng nhận tuần</h1><p class="sub">Tổng kết 7 ngày học gần nhất, sẵn sàng để gửi bạn bè.</p><canvas id="ce-cv"></canvas><div class="ce-row"><button class="btn primary lg" id="ce-dl">Tải ảnh PNG</button><button class="btn lg" id="ce-sh" hidden>Chia sẻ</button></div></div>`;
  const cv=$("#ce-cv",v); await draw(cv);
  const blob=()=>new Promise(r=>cv.toBlob(r,"image/png")), fname=`cacao-chung-nhan-${ymdOf(new Date())}.png`;
  $("#ce-dl",v).onclick=async()=>{ const b=await blob(); if(!b) return; const a=document.createElement("a"); a.href=URL.createObjectURL(b); a.download=fname; document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(a.href),4000); };
  const sh=$("#ce-sh",v); let ok=false; try{ ok=!!(navigator.share&&navigator.canShare&&navigator.canShare({files:[new File([""],"a.png",{type:"image/png"})]})); }catch(e){}
  if(ok){ sh.hidden=false; sh.onclick=async()=>{ const b=await blob(); if(!b) return; const f=new File([b],fname,{type:"image/png"}); try{ if(navigator.canShare({files:[f]})) await navigator.share({files:[f],text:"Chứng nhận tuần của mình trên Cacao English!",url:"https://khoimr11.github.io/English-Everyday/"}); }catch(e){} }; }
  else sh.remove();
});
})();
