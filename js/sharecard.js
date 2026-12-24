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
  stats.forEach(([n,l,e],k)=>{ const x=90+(k%2)*460, y=760+Math.floor(k/2)*230; rr(c,x,y,440,200,40); c.fillStyle="rgba(255,251,244,.88)"; c.fill(); c.fillStyle="#B8654A"; const ns=Number(n).toLocaleString("vi-VN"); c.font=`900 ${ns.length>6?64:ns.length>4?76:92}px Inter,system-ui,sans-serif`; c.textAlign="left"; c.fillText(ns,x+40,y+115); c.fillStyle="#6B5444"; c.font="600 36px Inter,system-ui,sans-serif"; c.fillText(l,x+40,y+165); c.font="70px serif"; c.textAlign="right"; c.fillText(e,x+410,y+110); });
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

/* Weekly recap: last 7 days vs previous 7, bar charts */
(function(){
const A=window.App, {route,view,$,esc}=A;
route(/^\/recap-old$/, ()=>{ const v=view(); const st=A.state; const DAY=864e5;
  const d=k=>{ const x=new Date(Date.now()-k*DAY); return x.getFullYear()+"-"+String(x.getMonth()+1).padStart(2,"0")+"-"+String(x.getDate()).padStart(2,"0"); };
  const wk=[...Array(7)].map((_,i)=>{ const k=d(6-i); const r=(st.days||{})[k]||{}; return {k,xp:r.xp||0,min:Math.round((r.sec||0)/60),rev:r.reviewed||0,nw:r.newSeen||0}; });
  const prev=[...Array(7)].map((_,i)=>{ const r=(st.days||{})[d(13-i)]||{}; return {xp:r.xp||0,min:Math.round((r.sec||0)/60)}; });
  const sum=(a,f)=>a.reduce((s,x)=>s+x[f],0); const dl=(a,b)=>b?Math.round((a-b)/b*100):null;
  const W=["CN","T2","T3","T4","T5","T6","T7"];
  const bars=(f,c)=>{ const m=Math.max(1,...wk.map(x=>x[f])); return `<div class="rc-bars">${wk.map(x=>`<div class="rc-b"><i style="height:${Math.max(3,x[f]/m*100)}%;background:${c}" title="${x[f]}"></i><span>${W[new Date(x.k+"T00:00").getDay()]}</span><b>${x[f]||""}</b></div>`).join("")}</div>`; };
  const xp=sum(wk,"xp"), mn=sum(wk,"min"), active=wk.filter(x=>x.xp>0||x.min>0).length; const dx=dl(xp,sum(prev,"xp")), dm=dl(mn,sum(prev,"min"));
  const best=wk.slice().sort((a,b)=>b.xp-a.xp)[0];
  v.innerHTML=`${A.backLink("/me","Tôi")}<section class="reveal"><div class="eyebrow">Tổng kết 7 ngày qua</div><h1 class="display kn-h">${active>=5?"Một tuần tuyệt vời!":active>=3?"Tuần này ổn đấy!":"Tuần mới, bắt đầu lại nhé!"}</h1><p class="sub">${active}/7 ngày có học${best.xp?` · ngày chăm nhất: ${W[new Date(best.k+"T00:00").getDay()]} (${best.xp} XP)`:""}.</p></section>
  <div class="rc-k">${[[xp,"XP",dx],[mn,"phút học",dm],[sum(wk,"nw"),"từ mới gặp",null],[sum(wk,"rev"),"lượt ôn thẻ",null]].map(([n,l,p])=>`<div class="kn-card"><b>${Number(n).toLocaleString("vi-VN")}</b><small>${l}</small>${p!=null?`<span class="${p>=0?"up":"dn"}">${p>=0?"▲":"▼"} ${Math.abs(p)}% so với tuần trước</span>`:""}</div>`).join("")}</div>
  <section class="kn-card reveal"><h2>XP mỗi ngày</h2>${bars("xp","linear-gradient(#E8833A,#B8654A)")}</section>
  <section class="kn-card reveal"><h2>Phút học mỗi ngày</h2>${bars("min","linear-gradient(#7FB46A,#5E8A5A)")}</section>
  <a class="sh-cta" href="#/share">📸 <b>Khoe thành tích tuần này</b><span>Tạo ảnh để gửi bạn bè</span></a>`; });
})();

