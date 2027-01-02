"""Generate static Arabic SEO landing pages (levels, exams, goals) into public/<slug>/index.html.
Each page: unique title/description, H1, real content, FAQ, CTAs, Course/FAQPage/BreadcrumbList JSON-LD.
Run: python3 tools/landing.py  (then tools/seo.py is NOT needed for these pages – they carry their own head)."""
import html, json, os

ROOT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "public")
D = "https://dabeideutsch.com"
LV = {"C1": ("#7A5A14", "#33260A"), "Kids": ("#0B5FA5", "#0A3558"), "A1": ("#2F7A27", "#0E3909"), "A2": ("#2160A8", "#0B2545"), "B1": ("#6A44A6", "#2E1A4D"), "B2": ("#A63232", "#3E0D10")}

PAGES = [
  {"slug": "courses/a1", "level": "A1", "title": "كورس ألماني A1 أونلاين للمبتدئين – من الصفر مع ترينر | dabei Deutsch",
   "desc": "تعلّم الألماني A1 من الصفر أونلاين: 5 كتب تفاعلية بفيديوهات حقيقية، ترينرز، واجبات بتصحيح فوري، وتحضير امتحان Goethe Start Deutsch 1 وtelc A1، وشهادة.",
   "h1": "كورس ألماني A1 للمبتدئين – ابدأ من الصفر بشكل صحيح", "lead": "مستوى A1 هو أول خطوة في الألماني: ستتعلّم أن تعرّف بنفسك، وتسأل وتجيب في المواقف اليومية، وتفهم جملًا بسيطة. وهذا المستوى المطلوب لتأشيرة لمّ الشمل.",
   "learn": ["تعرّف بنفسك وبعائلتك وبعملك", "الأرقام والساعة والأيام والمواعيد", "التسوق والأكل والشرب في المطعم", "الاتجاهات والمواصلات والسكن", "الأفعال في المضارع، والأسئلة، وأدوات التعريف والنفي (kein)", "النطق الصحيح للحروف الألمانية (ä, ö, ü, ch, r)"],
   "exam": "في آخر المستوى تُمتحن امتحان A1 بنفس شكل Goethe-Zertifikat A1: Start Deutsch 1 وtelc Deutsch A1: استماع، قراءة، كتابة، وكلام. وعندما تنجح تأخذ شهادة إتمام من dabei Deutsch برقم تحقق.",
   "who": ["مبتدئ تمامًا ولا يعرف أي كلمة", "مسافر للمّ الشمل ويحتاج A1", "تريد أساسًا قويًا قبل أن تكمل إلى B1"], "dur": "حوالي شهرين (3–5 ساعات في الأسبوع)",
   "faq": [("كم من الوقت أحتاج لإنهاء A1؟", "مع مذاكرة 3–5 ساعات في الأسبوع، حوالي شهرين. وإذا ذاكرت أكثر يمكن أن تنتهي أسرع."), ("هل أحتاج إلى معرفة شيء قبل أن أبدأ؟", "لا، أبدًا. الشرح بالعربي، والدروس تبدأ من الحروف والنطق."), ("هل يجهّزني الكورس لامتحان جوته A1؟", "نعم، الامتحان النهائي مصمَّم بنفس أجزاء Start Deutsch 1، ومعه امتحانات تجريبية.")]},
  {"slug": "courses/a2", "level": "A2", "title": "كورس ألماني A2 أونلاين – الحياة اليومية بثقة | dabei Deutsch",
   "desc": "كورس ألماني A2 أونلاين: 6 كتب تفاعلية، فيديوهات حقيقية من ألمانيا، تصحيح فوري، ترينر، وتحضير Goethe A2 وtelc A2 وشهادة.",
   "h1": "كورس ألماني A2 – تكلّم عن نفسك وحياتك بثقة", "lead": "في A2 تبدأ تحكي عن الماضي، وتتعامل مع الطبيب والعمل والسكن، وتكتب رسائل قصيرة. هذا المستوى الذي يجعلك تعيش يومك في ألمانيا دون أن تضيع.",
   "learn": ["الماضي (Perfekt، وPräteritum للأفعال المهمة)", "الجمل الفرعية مع weil وdass وwenn", "الطبيب والصحة والمواعيد", "العمل والسكن والإجازات", "حروف الجر والـ Dativ والأفعال مع حروف جر", "كتابة بريد إلكتروني، والسؤال والرد في المواقف اليومية"],
   "exam": "امتحان نهاية A2 بنفس شكل Goethe-Zertifikat A2 وtelc Deutsch A2: Hören, Lesen, Schreiben, Sprechen، مع تصحيح فوري للكتابة والكلام ومراجعة الترينر، وشهادة برقم تحقق.",
   "who": ["أنهيت A1 وتريد أن تكمل", "تعيش في ألمانيا وتحتاج إلى التعامل باللغة في يومك", "تحتاج A2 لعمل أو تأشيرة"], "dur": "حوالي 12 أسبوعًا",
   "faq": [("هل يمكنني أن أبدأ A2 مباشرة؟", "إذا كان عندك أساس A1، فخذ اختبار تحديد المستوى المجاني وسيخبرك من أي كتاب تبدأ بالضبط."), ("هل توجد محادثة مع أشخاص؟", "نعم، في الباقات التي فيها ترينر توجد جلسة محادثة كل أسبوع، وهناك أيضًا استوديو شادوينج تتمرّن فيه وحدك.")]},
  {"slug": "courses/b1", "level": "B1", "title": "كورس ألماني B1 أونلاين – للسفر والعمل والتأشيرة | dabei Deutsch",
   "desc": "كورس ألماني B1 أونلاين بمستوى احترافي: 7 كتب تفاعلية، ترينر خاص، جلسة محادثة أسبوعية، محاكاة مقابلات، تصحيح فوري، وتحضير Goethe B1 وtelc B1 وÖSD B1 للسفر والعمل.",
   "h1": "كورس ألماني B1 – المستوى الذي يفتح لك ألمانيا", "lead": "B1 هو المستوى المطلوب لأغلب تأشيرات العمل والتدريب المهني (Ausbildung) والإقامة. ستستطيع أن تتناقش وتعبّر عن رأيك وتكتب رسائل رسمية وتفهم الألماني الحقيقي في الشارع والعمل.",
   "learn": ["التعبير عن الرأي والنقاش والإقناع", "Konjunktiv II، الـ Passiv، والجمل الموصولة", "كتابة رسائل رسمية وشكاوى وطلبات", "مفردات العمل والمقابلات والحياة في ألمانيا", "فهم المذيعين والناس في الشارع (فيديوهات حقيقية)", "استراتيجيات كل جزء في امتحان B1"],
   "exam": "امتحان B1 بنفس شكل Goethe-Zertifikat B1 وtelc Deutsch B1 وÖSD B1: قراءة واستماع وكتابة وكلام بوقت، والنجاح من 60%. ومعه امتحانات تجريبية بالأجزاء الأربعة وتحضير للامتحان الشفهي.",
   "who": ["مسافر للعمل أو الـ Ausbildung", "تحتاج B1 للإقامة أو الجنسية", "تريد أن تتكلّم بطلاقة لا أن تحفظ القواعد فقط"], "dur": "حوالي 3 شهور",
   "faq": [("هل B1 كافٍ للعمل في ألمانيا؟", "لأغلب الوظائف والتدريب المهني نعم، وبعض المهن (مثل التمريض والطب) تطلب B2."), ("هل تجهّزونني لامتحان جوته B1 الرسمي؟", "نعم، الامتحانات عندنا بنفس الشكل والوقت، ومعها باقة Prüfungstraining متخصصة."), ("هل شهادتكم معتمدة؟", "شهادتنا تثبت أنك أنهيت المستوى ونجحت، ولها رقم تحقق. الامتحان الرسمي يُجرى في مراكز جوته/telc/ÖSD.")]},
  {"slug": "courses/b2", "level": "B2", "title": "كورس ألماني B2 أونلاين – للجامعة والمهن الطبية | dabei Deutsch",
   "desc": "كورس ألماني B2 أونلاين: نقاشات متقدمة، كتابة رسمية، تصحيح فوري متقدم، ترينر، وتحضير Goethe B2 وtelc B2 للجامعة والتمريض والطب.",
   "h1": "كورس ألماني B2 – احتراف اللغة للجامعة والمهن", "lead": "B2 هو المستوى الذي تطلبه أغلب الجامعات والمهن الطبية والتمريض. ستتعامل مع مواضيع معقدة، وتكتب نصوصًا رسمية متماسكة، وتتكلم بطلاقة وتلقائية.",
   "learn": ["النقاش والتحليل والمقارنة في مواضيع معقدة", "Konjunktiv I والكلام غير المباشر", "التراكيب المتقدمة: Partizipialattribute، Nominalisierung", "كتابة مقالات وآراء ورسائل بريد رسمية", "فهم المحاضرات والأخبار والنقاشات", "تحضير امتحان B2 الرسمي بكل أجزائه"],
   "exam": "امتحان B2 بنفس شكل Goethe-Zertifikat B2 وtelc Deutsch B2، مع تصحيح مفصل للكتابة والكلام، وشهادة برقم تحقق.",
   "who": ["طالب جامعة في ألمانيا", "تمريض أو طب أو مهن تحتاج B2", "تريد أن تصل إلى مستوى احترافي"], "dur": "حوالي 3 شهور",
   "faq": [("هل يوجد C1؟", "نعم، C1 متاح كاملًا: كتاب من 16 وحدة وتدريبات لكل المهارات وتحضير للامتحان."), ("هل يمكنني أن أستعد لامتحان B2 فقط؟", "نعم، باقة Prüfungstraining فيها 4 امتحانات تجريبية بالأجزاء الأربعة وتصحيح.")]},
  {"slug": "courses/c1", "level": "C1", "title": "كورس ألماني C1 أونلاين – للجامعة والعمل المتخصص | dabei Deutsch",
   "desc": "كورس ألماني C1 أونلاين بشرح عربي: كتاب من 16 وحدة مع الحلول، 16 درسًا في القواعد المتقدّمة، قراءة واستماع وكتابة ومحادثة، وتحضير امتحان Goethe C1 وtelc C1 Hochschule.",
   "h1": "كورس ألماني C1 – لغة الجامعة والعمل المتخصص", "lead": "في C1 تفهم النصوص الطويلة والمحاضرات، وتكتب بأسلوب رسمي متماسك، وتناقش وتعرض أفكارك بثقة. هذا هو المستوى المطلوب لأغلب الدراسة الجامعية بالألمانية وللوظائف المتخصصة.",
   "learn": ["الأسلوب الاسمي والجمل الوصفية الطويلة (Nominalstil, Partizipialattribute)", "نقل الكلام بأسلوب الصحافة: Konjunktiv I، وlaut، وzufolge", "18 نصًا عن العمل والبيئة والطب والمجتمع مع أسئلة", "محاضرات ومقابلات ونقاشات بصوت ألماني طبيعي", "كتابة تعليق ورسالة رسمية وتلخيص مع نماذج إجابة", "العرض الشفهي والنقاش والتفاوض ومقابلة العمل"],
   "exam": "تتدرّب بشكل Goethe-Zertifikat C1 وtelc Deutsch C1: قراءة، واستماع، وكتابة، ومحادثة. وعند نجاحك في امتحان المستوى تحصل على شهادة إتمام من dabei Deutsch برقم تحقق.",
   "who": ["أنهيت B2 وتريد الدراسة في جامعة ألمانية", "طبيب أو مهندس أو متخصص يحتاج لغة مهنية قوية", "تستعد لامتحان Goethe C1 أو telc C1 Hochschule"], "dur": "حوالي 3 شهور",
   "faq": [("هل أحتاج C1 للدراسة في ألمانيا؟", "أغلب البرامج التي تُدرَّس بالألمانية تطلب مستوى C1 أو ما يعادله مثل TestDaF 4 أو DSH-2. راجع دائمًا شروط الجامعة نفسها."), ("هل يوجد كتاب لمستوى C1؟", "نعم، 3 كتب PDF (C1.1 وC1.2 وC1.3) من 16 وحدة فيها النصوص والقواعد والتمارين والحلول ونصوص الاستماع، ومعه التدريب التفاعلي على المنصة."), ("كم يستغرق C1 بعد B2؟", "مع مذاكرة منتظمة من 5 إلى 7 ساعات في الأسبوع يحتاج أغلب الطلاب من 3 إلى 6 شهور.")]},
  {"slug": "german-for-kids", "level": "Kids", "title": "كورس ألماني للأطفال أونلاين من 5 إلى 15 سنة | dabei Deutsch",
   "desc": "كورس ألماني للأطفال أونلاين: 30 وحدة A1 وA2 بكلمات مصوّرة وألعاب وقصص بصوت ألماني، كتب تمارين بثلاث نسخ، وتقرير أسبوعي لولي الأمر. جرّب أول وحدة مجانًا.",
   "h1": "ألماني للأطفال – يتعلّم طفلك وهو يلعب", "lead": "كورس كامل للأطفال من 5 إلى 15 سنة بمحتوى آمن وبدون إعلانات. في كل وحدة كلمات مصوّرة وألعاب وقصة قصيرة وتدريب نطق ومهمة ينجزها الطفل مع العائلة، ويتابع ولي الأمر التقدّم من هاتفه.",
   "learn": ["300 كلمة مصوّرة بصوت ألماني مع أداة التعريف", "ألعاب: استمع واختر، والذاكرة، وتكوين الجمل، وكتابة الكلمات", "24 قصة قصيرة مع لينا وعمر", "تدريب نطق بالميكروفون ونجوم مع كل خطوة", "6 كتب PDF للتمارين والتلوين مع الحلول: ألماني–عربي، ألماني–إنجليزي، ألماني–ألماني", "حساب خاص للطفل، وحساب لولي الأمر يتابع منه كل طفل"],
   "exam_h": "كيف تتابع طفلك؟", "exam": "تنشئ حساب ولي أمر مجانًا، ومنه حسابًا لكل طفل باسم دخول وكلمة مرور، بدون هاتف أو بريد إلكتروني. في صفحتك ترى ماذا درس اليوم وهذا الأسبوع، والوحدات المكتملة ودرجاتها، والجلسات القادمة. الاشتراك والدفع من حسابك أنت، والطفل لا يرى الأسعار.",
   "who": ["عائلة تستعد للانتقال إلى ألمانيا أو النمسا", "طفل في مدرسة ألمانية أو يدرس الألمانية كلغة ثانية", "ولي أمر يريد محتوى آمنًا ومتابعة واضحة"], "dur": "30 وحدة: وحدة أو وحدتان في الأسبوع",
   "faq": [("من أي عمر يبدأ الطفل؟", "من 5 سنوات. الأطفال من 5 إلى 8 سنوات يتعلّمون بالصور والصوت دون كتابة، ومن 9 إلى 15 سنة تُضاف خطوة كتابة الكلمات."), ("هل يحتاج الطفل إلى معرفة الألمانية؟", "لا. الوحدة الأولى تبدأ من التحية والاسم والعمر."), ("هل يمكن أن يكون مع الطفل مدرّب؟", "نعم، في باقة Kinder + Trainer: مدرّب خاص و12 جلسة مباشرة مناسبة لعمر الطفل."), ("هل توجد تجربة مجانية؟", "نعم، الوحدة الأولى مفتوحة للتجربة بعد إنشاء حساب.")]},
  {"slug": "goethe-telc", "level": "B1", "title": "تحضير امتحان جوته وtelc وÖSD أونلاين (A1–B2) | dabei Deutsch",
   "desc": "تحضير امتحان Goethe-Zertifikat وtelc وÖSD أونلاين: امتحانات تجريبية بنفس الشكل والوقت، تصحيح فوري للكتابة والكلام وترينر، واستراتيجيات كل جزء.",
   "h1": "تحضير امتحان جوته وtelc وÖSD – ادخل الامتحان وأنت جاهز", "lead": "الامتحان الرسمي ليس فقط لغة، بل وقت واستراتيجية أيضًا. عندنا امتحانات تجريبية بنفس أجزاء Goethe وtelc وÖSD: Lesen, Hören, Schreiben, Sprechen، ونصحّح لك الكتابة والكلام بالتفصيل.",
   "learn": ["شكل كل جزء في الامتحان والوقت المسموح", "استراتيجيات القراءة والاستماع (بعض المقاطع تُسمع مرة واحدة فقط)", "كتابة الرسائل والمقالات بالشكل الذي يتوقعه المصحّح", "محاكاة الامتحان الشفهي مع ترينر", "تصحيح فوري + ملاحظات الترينر", "شهادة نتيجة بتفاصيل كل مهارة"],
   "exam": "باقة Prüfungstraining: 4 امتحانات تجريبية بوقت محدد، بالأجزاء الأربعة، تصحيح الكتابة والكلام، ومحاكاة الامتحان الشفهي، لامتحان B1 أو B2. أما A1 وA2 فالتدريب على امتحانهما داخل كورس المستوى نفسه.",
   "who": ["عندك موعد امتحان رسمي قريبًا", "رسبت في جزء وتحتاج تقويته", "تريد أن تعرف مستواك الحقيقي قبل أن تدفع رسوم الامتحان"], "dur": "6 أسابيع",
   "faq": [("هل الامتحانات عندكم مثل الرسمية تمامًا؟", "نفس الأجزاء والوقت ونوع الأسئلة، لكن الأسئلة أصلية من عندنا غير منقولة من الامتحانات الرسمية."), ("هل تسجّلونني في الامتحان الرسمي؟", "نساعدك أن تختار المركز والموعد، والتسجيل يكون في مراكز جوته/telc/ÖSD.")]},
  {"slug": "german-for-work", "level": "B1", "title": "ألماني للسفر والعمل في ألمانيا – من الصفر إلى B1 | dabei Deutsch",
   "desc": "برنامج Ziel Deutschland: ألماني من الصفر إلى B1 للسفر والعمل والتدريب المهني، مع ترينر، تحضير امتحان، CV بالألماني، تدريب مقابلات، ومساعدة في خطوات السفر.",
   "h1": "ألماني للسفر والعمل في ألمانيا – خطة كاملة حتى تصل", "lead": "إذا كان هدفك العمل أو الـ Ausbildung في ألمانيا، اللغة هي المفتاح. برنامج Ziel Deutschland يأخذك من الصفر حتى B1 مع ترينر، ويجهزك للامتحان والمقابلة والسفر نفسه.",
   "learn": ["A1 → A2 → B1 بخطة واضحة ومواعيد", "ألماني العمل: المقابلات، رسائل البريد، الحديث مع الزملاء", "CV وخطاب دافع (Anschreiben) بالألماني", "تدريب على مقابلات العمل بالألماني", "خطوات التأشيرة والأوراق والوصول (Anmeldung، بنك، تأمين)", "التواصل مع الجالية العربية في ألمانيا"],
   "exam": "في آخر كل مستوى امتحان بنظام جوته وtelc، وفي الآخر تحضير مكثف لامتحان B1 الرسمي المطلوب للتأشيرة.",
   "who": ["تريد Ausbildung أو عملًا في ألمانيا", "تمريض ومهن صحية (تكمّل لـ B2)", "تريد أن تسافر وأنت تفهم كل خطوة"], "dur": "6–9 شهور",
   "faq": [("هل توفّرون عملًا؟", "نساعدك في تجهيز ملفك والتدرّب على المقابلات، ونرسل لك فرصًا من شركائنا عندما تصل إلى المستوى المطلوب."), ("كيف أبدأ؟", "خذ اختبار تحديد المستوى المجاني، وتواصل معنا على واتساب لنضع لك خطة.")]},
  {"slug": "german-online-egypt", "level": "A1", "title": "أفضل كورس ألماني أونلاين في مصر – بالجنيه المصري | dabei Deutsch",
   "desc": "كورس ألماني أونلاين في مصر من A1 إلى C1 بأسعار بالجنيه: كتب تفاعلية، ترينرز مصريون، جلسة محادثة أسبوعية، محاكاة مقابلات، امتحانات بنظام جوته، وشهادة. اختبار مستوى مجاني.",
   "h1": "كورس ألماني أونلاين في مصر – من بيتك وبالجنيه المصري", "lead": "لا تحتاج إلى الذهاب إلى معهد ولا إلى تضييع الوقت في المواصلات. dabei Deutsch منصة كاملة لتعلم الألماني أونلاين من أي مكان في مصر، بأسعار بالجنيه، ودفع سهل، ومتابعة حقيقية من ترينر.",
   "learn": ["كل المستويات من A1 إلى C1 (23 كتابًا تفاعليًا و217 درس فيديو، و3 كتب C1)", "شرح بالعربي وأمثلة من الحياة الحقيقية", "واجب بعد كل درس يُصحَّح فورًا", "جلسة محادثة أسبوعية مع ترينر", "متابعة على واتساب ودعم فني", "امتحانات وشهادة لكل مستوى"],
   "exam": "كل مستوى ينتهي بامتحان بنظام جوته وtelc، وشهادة برقم تحقق يمكنك أن تضعها في الـ CV.",
   "who": ["طالب أو خريج يريد أن يسافر", "موظف يحتاج الألماني للعمل", "أي شخص يريد أن يتعلم بمرونة من البيت"], "dur": "مرن حسب الباقة",
   "faq": [("كيف أدفع؟", "بالجنيه المصري، تختار الباقة ونكمل معك على واتساب بطرق الدفع المتاحة."), ("هل توجد تجربة مجانية؟", "نعم، بعد اختبار تحديد المستوى يمكنك أن تجرّب أول وحدة A1.1 مجانًا.")]},
]

