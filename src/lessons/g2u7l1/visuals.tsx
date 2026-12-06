// Custom pedagogical SVG diagrams for Grade 2 · Unit 7 · Lesson 1 (Machine Learning Basics)
// Uses Tabasheer design tokens (tokens.css) for crisp contrast in both light & dark modes.

/** Intro visual: Seeing many cat photos to recognize a new cat */
export function CatIntroSvg() {
  const cats = [
    { icon: '🐈', text: 'قطة بيضاء' },
    { icon: '🐈‍⬛', text: 'قطة سوداء' },
    { icon: '🐱', text: 'صغيرة وكبيرة' },
    { icon: '💤', text: 'واقفة ونايمة' },
  ];
  return (
    <svg viewBox="0 0 480 120" className="w-full h-auto max-w-[480px] mx-auto" role="img" aria-label="أمثلة صور القطط للتعلم">
      <rect x="4" y="6" width="472" height="108" rx="14" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.5" />
      <text x="240" y="27" textAnchor="middle" fill="var(--warn)" fontSize="12" fontWeight="800">أمثلة متنوعة لصور القطط ➔ الكمبيوتر يتعلم النمط ويميز صورة جديدة</text>
      {cats.map((c, i) => {
        const x = 16 + i * 114;
        return (
          <g key={c.text}>
            <rect x={x} y="40" width="104" height="60" rx="10" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1" strokeOpacity="0.45" />
            <text x={x + 52} y="66" textAnchor="middle" fontSize="20">{c.icon}</text>
            <text x={x + 52} y="88" textAnchor="middle" fill="var(--text)" fontSize="10.5" fontWeight="700">{c.text}</text>
          </g>
        );
      })}
    </svg>
  );
}

/** Training vs Predicting pipeline diagram */
export function MlTrainingPredictSvg() {
  return (
    <svg viewBox="0 0 540 165" className="w-full h-auto max-w-[540px] mx-auto" role="img" aria-label="مرحلتي التدريب والتنبؤ في التعلم الآلي">
      {/* Training row */}
      <rect x="6" y="8" width="528" height="70" rx="12" fill="var(--info-soft)" stroke="var(--info)" strokeWidth="1.4" />
      <text x="518" y="26" textAnchor="middle" fill="var(--info)" fontSize="10" fontWeight="800" transform="translate(-245,0)">١. التدريب (Training)</text>

      <rect x="386" y="34" width="134" height="36" rx="8" fill="var(--surface)" stroke="var(--info)" strokeWidth="1.2" />
      <text x="453" y="56" textAnchor="middle" fill="var(--text)" fontSize="11" fontWeight="800">بيانات التدريب + الوسوم</text>

      <path d="M 380 52 L 352 52" stroke="var(--info)" strokeWidth="2.2" />
      <polygon points="352,47 342,52 352,57" fill="var(--info)" />

      <rect x="206" y="34" width="132" height="36" rx="8" fill="var(--surface)" stroke="var(--info)" strokeWidth="1.2" />
      <text x="272" y="56" textAnchor="middle" fill="var(--text)" fontSize="11" fontWeight="800">استخراج السمات وتدريب</text>

      <path d="M 200 52 L 172 52" stroke="var(--info)" strokeWidth="2.2" />
      <polygon points="172,47 162,52 172,57" fill="var(--info)" />

      <rect x="22" y="34" width="136" height="36" rx="8" fill="var(--primary-soft)" stroke="var(--primary)" strokeWidth="1.5" />
      <text x="90" y="56" textAnchor="middle" fill="var(--primary)" fontSize="11.5" fontWeight="800">النموذج (Model) 🤖</text>

      {/* Predicting row */}
      <rect x="6" y="88" width="528" height="70" rx="12" fill="var(--safe-soft)" stroke="var(--safe)" strokeWidth="1.4" />
      <text x="270" y="106" textAnchor="middle" fill="var(--safe)" fontSize="10.5" fontWeight="800">٢. التنبؤ (Predicting)</text>

      <rect x="386" y="114" width="134" height="36" rx="8" fill="var(--surface)" stroke="var(--safe)" strokeWidth="1.2" />
      <text x="453" y="136" textAnchor="middle" fill="var(--text)" fontSize="11" fontWeight="800">بيانات جديدة (New Data)</text>

      <path d="M 380 132 L 352 132" stroke="var(--safe)" strokeWidth="2.2" />
      <polygon points="352,127 342,132 352,137" fill="var(--safe)" />

      <rect x="206" y="114" width="132" height="36" rx="8" fill="var(--surface)" stroke="var(--safe)" strokeWidth="1.2" />
      <text x="272" y="136" textAnchor="middle" fill="var(--text)" fontSize="11" fontWeight="800">تطبيق النموذج المدرب</text>

      <path d="M 200 132 L 172 132" stroke="var(--safe)" strokeWidth="2.2" />
      <polygon points="172,127 162,132 172,137" fill="var(--safe)" />

      <rect x="22" y="114" width="136" height="36" rx="8" fill="var(--surface)" stroke="var(--safe)" strokeWidth="1.5" />
      <text x="90" y="136" textAnchor="middle" fill="var(--safe)" fontSize="11.5" fontWeight="800">التوقع (Prediction) 🎯</text>
    </svg>
  );
}

