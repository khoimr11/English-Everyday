// node tools/collect-audio.js > /tmp/audio-texts.json — every short English string the app speaks aloud
global.window={}; global.document={};
const fs=require('fs'), path=require('path'), out=new Set();
const add=t=>{ if(typeof t!=='string') return; t=t.trim(); if(!t||t.length>160||!/[a-z]/i.test(t)) return; out.add(t); };
global.VOCAB={pack(w,obj){ for(const t of Object.values(obj)) t.branches.forEach(b=>String(b[3]).trim().split('\n').forEach(l=>{ const f=l.split('|'); add(f[0]); add(f[4]); (f[6]||'').split(/,\s*(?![^()]*\))/).forEach(x=>add(x.replace(/\s*\(.*\)$/,''))); })); }};
for (const f of fs.readdirSync(path.join(__dirname,'../js/vocab'))) require('../js/vocab/'+f);
for (const f of ['data-units','data-extra','data-vocab','data-chat','data-world']) { try{ require('../js/'+f+'.js'); }catch(e){ console.error(f,e.message); } }
const W=window;
(W.UNITS||[]).forEach(u=>{ u.vocab.forEach(v=>{ const p=v.split('|'); add(p[0]); add(p[3]); }); (u.listen||[]).forEach(add); });
const walk=o=>{ if(Array.isArray(o)) o.forEach(walk); else if(o&&typeof o==='object') Object.entries(o).forEach(([k,v])=>{ if(['b','en','s','say','w','ex','q','line','a'].includes(k)) { if(Array.isArray(v)) v.forEach(add); else add(v); } walk(v); }); };
walk(W.CHATS); walk(W.TRAVEL); walk(W.DIALOGUES); walk(W.DECKS); walk(W.INDUSTRIES); walk(W.LIFE); walk(W.WORLD); walk(W.SOUNDS); walk(W.PAIRS);
process.stdout.write(JSON.stringify([...out]));
