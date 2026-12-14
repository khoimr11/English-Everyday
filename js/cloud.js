/* Accounts and progress sync with Supabase (email + password, name stored in user metadata).
   The app stays fully usable offline; sync merges local and cloud progress so nothing is lost. */
(function(){
const C = window.Cloud = { ready:false, user:null, lastSync:null, syncing:false, error:null };
const cfg = window.EE_CONFIG || {};
C.enabled = !!(cfg.supabaseUrl && cfg.supabaseAnonKey);
let sb = null, pushT = null, listeners = [];
C.on = fn => listeners.push(fn);
const emit = () => listeners.forEach(f=>{ try{ f(C); }catch(e){} });

function loadLib(){
  return new Promise((res,rej)=>{
    if (window.supabase && window.supabase.createClient) return res();
    const s = document.createElement("script");
    s.src = "js/vendor/supabase.js";
    s.onload = res; s.onerror = () => rej(new Error("Không tải được thư viện đồng bộ (kiểm tra mạng)."));
    document.head.appendChild(s);
  });
}
C.init = async function(){
  if (!C.enabled) { C.ready = true; emit(); return; }
  try{
    await loadLib();
    sb = window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey, {auth:{persistSession:true, autoRefreshToken:true, detectSessionInUrl:true}});
    const { data } = await sb.auth.getSession();
    C.user = data.session ? data.session.user : null;
    sb.auth.onAuthStateChange((ev, session)=>{ const was = C.user && C.user.id; C.user = session ? session.user : null; if (C.user && C.user.id !== was) C.sync(); emit(); });
    C.ready = true; emit();
    if (C.user) C.sync();
  }catch(e){ C.error = e.message; C.ready = true; emit(); }
};
C.token = async () => { if(!sb) return null; const { data } = await sb.auth.getSession(); return data.session ? data.session.access_token : null; };
C.name = () => C.user ? ((C.user.user_metadata && C.user.user_metadata.name) || C.user.email.split("@")[0]) : "";

const VI = {
  "Invalid login credentials":"Email hoặc mật khẩu không đúng.",
  "Email not confirmed":"Email chưa được xác nhận. Hãy mở hộp thư và bấm link xác nhận.",
  "User already registered":"Email này đã có tài khoản. Hãy đăng nhập.",
  "Password should be at least 6 characters":"Mật khẩu cần ít nhất 6 ký tự.",
  "Failed to fetch":"Không kết nối được máy chủ đồng bộ. Kiểm tra mạng rồi thử lại.",
  "rate limit":"Bạn thao tác quá nhanh, vui lòng thử lại sau ít phút.",
  "Database error saving new user":"Tên người dùng này vừa có người đăng ký. Hãy chọn tên khác."
};
const tr = m => { for (const k in VI) if ((m||"").includes(k)) return VI[k]; return m || "Có lỗi xảy ra, vui lòng thử lại."; };
const redirect = () => location.origin + location.pathname;

C.usernameFree = async (u) => {
  if (!sb) return true;
  const { data, error } = await sb.rpc("username_available", { u });
  if (error) return true;
  return !!data;
};
C.signUp = async (name, email, password, username) => {
  const { data, error } = await sb.auth.signUp({ email, password, options:{ data:{ name, username }, emailRedirectTo: redirect() } });
  if (error) throw new Error(tr(error.message));
  return { needConfirm: !data.session };
};
C.signIn = async (email, password) => {
  const { error } = await sb.auth.signInWithPassword({ email, password });
  if (error) throw new Error(tr(error.message));
};
C.reset = async email => {
  const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: redirect() });
  if (error) throw new Error(tr(error.message));
};
C.updatePassword = async password => {
  const { error } = await sb.auth.updateUser({ password });
  if (error) throw new Error(tr(error.message));
};
C.signOut = async () => { await C.push(); await sb.auth.signOut(); C.user = null; emit(); };

C.pull = async () => {
  const { data, error } = await sb.from("progress").select("data, updated_at").eq("user_id", C.user.id).maybeSingle();
  if (error) throw error;
  return data ? data.data : null;
};
C.push = async () => {
  if (!C.enabled || !C.user || !window.App) return;
  clearTimeout(pushT);
  const { error } = await sb.from("progress").upsert({ user_id:C.user.id, data:App.exportState(), updated_at:new Date().toISOString() });
  if (error){ C.error = error.message; emit(); return; }
  C.lastSync = new Date(); C.error = null; emit();
};
C.schedulePush = () => { if (!C.enabled || !C.user) return; clearTimeout(pushT); pushT = setTimeout(C.push, 4000); };
C.sync = async () => {
  if (!C.enabled || !C.user || C.syncing) return;
  C.syncing = true; emit();
  try{
    const remote = await C.pull();
    if (remote) App.mergeState(remote);
    if (!App.state.profile.name) App.state.profile.name = C.name();
    await C.push();
    App.afterSync && App.afterSync();
  }catch(e){ C.error = e.message || String(e); }
  C.syncing = false; emit();
};
document.addEventListener("visibilitychange", ()=>{ if (document.visibilityState === "hidden") C.push(); });
addEventListener("online", ()=>C.sync());
})();