from guides import GUIDES
PAGES += GUIDES
from landing_en import EN, UI

KX = {"ar": ["أنشئ حساب ولي أمر مجانًا", "كتب الأطفال", "كتابان مصوّران لمستوى A1 وA2 بثلاث نسخ: ألماني–عربي، ألماني–إنجليزي، ألماني فقط. كلمات بالصور وقصص وألغاز وتلوين، والحلول في آخر الكتاب.", "ثلاثة حسابات، لكل واحد مكانه", ["👧 حساب الطفل", "كورس الأطفال والألعاب فقط، باسم دخول سهل. بدون أسعار وبدون رسائل من غرباء."], ["👪 حساب ولي الأمر", "كل أطفالك في صفحة واحدة: دروس اليوم، والتقدّم، والاشتراك."], ["🎓 حساب الطالب", "للكبار من A1 إلى C1: الدروس والكتب والامتحانات والترينر."]],
      "en": ["Create a free parent account", "The children's books", "Two illustrated books for A1 and A2 in three editions: German–Arabic, German–English and German only. Picture words, stories, puzzles and colouring, with the answers at the end.", "Three kinds of account", ["👧 Child account", "Only the kids' course and games, with an easy user name. No prices and no messages from strangers."], ["👪 Parent account", "All your children on one page: today's lessons, progress and subscription."], ["🎓 Student account", "For adults from A1 to C1: lessons, books, exams and a trainer."]]}
