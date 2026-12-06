// Custom SVG illustrations for Unit 6 · Lesson 1 — Statistical Inference

/** 1. Unit 5 to Unit 6 Data Journey */
export const Unit6RoadmapSvg = ({ size = 280 }: { size?: number }) => (
  <svg width={size} height={size * 0.72} viewBox="0 0 300 216" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="288" height="204" rx="14" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
    <text x="150" y="24" fill="#7dd3fc" fontSize="10" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
      🗺️ رحلة البيانات من البداية للنهاية
    </text>

    {[
      { y: 34, t: 'الوحدة الخامسة: جمع البيانات وتنظيفها وتجهيزها', c: '#64748b', bg: '#1e293b' },
      { y: 76, t: 'الدرس 6-1: الاستدلال الإحصائي (نحن هنا 🎯)', c: '#22c55e', bg: '#052e16' },
      { y: 118, t: 'الدرس 6-2: تحليل الانحدار والتنبؤ', c: '#f59e0b', bg: '#451a03' },
      { y: 160, t: 'الدرس 6-3: تصور البيانات والتواصل', c: '#a855f7', bg: '#2e1065' },
    ].map((s, idx) => (
      <g key={s.t}>
        <g transform={`translate(18, ${s.y})`}>
          <rect x="0" y="0" width="264" height="32" rx="8" fill={s.bg} stroke={s.c} strokeWidth="1.5" />
          <text x="132" y="20" fill="#f8fafc" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">{s.t}</text>
        </g>
        {idx < 3 && <path d={`M150 ${s.y + 33} V${s.y + 41}`} stroke={s.c} strokeWidth="2" strokeLinecap="round" />}
      </g>
    ))}
  </svg>
);


/** 2. Population (1000) -> Sample (100) -> Statistical Inference */
export const PopulationSampleInferenceSvg = ({ size = 300 }: { size?: number }) => (
  <svg width={size} height={size * 0.72} viewBox="0 0 320 230" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="308" height="218" rx="14" fill="#0f172a" stroke="#10b981" strokeWidth="2" />
    <text x="160" y="25" fill="#6ee7b7" fontSize="10.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
      🎯 الاستدلال الإحصائي: من العينة (100) إلى المجتمع (1000)
    </text>

    {/* Left: Population 1000 */}
    <g transform="translate(16, 40)">
      <rect x="0" y="0" width="126" height="126" rx="10" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.5" />
      <text x="63" y="18" fill="#7dd3fc" fontSize="9" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">المجتمع الإحصائي (1000)</text>
      {[28, 46, 64, 82, 100].map((cx) =>
        [34, 50, 66, 82].map((cy) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="4" fill={cx === 46 && cy === 50 ? '#22c55e' : cx === 82 && cy === 66 ? '#22c55e' : '#3b82f6'} />
        ))
      )}
      <text x="63" y="110" fill="#cbd5e1" fontSize="8" textAnchor="middle" fontFamily="Cairo, sans-serif">كل طلاب المدرسة</text>
    </g>

    {/* Top Arrow: Sample */}
    <path d="M144 82 H174 M168 77 L174 82 L168 87" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" />
    <text x="159" y="72" fill="#86efac" fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">عينة</text>

    {/* Bottom Arrow: Inference */}
    <path d="M174 128 H144 M150 123 L144 128 L150 133" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" />
    <text x="159" y="145" fill="#fde68a" fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">استدلال</text>

    {/* Right: Sample 100 */}
    <g transform="translate(178, 40)">
      <rect x="0" y="0" width="126" height="126" rx="10" fill="#052e16" stroke="#22c55e" strokeWidth="2" />
      <text x="63" y="18" fill="#86efac" fontSize="9" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">العينة (100 طالب)</text>
      <circle cx="42" cy="50" r="6" fill="#22c55e" stroke="#fff" strokeWidth="1" />
      <circle cx="64" cy="50" r="6" fill="#22c55e" stroke="#fff" strokeWidth="1" />
      <circle cx="86" cy="50" r="6" fill="#22c55e" stroke="#fff" strokeWidth="1" />
      <circle cx="53" cy="72" r="6" fill="#22c55e" stroke="#fff" strokeWidth="1" />
      <circle cx="75" cy="72" r="6" fill="#22c55e" stroke="#fff" strokeWidth="1" />
      <text x="63" y="102" fill="#4ade80" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">متوسط العينة = 4 ساعات</text>
      <text x="63" y="116" fill="#dcfce7" fontSize="7.5" textAnchor="middle" fontFamily="Cairo, sans-serif">تقدير متوسط المجتمع</text>
    </g>

    <rect x="16" y="176" width="288" height="36" rx="8" fill="#451a03" stroke="#f59e0b" strokeWidth="1.2" />
    <text x="160" y="192" fill="#fde68a" fontSize="8.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
      الاستدلال الإحصائي: استخدام العينة للاستنتاج عن المجتمع
    </text>
    <text x="160" y="205" fill="#fcd34d" fontSize="7.5" textAnchor="middle" fontFamily="Cairo, sans-serif">
      مع مراعاة عدم اليقين وشروط تصميم الدراسة
    </text>
  </svg>
);


