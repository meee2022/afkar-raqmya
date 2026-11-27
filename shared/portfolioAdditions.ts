import type { AgencyProject } from "./projects";

type PortfolioAddition = Pick<
  AgencyProject,
  "titleAr" | "descriptionAr" | "category" | "tags"
> & {
  slug: string;
  imageUrl?: string;
  phone?: boolean;
};

export const PORTFOLIO_ADDITIONS: PortfolioAddition[] = [
  {
    slug: "inventory-erp",
    titleAr: "نظام ERP لإدارة المخزون",
    descriptionAr:
      "واجهة عربية لإدارة الأصناف والمواد الخام، ومتابعة حركة المخزون والبحث عن المنتجات حسب الفئة أو الكود.",
    category: "نظم",
    tags: ["مخزون", "ERP"],
  },
  {
    slug: "al-hisn",
    titleAr: "الحصن — فحص الروابط",
    descriptionAr:
      "تطبيق بواجهة عربية يساعد المستخدم على التحقق من الروابط المشبوهة قبل فتحها.",
    category: "تطبيقات",
    tags: ["أمان رقمي"],
  },
  {
    slug: "madar",
    titleAr: "مدار — واجهة لشاشة السيارة",
    descriptionAr:
      "واجهة أندرويد عربية لشاشات السيارات، مع لوحات قابلة للتخصيص وقوالب عرض نهارية وليلية.",
    category: "تطبيقات",
    tags: ["Android", "واجهات سيارات"],
  },
  {
    slug: "talent",
    titleAr: "المواهب — اكتشاف المواهب الرياضية",
    descriptionAr:
      "موقع وتطبيق ويب يربطان اختبارات اكتشاف الموهبة الرياضية بمسارات للموهوب وولي الأمر والنادي.",
    category: "مواقع",
    tags: ["رياضة"],
  },
  {
    slug: "insurance-eligibility",
    titleAr: "أداة التحقق من التغطية التأمينية",
    descriptionAr:
      "واجهة بحث موحّدة للتحقق من أهلية التغطية التأمينية وإعداد تقرير بالنتيجة.",
    category: "نظم",
    tags: ["إجراءات إدارية"],
  },
  {
    slug: "zina-design",
    titleAr: "ZINA — فيديو للتصميم والأثاث",
    descriptionAr:
      "فيديو رأسي يستعرض تفاصيل الأثاث والتشطيبات الداخلية لعلامة ZINA.",
    category: "فيديو",
    phone: true,
    tags: ["مونتاج", "تصميم داخلي"],
  },
  {
    slug: "school-attendance",
    titleAr: "نظام الحضور والإشراف المدرسي",
    descriptionAr:
      "نظام لمتابعة الحضور والتقييمات والزيارات الصفية والاستبانات، مع صلاحيات للأدوار المدرسية.",
    category: "نظم",
    tags: ["تعليمي", "إدارة مدرسية"],
  },
  {
    slug: "academic-coordination",
    titleAr: "منصة المسار الأدبي",
    descriptionAr:
      "مساحة عمل للتنسيق الأكاديمي، تجمع الاستمارات المهنية والمتابعة والتقارير والإحصاءات في واجهة عربية.",
    category: "نظم",
    tags: ["تعليمي", "تنسيق أكاديمي"],
  },
  {
    slug: "multi-school-attendance",
    titleAr: "نظام متابعة الغياب لعدة مدارس",
    descriptionAr:
      "نظام حضور وغياب يتيح لكل مدرسة الوصول إلى مساحة مستقلة وإدارة سجلاتها.",
    category: "نظم",
    tags: ["تعليمي", "حضور وغياب"],
  },
  {
    slug: "watad",
    titleAr: "وتد — منصة التربية الخاصة",
    descriptionAr:
      "مساحة للمعلمين والمنسقين لتخطيط الدروس والأهداف الفردية وإعداد أنشطة تناسب طرق التعلم المختلفة.",
    category: "مواقع",
    tags: ["تعليمي", "تربية خاصة"],
  },
  {
    slug: "saifx",
    titleAr: "SaifX — منصة لتعلّم الفيزياء",
    descriptionAr:
      "منصة عربية للدروس وأسئلة التدريب وخطط الدراسة، مع متابعة التقدّم ومراجعة الأخطاء.",
    category: "مواقع",
    imageUrl: "/previews/saifx.png",
    tags: ["تعليمي", "فيزياء"],
  },
  {
    slug: "masdar-wa-khatwa",
    titleAr: "مصدر وخطوة — مكتبة للمعلمين",
    descriptionAr:
      "دليل عربي قابل للبحث في مراجع التربية الإسلامية، مع تصفية للمصادر حسب الصف والنوع وموضوع الدرس.",
    category: "مواقع",
    tags: ["تعليمي", "مكتبة رقمية"],
  },
  {
    slug: "al-rafiqa",
    titleAr: "الرفيقة المدرسية",
    descriptionAr:
      "تطبيق ويب يسهّل اندماج الطالبات المستجدات عبر برنامج رفيقة متطوعة ومهام أسبوعية ودليل للأنشطة.",
    category: "تطبيقات",
    tags: ["تعليمي", "تجربة طلابية"],
  },
  {
    slug: "physical-education-platform",
    titleAr: "منصة التربية البدنية",
    descriptionAr:
      "منصة لتنظيم أنشطة التربية البدنية، ومتابعة الزيارات الميدانية، وإعداد التقارير.",
    category: "نظم",
    tags: ["تعليمي", "تربية بدنية"],
  },
  {
    slug: "school-psychology",
    titleAr: "مكتب الاختصاصي النفسي المدرسي",
    descriptionAr:
      "مساحة عمل محلية تساعد الاختصاصي على تنظيم مواعيده ونماذجه وتقاريره المدرسية.",
    category: "نظم",
    tags: ["تعليمي", "أدوات عمل"],
  },
  {
    slug: "right-era",
    titleAr: "رايتيرا — نموذج لمنصة الحقوق",
    descriptionAr:
      "نموذج تجريبي لتنظيم المؤشرات والأدلة والتوصيات وإعداد التقارير في مساحات عمل مترابطة.",
    category: "نظم",
    tags: ["تعليمي", "نموذج تجريبي"],
  },
  {
    slug: "mitochondria-explainer",
    titleAr: "تركيب الميتوكوندريا — شرح مرئي",
    descriptionAr:
      "شرح بصري بالعربية يعرّف بأجزاء الميتوكوندريا باستخدام نموذج ثلاثي الأبعاد وتعليق صوتي.",
    category: "فيديو",
    tags: ["تعليمي", "شرح مرئي"],
  },
];
