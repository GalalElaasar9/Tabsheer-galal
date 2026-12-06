// Custom SVG illustrations for Unit 5 · Lesson 3 — Open Data & APIs

/** 1. Open Data vs Free Data (البيانات المفتوحة = متاحة + شروط/تراخيص إعادة استخدام وتوزيع) */
export const OpenDataLicenseSvg = ({ size = 300 }: { size?: number }) => (
  <svg width={size} height={size * 0.72} viewBox="0 0 320 230" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="308" height="218" rx="14" fill="#0f172a" stroke="#10b981" strokeWidth="2" />
    <text x="160" y="25" fill="#6ee7b7" fontSize="10.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
      🔓 البيانات المفتوحة (Open Data) ≠ مجرد مجانية!
    </text>

    {/* Left: Open Data */}
    <g transform="translate(16, 40)">
      <rect x="0" y="0" width="136" height="132" rx="10" fill="#052e16" stroke="#22c55e" strokeWidth="2" />
      <text x="68" y="22" fontSize="20" textAnchor="middle">🔓</text>
      <text x="68" y="42" fill="#86efac" fontSize="9.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">بيانات مفتوحة ✅</text>
      <text x="68" y="64" fill="#dcfce7" fontSize="8" textAnchor="middle" fontFamily="Cairo, sans-serif">• متاحة للعموم</text>
      <text x="68" y="82" fill="#dcfce7" fontSize="8" textAnchor="middle" fontFamily="Cairo, sans-serif">• ترخيص يسمح بالوصول</text>
      <text x="68" y="100" fill="#4ade80" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">• إعادة الاستخدام والتوزيع</text>
    </g>

    {/* Right: Free without License */}
    <g transform="translate(168, 40)">
      <rect x="0" y="0" width="136" height="132" rx="10" fill="#450a0a" stroke="#ef4444" strokeWidth="1.5" />
      <text x="68" y="22" fontSize="20" textAnchor="middle">🔒</text>
      <text x="68" y="42" fill="#fca5a5" fontSize="9.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">مجانية بدون ترخيص ❌</text>
      <text x="68" y="64" fill="#fecaca" fontSize="8" textAnchor="middle" fontFamily="Cairo, sans-serif">• يمكن قراءتها مجاناً</text>
      <text x="68" y="82" fill="#fecaca" fontSize="8" textAnchor="middle" fontFamily="Cairo, sans-serif">• بدون شروط إعادة استخدام</text>
      <text x="68" y="100" fill="#f87171" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">لا تُعتبر بيانات مفتوحة!</text>
    </g>

    <rect x="16" y="182" width="288" height="32" rx="8" fill="#082f49" stroke="#38bdf8" strokeWidth="1.2" />
    <text x="160" y="202" fill="#bae6fd" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">
      الشرط الأساسي: شروط أو تراخيص واضحة تسمح بإعادة الاستخدام والتوزيع
    </text>
  </svg>
);


/** 2. Three Major Open Data Platforms (World Bank, UN Data, Kaggle) */
export const OpenDataSourcesSvg = ({ size = 300 }: { size?: number }) => (
  <svg width={size} height={size * 0.72} viewBox="0 0 320 230" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="308" height="218" rx="14" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
    <text x="160" y="25" fill="#7dd3fc" fontSize="10.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
      🌐 أشهر 3 منصات للبيانات المفتوحة
    </text>

    {[
      { y: 38, icon: '🏛️', name: 'World Bank Open Data', desc: 'إحصائيات الاقتصاد والسكان والتعليم والصحة (البنك الدولي)', c: '#38bdf8', bg: '#082f49' },
      { y: 96, icon: '🇺🇳', name: 'UN Data', desc: 'إحصائيات دولية من الأمم المتحدة والوكالات التابعة لها', c: '#22c55e', bg: '#052e16' },
      { y: 154, icon: '📊', name: 'Kaggle', desc: 'مجموعات بيانات متنوعة ومسابقات تحليل البيانات و ML', c: '#a855f7', bg: '#2e1065' },
    ].map((src) => (
      <g key={src.name} transform={`translate(16, ${src.y})`}>
        <rect x="0" y="0" width="288" height="50" rx="10" fill={src.bg} stroke={src.c} strokeWidth="1.5" />
        <text x="266" y="30" fontSize="18" textAnchor="middle">{src.icon}</text>
        <text x="134" y="20" fill={src.c} fontSize="9.5" fontWeight="black" textAnchor="middle" fontFamily="monospace">{src.name}</text>
        <text x="134" y="38" fill="#e2e8f0" fontSize="8" textAnchor="middle" fontFamily="Cairo, sans-serif">{src.desc}</text>
      </g>
    ))}
  </svg>
);


