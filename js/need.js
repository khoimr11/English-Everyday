/* Lazy loader for the big reading-library and chat data files.
   Home renders without them; any other route waits for them (usually already warm). */
(function(){
  var LIB_N = 131, CHAT_N = 130;
  var cur = document.currentScript && document.currentScript.src || "";
  var VER = (cur.match(/[?&]v=(\d+)/) || [])[1] || "";
  function list(prefix, n){ var a=[prefix+".js"]; for (var i=2;i<=n;i++) a.push(prefix+i+".js"); return a; }
  var FILES = list("data-library", LIB_N).concat(list("data-chat", CHAT_N));
  var p = null, done = false, bad = false;
  addEventListener("hashchange", function(){ if (bad){ bad = false; p = null; done = false; } });
  function load(){
    if (p) return p;
    p = new Promise(function(res){
      var left = FILES.length, failed = 0;
      FILES.forEach(function(f){
        var s = document.createElement("script");
        s.src = "js/" + f + (VER ? "?v=" + VER : "");
        s.async = false; /* keep execution order: later files push into arrays made by earlier ones */
        s.onload = s.onerror = function(e){ if (e && e.type === "error") failed++; if (--left === 0){
          done = true; if (failed && window.App && App.toast) App.toast("Một số bài chưa tải được, hãy kiểm tra mạng.");
          window.LIBRARY = window.LIBRARY || []; window.CHATS = window.CHATS || [];
          bad = failed > 0; res(!failed);
          if (!failed && window.App && App.render && App.state && App.state.profile.onboarded && (location.hash.slice(1)||"/") === "/" && scrollY < 80) App.render();
        } };
        document.head.appendChild(s);
      });
    });
    return p;
  }
  /* routes whose handlers read LIBRARY / CHATS; everything else renders at once */
  var NEEDS = /^\/(library|read\/|chat|journey|stop\/|home$|today-pick$|shop|wardrobe|decorate|album|roadmap|game\/(build|cloze|dialog)|mindmap|smart|shadow\/|reflex|numbers|podcast|share|recap-old|cert\/|offline)/;
  window.Need = { load: load, ready: function(){ return done; }, needs: function(h){ return NEEDS.test(h); }, files: FILES };
  /* warm up soon after the first paint, off the critical path */
  function warm(){ if (navigator.connection && navigator.connection.saveData) return; load(); }
  addEventListener("load", function(){ setTimeout(function(){ ("requestIdleCallback" in window) ? requestIdleCallback(warm, { timeout: 2000 }) : warm(); }, 200); });
})();
