# مصادر صور المالك (ديسمبر 2026)

- **311 صورة** بعتها المالك على Google Drive بنفس الأسماء اللي في `PHOTO_LIST_AR.md` و`PHOTO_LIST_2_AR.md`.
- **المصدر** حسب ملفات المالك (`photo_list_sources.csv` و`photo_list_2_sources.csv`): الصور اتعملت بالذكاء الاصطناعي بأداة Muse بتاريخ 21 ديسمبر 2026، وهي صور واقعية من غير كتابة ولا علامة مائية.
- **الرخصة:** لسه **لازم تتأكد**. الملاحظة المكتوبة في الملفات: «TO_VERIFY_BEFORE_USE». قبل النشر، راجع شروط الاستخدام التجاري للأداة. الصور مش محتاجة اسم مصوّر جنبها.

## تركيبها في الموقع

الأمر من فولدر `10_platform`:

```bash
python3 -I tools/scene_art/import_owner_photos.py <فولدر القائمة 1> <فولدر القائمة 2>
```

كل صورة بتتقصّ من النص على المقاس المطلوب، وبتتحفظ WebP بأعلى جودة تدخل في الحجم المسموح.

| الاسم | مكانها في الموقع | المقاس |
|---|---|---|
| صور الدروس (`gen` و`scene`) | `learn/img/gen/` و`learn/img/scene/` | 768×512، من 40 لـ 71 KB، والمتوسط 45 KB |
| `r-<id>` | `learn/img/read/<id>.webp`، وكل قصة في `reading.json` بتشاور عليها | 768×512 |
| `rd-practice-<مكان>` | `learn/img/rd/practice-<مكان>.webp`، صورة تمرين اليوم | 768×512 |
| `rd-<قسم>` | `learn/img/rd/<قسم>.webp`، بتظهر لو الخبر ملوش صورة خاصة بيه | 768×512 |
| `web-home-hero` | `assets/photo/home.webp` (الصفحة الرئيسية) و`city.webp` (خلفية الألعاب) | 1008×732 و1200×800 |
| `web-shop` | `assets/photo/shop.webp` | 1200×800 |
| `web-signin` | `assets/photo/signin.webp` | 720×1080 |

علشان تغيّر أي صورة: حطّ الصورة الجديدة بنفس الاسم في الفولدر، وشغّل الأمر تاني، وبعدين شغّل الاختبار ده:

```bash
node tests/learn_images.mjs
```

الصور الحقيقية اللي جاية من Wikimedia في `learn/img/de/` ليها مصادرها في `credits.json`، والسكربت ده مش بيلمسها.

## صور كورس الأطفال

- **صور الكلمات** (`learn/img/kids/e/`): Fluent Emoji 3D من Microsoft، رخصة MIT (حزمة npm ‏`@lobehub/fluent-emoji-3d`).
- **المشاهد** (`learn/img/kids/k*.webp`): مرسومة عندنا أوفلاين بـ `tools/kids_draw.py` بموديل DreamShaper XL Lightning (نسخة SFW، رخصة CreativeML OpenRAIL++-M، الاستخدام التجاري مسموح). كل صورة بتتراجع بالعين قبل النشر.
- الصور المؤقتة (`temporary_pictures.json`) نسخ من صور المالك، ظاهرة لحد ما توصل الصور الأصلية المطلوبة في `IMAGES_NEEDED_3.xlsx`.
