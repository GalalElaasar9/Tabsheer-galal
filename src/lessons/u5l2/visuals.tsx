// Custom SVG illustrations for Unit 5 · Lesson 2 — Data Cleaning & Transformation

/** 1. Dirty Data Table Highlights (خلية فاضية + قيمة شاذة + سجل مكرر) */
export const DirtyDataTableSvg = ({ size = 300 }: { size?: number }) => (
  <svg width={size} height={size * 0.72} viewBox="0 0 320 230" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="308" height="218" rx="14" fill="#0f172a" stroke="#f43f5e" strokeWidth="2" />
    <text x="160" y="25" fill="#fda4af" fontSize="10.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
      🔍 فحص جدول الـ 100 طالب: 3 مشاكل تمنع التحليل!
    </text>

    {/* Table Rows */}
    {[
      { y: 38, name: 'أحمد', val: '3', tag: 'سجل أصلي', c: '#64748b', bg: '#1e293b' },
      { y: 66, name: 'علي', val: 'فارغ ❌', tag: '1. قيمة مفقودة', c: '#f59e0b', bg: '#451a03' },
      { y: 94, name: 'سارة', val: '9999 ❌', tag: '2. قيمة شاذة جداً', c: '#ef4444', bg: '#450a0a' },
      { y: 122, name: 'منى', val: '3', tag: 'سجل سليم', c: '#22c55e', bg: '#052e16' },
      { y: 150, name: 'أحمد', val: '3 🔁', tag: '3. سجل مكرر!', c: '#a855f7', bg: '#3b0764' },
    ].map((r, i) => (
      <g key={i} transform={`translate(16, ${r.y})`}>
        <rect x="0" y="0" width="288" height="24" rx="6" fill={r.bg} stroke={r.c} strokeWidth="1.2" />
        <text x="250" y="16" fill="#f8fafc" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">{r.name}</text>
        <text x="160" y="16" fill="#fde68a" fontSize="8.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">{r.val}</text>
        <text x="64" y="16" fill={r.c} fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">{r.tag}</text>
      </g>
    ))}

    <rect x="16" y="184" width="288" height="30" rx="8" fill="#4c0519" stroke="#f43f5e" strokeWidth="1.2" />
    <text x="160" y="203" fill="#fecdd3" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">
      لو حسبنا المتوسط زي ما هو، النتيجة هتكون غير منطقية تماماً!
    </text>
  </svg>
);


/** 2. 4-Stage Data Journey + GIGO Rule */
export const DataJourneyGigoSvg = ({ size = 300 }: { size?: number }) => (
  <svg width={size} height={size * 0.72} viewBox="0 0 320 230" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="308" height="218" rx="14" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
    <text x="160" y="25" fill="#7dd3fc" fontSize="10.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
      🔄 الرحلة الكاملة للبيانات + قاعدة GIGO
    </text>

    {[
      { y: 36, t: '1. الجمع', sub: 'نجمع البيانات من مصادرها', c: '#38bdf8', bg: '#082f49' },
      { y: 74, t: '2. التنظيف', sub: 'نعالج الأخطاء والفقد والتكرار', c: '#22c55e', bg: '#052e16' },
      { y: 112, t: '3. التحويل', sub: 'نغير الصيغ والمقاييس وشكل الجداول', c: '#f59e0b', bg: '#451a03' },
      { y: 150, t: '4. التحليل', sub: 'نستخرج النتائج الدقيقة', c: '#a855f7', bg: '#2e1065' },
    ].map((s, idx) => (
      <g key={s.t}>
        <g transform={`translate(22, ${s.y})`}>
          <rect x="0" y="0" width="276" height="30" rx="8" fill={s.bg} stroke={s.c} strokeWidth="1.5" />
          <text x="215" y="19" fill={s.c} fontSize="9.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">{s.t}</text>
          <text x="95" y="19" fill="#e2e8f0" fontSize="8" textAnchor="middle" fontFamily="Cairo, sans-serif">{s.sub}</text>
        </g>
        {idx < 3 && (
          <path d={`M160 ${s.y + 31} V${s.y + 37}`} stroke={s.c} strokeWidth="2" strokeLinecap="round" />
        )}
      </g>
    ))}

    <rect x="16" y="188" width="288" height="28" rx="7" fill="#450a0a" stroke="#ef4444" strokeWidth="1.2" />
    <text x="160" y="206" fill="#fca5a5" fontSize="8.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
      ⚠️ مدخلات خاطئة = مخرجات خاطئة (Garbage In, Garbage Out)
    </text>
  </svg>
);