def kids_books(lang):
    x = KX[lang]
    return ('<section style="padding-top:0"><div class="wrap"><div class="card" style="display:flex;gap:22px;flex-wrap:wrap;align-items:center">' + "".join(f'<img src="/learn/img/books/kids-{l}.webp" alt="Deutsch für Kinder {n}" width="170" height="240" loading="lazy" style="border-radius:10px;box-shadow:0 10px 26px rgba(20,30,60,.22)">' for n, l in ((1, "a1"), (2, "a2")))
      + f'<div style="flex:1 1 240px;min-width:min(240px,100%)"><h2 style="font-size:26px">{x[1]}</h2><p>{x[2]}</p><a class="btn navy" href="/account/?as=parent#register">{x[0]}</a></div></div><h2 style="font-size:26px;margin:34px 0 14px">{x[3]}</h2><div class="grid g3">' + "".join(f'<div class="card"><h3 class="mt0">{a}</h3><p class="muted" style="margin:0">{b}</p></div>' for a, b in x[4:]) + "</div></div></section>")

def loc(p, lang):
    """the page in one language: English replaces the texts it has; source links keep their URL (None = keep the original label)"""
    if lang == "ar": return p
    q = dict(p); en = EN[p["slug"]]
    q.update({k: v for k, v in en.items() if k != "links"})
    if p.get("links"): q["links"] = [((en.get("links") or [None] * len(p["links"]))[i] or l, u) for i, (l, u) in enumerate(p["links"])]
    return q