/* World certificate */
(function(){
const A=window.App, {route,view,$,esc}=A;
function rr(c,x,y,w,h,r){ c.beginPath(); c.moveTo(x+r,y); c.arcTo(x+w,y,x+w,y+h,r); c.arcTo(x+w,y+h,x,y+h,r); c.arcTo(x,y+h,x,y,r); c.arcTo(x,y,x+w,y,r); c.closePath(); }
const done=w=>w.topics.every(t=>(A.crowns?A.crowns(t[0]):0)>0);
A.certButton=function(w){ const n=w.topics.filter(t=>(A.crowns?A.crowns(t[0]):0)>0).length;
  return done(w)?`<a class="sh-cta reveal" href="#/cert/${w.id}" style="background:linear-gradient(120deg,#D9A21F,#B8654A)">🏅 <b>Nhận giấy chứng nhận vùng ${esc(w.name)}</b><span>Bạn đã chinh phục cả 12 chủ đề!</span></a>`:`<div class="kn-card reveal" style="display:flex;gap:10px;align-items:center"><span style="font-size:26px">🏅</span><div><b>Giấy chứng nhận vùng ${esc(w.name)}</b><div class="small muted">Có vương miện ở cả 12 chủ đề để nhận · ${n}/12</div></div></div>`; };
route(/^\/cert\/(\w+)$/, async wid=>{ const w=(window.VOCAB_WORLDS||[]).find(x=>x.id===wid); if(!w) return A.go("/mindmap"); const v=view();
  if(!done(w)){ A.toast("Cần vương miện ở cả 12 chủ đề"); return A.go("/mindmap/w/"+wid); }
  v.innerHTML=`${A.backLink("/mindmap/w/"+wid,w.name)}<div class="shc"><h1 class="display" style="font-size:clamp(26px,6vw,40px);margin:6px 0">Giấy chứng nhận</h1><canvas id="cv"></canvas><div class="row wrap" style="gap:8px;justify-content:center;margin-top:14px"><button class="btn primary lg" id="sh">📤 Chia sẻ</button><button class="btn lg" id="dl">⬇️ Lưu ảnh</button></div></div>`;
  const cv=$("#cv",v), c=cv.getContext("2d"), W=1350, H=1000; cv.width=W; cv.height=H;
  c.fillStyle="#FBF4E8"; c.fillRect(0,0,W,H); c.strokeStyle=w.color; c.lineWidth=18; rr(c,30,30,W-60,H-60,40); c.stroke(); c.strokeStyle="#D9A21F"; c.lineWidth=4; rr(c,62,62,W-124,H-124,30); c.stroke();
  c.textAlign="center"; c.fillStyle="#B88600"; c.font="800 34px Inter,system-ui,sans-serif"; c.fillText("CACAO ENGLISH · CERTIFICATE OF ACHIEVEMENT",W/2,160);
  c.fillStyle="#3A2619"; c.font="600 40px Georgia,serif"; c.fillText("Chứng nhận",W/2,250);
  c.font="800 96px Georgia,serif"; c.fillText((A.state.profile.name||"Học viên"),W/2,370);
  c.font="500 38px Inter,system-ui,sans-serif"; c.fillStyle="#6B5444"; c.fillText("đã chinh phục trọn vẹn vùng từ vựng",W/2,450);
  c.font="800 76px Inter,system-ui,sans-serif"; c.fillStyle=w.color; c.fillText(w.name+" · "+w.level,W/2,550);
  c.font="500 34px Inter,system-ui,sans-serif"; c.fillStyle="#6B5444"; c.fillText("12 chủ đề · "+new Date().toLocaleDateString("vi-VN"),W/2,620);
  const tmp=document.createElement("div"); tmp.innerHTML=Fun.mascot("proud",200,""); const svg=tmp.querySelector("svg"); if(svg){ svg.setAttribute("xmlns","http://www.w3.org/2000/svg"); const im=new Image(); await new Promise(r=>{ im.onload=r; im.onerror=r; im.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg.outerHTML); }); try{ c.drawImage(im,W/2-110,660,220,220); }catch(e){} }
  c.beginPath(); c.arc(W-230,H-230,90,0,7); c.fillStyle="#D9A21F"; c.fill(); c.fillStyle="#fff"; c.font="900 40px Inter,system-ui,sans-serif"; c.fillText("★ "+w.level+" ★",W-230,H-218);
  const blob=()=>new Promise(r=>cv.toBlob(r,"image/png"));
  $("#dl",v).onclick=async()=>{ const b=await blob(); const a=document.createElement("a"); a.href=URL.createObjectURL(b); a.download="cacao-certificate.png"; a.click(); };
  $("#sh",v).onclick=async()=>{ const b=await blob(); const f=new File([b],"cacao-certificate.png",{type:"image/png"}); if(navigator.canShare&&navigator.canShare({files:[f]})){ try{ await navigator.share({files:[f],text:"Mình vừa chinh phục vùng "+w.name+" trên Cacao English!"}); }catch(e){} } else $("#dl",v).click(); };
});
})();

