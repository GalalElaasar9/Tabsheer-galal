// Custom theme-aware SVG diagrams for Grade 2 · Unit 7 · Lesson 3 (g2u7l3)
// All colors use Tabasheer tokens.css variables; all SVG text uses textAnchor="middle" for RTL Chromium safety.

export function NextTokenLoopSvg({ className = 'w-full h-auto' }: { className?: string }) {
  return (
    <svg viewBox="0 0 640 280" className={className} role="img" aria-label="توليد النص بالتنبؤ بالرمز التالي">
      <rect x="8" y="8" width="624" height="264" rx="18" fill="var(--surface-2)" stroke="var(--border)" strokeWidth="2" />
      <text x="320" y="38" textAnchor="middle" fill="var(--text)" fontSize="16" fontWeight="800">
        آلية التنبؤ بالرمز التالي (Next-Token Prediction)
      </text>

      {/* Step 1 */}
      <rect x="425" y="60" width="185" height="68" rx="12" fill="var(--info-soft)" stroke="var(--info)" strokeWidth="2" />
      <text x="517" y="84" textAnchor="middle" fill="var(--info)" fontSize="12" fontWeight="700">١ · السياق المدخل</text>
      <text x="517" y="110" textAnchor="middle" fill="var(--text)" fontSize="15" fontWeight="800">«طقس اليوم»</text>

      {/* Arrow 1 -> 2 */}
      <path d="M 420 94 L 388 94" stroke="var(--primary)" strokeWidth="2.5" />
      <polygon points="388,89 378,94 388,99" fill="var(--primary)" />

      {/* Step 2: Probability bars */}
      <rect x="195" y="56" width="180" height="104" rx="12" fill="var(--surface)" stroke="var(--primary)" strokeWidth="2" />
      <text x="285" y="77" textAnchor="middle" fill="var(--primary)" fontSize="12" fontWeight="700">٢ · حساب احتمالات الرمز التالي</text>

      {/* Bar 1 */}
      <rect x="210" y="88" width="108" height="16" rx="4" fill="var(--safe-soft)" stroke="var(--safe)" strokeWidth="1.5" />
      <text x="264" y="100" textAnchor="middle" fill="var(--safe)" fontSize="11" fontWeight="800">مشمس (٧٨٪)</text>
      <text x="342" y="100" textAnchor="middle" fill="var(--safe)" fontSize="11" fontWeight="800">✓</text>

      {/* Bar 2 */}
      <rect x="210" y="111" width="68" height="15" rx="4" fill="var(--surface-2)" stroke="var(--border)" strokeWidth="1" />
      <text x="244" y="122" textAnchor="middle" fill="var(--muted)" fontSize="10" fontWeight="700">غائم (١٤٪)</text>

      {/* Bar 3 */}
      <rect x="210" y="133" width="48" height="15" rx="4" fill="var(--surface-2)" stroke="var(--border)" strokeWidth="1" />
      <text x="234" y="144" textAnchor="middle" fill="var(--muted)" fontSize="10" fontWeight="700">ممطر (٨٪)</text>

      {/* Arrow 2 -> 3 */}
      <path d="M 190 94 L 164 94" stroke="var(--safe)" strokeWidth="2.5" />
      <polygon points="164,89 154,94 164,99" fill="var(--safe)" />

      {/* Step 3: Added token */}
      <rect x="26" y="60" width="124" height="68" rx="12" fill="var(--safe-soft)" stroke="var(--safe)" strokeWidth="2" />
      <text x="88" y="84" textAnchor="middle" fill="var(--safe)" fontSize="12" fontWeight="700">٣ · إضافة الرمز</text>
      <text x="88" y="110" textAnchor="middle" fill="var(--text)" fontSize="16" fontWeight="900">+ «مشمس»</text>

      {/* Loop arrow */}
      <path d="M 88 134 L 88 184 L 517 184 L 517 134" fill="none" stroke="var(--warn)" strokeWidth="2" strokeDasharray="5 4" />
      <polygon points="512,138 517,128 522,138" fill="var(--warn)" />
      <rect x="196" y="170" width="248" height="26" rx="13" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="320" y="187" textAnchor="middle" fill="var(--warn)" fontSize="11.5" fontWeight="800">
        تكرار الدورة: «و» ➔ «دافئ» رمزاً بعد رمز
      </text>

      {/* Final output */}
      <rect x="70" y="210" width="500" height="46" rx="12" fill="var(--safe-soft)" stroke="var(--safe)" strokeWidth="2" />
      <text x="320" y="238" textAnchor="middle" fill="var(--text)" fontSize="16" fontWeight="900">
        الناتج النهائي: «طقس اليوم مشمس ودافئ.»
      </text>
    </svg>
  );
}