/** 3. Three Methods for Missing Values (الحذف / التعويض / وضع علامة) */
export const MissingValuesMethodsSvg = ({ size = 300 }: { size?: number }) => (
  <svg width={size} height={size * 0.72} viewBox="0 0 320 230" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="308" height="218" rx="14" fill="#0f172a" stroke="#f59e0b" strokeWidth="2" />
    <text x="160" y="25" fill="#fde68a" fontSize="10.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
      🧩 3 طرق للتعامل مع القيم المفقودة (Missing Values)
    </text>

    {[
      { y: 38, icon: '✂️', title: '1. الحذف (Deletion)', desc: 'إزالة السجل أو المتغير بشرط عدم إحداث تحيز', c: '#ef4444', bg: '#450a0a' },
      { y: 96, icon: '🧮', title: '2. التعويض (Imputation)', desc: 'وضع قيمة بديلة: المتوسط (Mean=13) أو الوسيط (Median=7)', c: '#22c55e', bg: '#052e16' },
      { y: 154, icon: '🚩', title: '3. وضع علامة (Flagging)', desc: 'تركها وإضافة عمود يوضح أنها مفقودة (لما يكون السبب مهماً)', c: '#38bdf8', bg: '#082f49' },
    ].map((m) => (
      <g key={m.title} transform={`translate(16, ${m.y})`}>
        <rect x="0" y="0" width="288" height="50" rx="10" fill={m.bg} stroke={m.c} strokeWidth="1.5" />
        <text x="266" y="30" fontSize="18" textAnchor="middle">{m.icon}</text>
        <text x="134" y="21" fill={m.c} fontSize="9.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">{m.title}</text>
        <text x="134" y="38" fill="#e2e8f0" fontSize="8" textAnchor="middle" fontFamily="Cairo, sans-serif">{m.desc}</text>
      </g>
    ))}
  </svg>
);


/** 4. Box Plot Outlier Diagram (مخطط الصندوق للقيم الشاذة) */
export const BoxPlotOutlierSvg = ({ size = 300 }: { size?: number }) => (
  <svg width={size} height={size * 0.72} viewBox="0 0 320 230" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="308" height="218" rx="14" fill="#0f172a" stroke="#ef4444" strokeWidth="2" />
    <text x="160" y="25" fill="#fca5a5" fontSize="10.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
      📊 اكتشاف القيم الشاذة باستخدام Box Plot
    </text>

    {/* Box Plot Drawing */}
    <g transform="translate(20, 36)">
      <rect x="0" y="0" width="280" height="132" rx="10" fill="#1e293b" stroke="#475569" strokeWidth="1.2" />
      {/* Whisker Line */}
      <line x1="140" y1="54" x2="140" y2="122" stroke="#94a3b8" strokeWidth="2" />
      {/* Box (Normal Range) */}
      <rect x="110" y="72" width="60" height="36" rx="4" fill="#334155" stroke="#38bdf8" strokeWidth="2" />
      {/* Median Line */}
      <line x1="110" y1="90" x2="170" y2="90" stroke="#4ade80" strokeWidth="2.5" />

      {/* Outlier Red Dot */}
      <circle cx="140" cy="24" r="6.5" fill="#ef4444" stroke="#fecaca" strokeWidth="2" />
      {/* Callouts */}
      <line x1="148" y1="24" x2="186" y2="24" stroke="#ef4444" strokeWidth="1.5" />
      <rect x="188" y="13" width="76" height="22" rx="6" fill="#450a0a" stroke="#ef4444" strokeWidth="1.2" />
      <text x="226" y="28" fill="#fca5a5" fontSize="8.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">Outlier (9999)</text>

      <line x1="170" y1="90" x2="196" y2="90" stroke="#4ade80" strokeWidth="1.5" />
      <rect x="198" y="79" width="66" height="22" rx="6" fill="#052e16" stroke="#22c55e" strokeWidth="1.2" />
      <text x="231" y="94" fill="#86efac" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">الوسيط Median</text>

      <line x1="110" y1="90" x2="86" y2="90" stroke="#38bdf8" strokeWidth="1.5" />
      <rect x="12" y="79" width="72" height="22" rx="6" fill="#082f49" stroke="#38bdf8" strokeWidth="1.2" />
      <text x="48" y="94" fill="#7dd3fc" fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">النطاق الطبيعي</text>
    </g>

    <rect x="16" y="178" width="288" height="36" rx="8" fill="#451a03" stroke="#f59e0b" strokeWidth="1.2" />
    <text x="160" y="194" fill="#fde68a" fontSize="8.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
      ⚠️ مش كل قيمة شاذة معناها خطأ! (10 ساعات حقيقية ≠ 9999 خطأ إدخال)
    </text>
    <text x="160" y="207" fill="#fcd34d" fontSize="7.5" textAnchor="middle" fontFamily="Cairo, sans-serif">
      نحدد السبب أولاً قبل التصحيح أو الحذف
    </text>
  </svg>
);