/** 3. Point Estimation (80) vs Interval Estimation (78 to 82) */
export const PointVsIntervalSvg = ({ size = 300 }: { size?: number }) => (
  <svg width={size} height={size * 0.72} viewBox="0 0 320 230" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="308" height="218" rx="14" fill="#0f172a" stroke="#f59e0b" strokeWidth="2" />
    <text x="160" y="25" fill="#fde68a" fontSize="10.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
      🎯 التقدير النقطي (80) vs التقدير الفاصل (78 إلى 82)
    </text>

    {/* Top: Point Estimation */}
    <g transform="translate(16, 40)">
      <rect x="0" y="0" width="288" height="76" rx="10" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.5" />
      <text x="144" y="18" fill="#7dd3fc" fontSize="9.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
        1. التقدير النقطي (Point Estimation): قيمة واحدة فقط
      </text>
      <line x1="40" y1="46" x2="248" y2="46" stroke="#64748b" strokeWidth="2" />
      <circle cx="144" cy="46" r="7" fill="#38bdf8" stroke="#fff" strokeWidth="1.5" />
      <text x="144" y="66" fill="#bae6fd" fontSize="9" fontWeight="black" textAnchor="middle" fontFamily="monospace">80</text>
    </g>

    {/* Bottom: Interval Estimation */}
    <g transform="translate(16, 126)">
      <rect x="0" y="0" width="288" height="88" rx="10" fill="#052e16" stroke="#22c55e" strokeWidth="1.8" />
      <text x="144" y="18" fill="#86efac" fontSize="9.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
        2. التقدير الفاصل (Interval Estimation): مدى من القيم
      </text>
      <line x1="40" y1="46" x2="248" y2="46" stroke="#64748b" strokeWidth="3" />
      {/* Highlighted Interval 78..82 */}
      <line x1="94" y1="46" x2="194" y2="46" stroke="#22c55e" strokeWidth="7" strokeLinecap="round" />
      <circle cx="144" cy="46" r="5" fill="#fde047" />
      <text x="94" y="66" fill="#86efac" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace">78</text>
      <text x="144" y="66" fill="#fde047" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace">80</text>
      <text x="194" y="66" fill="#86efac" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace">82</text>
      <text x="144" y="81" fill="#dcfce7" fontSize="7.5" textAnchor="middle" fontFamily="Cairo, sans-serif">
        أفضل في إظهار مدى عدم اليقين
      </text>
    </g>
  </svg>
);