export function FluencyVsTruthSvg({ className = 'w-full h-auto' }: { className?: string }) {
  return (
    <svg viewBox="0 0 640 230" className={className} role="img" aria-label="الفرق بين الطلاقة والصحة والهلوسة">
      <rect x="8" y="8" width="624" height="214" rx="18" fill="var(--surface-2)" stroke="var(--border)" strokeWidth="2" />
      <text x="320" y="36" textAnchor="middle" fill="var(--text)" fontSize="15.5" fontWeight="800">
        الهلوسة (Hallucination): الطلاقة لا تساوي الحقيقة
      </text>

      {/* Fluency Box */}
      <rect x="342" y="54" width="268" height="96" rx="14" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="2" />
      <text x="476" y="80" textAnchor="middle" fill="var(--warn)" fontSize="15" fontWeight="900">💬 الطلاقة (Fluency)</text>
      <text x="476" y="106" textAnchor="middle" fill="var(--text)" fontSize="12.5" fontWeight="700">أسلوب مرتب، لغة واضحة، وثقة عالية</text>
      <text x="476" y="130" textAnchor="middle" fill="var(--muted)" fontSize="11.5" fontWeight="600">قد يخفي أخطاء أو تواريخ مختلقة!</text>

      {/* Not equal symbol */}
      <circle cx="320" cy="102" r="20" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="2" />
      <text x="320" y="109" textAnchor="middle" fill="var(--danger)" fontSize="18" fontWeight="900">≠</text>

      {/* Truth Box */}
      <rect x="30" y="54" width="268" height="96" rx="14" fill="var(--safe-soft)" stroke="var(--safe)" strokeWidth="2" />
      <text x="164" y="80" textAnchor="middle" fill="var(--safe)" fontSize="15" fontWeight="900">✓ الصحة (Factuality)</text>
      <text x="164" y="106" textAnchor="middle" fill="var(--text)" fontSize="12.5" fontWeight="700">معلومات حقيقية مدعومة بمصادر موثوقة</text>
      <text x="164" y="130" textAnchor="middle" fill="var(--muted)" fontSize="11.5" fontWeight="600">تحتاج للتحقق من الحقائق (Fact-Checking)</text>

      {/* Bottom Rule */}
      <rect x="44" y="166" width="552" height="42" rx="12" fill="var(--surface)" stroke="var(--info)" strokeWidth="1.8" />
      <text x="320" y="192" textAnchor="middle" fill="var(--info)" fontSize="13.5" fontWeight="800">
        القاعدة الذهبية: راجع التواريخ والأسماء والأرقام بمصدر موثوق قبل الاعتماد أو النشر
      </text>
    </svg>
  );
}