/** 5. Accidental Duplicate vs Valid Repeat (التكرار غير المقصود vs الحقيقي) */
export const DuplicateCheckSvg = ({ size = 280 }: { size?: number }) => (
  <svg width={size} height={size * 0.72} viewBox="0 0 300 216" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="288" height="204" rx="14" fill="#0f172a" stroke="#a855f7" strokeWidth="2" />
    <text x="150" y="25" fill="#e9d5ff" fontSize="10" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
      🔁 البيانات المكررة: هل نحذف أي سجلين متشابهين؟
    </text>

    {/* Left: Accidental Duplicate */}
    <g transform="translate(14, 38)">
      <rect x="0" y="0" width="130" height="130" rx="10" fill="#450a0a" stroke="#ef4444" strokeWidth="1.5" />
      <text x="65" y="18" fill="#fca5a5" fontSize="8.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">تكرار غير مقصود ❌</text>
      <rect x="10" y="28" width="110" height="24" rx="4" fill="#1e293b" />
      <text x="65" y="43" fill="#e2e8f0" fontSize="8" textAnchor="middle" fontFamily="Cairo, sans-serif">101 | أحمد | 90</text>
      <rect x="10" y="58" width="110" height="24" rx="4" fill="#1e293b" stroke="#ef4444" strokeWidth="1.2" />
      <text x="65" y="73" fill="#fca5a5" fontSize="8" textAnchor="middle" fontFamily="Cairo, sans-serif">101 | أحمد | 90</text>
      <text x="65" y="102" fill="#f87171" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">يُحسب مرتين خطأً</text>
      <text x="65" y="118" fill="#fecaca" fontSize="8" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">الحل: نحذف التكرار ✂️</text>
    </g>

    {/* Right: Valid Repeat */}
    <g transform="translate(156, 38)">
      <rect x="0" y="0" width="130" height="130" rx="10" fill="#052e16" stroke="#22c55e" strokeWidth="1.5" />
      <text x="65" y="18" fill="#86efac" fontSize="8.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">تكرار حقيقي مقصود ✅</text>
      <rect x="10" y="28" width="110" height="24" rx="4" fill="#1e293b" />
      <text x="65" y="43" fill="#e2e8f0" fontSize="7.5" textAnchor="middle" fontFamily="Cairo, sans-serif">شراء منتج — يوم الأحد</text>
      <rect x="10" y="58" width="110" height="24" rx="4" fill="#1e293b" stroke="#22c55e" strokeWidth="1.2" />
      <text x="65" y="73" fill="#86efac" fontSize="7.5" textAnchor="middle" fontFamily="Cairo, sans-serif">نفس المنتج — يوم الثلاثاء</text>
      <text x="65" y="102" fill="#4ade80" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">عمليتان حقيقيتان</text>
      <text x="65" y="118" fill="#dcfce7" fontSize="8" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">لا نحذفهما ✅</text>
    </g>

    <text x="150" y="192" fill="#d8b4fe" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">
      نتأكد أن التكرار غير مقصود قبل الحذف!
    </text>
  </svg>
);