PRE = {"ar": "", "en": "/en"}
OPEN = [("grammar", "قواعد اللغة الألمانية: أكثر من 100 موضوع مجاني بالصوت", "German grammar: 101 free topics with audio"), ("exam", "امتحانات جوته من A1 إلى C1: الأجزاء ودرجة النجاح", "Goethe exams A1 to C1: parts and pass marks"), ("guide/german-questions", "أسئلة وأجوبة عن تعلّم الألمانية", "Questions and answers about learning German"), ("guide/german-courses-for-arabic-speakers", "مقارنة كورسات الألماني أونلاين للعرب", "Online German courses for Arabic speakers compared")]
def open_links(p, lang):
    """the pages of tools/public_pages.py; a course page links to the exam of its own level first"""
    lv = p["level"] if p["slug"].startswith("courses/") else ""; k = 1 if lang == "ar" else 2
    L = ([(f"exam/goethe-{lv.lower()}", f"امتحان جوته {lv}: الأجزاء والمدة ودرجة النجاح", f"Goethe {lv} exam: parts, duration and pass mark")] if lv else []) + OPEN
    return "".join(f'<a href="{PRE[lang]}/{x[0]}/">{html.escape(x[k])}</a>' for x in L)

def body(p, u):
    """optional article body (sections: [(heading, paragraph or [items])]) and official sources (links: [(label, url)])"""
    e = html.escape; out = ""
    if p.get("sections"):
        parts = []
        for h, t in p["sections"]:
            inner = (f'<ul class="ck">' + "".join(f'<li><svg class="ic"><use href="/assets/icons.svg#i-check"/></svg><span>{e(x)}</span></li>' for x in t) + "</ul>") if isinstance(t, list) else f"<p>{e(t)}</p>"
            parts.append(f'<h2 style="font-size:24px;margin:26px 0 6px">{e(h)}</h2>{inner}')
        out += f'<section class="lc" style="padding-top:0"><div class="wrap"><article class="card" style="max-width:860px;margin:0 auto;line-height:1.9">{"".join(parts)}</article></div></section>\n'
    if p.get("links"):
        out += ('<section style="padding-top:0"><div class="wrap"><div class="card rel" style="max-width:860px;margin:0 auto"><h3>' + e(u["src_h"]) + '</h3>'
                + "".join(f'<a href="{e(h)}" target="_blank" rel="noopener">{e(l)} ↗</a>' for l, h in p["links"])
                + '<p class="muted" style="margin-top:12px">' + e(u["src_note"]) + '</p></div></div></section>\n')
    return out


