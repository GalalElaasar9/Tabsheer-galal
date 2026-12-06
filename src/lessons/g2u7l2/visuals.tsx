// Custom pedagogical SVG diagrams for Grade 2 · Unit 7 · Lesson 2 (Neural Networks & Deep Learning)
// Uses Tabasheer design tokens (tokens.css) for crisp contrast in both light & dark modes.

/** Factory production line analogy vs Neural Network layers */
export function FactoryVsNeuralSvg() {
  return (
    <svg viewBox="0 0 460 148" className="w-full h-auto max-w-[460px] mx-auto" role="img" aria-label="تشبيه الشبكة العصبية بخط الإنتاج في المصنع">
      {/* Factory row */}
      <rect x="6" y="8" width="448" height="60" rx="12" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.3" />
      <text x="230" y="25" textAnchor="middle" fill="var(--warn)" fontSize="11" fontWeight="800">🏭 خط الإنتاج في المصنع</text>
      <rect x="314" y="33" width="126" height="26" rx="7" fill="var(--surface)" />
      <text x="377" y="50" textAnchor="middle" fill="var(--text)" fontSize="10.5" fontWeight="700">استقبال المواد الخام</text>
      <path d="M 308 46 L 288 46" stroke="var(--warn)" strokeWidth="2" />
      <polygon points="288,42 280,46 288,50" fill="var(--warn)" />
      <rect x="150" y="33" width="126" height="26" rx="7" fill="var(--surface)" />
      <text x="213" y="50" textAnchor="middle" fill="var(--text)" fontSize="10.5" fontWeight="700">معالجة وتجهيز</text>
      <path d="M 144 46 L 124 46" stroke="var(--warn)" strokeWidth="2" />
      <polygon points="124,42 116,46 124,50" fill="var(--warn)" />
      <rect x="18" y="33" width="96" height="26" rx="7" fill="var(--surface)" />
      <text x="66" y="50" textAnchor="middle" fill="var(--text)" fontSize="10.5" fontWeight="700">المنتج النهائي</text>

      {/* Neural Network row */}
      <rect x="6" y="78" width="448" height="62" rx="12" fill="var(--info-soft)" stroke="var(--info)" strokeWidth="1.3" />
      <text x="230" y="96" textAnchor="middle" fill="var(--info)" fontSize="11" fontWeight="800">🧠 الشبكة العصبية</text>
      <rect x="314" y="104" width="126" height="26" rx="7" fill="var(--surface)" />
      <text x="377" y="121" textAnchor="middle" fill="var(--text)" fontSize="10.5" fontWeight="700">طبقة تستقبل البيانات</text>
      <path d="M 308 117 L 288 117" stroke="var(--info)" strokeWidth="2" />
      <polygon points="288,113 280,117 288,121" fill="var(--info)" />
      <rect x="150" y="104" width="126" height="26" rx="7" fill="var(--surface)" />
      <text x="213" y="121" textAnchor="middle" fill="var(--text)" fontSize="10.5" fontWeight="700">طبقات تستخرج السمات</text>
      <path d="M 144 117 L 124 117" stroke="var(--info)" strokeWidth="2" />
      <polygon points="124,113 116,117 124,121" fill="var(--info)" />
      <rect x="18" y="104" width="96" height="26" rx="7" fill="var(--surface)" />
      <text x="66" y="121" textAnchor="middle" fill="var(--text)" fontSize="10.5" fontWeight="700">النتيجة النهائية</text>
    </svg>
  );
}

/** Neural Network Architecture: Input -> Hidden -> Output */
export function NeuralLayersSvg() {
  const inputNodes = [42, 76, 110];
  const hiddenNodes = [34, 62, 90, 118];
  const outputNodes = [56, 96];
  return (
    <svg viewBox="0 0 460 152" className="w-full h-auto max-w-[460px] mx-auto" role="img" aria-label="تركيب الشبكة العصبية: الإدخال والمخفية والإخراج">
      <rect x="6" y="6" width="448" height="140" rx="12" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.4" />
      {/* Connections Input -> Hidden */}
      {inputNodes.map((y1, i) => hiddenNodes.map((y2, j) => (
        <line key={`ih-${i}-${j}`} x1="365" y1={y1} x2="230" y2={y2} stroke="var(--border)" strokeWidth="1.2" />
      )))}
      {/* Connections Hidden -> Output */}
      {hiddenNodes.map((y1, i) => outputNodes.map((y2, j) => (
        <line key={`ho-${i}-${j}`} x1="230" y1={y1} x2="95" y2={y2} stroke="var(--border)" strokeWidth="1.2" />
      )))}

      {/* Input Layer (Right in RTL) */}
      {inputNodes.map((y, i) => <circle key={`i${i}`} cx="365" cy={y} r="10" fill="var(--info-soft)" stroke="var(--info)" strokeWidth="2" />)}
      <text x="365" y="138" textAnchor="middle" fill="var(--info)" fontSize="10.5" fontWeight="800">طبقة الإدخال (Input)</text>

      {/* Hidden Layers (Middle) */}
      {hiddenNodes.map((y, i) => <circle key={`h${i}`} cx="230" cy={y} r="10" fill="var(--safe-soft)" stroke="var(--safe)" strokeWidth="2" />)}
      <text x="230" y="138" textAnchor="middle" fill="var(--safe)" fontSize="10.5" fontWeight="800">الطبقات المخفية (Hidden)</text>

      {/* Output Layer (Left) */}
      {outputNodes.map((y, i) => <circle key={`o${i}`} cx="95" cy={y} r="10" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="2" />)}
      <text x="95" y="138" textAnchor="middle" fill="var(--danger)" fontSize="10.5" fontWeight="800">طبقة الإخراج (Output)</text>
    </svg>
  );
}