/** 4. 95% Confidence Intervals Diagram (95 out of 100 hit true μ) */
export const ConfidenceIntervals95Svg = ({ size = 300 }: { size?: number }) => (
  <svg width={size} height={size * 0.72} viewBox="0 0 320 230" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="308" height="218" rx="14" fill="#0f172a" stroke="#a855f7" strokeWidth="2" />
    <text x="160" y="25" fill="#e9d5ff" fontSize="10" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
      📊 مستوى الثقة 95%: حوالي 95 فترة من 100 تحتوي على μ
    </text>

    {/* Bell Curve */}
    <path d="M56 76 Q 112 76 136 48 Q 160 28 184 48 Q 208 76 264 76" stroke="#38bdf8" strokeWidth="2.5" fill="#0284c7" fillOpacity="0.2" />
    {/* True Mean μ Vertical Line */}
    <line x1="160" y1="32" x2="160" y2="182" stroke="#fde047" strokeWidth="2" strokeDasharray="3 2" />
    <text x="160" y="92" fill="#fde047" fontSize="10" fontWeight="black" textAnchor="middle" fontFamily="monospace">μ</text>

    {/* Sample Confidence Intervals */}
    {[
      { y: 106, x1: 120, x2: 192, cx: 156, hit: true },
      { y: 122, x1: 132, x2: 204, cx: 168, hit: true },
      { y: 138, x1: 190, x2: 258, cx: 224, hit: false }, // Missed μ!
      { y: 154, x1: 112, x2: 184, cx: 148, hit: true },
      { y: 170, x1: 126, x2: 198, cx: 162, hit: true },
    ].map((bar, i) => (
      <g key={i}>
        <line x1={bar.x1} y1={bar.y} x2={bar.x2} y2={bar.y} stroke={bar.hit ? '#22c55e' : '#ef4444'} strokeWidth="2.5" strokeLinecap="round" />
        <circle cx={bar.cx} cy={bar.y} r="3.5" fill={bar.hit ? '#4ade80' : '#f87171'} />
      </g>
    ))}

    <rect x="16" y="188" width="288" height="28" rx="7" fill="#2e1065" stroke="#a855f7" strokeWidth="1.2" />
    <text x="160" y="206" fill="#f3e8ff" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">
      يصف نجاح الطريقة عند تكرار التجربة · زيادة الثقة (99%) تجعل الفترة أوسع
    </text>
  </svg>
);


/** 5. Hypothesis Testing (H0 Null vs H1 Alternative) */
export const HypothesisH0H1Svg = ({ size = 300 }: { size?: number }) => (
  <svg width={size} height={size * 0.72} viewBox="0 0 320 230" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="308" height="218" rx="14" fill="#0f172a" stroke="#6366f1" strokeWidth="2" />
    <text x="160" y="25" fill="#c7d2fe" fontSize="10.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
      ⚖️ اختبار الفرضيات: فرضية العدم (H0) vs البديلة (H1)
    </text>

    {/* H0 */}
    <g transform="translate(16, 40)">
      <rect x="0" y="0" width="288" height="62" rx="10" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.8" />
      <text x="242" y="24" fill="#7dd3fc" fontSize="11" fontWeight="black" textAnchor="middle" fontFamily="monospace">H0</text>
      <text x="120" y="22" fill="#7dd3fc" fontSize="9.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">فرضية العدم (نبدأ منها)</text>
      <text x="144" y="44" fill="#e2e8f0" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">
        لا يوجد فرق / لا توجد علاقة / لا يوجد تأثير
      </text>
    </g>

    <path d="M160 106 V120 M155 115 L160 120 L165 115" stroke="#fbbf24" strokeWidth="2" strokeLinecap="round" />

    {/* H1 */}
    <g transform="translate(16, 124)">
      <rect x="0" y="0" width="288" height="62" rx="10" fill="#052e16" stroke="#22c55e" strokeWidth="1.8" />
      <text x="242" y="24" fill="#86efac" fontSize="11" fontWeight="black" textAnchor="middle" fontFamily="monospace">H1</text>
      <text x="120" y="22" fill="#86efac" fontSize="9.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">الفرضية البديلة (الفرق المكتشف)</text>
      <text x="144" y="44" fill="#dcfce7" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">
        الطريقة الجديدة تحقق متوسط درجات أعلى من القديمة
      </text>
    </g>

    <text x="160" y="206" fill="#fde68a" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">
      إذا كان الدليل الإحصائي كافياً ➔ نرفض H0 وندعم الفرضية البديلة H1
    </text>
  </svg>
);