/** 6. Type Conversion vs Format Standardization */
export const TypeVsFormatSvg = ({ size = 300 }: { size?: number }) => (
  <svg width={size} height={size * 0.72} viewBox="0 0 320 230" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="308" height="218" rx="14" fill="#0f172a" stroke="#06b6d4" strokeWidth="2" />
    <text x="160" y="25" fill="#67e8f9" fontSize="10.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
      🔄 تحويل النوع (Type) vs توحيد الصيغة (Format)
    </text>

    {/* Top: Type Conversion */}
    <g transform="translate(16, 38)">
      <rect x="0" y="0" width="288" height="72" rx="10" fill="#082f49" stroke="#38bdf8" strokeWidth="1.5" />
      <text x="144" y="18" fill="#7dd3fc" fontSize="9.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
        1. تحويل نوع البيانات (Data Type Conversion)
      </text>
      <rect x="34" y="28" width="90" height="26" rx="6" fill="#451a03" stroke="#f59e0b" strokeWidth="1.2" />
      <text x="79" y="45" fill="#fde68a" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace">&quot;123&quot; (String)</text>
      <path d="M134 41 H182 M176 36 L182 41 L176 46" stroke="#4ade80" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="192" y="28" width="76" height="26" rx="6" fill="#052e16" stroke="#22c55e" strokeWidth="1.2" />
      <text x="230" y="45" fill="#86efac" fontSize="9" fontWeight="black" textAnchor="middle" fontFamily="monospace">123 (Number)</text>
    </g>

    {/* Bottom: Format Standardization */}
    <g transform="translate(16, 120)">
      <rect x="0" y="0" width="288" height="92" rx="10" fill="#2e1065" stroke="#c084fc" strokeWidth="1.5" />
      <text x="144" y="18" fill="#e9d5ff" fontSize="9.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
        2. توحيد الصيغة وطريقة الكتابة (Standardization)
      </text>
      <text x="144" y="38" fill="#cbd5e1" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
        2026/4/1 · 01-04-2026 · Apr 01 2026  ➔  2026-04-01
      </text>
      <text x="144" y="58" fill="#f3e8ff" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">
        ذكر · M · Male  ➔  توحيدها في صيغة واحدة
      </text>
      <text x="144" y="78" fill="#67e8f9" fontSize="8" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
        تحويل النوع ≠ توحيد الصيغة (فرق مهم جداً!)
      </text>
    </g>
  </svg>
);


/** 7. Min-Max Scaling vs Standardization (Z-Score) */
export const MinMaxVsZScoreSvg = ({ size = 300 }: { size?: number }) => (
  <svg width={size} height={size * 0.72} viewBox="0 0 320 230" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="308" height="218" rx="14" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
    <text x="160" y="25" fill="#7dd3fc" fontSize="10.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
      📏 تحجيم البيانات: Min-Max vs التوحيد القياسي (Z-Score)
    </text>

    {/* Top: Min-Max */}
    <g transform="translate(16, 38)">
      <rect x="0" y="0" width="288" height="76" rx="10" fill="#082f49" stroke="#38bdf8" strokeWidth="1.5" />
      <text x="144" y="18" fill="#7dd3fc" fontSize="9.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
        1. التحويل الكمي (Min-Max): نطاق من 0 إلى 1
      </text>
      {/* Number line 0 to 1 */}
      <line x1="46" y1="42" x2="274" y2="42" stroke="#38bdf8" strokeWidth="2" />
      <circle cx="46" cy="42" r="5" fill="#0284c7" stroke="#fff" strokeWidth="1" />
      <text x="46" y="60" fill="#bae6fd" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="monospace">10 ➔ 0</text>
      <circle cx="160" cy="42" r="5" fill="#22c55e" stroke="#fff" strokeWidth="1" />
      <text x="160" y="60" fill="#86efac" fontSize="8.5" fontWeight="black" textAnchor="middle" fontFamily="monospace">20 ➔ 0.5</text>
      <circle cx="274" cy="42" r="5" fill="#0284c7" stroke="#fff" strokeWidth="1" />
      <text x="274" y="60" fill="#bae6fd" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="monospace">30 ➔ 1</text>
    </g>

    {/* Bottom: Standardization */}
    <g transform="translate(16, 124)">
      <rect x="0" y="0" width="288" height="90" rx="10" fill="#2e1065" stroke="#a855f7" strokeWidth="1.5" />
      <text x="144" y="18" fill="#e9d5ff" fontSize="9.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
        2. التوحيد القياسي (Standardization): المتوسط 0 والانحراف 1
      </text>
      {/* Bell-like curve */}
      <path d="M44 62 Q 95 62 120 40 Q 144 20 168 40 Q 193 62 244 62" stroke="#c084fc" strokeWidth="2" fill="none" />
      <line x1="144" y1="26" x2="144" y2="66" stroke="#fde047" strokeWidth="1.5" strokeDasharray="2 2" />
      <text x="144" y="78" fill="#fde68a" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">
        مثال: Z = (80 - 70) / 10 = 1 (أعلى من المتوسط بانحراف واحد)
      </text>
    </g>
  </svg>
);


