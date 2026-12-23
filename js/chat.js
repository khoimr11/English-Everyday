/* English Everyday — Conversation room: talk with the coach by voice, get instant pronunciation fixes */
(function(){
const A = window.App, {route,view,$,$$,esc,shuffle,backLink,reveal} = A;
const ic = A.ic;
const cfg = window.EE_CONFIG || {};
const aiOn = () => !!(cfg.aiEndpoint && window.Cloud && Cloud.user);
const nameAscii = () => (Fun.name()||"").normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/đ/g,"d").replace(/Đ/g,"D");
const personal = s => s.replace(/\bMinh\b(?! Anh)/g, nameAscii()||"Minh");

/* ---------------- list ---------------- */
route(/^\/chat$/, ()=>{
  const v=view(); const hist=(A.state.chats||[]).slice(-5).reverse();
  v.innerHTML=`${backLink("/speak","Luyện nói")}
  <section class="hero blk c-olive-d reveal"><div class="hero-flex"><div style="flex:1">
    <div class="eyebrow" style="color:#F2E6D2">Phòng trò chuyện</div><h1 class="display" style="margin-top:8px">Nói chuyện với Cacao</h1>
    <p class="sub" style="color:inherit">Cacao hỏi, bạn trả lời bằng giọng nói. Từ nào phát âm chưa chuẩn sẽ được chỉnh ngay, có mẫu để nghe và nói lại cho đến khi đúng.</p></div>
    <div class="hero-m">${Fun.mascot("happy",140,"float")}</div></div></section>
  ${cfg.aiEndpoint?`<section class="section"><a class="glass task reveal" href="${aiOn()?"#/chat/ai":"#/account"}"><span class="tile-ic blk c-terra">${ic("star",'width="22" height="22"')}</span><span class="t"><b>Trò chuyện tự do với AI</b><span>${aiOn()?"Nói bất cứ chủ đề nào, Cacao trả lời và sửa câu theo thời gian thực":"Đăng nhập để mở chế độ AI"}</span></span><span class="go">${ic("chev",'width="18" height="18"')}</span></a></section>`:""}
  <section class="section sx-wrap" id="chatx"></section>
  ${hist.length?`<section class="section"><div class="section-head reveal"><h2>Gần đây</h2></div><div class="glass reveal" style="padding:6px">${hist.map(h=>`<div class="task"><span class="t"><b>${esc(h.title)}</b><span>${h.d} · ${h.turns} lượt · phát âm ${h.avg||"–"} · sửa ${h.fixed||0} từ</span></span></div>`).join("")}</div></section>`:""}`;
  const COLS=["sand","clay","sage","tan","rose","terra","taupe","olive"];
  const bestOf={}; (A.state.chats||[]).forEach(x=>{ bestOf[x.id]=Math.max(bestOf[x.id]||0,x.avg||0); });
  const list=CHATS.filter(c=>!c.boss);
  A.listFilter({box:$("#chatx",v),key:"chatFilter",items:list,placeholder:"Tìm tình huống… (vd: khách sạn)",
    unit:"tình huống",searchText:c=>[c.title,`${c.cat||""} ${c.intro||""} ${((c.turns[0]||{}).b||"").split(/\s+/,30).join(" ")} ${(c.turns[0]||{}).vi||""}`],
    render:c=>{ const k=CHATS.indexOf(c), best=bestOf[c.id]; return `<a class="tile swatch blk c-${COLS[k%8]}" href="#/chat/${c.id}"><div class="row between"><span class="badge">${c.level} · ${c.turns.length} lượt</span>${best?`<span class="badge">${best}</span>`:""}</div><div class="foot"><h4>${esc(c.title)}</h4><span class="rule"></span><p>${esc(c.intro)}</p></div></a>`; }});
  reveal(v);

});

/* ---------------- conversation screen ---------------- */
route(/^\/chat\/(\w+)$/, id=>{
  const isAI = id==="ai"; const sc = isAI ? null : CHATS.find(c=>c.id===id);
  if (!isAI && !sc) return A.go("/chat");
  if (isAI && !aiOn()) return A.go("/account");
  const v=view(); let hints=true, trans=false, idx=0, scores=[], fixed=[], spoken=0, history=[], busy=false, ended=false;
  Fun.sessionStart();
  v.innerHTML=`<div class="chat-top row between">${sc&&sc.boss?backLink("/journey","Hành trình"):backLink("/chat","Phòng trò chuyện")}
      <div class="row" style="gap:6px"><button class="btn sm" id="tHint" aria-pressed="true">Gợi ý</button><button class="btn sm" id="tTr" aria-pressed="false">Dịch</button>${isAI?`<button class="btn sm" id="tEnd">Kết thúc</button>`:""}</div></div>
    <div class="chat-head reveal"><div class="row">${Fun.mascot("happy",54)}<div><b>${isAI?"Cacao · AI coach":esc(sc.title)}</b><div class="small muted">${isAI?"Trò chuyện tự do, nói bất cứ điều gì":esc(sc.intro)}</div></div></div></div>
    <div class="chat-log" id="log" aria-live="polite"></div>
    <div class="composer glass strong" id="comp">
      <div id="sugg" class="sugg"></div>
      <div class="row" style="gap:10px;align-items:center">
        <button class="btn icon" id="kb" aria-label="Gõ phím">${ic("keyboard")}</button>
        <div class="live small" id="live">Chạm micro và trả lời</div>
        <button class="btn primary mic icon" id="mic" aria-label="Nói">${ic("mic")}</button>
      </div>
      <form id="tf" class="row" style="gap:8px;margin-top:10px" hidden><input class="input" id="ti" placeholder="Gõ câu trả lời bằng tiếng Anh…" autocomplete="off" aria-label="Câu trả lời"><button class="btn primary" type="submit" aria-label="Gửi">${ic("send")}</button></form>
    </div>`;
  document.body.appendChild($("#comp",v)); // keep the composer fixed above the tab bar
  const log=$("#log",v), sugg=$("#sugg"), live=$("#live"), mic=$("#mic"), tf=$("#tf"), ti=$("#ti");
  const scroll=()=>requestAnimationFrame(()=>{ const last=log.lastElementChild; last&&last.scrollIntoView({behavior:"smooth",block:"end"}); });
  $("#tHint",v).onclick=e=>{ hints=!hints; e.currentTarget.classList.toggle("primary",hints); e.currentTarget.setAttribute("aria-pressed",hints); sugg.hidden=!hints; };
  $("#tHint",v).classList.add("primary");
  $("#tTr",v).onclick=e=>{ trans=!trans; e.currentTarget.classList.toggle("primary",trans); e.currentTarget.setAttribute("aria-pressed",trans); log.classList.toggle("show-vi",trans); };
  $("#kb").onclick=()=>{ tf.hidden=!tf.hidden; if(!tf.hidden) ti.focus(); };
  if ($("#tEnd",v)) $("#tEnd",v).onclick=()=>finish();

  function bubble(who, html, extra=""){ const d=document.createElement("div"); d.className=`msg ${who}`; d.innerHTML = who==="bot" ? `<div class="av">${Fun.mascot("happy",36)}</div><div class="bub">${html}</div>` : `<div class="bub">${html}</div>${extra}`; log.appendChild(d); scroll(); return d; }
  function setMood(m){ const av=log.querySelector(".msg.bot:last-child .av"); if(av) av.innerHTML=Fun.mascot(m,36); }
  async function botSay(en, vi, mood="happy"){
    const d=bubble("bot", `<div class="typing"><i></i><i></i><i></i></div>`); await new Promise(r=>App.later(r,520));
    d.querySelector(".bub").innerHTML=`<div class="en">${A.wordSpans(en)}</div>${vi?`<div class="vi">${esc(vi)}</div>`:""}<button class="btn sm ghost replay" data-say="${esc(en)}" aria-label="Nghe lại">${ic("speaker",'width="14" height="14"')}</button>`;
    d.querySelector(".av").innerHTML=Fun.mascot(mood,36);
    $$(".w",d).forEach(w=>w.onclick=()=>{ const r=w.getBoundingClientRect(); A.popWord(w.textContent,r.left+r.width/2,r.bottom); });
    scroll(); await Speech.speak(en);
  }
  function showSugg(list){ sugg.innerHTML = list.length?`<div class="small muted" style="margin-bottom:6px">Gợi ý trả lời · chạm để nghe</div>`+list.map(s=>`<button class="sg" data-s="${esc(s)}">${esc(s)}</button>`).join(""):""; $$(".sg",sugg).forEach(b=>b.onclick=()=>Speech.speak(b.dataset.s)); sugg.hidden=!hints; }

  /* get one answer from the learner: voice or keyboard */
  let waiter=null;
  function ask(){ return new Promise(res=>{ waiter=res; mic.disabled=false; live.textContent = Speech.srOK?"Chạm micro và trả lời":"Trình duyệt chưa hỗ trợ nhận giọng nói. Hãy gõ câu trả lời."; if(!Speech.srOK) { tf.hidden=false; } }); }
  let ctl=null;
  mic.onclick=async()=>{
    if (ctl){ ctl.stop(); return; }
    if (!waiter || busy) return;
    if (!Speech.srOK){ tf.hidden=false; ti.focus(); return; }
    Speech.stop(); mic.classList.add("rec"); mic.innerHTML=ic("stop"); live.textContent="Đang nghe…";
    ctl=Speech.listen({onInterim:t=>live.textContent="“"+t+"”"});
    const res=await ctl.promise; ctl=null; mic.classList.remove("rec"); mic.innerHTML=ic("mic");
    if (res.error==="not-allowed"){ live.textContent="Chưa cho phép micro. Bấm ổ khóa trên thanh địa chỉ để cho phép, hoặc gõ phím."; return; }
    const text=(res.alts[0]&&res.alts[0].text)||"";
    if (!text){ live.textContent="Mình chưa nghe rõ, bạn nói lại to hơn nhé."; Fun.sfx("wrong"); return; }
    const w=waiter; waiter=null; live.textContent=""; w({text,res,typed:false});
  };
  tf.onsubmit=e=>{ e.preventDefault(); const t=ti.value.trim(); if(!t||!waiter) return; ti.value=""; const w=waiter; waiter=null; w({text:t,res:{alts:[{text:t,conf:1}],duration:0},typed:true}); };

  /* word-level instant fix */
  async function fixWord(word, tip){
    return new Promise(done=>{
      const d=bubble("fix",`<div class="fix-card"><div class="row between"><b>Sửa ngay: <span class="fw">${esc(word)}</span> ${A.DICT[word]?`<span class="ipa" style="font-size:15px">/${esc(A.DICT[word].ipa)}/</span>`:""}</b>${Fun.mascot("think",40)}</div>
        <div class="small" style="margin:6px 0 10px">${tip}</div>
        <div class="row wrap" style="gap:8px"><button class="btn sm" data-say="${esc(word)}" data-slow>${ic("turtle",'width="14" height="14"')} Nghe chậm</button><button class="btn sm primary" data-a="try">${ic("mic",'width="14" height="14"')} Nói lại từ này</button><button class="btn sm ghost" data-a="skip">Bỏ qua</button></div>
        <div class="small" data-a="out" style="margin-top:8px"></div></div>`);
      let tries=0; const out=$('[data-a="out"]',d), tryB=$('[data-a="try"]',d);
      Speech.speak(word,{slow:true});
      $('[data-a="skip"]',d).onclick=()=>{ d.classList.add("done"); done(false); };
      tryB.onclick=async()=>{
        if (!Speech.srOK){ done(false); return; }
        tryB.disabled=true; tryB.classList.add("rec"); out.textContent="Đang nghe…";
        const c=Speech.listen({}); const r=await c.promise; tryB.classList.remove("rec"); tryB.disabled=false; tries++;
        const hw=(r.alts||[]).flatMap(a=>Speech.words(a.text)); const tw=Speech.words(word);
        const ok = tw.every(t=>hw.some(h=>h===t)) || (tw.length===1 && hw.some(h=>Speech.lev(h,tw[0])<=0));
        if (ok){ out.innerHTML=`<span style="color:var(--good);font-weight:700">Chuẩn rồi!</span> Nhớ cảm giác khẩu hình lúc này nhé.`; Fun.sfx("right"); Fun.buzz(20); A.addXP(4); d.classList.add("done"); fixed.push(word); App.later(()=>done(true),700); }
        else { Fun.sfx("wrong"); out.innerHTML = tries<3 ? `Máy nghe thành “${esc((r.alts[0]&&r.alts[0].text)||"…")}”. Nghe chậm lần nữa rồi thử lại.` : `Gần được rồi. Mình ghi lại từ này để luyện sau nhé.`; if (tries>=3){ d.classList.add("done"); App.later(()=>done(false),900); } }
      };
    });
  }
  /* pronunciation check against a target sentence; fixes up to 2 words */
  async function checkPron(target, ans, userBubble){
    if (ans.typed) { spoken++; A.addXP(6); return null; }
    const nm=nameAscii().toLowerCase();
    const sc=Speech.score(target, ans.res); if(!sc) return null;
    scores.push(sc.total); spoken++;
    const ws=Speech.words(target); let k=0;
    userBubble.querySelector(".bub").innerHTML=`<div class="en">${target.split(/\s+/).map(tok=>{ const n=Speech.words(tok); const o=sc.perWord[k]; k+=n.length; const cls=!o?"":o.s==="ok"||(nm&&o.w===nm)?"ok":o.s==="sub"?"sub":"miss"; return `<span class="w ${cls}">${esc(tok)}</span>`; }).join(" ")}</div><div class="pscore ${sc.total>=80?"hi":sc.total>=60?"mid":"lo"}">${sc.total}</div>`;
    const probs=sc.problems.filter(p=>p.w!==nm).slice(0,2);
    A.addXP(Math.max(2,Math.round(sc.total/12)));
    if (sc.total>=85) { Fun.sfx("right"); }
    for (const p of probs){ await fixWord(p.w, p.tip); }
    return sc.total;
  }

  /* ---------------- scripted conversation ---------------- */
  async function runScript(){
    await new Promise(r=>App.later(r,300));
    for (idx=0; idx<sc.turns.length && !ended; idx++){
      const t=sc.turns[idx]; const samples=t.s.map(personal);
      await botSay(personal(t.b), t.vi);
      showSugg(samples);
      let ans=await ask(); let tries=0;
      while (Speech.words(ans.text).length<2 && tries<1 && !/^(yes|no|sure|okay|thanks?|thank you)\b/i.test(ans.text.trim())){
        bubble("user",`<div class="en">${esc(ans.text)}</div>`); tries++;
        await botSay("Could you say a little more?","Bạn nói thêm một chút được không?","think"); ans=await ask();
      }
      sugg.innerHTML="";
      const ub=bubble("user",`<div class="en">${esc(ans.text)}</div>`);
      // which sample did they try?
      const hw=Speech.words(ans.text); let best=null, bestSim=0;
      for (const s of samples){ const al=Speech.align(Speech.words(s),hw); const okN=al.ops.filter(o=>o.s==="ok").length; const sim=okN/Math.max(Speech.words(s).length,hw.length); if(sim>bestSim){bestSim=sim;best=s;} }
      if (bestSim>=.5) await checkPron(best, ans, ub);
      else {
        spoken++; A.addXP(6);
        const issues=A.COMMON.filter(([re])=>re.test(ans.text)).map(([re,msg])=>`“${esc(ans.text.match(re)[0])}” → ${msg}`);
        if (issues.length) bubble("fix",`<div class="fix-card"><b>Sửa câu</b><div class="small" style="margin-top:4px">${issues.join("<br>")}</div></div>`);
        // offer the natural version to practise
        const model=samples[0];
        const d=bubble("fix",`<div class="fix-card"><div class="small muted">Câu trả lời của bạn ổn. Một cách nói tự nhiên khác:</div><div class="en" style="margin:4px 0 8px;font-weight:600">${esc(model)}</div>
          <div class="row wrap" style="gap:8px"><button class="btn sm" data-say="${esc(model)}">${ic("speaker",'width="14" height="14"')} Nghe</button><button class="btn sm primary" data-a="say">${ic("mic",'width="14" height="14"')} Nói thử câu này</button><button class="btn sm ghost" data-a="next">Tiếp tục</button></div></div>`);
        await new Promise(res=>{
          $('[data-a="next"]',d).onclick=()=>{ d.classList.add("done"); res(); };
          $('[data-a="say"]',d).onclick=async()=>{ d.classList.add("done"); showSugg([model]); const a2=await ask(); sugg.innerHTML=""; const ub2=bubble("user",`<div class="en">${esc(a2.text)}</div>`); await checkPron(model,a2,ub2); res(); };
        });
      }
      if (idx<sc.turns.length-1 && t.r) await botSay(t.r, "", scores.length&&scores[scores.length-1]>=80?"cheer":"happy");
    }
    finish();
  }

  /* ---------------- AI conversation ---------------- */
  async function runAI(){
    const opener=`Hi ${nameAscii()||"there"}! I'm Cacao. What would you like to talk about today? Work, travel, or your weekend?`;
    history.push({role:"assistant",content:opener});
    await botSay(opener,"Chào bạn! Hôm nay bạn muốn nói về chủ đề gì? Công việc, du lịch hay cuối tuần?");
    showSugg(["Let's talk about my work.","I want to practice for a trip.","Let's talk about my weekend."]);
    while(!ended){
      const ans=await ask(); if (ended) break; sugg.innerHTML="";
      const ub=bubble("user",`<div class="en">${esc(ans.text)}</div>`); spoken++;
      history.push({role:"user",content:ans.text});
      const typing=bubble("bot",`<div class="typing"><i></i><i></i><i></i></div>`);
      let data=null;
      try{
        const token=await Cloud.token();
        const r=await fetch(cfg.aiEndpoint,{method:"POST",signal:AbortSignal.timeout(20000),headers:{"Content-Type":"application/json",Authorization:"Bearer "+token,apikey:cfg.supabaseAnonKey},body:JSON.stringify({messages:history.slice(-16),name:Fun.name(),level:A.state.profile.level,industries:A.state.industries})});
        if(!r.ok) throw new Error("HTTP "+r.status); data=await r.json(); if(!data.reply) throw new Error("phản hồi trống");
      }catch(e){ typing.remove(); bubble("fix",`<div class="fix-card">Không kết nối được AI. Thử lại sau hoặc dùng các tình huống có sẵn.</div>`); continue; }
      typing.remove();
      if (!ans.typed){ // score what they said against their own words to surface unclear words
        const sc=Speech.score(ans.text, ans.res); if(sc && sc.conf) scores.push(Math.round(sc.conf*.4+sc.fluency*.6));
      }
      A.addXP(8);
      if (data.correction && data.correction.needed && data.correction.better){
        const better=data.correction.better;
        const d=bubble("fix",`<div class="fix-card"><b>Cách nói đúng hơn</b><div class="en" style="margin:4px 0;font-weight:600">${esc(better)}</div><div class="small">${esc(data.correction.explain_vi||"")}</div>
          <div class="row wrap" style="gap:8px;margin-top:8px"><button class="btn sm" data-say="${esc(better)}">${ic("speaker",'width="14" height="14"')} Nghe</button><button class="btn sm primary" data-a="say">${ic("mic",'width="14" height="14"')} Nói lại câu đúng</button><button class="btn sm ghost" data-a="next">Tiếp tục</button></div></div>`);
        await new Promise(res=>{ $('[data-a="next"]',d).onclick=()=>{ d.classList.add("done"); res(); };
          $('[data-a="say"]',d).onclick=async()=>{ d.classList.add("done"); showSugg([better]); const a2=await ask(); sugg.innerHTML=""; const ub2=bubble("user",`<div class="en">${esc(a2.text)}</div>`); await checkPron(better,a2,ub2); res(); }; });
      }
      history.push({role:"assistant",content:data.reply});
      await botSay(data.reply, data.reply_vi||"", data.mood||"happy");
      showSugg((data.suggestions||[]).slice(0,3));
    }
  }

  function finish(){
    if (ended && $(".chat-sum",v)) return; ended=true; if (waiter){ const w=waiter; waiter=null; }
    const avg=scores.length?Math.round(scores.reduce((a,b)=>a+b,0)/scores.length):null;
    const rec={id:isAI?"ai":sc.id,title:isAI?"Trò chuyện tự do với AI":sc.title,d:A.ymd(),turns:spoken,avg,fixed:fixed.length};
    A.state.chats=[...(A.state.chats||[]),rec]; A.weekBump&&A.weekBump("chat"); const t=A.todayRec(); if(!t.extras.includes("chat")) t.extras.push("chat"); A.addXP(20); A.save(); const gb = window.Game ? Game.onChat(rec) : "";
    const cp=$("#comp"); if(cp) cp.remove();
    const box=document.createElement("div"); box.className="chat-sum"; log.appendChild(box);
    box.innerHTML=Fun.result(avg??80,`<p class="muted small">${spoken} lượt nói${avg!=null?` · phát âm trung bình ${avg}`:""}${fixed.length?` · đã sửa: ${fixed.map(esc).join(", ")}`:""}</p>
      <div class="row wrap" style="justify-content:center;margin-top:14px">${gb||`<a class="btn" href="#/chat">Chọn tình huống khác</a>`}<button class="btn primary" onclick="location.reload()">Nói lại</button></div>`, isAI?"Trò chuyện với AI":sc.title); if(avg==null) box.querySelectorAll(".score,.stars").forEach(e=>e.remove());
    scroll();
  }
  (isAI?runAI:runScript)();
});
})();