/** Traditional Programming vs Machine Learning flowchart */
export function TraditionalVsMlSvg() {
  return (
    <svg viewBox="0 0 740 190" className="w-full h-auto max-w-[740px] mx-auto" role="img" aria-label="الفرق بين البرمجة التقليدية والتعلم الآلي">
      {/* Traditional */}
      <rect x="8" y="8" width="724" height="82" rx="14" fill="var(--info-soft)" stroke="var(--info)" strokeWidth="1.5" />
      <text x="370" y="27" textAnchor="middle" fill="var(--info)" fontSize="13" fontWeight="800">١. البرمجة التقليدية</text>

      <rect x="492" y="36" width="224" height="44" rx="10" fill="var(--surface)" stroke="var(--info)" strokeWidth="1.2" />
      <text x="604" y="62" textAnchor="middle" fill="var(--text)" fontSize="11.5" fontWeight="800">البيانات + القواعد التي كتبها المبرمج</text>

      <path d="M 484 58 L 452 58" stroke="var(--info)" strokeWidth="2.4" />
      <polygon points="452,52 440,58 452,64" fill="var(--info)" />

      <rect x="246" y="36" width="188" height="44" rx="10" fill="var(--surface)" stroke="var(--info)" strokeWidth="1.2" />
      <text x="340" y="62" textAnchor="middle" fill="var(--text)" fontSize="12" fontWeight="800">الكمبيوتر ينفذ القواعد</text>

      <path d="M 238 58 L 206 58" stroke="var(--info)" strokeWidth="2.4" />
      <polygon points="206,52 194,58 206,64" fill="var(--info)" />

      <rect x="24" y="36" width="164" height="44" rx="10" fill="var(--surface)" stroke="var(--info)" strokeWidth="1.5" />
      <text x="106" y="62" textAnchor="middle" fill="var(--info)" fontSize="12.5" fontWeight="800">النتيجة 🎯</text>

      {/* Machine Learning */}
      <rect x="8" y="100" width="724" height="82" rx="14" fill="var(--safe-soft)" stroke="var(--safe)" strokeWidth="1.5" />
      <text x="370" y="119" textAnchor="middle" fill="var(--safe)" fontSize="13" fontWeight="800">٢. التعلم الآلي</text>

      <rect x="492" y="128" width="224" height="44" rx="10" fill="var(--surface)" stroke="var(--safe)" strokeWidth="1.2" />
      <text x="604" y="154" textAnchor="middle" fill="var(--text)" fontSize="11.5" fontWeight="800">بيانات التدريب والأمثلة</text>

      <path d="M 484 150 L 452 150" stroke="var(--safe)" strokeWidth="2.4" />
      <polygon points="452,144 440,150 452,156" fill="var(--safe)" />

      <rect x="246" y="128" width="188" height="44" rx="10" fill="var(--surface)" stroke="var(--safe)" strokeWidth="1.2" />
      <text x="340" y="154" textAnchor="middle" fill="var(--text)" fontSize="12" fontWeight="800">الكمبيوتر يتعلم الأنماط</text>

      <path d="M 238 150 L 206 150" stroke="var(--safe)" strokeWidth="2.4" />
      <polygon points="206,144 194,150 206,156" fill="var(--safe)" />

      <rect x="24" y="128" width="164" height="44" rx="10" fill="var(--surface)" stroke="var(--safe)" strokeWidth="1.5" />
      <text x="106" y="154" textAnchor="middle" fill="var(--safe)" fontSize="12" fontWeight="800">نموذج يستخدمه للتنبؤ 🤖</text>
    </svg>
  );
}