/** 6. P-value vs Alpha (α) Decision Rule */
export const PValueAlphaDecisionSvg = ({ size = 300 }: { size?: number }) => (
  <svg width={size} height={size * 0.72} viewBox="0 0 320 230" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="308" height="218" rx="14" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
    <text x="160" y="25" fill="#7dd3fc" fontSize="10.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
      ⚖️ قاعدة القرار: مقارنة P-value مع مستوى الدلالة (α)
    </text>

    {/* Case 1: P <= alpha */}
    <g transform="translate(16, 40)">
      <rect x="0" y="0" width="288" height="68" rx="10" fill="#052e16" stroke="#22c55e" strokeWidth="1.8" />
      <text x="236" y="24" fill="#86efac" fontSize="11" fontWeight="black" textAnchor="middle" fontFamily="monospace">P ≤ α</text>
      <text x="108" y="24" fill="#4ade80" fontSize="9.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">نرفض فرضية العدم (H0) ✅</text>
      <text x="144" y="48" fill="#dcfce7" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">
        مثال: P = 0.02 أصغر من α = 0.05 ➔ نتيجة ذات دلالة إحصائية
      </text>
    </g>

    {/* Case 2: P > alpha */}
    <g transform="translate(16, 118)">
      <rect x="0" y="0" width="288" height="68" rx="10" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.5" />
      <text x="236" y="24" fill="#fde68a" fontSize="11" fontWeight="black" textAnchor="middle" fontFamily="monospace">P &gt; α</text>
      <text x="108" y="24" fill="#fbbf24" fontSize="9.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">لا نرفض فرضية العدم (H0)</text>
      <text x="144" y="48" fill="#cbd5e1" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">
        ⚠️ نقول «لا نرفض H0» ولا نقول «أثبتنا أن H0 صحيحة»
      </text>
    </g>

    <text x="160" y="208" fill="#bae6fd" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">
      كلما صغرت P-value كانت النتيجة أقل توافقاً مع فرضية العدم
    </text>
  </svg>
);


/** 7. Type I vs Type II Errors (Fire Alarm Analogy) */
export const Type1VsType2FireAlarmSvg = ({ size = 300 }: { size?: number }) => (
  <svg width={size} height={size * 0.72} viewBox="0 0 320 230" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="308" height="218" rx="14" fill="#0f172a" stroke="#ef4444" strokeWidth="2" />
    <text x="160" y="25" fill="#fca5a5" fontSize="10.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
      🚨 أخطاء اختبار الفرضيات (مثال جهاز إنذار الحريق)
    </text>

    {/* Left: Type I Error */}
    <g transform="translate(14, 40)">
      <rect x="0" y="0" width="138" height="134" rx="10" fill="#450a0a" stroke="#ef4444" strokeWidth="1.8" />
      <text x="69" y="20" fill="#fca5a5" fontSize="9.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">خطأ النوع الأول (Type I)</text>
      <text x="69" y="44" fontSize="22" textAnchor="middle">📢</text>
      <text x="69" y="66" fill="#fecaca" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">رفض H0 وهي صحيحة</text>
      <text x="69" y="84" fill="#fde047" fontSize="8" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">اكتشاف تأثير غير موجود</text>
      <text x="69" y="108" fill="#e2e8f0" fontSize="7.5" textAnchor="middle" fontFamily="Cairo, sans-serif">إنذار حريق رغم عدم</text>
      <text x="69" y="120" fill="#e2e8f0" fontSize="7.5" textAnchor="middle" fontFamily="Cairo, sans-serif">وجود حريق!</text>
    </g>

    {/* Right: Type II Error */}
    <g transform="translate(168, 40)">
      <rect x="0" y="0" width="138" height="134" rx="10" fill="#451a03" stroke="#f59e0b" strokeWidth="1.8" />
      <text x="69" y="20" fill="#fde68a" fontSize="9.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">خطأ النوع الثاني (Type II)</text>
      <text x="69" y="44" fontSize="22" textAnchor="middle">🔥</text>
      <text x="69" y="66" fill="#fef3c7" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">عدم رفض H0 وهي خاطئة</text>
      <text x="69" y="84" fill="#fb923c" fontSize="8" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">عدم اكتشاف تأثير موجود</text>
      <text x="69" y="108" fill="#e2e8f0" fontSize="7.5" textAnchor="middle" fontFamily="Cairo, sans-serif">حصل حريق فعلاً لكن</text>
      <text x="69" y="120" fill="#e2e8f0" fontSize="7.5" textAnchor="middle" fontFamily="Cairo, sans-serif">الجهاز لم يكتشفه!</text>
    </g>

    <rect x="16" y="182" width="288" height="32" rx="8" fill="#1e293b" stroke="#64748b" strokeWidth="1.2" />
    <text x="160" y="202" fill="#cbd5e1" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">
      علاقة مفاضلة: تقليل أحدهما قد يزيد احتمال الآخر عند ثبات العوامل
    </text>
  </svg>
);


