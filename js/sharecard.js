/* Cacao English — shareable progress card (1080×1350 PNG drawn on canvas) */
(function(){
const A=window.App, {route,view,$,esc}=A;
function svgImg(svg){ return new Promise(res=>{ const i=new Image(); i.onload=()=>res(i); i.onerror=()=>res(null); i.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg); }); }
function rr(c,x,y,w,h,r){ c.beginPath(); c.moveTo(x+r,y); c.arcTo(x+w,y,x+w,y+h,r); c.arcTo(x+w,y+h,x,y+h,r); c.arcTo(x,y+h,x,y,r); c.arcTo(x,y,x+w,y,r); c.closePath(); }
async function draw(cv){
  const st=A.state, c=cv.getContext("2d"), W=1080, H=1350; cv.width=W; cv.height=H;
  const g=c.createLinearGradient(0,0,W,H); g.addColorStop(0,"#F6E7D2"); g.addColorStop(.55,"#EFD3BC"); g.addColorStop(1,"#D9A88A"); c.fillStyle=g; c.fillRect(0,0,W,H);
  c.globalAlpha=.12; for(let k=0;k<14;k++){ c.beginPath(); c.arc(Math.random()*W,Math.random()*H,40+Math.random()*120,0,7); c.fillStyle="#fff"; c.fill(); } c.globalAlpha=1;
  const tmp=document.createElement("div"); tmp.innerHTML=Fun.mascot("cheer",420,""); const svg=tmp.querySelector("svg"); if(svg){ svg.setAttribute("xmlns","http://www.w3.org/2000/svg"); svg.setAttribute("width","420"); svg.setAttribute("height","420"); const im=await svgImg(svg.outerHTML); if(im) c.drawImage(im,W/2-230,150,460,460); }
  c.fillStyle="#3A2619"; c.textAlign="center"; c.font="800 64px Inter,system-ui,sans-serif"; c.fillText("Cacao English",W/2,120);
  const name=(st.profile&&st.profile.name)||"Mình"; c.font="700 58px Inter,system-ui,sans-serif"; c.fillText(`${name} đang học tiếng Anh`,W/2,690);
  const L=A.lvName?null:null; const learned=A.SRS?A.SRS.learnedCount():0; const crowns=Object.values(st.flags.crowns||{}).reduce((a,b)=>a+b,0);
  const stats=[[st.streak?st.streak.count:0,"ngày liên tiếp","🔥"],[learned,"từ đã học","📚"],[st.xp||0,"XP","⚡"],[crowns,"vương miện","👑"]];
  stats.forEach(([n,l,e],k)=>{ const x=90+(k%2)*460, y=760+Math.floor(k/2)*230; rr(c,x,y,440,200,40); c.fillStyle="rgba(255,251,244,.88)"; c.fill(); c.fillStyle="#B8654A"; c.font="900 92px Inter,system-ui,sans-serif"; c.textAlign="left"; c.fillText(String(n),x+40,y+115); c.fillStyle="#6B5444"; c.font="600 36px Inter,system-ui,sans-serif"; c.fillText(l,x+40,y+165); c.font="70px serif"; c.textAlign="right"; c.fillText(e,x+410,y+110); });
  c.textAlign="center"; c.fillStyle="#3A2619"; c.font="600 38px Inter,system-ui,sans-serif"; c.fillText("Học cùng mình miễn phí:",W/2,1270); c.font="800 40px Inter,system-ui,sans-serif"; c.fillStyle="#B8654A"; c.fillText("khoimr11.github.io/English-Everyday",W/2,1320);
}
route(/^\/share$/, async ()=>{
  const v=view(); v.innerHTML=`${A.backLink("/me","Tôi")}<div class="shc reveal"><h1 class="display" style="font-size:clamp(28px,6vw,44px);margin:6px 0">Khoe thành tích</h1><p class="sub">Ảnh đẹp để gửi Zalo, Messenger hay đăng Facebook, rủ bạn bè cùng học.</p><canvas id="cv"></canvas><div class="row wrap" style="gap:8px;justify-content:center;margin-top:14px"><button class="btn primary lg" id="sh">📤 Chia sẻ</button><button class="btn lg" id="dl">⬇️ Lưu ảnh</button></div></div>`;
  const cv=$("#cv",v); await draw(cv);
  const blob=()=>new Promise(r=>cv.toBlob(r,"image/png"));
  $("#dl",v).onclick=async()=>{ const b=await blob(); const a=document.createElement("a"); a.href=URL.createObjectURL(b); a.download="cacao-english.png"; a.click(); };
  $("#sh",v).onclick=async()=>{ const b=await blob(); const f=new File([b],"cacao-english.png",{type:"image/png"});
    if(navigator.canShare&&navigator.canShare({files:[f]})) { try{ await navigator.share({files:[f],text:"Mình đang học tiếng Anh với Cacao English, học cùng không?",url:"https://khoimr11.github.io/English-Everyday/"}); }catch(e){} }
    else $("#dl",v).click(); };
});
})();
