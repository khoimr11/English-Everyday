/* Speech: text-to-speech, speech recognition, recording and pronunciation scoring */
(function(){
const S = window.Speech = {};
let voices = [];
function loadVoices(){ voices = (window.speechSynthesis ? speechSynthesis.getVoices() : []).filter(v=>/^en[-_]/i.test(v.lang)); }
if (window.speechSynthesis){ loadVoices(); try{ speechSynthesis.addEventListener("voiceschanged", loadVoices); }catch(e){ speechSynthesis.onvoiceschanged = loadVoices; } }
const bad = new Set();            // voices that failed on this device (e.g. network voices that are blocked)
let lastU = null;                 // keep a reference so the utterance is not garbage-collected mid-sentence (Chrome bug)

S.voices = () => voices;
S.ttsOK = !!window.speechSynthesis;
S.pickVoice = function(name){
  if (!voices.length) loadVoices();
  const ok = voices.filter(v=>!bad.has(v.name));
  if (name){ const v = ok.find(v=>v.name===name); if (v) return v; }
  const pref = [/Natural.*(Aria|Jenny|Guy|Ava|Andrew)/i,/Samantha/i,/Ava/i,/Allison/i,/Daniel/i,/Karen/i,/Google US English/i,/Alex/i];
  const local = ok.filter(v=>v.localService!==false);
  for (const pool of [local, ok]) for (const re of pref){ const v = pool.find(v=>re.test(v.name)); if (v) return v; }
  return local.find(v=>/en[-_]US/i.test(v.lang)) || local[0] || ok[0] || null;
};
/* Mobile browsers only allow speech/audio after a tap: unlock both on the first touch */
let unlocked = false;
function unlock(){ if (unlocked) return; unlocked = true;
  try{ if (S.ttsOK){ const u=new SpeechSynthesisUtterance(" "); u.volume=0; speechSynthesis.speak(u); } }catch(e){}
  try{ window.Fun && Fun.audioUnlock && Fun.audioUnlock(); }catch(e){}
  try{ if(!player){ player=new Audio(); player.preload="auto"; } player.src="audio/silence.mp3"; const p=player.play(); if(p&&p.catch) p.catch(()=>{}); }catch(e){} }
["pointerdown","touchend","keydown"].forEach(ev=>addEventListener(ev, unlock, {once:false, passive:true, capture:true}));

function say(text, opts, voice, res, attempt){
  const u = new SpeechSynthesisUtterance(text);
  const st = (window.App && App.state.settings) || {};
  if (voice) u.voice = voice;
  u.lang = (voice && voice.lang) || "en-US";
  u.rate = Math.max(.5, Math.min(1.4, (opts.slow ? 0.68 : (st.rate || 0.95)) * (opts.rateMul || 1)));
  u.pitch = 1; u.volume = 1;
  if (opts.onboundary) u.onboundary = opts.onboundary;
  let started = false; u.onstart = ()=>{ started = true; };
  u.onend = ()=>res();
  u.onerror = e=>{ const err=e&&e.error; if (err==="interrupted"||err==="canceled"){ res(); return; }
    if (voice) bad.add(voice.name);
    if (attempt<2) say(text, opts, attempt===0?S.pickVoice(""):null, res, attempt+1); else res(); };
  lastU = u;
  try{ speechSynthesis.resume(); }catch(e){}
  speechSynthesis.speak(u);
  // Chrome sometimes never starts an utterance queued right after cancel(): nudge it once
  setTimeout(()=>{ if (!started && lastU===u && !speechSynthesis.speaking && attempt<2){ speechSynthesis.cancel(); say(text, opts, attempt===0?null:voice, res, attempt+1); } }, 1200);
}
/* Pre-recorded clips (audio/<hash>.mp3) for every word and example: work in every browser, even where speech synthesis is silent */
const norm = t => String(t).trim().replace(/\s+/g," ").toLowerCase();
const fnv = t => { let h=0x811c9dc5; for (let i=0;i<t.length;i++){ h^=t.charCodeAt(i); h=Math.imul(h,0x01000193)>>>0; } return h.toString(16); };
const AUD = new Set(window.AUDIO_INDEX||[]); let player=null, ttsWorks=null;
S.hasClip = t => AUD.has(fnv(norm(t)));
S.clipUrl = t => { const h=fnv(norm(t)); return AUD.has(h)?`audio/${h}.mp3`:null; };
const IOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform==="MacIntel" && navigator.maxTouchPoints>1);
let seq = 0;
function stitch(text){ const out=[]; let hit=0, all=0;
  for (const sent of String(text).split(/(?<=[.!?])\s+/)){ if (!sent.trim()) continue;
    if (S.hasClip(sent)){ out.push(sent); hit+=sent.split(/\s+/).length; all+=sent.split(/\s+/).length; continue; }
    const ws=sent.split(/\s+/).map(w=>w.replace(/^[^A-Za-z0-9']+|[^A-Za-z0-9']+$/g,"")).filter(Boolean);
    for (let i=0;i<ws.length;i++){ all++; const two=ws[i]+" "+(ws[i+1]||"");
      if (ws[i+1] && S.hasClip(two)){ out.push(two); hit+=2; all++; i++; }
      else if (S.hasClip(ws[i])){ out.push(ws[i]); hit++; } } }
  return all && hit/all>=0.5 ? out : null; }
function playClip(text, opts){ return new Promise((res,rej)=>{ const h=fnv(norm(text)); if(!AUD.has(h)) return rej();
  const url=`audio/${h}.mp3`;
  if (navigator.onLine===false){ fetch(url).then(r=>{ if(!r.ok) throw 0; return r.blob(); }).then(bl=>{ if(!player){ player=new Audio(); } player.pause(); if(player._blob) URL.revokeObjectURL(player._blob); player._blob=URL.createObjectURL(bl); player.src=player._blob; player.playbackRate=opts.slow?0.75:1; player.onended=()=>res(); player.onerror=()=>rej(); const p=player.play(); if(p&&p.catch) p.catch(rej); }).catch(rej); return; }
  try{ fetch(url).catch(()=>{}); }catch(e){}
  try{ if(!player){ player=new Audio(); player.preload="auto"; } player.pause(); player.src=url; player.playbackRate=opts.slow?0.75:1; player.defaultPlaybackRate=player.playbackRate;
    player.onended=()=>res(); player.onerror=()=>rej(); const p=player.play(); if(p&&p.catch) p.catch(rej); }catch(e){ rej(e); } }); }
S.speak = function(text, opts={}){
  return new Promise(res=>{
    if (!text){ res(); return; }
    if (S.hasClip(text) && !opts.onboundary){ try{ if (S.ttsOK && (speechSynthesis.speaking||speechSynthesis.pending)) speechSynthesis.cancel(); }catch(e){} playClip(text,opts).then(res,()=>ttsSpeak(text,opts,res)); return; }
    // no clip for the whole text: on iPhone/iPad (speech synthesis is often silent there) stitch clips of its sentences, then of its words
    const pieces = (IOS || !S.ttsOK) ? stitch(text) : null;
    if (pieces && pieces.length){ const my=++seq; (async()=>{ for (const pc of pieces){ if (my!==seq) break; try{ await playClip(pc,opts); }catch(e){} } res(); })(); return; }
    ttsSpeak(text,opts,res);
  });
};
function ttsSpeak(text, opts, res){
    if (!S.ttsOK){ res(); return; }
    const busy = speechSynthesis.speaking || speechSynthesis.pending;
    if (busy) speechSynthesis.cancel();
    const go = ()=>say(String(text), opts, S.pickVoice(((window.App&&App.state.settings)||{}).voice), res, 0);
    busy ? setTimeout(go, 80) : go();
}
S.stop = ()=>{ seq++; try{ if(player) player.pause(); }catch(e){} if (S.ttsOK && (speechSynthesis.speaking||speechSynthesis.pending)) speechSynthesis.cancel(); };

/* ---------- recognition ---------- */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
S.srOK = !!SR;
S.recOK = !!(navigator.mediaDevices && window.MediaRecorder);

/* listen(): resolves {alts:[{text,conf}], duration, audioURL} */
S.listen = function(opts={}){
  let rec, mr, chunks=[], stream, started=performance.now(), firstSpeech=null, lastSpeech=null, stopped=false;
  let resolveFn;
  const result = {alts:[], interim:"", duration:0, audioURL:null};
  const p = new Promise(r=>resolveFn=r);
  async function startRecorder(){
    if (!S.recOK) return;
    try{
      stream = await navigator.mediaDevices.getUserMedia({audio:true});
      if (stopped){ stream.getTracks().forEach(t=>t.stop()); finish(); return; }
      mr = new MediaRecorder(stream); chunks=[];
      mr.ondataavailable = e=>{ if (e.data.size) chunks.push(e.data); };
      mr.onstop = ()=>{ if (chunks.length) result.audioURL = URL.createObjectURL(new Blob(chunks,{type:mr.mimeType||"audio/webm"})); stream.getTracks().forEach(t=>t.stop()); finish(); };
      mr.start();
      if (opts.onLevel){
        const ac = new (window.AudioContext||window.webkitAudioContext)();
        const src = ac.createMediaStreamSource(stream); const an = ac.createAnalyser(); an.fftSize = 256; src.connect(an);
        const buf = new Uint8Array(an.frequencyBinCount);
        (function tick(){ if (stopped){ ac.close(); return; } an.getByteTimeDomainData(buf); let m=0; for (const x of buf) m=Math.max(m,Math.abs(x-128)); opts.onLevel(m/128); requestAnimationFrame(tick); })();
      }
    }catch(e){ result.micError = e.name || "error"; finish(); }
  }
  const mobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  const useRecorder = S.recOK && (!SR || !mobile || opts.forceRecord);
  let pending = 0;
  function finish(){ pending--; if (pending<=0){ result.duration = ((lastSpeech||performance.now()) - (firstSpeech||started))/1000; resolveFn(result); } }
  if (SR){
    pending++;
    rec = new SR(); rec.lang = "en-US"; rec.interimResults = true; rec.maxAlternatives = 5; rec.continuous = !!opts.continuous;
    let finals = [];
    rec.onresult = e=>{
      const now = performance.now(); if (!firstSpeech) firstSpeech = now; lastSpeech = now;
      let interim = "";
      for (let i=e.resultIndex;i<e.results.length;i++){
        const r = e.results[i];
        if (r.isFinal){ finals.push([...r].map(a=>({text:a.transcript.trim(),conf:a.confidence||0}))); }
        else interim += r[0].transcript;
      }
      result.interim = finals.map(f=>f[0].text).join(" ") + " " + interim;
      opts.onInterim && opts.onInterim(result.interim.trim());
    };
    rec.onerror = e=>{ result.error = e.error; };
    rec.onend = ()=>{
      stopped = true;
      if (finals.length===1) result.alts = finals[0];
      else if (finals.length>1){ const joined = finals.map(f=>f[0].text).join(" "); const conf = finals.reduce((s,f)=>s+f[0].conf,0)/finals.length; result.alts = [{text:joined,conf}]; }
      if (mr && mr.state==="recording") mr.stop();
      finish();
    };
    try{ rec.start(); }catch(e){}
  }
  if (useRecorder){ pending++; startRecorder(); }
  if (!SR && !useRecorder){ setTimeout(()=>resolveFn(result),10); }
  return {
    promise:p,
    stop(){ stopped = true;
      if (rec){ try{rec.stop();}catch(e){} }
      else if (mr && mr.state==="recording") mr.stop();
      else if (!mr) resolveFn(result); }
  };
};

/* ---------- text normalisation ---------- */
const ONES=["zero","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve","thirteen","fourteen","fifteen","sixteen","seventeen","eighteen","nineteen"];
const TENS=["","","twenty","thirty","forty","fifty","sixty","seventy","eighty","ninety"];
function n2w(n){
  n = Math.floor(n);
  if (n<20) return ONES[n];
  if (n<100) return TENS[Math.floor(n/10)] + (n%10 ? " "+ONES[n%10] : "");
  if (n<1000) return ONES[Math.floor(n/100)]+" hundred"+(n%100? " "+n2w(n%100):"");
  if (n<1000000) return n2w(Math.floor(n/1000))+" thousand"+(n%1000? " "+n2w(n%1000):"");
  return String(n);
}
S.norm = function(s){
  s = (s||"").toLowerCase()
   .replace(/[’‘`]/g,"'")
   .replace(/\$(\d[\d,]*)/g,"$1 dollars")
   .replace(/(\d)%/g,"$1 percent")
   .replace(/(\d),(\d{3})/g,"$1$2")
   .replace(/(\d+)\.(\d+)/g,(m,a,b)=>n2w(+a)+" point "+b.split("").map(d=>ONES[+d]).join(" "))
   .replace(/\b(\d+)(st|nd|rd|th)\b/g,"$1")
   .replace(/\b(\d+)k\b/g,"$1 k")
   .replace(/\d+/g,m=>n2w(+m))
   .replace(/-/g," ")
   .replace(/[^a-z' ]+/g," ");
  const C = {"i'm":"i am","you're":"you are","we're":"we are","they're":"they are","he's":"he is","she's":"she is","it's":"it is","that's":"that is","there's":"there is","what's":"what is",
   "isn't":"is not","aren't":"are not","wasn't":"was not","weren't":"were not","don't":"do not","doesn't":"does not","didn't":"did not","won't":"will not","can't":"cannot","couldn't":"could not",
   "shouldn't":"should not","mustn't":"must not","haven't":"have not","hasn't":"has not","i'll":"i will","we'll":"we will","you'll":"you will","they'll":"they will","it'll":"it will","he'll":"he will","she'll":"she will",
   "i'd":"i would","we'd":"we would","you'd":"you would","i've":"i have","we've":"we have","you've":"you have","they've":"they have","let's":"let us","here's":"here is"};
  return s.split(/\s+/).filter(Boolean).map(w=>C[w]||w.replace(/'s$/,"").replace(/'/g,"")).join(" ").replace(/\bcan not\b/g,"cannot").replace(/\bok\b/g,"okay").trim();
};
S.words = s => S.norm(s).split(" ").filter(Boolean);

/* Levenshtein alignment on word arrays → ops per target word */
S.align = function(target, heard){
  const n=target.length, m=heard.length, d=[...Array(n+1)].map(()=>Array(m+1).fill(0));
  for (let i=0;i<=n;i++) d[i][0]=i; for (let j=0;j<=m;j++) d[0][j]=j;
  for (let i=1;i<=n;i++) for (let j=1;j<=m;j++){
    const c = target[i-1]===heard[j-1] ? 0 : (similar(target[i-1],heard[j-1]) ? .6 : 1);
    d[i][j] = Math.min(d[i-1][j]+1, d[i][j-1]+1, d[i-1][j-1]+c);
  }
  const ops=[]; let i=n,j=m;
  while(i>0||j>0){
    if (i>0&&j>0){ const c = target[i-1]===heard[j-1]?0:(similar(target[i-1],heard[j-1])?.6:1);
      if (Math.abs(d[i][j]-(d[i-1][j-1]+c))<1e-9){ ops.unshift({t:target[i-1],h:heard[j-1],s:c===0?"ok":"sub"}); i--;j--; continue; } }
    if (i>0 && Math.abs(d[i][j]-(d[i-1][j]+1))<1e-9){ ops.unshift({t:target[i-1],h:null,s:"miss"}); i--; continue; }
    ops.unshift({t:null,h:heard[j-1],s:"extra"}); j--;
  }
  return {ops, dist:d[n][m]};
};
function lev(a,b){ const m=[...Array(a.length+1)].map((_,i)=>[i]); for(let j=1;j<=b.length;j++) m[0][j]=j;
  for(let i=1;i<=a.length;i++) for(let j=1;j<=b.length;j++) m[i][j]=Math.min(m[i-1][j]+1,m[i][j-1]+1,m[i-1][j-1]+(a[i-1]===b[j-1]?0:1)); return m[a.length][b.length]; }
function similar(a,b){ if(!a||!b) return false; const l=lev(a,b); return l<=Math.max(1,Math.floor(Math.max(a.length,b.length)*.34)); }
S.lev = lev;

/* Vietnamese-specific diagnosis for one mispronounced word */
S.diagnose = function(t, h){
  if (!h) return {tip:`Bỏ sót hoặc nói chưa rõ từ <b>${t}</b>. Nghe mẫu chậm rồi nói lại cả câu.`, tag:"miss"};
  const tips = [];
  if (h+"s"===t || h+"es"===t || (t.endsWith("s") && h===t.slice(0,-1))) tips.push(`Thiếu âm cuối <b>/s/</b> hoặc <b>/z/</b> ở <b>${t}</b> — lỗi phổ biến nhất của người Việt. Giữ hơi “xì” ở cuối từ.`);
  else if (t.endsWith("ed") && (h===t.slice(0,-2)||h===t.slice(0,-1))) tips.push(`Thiếu đuôi <b>-ed</b> ở <b>${t}</b>. Đọc /t/, /d/ hoặc /ɪd/ rõ ở cuối.`);
  else if (/[tdkpbg]$/.test(t) && h===t.slice(0,-1)) tips.push(`Nuốt âm cuối <b>/${t.slice(-1)}/</b> ở <b>${t}</b>. Chặn hơi rồi bật nhẹ âm cuối.`);
  if (/^th/.test(t) && /^(t|d|s|f|z)[^h]/.test(h)) tips.push(`Âm <b>/θ/–/ð/</b> trong <b>${t}</b>: đặt đầu lưỡi giữa hai hàm răng rồi thổi hơi.`);
  if (/sh/.test(t) && !/sh/.test(h) && /s/.test(h)) tips.push(`Âm <b>/ʃ/</b> trong <b>${t}</b>: chu môi tròn, đẩy hơi “sh”, không phải /s/.`);
  if (t.replace(/l/g,"r")===h || t.replace(/r/g,"l")===h) tips.push(`Nhầm <b>/l/</b> và <b>/r/</b> trong <b>${t}</b>. /r/ cong lưỡi không chạm vòm; /l/ đầu lưỡi chạm lợi trên.`);
  if (t.replace(/v/g,"w")===h || t.replace(/w/g,"v")===h) tips.push(`Nhầm <b>/v/</b> và <b>/w/</b>: /v/ răng trên chạm môi dưới; /w/ tròn môi.`);
  if (/ee|ea/.test(t) && /i/.test(h) && !/ee|ea/.test(h)) tips.push(`Nguyên âm dài <b>/iː/</b> trong <b>${t}</b>: kéo dài và căng môi hơn.`);
  if (!tips.length) tips.push(`Máy nghe <b>${t}</b> thành “${h}”. Bấm vào từ để nghe mẫu và xem phiên âm.`);
  return {tip:tips.join(" "), tag:"sub"};
};

/* Score a target sentence against recognition alternatives */
S.score = function(target, res){
  const tw = S.words(target);
  let best=null;
  for (const a of (res.alts||[])){
    const hw = S.words(a.text); const al = S.align(tw,hw);
    const ok = al.ops.filter(o=>o.s==="ok").length, sub = al.ops.filter(o=>o.s==="sub").length;
    const acc = (ok + sub*.25)/Math.max(1,tw.length);
    if (!best || acc>best.acc) best = {acc, al, alt:a};
  }
  if (!best) return null;
  const extra = best.al.ops.filter(o=>o.s==="extra").length;
  const accuracy = Math.max(0, best.acc - extra*.03);
  const wps = res.duration>0.3 ? tw.length/res.duration : null;
  const fluency = wps==null ? .8 : (wps<1 ? .55 : wps<1.6 ? .8 : wps<=3.8 ? 1 : .85);
  const conf = best.alt.conf>0 ? best.alt.conf : .85;
  const nBad = best.al.ops.filter(o=>o.t!=null && o.s!=="ok").length;
  const total = Math.max(0, Math.round(100*(accuracy*.78 + fluency*.11 + conf*.11)) - 3*nBad);
  const perWord = best.al.ops.filter(o=>o.t!=null).map(o=>({w:o.t, s:o.s, h:o.h}));
  const problems = perWord.filter(o=>o.s!=="ok").slice(0,4).map(o=>({w:o.w, ...S.diagnose(o.w,o.h)}));
  return {total:Math.min(100,total), accuracy:Math.round(accuracy*100), fluency:Math.round(fluency*100), conf:Math.round(conf*100), wps, heard:best.alt.text, perWord, problems};
};
})();