/** 3. Restaurant Analogy for API (العميل -> النادل API -> المطبخ Server) */
export const ApiRestaurantSvg = ({ size = 300 }: { size?: number }) => (
  <svg width={size} height={size * 0.72} viewBox="0 0 320 230" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="308" height="218" rx="14" fill="#0f172a" stroke="#f59e0b" strokeWidth="2" />
    <text x="160" y="25" fill="#fde68a" fontSize="10.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
      🍽️ تشبيه المطعم: كيف يعمل الـ API كوسيط منظم؟
    </text>

    {/* Client / Customer */}
    <g transform="translate(14, 46)">
      <rect x="0" y="0" width="84" height="114" rx="10" fill="#082f49" stroke="#38bdf8" strokeWidth="1.8" />
      <text x="42" y="32" fontSize="22" textAnchor="middle">🧑</text>
      <text x="42" y="56" fill="#7dd3fc" fontSize="9" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">العميل</text>
      <text x="42" y="72" fill="#bae6fd" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Client</text>
      <text x="42" y="96" fill="#94a3b8" fontSize="7" textAnchor="middle" fontFamily="Cairo, sans-serif">يطلب البيانات</text>
    </g>

    {/* Waiter / API */}
    <g transform="translate(118, 46)">
      <rect x="0" y="0" width="84" height="114" rx="10" fill="#451a03" stroke="#f59e0b" strokeWidth="2" />
      <text x="42" y="32" fontSize="22" textAnchor="middle">🤵</text>
      <text x="42" y="56" fill="#fde68a" fontSize="9" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">النادل (الوسيط)</text>
      <text x="42" y="72" fill="#fbbf24" fontSize="9" fontWeight="black" textAnchor="middle" fontFamily="monospace">API</text>
      <text x="42" y="96" fill="#fcd34d" fontSize="7" textAnchor="middle" fontFamily="Cairo, sans-serif">ينقل الطلب والرد</text>
    </g>

    {/* Kitchen / Server */}
    <g transform="translate(222, 46)">
      <rect x="0" y="0" width="84" height="114" rx="10" fill="#052e16" stroke="#22c55e" strokeWidth="1.8" />
      <text x="42" y="32" fontSize="22" textAnchor="middle">👨‍🍳</text>
      <text x="42" y="56" fill="#86efac" fontSize="9" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">المطبخ</text>
      <text x="42" y="72" fill="#4ade80" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Server</text>
      <text x="42" y="96" fill="#bbf7d0" fontSize="7" textAnchor="middle" fontFamily="Cairo, sans-serif">يجهز الاستجابة</text>
    </g>

    {/* Arrows */}
    <path d="M99 80 H117 M113 76 L117 80 L113 84" stroke="#38bdf8" strokeWidth="2" />
    <path d="M203 80 H221 M217 76 L221 80 L217 84" stroke="#f59e0b" strokeWidth="2" />
    <path d="M221 124 H203 M207 120 L203 124 L207 128" stroke="#22c55e" strokeWidth="2" />
    <path d="M117 124 H99 M103 120 L99 124 L103 128" stroke="#22c55e" strokeWidth="2" />

    <rect x="16" y="174" width="288" height="40" rx="8" fill="#1e293b" stroke="#64748b" strokeWidth="1.2" />
    <text x="160" y="191" fill="#38bdf8" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">
      طلب الأكل = Request ➔ | ⬅️ الأكل الجاهز = Response
    </text>
    <text x="160" y="205" fill="#cbd5e1" fontSize="7.5" textAnchor="middle" fontFamily="Cairo, sans-serif">
      وسيط منظم يسمح لبرنامج بطلب بيانات من برنامج أو خدمة أخرى
    </text>
  </svg>
);


