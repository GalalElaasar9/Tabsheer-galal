// Custom pedagogical SVG diagrams for Grade 2 · Unit 7 · Lesson 1
// Uses Tabasheer design tokens (tokens.css) for crisp contrast in both light & dark modes.

/** Intro visual: why writing manual rules for Cat vs Dog is hard */
export function CatVsDogVisualSvg() {
  const cases = [
    { icon: '🐈', text: 'بيضاء أو سوداء' },
    { icon: '📏', text: 'كبيرة أو صغيرة' },
    { icon: '💤', text: 'واقفة أو نايمة' },
    { icon: '🌫️', text: 'واضحة أو مشوشة' },
  ];
  return (
    <svg viewBox="0 0 460 118" className="w-full h-auto max-w-[460px] mx-auto" role="img" aria-label="صعوبة كتابة قواعد يدوية للتمييز بين القطة والكلب">
      <rect x="4" y="6" width="452" height="106" rx="14" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.5" />
      <text x="230" y="27" textAnchor="middle" fill="var(--warn)" fontSize="12" fontWeight="800">قطة 🐱 أم كلب 🐶؟ — تنوّع التفاصيل يجعل القواعد اليدوية صعبة جداً</text>
      {cases.map((c, i) => {
        const x = 16 + i * 108;
        return (
          <g key={c.text}>
            <rect x={x} y="40" width="98" height="58" rx="10" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1" strokeOpacity="0.45" />
            <text x={x + 49} y="65" textAnchor="middle" fontSize="20">{c.icon}</text>
            <text x={x + 49} y="87" textAnchor="middle" fill="var(--text)" fontSize="10.5" fontWeight="700">{c.text}</text>
          </g>
        );
      })}
    </svg>
  );
}

/** Spam vs Not Spam ML training & prediction diagram */
export function SpamClassifierSvg() {
  return (
    <svg viewBox="0 0 460 142" className="w-full h-auto max-w-[460px] mx-auto" role="img" aria-label="تدريب نموذج تصنيف البريد المزعج">
      {/* Training data */}
      <rect x="6" y="10" width="128" height="122" rx="12" fill="var(--info-soft)" stroke="var(--info)" strokeWidth="1.4" />
      <text x="70" y="30" textAnchor="middle" fill="var(--info)" fontSize="11.5" fontWeight="800">بيانات التدريب</text>
      <rect x="16" y="42" width="108" height="34" rx="8" fill="var(--safe-soft)" stroke="var(--safe)" strokeWidth="1.2" />
      <text x="70" y="63" textAnchor="middle" fill="var(--safe)" fontSize="11" fontWeight="800">✓ رسالة عادية</text>
      <rect x="16" y="84" width="108" height="34" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.2" />
      <text x="70" y="105" textAnchor="middle" fill="var(--danger)" fontSize="11" fontWeight="800">✗ رسالة مزعجة</text>

      {/* Arrow */}
      <path d="M 140 71 L 164 71" stroke="var(--primary)" strokeWidth="2.5" />
      <polygon points="164,65 175,71 164,77" fill="var(--primary)" />

      {/* Algorithm */}
      <rect x="178" y="30" width="110" height="82" rx="14" fill="var(--primary-soft)" stroke="var(--primary)" strokeWidth="1.6" />
      <text x="233" y="60" textAnchor="middle" fill="var(--primary)" fontSize="12" fontWeight="800">خوارزمية</text>
      <text x="233" y="79" textAnchor="middle" fill="var(--text)" fontSize="11.5" fontWeight="700">التعلم الآلي</text>
      <text x="233" y="98" textAnchor="middle" fill="var(--muted)" fontSize="10" fontWeight="700">تتعلم الأنماط</text>

      {/* Arrow */}
      <path d="M 294 71 L 318 71" stroke="var(--primary)" strokeWidth="2.5" />
      <polygon points="318,65 329,71 318,77" fill="var(--primary)" />

      {/* New mail */}
      <rect x="332" y="10" width="122" height="122" rx="12" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="393" y="30" textAnchor="middle" fill="var(--warn)" fontSize="11.5" fontWeight="800">رسالة جديدة ✉️</text>
      <text x="393" y="49" textAnchor="middle" fill="var(--text)" fontSize="10.5" fontWeight="700">يتوقع النموذج:</text>
      <rect x="344" y="58" width="98" height="28" rx="7" fill="var(--safe-soft)" stroke="var(--safe)" strokeWidth="1" />
      <text x="393" y="76" textAnchor="middle" fill="var(--safe)" fontSize="10.5" fontWeight="800">عادية ✓</text>
      <rect x="344" y="92" width="98" height="28" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1" />
      <text x="393" y="110" textAnchor="middle" fill="var(--danger)" fontSize="10.5" fontWeight="800">مزعجة ✗</text>
    </svg>
  );
}

