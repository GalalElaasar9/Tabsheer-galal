// Curriculum registry for Tabasheer.
// Units and lessons mapped to whiteboards or legacy slide decks.

export type LessonEntry = { n: number; title: string; en?: string; icon?: string; board?: string; legacy?: string; badge?: string };
export type UnitEntry = { unit: string; title: string; lessons: LessonEntry[] };

/** الصف الأول الثانوي (Grade 1 Secondary) */
export const CURRICULUM_G1: UnitEntry[] = [
  {
    unit: 'الوحدة الأولى', title: 'ما هي المعلومات والوسائط؟',
    lessons: [
      { n: 1, title: 'البيانات والمعلومات والمعرفة' },
      { n: 2, title: 'الوسائط وأنواعها' },
    ],
  },
  {
    unit: 'الوحدة الثانية', title: 'أخلاقيات المعلومات والقوانين والحقوق',
    lessons: [
      { n: 1, title: 'أخلاقيات المعلومات والمشاكل الرقمية' },
      { n: 2, title: 'البيانات الشخصية والخصوصية وحق الصورة' },
      { n: 3, title: 'حقوق الملكية الفكرية والصناعية والمؤلف' },
      { n: 4, title: 'استخدام المعلومات والكشف عنها' },
    ],
  },
  {
    unit: 'الوحدة الثالثة', title: 'أمن المعلومات',
    lessons: [
      { n: 1, title: 'مفهوم أمن المعلومات والتهديدات المتنوعة' },
      { n: 2, title: 'إجراءات ومقاييس حماية أمن المعلومات' },
    ],
  },
  {
    unit: 'الوحدة الرابعة', title: 'تكنولوجيا المعلومات والمجتمع',
    lessons: [
      { n: 1, title: 'التقدم في تكنولوجيا المعلومات والمجتمع المستقبلي' },
      { n: 2, title: 'التغيرات في الحياة التي تسببها تكنولوجيا المعلومات' },
    ],
  },
  {
    unit: 'الوحدة الخامسة', title: 'الإنترنت والاتصالات',
    lessons: [
      { n: 1, title: 'تطور وسائل الاتصال' },
      { n: 2, title: 'الاتصال عبر الإنترنت وخصائصه' },
    ],
  },
  {
    unit: 'الوحدة السادسة', title: 'التناظرية والرقمية (Analog & Digital)',
    lessons: [
      { n: 1, title: 'التناظرية والرقمية والتحويل A/D و D/A', en: 'Analog & Digital', icon: '📶' },
      { n: 2, title: 'النظام الثنائي وكمية المعلومات (Bits & Bytes)', en: 'Binary & Information Units', icon: '🔢' },
      { n: 3, title: 'التمثيل الرقمي للأحرف', en: 'Digital Representation of Characters', icon: '🔤' },
      { n: 4, title: 'نظام الست عشري', en: 'Hexadecimal System', icon: '🔟' },
      { n: 5, title: 'العمليات الحسابية العددية والمتممات', en: 'Binary Arithmetic & Complements', icon: '➕' },
      { n: 6, title: 'رقمنة الصوت', en: 'Audio Digitization', icon: '🎙️' },
      { n: 7, title: 'رقمنة الصور', en: 'Image Digitization', icon: '🖼️', board: 'u6l7', badge: 'جديد' },
      { n: 8, title: 'التمثيل الرقمي وضغط الفيديو', en: 'Video Digitization & Compression', icon: '🎬' },
      { n: 9, title: 'تصميم البيانات والمعلومات', en: 'Information & Data Design', icon: '📊', board: 'u6l9', badge: 'جديد' },
    ],
  },
  {
    unit: 'الوحدة السابعة', title: 'الكمبيوترات (Computers)',
    lessons: [
      { n: 1, title: 'بنية الكمبيوتر والمكونات الخمسة الرئيسية', en: 'Computer Architecture & The 5 Main Components', icon: '💻', board: 'u7l1', badge: 'جديد' },
      { n: 2, title: 'برامج الكمبيوتر (العتاد والبرمجيات)', en: 'Computer Software & Hardware', icon: '💿', board: 'u7l2', badge: 'جديد' },
      { n: 3, title: 'الدوائر المنطقية وبوابات الجمع', en: 'Logic Circuits & Adders', icon: '⚡' },
    ],
  },
];