/** 4. API Communication Flow (Client -> Request/Endpoint -> Server -> Response) */
export const ApiFlowPipelineSvg = ({ size = 300 }: { size?: number }) => (
  <svg width={size} height={size * 0.72} viewBox="0 0 320 230" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="308" height="218" rx="14" fill="#0f172a" stroke="#6366f1" strokeWidth="2" />
    <text x="160" y="25" fill="#c7d2fe" fontSize="10.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
      📡 خطوات الاتصال بالـ API (تطبيق الطقس)
    </text>

    {[
      { y: 36, t: '1. العميل (Client)', sub: 'تطبيق الطقس على الموبايل يطلب البيانات', c: '#38bdf8', bg: '#082f49' },
      { y: 76, t: '2. الطلب (Request) ➔ Endpoint', sub: 'إرسال الطلب إلى https://api.example.com/weather', c: '#f59e0b', bg: '#451a03' },
      { y: 116, t: '3. الخادم (Server)', sub: 'يستقبل الطلب ويعالج بيانات الحرارة', c: '#22c55e', bg: '#052e16' },
      { y: 156, t: '4. الاستجابة (Response)', sub: 'إعادة البيانات المطلوبة أو رسالة خطأ للعميل', c: '#a855f7', bg: '#2e1065' },
    ].map((s, idx) => (
      <g key={s.t}>
        <g transform={`translate(20, ${s.y})`}>
          <rect x="0" y="0" width="280" height="32" rx="8" fill={s.bg} stroke={s.c} strokeWidth="1.5" />
          <text x="214" y="20" fill={s.c} fontSize="8.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">{s.t}</text>
          <text x="90" y="20" fill="#e2e8f0" fontSize="7.5" textAnchor="middle" fontFamily="Cairo, sans-serif">{s.sub}</text>
        </g>
        {idx < 3 && (
          <path d={`M160 ${s.y + 33} V${s.y + 39}`} stroke={s.c} strokeWidth="2" strokeLinecap="round" />
        )}
      </g>
    ))}

    <text x="160" y="208" fill="#86efac" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">
      البرنامج يستقبل النتيجة ويعرض درجة الحرارة للمستخدم!
    </text>
  </svg>
);


