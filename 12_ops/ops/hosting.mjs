// Hosting choices that take Egyptian payment methods. Prices change: the tool always shows the
// date they were checked and the link, and tells the user to confirm on the site before paying.
export const CHECKED = "نوفمبر 2026";

export const PROVIDERS = [
  {
    id: "hostinger", name: "Hostinger (الموقع المصري)", url: "https://www.hostinger.com/eg/vps-hosting",
    pay: ["فوري", "فيزا / ماستركارد", "PayPal"], currency: "دولار (بيتحسب بالجنيه في فوري)",
    plan: "KVM 2", specs: "2 vCPU · 8 GB RAM · 100 GB NVMe · 8 TB ترافيك", price: "حوالي 8.99$ شهريًا لو دفعت سنتين مقدم (التجديد حوالي 14.99$)",
    dc: "اختار Frankfurt (ألمانيا) أو Netherlands: أقرب لمصر وأسرع", os: "Ubuntu 24.04 (Plain OS – من غير لوحة تحكم)",
    pros: ["أسهل لوحة تحكم وفيه دعم 24 ساعة", "بيقبل فوري من مصر", "أداء ثابت ومساحة كبيرة"],
    cons: ["أرخص سعر محتاج دفع سنة أو سنتين مقدم", "السعر بالدولار"],
    fit: { minStudents: 0, maxStudents: 3000 }, score: 10,
  },
  {
    id: "egyvps", name: "EgyVPS", url: "https://egyvps.com/",
    pay: ["فودافون كاش", "InstaPay", "كروت البنوك المصرية"], currency: "جنيه مصري",
    plan: "VPS بـ 2 vCPU و 4 GB RAM أو أعلى", specs: "اختار باقة فيها 4 GB RAM و 50 GB مساحة على الأقل", price: "بالجنيه – شوف الأسعار على الموقع",
    dc: "اسألهم عن داتا سنتر في أوروبا (أسرع) – لو في مصر كمان كويس", os: "Ubuntu 24.04",
    pros: ["الدفع بالجنيه وبفودافون كاش", "شركة مصرية ودعم بالعربي"],
    cons: ["الإمكانيات والأسعار بتتغير، اتأكد قبل الدفع"],
    fit: { minStudents: 0, maxStudents: 1500 }, score: 8,
  },
  {
    id: "enghosting", name: "EngHosting", url: "https://enghosting.com/",
    pay: ["فودافون كاش", "InstaPay"], currency: "جنيه مصري",
    plan: "Linux VPS (مش Windows)", specs: "2 vCPU · 4 GB RAM · 50 GB+ (اختار Linux مش Windows)", price: "باقات الـ VPS بتبدأ تقريبًا من 650 ج.م شهريًا (Windows) – الـ Linux غالبًا أرخص",
    dc: "اسألهم عن مكان السيرفر", os: "Ubuntu 24.04",
    pros: ["الدفع بالجنيه وفودافون كاش وانستاباي", "دعم مصري"],
    cons: ["تأكد إنك بتشتري Linux VPS مش Windows VPS"],
    fit: { minStudents: 0, maxStudents: 1500 }, score: 7,
  },
  {
    id: "purple", name: "Purple (wadipurple)", url: "https://wadipurple.com/",
    pay: ["فوري", "تحويل بنكي"], currency: "جنيه مصري",
    plan: "VM-1 أو أعلى", specs: "اختار 4 GB RAM لو متاح", price: "حوالي 444 ج.م شهريًا للباقة الصغيرة (معلومة ممكن تكون قديمة)",
    dc: "مصر", os: "Ubuntu 24.04",
    pros: ["فوري وجنيه مصري", "السيرفر في مصر"],
    cons: ["الأسعار المنشورة ممكن تكون قديمة – اتأكد معاهم"],
    fit: { minStudents: 0, maxStudents: 800 }, score: 6,
  },
];

// rough server size per number of students (most traffic is static files: books and pages)
export function sizeFor(students) {
  const n = +students || 0;
  if (n <= 500) return { cpu: 2, ram: 4, disk: 40, note: "يكفي لحد حوالي 500 طالب نشط و آلاف الزوار في اليوم." };
  if (n <= 2000) return { cpu: 2, ram: 8, disk: 80, note: "يكفي لحد حوالي 2000 طالب نشط." };
  return { cpu: 4, ram: 16, disk: 160, note: "أكتر من 2000 طالب نشط: سيرفر أكبر، وابعتلي نراجع الأرقام." };
}

export function recommend({ students = 300, pay = "any" } = {}) {
  const size = sizeFor(students);
  const payMatch = (p) => pay === "any" || p.pay.some((x) => x.includes(pay));
  const list = PROVIDERS.filter(payMatch).map((p) => ({ ...p, fitsLoad: students <= p.fit.maxStudents }))
    .sort((a, b) => (b.fitsLoad - a.fitsLoad) || (b.score - a.score));
  return { size, list, checked: CHECKED };
}

export const BRING_BACK = [
  "الـ IP بتاع السيرفر (أرقام زي 123.45.67.89)",
  "اسم المستخدم – غالبًا root",
  "الباسورد بتاع root (بيتبعت على الإيميل أو بتختاره وانت بتشتري)",
  "البورت – غالبًا 22",
  "اتأكد إن نظام التشغيل Ubuntu 24.04",
];