/** Single Neuron Math Diagram: Inputs * Weights + Bias -> Activation -> Output */
export function NeuronComputationSvg() {
  return (
    <svg viewBox="0 0 460 155" className="w-full h-auto max-w-[460px] mx-auto" role="img" aria-label="طريقة عمل الخلية العصبية بالحساب">
      <rect x="6" y="6" width="448" height="143" rx="12" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.4" />

      {/* Inputs */}
      <rect x="342" y="26" width="96" height="32" rx="8" fill="var(--info-soft)" stroke="var(--info)" strokeWidth="1.2" />
      <text x="390" y="46" textAnchor="middle" fill="var(--text)" fontSize="11" fontWeight="800">x₁ = 2 (w₁ = 0.5)</text>

      <rect x="342" y="92" width="96" height="32" rx="8" fill="var(--info-soft)" stroke="var(--info)" strokeWidth="1.2" />
      <text x="390" y="112" textAnchor="middle" fill="var(--text)" fontSize="11" fontWeight="800">x₂ = 3 (w₂ = 0.2)</text>

      {/* Lines to sum */}
      <line x1="342" y1="42" x2="282" y2="75" stroke="var(--info)" strokeWidth="2" />
      <line x1="342" y1="108" x2="282" y2="75" stroke="var(--info)" strokeWidth="2" />

      {/* Sum + Bias */}
      <rect x="172" y="42" width="112" height="66" rx="12" fill="var(--primary-soft)" stroke="var(--primary)" strokeWidth="1.5" />
      <text x="228" y="66" textAnchor="middle" fill="var(--primary)" fontSize="11" fontWeight="800">الجمع + الانحياز</text>
      <text x="228" y="84" textAnchor="middle" fill="var(--text)" fontSize="10.5" fontWeight="700">1 + 0.6 + 0.4 = 2</text>
      <text x="228" y="100" textAnchor="middle" fill="var(--muted)" fontSize="9.5" fontWeight="700">(Bias = 0.4)</text>

      <path d="M 168 75 L 142 75" stroke="var(--primary)" strokeWidth="2.2" />
      <polygon points="142,70 132,75 142,80" fill="var(--primary)" />

      {/* Activation + Output */}
      <rect x="18" y="42" width="112" height="66" rx="12" fill="var(--safe-soft)" stroke="var(--safe)" strokeWidth="1.5" />
      <text x="74" y="66" textAnchor="middle" fill="var(--safe)" fontSize="11" fontWeight="800">دالة التنشيط</text>
      <text x="74" y="84" textAnchor="middle" fill="var(--text)" fontSize="10" fontWeight="700">Activation Function</text>
      <text x="74" y="100" textAnchor="middle" fill="var(--safe)" fontSize="10" fontWeight="800">➔ تمرير الناتج</text>
    </svg>
  );
}

/** Training Loop: Predict -> Compare -> Loss -> Backprop -> Update Weights */
export function TrainingLoopSvg() {
  return (
    <svg viewBox="0 0 460 138" className="w-full h-auto max-w-[460px] mx-auto" role="img" aria-label="حلقة تدريب الشبكة العصبية">
      <rect x="6" y="6" width="448" height="126" rx="12" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.4" />
      {[
        { x: 344, title: '١. توقع الشبكة', sub: 'مثلاً: كلب؟', bg: 'var(--info-soft)', c: 'var(--info)' },
        { x: 232, title: '٢. دالة الخسارة', sub: 'قياس الخطأ (قطة)', bg: 'var(--danger-soft)', c: 'var(--danger)' },
        { x: 120, title: '٣. انتشار عكسي', sub: 'حساب التدرجات', bg: 'var(--primary-soft)', c: 'var(--primary)' },
        { x: 14, title: '٤. تعديل الأوزان', sub: 'تحسن مع التكرار', bg: 'var(--safe-soft)', c: 'var(--safe)' },
      ].map((b, i) => (
        <g key={b.title}>
          <rect x={b.x} y="32" width="98" height="64" rx="10" fill={b.bg} stroke={b.c} strokeWidth="1.3" />
          <text x={b.x + 49} y="58" textAnchor="middle" fill={b.c} fontSize="10.8" fontWeight="800">{b.title}</text>
          <text x={b.x + 49} y="78" textAnchor="middle" fill="var(--text)" fontSize="10" fontWeight="700">{b.sub}</text>
          {i < 3 && (
            <>
              <path d={`M ${b.x - 2} 64 L ${b.x - 10} 64`} stroke="var(--muted)" strokeWidth="2" />
            </>
          )}
        </g>
      ))}
      <text x="230" y="118" textAnchor="middle" fill="var(--muted)" fontSize="10.5" fontWeight="700">نكرر العملية على أمثلة كثيرة حتى تقل الخسارة ويتحسن التنبؤ</text>
    </svg>
  );
}