/** Traditional Programming vs Machine Learning flowchart */
export function TraditionalVsMlSvg() {
  return (
    <svg viewBox="0 0 760 215" className="w-full h-auto max-w-[760px] mx-auto" role="img" aria-label="الفرق بين البرمجة التقليدية والتعلم الآلي">
      {/* Traditional */}
      <rect x="8" y="8" width="744" height="92" rx="14" fill="var(--info-soft)" stroke="var(--info)" strokeWidth="1.6" />
      <text x="734" y="30" textAnchor="end" fill="var(--info)" fontSize="14" fontWeight="800">١. البرمجة التقليدية</text>

      <rect x="506" y="40" width="228" height="48" rx="10" fill="var(--surface)" stroke="var(--info)" strokeWidth="1.2" />
      <text x="620" y="60" textAnchor="middle" fill="var(--info)" fontSize="12" fontWeight="800">البشر يقدمون</text>
      <text x="620" y="78" textAnchor="middle" fill="var(--text)" fontSize="11.5" fontWeight="700">القواعد + بيانات الإدخال</text>

      <path d="M 498 64 L 462 64" stroke="var(--info)" strokeWidth="2.6" />
      <polygon points="462,58 450,64 462,70" fill="var(--info)" />

      <rect x="256" y="40" width="188" height="48" rx="10" fill="var(--surface)" stroke="var(--info)" strokeWidth="1.2" />
      <text x="350" y="68" textAnchor="middle" fill="var(--text)" fontSize="12.5" fontWeight="800">الكمبيوتر ينفذ القواعد</text>

      <path d="M 248 64 L 212 64" stroke="var(--info)" strokeWidth="2.6" />
      <polygon points="212,58 200,64 212,70" fill="var(--info)" />

      <rect x="26" y="40" width="168" height="48" rx="10" fill="var(--surface)" stroke="var(--info)" strokeWidth="1.6" />
      <text x="110" y="69" textAnchor="middle" fill="var(--info)" fontSize="13.5" fontWeight="800">النتيجة 🎯</text>

      {/* Machine Learning */}
      <rect x="8" y="114" width="744" height="94" rx="14" fill="var(--safe-soft)" stroke="var(--safe)" strokeWidth="1.6" />
      <text x="734" y="136" textAnchor="end" fill="var(--safe)" fontSize="14" fontWeight="800">٢. التعلم الآلي</text>

      <rect x="492" y="146" width="242" height="50" rx="10" fill="var(--surface)" stroke="var(--safe)" strokeWidth="1.2" />
      <text x="613" y="166" textAnchor="middle" fill="var(--safe)" fontSize="12" fontWeight="800">البشر يقدمون</text>
      <text x="613" y="184" textAnchor="middle" fill="var(--text)" fontSize="11" fontWeight="700">بيانات كثيرة + أمثلة على الإجابات الصحيحة</text>

      <path d="M 484 171 L 452 171" stroke="var(--safe)" strokeWidth="2.6" />
      <polygon points="452,165 440,171 452,177" fill="var(--safe)" />

      <rect x="250" y="146" width="184" height="50" rx="10" fill="var(--surface)" stroke="var(--safe)" strokeWidth="1.2" />
      <text x="342" y="175" textAnchor="middle" fill="var(--text)" fontSize="12.5" fontWeight="800">الكمبيوتر يتعلم الأنماط</text>

      <path d="M 242 171 L 210 171" stroke="var(--safe)" strokeWidth="2.6" />
      <polygon points="210,165 198,171 210,177" fill="var(--safe)" />

      <rect x="26" y="146" width="166" height="50" rx="10" fill="var(--surface)" stroke="var(--safe)" strokeWidth="1.6" />
      <text x="109" y="168" textAnchor="middle" fill="var(--safe)" fontSize="12.5" fontWeight="800">نموذج يستخدمه</text>
      <text x="109" y="186" textAnchor="middle" fill="var(--safe)" fontSize="12.5" fontWeight="800">للتنبؤ 🤖</text>
    </svg>
  );
}