export function LlmPillarsSvg({ className = 'w-full h-auto' }: { className?: string }) {
  return (
    <svg viewBox="0 0 640 245" className={className} role="img" aria-label="الجوانب الثلاثة لحجم نموذج اللغة الكبير">
      <rect x="8" y="8" width="624" height="229" rx="18" fill="var(--surface-2)" stroke="var(--border)" strokeWidth="2" />
      <text x="320" y="38" textAnchor="middle" fill="var(--text)" fontSize="16" fontWeight="800">
        الجوانب الثلاثة المترابطة لنموذج اللغة الكبير (LLM)
      </text>

      {/* Pillar 1 */}
      <rect x="424" y="58" width="186" height="122" rx="14" fill="var(--primary-soft)" stroke="var(--primary)" strokeWidth="2" />
      <text x="517" y="84" textAnchor="middle" fill="var(--primary)" fontSize="14.5" fontWeight="900">١ · عدد المعلمات</text>
      <text x="517" y="104" textAnchor="middle" fill="var(--primary)" fontSize="12" fontWeight="700">Parameters</text>
      <text x="517" y="130" textAnchor="middle" fill="var(--text)" fontSize="12" fontWeight="700">قيم أوزان وانحياز</text>
      <text x="517" y="150" textAnchor="middle" fill="var(--muted)" fontSize="11.5" fontWeight="600">بالمليارات تتعدل بالتدريب</text>

      {/* Pillar 2 */}
      <rect x="227" y="58" width="186" height="122" rx="14" fill="var(--info-soft)" stroke="var(--info)" strokeWidth="2" />
      <text x="320" y="84" textAnchor="middle" fill="var(--info)" fontSize="14.5" fontWeight="900">٢ · بيانات التدريب</text>
      <text x="320" y="104" textAnchor="middle" fill="var(--info)" fontSize="12" fontWeight="700">Training Tokens</text>
      <text x="320" y="130" textAnchor="middle" fill="var(--text)" fontSize="12" fontWeight="700">كتب، مقالات، برمجيات</text>
      <text x="320" y="150" textAnchor="middle" fill="var(--muted)" fontSize="11.5" fontWeight="600">تقاس بعدد الرموز Tokens</text>

      {/* Pillar 3 */}
      <rect x="30" y="58" width="186" height="122" rx="14" fill="var(--safe-soft)" stroke="var(--safe)" strokeWidth="2" />
      <text x="123" y="84" textAnchor="middle" fill="var(--safe)" fontSize="14.5" fontWeight="900">٣ · القدرة الحاسوبية</text>
      <text x="123" y="104" textAnchor="middle" fill="var(--safe)" fontSize="12" fontWeight="700">Compute (GPU / TPU)</text>
      <text x="123" y="130" textAnchor="middle" fill="var(--text)" fontSize="12" fontWeight="700">معالجات فائقة السرعة</text>
      <text x="123" y="150" textAnchor="middle" fill="var(--muted)" fontSize="11.5" fontWeight="600">لتنفيذ مليارات الحسابات</text>

      {/* Bottom Note */}
      <rect x="65" y="192" width="510" height="32" rx="10" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.5" />
      <text x="320" y="213" textAnchor="middle" fill="var(--text)" fontSize="12.5" fontWeight="800">
        ملحوظة: زيادة الحجم وحدها لا تعني دائماً أن النموذج أفضل في كل المهام
      </text>
    </svg>
  );
}

export function RlhfPipelineSvg({ className = 'w-full h-auto' }: { className?: string }) {
  return (
    <svg viewBox="0 0 640 220" className={className} role="img" aria-label="مراحل التعلم المعزز من خلال التغذية الراجعة البشرية RLHF">
      <rect x="8" y="8" width="624" height="204" rx="18" fill="var(--surface-2)" stroke="var(--border)" strokeWidth="2" />
      <text x="320" y="36" textAnchor="middle" fill="var(--text)" fontSize="15.5" fontWeight="800">
        مراحل عمل RLHF: من النص الخام إلى إجابة مفيدة ومهذبة
      </text>

      {/* Stage 1 */}
      <rect x="430" y="58" width="178" height="104" rx="14" fill="var(--info-soft)" stroke="var(--info)" strokeWidth="2" />
      <text x="519" y="84" textAnchor="middle" fill="var(--info)" fontSize="13.5" fontWeight="900">١ · التدريب الأولي</text>
      <text x="519" y="110" textAnchor="middle" fill="var(--text)" fontSize="12" fontWeight="700">يتعلم النموذج اللغة</text>
      <text x="519" y="130" textAnchor="middle" fill="var(--muted)" fontSize="11.5" fontWeight="600">من بيانات ضخمة جداً</text>

      <path d="M 426 110 L 404 110" stroke="var(--primary)" strokeWidth="2.5" />
      <polygon points="404,105 394,110 404,115" fill="var(--primary)" />

      {/* Stage 2 */}
      <rect x="214" y="58" width="178" height="104" rx="14" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="2" />
      <text x="303" y="84" textAnchor="middle" fill="var(--warn)" fontSize="13.5" fontWeight="900">٢ · التقييم البشري</text>
      <text x="303" y="110" textAnchor="middle" fill="var(--text)" fontSize="12" fontWeight="700">يقارن البشر بين الإجابات</text>
      <text x="303" y="130" textAnchor="middle" fill="var(--muted)" fontSize="11.5" fontWeight="600">ويختارون الأوضح والأنسب</text>

      <path d="M 210 110 L 188 110" stroke="var(--safe)" strokeWidth="2.5" />
      <polygon points="188,105 178,110 188,115" fill="var(--safe)" />

      {/* Stage 3 */}
      <rect x="32" y="58" width="144" height="104" rx="14" fill="var(--safe-soft)" stroke="var(--safe)" strokeWidth="2" />
      <text x="104" y="84" textAnchor="middle" fill="var(--safe)" fontSize="13.5" fontWeight="900">٣ · الضبط (RL)</text>
      <text x="104" y="110" textAnchor="middle" fill="var(--text)" fontSize="12" fontWeight="700">التقييم البشري = مكافأة</text>
      <text x="104" y="130" textAnchor="middle" fill="var(--muted)" fontSize="11.5" fontWeight="600">لتحسين اتباع التعليمات</text>

      <rect x="50" y="174" width="540" height="28" rx="9" fill="var(--surface)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="320" y="192" textAnchor="middle" fill="var(--danger)" fontSize="12" fontWeight="800">
        تنبيه: RLHF يحسّن الأسلوب والسلامة لكنه لا يضمن صحة كل معلومة بنسبة ١٠٠٪
      </text>
    </svg>
  );
}

