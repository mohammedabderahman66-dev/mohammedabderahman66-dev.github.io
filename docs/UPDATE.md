# تحديث الموقع

عدّل `data/projects.json` للمشاريع و`data/links.json` للروابط. لا حاجة إلى تعديل HTML أو JavaScript لإضافة بطاقة أو رابط. لا تنشر مشروعاً أو رابطاً قبل اعتماده من عبد الرحمن.

## قبل التعديل

إذا كنت تعدّل نسخة موجودة على GitHub من جهاز آخر، اسحب آخر التغييرات أولاً لتجنب الكتابة فوق عمل حديث:

```sh
git pull --rebase origin main
```

## إضافة مشروع أو تعديله

أضف عنصراً إلى قائمة `data/projects.json`:

```json
[
  {
    "title": "اسم المشروع",
    "description": "وصف موجز معتمد لما يفعله المشروع.",
    "category": "android",
    "url": "https://example.com",
    "mark": "م"
  }
]
```

القيم المسموحة في `category`: `android` أو `web` أو `tools`. اجعل `url` رابطاً عاماً معتمداً؛ إذا لم يتوفر رابط، استخدم `"url": ""` وستظهر عبارة «قريباً». احذف `mark` إن لم تحتج إلى حرف رمزي.

تأكد من صحة JSON: استخدم علامات اقتباس مزدوجة، ولا تضع فاصلة بعد العنصر الأخير. عند وجود أكثر من مشروع افصل العناصر بفاصلة.

## إضافة رابط أو تعديله

أضف عنصراً إلى قائمة `data/links.json`:

```json
[
  { "label": "GitHub", "url": "https://github.com/your-account" },
  { "label": "رابط آخر", "url": "https://example.com" }
]
```

تدعم الروابط عناوين `https://` و`http://` فقط.

## من الحاسوب

بعد حفظ التغييرات:

```sh
git pull --rebase origin main
git add data/projects.json data/links.json
git commit -m "تحديث المشاريع والروابط"
git push origin main
```

## من الهاتف عبر متصفح GitHub

1. افتح مستودع الموقع على GitHub ثم افتح `data/projects.json` أو `data/links.json`.
2. اضغط زر القلم لتحرير الملف. إذا كنت تستخدم نسخة محلية أو محرر Codespaces، نفّذ `git pull --rebase origin main` قبل التعديل.
3. أضف العنصر مع الحفاظ على صيغة JSON، ثم راجع التغييرات.
4. احفظ التعديل برسالة commit واضحة إلى فرع `main`.
5. انتظر تحديث GitHub Pages، ثم افتح الموقع من الهاتف للتأكد من ظهور التعديل.

## من الهاتف عبر Termux

```sh
pkg install git
git clone https://github.com/mohammedabderahman66-dev/mohammedabderahman66-dev.github.io.git
cd mohammedabderahman66-dev.github.io
git pull --rebase origin main
```

حرّر ملف JSON بمحرر نصوص، ثم احفظ وادفع التغيير:

```sh
git add data/projects.json data/links.json
git commit -m "تحديث المشاريع والروابط"
git push origin main
```

إذا طلب GitHub مصادقة، استخدم تسجيل الدخول الآمن عبر `gh auth login`؛ لا تضع رمز الوصول في ملف داخل المستودع.


## النصوص بلغتين

عند اعتماد مشروع جديد، أضف عنواناً ووصفاً بالعربية والإنجليزية. الصيغة المفضلة:

```json
{
  "title": { "ar": "اسم المشروع", "en": "Project name" },
  "description": { "ar": "وصف موجز.", "en": "A short description." },
  "category": "web",
  "url": ""
}
```

يمكن استخدام `titleAr` و`titleEn` و`descriptionAr` و`descriptionEn` بدلاً من الكائنين. أضف روابط متعددة اختيارياً في `links`، مع `label` ثنائي اللغة و`url` لكل رابط. تظل `data/projects.json` و`data/links.json` مصدر المحتوى، ولا تُضف أي مشروع أو عنوان عام دون اعتماده.