WEEKS = {"C1": 12, "Kids": 24, "A1": 8, "A2": 12, "B1": 12, "B2": 12}  # typical weeks per level at about 4 hours a week (llms.txt)

ART = {"C1": "l-c1-gedaechtnis", "Kids": "a2-fahrrad", "A1": "l-a1-bahnhof", "A2": "a2-fahrrad", "B1": "l-b1-uni-sprechstunde", "B2": "l-b2-mitarbeitergespraech"}

def page(p0, lang="ar"):
    p, u = loc(p0, lang), UI[lang]; other = "en" if lang == "ar" else "ar"
    url = f"{D}{PRE[lang]}/{p['slug']}/"; alt = f"{D}{PRE[other]}/{p['slug']}/"
    c1, c2 = LV[p["level"]]
    faq_ld = {"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in p["faq"]]}
    course = {"@type": "Course", "name": p["h1"], "description": p["desc"], "inLanguage": "de", "educationalLevel": p["level"].replace("Kids", "A1"),
              "provider": {"@type": "EducationalOrganization", "name": "dabei Deutsch", "url": D + "/"},
              "hasCourseInstance": {"@type": "CourseInstance", "courseMode": "Online", "inLanguage": lang,
                                    "courseSchedule": {"@type": "Schedule", "duration": "PT4H", "repeatFrequency": "P1W", "repeatCount": WEEKS[p["level"]]}},
              "offers": {"@type": "Offer", "category": "Paid", "priceCurrency": "EGP", "url": D + "/#packages"}}
    crumbs = {"@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "dabei Deutsch", "item": D + "/"}, {"@type": "ListItem", "position": 2, "name": p["h1"], "item": url}]}
    org = {"@type": "EducationalOrganization", "@id": D + "/#org", "name": "dabei Deutsch", "url": D + "/", "logo": {"@type": "ImageObject", "url": D + "/assets/icon-512.png", "width": 512, "height": 512}}
    is_level = p["slug"].startswith("courses/")
    if is_level:
        course.update({"@id": url+"#course", "url": url, "courseCode": p["level"], "image": D + "/learn/img/gen/" + ART[p["level"]] + ".webp"})
    if p.get("kind") == "guide":
        main = {"@type": "Article", "headline": p["h1"], "description": p["desc"], "inLanguage": lang, "about": u["about"],
                "author": {"@id": D + "/#org"}, "publisher": {"@id": D + "/#org"}, "datePublished": p.get("date", "2026-12-02"), "dateModified": p.get("date", "2026-12-02"), "mainEntityOfPage": url, "image": D + "/assets/og.jpg"}
        graph = [org, main, faq_ld, crumbs]
    else:
        graph = [course, faq_ld, crumbs]
    ld = json.dumps({"@context": "https://schema.org", "@graph": graph}, ensure_ascii=False)
    e = html.escape
    others = [loc(x, lang) for x in PAGES if x["slug"] != p["slug"]]
    photo = f'<img src="/learn/img/gen/{ART[p["level"]]}.webp" width="520" height="360" fetchpriority="high" alt="">' if is_level else ""
    return f"""<!doctype html>
<html lang="{lang}" dir="{'rtl' if lang == 'ar' else 'ltr'}" data-force-lang="{lang}">
<head>
<meta charset="utf-8">
<title>{e(p['title'])}</title>
<meta name="description" content="{e(p['desc'])}">
<meta name="robots" content="index, follow, max-image-preview:large">
<link rel="canonical" href="{url}">
<link rel="alternate" hreflang="{lang}" href="{url}"><link rel="alternate" hreflang="{other}" href="{alt}"><link rel="alternate" hreflang="x-default" href="{D}/{p['slug']}/">
<meta property="og:type" content="website"><meta property="og:site_name" content="dabei Deutsch"><meta property="og:url" content="{url}"><meta property="og:title" content="{e(p['title'])}"><meta property="og:description" content="{e(p['desc'])}"><meta property="og:image" content="{D}/assets/og.jpg"><meta property="og:locale" content="{u['locale']}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="{D}/assets/og.jpg">
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#0B1222">
<link rel="icon" href="/favicon.ico" sizes="48x48"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="icon" href="/favicon-96x96.png" type="image/png" sizes="96x96"><link rel="apple-touch-icon" href="/apple-touch-icon.png"><link rel="manifest" href="/manifest.webmanifest">
<link rel="stylesheet" href="/assets/fonts/main.css">
<script src="/assets/i18n.js"></script><link rel="stylesheet" href="/assets/site.css">
<script type="application/ld+json">{ld}</script>
<style>.lh{{background:linear-gradient(150deg,{c1},{c2});color:#fff;padding:64px 0 70px}}.lh .crumb{{font-size:14px;opacity:.85}}.lh .crumb a{{color:#fff}}.lh h1{{font-size:clamp(30px,4vw,48px);margin:14px 0 12px}}.lh p{{font-size:19px;opacity:.92;max-width:760px}}.lh .lvb{{display:inline-block;font:900 20px var(--fl);background:rgba(255,255,255,.15);border:1px solid rgba(255,255,255,.3);border-radius:10px;padding:4px 12px}}
.lc ul.ck{{list-style:none;padding:0;margin:0}}.lc ul.ck li{{display:flex;gap:10px;padding:8px 0;border-bottom:1px dashed var(--line)}}.lc ul.ck li .ic{{color:var(--ok);margin-top:3px}}.rel a{{display:block;padding:10px 0;border-bottom:1px solid var(--line);text-decoration:none;font-weight:600}}.rel a:hover{{color:var(--red)}}</style>
<link rel="stylesheet" href="/assets/landing.css">
<link rel="stylesheet" href="/assets/ds.css">
</head>
<body>
<section class="lh"><div class="wrap"><div><div class="crumb"><a href="/">dabei Deutsch</a> › {e(p['h1'].split('–')[0].strip())} · <a href="{PRE[other]}/{p['slug']}/" hreflang="{other}" lang="{other}">{u['other_note']}</a></div>
<span class="lvb" style="margin-top:14px">{p['level']}</span><h1>{e(p['h1'])}</h1><p>{e(p['lead'])}</p>
<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:22px">{f'<a class="btn gold" href="/account/?as=parent#register">{KX[lang][0]}</a>' if p["slug"] == "german-for-kids" else f'<a class="btn gold" href="/test/">{e(u["test"])}</a>'}<a class="btn ghost" style="color:#fff" href="/#packages">{e(u['packages'])}</a></div></div>{photo}</div></section>
<section class="lc" style="padding-top:56px"><div class="wrap grid g2" style="align-items:start">
<div class="card"><h2 style="font-size:26px">{e(p.get('learn_h', u['learn_h']))}</h2><ul class="ck">{''.join(f'<li><svg class="ic"><use href="/assets/icons.svg#i-check"/></svg><span>{e(x)}</span></li>' for x in p['learn'])}</ul></div>
<div><div class="card"><h2 style="font-size:26px">{e(p.get('exam_h', u['exam_h']))}</h2><p class="muted">{e(p['exam'])}</p><p><b>{u['dur']}</b> {e(p['dur'])}</p></div>
<div class="card" style="margin-top:16px"><h2 style="font-size:22px">{e(p.get('who_h', u['who_h']))}</h2><ul class="ck">{''.join(f'<li><svg class="ic"><use href="/assets/icons.svg#i-user-check"/></svg><span>{e(x)}</span></li>' for x in p['who'])}</ul></div></div>
</div></section>
{body(p, u)}{kids_books(lang) if p["slug"] == "german-for-kids" else ""}<section style="padding-top:0"><div class="wrap"><div class="card" style="text-align:center;background:linear-gradient(135deg,#FFF4CC,#fff)"><h2 style="font-size:26px">{e(u['how_h'])}</h2><p class="muted" style="max-width:760px;margin:0 auto 16px">{e(u['how'])}</p><a class="btn navy" href="/#tour">{e(u['tour'])}</a> <a class="btn gold" href="/test/">{e(u['start'])}</a></div></div></section>
<section style="padding-top:0"><div class="wrap grid g2" style="align-items:start"><div><h2 style="font-size:26px">{e(u['faq_h'])}</h2>{''.join(f'<details class="q"><summary>{e(q)}</summary><p>{e(a)}</p></details>' for q, a in p['faq'])}</div>
<div class="card rel"><h3>{e(u['rel_h'])}</h3>{''.join(f'<a href="{PRE[lang]}/{o["slug"]}/">{e(o["h1"].split("–")[0].strip())}</a>' for o in others)}{open_links(p, lang)}<a href="/magazin/">{'Free German reading texts: a new topic every day' if lang == "en" else 'نصوص ألماني مجانية للقراءة: موضوع جديد كل يوم'}</a><a href="/test/">{e(u['rel_test'])}</a></div></div></section>
<script src="/assets/site.js"></script><script>DD.mount();</script>
</body>
</html>
"""

for p in PAGES:
    for lang in ("ar", "en"):
        d = os.path.join(ROOT, PRE[lang].strip("/"), p["slug"]); os.makedirs(d, exist_ok=True)
        open(os.path.join(d, "index.html"), "w", encoding="utf-8").write(page(p, lang))
    print("landing:", p["slug"], "(ar, en)")
# the public magazine: this shell is filled by the Worker (magPublic in public/_worker.js) with the published topics
import re
h = page(next(x for x in PAGES if x["slug"] == "guide/free-german-resources"), "ar")
i, j, k = h.index("<title>"), h.index('<meta name="viewport"'), h.index("<body>")
head = h[:i] + "<!--mag:head--><title>مجلة ألماني يومية | dabei Deutsch</title><!--/mag:head-->\n" + h[j:k]
head = re.sub(r'<script type="application/ld\+json">.*?</script>\n?', "", head, flags=re.S)
os.makedirs(os.path.join(ROOT, "magazin"), exist_ok=True)
open(os.path.join(ROOT, "magazin", "index.html"), "w", encoding="utf-8").write(head + """<body>
<!--mag:body--><section class="lh"><div class="wrap"><h1>مجلة ألماني يومية</h1><p>موضوع جديد كل يوم بخمس مستويات.</p><a class="btn gold" href="/account/">افتح المنصة</a></div></section><!--/mag:body-->
<script src="/assets/site.js"></script><script>DD.mount();</script>
</body>
</html>
""")
# sitemap
import re
sm = os.path.join(ROOT, "sitemap.xml"); s = open(sm, encoding="utf-8").read()
for p in PAGES:
    for pre in PRE.values(): s = re.sub(r"<url><loc>" + re.escape(f"{D}{pre}/{p['slug']}/") + r"</loc>.*?</url>\n?", "", s)
add = "".join(f'<url><loc>{D}{pre}/{p["slug"]}/</loc><lastmod>2026-12-21</lastmod><changefreq>monthly</changefreq><priority>0.8</priority></url>\n' for p in PAGES for pre in PRE.values())
s = s.replace("</urlset>", add + "</urlset>"); open(sm, "w", encoding="utf-8").write(s)
