/* Cloud sync settings (Supabase).
   Leave empty to run the app offline only (progress stays in this browser).
   Setup guide: see SETUP-SYNC.md in this repository. */
window.EE_CONFIG = {
  supabaseUrl: "",      // e.g. "https://abcdefgh.supabase.co"
  supabaseAnonKey: "",  // the "anon public" key from Project Settings → API
  aiEndpoint: ""        // optional AI conversation: "https://<project>.supabase.co/functions/v1/coach"
};
