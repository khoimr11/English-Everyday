/* Cacao English — IELTS Speaking practice: Part 1 quick questions + Part 2 cue cards with prep timer and self-recording */
(function(){
const A=window.App, {route,view,$,$$,esc}=A;
const P1={
 "Công việc & học tập":["Do you work or are you a student?","What do you like most about your job?","Is there anything you would like to change about your work?","Why did you choose this kind of work?"],
 "Quê hương":["Where is your hometown?","What is your hometown famous for?","Has your hometown changed much in recent years?","Would you like to live there in the future?"],
 "Sở thích":["What do you like to do in your free time?","Do you prefer spending free time alone or with friends?","Is there a hobby you would like to try?","Did you have the same hobbies when you were a child?"],
 "Đồ ăn":["What is your favourite food?","Do you like cooking?","How often do you eat out?","Is there any food you didn't like as a child?"],
 "Công nghệ":["How often do you use your phone?","What apps do you use every day?","Do you think people spend too much time online?","Has technology changed the way you work?"],
 "Thời tiết":["What's the weather like in your hometown?","Do you prefer hot or cold weather?","Does the weather affect your mood?","What do you usually do on rainy days?"],
 "Mua sắm":["Do you enjoy shopping?","Do you prefer shopping online or in stores?","What was the last thing you bought?","Do you compare prices before buying something?"],
 "Thể thao":["Do you play any sports?","What sport is popular in your country?","Did you do much sport at school?","Do you prefer watching or playing sports?"],
 "Âm nhạc":["What kind of music do you like?","When do you usually listen to music?","Have you ever learned to play an instrument?","Has your taste in music changed over the years?"],
 "Du lịch":["Do you like travelling?","Where did you go on your last holiday?","Do you prefer travelling alone or in a group?","Which country would you like to visit and why?"]
};
const P2=[
 ["Describe a skill you would like to learn.",["what the skill is","why you want to learn it","how you would learn it","and explain how it would help you"]],
 ["Describe a time you helped someone.",["who you helped","what the situation was","how you helped","and explain how you felt about it"]],
 ["Describe a place in your city you enjoy visiting.",["where it is","how often you go there","what you do there","and explain why you like it"]],
 ["Describe a person who has influenced you.",["who the person is","how you know them","what they did","and explain how they influenced you"]],
 ["Describe a product you bought recently.",["what it was","where you bought it","why you bought it","and explain whether you are happy with it"]],
 ["Describe a memorable trip you have taken.",["where you went","who you went with","what you did there","and explain why it was memorable"]],
 ["Describe a difficult decision you made.",["what the decision was","when you made it","how you decided","and explain how you feel about it now"]],
 ["Describe an app or website you use often.",["what it is","how you found it","what you use it for","and explain why it is useful to you"]],
 ["Describe a time you had to work in a team.",["what the task was","who was in the team","what your role was","and explain whether the teamwork was successful"]],
 ["Describe a goal you want to achieve in the next five years.",["what the goal is","why it is important to you","what you are doing to achieve it","and explain how you will feel when you achieve it"]]
];
window.IELTS_TEXT=[...Object.values(P1).flat(),...P2.map(x=>x[0])];
route(/^\/ielts$/, ()=>{ const v=view();
  v.innerHTML=`${A.backLink("/train","Luyện tập")}<section class="tp-hero reveal" style="--c:#6B5BA8"><div class="tp-art">${Art.img("🎓",110,"floaty")}</div><div class="tp-t"><div class="eyebrow">IELTS Speaking</div><h1 class="display">Luyện nói như phòng thi</h1><p class="muted">Part 1: trả lời nhanh câu hỏi quen thuộc. Part 2: 1 phút chuẩn bị, 2 phút nói, tự nghe lại bản ghi âm của mình.</p></div></section>
  <h2 style="margin:18px 0 8px">Part 1 · Chọn chủ đề</h2><div class="wc-grid" style="grid-template-columns:repeat(auto-fill,minmax(150px,1fr))">${Object.keys(P1).map((k,i)=>`<a class="wc reveal" href="#/ielts/p1/${i}" style="--c:#6B5BA8;text-decoration:none"><b>${esc(k)}</b><small>${P1[k].length} câu hỏi</small></a>`).join("")}</div>
  <h2 style="margin:22px 0 8px">Part 2 · Thẻ đề bài</h2><div class="pc-list">${P2.map((c,i)=>`<a class="pc-it" href="#/ielts/p2/${i}" style="text-decoration:none"><b>${esc(c[0])}</b><small>1 phút chuẩn bị · 2 phút nói</small></a>`).join("")}</div>`; });
function recorder(box, secs, onDone){ let rec=null, chunks=[], stream=null, t=secs, iv=null;
  box.innerHTML=`<div class="rf-t" id="rt">${secs}</div><button class="btn primary lg" id="rs">🎙️ Bắt đầu nói</button>`;
  $("#rs",box).onclick=async()=>{ try{ stream=await navigator.mediaDevices.getUserMedia({audio:true}); }catch(e){ box.innerHTML='<p class="small muted">Không mở được micro. Bạn vẫn có thể nói to và tự bấm giờ.</p>'; return; }
    rec=new MediaRecorder(stream); chunks=[]; rec.ondataavailable=e=>e.data.size&&chunks.push(e.data); rec.onstop=()=>{ stream.getTracks().forEach(x=>x.stop()); const url=URL.createObjectURL(new Blob(chunks,{type:rec.mimeType||"audio/webm"})); box.innerHTML=`<p><b>Nghe lại câu trả lời của bạn:</b></p><audio controls src="${url}" style="width:100%"></audio>`; onDone&&onDone(); };
    rec.start(); $("#rs",box).textContent="⏹ Dừng"; $("#rs",box).onclick=()=>{ clearInterval(iv); rec.state!=="inactive"&&rec.stop(); };
    iv=setInterval(()=>{ t--; const el=$("#rt",box); if(el) el.textContent=t; if(t<=0){ clearInterval(iv); rec.state!=="inactive"&&rec.stop(); } },1000); }; }
route(/^\/ielts\/p1\/(\d+)$/, k=>{ const keys=Object.keys(P1); const name=keys[+k]; if(!name) return A.go("/ielts"); const qs=P1[name]; let i=0; const v=view();
  const show=()=>{ if(i>=qs.length){ A.addXP(15); A.save(); v.innerHTML=`<div class="ls-end">${Fun.mascot("cheer",120,"bounce")}<h1 class="display">Xong Part 1!</h1><p class="sub">Mẹo: trả lời 2–3 câu, nêu lý do và một ví dụ nhỏ. Đừng chỉ nói “Yes” hay “No”.</p><a class="btn primary lg" href="#/ielts">Chủ đề khác</a></div>`; return; }
    v.innerHTML=`${A.backLink("/ielts","IELTS Speaking")}<div class="sh"><div class="eyebrow" style="text-align:center">Part 1 · ${esc(name)} · ${i+1}/${qs.length}</div><div class="sh-card"><div class="ls-say"><button class="ls-spk sm" id="spk">🔊</button></div><p class="sh-en">${esc(qs[i])}</p><div id="rb"></div></div><div class="row" style="justify-content:center"><button class="btn lg" id="nx">Câu tiếp</button></div></div>`;
    $("#spk",v).onclick=()=>Speech.speak(qs[i]); setTimeout(()=>Speech.speak(qs[i]),300); recorder($("#rb",v),30); $("#nx",v).onclick=()=>{ i++; show(); }; };
  show(); });
route(/^\/ielts\/p2\/(\d+)$/, k=>{ const c=P2[+k]; if(!c) return A.go("/ielts"); const v=view(); let prep=60, iv=null;
  v.innerHTML=`${A.backLink("/ielts","IELTS Speaking")}<div class="sh"><div class="eyebrow" style="text-align:center">Part 2 · Thẻ đề bài</div><div class="sh-card" style="text-align:left"><p class="sh-en" style="text-align:left">${esc(c[0])}</p><p class="small muted" style="margin:0">You should say:</p><ul class="ie-ul">${c[1].map(x=>`<li>${esc(x)}</li>`).join("")}</ul><textarea class="input" rows="4" placeholder="Ghi chú nhanh trong 1 phút chuẩn bị…"></textarea><div class="row between"><b>Chuẩn bị: <span id="pt">60</span>s</b><button class="btn sm" id="skip">Nói luôn</button></div><div id="rb"></div></div></div>`;
  Speech.speak(c[0]); const startTalk=()=>{ clearInterval(iv); $("#pt",v).textContent="0"; recorder($("#rb",v),120,()=>{ A.addXP(20); A.save(); }); };
  iv=setInterval(()=>{ prep--; const e=$("#pt",v); if(e) e.textContent=prep; if(prep<=0) startTalk(); },1000); $("#skip",v).onclick=startTalk; addEventListener("hashchange",()=>clearInterval(iv),{once:true}); });
})();