export function MultimodalFlowSvg({ className = 'w-full h-auto' }: { className?: string }) {
  return (
    <svg viewBox="0 0 640 230" className={className} role="img" aria-label="الذكاء الاصطناعي متعدد الوسائط Multimodal AI">
      <rect x="8" y="8" width="624" height="214" rx="18" fill="var(--surface-2)" stroke="var(--border)" strokeWidth="2" />
      <text x="320" y="36" textAnchor="middle" fill="var(--text)" fontSize="15.5" fontWeight="800">
        الذكاء الاصطناعي متعدد الوسائط (Multimodal AI)
      </text>

      {/* Media Inputs */}
      {[
        { label: '📝 نص', y: 56, c: 'var(--info)', bg: 'var(--info-soft)' },
        { label: '🖼️ صورة', y: 95, c: 'var(--primary)', bg: 'var(--primary-soft)' },
        { label: '🎙️ صوت', y: 134, c: 'var(--safe)', bg: 'var(--safe-soft)' },
        { label: '🎬 فيديو', y: 173, c: 'var(--warn)', bg: 'var(--warn-soft)' },
      ].map((m) => (
        <g key={m.label}>
          <rect x="466" y={m.y} width="136" height="32" rx="10" fill={m.bg} stroke={m.c} strokeWidth="1.8" />
          <text x="534" y={m.y + 21} textAnchor="middle" fill="var(--text)" fontSize="13" fontWeight="800">{m.label}</text>
          <path d={`M 462 ${m.y + 16} L 414 128`} stroke="var(--muted)" strokeWidth="1.8" />
        </g>
      ))}

      {/* Numeric Representation Core */}
      <rect x="234" y="74" width="176" height="108" rx="16" fill="var(--surface)" stroke="var(--primary)" strokeWidth="2.5" />
      <text x="322" y="102" textAnchor="middle" fill="var(--primary)" fontSize="14" fontWeight="900">تمثيلات رقمية موحدة</text>
      <text x="322" y="126" textAnchor="middle" fill="var(--text)" fontSize="12" fontWeight="700">تحويل كل وسيط لأرقام</text>
      <text x="322" y="146" textAnchor="middle" fill="var(--text)" fontSize="12" fontWeight="700">وربط المعاني بينها</text>
      <text x="322" y="168" textAnchor="middle" fill="var(--muted)" fontSize="11" fontWeight="600">(نموذج واحد أو مكونات متكاملة)</text>

      {/* Arrow Core -> Outputs */}
      <path d="M 230 128 L 198 128" stroke="var(--safe)" strokeWidth="2.5" />
      <polygon points="198,123 188,128 198,133" fill="var(--safe)" />

      {/* Outputs */}
      <rect x="28" y="64" width="156" height="128" rx="14" fill="var(--safe-soft)" stroke="var(--safe)" strokeWidth="2" />
      <text x="106" y="88" textAnchor="middle" fill="var(--safe)" fontSize="13" fontWeight="900">أمثلة عملية</text>
      <text x="106" y="112" textAnchor="middle" fill="var(--text)" fontSize="11.5" fontWeight="700">🖼️ صورة ➔ وصف نصي</text>
      <text x="106" y="134" textAnchor="middle" fill="var(--text)" fontSize="11.5" fontWeight="700">🎙️ صوت ➔ نص مكتوب</text>
      <text x="106" y="156" textAnchor="middle" fill="var(--text)" fontSize="11.5" fontWeight="700">📝 نص ➔ توليد صورة</text>
      <text x="106" y="178" textAnchor="middle" fill="var(--text)" fontSize="11.5" fontWeight="700">🎬 تحليل لقطات الفيديو</text>
    </svg>
  );
}

