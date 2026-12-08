const cfg=window.F5_CONFIG||{};let db=null;let currentUser=null;
const $=id=>document.getElementById(id);
function msg(id,t){$(id).textContent=t;}
function safe(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function show(id,on){$(id).classList.toggle("hidden",!on);}
async function init(){
 if(!cfg.url||!cfg.anonKey||cfg.url.includes("YOUR_")){show("login",false);show("setup",true);return;}
 db=window.supabase.createClient(cfg.url,cfg.anonKey);
 const {data}=await db.auth.getSession();if(data.session){currentUser=data.session.user;await openDash();}
}
async function openDash(){show("login",false);show("setup",false);show("dashboard",true);await loadList();}
$("loginForm").addEventListener("submit",async e=>{e.preventDefault();msg("loginMsg","Tekshirilmoqda…");const {data,error}=await db.auth.signInWithPassword({email:$("email").value,password:$("password").value});if(error){msg("loginMsg","Kirish amalga oshmadi. Email va parolni tekshiring.");return;}currentUser=data.user;await openDash();});
$("logout").onclick=async()=>{await db.auth.signOut();currentUser=null;show("dashboard",false);show("login",true);};
$("projectForm").addEventListener("submit",async e=>{e.preventDefault();const btn=$("saveBtn");btn.disabled=true;msg("formMsg","Saqlanmoqda…");try{
 let imageUrl=null;const file=$("image").files[0];const id=$("projectId").value||crypto.randomUUID();
 if(file){if(!file.type.startsWith("image/"))throw Error("Faqat rasm fayli yuklang.");if(file.size>5*1024*1024)throw Error("Rasm hajmi 5 MB dan oshmasin.");const ext=(file.name.split(".").pop()||"jpg").toLowerCase().replace(/[^a-z0-9]/g,"");const path=`${id}/${Date.now()}.${ext}`;const up=await db.storage.from("project-images").upload(path,file,{upsert:true});if(up.error)throw up.error;imageUrl=db.storage.from("project-images").getPublicUrl(path).data.publicUrl;}
 const payload={title:$("title").value.trim(),description:$("description").value.trim(),tech:$("tech").value.trim(),url:$("url").value.trim()||null,published:$("published").checked};
 if(imageUrl)payload.image_url=imageUrl;
 let result;
 if($("projectId").value)result=await db.from("projects").update(payload).eq("id",id);
 else result=await db.from("projects").insert({...payload,id});
 if(result.error)throw result.error;
 msg("formMsg","Loyiha saqlandi.");resetForm();await loadList();
 }catch(err){msg("formMsg","Xatolik: "+(err.message||"Qayta urinib ko‘ring."));}finally{btn.disabled=false;}});
async function loadList(){const box=$("list");box.textContent="Yuklanmoqda…";const {data,error}=await db.from("projects").select("*").order("created_at",{ascending:false});if(error){box.textContent="Ma’lumotlarni olib bo‘lmadi: "+error.message;return;}if(!data.length){box.textContent="Hozircha loyiha qo‘shilmagan.";return;}box.innerHTML=data.map(p=>`<div class="listitem">${p.image_url?`<img src="${safe(p.image_url)}" alt="">`:""}<div style="flex:1"><strong>${safe(p.title)}</strong><small>${p.published?"Saytda ko‘rinadi":"Qoralama"} · ${safe(p.tech||"")}</small></div><div class="actions"><button class="secondary" data-edit="${safe(p.id)}">Tahrirlash</button><button data-delete="${safe(p.id)}">O‘chirish</button></div></div>`).join("");box.querySelectorAll("[data-edit]").forEach(b=>b.onclick=()=>edit(data.find(p=>p.id===b.dataset.edit)));box.querySelectorAll("[data-delete]").forEach(b=>b.onclick=()=>removeProject(b.dataset.delete));}
function edit(p){$("projectId").value=p.id;$("title").value=p.title||"";$("description").value=p.description||"";$("tech").value=p.tech||"";$("url").value=p.url||"";$("published").checked=!!p.published;$("image").value="";$("formTitle").textContent="Loyihani tahrirlash";show("cancelEdit",true);window.scrollTo({top:0,behavior:"smooth"});}
async function removeProject(id){if(!confirm("Bu loyihani o‘chirishni tasdiqlaysizmi?"))return;const {error}=await db.from("projects").delete().eq("id",id);if(error){alert("O‘chirib bo‘lmadi: "+error.message);return;}await loadList();}
function resetForm(){$("projectForm").reset();$("projectId").value="";$("formTitle").textContent="Yangi loyiha qo‘shish";show("cancelEdit",false);}
$("cancelEdit").onclick=resetForm;init();