/** Deep Learning Feature Hierarchy (Shallow -> Mid -> Deep) */
export function DeepHierarchySvg() {
  const levels = [
    {
      x: 312,
      title: 'الطبقات الضحلة',
      en: 'Low level',
      desc: 'خطوط وحواف وتغيرات الألوان',
      icon: '📐',
      bg: 'var(--info-soft)',
      c: 'var(--info)',
    },
    {
      x: 162,
      title: 'الطبقات الوسطى',
      en: 'Mid level',
      desc: 'أشكال الأجزاء (العينين والأنف والأذنين)',
      icon: '👀',
      bg: 'var(--warn-soft)',
      c: 'var(--warn)',
    },
    {
      x: 12,
      title: 'الطبقات العميقة',
      en: 'High level',
      desc: 'بنية الوجه أو الجسم بالكامل',
      icon: '🧑',
      bg: 'var(--safe-soft)',
      c: 'var(--safe)',
    },
  ];
  return (
    <svg viewBox="0 0 460 142" className="w-full h-auto max-w-[460px] mx-auto" role="img" aria-label="تدرج استخراج السمات في التعلم العميق">
      <rect x="6" y="6" width="448" height="130" rx="12" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.4" />
      {levels.map((lv, i) => (
        <g key={lv.title}>
          <rect x={lv.x} y="18" width="136" height="106" rx="10" fill={lv.bg} stroke={lv.c} strokeWidth="1.4" />
          <text x={lv.x + 68} y="42" textAnchor="middle" fontSize="20">{lv.icon}</text>
          <text x={lv.x + 68} y="62" textAnchor="middle" fill={lv.c} fontSize="11.5" fontWeight="800">{lv.title}</text>
          <text x={lv.x + 68} y="77" textAnchor="middle" fill="var(--muted)" fontSize="9.5" fontWeight="700">{lv.en}</text>
          <text x={lv.x + 68} y="100" textAnchor="middle" fill="var(--text)" fontSize="9.2" fontWeight="700">{lv.desc}</text>
          {i < 2 && (
            <>
              <path d={`M ${lv.x - 2} 71 L ${lv.x - 10} 71`} stroke="var(--primary)" strokeWidth="2.2" />
            </>
          )}
        </g>
      ))}
    </svg>
  );
}

/** 6. مجالات تطبيقات التعلم العميق الثلاثة */
export function DeepApplicationsSvg() {
  const domains = [
    {
      x: 308,
      title: 'التعرف على الصور',
      icon: '🖼️',
      items: ['التعرف على الوجه', 'تحليل الصور الطبية', 'السيارات ذاتية القيادة'],
      c: 'var(--info)',
      bg: 'var(--info-soft)',
    },
    {
      x: 162,
      title: 'التعرف على الصوت',
      icon: '🎙️',
      items: ['تحويل الكلام إلى نص', 'السماعات الذكية', 'الترجمة الآلية'],
      c: 'var(--safe)',
      bg: 'var(--safe-soft)',
    },
    {
      x: 16,
      title: 'معالجة اللغة الطبيعية',
      icon: '💬',
      items: ['تلخيص النصوص', 'الإجابة عن الأسئلة', 'الترجمة الآلية'],
      c: 'var(--primary)',
      bg: 'var(--primary-soft)',
    },
  ];
  return (
    <svg viewBox="0 0 460 158" className="w-full h-auto max-w-[460px] mx-auto" role="img" aria-label="أهم مجالات تطبيقات التعلم العميق">
      <rect x="6" y="6" width="448" height="146" rx="12" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.4" />
      {domains.map((d) => (
        <g key={d.title}>
          <rect x={d.x} y="16" width="136" height="126" rx="10" fill={d.bg} stroke={d.c} strokeWidth="1.5" />
          <text x={d.x + 68} y="40" textAnchor="middle" fontSize="20">{d.icon}</text>
          <text x={d.x + 68} y="59" textAnchor="middle" fill={d.c} fontSize="10.8" fontWeight="800">{d.title}</text>
          <line x1={d.x + 14} y1="67" x2={d.x + 122} y2="67" stroke={d.c} strokeWidth="1" opacity="0.45" />
          <text x={d.x + 68} y="86" textAnchor="middle" fill="var(--text)" fontSize="9.2" fontWeight="700">• {d.items[0]}</text>
          <text x={d.x + 68} y="105" textAnchor="middle" fill="var(--text)" fontSize="9.2" fontWeight="700">• {d.items[1]}</text>
          <text x={d.x + 68} y="124" textAnchor="middle" fill="var(--text)" fontSize="9.2" fontWeight="700">• {d.items[2]}</text>
        </g>
      ))}
    </svg>
  );
}
