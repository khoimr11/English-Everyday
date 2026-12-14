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
  swap(root=document){ root.querySelectorAll("[data-art]").forEach(el=>{ if (el.dataset.done) return; const g=el.dataset.art||el.textContent.trim(); const sz=+el.dataset.size||Math.round(parseFloat(getComputedStyle(el).fontSize)*1.25)||32; el.innerHTML=Art.img(g,sz); el.dataset.done=1; }); }
};
})();