/** 8. Pivot Table Transformation (صفوف طويلة -> جدول صفوف وأعمدة) */
export const PivotTransformSvg = ({ size = 300 }: { size?: number }) => (
  <svg width={size} height={size * 0.72} viewBox="0 0 320 230" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="308" height="218" rx="14" fill="#0f172a" stroke="#f59e0b" strokeWidth="2" />
    <text x="160" y="25" fill="#fde68a" fontSize="10.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
      🔄 التحويل المحوري (Pivot): تغيير شكل الجدول
    </text>

    {/* Left: Long Format */}
    <g transform="translate(14, 40)">
      <rect x="0" y="0" width="128" height="142" rx="10" fill="#1e293b" stroke="#64748b" strokeWidth="1.5" />
      <text x="64" y="18" fill="#cbd5e1" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">قبل (صفوف طويلة)</text>
      {[
        '1/4 | A | 100',
        '1/4 | B | 200',
        '2/4 | A | 150',
        '2/4 | B | 250',
      ].map((r, i) => (
        <g key={r}>
          <rect x="10" y={28 + i * 26} width="108" height="20" rx="4" fill="#0f172a" />
          <text x="64" y={42 + i * 26} fill="#e2e8f0" fontSize="8" textAnchor="middle" fontFamily="monospace">{r}</text>
        </g>
      ))}
    </g>

    <path d="M146 110 H168 M162 105 L168 110 L162 115" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" />

    {/* Right: Wide Pivot Format */}
    <g transform="translate(172, 40)">
      <rect x="0" y="0" width="134" height="142" rx="10" fill="#451a03" stroke="#f59e0b" strokeWidth="1.8" />
      <text x="67" y="18" fill="#fde68a" fontSize="8.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">بعد Pivot (منظم)</text>
      <rect x="8" y="30" width="118" height="22" rx="4" fill="#78350f" />
      <text x="67" y="45" fill="#fef3c7" fontSize="7.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">التاريخ | منتج A | منتج B</text>
      <rect x="8" y="58" width="118" height="24" rx="4" fill="#0f172a" />
      <text x="67" y="74" fill="#86efac" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="monospace">1/4  |  100  |  200</text>
      <rect x="8" y="88" width="118" height="24" rx="4" fill="#0f172a" />
      <text x="67" y="104" fill="#86efac" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="monospace">2/4  |  150  |  250</text>
    </g>

    <text x="160" y="206" fill="#fcd34d" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">
      البيانات نفسها لم تتغير، لكن طريقة عرضها أصبحت أوضح!
    </text>
  </svg>
);


