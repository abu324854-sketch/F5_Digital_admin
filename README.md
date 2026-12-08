# F5 Admin — private project manager

Bu alohida boshqaruv web-ilovasi. Supabase Auth orqali email/parol bilan kiradi. Faqat Supabase’da oldindan yaratilgan foydalanuvchilar kira olishi uchun Auth sozlamalarida public sign-up’ni o‘chirib qo‘ying.

## Sozlash
1. `config.js` ichiga Supabase Project URL va anon/public key kiriting.
2. Supabase SQL Editor’da asosiy sayt papkasidagi `SUPABASE_SETUP.sql` skriptini ishga tushiring.
3. Supabase Authentication > Users orqali admin foydalanuvchisini yarating.
4. Ikkala ilovani ham alohida GitHub repository’ga yuklang va alohida deploy qiling.

Rasm yuklash `project-images` public storage bucket’iga saqlanadi. Jadvaldagi RLS siyosatlari public foydalanuvchiga faqat published loyihalarni o‘qishga, autentifikatsiyadan o‘tgan foydalanuvchiga esa boshqarishga ruxsat beradi.