/** Three ML Paradigms Compared visual */
export function ThreeParadigmsSvg() {
  return (
    <svg viewBox="0 0 660 135" className="w-full h-auto max-w-[660px] mx-auto" role="img" aria-label="مقارنة أنواع التعلم الآلي الثلاثة">
      {/* Supervised */}
      <rect x="6" y="6" width="208" height="123" rx="12" fill="var(--info-soft)" stroke="var(--info)" strokeWidth="1.4" />
      <text x="110" y="26" textAnchor="middle" fill="var(--info)" fontSize="11.5" fontWeight="800">١. خاضع للإشراف</text>
      <text x="110" y="42" textAnchor="middle" fill="var(--muted)" fontSize="9.5" fontWeight="700">Supervised Learning</text>
      <rect x="20" y="52" width="180" height="32" rx="8" fill="var(--surface)" />
      <text x="110" y="72" textAnchor="middle" fill="var(--text)" fontSize="10.5" fontWeight="700">بيانات + وسوم (إجابات صحيحة)</text>
      <text x="110" y="112" textAnchor="middle" fill="var(--info)" fontSize="10.5" fontWeight="800">يتنبأ بالفئة أو القيمة</text>

      {/* Unsupervised */}
      <rect x="226" y="6" width="208" height="123" rx="12" fill="var(--safe-soft)" stroke="var(--safe)" strokeWidth="1.4" />
      <text x="330" y="26" textAnchor="middle" fill="var(--safe)" fontSize="11.5" fontWeight="800">٢. غير خاضع للإشراف</text>
      <text x="330" y="42" textAnchor="middle" fill="var(--muted)" fontSize="9.5" fontWeight="700">Unsupervised Learning</text>
      <rect x="240" y="52" width="180" height="32" rx="8" fill="var(--surface)" />
      <text x="330" y="72" textAnchor="middle" fill="var(--text)" fontSize="10.5" fontWeight="700">بيانات خام بدون وسوم</text>
      <text x="330" y="112" textAnchor="middle" fill="var(--safe)" fontSize="10.5" fontWeight="800">يكتشف مجموعات وأنماط</text>

      {/* Reinforcement */}
      <rect x="446" y="6" width="208" height="123" rx="12" fill="var(--primary-soft)" stroke="var(--primary)" strokeWidth="1.4" />
      <text x="550" y="26" textAnchor="middle" fill="var(--primary)" fontSize="11.5" fontWeight="800">٣. التعلم المعزز</text>
      <text x="550" y="42" textAnchor="middle" fill="var(--muted)" fontSize="9.5" fontWeight="700">Reinforcement Learning</text>
      <rect x="460" y="52" width="180" height="32" rx="8" fill="var(--surface)" />
      <text x="550" y="72" textAnchor="middle" fill="var(--text)" fontSize="10.5" fontWeight="700">وكيل ⇄ بيئة (تجربة ومكافأة)</text>
      <text x="550" y="112" textAnchor="middle" fill="var(--primary)" fontSize="10.5" fontWeight="800">يتعلم الأفعال الأفضل</text>
    </svg>
  );
}

/** Supervised Cat & Dog labeled visual */
export function SupervisedCatDogSvg() {
  return (
    <svg viewBox="0 0 420 120" className="w-full h-auto max-w-[420px] mx-auto" role="img" aria-label="الوسم: قطة والوسم: كلب">
      <rect x="6" y="6" width="408" height="108" rx="12" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.4" />
      {/* Cat */}
      <rect x="22" y="18" width="174" height="84" rx="10" fill="var(--info-soft)" stroke="var(--info)" strokeWidth="1.3" />
      <text x="109" y="56" textAnchor="middle" fontSize="30">🐱</text>
      <text x="109" y="86" textAnchor="middle" fill="var(--info)" fontSize="12" fontWeight="800">الوسم: قطة</text>

      {/* Dog */}
      <rect x="224" y="18" width="174" height="84" rx="10" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.3" />
      <text x="311" y="56" textAnchor="middle" fontSize="30">🐶</text>
      <text x="311" y="86" textAnchor="middle" fill="var(--warn)" fontSize="12" fontWeight="800">الوسم: كلب</text>
    </svg>
  );
}