/** 8. Statistical Tests Selector (t-test vs Chi-square) */
export const TestsSelectorSvg = ({ size = 280 }: { size?: number }) => (
  <svg width={size} height={size * 0.72} viewBox="0 0 300 216" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="288" height="204" rx="14" fill="#0f172a" stroke="#10b981" strokeWidth="2" />
    <text x="150" y="25" fill="#6ee7b7" fontSize="10" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
      🧪 اختيار الاختبار الإحصائي المناسب
    </text>

    <g transform="translate(16, 40)">
      <rect x="0" y="0" width="268" height="72" rx="10" fill="#082f49" stroke="#38bdf8" strokeWidth="1.5" />
      <text x="134" y="20" fill="#7dd3fc" fontSize="10" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">اختبار t (t-test) ➔ مقارنة متوسطات</text>
      <text x="134" y="40" fill="#e0f2fe" fontSize="8" textAnchor="middle" fontFamily="Cairo, sans-serif">هل متوسط درجات الطريقة الجديدة يختلف عن القديمة؟</text>
      <text x="134" y="56" fill="#38bdf8" fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">بيانات رقمية / مقارنة متوسطين</text>
    </g>

    <g transform="translate(16, 122)">
      <rect x="0" y="0" width="268" height="72" rx="10" fill="#2e1065" stroke="#a855f7" strokeWidth="1.5" />
      <text x="134" y="20" fill="#e9d5ff" fontSize="10" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">اختبار مربع كاي (Chi-square) ➔ متغيرات فئوية</text>
      <text x="134" y="40" fill="#f3e8ff" fontSize="8" textAnchor="middle" fontFamily="Cairo, sans-serif">هل توجد علاقة بين الصف الدراسي ونوع الأنشطة المفضلة؟</text>
      <text x="134" y="56" fill="#c084fc" fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">فحص علاقة بين متغيرين فئويين</text>
    </g>
  </svg>
);


/** 9. Statistical Significance vs Practical Significance */
export const StatVsPracticalSvg = ({ size = 280 }: { size?: number }) => (
  <svg width={size} height={size * 0.72} viewBox="0 0 300 216" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="288" height="204" rx="14" fill="#0f172a" stroke="#f59e0b" strokeWidth="2" />
    <text x="150" y="25" fill="#fde68a" fontSize="10" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
      💡 الدلالة الإحصائية vs الأهمية العملية
    </text>

    <g transform="translate(16, 40)">
      <rect x="0" y="0" width="268" height="58" rx="8" fill="#052e16" stroke="#22c55e" strokeWidth="1.5" />
      <text x="134" y="20" fill="#86efac" fontSize="9.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">الدلالة الإحصائية (Statistical Significance)</text>
      <text x="134" y="40" fill="#dcfce7" fontSize="8" textAnchor="middle" fontFamily="Cairo, sans-serif">القيمة الاحتمالية وصلت للحد المطلوب (تقييم الدليل ضد H0)</text>
    </g>

    <g transform="translate(16, 108)">
      <rect x="0" y="0" width="268" height="58" rx="8" fill="#451a03" stroke="#f59e0b" strokeWidth="1.5" />
      <text x="134" y="20" fill="#fde68a" fontSize="9.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">الأهمية العملية (Practical Significance)</text>
      <text x="134" y="40" fill="#fef3c7" fontSize="8" textAnchor="middle" fontFamily="Cairo, sans-serif">هل حجم التأثير مفيد واقعياً ويستحق تكلفة القرار أم لا؟</text>
    </g>

    <text x="150" y="192" fill="#fca5a5" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">
      زيادة الضغط 0.05% ذات دلالة إحصائية قد لا تستحق تكلفة تغيير التصميم!
    </text>
  </svg>
);