/** الصف الثاني الثانوي (بكالوريا) */
export const CURRICULUM_G2: UnitEntry[] = [
  {
    unit: 'الفصل الأول', title: 'تكنولوجيا المعلومات والمجتمع',
    lessons: [
      { n: 1, title: 'تطور تكنولوجيا المعلومات والتحول الاجتماعي', en: 'Evolution of IT & Social Transformation', icon: '🏛️', board: 'u1l1', badge: 'جديد' },
      { n: 2, title: 'أمن المعلومات والمشاكل الرقمية' },
    ],
  },
  {
    unit: 'الفصل الثاني', title: 'استخدام أدوات جمع البيانات',
    lessons: [
      { n: 1, title: 'المستشعرات والبيانات' },
      { n: 2, title: 'تطبيقات الذكاء الاصطناعي وإنترنت الأشياء' },
    ],
  },
  {
    unit: 'الفصل الثالث', title: 'الويب (Web Technologies)',
    lessons: [
      { n: 1, title: 'تطور الويب', en: 'The Evolution of the Web', icon: '🌐', board: 'u3l1' },
      { n: 2, title: 'طرق الاتصال في تطبيقات الويب', en: 'Communication Methods in Web Applications', icon: '📡', board: 'u3l2' },
      { n: 3, title: 'أساسيات تكنولوجيا الواجهة الأمامية', en: 'Front-end Technology Fundamentals', icon: '💻', board: 'u3l3' },
      { n: 4, title: 'مراجعة شاملة وماراثون الامتحانات (الوحدة الثالثة)', en: 'Unit 3 Master Review & Mega Quiz', icon: '🏆', board: 'u3rev', badge: 'مراجعة شاملة' },
      { n: 5, title: 'بنك الأسئلة المقالية (سؤال وجواب تفاعلي)', en: 'Unit 3 Essay Q&A Bank', icon: '✍️', board: 'u3qa', badge: 'سؤال وجواب' },
    ],
  },
  {
    unit: 'الفصل الرابع', title: 'تصميم الويب والوسائط',
    lessons: [
      { n: 1, title: 'اختيار الوسيلة المناسبة لنقل المعلومات', en: 'Choosing the Right Communication Medium', icon: '📡', board: 'u4l1' },
      { n: 2, title: 'تصميم المعلومات وتجربة المستخدم للمواقع الإلكترونية', en: 'Information Design & Website UX', icon: '🧠', board: 'u4l2' },
      { n: 3, title: 'طرق تقييم المواقع الإلكترونية', en: 'Website Evaluation Methods', icon: '🔍', board: 'u4l3' },
      { n: 4, title: 'عملية التحسين التكراري للمواقع الإلكترونية', en: 'Iterative Website Optimization Process', icon: '🔄', board: 'u4l4' },
    ],
  },
  {
    unit: 'الفصل الخامس', title: 'جمع البيانات وتحليلها',
    lessons: [
      { n: 1, title: 'طرق جمع البيانات (الأولية والثانوية)', en: 'Data Collection Methods', icon: '📊', board: 'u5l1' },
      { n: 2, title: 'تنظيف البيانات وتحويلها', en: 'Data Cleaning & Transformation', icon: '🧹', board: 'u5l2' },
      { n: 3, title: 'البيانات المفتوحة وواجهات برمجة التطبيقات (APIs)', en: 'Open Data & APIs', icon: '🔓', board: 'u5l3' },
    ],
  },
  {
    unit: 'الفصل السادس', title: 'تحليل البيانات والتواصل',
    lessons: [
      { n: 1, title: 'الاستدلال الإحصائي (التقدير واختبار الفرضيات)', en: 'Statistical Inference', icon: '🎯', board: 'u6l1' },
      { n: 2, title: 'استخدام تحليل الانحدار وتقييمه', en: 'Regression Analysis & Evaluation', icon: '📈', board: 'u6l2' },
      { n: 3, title: 'تصور البيانات والتواصل', en: 'Data Visualization & Communication', icon: '📊', board: 'u6l3', badge: 'جديد' },
    ],
  },
  {
    unit: 'الفصل السابع', title: 'مقدمة في التعلم الآلي',
    lessons: [
      { n: 1, title: 'أساسيات التعلم الآلي', en: 'Machine Learning Basics', icon: '🤖', board: 'g2u7l1', badge: 'جديد' },
      { n: 2, title: 'الشبكات العصبية والتعلم العميق', en: 'Neural Networks & Deep Learning', icon: '🧠', board: 'g2u7l2', badge: 'جديد' },
      { n: 3, title: 'نماذج اللغة الكبيرة والذكاء الاصطناعي التوليدي', en: 'Large Language Models & Generative AI', icon: '💬', board: 'g2u7l3', badge: 'جديد' },
    ],
  },
];

/** Default alias for backward compatibility */
export const CURRICULUM = CURRICULUM_G2;

export type GradeId = 'g1' | 'g2';
export const GRADES = [
  {
    id: 'g2' as const,
    title: 'الصف الثاني الثانوي (بكالوريا)',
    sub: 'البرمجة والذكاء الاصطناعي · الترم الأول 2026 / 2027',
    badge: '١٠ دروس متاحة',
    curriculum: CURRICULUM_G2,
  },
  {
    id: 'g1' as const,
    title: 'الصف الأول الثانوي',
    sub: 'البرمجة والذكاء الاصطناعي · الترم الأول 2026 / 2027',
    badge: '٥ دروس متاحة',
    curriculum: CURRICULUM_G1,
  },
];

export const legacyId = (u: number, n: number) => `u${u}l${n}`;