/** 9. Join Two Tables on Common Key (الربط Join) */
export const JoinTablesSvg = ({ size = 280 }: { size?: number }) => (
  <svg width={size} height={size * 0.72} viewBox="0 0 300 216" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="288" height="204" rx="14" fill="#0f172a" stroke="#10b981" strokeWidth="2" />
    <text x="150" y="24" fill="#6ee7b7" fontSize="10" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
      🔗 الربط (Join): دمج جدولين بمفتاح مشترك
    </text>

    {/* Table 1 */}
    <g transform="translate(14, 34)">
      <rect x="0" y="0" width="126" height="72" rx="8" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.4" />
      <text x="63" y="16" fill="#7dd3fc" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">جدول 1: الطلاب</text>
      <text x="63" y="34" fill="#fde047" fontSize="8" textAnchor="middle" fontFamily="Cairo, sans-serif">101 | أحمد</text>
      <text x="63" y="52" fill="#e2e8f0" fontSize="8" textAnchor="middle" fontFamily="Cairo, sans-serif">102 | محمد</text>
    </g>

    {/* Plus / Key */}
    <text x="150" y="74" fill="#4ade80" fontSize="15" fontWeight="black" textAnchor="middle">+</text>

    {/* Table 2 */}
    <g transform="translate(160, 34)">
      <rect x="0" y="0" width="126" height="72" rx="8" fill="#1e293b" stroke="#a855f7" strokeWidth="1.4" />
      <text x="63" y="16" fill="#d8b4fe" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">جدول 2: الدرجات</text>
      <text x="63" y="34" fill="#fde047" fontSize="8" textAnchor="middle" fontFamily="Cairo, sans-serif">101 | 90</text>
      <text x="63" y="52" fill="#e2e8f0" fontSize="8" textAnchor="middle" fontFamily="Cairo, sans-serif">102 | 85</text>
    </g>

    <path d="M150 110 V124 M145 119 L150 124 L155 119" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" />

    {/* Merged Result */}
    <g transform="translate(24, 128)">
      <rect x="0" y="0" width="252" height="70" rx="8" fill="#052e16" stroke="#22c55e" strokeWidth="1.8" />
      <text x="126" y="16" fill="#86efac" fontSize="8.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">النتيجة المدمجة عبر «رقم الطالب»</text>
      <text x="126" y="36" fill="#dcfce7" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">101  |  أحمد  |  90</text>
      <text x="126" y="54" fill="#dcfce7" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">102  |  محمد  |  85</text>
    </g>
  </svg>
);


/** 10. Aggregation Summary (التجميع Aggregation) */
export const AggregationSumSvg = ({ size = 280 }: { size?: number }) => (
  <svg width={size} height={size * 0.72} viewBox="0 0 300 216" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="288" height="204" rx="14" fill="#0f172a" stroke="#a855f7" strokeWidth="2" />
    <text x="150" y="25" fill="#e9d5ff" fontSize="10" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
      ∑ التجميع (Aggregation): تلخيص البيانات
    </text>

    {/* 4 Days */}
    <g transform="translate(18, 38)">
      {[
        { x: 0, d: 'السبت', v: '100' },
        { x: 68, d: 'الأحد', v: '200' },
        { x: 136, d: 'الاثنين', v: '150' },
        { x: 204, d: 'الثلاثاء', v: '250' },
      ].map((day) => (
        <g key={day.d} transform={`translate(${day.x}, 0)`}>
          <rect x="0" y="0" width="60" height="48" rx="6" fill="#1e293b" stroke="#6366f1" strokeWidth="1.2" />
          <text x="30" y="18" fill="#cbd5e1" fontSize="8" textAnchor="middle" fontFamily="Cairo, sans-serif">{day.d}</text>
          <text x="30" y="36" fill="#7dd3fc" fontSize="10" fontWeight="black" textAnchor="middle" fontFamily="monospace">{day.v}</text>
        </g>
      ))}
    </g>

    <path d="M150 92 V106 M145 101 L150 106 L155 101" stroke="#c084fc" strokeWidth="2" strokeLinecap="round" />

    {/* Total Box */}
    <rect x="44" y="110" width="212" height="36" rx="8" fill="#3b0764" stroke="#c084fc" strokeWidth="1.8" />
    <text x="150" y="132" fill="#f3e8ff" fontSize="10" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
      إجمالي المبيعات = 700
    </text>

    {/* 5 Functions */}
    <text x="150" y="172" fill="#fde68a" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">
      العمليات: المجموع · المتوسط · العدد · أكبر قيمة · أقل قيمة
    </text>
  </svg>
);