/** Supervised Learning pets + labels visual */
export function SupervisedPetsSvg() {
  const pets = [
    { icon: '🐱', label: 'قطة' },
    { icon: '🐶', label: 'كلب' },
    { icon: '🐦', label: 'طائر' },
  ];
  return (
    <svg viewBox="0 0 460 132" className="w-full h-auto max-w-[460px] mx-auto" role="img" aria-label="التعلم الخاضع للإشراف بأمثلة موسومة">
      <rect x="6" y="6" width="448" height="120" rx="12" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.4" />
      {pets.map((p, i) => {
        const x = 18 + i * 96;
        return (
          <g key={p.label}>
            <rect x={x} y="18" width="84" height="96" rx="10" fill="var(--info-soft)" stroke="var(--info)" strokeWidth="1.2" />
            <text x={x + 42} y="56" textAnchor="middle" fontSize="26">{p.icon}</text>
            <rect x={x + 12} y="74" width="60" height="26" rx="6" fill="var(--surface)" stroke="var(--info)" strokeWidth="1" />
            <text x={x + 42} y="91" textAnchor="middle" fill="var(--info)" fontSize="11.5" fontWeight="800">{p.label}</text>
          </g>
        );
      })}
      <path d="M 308 66 L 336 66" stroke="var(--primary)" strokeWidth="2.4" />
      <polygon points="336,60 347,66 336,72" fill="var(--primary)" />
      <rect x="350" y="24" width="92" height="84" rx="12" fill="var(--primary-soft)" stroke="var(--primary)" strokeWidth="1.4" />
      <text x="396" y="52" textAnchor="middle" fontSize="20">❓🖼️</text>
      <text x="396" y="76" textAnchor="middle" fill="var(--primary)" fontSize="11" fontWeight="800">صورة جديدة</text>
      <text x="396" y="94" textAnchor="middle" fill="var(--text)" fontSize="10.5" fontWeight="700">يحدد نوعها</text>
    </svg>
  );
}

/** Unsupervised Learning customer clusters diagram */
export function UnsupervisedClustersSvg() {
  return (
    <svg viewBox="0 0 420 150" className="w-full h-auto max-w-[420px] mx-auto" role="img" aria-label="اكتشاف مجموعات العملاء بدون وسوم">
      <rect x="6" y="6" width="408" height="138" rx="12" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.4" />
      <line x1="36" y1="122" x2="394" y2="122" stroke="var(--muted)" strokeWidth="1.4" />
      <line x1="36" y1="20" x2="36" y2="122" stroke="var(--muted)" strokeWidth="1.4" />

      {/* Cluster 1 */}
      <circle cx="115" cy="86" r="28" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" strokeDasharray="4 3" />
      {[[104, 82], [116, 76], [124, 92], [109, 96]].map(([cx, cy], i) => <circle key={`r${i}`} cx={cx} cy={cy} r="4.2" fill="var(--danger)" />)}
      <text x="115" y="136" textAnchor="middle" fill="var(--danger)" fontSize="9.5" fontWeight="800">تشتري أحياناً</text>

      {/* Cluster 2 */}
      <circle cx="220" cy="96" r="24" fill="var(--safe-soft)" stroke="var(--safe)" strokeWidth="1.4" strokeDasharray="4 3" />
      {[[212, 92], [224, 88], [228, 102], [216, 104]].map(([cx, cy], i) => <circle key={`g${i}`} cx={cx} cy={cy} r="4.2" fill="var(--safe)" />)}
      <text x="220" y="136" textAnchor="middle" fill="var(--safe)" fontSize="9.5" fontWeight="800">قليلة السعر</text>

      {/* Cluster 3 */}
      <circle cx="325" cy="52" r="28" fill="var(--info-soft)" stroke="var(--info)" strokeWidth="1.4" strokeDasharray="4 3" />
      {[[314, 48], [328, 42], [334, 58], [320, 62]].map(([cx, cy], i) => <circle key={`b${i}`} cx={cx} cy={cy} r="4.2" fill="var(--info)" />)}
      <text x="325" y="92" textAnchor="middle" fill="var(--info)" fontSize="9.5" fontWeight="800">تشتري كثيراً</text>
    </svg>
  );
}

