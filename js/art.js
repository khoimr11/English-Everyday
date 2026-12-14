/* Cacao English — 3D illustrations (Microsoft Fluent Emoji 3D, MIT licence) */
(function(){
const MAP = (window.ART_MAP||{g:{},w:{}});
const norm = g => String(g||"").replace(/️|‍/g,"");
const slugOf = g => MAP.g[norm(g)] || null;
const Art = window.Art = {
  slug: slugOf,
  url: g => { const s=slugOf(g); return s?`img/e/${s}.webp`:null; },
  /* <img> for an emoji glyph; falls back to the glyph itself */
  img(g, size=48, cls=""){ const s=slugOf(g); if(!s) return `<span class="e3d-t ${cls}" style="font-size:${Math.round(size*.82)}px;line-height:1" aria-hidden="true">${g||""}</span>`;
    return `<img class="e3d ${cls}" src="img/e/${s}.webp" width="${size}" height="${size}" alt="" loading="lazy" decoding="async" draggable="false">`; },
  /* picture for a word: its own glyph, then the word map, then a fallback glyph */
  word(w, glyph, fallback, size=56, cls=""){ if (glyph && slugOf(glyph)) return Art.img(glyph,size,cls); const s=MAP.w[String(w||"").toLowerCase()]; if (s) return `<img class="e3d ${cls}" src="img/e/${s}.webp" width="${size}" height="${size}" alt="" loading="lazy" decoding="async" draggable="false">`; return Art.img(fallback||glyph||"✨",size,cls); },
  /* swap emoji inside [data-art] elements for 3D pictures (used on static markup) */
  /* replace emoji characters inside text with inline 3D pictures */
  swapIn(root){ if (!root || !root.ownerDocument) return; const RE=/\p{Extended_Pictographic}(?:\uFE0F|\u200D\p{Extended_Pictographic}|[\u{1F3FB}-\u{1F3FF}])*/gu;
    const tw=document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {acceptNode:n=>{ const p=n.parentElement; if(!p||!RE.test(n.nodeValue)){ RE.lastIndex=0; return NodeFilter.FILTER_REJECT; } RE.lastIndex=0;
      return p.closest("svg,textarea,input,script,style,.no-art,option,title")?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT; }});
    const nodes=[]; while(tw.nextNode()) nodes.push(tw.currentNode);
    nodes.forEach(n=>{ const txt=n.nodeValue; let last=0, out=[], m; RE.lastIndex=0; let changed=false;
      while((m=RE.exec(txt))){ const s=slugOf(m[0]); if(!s) continue; changed=true; out.push(document.createTextNode(txt.slice(last,m.index)));
        const im=document.createElement("img"); im.className="e3d-in"; im.src=`img/e/${s}.webp`; im.alt=m[0]; im.setAttribute("aria-hidden","true"); im.decoding="async"; im.draggable=false; out.push(im); last=m.index+m[0].length; }
      if(!changed) return; out.push(document.createTextNode(txt.slice(last))); const f=document.createDocumentFragment(); out.forEach(x=>f.appendChild(x)); n.parentNode.replaceChild(f,n); }); },
  swap(root=document){ root.querySelectorAll("[data-art]").forEach(el=>{ if (el.dataset.done) return; const g=el.dataset.art||el.textContent.trim(); const sz=+el.dataset.size||Math.round(parseFloat(getComputedStyle(el).fontSize)*1.25)||32; el.innerHTML=Art.img(g,sz); el.dataset.done=1; }); }
};
// keep the whole app consistent: emoji in views and pop-ups become 3D pictures
const runSwap=el=>{ try{ Art.swapIn(el); }catch(e){} };
const obs=new MutationObserver(ms=>{ ms.forEach(m=>m.addedNodes.forEach(n=>{ const el=n.nodeType===1?n:(n.nodeType===3?n.parentElement:null); if(el && !el.closest(".iv,#introOv")) runSwap(el); })); });
addEventListener("DOMContentLoaded",()=>{ const v=document.getElementById("view"); if(v){ runSwap(v); obs.observe(v,{childList:true,subtree:true}); } obs.observe(document.body,{childList:true}); const tb=document.querySelector(".topbar"); if(tb){ runSwap(tb); obs.observe(tb,{childList:true,subtree:true}); } });
})();
