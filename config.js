// F5 Admin — Supabase ulanish sozlamalari
window.F5_CONFIG = {
  url: "https://jwioohfplhihitkaqzgb.supabase.co",
  anonKey: "sb_publishable_CfVaN6Idv45rDK_QlrhH6g_BikWaRd8"
};
```[cite: 4, 15]

---

### 2. To‘liq tartibga keltirilgan `index.html` va `app.js`

Qolgan fayllaringiz ishchi holatda, lekin o‘qish va tahrirlash qulay bo‘lishi uchun bir qatorga siqilgan kodlarni toza formatga keltirdim[cite: 10, 14]. Xohlasangiz ularni ham shu ko‘rinishda saqlashingiz mumkin:

#### `index.html`
```html
<!doctype html>
<html lang="uz">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>F5 Admin</title>
  <link rel="stylesheet" href="style.css">
  <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
  <script src="config.js"></script>
  <script defer src="app.js"></script>
</head>
<body>
  <main class="shell">
    <header>
      <a class="brand" href="#">F5 <span>ADMIN</span></a>
      <span class="private">PRIVATE DASHBOARD</span>
    </header>

    <section id="setup" class="panel hidden">
      <h2>Sozlash kerak</h2>
      <p>Avval <code>config.js</code> fayliga Supabase Project URL va anon/public key kiriting.</p>
    </section>

    <section id="login" class="panel">
      <p class="eyebrow">F5 DIGITAL STUDIO</p>
      <h1>Admin panelga kirish</h1>
      <p class="muted">Faqat ruxsat berilgan jamoa a’zolari uchun.</p>
      <form id="loginForm">
        <label>Email</label>
        <input id="email" type="email" required placeholder="admin@example.com">
        <label>Parol</label>
        <input id="password" type="password" required placeholder="Parolingiz">
        <button>Kirish</button>
        <p id="loginMsg" class="msg"></p>
      </form>
    </section>

    <section id="dashboard" class="hidden">
      <div class="dashhead">
        <div>
          <p class="eyebrow">BOSHQARUV</p>
          <h1>Loyihalar</h1>
          <p class="muted">Bu yerda qo‘shilgan e’lon qilingan loyihalar ochiq saytda ko‘rinadi.</p>
        </div>
        <button id="logout" class="secondary">Chiqish</button>
      </div>

      <div class="panel">
        <h2 id="formTitle">Yangi loyiha qo‘shish</h2>
        <form id="projectForm">
          <input id="projectId" type="hidden">
          <label>Loyiha nomi *</label>
          <input id="title" required maxlength="90" placeholder="Masalan: Online do‘kon">
          <label>Tavsif</label>
          <textarea id="description" rows="3" placeholder="Loyiha nima vazifa bajaradi?"></textarea>
          <label>Texnologiyalar</label>
          <input id="tech" placeholder="HTML, CSS, JavaScript">
          <label>Loyiha havolasi</label>
          <input id="url" type="url" placeholder="https://...">
          <label>Loyiha rasmi</label>
          <input id="image" type="file" accept="image/*">
          <small class="muted">PNG, JPG yoki WEBP. Rasm Supabase Storage’ga yuklanadi.</small>
          <label class="check">
            <input id="published" type="checkbox" checked> Saytda ko‘rsatish
          </label>
          <div class="buttons">
            <button id="saveBtn">Saqlash</button>
            <button type="button" id="cancelEdit" class="secondary hidden">Bekor qilish</button>
          </div>
          <p id="formMsg" class="msg"></p>
        </form>
      </div>

      <div class="panel">
        <h2>Joylangan loyihalar</h2>
        <div id="list" class="list">Yuklanmoqda…</div>
      </div>
    </section>

    <footer>F5 Admin · Faqat vakolatli foydalanuvchilar uchun</footer>
  </main>
</body>
</html>
```[cite: 10]

#### `app.js`
```javascript
const cfg = window.F5_CONFIG || {};
let db = null;
let currentUser = null;

const $ = (id) => document.getElementById(id);
function msg(id, t) { $(id).textContent = t; }
function safe(v) {
  return String(v ?? "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));
}
function show(id, on) { $(id).classList.toggle("hidden", !on); }

async function init() {
  if (!cfg.url || !cfg.anonKey || cfg.url.includes("YOUR_")) {
    show("login", false);
    show("setup", true);
    return;
  }
  db = window.supabase.createClient(cfg.url, cfg.anonKey);
  const { data } = await db.auth.getSession();
  if (data.session) {
    currentUser = data.session.user;
    await openDash();
  }
}

async function openDash() {
  show("login", false);
  show("setup", false);
  show("dashboard", true);
  await loadList();
}

$("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  msg("loginMsg", "Tekshirilmoqda…");
  const { data, error } = await db.auth.signInWithPassword({
    email: $("email").value,
    password: $("password").value
  });
  if (error) {
    msg("loginMsg", "Kirish amalga oshmadi. Email va parolni tekshiring.");
    return;
  }
  currentUser = data.user;
  await openDash();
});

$("logout").onclick = async () => {
  await db.auth.signOut();
  currentUser = null;
  show("dashboard", false);
  show("login", true);
};