/** Reinforcement Learning Agent-Environment Loop */
export function ReinforcementLoopSvg() {
  return (
    <svg viewBox="0 0 400 120" className="w-full h-auto max-w-[400px] mx-auto" role="img" aria-label="حلقة التعلم المعزز">
      <rect x="6" y="6" width="388" height="108" rx="12" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.4" />
      <rect x="18" y="32" width="102" height="56" rx="12" fill="var(--primary-soft)" stroke="var(--primary)" strokeWidth="1.6" />
      <text x="69" y="57" textAnchor="middle" fill="var(--primary)" fontSize="13" fontWeight="800">الوكيل 🤖</text>
      <text x="69" y="75" textAnchor="middle" fill="var(--muted)" fontSize="10.5" fontWeight="700">Agent</text>

      <rect x="280" y="32" width="102" height="56" rx="12" fill="var(--info-soft)" stroke="var(--info)" strokeWidth="1.6" />
      <text x="331" y="57" textAnchor="middle" fill="var(--info)" fontSize="13" fontWeight="800">البيئة 🌐</text>
      <text x="331" y="75" textAnchor="middle" fill="var(--muted)" fontSize="10.5" fontWeight="700">Environment</text>

      {/* Top arrow: Action */}
      <path d="M 126 44 L 266 44" stroke="var(--safe)" strokeWidth="2.4" />
      <polygon points="266,38 277,44 266,50" fill="var(--safe)" />
      <text x="200" y="35" textAnchor="middle" fill="var(--safe)" fontSize="11" fontWeight="800">الإجراء (Action)</text>

      {/* Bottom arrow: State + Reward */}
      <path d="M 274 78 L 134 78" stroke="var(--warn)" strokeWidth="2.4" />
      <polygon points="134,72 123,78 134,84" fill="var(--warn)" />
      <text x="200" y="98" textAnchor="middle" fill="var(--warn)" fontSize="11" fontWeight="800">المكافأة (Reward) + الحالة (State)</text>
    </svg>
  );
}

/** Email Features visual */
export function EmailFeaturesSvg() {
  const feats = ['الكلمات الموجودة في الرسالة', 'عنوان المرسل', 'طول النص'];
  return (
    <svg viewBox="0 0 430 135" className="w-full h-auto max-w-[430px] mx-auto" role="img" aria-label="سمات تصنيف البريد الإلكتروني">
      <rect x="6" y="6" width="418" height="123" rx="12" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.4" />
      <text x="215" y="26" textAnchor="middle" fill="var(--warn)" fontSize="11.5" fontWeight="800">السمات (Features) تساعد النموذج على اتخاذ القرار</text>
      {feats.map((f, i) => (
        <g key={f}>
          <rect x="220" y={36 + i * 29} width="190" height="23" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1" />
          <text x="315" y={51 + i * 29} textAnchor="middle" fill="var(--text)" fontSize="10.5" fontWeight="700">{f}</text>
        </g>
      ))}
      <path d="M 212 75 L 176 75" stroke="var(--primary)" strokeWidth="2.4" />
      <polygon points="176,69 165,75 176,81" fill="var(--primary)" />
      <rect x="20" y="42" width="140" height="66" rx="12" fill="var(--primary-soft)" stroke="var(--primary)" strokeWidth="1.5" />
      <text x="90" y="68" textAnchor="middle" fill="var(--primary)" fontSize="11.5" fontWeight="800">النموذج يحدد:</text>
      <text x="90" y="88" textAnchor="middle" fill="var(--text)" fontSize="11" fontWeight="700">مزعجة أم عادية؟</text>
    </svg>
  );
}

