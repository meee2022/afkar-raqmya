export const SITE_NAME = "كود وورلد";
export const SITE_EN = "Code World";
// As registered with MOCI (Qatar).
export const LEGAL_NAME_AR = "كود وورلد للحلول الرقمية والبرمجية ذ.م.م";
export const LEGAL_NAME_EN = "Code World for Digital and Software Solutions W.L.L.";
export const CR_NUMBER = "259466";
// No legacy domain is assumed. Set this before publishing to the official domain.
export const SITE_URL = (
  import.meta.env.VITE_SITE_URL || window.location.origin
).replace(/\/$/, "");
export const NAV = [
  { to: "/services", label: "خدماتنا" },
  { to: "/portfolio", label: "أعمالنا" },
  { to: "/packages", label: "الباقات" },
  { to: "/about", label: "من نحن" },
  { to: "/contact", label: "تواصل معنا" },
];

export const SERVICES = [
  {
    title: "تصميم وتطوير المواقع",
    short: "المواقع الإلكترونية",
    description:
      "من أول زيارة إلى آخر خطوة. مواقع تعكس هوية مشروعك وتجعل الوصول إلى خدماتك أسهل.",
    features: [
      "تصميم تجربة وواجهة المستخدم",
      "تطوير متجاوب مع الأجهزة",
      "تهيئة لمحركات البحث",
      "تكامل مع خدمات مشروعك",
    ],
    icon: "web",
  },
  {
    title: "تطبيقات الجوال",
    short: "تطبيقات الجوال",
    description:
      "فكرتك أقرب إلى جمهورك. تطبيقات عربية بتجربة واضحة، من تصور الشاشات إلى الإطلاق.",
    features: [
      "تطبيقات iOS وAndroid",
      "واجهات عربية وRTL",
      "الإشعارات والتكاملات",
      "تجربة استخدام مدروسة",
    ],
    icon: "app",
  },
  {
    title: "البرامج والأنظمة",
    short: "البرامج والأنظمة",
    description:
      "برنامج مفصّل على طريقة عملك. أنظمة تجمع المبيعات والمخزون والحسابات وتعطيك التقارير لحظة بلحظة.",
    features: [
      "أنظمة ERP والمحاسبة",
      "نقاط البيع والفواتير",
      "المخزون والموارد البشرية",
      "لوحات المتابعة والتقارير",
    ],
    icon: "sys",
  },
  {
    title: "الهوية البصرية",
    short: "الهوية البصرية",
    description:
      "هوية تشبهك وتُعرف بها. نربط الشعار والألوان والخطوط في لغة واحدة لمشروعك.",
    features: [
      "تصميم الشعار",
      "الألوان والخطوط",
      "دليل استخدام الهوية",
      "قوالب التواصل الاجتماعي",
    ],
    icon: "brand",
  },
  {
    title: "العروض التقديمية",
    short: "العروض التقديمية",
    description:
      "قصة مشروعك، مرتبة وواضحة. عروض تجمع الفكرة والمحتوى والتصميم في تجربة مقنعة.",
    features: [
      "عروض الشركات والمشاريع",
      "تصميم Pitch Deck",
      "تنظيم المحتوى البصري",
      "ملفات PowerPoint وPDF",
    ],
    icon: "slides",
  },
  {
    title: "الفيديو الترويجي",
    short: "الفيديو والموشن",
    description:
      "نمنح فكرتك صورة وصوتًا وحركة، بمحتوى مرئي يشرح ما تقدمه ويليق بعلامتك.",
    features: [
      "موشن جرافيك 2D",
      "فيديوهات ترويجية",
      "Reels وStories",
      "المونتاج والتوليف",
    ],
    icon: "video",
  },
  {
    title: "الأبحاث والدراسات",
    short: "الأبحاث والدراسات",
    description:
      "القرار الصحيح يبدأ بالبيانات. أبحاث ودراسات منظّمة بمراجع موثّقة وتحليل واضح.",
    features: [
      "الأبحاث العلمية",
      "دراسات الجدوى",
      "تحليل البيانات والرسوم",
      "التنسيق والتدقيق",
    ],
    icon: "research",
  },
  {
    title: "الدعوات الرقمية",
    short: "الدعوات الرقمية",
    description:
      "تفاصيل المناسبة تبدأ من الدعوة. دعوات تفاعلية سهلة المشاركة عبر واتساب.",
    features: [
      "دعوات المناسبات والأفراح",
      "دعوات الشركات",
      "رابط سهل المشاركة",
      "تفاصيل وتفاعلات مخصصة",
    ],
    icon: "invite",
  },
];

// E-commerce licence (MOCI). Fill in once issued; it shows in the footer and policy pages.
export const E_LICENSE_NUMBER = "351647";

export const POLICY_UPDATED = "8 ديسمبر 2026";
export const POLICY_LINKS = [
  { to: "/terms", label: "الشروط والأحكام" },
  { to: "/refund-policy", label: "سياسة الاسترجاع" },
  { to: "/complaints", label: "الشكاوى وحماية المستهلك" },
  { to: "/privacy", label: "الخصوصية" },
];
