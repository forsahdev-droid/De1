# 🚀 دليل نشر DE1 Academy على Vercel

## الخطوات المطلوبة:

### 1️⃣ الذهاب إلى Vercel
- افتح [Vercel](https://vercel.com)
- سجل دخول بحساب GitHub الخاص بك

### 2️⃣ استيراد المشروع
1. اضغط على **"Add New Project"** أو **"Import Project"**
2. اختر **GitHub** كمصدر
3. ابحث عن repository: **`ibrahimelseginy/DE1`**
4. اضغط على **"Import"**

### 3️⃣ إعدادات المشروع
عند استيراد المشروع، Vercel سيكتشف تلقائياً أنه مشروع Next.js.

**تأكد من الإعدادات التالية:**
- **Framework Preset**: Next.js
- **Root Directory**: `./` (الجذر)
- **Build Command**: `npm run build` أو `next build`
- **Output Directory**: `.next`
- **Install Command**: `npm install`

### 4️⃣ إضافة Environment Variables (متغيرات البيئة)

⚠️ **هذه الخطوة مهمة جداً!**

قبل الضغط على "Deploy"، اضغط على **"Environment Variables"** وأضف المتغير التالي:

#### المتغير المطلوب:

**Key (المفتاح):**
```
DATABASE_URL
```

**Value (القيمة):**
```
mongodb+srv://de1academyonline_db_user:wFxVxgXManFYRrvw@cluster0.2anwc0s.mongodb.net/de1_academy?retryWrites=true&w=majority&appName=Cluster0&tlsAllowInvalidCertificates=true
```

**Environment:** اختر `Production`, `Preview`, و `Development` (الثلاثة)

---

### 5️⃣ النشر (Deploy)
1. بعد إضافة Environment Variables، اضغط على **"Deploy"**
2. انتظر حتى ينتهي البناء (Build) - عادة يستغرق 2-5 دقائق
3. بعد النجاح، ستحصل على رابط مثل: `https://de1-xxx.vercel.app`

---

## 🔧 إعدادات إضافية (اختيارية):

### تخصيص النطاق (Domain)
- في لوحة تحكم Vercel، اذهب إلى **Settings** → **Domains**
- يمكنك إضافة نطاق مخصص أو استخدام النطاق المجاني من Vercel

### إعدادات Prisma
Vercel يدعم Prisma تلقائياً، لكن تأكد من:
1. ملف `package.json` يحتوي على:
   ```json
   "scripts": {
     "postinstall": "prisma generate"
   }
   ```
2. هذا سيضمن توليد Prisma Client تلقائياً عند كل deployment

---

## ✅ التحقق من النشر:

بعد النشر الناجح:
1. افتح رابط الموقع الذي أعطاك إياه Vercel
2. جرب إنشاء حجز جديد
3. تحقق من MongoDB Atlas لرؤية البيانات المحفوظة

---

## 🐛 حل المشاكل الشائعة:

### مشكلة: Build Failed
**الحل:**
- تحقق من Logs في Vercel
- تأكد من أن `DATABASE_URL` مضاف بشكل صحيح
- تأكد من أن جميع dependencies موجودة في `package.json`

### مشكلة: Database Connection Error
**الحل:**
- تحقق من أن IP `0.0.0.0/0` مفعل في MongoDB Atlas Network Access
- تحقق من صحة connection string في Environment Variables

### مشكلة: Prisma Client Error
**الحل:**
- تأكد من وجود `postinstall` script في `package.json`
- أعد النشر (Redeploy) من لوحة تحكم Vercel

---

## 📱 إعدادات إضافية للإنتاج:

### تحديث MongoDB Connection String للإنتاج
للأمان الأفضل في الإنتاج، يمكنك:
1. إزالة `tlsAllowInvalidCertificates=true` من connection string
2. استخدام IP محدد بدلاً من `0.0.0.0/0` في MongoDB Atlas

### مراقبة الأداء
- استخدم **Vercel Analytics** لمراقبة أداء الموقع
- راقب **MongoDB Atlas Metrics** لمراقبة استخدام قاعدة البيانات

---

## 🎉 تهانينا!
مشروعك الآن على الإنترنت ويمكن الوصول إليه من أي مكان في العالم! 🌍
