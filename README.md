# 📚 استمارة إنشاء قصة طفلك — Clip-Z Studio

موقع/فورم تفاعلي بتصميم Clip-Z لجمع بيانات الأطفال وإنشاء قصصهم الشخصية.

---

## 🚀 النشر على Vercel (مجاني)

### الخطوة ١: رفع المشروع على GitHub
1. اعمل حساب على [github.com](https://github.com) (لو معندكش)
2. اعمل **New repository** اسمه مثلاً `clipz-story-form`
3. ارفع كل ملفات هذا المجلد عليه (اسحب وارمي الملفات في صفحة الريبو، أو استخدم GitHub Desktop)

### الخطوة ٢: ربط Vercel
1. اعمل حساب على [vercel.com](https://vercel.com) وسجل دخول بـ GitHub
2. اضغط **Add New Project**
3. اختر الريبو `clipz-story-form`
4. Vercel هيكتشف إنه مشروع Vite تلقائيًا — اضغط **Deploy**
5. خلال دقيقة هيديك لينك زي: `clipz-story-form.vercel.app`

هذا اللينك دائم ومجاني، وكل مرة تعمل تحديث على GitHub، Vercel هيحدثه تلقائيًا.

---

## 🔗 ربط الفورم بـ Google Sheets

### ١. اعمل Google Sheet جديد
سمّيه مثلاً `طلبات قصص الأطفال`

### ٢. افتح Apps Script
من القايمة: **Extensions** → **Apps Script**

### ٣. الصق هذا الكود
```javascript
function doPost(e) {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        "التاريخ", "اسم الطفل", "العمر", "الجنس",
        "الهوايات", "الصفات", "المغامرة", "طلب خاص",
        "شخصية ١", "شخصية ٢", "رفيق خيالي",
        "القيمة التربوية", "رسالة خاصة",
        "ولي الأمر", "الجوال", "الإيميل", "المدينة",
        "صورة الطفل", "صورة إضافية", "صورة ش١", "صورة ش٢"
      ]);
    }

    const d = JSON.parse(e.postData.contents);

    sheet.appendRow([
      new Date(),
      d.childName || "", d.age || "", d.gender || "",
      d.hobbies || "", d.traits || "", d.adventure || "", d.adventureOther || "",
      d.char1 || "", d.char2 || "", d.pet || "",
      d.value || "", d.customValue || "",
      d.parentName || "", d.phone || "", d.email || "", d.city || "",
      d.photoMain ? "✅" : "—", d.photoExtra ? "✅" : "—",
      d.char1Photo ? "✅" : "—", d.char2Photo ? "✅" : "—",
    ]);

    MailApp.sendEmail({
      to: "Ziadkarem322@gmail.com",
      subject: "📚 طلب قصة جديد — " + (d.childName || ""),
      body:
        "وصل طلب جديد!\n\n" +
        "الطفل: " + d.childName + " | العمر: " + d.age + " | " + d.gender + "\n" +
        "الهوايات: " + d.hobbies + "\n" +
        "الصفات: " + d.traits + "\n" +
        "المغامرة: " + d.adventure + "\n" +
        "القيمة: " + d.value + "\n\n" +
        "ولي الأمر: " + d.parentName + "\n" +
        "الجوال: " + d.phone + "\n" +
        "الإيميل: " + (d.email || "—") + "\n" +
        "المدينة: " + (d.city || "—")
    });

    return ContentService.createTextOutput(JSON.stringify({ result: "success" }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ result: "error", message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
```

### ٤. Deploy
- **Deploy** → **New deployment** → Type: **Web app**
- Execute as: **Me**
- Who has access: **Anyone**
- اضغط **Deploy** ووافق على الصلاحيات
- **انسخ الـ Web app URL**

### ٥. حط اللينك في الكود
افتح `src/StoryForm.jsx` وغيّر السطر ده في الأعلى:
```javascript
const GOOGLE_SCRIPT_URL = "هنا الصق اللينك بتاعك";
```
بعدها ارفع التحديث على GitHub — Vercel هيحدث الموقع تلقائيًا.

---

## 🛠 التشغيل محليًا (اختياري، للمطورين)
```bash
npm install
npm run dev
```

## 📁 هيكل المشروع
```
clipz-story-form/
├── public/
│   └── logo.png          ← شعار Clip-Z
├── src/
│   ├── StoryForm.jsx      ← الفورم بالكامل
│   └── main.jsx
├── index.html
├── package.json
└── vercel.json
```

---

**Clip-Z Studio** — "كل طفل يستحق أن يكون بطل حكايته." 🎈