/** 5. JSON Structure Anatomy (Key-Value Pairs) */
export const JsonAnatomySvg = ({ size = 300 }: { size?: number }) => (
  <svg width={size} height={size * 0.72} viewBox="0 0 320 230" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="308" height="218" rx="14" fill="#0f172a" stroke="#22d3ee" strokeWidth="2" />
    <text x="160" y="25" fill="#67e8f9" fontSize="10.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
      📦 بنية JSON (JavaScript Object Notation)
    </text>

    {/* Code Block */}
    <rect x="20" y="38" width="280" height="114" rx="10" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.5" />
    <text x="36" y="58" fill="#94a3b8" fontSize="10" fontWeight="bold" fontFamily="monospace">{'{'}</text>
    <text x="52" y="78" fill="#38bdf8" fontSize="10" fontWeight="bold" fontFamily="monospace">&quot;city&quot;</text>
    <text x="98" y="78" fill="#cbd5e1" fontSize="10" fontFamily="monospace">:</text>
    <text x="112" y="78" fill="#4ade80" fontSize="10" fontWeight="bold" fontFamily="monospace">&quot;Cairo&quot;,</text>
    <text x="235" y="78" fill="#94a3b8" fontSize="8" textAnchor="middle" fontFamily="Cairo, sans-serif">← اسم وقيمة</text>

    <text x="52" y="98" fill="#38bdf8" fontSize="10" fontWeight="bold" fontFamily="monospace">&quot;temperature&quot;</text>
    <text x="142" y="98" fill="#cbd5e1" fontSize="10" fontFamily="monospace">:</text>
    <text x="156" y="98" fill="#fbbf24" fontSize="10" fontWeight="bold" fontFamily="monospace">25,</text>
    <text x="235" y="98" fill="#94a3b8" fontSize="8" textAnchor="middle" fontFamily="Cairo, sans-serif">← قيمة رقمية</text>

    <text x="52" y="118" fill="#38bdf8" fontSize="10" fontWeight="bold" fontFamily="monospace">&quot;weather&quot;</text>
    <text x="116" y="118" fill="#cbd5e1" fontSize="10" fontFamily="monospace">:</text>
    <text x="130" y="118" fill="#4ade80" fontSize="10" fontWeight="bold" fontFamily="monospace">&quot;Sunny&quot;</text>
    <text x="235" y="118" fill="#94a3b8" fontSize="8" textAnchor="middle" fontFamily="Cairo, sans-serif">← حالة الطقس</text>

    <text x="36" y="138" fill="#94a3b8" fontSize="10" fontWeight="bold" fontFamily="monospace">{'}'}</text>

    {/* Bottom Note */}
    <rect x="20" y="162" width="280" height="48" rx="8" fill="#451a03" stroke="#f59e0b" strokeWidth="1.2" />
    <text x="160" y="182" fill="#fde68a" fontSize="8.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
      أزواج من الاسم والقيمة (Key : Value) + كائنات ومصفوفات
    </text>
    <text x="160" y="198" fill="#fcd34d" fontSize="7.5" textAnchor="middle" fontFamily="Cairo, sans-serif">
      ⚠️ صيغة شائعة جداً، لكنها ليست الصيغة الوحيدة التي تستخدمها الـ APIs!
    </text>
  </svg>
);


/** 6. License & Attribution Checklist (الترخيص والإشارة إلى المصدر) */
export const LicenseAttributionSvg = ({ size = 300 }: { size?: number }) => (
  <svg width={size} height={size * 0.72} viewBox="0 0 320 230" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="308" height="218" rx="14" fill="#0f172a" stroke="#f59e0b" strokeWidth="2" />
    <text x="160" y="25" fill="#fde68a" fontSize="10.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
      📜 الترخيص (License) والإشارة للمصدر (Attribution)
    </text>

    {/* License Box */}
    <g transform="translate(16, 38)">
      <rect x="0" y="0" width="288" height="50" rx="10" fill="#451a03" stroke="#f59e0b" strokeWidth="1.5" />
      <text x="144" y="19" fill="#fde68a" fontSize="9.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
        1. الترخيص (License): ما المسموح وما غير المسموح؟
      </text>
      <text x="144" y="36" fill="#fef3c7" fontSize="8" textAnchor="middle" fontFamily="Cairo, sans-serif">
        حتى لو مجانية ومتاحة وعبر API ➔ لازم نراجع شروط الاستخدام!
      </text>
    </g>

    {/* Attribution 4 Items */}
    <g transform="translate(16, 98)">
      <rect x="0" y="0" width="288" height="74" rx="10" fill="#082f49" stroke="#38bdf8" strokeWidth="1.5" />
      <text x="144" y="18" fill="#7dd3fc" fontSize="9" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
        2. عناصر الإشارة إلى المصدر (Attribution):
      </text>
      <text x="215" y="38" fill="#e0f2fe" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">• اسم الجهة الناشرة</text>
      <text x="78" y="38" fill="#e0f2fe" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">• اسم مجموعة البيانات</text>
      <text x="215" y="58" fill="#e0f2fe" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">• الإصدار أو تاريخ التحديث</text>
      <text x="78" y="58" fill="#e0f2fe" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">• رابط المصدر (URL)</text>
    </g>

    <rect x="16" y="182" width="288" height="32" rx="8" fill="#450a0a" stroke="#ef4444" strokeWidth="1.2" />
    <text x="160" y="202" fill="#fca5a5" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">
      ⚠️ ذكر المصدر وحده لا يكفي؛ لازم تقييم جودة البيانات وطريقة جمعها!
    </text>
  </svg>
);