/** Unsupervised Learning customer clusters diagram */
export function UnsupervisedClustersSvg() {
  return (
    <svg viewBox="0 0 420 140" className="w-full h-auto max-w-[420px] mx-auto" role="img" aria-label="تجميع العملاء بدون وسوم">
      <rect x="6" y="6" width="408" height="128" rx="12" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.4" />
      <line x1="36" y1="112" x2="394" y2="112" stroke="var(--muted)" strokeWidth="1.3" />
      <line x1="36" y1="18" x2="36" y2="112" stroke="var(--muted)" strokeWidth="1.3" />

      <circle cx="110" cy="82" r="24" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" strokeDasharray="4 3" />
      {[[100, 78], [112, 74], [118, 88], [105, 90]].map(([cx, cy], i) => <circle key={`r${i}`} cx={cx} cy={cy} r="4" fill="var(--danger)" />)}
      <text x="110" y="126" textAnchor="middle" fill="var(--danger)" fontSize="9.5" fontWeight="800">تشتري قليل</text>

      <circle cx="215" cy="70" r="22" fill="var(--safe-soft)" stroke="var(--safe)" strokeWidth="1.4" strokeDasharray="4 3" />
      {[[208, 66], [218, 62], [222, 76], [210, 78]].map(([cx, cy], i) => <circle key={`g${i}`} cx={cx} cy={cy} r="4" fill="var(--safe)" />)}
      <text x="215" y="126" textAnchor="middle" fill="var(--safe)" fontSize="9.5" fontWeight="800">في المنتصف</text>

      <circle cx="325" cy="48" r="26" fill="var(--info-soft)" stroke="var(--info)" strokeWidth="1.4" strokeDasharray="4 3" />
      {[[314, 44], [328, 38], [334, 54], [320, 58]].map(([cx, cy], i) => <circle key={`b${i}`} cx={cx} cy={cy} r="4" fill="var(--info)" />)}
      <text x="325" y="88" textAnchor="middle" fill="var(--info)" fontSize="9.5" fontWeight="800">تشتري متكرر</text>
    </svg>
  );
}

/** Reinforcement Learning Agent-Environment Loop + Grid */
export function ReinforcementLoopSvg() {
  return (
    <svg viewBox="0 0 430 124" className="w-full h-auto max-w-[430px] mx-auto" role="img" aria-label="حلقة الوكيل والبيئة في التعلم المعزز">
      <rect x="6" y="6" width="418" height="112" rx="12" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.4" />
      <rect x="18" y="34" width="96" height="54" rx="12" fill="var(--primary-soft)" stroke="var(--primary)" strokeWidth="1.6" />
      <text x="66" y="58" textAnchor="middle" fill="var(--primary)" fontSize="12.5" fontWeight="800">الوكيل 🤖</text>
      <text x="66" y="76" textAnchor="middle" fill="var(--muted)" fontSize="10" fontWeight="700">Agent</text>

      <rect x="262" y="34" width="96" height="54" rx="12" fill="var(--info-soft)" stroke="var(--info)" strokeWidth="1.6" />
      <text x="310" y="58" textAnchor="middle" fill="var(--info)" fontSize="12.5" fontWeight="800">البيئة 🌐</text>
      <text x="310" y="76" textAnchor="middle" fill="var(--muted)" fontSize="10" fontWeight="700">Environment</text>

      <path d="M 120 44 L 248 44" stroke="var(--safe)" strokeWidth="2.3" />
      <polygon points="248,38 259,44 248,50" fill="var(--safe)" />
      <text x="189" y="35" textAnchor="middle" fill="var(--safe)" fontSize="10.5" fontWeight="800">الإجراء (Action)</text>

      <path d="M 256 78 L 128 78" stroke="var(--warn)" strokeWidth="2.3" />
      <polygon points="128,72 117,78 128,84" fill="var(--warn)" />
      <text x="189" y="98" textAnchor="middle" fill="var(--warn)" fontSize="10.5" fontWeight="800">المكافأة (Reward) + الحالة</text>

      {/* Mini 3x3 grid */}
      {[0, 1, 2].map(r => [0, 1, 2].map(c => (
        <rect key={`${r}-${c}`} x={368 + c * 15} y={36 + r * 15} width="14" height="14" rx="2" fill={r === 0 && c === 2 ? 'var(--safe-soft)' : 'var(--surface-2)'} stroke="var(--border)" strokeWidth="0.9" />
      )))}
      <text x="405" y="47" textAnchor="middle" fontSize="9">🎯</text>
      <text x="375" y="77" textAnchor="middle" fontSize="9">🤖</text>
    </svg>
  );
}

