/* Cacao English — Âm khó với người Việt: 8 âm, mỗi âm có mẹo đặt miệng, 6 cặp tối thiểu, bài luyện 12 câu (3 kiểu trộn) + 3 lượt nói theo.
   Route: #/practice/sounds và #/practice/sounds/<âm>. Điểm cao nhất lưu ở state.flags.sounds.
   Mỗi dòng cặp: từ A|nghĩa|âm A|từ B|nghĩa|âm B */
(function(){
const A = window.App; if (!A) return;
const {route,view,$,$$,esc} = A;

if (!document.querySelector('link[href*="css/drill.css"]')){ const l=document.createElement("link"); l.rel="stylesheet"; l.href="css/drill.css"; document.head.appendChild(l); }
if (!document.getElementById("snd-style")){
  const s=document.createElement("style"); s.id="snd-style";
  s.textContent=`
.snd-wrap{padding-bottom:110px}
.snd-tip,.snd-fb{padding:14px;border-radius:var(--r-lg);border:1px solid var(--stroke);border-left:5px solid var(--accent);background:var(--surface-hi);color:var(--ink);margin-bottom:12px;font-size:15px;line-height:1.55;overflow-wrap:anywhere}
.snd-fb{margin-top:12px;border-left-color:var(--good)}
.snd-fb.bad{border-left-color:var(--bad)}
.snd-pair{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px}
.snd-w{display:flex;gap:8px;align-items:center;justify-content:space-between;width:100%;min-height:56px;padding:8px 12px;border-radius:var(--r-md);border:1px solid var(--stroke);background:var(--surface-hi);color:var(--ink);text-align:left;cursor:pointer;font:inherit}
.snd-w>span{min-width:0;overflow-wrap:anywhere}
.snd-w b{display:block;font-size:18px}
.snd-w small{display:block;font-size:12.5px;color:var(--ink2)}
.snd-row{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:12px}
.snd-row .btn{min-height:44px}
.snd-mic.rec{background:var(--bad);color:#fff}
.snd-note{margin-top:8px;font-size:14px;color:var(--ink2);text-align:center}
.snd-miss{display:grid;gap:8px;margin:14px 0;text-align:left}
`;
  document.head.appendChild(s);
}

const TITLE="Âm khó với người Việt", BASE="/practice/sounds", PASS=70;
const RAW=[
{id:"th", e:"👅", name:"/θ/ và /t/", sub:"three, tree",
 tip:"/θ/: đặt đầu lưỡi chạm nhẹ giữa hai hàm răng rồi đẩy hơi ra, không rung cổ. /t/: đầu lưỡi chạm lợi sau răng trên, chặn hơi rồi bật ra. Đừng đọc /θ/ thành \"th\" của tiếng Việt.",
 d:`thought|ý nghĩ|θ|taught|đã dạy|t
three|số ba|θ|tree|cái cây|t
thin|mỏng, gầy|θ|tin|thiếc, hộp thiếc|t
thank|cảm ơn|θ|tank|bể chứa|t
thick|dày|θ|tick|dấu tích|t
math|môn toán|θ|mat|tấm thảm|t`},
{id:"dh", e:"🐝", name:"/ð/ và /d/", sub:"they, day",
 tip:"/ð/: đầu lưỡi đặt giữa hai hàm răng, đẩy hơi và rung cổ, nghe rì rì. /d/: đầu lưỡi chạm lợi trên rồi bật ra một cái. /ð/ kéo dài được, /d/ thì không.",
 d:`they|họ|ð|day|ngày|d
then|sau đó|ð|den|hang ổ|d
those|những cái kia|ð|doze|ngủ gật|d
though|mặc dù|ð|dough|bột nhào|d
there|ở đó|ð|dare|dám|d
breathe|thở|ð|breed|nhân giống|d`},
{id:"sh", e:"🤫", name:"/ʃ/ và /s/", sub:"ship, sip",
 tip:"/ʃ/: chu môi ra như bảo người khác \"suỵt\", lưỡi lùi về sau một chút. /s/: môi dẹt như đang cười mỉm, đầu lưỡi gần lợi trên, hơi xì ra sắc.",
 d:`ship|con tàu|ʃ|sip|nhấp một ngụm|s
she|cô ấy|ʃ|see|nhìn thấy|s
shoe|chiếc giày|ʃ|sue|kiện ra tòa|s
show|cho xem|ʃ|so|vì vậy|s
sheet|tờ giấy|ʃ|seat|chỗ ngồi|s
shell|vỏ sò|ʃ|sell|bán|s`},
{id:"rl", e:"🌀", name:"/r/ và /l/", sub:"right, light",
 tip:"/r/: cong lưỡi về sau, đầu lưỡi không chạm vào đâu, môi hơi tròn. Không rung lưỡi như chữ r tiếng Việt. /l/: đầu lưỡi chạm hẳn vào lợi sau răng trên rồi mới thả ra.",
 d:`right|đúng, bên phải|r|light|ánh sáng|l
road|con đường|r|load|tải hàng|l
rock|tảng đá|r|lock|ổ khóa|l
pray|cầu nguyện|r|play|chơi|l
rate|tỷ lệ|r|late|muộn|l
correct|chính xác|r|collect|thu gom|l`},
{id:"final", e:"🔚", name:"Phụ âm cuối", sub:"bag, back, bat",
 tip:"Tiếng Việt thường nuốt âm cuối, tiếng Anh thì phải đọc ra. Với /k/, /t/, /p/ thì bật nhẹ hơi, với /s/ thì xì hơi, đều không rung cổ, nguyên âm trước ngắn lại. Với /ɡ/, /d/, /b/, /z/: rung cổ và kéo nguyên âm trước dài hơn.",
 d:`bag|cái túi|ɡ|back|cái lưng|k
back|cái lưng|k|bat|con dơi|t
rice|gạo, cơm|s|rise|tăng lên|z
cap|mũ lưỡi trai|p|cab|xe taxi|b
bed|cái giường|d|bet|đặt cược|t
price|giá tiền|s|prize|giải thưởng|z`},
{id:"ii", e:"🐑", name:"/ɪ/ và /iː/", sub:"ship, sheep",
 tip:"/ɪ/: âm ngắn, miệng thả lỏng, nằm giữa \"i\" và \"ê\". /iː/: kéo dài, hai khóe môi căng sang hai bên như đang cười.",
 d:`ship|con tàu|ɪ|sheep|con cừu|iː
live|sống|ɪ|leave|rời đi|iː
sit|ngồi|ɪ|seat|chỗ ngồi|iː
fill|đổ đầy|ɪ|feel|cảm thấy|iː
hit|đánh, đập|ɪ|heat|sức nóng|iː
chip|khoai tây lát|ɪ|cheap|rẻ|iː`},
{id:"ae", e:"🍎", name:"/æ/ và /e/", sub:"bad, bed",
 tip:"/æ/: mở miệng rộng, hạ hàm xuống, môi kéo ngang, âm nằm giữa \"a\" và \"e\". /e/: miệng chỉ mở vừa, gần giống \"e\" tiếng Việt và ngắn hơn.",
 d:`bad|tệ|æ|bed|cái giường|e
man|một người đàn ông|æ|men|nhiều người đàn ông|e
pan|cái chảo|æ|pen|cây bút|e
had|đã có|æ|head|cái đầu|e
sat|đã ngồi|æ|set|bộ, đặt|e
sand|cát|æ|send|gửi|e`},
{id:"cluster", e:"🧩", name:"Cụm phụ âm", sub:"street, strengths, texts", onlyA:true,
 tip:"Đọc liền các phụ âm, không chen thêm \"ơ\" vào giữa và không bỏ bớt âm nào. Tập từ chậm đến nhanh: s, st, street. Với đuôi như texts, giữ đủ /k s t s/.",
 d:`street|đường phố|str|seat|chỗ ngồi|s
stream|dòng suối|str|steam|hơi nước|st
spray|xịt, phun|spr|pray|cầu nguyện|pr
texts|các tin nhắn|ksts|text|một tin nhắn|kst
strengths|các điểm mạnh|ŋθs|strength|sức mạnh|ŋθ
months|nhiều tháng|nθs|month|một tháng|nθ`}
];
const UNITS=RAW.map(u=>({...u, p:u.d.split("\n").map(l=>{ const c=l.split("|"); return [{w:c[0],vi:c[1],s:c[2]},{w:c[3],vi:c[4],s:c[5]}]; })}));

/* "live" đứng một mình dễ bị đọc thành /laɪv/, nên cả cặp được đọc kèm "to" để không lộ đáp án */
const SAY={live:"to live",leave:"to leave"};
const sayText=w=>SAY[w]||w;
/* từ đồng âm mà máy nhận dạng hay trả về */
const SAME_SOUND={there:["their","theyre"],right:["write","rite"],road:["rode","rowed"],pray:["prey"]};

const best=id=>(A.state.flags.sounds||{})[id];
const stopSpeak=()=>{ try{ Speech.stop(); }catch(e){} };
const speak=(w,slow)=>{ try{ return Speech.speak(sayText(w),{slow:!!slow}); }catch(e){ return Promise.resolve(); } };
const sfx=n=>{ try{ Fun.sfx(n); }catch(e){} };
const wordBtn=x=>`<button class="snd-w" type="button" data-w="${esc(x.w)}" aria-label="Nghe ${esc(x.w)}"><span><b>${esc(x.w)}</b><small>/${x.s}/ · ${esc(x.vi)}</small></span><span aria-hidden="true">🔊</span></button>`;
const pairRow=p=>`<div class="snd-pair">${wordBtn(p[0])}${wordBtn(p[1])}</div>`;
const bindWords=(root,before)=>$$("[data-w]",root).forEach(b=>b.onclick=()=>{ before&&before(); speak(b.dataset.w); });

/* 12 câu: 4 nghe chọn từ, 4 giống/khác (2 giống 2 khác), 4 chọn từ có âm; sau đó 3 lượt nói theo */
function buildRound(u){
  const coin=()=>Math.random()<.5?0:1;
  const deck=()=>A.shuffle(u.p.slice());
  const L=deck().slice(0,4).map(p=>({t:"listen",p,k:coin()}));
  const sames=A.shuffle([true,true,false,false]);
  const S=deck().slice(0,4).map((p,i)=>{ const k=coin(); return {t:"same",p,same:sames[i],two:sames[i]?[p[k],p[k]]:[p[k],p[1-k]]}; });
  const P=deck().slice(0,4).map(p=>({t:"pick",p,k:u.onlyA?0:coin(),order:A.shuffle([0,1])}));
  const out=[]; for(let i=0;i<4;i++) out.push(L[i],S[i],P[i]);
  return out.concat(deck().slice(0,3).map(p=>({t:"speak",p})));
}

route(/^\/practice\/sounds$/, ()=>{
  const v=view();
  v.innerHTML=`<div class="snd-wrap">${A.backLink("/train","Luyện tập")}<div class="eyebrow">Phát âm</div><h1 class="display">${TITLE}</h1>
    <p class="sub">${UNITS.length} âm người Việt hay nhầm. Mỗi âm có mẹo đặt miệng, 6 cặp từ để so tai và một lượt luyện nghe, nói.</p>
    <div class="dr-list">${UNITS.map(u=>{ const b=best(u.id); return `<a class="dr-row" href="#${BASE}/${u.id}"><span class="e">${u.e}</span><span class="t"><b>${esc(u.name)}</b><span>${esc(u.sub)}</span></span><span class="dr-best ${b==null?"none":""}">${b==null?"Chưa làm":"Tốt nhất "+b+"/15"}</span></a>`; }).join("")}</div></div>`;
});

route(/^\/practice\/sounds\/(\w+)$/, id=>{
  const v=view(), u=UNITS.find(x=>x.id===id);
  if(!u){ v.innerHTML=`${A.backLink(BASE,TITLE)}<p class="sub">Không tìm thấy bài này.</p>`; return; }
  const back=A.backLink(BASE,"Chọn âm khác");
  const gen=A._gen, gone=()=>A._gen!==gen;
  let mic=null, step=0;   // step tăng khi đổi màn, để bỏ qua âm thanh và kết quả micro đến muộn
  const stopMic=()=>{ step++; const h=mic; mic=null; if(h){ try{ h.stop(); }catch(e){} } };
  const leave=()=>{ stopMic(); stopSpeak(); removeEventListener("hashchange",leave); };
  addEventListener("hashchange",leave);

  const lesson=()=>{
    stopMic();
    const b=best(u.id);
    v.innerHTML=`<div class="snd-wrap">${back}<div class="eyebrow">${u.e} ${esc(u.sub)}</div><h1 class="display">${esc(u.name)}</h1>
      <div class="snd-tip"><b>Cách đặt miệng</b><div>${esc(u.tip)}</div></div>
      <p class="sub">Bấm từng từ để nghe và so hai bên.${b==null?"":" Kết quả tốt nhất của bạn: "+b+"/15."}</p>
      ${u.p.map(pairRow).join("")}
      <div class="dr-acts"><button class="btn primary lg" id="sndGo" type="button">Bắt đầu luyện</button></div></div>`;
    bindWords(v);
    $("#sndGo",v).onclick=quiz;
    window.scrollTo(0,0);
  };

  const quiz=()=>{
    const qs=buildRound(u); let i=0, score=0; const missed=[];
    const show=()=>{
      stopMic(); stopSpeak();
      const it=qs[i], my=step, noTTS=!(window.Speech && Speech.ttsOK);
      let body, opts=[], right=0, target=null;
      if(it.t==="listen"){
        target=it.p[it.k]; opts=[it.p[0].w,it.p[1].w]; right=it.k;
        body=`<div class="dr-q"><div class="dr-mode">Bạn nghe thấy từ nào?</div><button class="dr-ear" id="sndPlay" type="button" aria-label="Nghe">🔊</button>
          <div class="snd-row"><button class="btn sm" id="sndSlow" type="button">🐢 Nghe chậm</button></div>${noTTS?`<div class="snd-note">Nếu máy không phát được tiếng, chọn từ có nghĩa: ${esc(target.vi)}</div>`:""}</div>`;
      } else if(it.t==="same"){
        opts=["Giống nhau","Khác nhau"]; right=it.same?0:1;
        body=`<div class="dr-q"><div class="dr-mode">Hai từ này giống hay khác nhau?</div><button class="dr-ear" id="sndPlay" type="button" aria-label="Nghe hai từ">🔊</button>
          <div class="snd-row"><button class="btn sm" id="sndSlow" type="button">🐢 Nghe chậm</button></div>${noTTS?`<div class="snd-note">Máy không phát được tiếng: ${it.two.map(x=>esc(x.w)).join(", ")}</div>`:""}</div>`;
      } else if(it.t==="pick"){
        opts=it.order.map(k=>it.p[k].w); right=it.order.indexOf(it.k);
        body=`<div class="dr-q"><div class="dr-mode">Chọn từ có âm</div><div class="dr-word">/${it.p[it.k].s}/</div></div>`;
      } else {
        target=it.p[0];
        body=`<div class="dr-q"><div class="dr-mode">Nói theo</div><div class="dr-word">${esc(target.w)}</div><div class="snd-note">/${target.s}/ · ${esc(target.vi)}</div>
          <div class="snd-row"><button class="btn sm" id="sndPlay" type="button">🔊 Nghe mẫu</button><button class="btn sm" id="sndSlow" type="button">🐢 Nghe chậm</button></div></div>
          <div id="sndAct"></div><div class="snd-note" id="sndHeard" aria-live="polite"></div>`;
      }
      v.innerHTML=`<div class="snd-wrap">${back}<div class="dr-top"><div class="dr-bar"><i style="width:${i/qs.length*100}%"></i></div><div class="dr-n">${i+1}/${qs.length}</div></div>${body}
        ${opts.length?`<div class="dr-opts">${opts.map((o,k)=>`<button class="opt" type="button" data-k="${k}">${esc(o)}</button>`).join("")}</div>`:""}<div id="sndFb" aria-live="polite"></div></div>`;
      window.scrollTo(0,0);

      let playing=0;
      const play=async slow=>{
        const n=++playing, live=()=>!gone() && step===my && n===playing;
        stopSpeak();
        if(it.t!=="same"){ speak(target.w,slow); return; }
        await speak(it.two[0].w,slow);
        if(live()) A.later(()=>{ if(live()) speak(it.two[1].w,slow); },600);
      };
      const nextBtn=()=>`<div class="dr-acts"><button class="btn primary" id="sndNx" type="button">${i+1<qs.length?"Câu tiếp":"Xem kết quả"}</button></div>`;
      const go=()=>{ i++; i<qs.length?show():end(); };
      const bindNext=()=>{ const nx=$("#sndNx",v); nx.onclick=go; nx.scrollIntoView({behavior:"smooth",block:"nearest"}); };
      const stopListening=()=>{ if(!mic) return; const h=mic; mic=null; try{ h.stop(); }catch(e){} const b=$("#sndRec",v); if(b){ b.classList.remove("rec"); b.textContent="🎙️ Nói"; } };

      if(it.t!=="pick"){
        $("#sndPlay",v).onclick=()=>{ stopListening(); play(false); };
        $("#sndSlow",v).onclick=()=>{ stopListening(); play(true); };
      }
      if(it.t==="listen"||it.t==="same") A.later(()=>{ if(!gone() && step===my && !playing) play(false); },300);

      if(it.t!=="speak"){
        $$(".opt",v).forEach(b=>b.onclick=()=>{
          const k=+b.dataset.k, ok=k===right;
          $$(".opt",v).forEach((o,j)=>{ o.disabled=true; if(j===right) o.classList.add("right"); });
          if(ok) score++; else { b.classList.add("wrong"); missed.push(it.p); }
          sfx(ok?"right":"wrong");
          const note=it.t==="same"?`Bạn vừa nghe: <b>${it.two.map(x=>esc(x.w)).join(", ")}</b>`:it.t==="listen"?`Từ được đọc: <b>${esc(target.w)}</b>`:`<b>${esc(it.p[it.k].w)}</b> có âm /${it.p[it.k].s}/`;
          $("#sndFb",v).innerHTML=`<div class="snd-fb ${ok?"":"bad"}"><b>${ok?"Đúng rồi!":"Chưa đúng."}</b><div>${note}</div></div>${pairRow(it.p)}${nextBtn()}`;
          bindWords($("#sndFb",v),()=>{ playing++; });
          bindNext();
        });
        return;
      }

      /* ---------- nói theo ---------- */
      const act=$("#sndAct",v), heard=$("#sndHeard",v);
      let top=null, settled=false;
      const settle=ok=>{ if(settled) return; settled=true; if(ok) score++; else missed.push(it.p); };
      const selfCheck=note=>{
        stopMic();
        act.innerHTML=`${note?`<p class="snd-note">${note}</p>`:""}<p class="snd-note">Đọc to từ trên, nghe lại mẫu để so rồi tự chấm.</p>
          <div class="dr-acts"><button class="btn primary" id="sndYes" type="button">Mình nói ổn</button><button class="btn" id="sndNo" type="button">Cần luyện thêm</button></div>`;
        $("#sndYes",act).onclick=()=>{ settle(true); sfx("right"); go(); };
        $("#sndNo",act).onclick=()=>{ settle(false); go(); };
      };
      if(!(window.Speech && Speech.srOK)){ selfCheck("Trình duyệt này chưa nhận dạng được giọng nói."); return; }
      const drawMic=()=>{
        act.innerHTML=`<div class="snd-row"><button class="btn primary lg snd-mic" id="sndRec" type="button">🎙️ ${top==null?"Nói":"Nói lại"}</button>${top==null?`<button class="btn sm ghost" id="sndSelf" type="button">Không dùng micro, tự chấm</button>`:""}</div>`;
        const self=$("#sndSelf",act); if(self) self.onclick=()=>{ heard.innerHTML=""; selfCheck(); };
        $("#sndRec",act).onclick=listen;
      };
      const listen=async()=>{
        if(mic){ try{ mic.stop(); }catch(e){} return; }
        const b=$("#sndRec",act); playing++; stopSpeak();
        let h=null; try{ h=Speech.listen({}); }catch(e){}
        if(!h){ selfCheck("Chưa mở được micro."); return; }
        mic=h;
        b.classList.add("rec"); b.textContent="⏺ Đang nghe… (bấm để dừng)";
        A.later(()=>{ if(mic===h){ try{ h.stop(); }catch(e){} } },5000);
        let r=null; try{ r=await h.promise; }catch(e){}
        if(gone() || step!==my || mic!==h) return;
        mic=null;
        if(r && /not-allowed|service-not-allowed|audio-capture|network|language-not-supported/.test(r.error||"") && !(r.alts||[]).length){ selfCheck("Micro hoặc dịch vụ nhận dạng giọng nói đang không dùng được."); return; }
        /* chỉ chấm phương án đầu tiên: nếu xét cả 5 phương án thì đọc nhầm âm vẫn dễ được tính đúng */
        const first=r && r.alts && r.alts[0];
        const said=first?first.text.toLowerCase().replace(/[^a-z0-9 ]/g,"").trim().replace(/^to /,""):"";
        if(!said){ drawMic(); heard.textContent="Chưa nghe rõ. Bạn thử nói lại nhé."; return; }
        const hit=(SAME_SOUND[target.w]||[]).includes(said);
        let sc=null; try{ sc=Speech.score(target.w,{alts:[{text:hit?target.w:said,conf:first.conf}],duration:r.duration}); }catch(e){}
        if(!sc){ selfCheck("Chưa chấm được lượt này."); return; }
        const isFirst=top==null; top=Math.max(top||0,sc.total);
        const ok=top>=PASS; if(isFirst||ok) sfx(ok?"right":"wrong");
        drawMic();
        heard.textContent="Máy nghe được: "+first.text;
        $("#sndFb",v).innerHTML=`<div class="snd-fb ${sc.total>=PASS?"":"bad"}"><b>${sc.total}/100</b> · ${sc.total>=PASS?"Nghe rõ rồi đấy!":ok?"Lần trước đã đạt, từ này vẫn được tính.":`Cần từ ${PASS} điểm. Nghe chậm rồi nói lại nhé.`}</div>${nextBtn()}`;
        bindNext();
        $("#sndNx",v).onclick=()=>{ settle(top>=PASS); go(); };
      };
      drawMic();
    };

    const end=()=>{
      stopMic(); stopSpeak();
      const f=A.state.flags; f.sounds=f.sounds||{}; const prev=f.sounds[u.id], isBest=prev==null||score>prev; if(isBest) f.sounds[u.id]=score;
      const n=qs.length, xp=5+score, great=score>=n*.8, fine=score>=n*.5; A.addXP(xp); A.save();
      if(great){ try{ A.confetti(); Fun.sfx("level"); }catch(e){} }
      const msg=score===n?"Trọn điểm, quá đỉnh!":great?"Rất tốt!":fine?"Khá ổn, làm thêm một lượt nữa nhé.":"Chưa chắc lắm, nghe lại các cặp từ rồi thử lại nhé.";
      const review=[...new Set(missed)], next=UNITS[UNITS.indexOf(u)+1];
      v.innerHTML=`<div class="snd-wrap">${back}<div class="dr-end"><div class="dr-big">${great?"🎉":fine?"👍":"💪"}</div><div class="dr-score">${score}/${n}</div><p class="sub">${msg}${isBest&&prev!=null?" Kỷ lục mới!":""}</p><p class="muted small">+${xp} XP</p>
        ${review.length?`<h3 style="text-align:left;margin:18px 0 0">Cặp từ cần nghe lại (${review.length})</h3><div class="snd-miss">${review.map(pairRow).join("")}</div>`:`<p class="muted">Không sai câu nào.</p>`}
        <div class="dr-acts">${next?`<a class="btn primary" href="#${BASE}/${next.id}">Âm tiếp theo: ${esc(next.name)}</a>`:""}<button class="btn" id="sndAgain" type="button">Luyện lại</button><button class="btn" id="sndRead" type="button">Xem lại cặp từ</button><a class="btn ghost" href="#${BASE}">Chọn âm khác</a></div></div></div>`;
      window.scrollTo(0,0);
      bindWords(v);
      $("#sndAgain",v).onclick=quiz;
      $("#sndRead",v).onclick=lesson;
    };
    show();
  };
  lesson();
});
window.SoundUnits={units:UNITS,buildRound};
})();