/** Classification (Supervised) vs Clustering (Unsupervised) */
export function ClassificationVsClusteringSvg() {
  return (
    <svg viewBox="0 0 480 165" className="w-full h-auto max-w-[480px] mx-auto" role="img" aria-label="الفرق بين التصنيف والتجميع">
      {/* Classification */}
      <rect x="8" y="8" width="224" height="148" rx="12" fill="var(--info-soft)" stroke="var(--info)" strokeWidth="1.5" />
      <text x="120" y="29" textAnchor="middle" fill="var(--info)" fontSize="12.5" fontWeight="800">التصنيف (Classification)</text>
      <rect x="22" y="38" width="196" height="90" rx="8" fill="var(--surface)" />
      <line x1="36" y1="118" x2="204" y2="118" stroke="var(--muted)" strokeWidth="1.2" />
      <line x1="36" y1="46" x2="36" y2="118" stroke="var(--muted)" strokeWidth="1.2" />
      <line x1="68" y1="112" x2="174" y2="48" stroke="var(--text)" strokeWidth="1.8" strokeDasharray="5 4" />
      {[[58, 86], [70, 72], [80, 82], [65, 96], [88, 66]].map(([cx, cy], i) => <circle key={`b${i}`} cx={cx} cy={cy} r="4.5" fill="var(--info)" />)}
      {[[148, 74], [160, 86], [172, 68], [156, 96], [182, 82]].map(([cx, cy], i) => <circle key={`r${i}`} cx={cx} cy={cy} r="4.5" fill="var(--danger)" />)}
      <text x="120" y="146" textAnchor="middle" fill="var(--text)" fontSize="10.5" fontWeight="700">فئات معروفة مسبقاً (خاضع للإشراف)</text>

      {/* Clustering */}
      <rect x="248" y="8" width="224" height="148" rx="12" fill="var(--safe-soft)" stroke="var(--safe)" strokeWidth="1.5" />
      <text x="360" y="29" textAnchor="middle" fill="var(--safe)" fontSize="12.5" fontWeight="800">التجميع (Clustering)</text>
      <rect x="262" y="38" width="196" height="90" rx="8" fill="var(--surface)" />
      <line x1="276" y1="118" x2="444" y2="118" stroke="var(--muted)" strokeWidth="1.2" />
      <line x1="276" y1="46" x2="276" y2="118" stroke="var(--muted)" strokeWidth="1.2" />
      <circle cx="318" cy="88" r="24" fill="none" stroke="var(--safe)" strokeWidth="1.6" strokeDasharray="4 3" />
      <circle cx="398" cy="68" r="24" fill="none" stroke="var(--primary)" strokeWidth="1.6" strokeDasharray="4 3" />
      {[[308, 84], [320, 78], [326, 94], [312, 97]].map(([cx, cy], i) => <circle key={`g${i}`} cx={cx} cy={cy} r="4.3" fill="var(--safe)" />)}
      {[[388, 64], [402, 58], [406, 74], [392, 76]].map(([cx, cy], i) => <circle key={`p${i}`} cx={cx} cy={cy} r="4.3" fill="var(--primary)" />)}
      <text x="360" y="146" textAnchor="middle" fill="var(--text)" fontSize="10.5" fontWeight="700">اكتشاف عناقيد بدون وسوم (غير خاضع)</text>
    </svg>
  );
}

/** Bias & Black Box + Human in the Loop diagram */
export function BiasAndBlackBoxSvg() {
  return (
    <svg viewBox="0 0 520 112" className="w-full h-auto max-w-[520px] mx-auto" role="img" aria-label="الصندوق الأسود والإنسان في الحلقة">
      <rect x="6" y="6" width="508" height="100" rx="12" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.4" />

      <rect x="378" y="28" width="120" height="56" rx="10" fill="var(--info-soft)" stroke="var(--info)" strokeWidth="1.2" />
      <text x="438" y="53" textAnchor="middle" fill="var(--info)" fontSize="11.5" fontWeight="800">البيانات والطلب</text>
      <text x="438" y="71" textAnchor="middle" fill="var(--text)" fontSize="10.5" fontWeight="700">مدخلات النموذج</text>

      <path d="M 372 56 L 346 56" stroke="var(--primary)" strokeWidth="2.4" />
      <polygon points="346,50 335,56 346,62" fill="var(--primary)" />

      <rect x="206" y="22" width="126" height="68" rx="12" fill="var(--text)" />
      <text x="269" y="50" textAnchor="middle" fill="var(--surface)" fontSize="12" fontWeight="800">⬛ الصندوق الأسود</text>
      <text x="269" y="70" textAnchor="middle" fill="var(--surface)" fontSize="10" fontWeight="700">يصعب رؤية أساس الحكم</text>

      <path d="M 200 56 L 174 56" stroke="var(--safe)" strokeWidth="2.4" />
      <polygon points="174,50 163,56 174,62" fill="var(--safe)" />

      <rect x="18" y="22" width="142" height="68" rx="12" fill="var(--safe-soft)" stroke="var(--safe)" strokeWidth="1.5" />
      <text x="89" y="48" textAnchor="middle" fill="var(--safe)" fontSize="11.5" fontWeight="800">👤 الإنسان في الحلقة</text>
      <text x="89" y="67" textAnchor="middle" fill="var(--text)" fontSize="10.2" fontWeight="700">يراجع ويوافق على القرار</text>
    </svg>
  );
}
