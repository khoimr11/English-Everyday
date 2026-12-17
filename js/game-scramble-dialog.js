/* Cacao English: "Xếp lại hội thoại" game, route /game/dialog */
(function(){
const A=window.App; if(!A) return;
const {route,view,$,$$,esc}=A;
const R=5, MINL=4, MAXL=6;
const best=()=>(A.state&&A.state.flags&&A.state.flags.dialogBest)||0;
const mascot=(m)=>{ try{ return window.Fun&&Fun.mascot?Fun.mascot(m,110,"float"):""; }catch(e){ return ""; } };
const sfx=k=>{ try{ window.Fun&&Fun.sfx&&Fun.sfx(k); }catch(e){} };
const say=t=>{ try{ if(window.Speech&&Speech.speak) Speech.speak(t); }catch(e){} };
const GEN=/^(thanks?\b|thank you\b|sounds (good|great)|that (is|sounds) (a |so )?(good|great|nice|kind)|(yes|no|sure|okay|ok)[,.! ]*(please)?[.!]?$|of course|here you are|you are welcome)/i;
const okStr=s=>typeof s==="string"&&s.trim().length>0&&s.length<=90;

// Làm phẳng hội thoại: bot, trả lời mẫu, bot, trả lời mẫu...
function flatten(c){
  const out=[];
  (Array.isArray(c&&c.turns)?c.turns:[]).forEach(t=>{
    if(!t||!okStr(t.b)||!Array.isArray(t.s)||!okStr(t.s[0])) { out.push(null); return; }
    out.push({en:t.b.trim(),vi:typeof t.vi==="string"?t.vi:"",bot:true});
    out.push({en:t.s[0].trim(),vi:"",bot:false});
  });
  return out;
}
function makeRound(used){
  const chats=Array.isArray(window.CHATS)?window.CHATS:[];
  for(const c of A.shuffle(chats)){
    if(!c||used.has(c.id)) continue;
    const flat=flatten(c); if(flat.length<MINL) continue;
    // các đoạn liên tiếp hợp lệ, bắt đầu từ lời bot
    const opts=[];
    for(let st=0;st<flat.length;st+=2) for(let n=MINL;n<=MAXL;n++){
      const seg=flat.slice(st,st+n); if(seg.length<n||seg.some(x=>!x)) break;
      if(new Set(seg.map(x=>x.en.toLowerCase())).size<n) continue;
      if(seg.filter(x=>!x.bot&&GEN.test(x.en)).length>1) continue;
      opts.push(seg);
    }
    if(!opts.length) continue;
    const seg=opts[Math.floor(Math.random()*opts.length)];
    const lines=seg.map((x,i)=>({...x,i}));
    let order=A.shuffle(lines.map(x=>x.i)), tries=0;
    while(order.every((v,i)=>v===i)&&tries++<10) order=A.shuffle(order);
    if(order.every((v,i)=>v===i)) continue;
    return {id:c.id,title:c.title||"",lines,order};
  }
  return null;
}
function makeSet(){
  const used=new Set(), out=[];
  for(let k=0;k<R;k++){ const r=makeRound(used); if(!r) break; used.add(r.id); out.push(r); }
  return out;
}
const spk=(i)=>`<button class="btn ghost sm dlg-spk" data-say="${i}" aria-label="Nghe" style="min-width:44px;min-height:44px;flex:none;padding:0">🔊</button>`;
const card="display:flex;align-items:center;gap:8px;width:100%";
const txt="flex:1;min-width:0;text-align:left;overflow-wrap:anywhere;line-height:1.4";

route(/^\/game\/dialog$/, ()=>{
  const v=view();
  v.innerHTML=`${A.backLink("/train","Luyện tập")}<section class="glass gm-end">${mascot("happy")}
  <h1 class="display">Xếp lại hội thoại</h1><p>${R} đoạn hội thoại bị xáo trộn. Chạm từng câu theo đúng thứ tự, bấm 🔊 để nghe gợi ý.</p>
  <p>Kỷ lục: ${best()}/${R}</p>
  <div class="gm-row"><button class="btn primary" id="dlgGo">Bắt đầu</button></div></section>`;
  $("#dlgGo",v).onclick=()=>play(v);
});

function play(v){
  const qs=makeSet();
  if(qs.length<1){
    v.innerHTML=`${A.backLink("/train","Luyện tập")}<section class="glass gm-end"><p>Chưa có hội thoại để chơi. Bạn thử lại sau nhé.</p><div class="gm-row"><a class="btn primary" href="#/train">Quay lại</a></div></section>`;
    return;
  }
  let k=0, score=0, locked=false, done=false, placed=[];
  v.innerHTML=`${A.backLink("/train","Thoát")}<div class="gm-top"><div class="gm-stat"><small>Đoạn</small><span id="dlgN"></span></div>
  <div class="gm-stat" style="text-align:right"><small>Điểm</small><span id="dlgS">0</span></div></div>
  <div class="gm-bar"><i></i></div><div id="dlgQ"></div><div id="dlgFb"></div>`;
  const wire=()=>$$(".dlg-spk",v).forEach(b=>b.onclick=e=>{ e.stopPropagation(); const l=qs[k].lines[+b.dataset.say]; if(l) say(l.en); });

  function round(){
    if(done) return; const x=qs[k]; locked=false; placed=[];
    $("#dlgN",v).textContent=`${k+1}/${qs.length}`; $(".gm-bar i",v).style.transform=`scaleX(${(k+1)/qs.length})`;
    $("#dlgFb",v).innerHTML="";
    $("#dlgQ",v).innerHTML=`<section class="glass gm-end" style="margin-top:12px;padding:16px 12px">
      <p style="font-weight:800;font-size:12px;letter-spacing:.06em;color:var(--accent)">XẾP ĐÚNG THỨ TỰ</p>
      <div id="dlgSlots" style="display:grid;gap:8px;margin-top:8px;text-align:left"></div></section>
      <p style="font-weight:700;font-size:12px;color:var(--ink3);margin:14px 2px 0;text-transform:uppercase;letter-spacing:.04em">Các câu</p>
      <div class="gm-opts" id="dlgPool"></div>`;
    paint();
  }
  function paint(){
    const x=qs[k], n=x.lines.length;
    $("#dlgSlots",v).innerHTML=Array.from({length:n},(_,p)=>{
      const li=placed[p];
      if(li===undefined) return `<div style="${card};min-height:50px;border:2px dashed var(--stroke);border-radius:var(--r-lg);padding:8px 12px;color:var(--ink3);font-weight:700">${p+1}</div>`;
      const l=x.lines[li];
      return `<div style="${card}"><button class="gm-opt dlg-slot" data-p="${p}" style="${card};text-align:left;border-color:var(--accent)"><b style="color:var(--accent);flex:none">${p+1}</b><span style="${txt}">${esc(l.en)}</span></button>${spk(li)}</div>`;
    }).join("");
    $("#dlgPool",v).innerHTML=x.order.map(li=>{
      const on=placed.includes(li);
      return `<div style="${card}"><button class="gm-opt dlg-pick" data-i="${li}" ${on?"disabled":""} style="${card};${on?"opacity:.35":""}"><span style="${txt}">${esc(x.lines[li].en)}</span></button>${spk(li)}</div>`;
    }).join("");
    $$(".dlg-pick",v).forEach(b=>b.onclick=()=>{ if(locked||done) return; const i=+b.dataset.i; if(placed.includes(i)) return; placed.push(i); paint(); if(placed.length===n) check(); });
    $$(".dlg-slot",v).forEach(b=>b.onclick=()=>{ if(locked||done) return; placed.splice(+b.dataset.p,1); paint(); });
    wire();
  }
  function check(){
    locked=true; const x=qs[k], n=x.lines.length;
    const ok=placed.every((li,p)=>li===p);
    if(ok) score++; $("#dlgS",v).textContent=score; sfx(ok?"right":"wrong");
    const last=k>=qs.length-1;
    // hiện thứ tự đúng, kèm nghĩa tiếng Việt cho lời bot
    $("#dlgQ",v).innerHTML=`<section class="glass gm-end" style="margin-top:12px;padding:16px 12px">
      <p style="font-weight:800;font-size:12px;letter-spacing:.06em;color:${ok?"var(--good)":"var(--accent)"}">${ok?"ĐÚNG THỨ TỰ":"THỨ TỰ ĐÚNG"}</p>
      <div style="display:grid;gap:8px;margin-top:8px;text-align:left">${x.lines.map((l,p)=>{
        const right=placed[p]===p;
        return `<div style="${card};align-items:flex-start;padding:8px 10px;border-radius:var(--r-lg);border:1px solid var(--stroke);background:color-mix(in oklab,var(--${right?"good":"bad"}) 22%,var(--surface-hi))">
        <b style="flex:none;color:var(--ink)">${p+1}</b><div style="${txt};color:var(--ink)"><span>${esc(l.en)}</span>
        <small style="display:block;color:var(--ink2);margin-top:2px">${l.bot?"Bot":"Bạn"}${l.bot&&l.vi?" · "+esc(l.vi):""}</small></div>${spk(p)}</div>`; }).join("")}</div></section>`;
    $("#dlgFb",v).innerHTML=`<div class="st-fb">${ok?"Chính xác! Bạn xếp đúng cả đoạn.":"Chưa đúng rồi. Đây là thứ tự đúng của đoạn hội thoại."}</div>
    <div class="gm-row"><button class="btn primary" id="dlgNext">${last?"Xem kết quả":"Đoạn tiếp"}</button></div>`;
    wire();
    $("#dlgNext",v).onclick=()=>{ if(last) end(); else { k++; round(); } };
  }
  function end(){
    if(done) return; done=true;
    const f=A.state.flags||(A.state.flags={}), prev=f.dialogBest||0, nb=score>prev; if(nb) f.dialogBest=score;
    const xp=5+score*2; A.addXP(xp); A.save(); sfx("level"); if(nb&&score>0&&A.confetti) A.confetti();
    v.innerHTML=`${A.backLink("/train","Luyện tập")}<section class="glass gm-end">${mascot(score>=4?"cheer":score>=2?"happy":"think")}
    <div class="big">${score}/${qs.length}</div><p>${nb&&score>0?"Kỷ lục mới!":"Kỷ lục: "+prev+"/"+R}</p><p>+${xp} XP</p>
    <div class="gm-row"><button class="btn primary" id="gmAgain">Chơi lại</button><a class="btn ghost" href="#/train">Xong</a></div></section>`;
    $("#gmAgain",v).onclick=()=>A.render();
  }
  round();
}
window.__dialogData={makeSet};
})();