/** Classification two stages: Training & Prediction */
export function ClassificationStagesSvg() {
  return (
    <svg viewBox="0 0 460 150" className="w-full h-auto max-w-[460px] mx-auto" role="img" aria-label="مرحلتا التصنيف: التدريب والتنبؤ">
      <rect x="6" y="8" width="448" height="62" rx="12" fill="var(--info-soft)" stroke="var(--info)" strokeWidth="1.4" />
      <text x="230" y="27" textAnchor="middle" fill="var(--info)" fontSize="12" fontWeight="800">١. مرحلة التدريب (Training)</text>
      <text x="230" y="49" textAnchor="middle" fill="var(--text)" fontSize="11.5" fontWeight="700">صور قطط وكلاب وطيور مع الفئات الصحيحة ➔ النموذج يتعلم الأنماط</text>

      <path d="M 230 72 L 230 84" stroke="var(--primary)" strokeWidth="2.4" />
      <polygon points="225,84 230,92 235,84" fill="var(--primary)" />

      <rect x="6" y="94" width="448" height="50" rx="12" fill="var(--safe-soft)" stroke="var(--safe)" strokeWidth="1.4" />
      <text x="230" y="114" textAnchor="middle" fill="var(--safe)" fontSize="12" fontWeight="800">٢. مرحلة التنبؤ (Prediction)</text>
      <text x="230" y="133" textAnchor="middle" fill="var(--text)" fontSize="11.5" fontWeight="700">نعرض صورة حيوان جديدة ➔ النموذج يتوقع الفئة: قطة 🐱</text>
    </svg>
  );
}

/** Features visual: Spam Filter & Animal Classification */
export function FeaturesVisualSvg() {
  return (
    <svg viewBox="0 0 480 145" className="w-full h-auto max-w-[480px] mx-auto" role="img" aria-label="أمثلة السمات في البريد الإلكتروني وتصنيف الحيوانات">
      {/* Email features */}
      <rect x="6" y="8" width="228" height="128" rx="12" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="120" y="29" textAnchor="middle" fill="var(--warn)" fontSize="12" fontWeight="800">📧 سمات رسالة البريد</text>
      {['١. الكلمات الموجودة في الرسالة', '٢. عنوان المرسل', '٣. طول النص'].map((t, i) => (
        <g key={t}>
          <rect x="20" y={40 + i * 29} width="200" height="23" rx="7" fill="var(--surface)" stroke="var(--warn)" strokeWidth="1" />
          <text x="120" y={55 + i * 29} textAnchor="middle" fill="var(--text)" fontSize="10.5" fontWeight="700">{t}</text>
        </g>
      ))}

      {/* Animal features */}
      <rect x="246" y="8" width="228" height="128" rx="12" fill="var(--info-soft)" stroke="var(--info)" strokeWidth="1.4" />
      <text x="360" y="29" textAnchor="middle" fill="var(--info)" fontSize="12" fontWeight="800">🐾 سمات تصنيف الحيوانات</text>
      {['شكل الأذن · شكل الجسم', 'حجم الحيوان', 'خصائص الصورة'].map((t, i) => (
        <g key={t}>
          <rect x="260" y={40 + i * 29} width="200" height="23" rx="7" fill="var(--surface)" stroke="var(--info)" strokeWidth="1" />
          <text x="360" y={55 + i * 29} textAnchor="middle" fill="var(--text)" fontSize="10.5" fontWeight="700">{t}</text>
        </g>
      ))}
    </svg>
  );
}

