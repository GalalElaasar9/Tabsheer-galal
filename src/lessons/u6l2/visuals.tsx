// Custom SVG illustrations for Unit 6 · Lesson 2 — Regression Analysis & Evaluation

/** 1. Ice Cream Sales vs Temperature Regression Scatter Plot */
export const RegressionScatterSvg = ({ size = 300 }: { size?: number }) => (
  <svg width={size} height={size * 0.72} viewBox="0 0 320 230" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="308" height="218" rx="14" fill="#0f172a" stroke="#f59e0b" strokeWidth="2" />
    <text x="160" y="25" fill="#fde68a" fontSize="10.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
      🍦 تحليل الانحدار: درجة الحرارة (X) ➔ مبيعات الآيس كريم (Y)
    </text>

    {/* Axes */}
    <line x1="48" y1="176" x2="286" y2="176" stroke="#94a3b8" strokeWidth="2" />
    <line x1="48" y1="42" x2="48" y2="176" stroke="#94a3b8" strokeWidth="2" />
    <text x="167" y="194" fill="#7dd3fc" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">درجة الحرارة (°C) — المتغير التفسيري</text>
    <text x="26" y="110" fill="#86efac" fontSize="8" fontWeight="bold" textAnchor="middle" transform="rotate(-90 26 110)" fontFamily="Cairo, sans-serif">المبيعات (الاستجابة)</text>

    {/* Regression Line */}
    <line x1="60" y1="162" x2="274" y2="54" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />

    {/* Scatter Points */}
    {[
      [74, 152], [96, 146], [118, 126], [142, 124], [168, 102],
      [194, 96], [218, 86], [242, 74], [262, 60],
    ].map(([cx, cy], i) => (
      <circle key={i} cx={cx} cy={cy} r="4.5" fill="#38bdf8" stroke="#e0f2fe" strokeWidth="1" />
    ))}

    <text x="160" y="214" fill="#cbd5e1" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">
      نموذج رياضي يصف العلاقة المقدرة بين المتغيرات للتنبؤ
    </text>
  </svg>
);


/** 2. Simple Linear Regression: y = ax + b (Slope & Intercept) */
export const SimpleSlopeInterceptSvg = ({ size = 300 }: { size?: number }) => (
  <svg width={size} height={size * 0.72} viewBox="0 0 320 230" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="308" height="218" rx="14" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
    <text x="160" y="25" fill="#7dd3fc" fontSize="10.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
      📐 معادلة الخط: y = ax + b (الميل a ونقطة التقاطع b)
    </text>

    {/* Axes */}
    <line x1="56" y1="172" x2="280" y2="172" stroke="#94a3b8" strokeWidth="2" />
    <line x1="56" y1="42" x2="56" y2="172" stroke="#94a3b8" strokeWidth="2" />

    {/* Line starting at y-intercept (56, 140) */}
    <line x1="56" y1="140" x2="266" y2="56" stroke="#ef4444" strokeWidth="3" />
    {/* y-intercept highlight */}
    <circle cx="56" cy="140" r="5" fill="#fde047" />
    <text x="106" y="156" fill="#fde047" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">b = نقطة التقاطع (10)</text>

    {/* Slope Triangle */}
    <path d="M136 108 H196 V84" stroke="#22c55e" strokeWidth="2" strokeDasharray="3 2" fill="none" />
    <text x="166" y="122" fill="#86efac" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">زيادة x وحدة واحدة</text>
    <text x="234" y="98" fill="#4ade80" fontSize="8.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">الميل a = +5</text>

    <rect x="18" y="182" width="284" height="32" rx="8" fill="#082f49" stroke="#38bdf8" strokeWidth="1.2" />
    <text x="160" y="202" fill="#bae6fd" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">
      مثال: y = 5x + 10 عند x = 20 ➔ y = 5(20) + 10 = 110
    </text>
  </svg>
);


/** 3. Least Squares & Residual (Actual - Predicted = 110 - 100 = 10) */
export const LeastSquaresResidualSvg = ({ size = 300 }: { size?: number }) => (
  <svg width={size} height={size * 0.72} viewBox="0 0 320 230" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="308" height="218" rx="14" fill="#0f172a" stroke="#22c55e" strokeWidth="2" />
    <text x="160" y="25" fill="#86efac" fontSize="10.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
      📏 طريقة المربعات الصغرى والمتبقي (Residual)
    </text>

    <line x1="42" y1="166" x2="282" y2="166" stroke="#64748b" strokeWidth="2" />
    <line x1="42" y1="44" x2="42" y2="166" stroke="#64748b" strokeWidth="2" />

    {/* Regression line */}
    <line x1="56" y1="150" x2="268" y2="62" stroke="#38bdf8" strokeWidth="2.5" />

    {/* Actual point vs Predicted on line */}
    <circle cx="176" cy="64" r="6" fill="#ef4444" stroke="#fff" strokeWidth="1.5" />
    <circle cx="176" cy="100" r="5" fill="#38bdf8" stroke="#fff" strokeWidth="1" />
    {/* Residual Vertical Line */}
    <line x1="176" y1="70" x2="176" y2="95" stroke="#fde047" strokeWidth="2.5" strokeDasharray="3 2" />

    <text x="234" y="66" fill="#fca5a5" fontSize="8.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">الفعلية = 110</text>
    <text x="234" y="106" fill="#7dd3fc" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">المتوقعة = 100</text>
    <text x="122" y="84" fill="#fde047" fontSize="8.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">المتبقي = 10</text>

    <rect x="16" y="178" width="288" height="36" rx="8" fill="#052e16" stroke="#22c55e" strokeWidth="1.2" />
    <text x="160" y="194" fill="#86efac" fontSize="8.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
      المربعات الصغرى: تقليل مجموع مربعات المتبقيات لأصغر قيمة
    </text>
    <text x="160" y="207" fill="#dcfce7" fontSize="7.5" textAnchor="middle" fontFamily="Cairo, sans-serif">
      المتبقي = القيمة الفعلية - القيمة المتوقعة (110 - 100 = 10)
    </text>
  </svg>
);


