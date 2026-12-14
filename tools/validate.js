// node tools/validate.js  — checks every vocab pack line
global.window={}; require('../js/art-map.js'); require('../js/vocab-catalog.js');
const fs=require('fs'), path=require('path');
const norm=g=>String(g||'').replace(/️|‍/g,'');
const G=window.ART_MAP.g, POS=new Set(['n','v','adj','adv','phr','prep','conj','idiom','exc']);
let total=0, bad=0, noimg=new Set(), topics=0; const seen={};
global.VOCAB={pack(wid,obj){ for (const [id,t] of Object.entries(obj)){ topics++; let n=0;
  if(!G[norm(t.e||'')]&&t.e) noimg.add(t.e);
  t.branches.forEach(b=>{ if(!G[norm(b[2])]) noimg.add(b[2]+' (branch '+id+')');
    String(b[3]).trim().split('\n').map(l=>l.trim()).filter(Boolean).forEach(l=>{ const f=l.split('|'); n++; total++;
      if (f.length<6||!f[0]||!f[2]||!f[4]) { bad++; console.log('FIELDS',id,l.slice(0,80)); }
      if (!POS.has(f[1])) { bad++; console.log('POS',id,f[0],f[1]); }
      if (f[3] && !G[norm(f[3])]) noimg.add(f[3]+' ('+f[0]+')');
      const k=id+':'+f[0].toLowerCase(); if(seen[k]) console.log('DUP',k); seen[k]=1; }); });
  console.log(`  ${wid}/${id}: ${n} words`); } }};
const dir=path.join(__dirname,'../js/vocab'); for (const f of fs.readdirSync(dir).sort()) require(path.join(dir,f));
const cat=window.VOCAB_WORLDS.flatMap(w=>w.topics.map(t=>t[2]).concat([w.e])).filter(e=>!G[norm(e)]);
console.log(`topics ${topics} · words ${total} · bad ${bad}`); console.log('no 3D image:',[...noimg].join('  ')); console.log('catalog emoji without image:',cat.join(' '));
