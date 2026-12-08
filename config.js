const F5_CONFIG = {
  url: "https://jwioohfplhihitkaqzgb.supabase.co",
  anonKey: "sb_publishable_CfVaN6Idv45rDK_QlrhH6g_BikWaRd8"
};

window.F5_CONFIG = F5_CONFIG;
```[cite: 4]

### 2. GitHub’da joylashuvini tekshiring va Vercel’ni yangilang

<Steps>
  <Step subtitle="2 min" title="config.js ni GitHub’da saqlang">
    `config.js` faylini yangilang va GitHub repozitoriyangizga **commit** + **push** qiling. `index.html` qayerda tursa (`F5_Admin/` ichida yoki asosiy papkada), `config.js` ham o‘sha papkada turganiga ishonch hosil qiling[cite: 2].
    *Verification:* GitHub’da `config.js` ochilganda `window.F5_CONFIG` ichida `[https://jwioohfplhihitkaqzgb.supabase.co](https://jwioohfplhihitkaqzgb.supabase.co)` ko‘rinadi[cite: 4].
  </Step>
  <Step subtitle="2 min" title="Vercel deploy yakunlanishini kuting">
    Vercel’da oxirgi commit bo‘yicha **Deployments** holati **Ready** bo‘lguncha kuting[cite: 3].
    *Verification:* Deployment kartochkasida xato yo‘q va status **Ready** ko‘rsatadi.
  </Step>
  <Step subtitle="1 min" title="Admin sahifani keshsiz yangilang">
    `[https://f5digitaladmin-r6b6.vercel.app](https://f5digitaladmin-r6b6.vercel.app)` sahifasini ochib, **Ctrl + Shift + R** (Mac’da **Cmd + Shift + R**) bosing[cite: 7].
    *Verification:* **"Sozlash kerak"** oynasi o‘rniga **Kirish (login)** formasi chiqadi.
  </Step>
</Steps>

Agar sahifani yangilagach ham kirish formasi chiqmasa yoki kirishda xato bersa, `index.html` kodini tashlang — `config.js` ulanish yo‘li va Supabase auth sozlamalarini tekshirib beraman[cite: 2, 3].
