// Offline / Demo rejim sozlamasi (Supabase ulanmagan holatda saytni ochish uchun)
const SUPABASE_URL = "";
const SUPABASE_ANON_KEY = "";

window.APP_CONFIG = {
  supabaseUrl: SUPABASE_URL,
  supabaseAnonKey: SUPABASE_ANON_KEY,
  offlineMode: true,
  demoUser: {
    email: "admin@f5digital.local",
    role: "admin"
  }
};

window.supabaseConfig = {
  url: SUPABASE_URL,
  anonKey: SUPABASE_ANON_KEY,
  isConfigured: false
};