/** Customer Segmentation Scatter Plot for Clustering */
export function CustomerSegmentationSvg() {
  const red = [[58, 42], [72, 54], [74, 62], [88, 68], [102, 74]];
  const orange = [[102, 134], [116, 130], [130, 126], [144, 130], [158, 124]];
  const blue = [[250, 44], [276, 30], [290, 50], [318, 36], [344, 42]];
  const green = [[344, 122], [382, 128], [396, 126], [420, 122]];
  return (
    <svg viewBox="0 0 460 165" className="w-full h-auto max-w-[460px] mx-auto" role="img" aria-label="تحليل تقسيم العملاء إلى عناقيد">
      <rect x="6" y="6" width="448" height="153" rx="12" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.4" />
      <text x="230" y="23" textAnchor="middle" fill="var(--info)" fontSize="11.5" fontWeight="800">Customer Segmentation Analysis (كل عميل = نقطة)</text>
      <line x1="40" y1="140" x2="438" y2="140" stroke="var(--muted)" strokeWidth="1.3" />
      <line x1="40" y1="28" x2="40" y2="140" stroke="var(--muted)" strokeWidth="1.3" />
      {red.map(([cx, cy], i) => <circle key={`r${i}`} cx={cx} cy={cy} r="5" fill="var(--danger)" />)}
      {orange.map(([cx, cy], i) => <circle key={`o${i}`} cx={cx} cy={cy} r="5" fill="var(--warn)" />)}
      {blue.map(([cx, cy], i) => <circle key={`b${i}`} cx={cx} cy={cy} r="5" fill="var(--info)" />)}
      {green.map(([cx, cy], i) => <circle key={`g${i}`} cx={cx} cy={cy} r="5" fill="var(--safe)" />)}
      <text x="239" y="154" textAnchor="middle" fill="var(--muted)" fontSize="9.8" fontWeight="700">النقاط المتقاربة تتجمع معاً وفق السمات ومقياس التشابه</text>
    </svg>
  );
}

/** Black Box Input -> Black Box -> Output + Human in the Loop */
export function BlackBoxHitlSvg() {
  return (
    <svg viewBox="0 0 460 116" className="w-full h-auto max-w-[460px] mx-auto" role="img" aria-label="الصندوق الأسود والإنسان في الحلقة">
      <rect x="6" y="6" width="448" height="104" rx="12" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.4" />
      <rect x="342" y="28" width="98" height="58" rx="10" fill="var(--info-soft)" stroke="var(--info)" strokeWidth="1.3" />
      <text x="391" y="54" textAnchor="middle" fill="var(--info)" fontSize="11.5" fontWeight="800">INPUT</text>
      <text x="391" y="72" textAnchor="middle" fill="var(--text)" fontSize="10.5" fontWeight="700">الطلب والبيانات</text>

      <path d="M 336 57 L 312 57" stroke="var(--info)" strokeWidth="2.4" />
      <polygon points="312,51 301,57 312,63" fill="var(--info)" />

      <rect x="176" y="22" width="122" height="70" rx="12" fill="var(--text)" />
      <text x="237" y="51" textAnchor="middle" fill="var(--surface)" fontSize="12" fontWeight="800">BLACK BOX</text>
      <text x="237" y="71" textAnchor="middle" fill="var(--surface)" fontSize="10" fontWeight="700">يصعب رؤية أساس الحكم</text>

      <path d="M 170 57 L 146 57" stroke="var(--danger)" strokeWidth="2.4" />
      <polygon points="146,51 135,57 146,63" fill="var(--danger)" />

      <rect x="20" y="28" width="112" height="58" rx="10" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.3" />
      <text x="76" y="54" textAnchor="middle" fill="var(--danger)" fontSize="11.5" fontWeight="800">OUTPUT</text>
      <text x="76" y="72" textAnchor="middle" fill="var(--text)" fontSize="10.5" fontWeight="700">رفض الطلب؟</text>
    </svg>
  );
}