/** 4. Three Evaluation Metrics (R², RMSE, MAE) */
export const EvalMetricsSvg = ({ size = 300 }: { size?: number }) => (
  <svg width={size} height={size * 0.72} viewBox="0 0 320 230" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="308" height="218" rx="14" fill="#0f172a" stroke="#a855f7" strokeWidth="2" />
    <text x="160" y="25" fill="#e9d5ff" fontSize="10.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
      📊 مؤشرات تقييم نموذج الانحدار (R² · RMSE · MAE)
    </text>

    {[
      { y: 38, title: '1. معامل التحديد (R² = 0.80)', desc: 'يفسر 80% من التباين · حتى 0.95 يحتاج مراجعة الأخطاء', c: '#22c55e', bg: '#052e16' },
      { y: 96, title: '2. RMSE (جذر متوسط مربعات الأخطاء)', desc: 'يعطي وزناً أكبر للأخطاء الكبيرة · الأصغر أفضل', c: '#38bdf8', bg: '#082f49' },
      { y: 154, title: '3. MAE (متوسط الخطأ المطلق = 3)', desc: 'متوسط الفروق المطلقة (2+5+2)/3 = 3 · الأصغر أفضل', c: '#f59e0b', bg: '#451a03' },
    ].map((m) => (
      <g key={m.title} transform={`translate(16, ${m.y})`}>
        <rect x="0" y="0" width="288" height="50" rx="10" fill={m.bg} stroke={m.c} strokeWidth="1.5" />
        <text x="144" y="20" fill={m.c} fontSize="9.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">{m.title}</text>
        <text x="144" y="38" fill="#e2e8f0" fontSize="8" textAnchor="middle" fontFamily="Cairo, sans-serif">{m.desc}</text>
      </g>
    ))}
  </svg>
);


/** 5. Correlation vs Causation Triangle (Summer Heat -> Ice Cream & Swimming Accidents) */
export const CorrelationCausationSvg = ({ size = 300 }: { size?: number }) => (
  <svg width={size} height={size * 0.72} viewBox="0 0 320 230" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="308" height="218" rx="14" fill="#0f172a" stroke="#ef4444" strokeWidth="2" />
    <text x="160" y="25" fill="#fca5a5" fontSize="10.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
      ☀️ الارتباط (Correlation) لا يعني السببية (Causation)!
    </text>

    {/* Top Node: Summer Heat */}
    <rect x="92" y="38" width="136" height="38" rx="10" fill="#451a03" stroke="#f59e0b" strokeWidth="2" />
    <text x="160" y="55" fill="#fde68a" fontSize="9" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">☀️ حرارة الصيف (عامل ثالث)</text>
    <text x="160" y="69" fill="#fcd34d" fontSize="7.5" textAnchor="middle" fontFamily="Cairo, sans-serif">السبب الحقيقي المشترك</text>

    {/* Causation Arrows */}
    <path d="M126 78 L80 116" stroke="#22c55e" strokeWidth="2.5" />
    <path d="M194 78 L240 116" stroke="#22c55e" strokeWidth="2.5" />
    <text x="88" y="96" fill="#86efac" fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">يسبب</text>
    <text x="232" y="96" fill="#86efac" fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">يسبب</text>

    {/* Bottom Left: Ice Cream */}
    <rect x="18" y="120" width="116" height="44" rx="10" fill="#082f49" stroke="#38bdf8" strokeWidth="1.5" />
    <text x="76" y="140" fill="#7dd3fc" fontSize="9" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">🍦 مبيعات الآيس كريم</text>
    <text x="76" y="154" fill="#bae6fd" fontSize="7.5" textAnchor="middle" fontFamily="Cairo, sans-serif">تزيد في الصيف</text>

    {/* Bottom Right: Swimming Accidents */}
    <rect x="186" y="120" width="116" height="44" rx="10" fill="#450a0a" stroke="#ef4444" strokeWidth="1.5" />
    <text x="244" y="140" fill="#fca5a5" fontSize="9" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">🏊 حوادث السباحة</text>
    <text x="244" y="154" fill="#fecaca" fontSize="7.5" textAnchor="middle" fontFamily="Cairo, sans-serif">تزيد في الصيف</text>

    {/* Correlation Dashed Line */}
    <line x1="136" y1="142" x2="184" y2="142" stroke="#f59e0b" strokeWidth="2" strokeDasharray="3 2" />
    <text x="160" y="135" fill="#fde68a" fontSize="7.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">ارتباط فقط</text>

    <rect x="16" y="176" width="288" height="36" rx="8" fill="#1e293b" stroke="#64748b" strokeWidth="1.2" />
    <text x="160" y="198" fill="#f8fafc" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">
      الآيس كريم لا يسبب حوادث السباحة؛ العامل المشترك هو حرارة الصيف!
    </text>
  </svg>
);
