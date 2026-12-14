/* Cacao English — intro film player (assets/intro.mp4). Shown on the welcome screen for new learners and from the Journey page. */
(function(){
const A = window.App;
const SRC = "assets/intro.mp4", POSTER = "assets/intro-poster.jpg";
function playIntro(opts={}){
  document.getElementById("introOv")?.remove();
  const el=document.createElement("div"); el.id="introOv"; el.className="intro-ov";
  el.innerHTML=`<div class="intro-frame"><video id="introV" src="${SRC}" poster="${POSTER}" playsinline preload="auto"></video>
    <button class="intro-play" id="introP" aria-label="Phát phim giới thiệu"><span>▶</span><b>Xem phim giới thiệu</b><small>72 giây · có âm thanh</small></button>
    <div class="intro-bar"><i id="introB"></i></div></div>
    <div class="intro-ui"><button class="btn sm" id="introM" aria-label="Bật hoặc tắt tiếng">🔊</button><button class="btn sm" id="introX">${opts.skipLabel||"Bỏ qua"}</button></div>`;
  document.body.appendChild(el); document.body.classList.add("intro-open"); requestAnimationFrame(()=>el.classList.add("in"));
  const v=el.querySelector("#introV"), pb=el.querySelector("#introP"), bar=el.querySelector("#introB");
  const close=()=>{ try{ v.pause(); }catch(e){} el.classList.remove("in"); document.body.classList.remove("intro-open"); setTimeout(()=>el.remove(),300); try{ localStorage.setItem("ee_intro_seen","1"); }catch(e){} opts.onClose&&opts.onClose(); };
  const start=()=>{ pb.classList.add("hide"); v.muted=false; v.play().catch(()=>{ pb.classList.remove("hide"); }); };
  pb.onclick=start; v.onclick=()=>{ if (v.paused) start(); else { v.pause(); pb.classList.remove("hide"); } };
  v.ontimeupdate=()=>{ bar.style.width=(v.currentTime/(v.duration||72)*100)+"%"; };
  v.onended=()=>{ el.querySelector("#introX").textContent="Bắt đầu thôi"; pb.classList.remove("hide"); pb.querySelector("b").textContent="Xem lại"; };
  el.querySelector("#introM").onclick=()=>{ v.muted=!v.muted; el.querySelector("#introM").textContent=v.muted?"🔇":"🔊"; };
  el.querySelector("#introX").onclick=close;
  addEventListener("hashchange",()=>{ if (document.getElementById("introOv")===el) close(); },{once:true});
  if (opts.autoplay) start();
  return el;
}
A.playIntro = playIntro;
A.introSeen = () => { try{ return localStorage.getItem("ee_intro_seen")==="1"; }catch(e){ return true; } };
A.route(/^\/trailer$/, ()=>{ A.view().innerHTML=`<div style="min-height:60vh"></div>`; playIntro({autoplay:true, skipLabel:"Đóng", onClose:()=>{ if (location.hash==="#/trailer") A.go("/journey"); }}); });
})();