$("projectForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const btn = $("saveBtn");
  btn.disabled = true;
  msg("formMsg", "Saqlanmoqda…");
  try {
    let imageUrl = null;
    const file = $("image").files[0];
    const id = $("projectId").value || crypto.randomUUID();

    if (file) {
      if (!file.type.startsWith("image/")) throw Error("Faqat rasm fayli yuklang.");
      if (file.size > 5 * 1024 * 1024) throw Error("Rasm hajmi 5 MB dan oshmasin.");
      const ext = (file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "");
      const path = `${id}/${Date.now()}.${ext}`;
      const up = await db.storage.from("project-images").upload(path, file, { upsert: true });
      if (up.error) throw up.error;
      imageUrl = db.storage.from("project-images").getPublicUrl(path).data.publicUrl;
    }

    const payload = {
      title: $("title").value.trim(),
      description: $("description").value.trim(),
      tech: $("tech").value.trim(),
      url: $("url").value.trim() || null,
      published: $("published").checked
    };
    if (imageUrl) payload.image_url = imageUrl;

    let result;
    if ($("projectId").value) {
      result = await db.from("projects").update(payload).eq("id", id);
    } else {
      result = await db.from("projects").insert({ ...payload, id });
    }
    if (result.error) throw result.error;

    msg("formMsg", "Loyiha saqlandi.");
    resetForm();
    await loadList();
  } catch (err) {
    msg("formMsg", "Xatolik: " + (err.message || "Qayta urinib ko‘ring."));
  } finally {
    btn.disabled = false;
  }
});

async function loadList() {
  const box = $("list");
  box.textContent = "Yuklanmoqda…";
  const { data, error } = await db.from("projects").select("*").order("created_at", { ascending: false });
  if (error) {
    box.textContent = "Ma’lumotlarni olib bo‘lmadi: " + error.message;
    return;
  }
  if (!data.length) {
    box.textContent = "Hozircha loyiha qo‘shilmagan.";
    return;
  }
  box.innerHTML = data.map((p) => `
    <div class="listitem">
      ${p.image_url ? `<img src="${safe(p.image_url)}" alt="">` : ""}
      <div style="flex:1">
        <strong>${safe(p.title)}</strong>
        <small>${p.published ? "Saytda ko‘rinadi" : "Qoralama"} · ${safe(p.tech || "")}</small>
      </div>
      <div class="actions">
        <button class="secondary" data-edit="${safe(p.id)}">Tahrirlash</button>
        <button data-delete="${safe(p.id)}">O‘chirish</button>
      </div>
    </div>
  `).join("");

  box.querySelectorAll("[data-edit]").forEach((b) => {
    b.onclick = () => edit(data.find((p) => p.id === b.dataset.edit));
  });
  box.querySelectorAll("[data-delete]").forEach((b) => {
    b.onclick = () => removeProject(b.dataset.delete);
  });
}

function edit(p) {
  $("projectId").value = p.id;
  $("title").value = p.title || "";
  $("description").value = p.description || "";
  $("tech").value = p.tech || "";
  $("url").value = p.url || "";
  $("published").checked = !!p.published;
  $("image").value = "";
  $("formTitle").textContent = "Loyihani tahrirlash";
  show("cancelEdit", true);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

async function removeProject(id) {
  if (!confirm("Bu loyihani o‘chirishni tasdiqlaysizmi?")) return;
  const { error } = await db.from("projects").delete().eq("id", id);
  if (error) {
    alert("O‘chirib bo‘lmadi: " + error.message);
    return;
  }
  await loadList();
}

function resetForm() {
  $("projectForm").reset();
  $("projectId").value = "";
  $("formTitle").textContent = "Yangi loyiha qo‘shish";
  show("cancelEdit", false);
}

$("cancelEdit").onclick = resetForm;
init();
```[cite: 14]

---

### 3. Ishga tushirish ketma-ketligi

<Steps>
  <Step subtitle="2 min" title="To‘g‘ri GitHub repozitoriyasida config.js ni yangilang">
    GitHub’da aynan `f5digitaladmin-r6b6.vercel.app` saytiga ulangan **Admin** repozitoriyasini oching (asosiy `f5_digital_studio` sayti emas)[cite: 8, 9]. Ichidagi `config.js` faylini 1-bo‘limdagi kod bilan almashtirib **Commit changes** qiling[cite: 15].
    *Verification:* `[https://f5digitaladmin-r6b6.vercel.app/config.js](https://f5digitaladmin-r6b6.vercel.app/config.js)` manzilini brauzerda ochganingizda `[https://jwioohfplhihitkaqzgb.supabase.co](https://jwioohfplhihitkaqzgb.supabase.co)` manzili ko‘rinadi[cite: 4, 8].
  </Step>
  <Step subtitle="2 min" title="Supabase Authentication’da admin foydalanuvchi yarating">
    Supabase panelida chap menyudan **Authentication → Users → Add user → Create new user** bo‘limiga kiring va admin uchun email hamda parol yarating (shuningdek, **Authentication → Providers → Email** yoki **Sign In / Providers** sozlamasidan yangi foydalanuvchilar mustaqil ro‘yxatdan o‘tishini o‘chirib qo‘ying)[cite: 11].
    *Verification:* Supabase **Users** ro‘yxatida yaratilgan admin emaili **Confirmed** holatida ko‘rinadi.
  </Step>
  <Step subtitle="1 min" title="Admin panelga kiring">
    `[https://f5digitaladmin-r6b6.vercel.app](https://f5digitaladmin-r6b6.vercel.app)` sahifasini **Ctrl + Shift + R** bilan yangilang va yaratgan email hamda parolingiz bilan tizimga kiring[cite: 8, 10].
    *Verification:* **"Sozlash kerak"** o‘rniga **Admin panelga kirish** oynasi chiqadi va login qilgach **Loyihalar** boshqaruv paneli ochiladi[cite: 10].
  </Step>
</Steps>