/* Offline download manager */
(function(){
const A=window.App, {route,view,$,$$,esc}=A;
async function pull(urls,onp){ const c=await caches.open("ee-media"); let done=0, i=0; const N=urls.length;
  const worker=async()=>{ while(i<N){ const u=urls[i++]; try{ if(!(await c.match(u))){ const r=await fetch(u); if(r.ok) await c.put(u,r); } }catch(e){} done++; onp(done,N); } };
  await Promise.all([...Array(6)].map(worker)); }
route(/^\/offline$/, ()=>{ const v=view(); const W=window.VOCAB_WORLDS||[]; const f=A.state.flags; f.off=f.off||{};
  const extra=[["travel","🧳 Bộ câu du lịch",()=>window.TRAVEL_TEXT||[]],["library","📚 2821 bài đọc",()=>(window.LIBRARY||[]).flatMap(r=>[r.title,...r.text.split(/\n\s*\n/).map(x=>x.trim())])],["chats","💬 2780 hội thoại",()=>(window.CHATS||[]).flatMap(c=>c.turns.flatMap(t=>[t.b,...t.s,t.r]))]];
  v.innerHTML=`${A.backLink("/me","Tôi")}<section class="reveal"><div class="eyebrow">Học không cần mạng</div><h1 class="display kn-h">Tải về để học offline</h1><p class="sub">Chọn phần muốn mang theo. Giọng đọc và hình sẽ lưu trong máy, lên máy bay vẫn nghe được.</p></section>
   <div class="kn-card"><div class="of-l">${W.map(w=>`<label class="of-it"><input type="checkbox" value="w:${w.id}"> ${Art.img(w.e,28)} <span>${esc(w.name)}</span>${f.off["w:"+w.id]?'<small>✓ đã tải</small>':""}</label>`).join("")}${extra.map(([id,n])=>`<label class="of-it"><input type="checkbox" value="x:${id}"> <span>${n}</span>${f.off["x:"+id]?'<small>✓ đã tải</small>':""}</label>`).join("")}</div>
   <button class="btn primary lg" id="go" style="margin-top:12px;width:100%">⬇️ Tải phần đã chọn</button><div class="hf-bar" style="margin-top:12px"><i id="pb" style="width:0;background:#5E8A5A"></i></div><p class="small muted" id="st"></p></div>`;
  $("#go",v).onclick=async()=>{ const sel=$$("input:checked",v).map(x=>x.value); if(!sel.length) return A.toast("Chọn ít nhất một phần"); if(!("caches" in window)) return A.toast("Trình duyệt không hỗ trợ lưu offline");
    const b=$("#go",v); b.disabled=true; const st=$("#st",v); let texts=[], imgs=[];
    for(const s of sel){ const [k,id]=s.split(":");
      if(k==="w"){ st.textContent="Đang chuẩn bị "+id+"…"; await window.VOCAB.load(id); const w=W.find(x=>x.id===id); w.topics.forEach(([tid])=>{ const t=window.VOCAB.TOPICS[tid]; if(!t) return; t.branches.forEach(br=>br.words.forEach(x=>{ texts.push(x[0]); if(x[5]) texts.push(x[5]); const u=window.Art&&Art.url&&Art.url(x[4]||br.e); if(u) imgs.push(u); })); }); }
      else { const e=extra.find(x=>x[0]===id); texts=texts.concat(e[2]()); } }
    const urls=[...new Set(texts.map(t=>Speech.clipUrl(t)).filter(Boolean).concat(imgs))];
    await pull(urls,(d,n)=>{ $("#pb",v).style.width=(d/n*100)+"%"; st.textContent=`Đã tải ${d}/${n} tệp`; });
    sel.forEach(s=>f.off[s]=1); A.save(); st.textContent=`Xong! ${urls.length} tệp đã sẵn sàng offline.`; b.disabled=false; A.toast("Đã tải xong để học offline"); };
});
})();
