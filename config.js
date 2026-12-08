const SUPABASE_URL = "https://jwioohfplhihitkaqzgb.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_CfVaN6Idv45rDK_QlrhH6g_BikWaRd8";

window.SUPABASE_URL = SUPABASE_URL;
window.SUPABASE_ANON_KEY = SUPABASE_ANON_KEY;

window.APP_CONFIG = {
  supabaseUrl: SUPABASE_URL,
  supabaseAnonKey: SUPABASE_ANON_KEY,
  offlineMode: true
};

window.supabaseConfig = {
  url: SUPABASE_URL,
  anonKey: SUPABASE_ANON_KEY,
  isConfigured: true
};
```[cite: 4]

### Keyingi qadamlar
1. `F5_Admin/config.js` faylini yuqoridagi kod bilan almashtiring va saqlang[cite: 2].
2. GitHub repozitoriyangizga **commit** va **push** qiling[cite: 2].
3. Vercel qayta deploy qilgach, `[https://f5digitaladmin-r6b6.vercel.app](https://f5digitaladmin-r6b6.vercel.app)` sahifasini **Ctrl + Shift + R** bilan keshsiz yangilang[cite: 3].

*Tekshirish:* Sahifada **"Sozlash kerak"** ogohlantirishi yo‘qolib, kirish oynasi yoki boshqaruv paneli ko‘rinishi kerak[cite: 3]. Agar `app.js` ichida Supabase kutubxonasi `sb_publishable_...` formatini qabul qilmasa, Supabase **API Keys** sahifasidagi **View legacy API keys** tugmasi orqali `anon` (`eyJ...`) kalitini olib, `SUPABASE_ANON_KEY` o‘rniga qo‘ying[cite: 2, 6].