export function Unit7BridgeSvg({ className = 'w-full h-auto' }: { className?: string }) {
  return (
    <svg viewBox="0 0 640 190" className={className} role="img" aria-label="الربط بين دروس الوحدة السابعة الثلاثة">
      <rect x="8" y="8" width="624" height="174" rx="18" fill="var(--surface-2)" stroke="var(--border)" strokeWidth="2" />
      <text x="320" y="36" textAnchor="middle" fill="var(--text)" fontSize="15.5" fontWeight="800">
        خريطة الوحدة السابعة: من التعلم الآلي إلى الذكاء الاصطناعي التوليدي
      </text>

      {/* 7-1 */}
      <rect x="434" y="56" width="176" height="106" rx="14" fill="var(--info-soft)" stroke="var(--info)" strokeWidth="2" />
      <text x="522" y="80" textAnchor="middle" fill="var(--info)" fontSize="13.5" fontWeight="900">الدرس ٧-١</text>
      <text x="522" y="104" textAnchor="middle" fill="var(--text)" fontSize="13" fontWeight="800">التعلم الآلي</text>
      <text x="522" y="128" textAnchor="middle" fill="var(--muted)" fontSize="11.5" fontWeight="600">تعلّم الأنماط من البيانات</text>
      <text x="522" y="146" textAnchor="middle" fill="var(--muted)" fontSize="11.5" fontWeight="600">للتنبؤ أو التصنيف</text>

      <path d="M 430 109 L 414 109" stroke="var(--primary)" strokeWidth="2.5" />
      <polygon points="414,104 404,109 414,114" fill="var(--primary)" />

      {/* 7-2 */}
      <rect x="226" y="56" width="176" height="106" rx="14" fill="var(--primary-soft)" stroke="var(--primary)" strokeWidth="2" />
      <text x="314" y="80" textAnchor="middle" fill="var(--primary)" fontSize="13.5" fontWeight="900">الدرس ٧-٢</text>
      <text x="314" y="104" textAnchor="middle" fill="var(--text)" fontSize="13" fontWeight="800">الشبكات العصبية</text>
      <text x="314" y="128" textAnchor="middle" fill="var(--muted)" fontSize="11.5" fontWeight="600">طبقات + أوزان + تدريب</text>
      <text x="314" y="146" textAnchor="middle" fill="var(--muted)" fontSize="11.5" fontWeight="600">وتعلم عميق</text>

      <path d="M 222 109 L 206 109" stroke="var(--safe)" strokeWidth="2.5" />
      <polygon points="206,104 196,109 206,114" fill="var(--safe)" />

      {/* 7-3 */}
      <rect x="24" y="56" width="170" height="106" rx="14" fill="var(--safe-soft)" stroke="var(--safe)" strokeWidth="2.2" />
      <text x="109" y="80" textAnchor="middle" fill="var(--safe)" fontSize="13.5" fontWeight="900">الدرس ٧-٣ (اليوم)</text>
      <text x="109" y="104" textAnchor="middle" fill="var(--text)" fontSize="12.5" fontWeight="800">نماذج اللغة الكبيرة</text>
      <text x="109" y="128" textAnchor="middle" fill="var(--muted)" fontSize="11.5" fontWeight="600">LLM · Tokens · RLHF</text>
      <text x="109" y="146" textAnchor="middle" fill="var(--muted)" fontSize="11.5" fontWeight="600">والذكاء التوليدي</text>
    </svg>
  );
}
