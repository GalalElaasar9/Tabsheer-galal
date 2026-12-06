// Custom SVG illustrations for Unit 5 · Lesson 1 — Data Collection Methods

/** 1. School Sampling Problem (800 Students vs 40 Representative Students) */
export const SchoolSampleSvg = ({ size = 300 }: { size?: number }) => (
  <svg width={size} height={size * 0.72} viewBox="0 0 320 230" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="308" height="218" rx="14" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
    <text x="160" y="26" fill="#7dd3fc" fontSize="10.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
      🏫 مثال المدرسة: 800 طالب vs عينة عادلة من 40 طالباً
    </text>

    {/* Left: All 800 Students */}
    <g transform="translate(16, 40)">
      <rect x="0" y="0" width="136" height="132" rx="10" fill="#1e293b" stroke="#64748b" strokeWidth="1.5" />
      <text x="68" y="18" fill="#cbd5e1" fontSize="9.5" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">كل طلاب المدرسة (800)</text>
      {/* Crowd Grid */}
      {[28, 46, 64, 82, 100].map((cx) =>
        [32, 46, 60, 74].map((cy) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="3.5" fill="#64748b" />
        ))
      )}
      <text x="68" y="98" fill="#f87171" fontSize="8.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">سؤال الجميع واحد واحد</text>
      <text x="68" y="114" fill="#fca5a5" fontSize="8" textAnchor="middle" fontFamily="Cairo, sans-serif">⏱️ وقت ومجهود كبير جداً</text>
    </g>

    {/* Arrow */}
    <path d="M154 105 H166 M161 100 L166 105 L161 110" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

    {/* Right: 40 Fairly Selected Students */}
    <g transform="translate(168, 40)">
      <rect x="0" y="0" width="136" height="132" rx="10" fill="#052e16" stroke="#22c55e" strokeWidth="2" />
      <text x="68" y="18" fill="#86efac" fontSize="9.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">اختيار 40 طالباً بعدالة</text>
      {/* Representative Dots */}
      {[34, 56, 78, 100].map((cx) =>
        [36, 54, 72].map((cy) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="4.5" fill="#22c55e" stroke="#bbf7d0" strokeWidth="1" />
        ))
      )}
      <text x="68" y="98" fill="#4ade80" fontSize="8.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">✅ ممثلون لباقي الطلاب</text>
      <text x="68" y="114" fill="#dcfce7" fontSize="8" textAnchor="middle" fontFamily="Cairo, sans-serif">نتيجة صحيحة في وقت أسرع</text>
    </g>

    <rect x="16" y="182" width="288" height="32" rx="8" fill="#082f49" stroke="#38bdf8" strokeWidth="1.2" />
    <text x="160" y="202" fill="#e0f2fe" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">
      الشرط الأساسي: اختيار العينة بطريقة عادلة لتمثل المجتمع كله
    </text>
  </svg>
);


/** 2. Data Analysis 3-Step Pipeline (جمع -> تنظيم -> تحليل) */
export const DataAnalysisPipelineSvg = ({ size = 300 }: { size?: number }) => (
  <svg width={size} height={size * 0.72} viewBox="0 0 320 230" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="308" height="218" rx="14" fill="#0f172a" stroke="#6366f1" strokeWidth="2" />
    <text x="160" y="26" fill="#c7d2fe" fontSize="10.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
      🔄 التسلسل الصحيح لتحليل البيانات
    </text>

    {/* Step 1: Collect */}
    <g transform="translate(24, 42)">
      <rect x="0" y="0" width="272" height="44" rx="10" fill="#082f49" stroke="#38bdf8" strokeWidth="2" />
      <text x="136" y="19" fill="#7dd3fc" fontSize="10.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">1. جمع البيانات (Data Collection)</text>
      <text x="136" y="34" fill="#bae6fd" fontSize="8" textAnchor="middle" fontFamily="Cairo, sans-serif">الحصول على البيانات المناسبة للسؤال</text>
    </g>

    <path d="M160 88 V98 M155 93 L160 98 L165 93" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />

    {/* Step 2: Organize */}
    <g transform="translate(24, 100)">
      <rect x="0" y="0" width="272" height="44" rx="10" fill="#052e16" stroke="#22c55e" strokeWidth="2" />
      <text x="136" y="19" fill="#86efac" fontSize="10.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">2. تنظيم البيانات (Organization)</text>
      <text x="136" y="34" fill="#dcfce7" fontSize="8" textAnchor="middle" fontFamily="Cairo, sans-serif">ترتيب البيانات وتجهيزها</text>
    </g>

    <path d="M160 146 V156 M155 151 L160 156 L165 151" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" />

    {/* Step 3: Analyze */}
    <g transform="translate(24, 158)">
      <rect x="0" y="0" width="272" height="44" rx="10" fill="#451a03" stroke="#f59e0b" strokeWidth="2" />
      <text x="136" y="19" fill="#fde68a" fontSize="10.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">3. تحليل البيانات (Analysis)</text>
      <text x="136" y="34" fill="#fef3c7" fontSize="8" textAnchor="middle" fontFamily="Cairo, sans-serif">استخراج النتائج وفهمها لاتخاذ القرار</text>
    </g>
  </svg>
);


/** 3. Primary Data Collection Methods (طرق جمع البيانات الأولية) */
export const PrimaryDataSourcesSvg = ({ size = 280 }: { size?: number }) => (
  <svg width={size} height={size * 0.72} viewBox="0 0 300 216" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="288" height="204" rx="14" fill="#0f172a" stroke="#10b981" strokeWidth="2" />
    <text x="150" y="26" fill="#6ee7b7" fontSize="10.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
      📝 أمثلة البيانات الأولية (تُجمع مباشرة)
    </text>

    {[
      { x: 18, y: 40, icon: '📋', title: 'استبيان للطلاب', sub: 'سؤال 100 طالب عن ساعات المذاكرة', c: '#38bdf8' },
      { x: 156, y: 40, icon: '🎤', title: 'مقابلة مباشرة', sub: 'سؤال الطلاب عن رأيهم في المنهج', c: '#22c55e' },
      { x: 18, y: 120, icon: '👀', title: 'ملاحظة ومراقبة', sub: 'عدّ مستخدمي معمل الكمبيوتر', c: '#a855f7' },
      { x: 156, y: 120, icon: '🧪', title: 'إجراء تجربة', sub: 'تنفيذ تجربة وتسجيل نتائجها', c: '#f59e0b' },
    ].map((item) => (
      <g key={item.title} transform={`translate(${item.x}, ${item.y})`}>
        <rect x="0" y="0" width="126" height="70" rx="10" fill="#1e293b" stroke={item.c} strokeWidth="1.8" />
        <text x="63" y="24" fontSize="18" textAnchor="middle">{item.icon}</text>
        <text x="63" y="42" fill={item.c} fontSize="9.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">{item.title}</text>
        <text x="63" y="57" fill="#cbd5e1" fontSize="7" textAnchor="middle" fontFamily="Cairo, sans-serif">{item.sub}</text>
      </g>
    ))}
  </svg>
);


/** 4. Secondary Data Reuse & 6-Point Quality Audit */
export const SecondaryDataCheckSvg = ({ size = 280 }: { size?: number }) => (
  <svg width={size} height={size * 0.72} viewBox="0 0 300 216" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="288" height="204" rx="14" fill="#0f172a" stroke="#a855f7" strokeWidth="2" />
    <text x="150" y="26" fill="#e9d5ff" fontSize="10.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
      📚 البيانات الثانوية: إعادة استخدام + فحص دقيق
    </text>

    {/* Top Sources */}
    <g transform="translate(16, 38)">
      <rect x="0" y="0" width="268" height="46" rx="8" fill="#1e1b4b" stroke="#818cf8" strokeWidth="1.5" />
      <text x="134" y="18" fill="#c7d2fe" fontSize="9" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
        إحصائيات رسمية · تقارير سابقة · أبحاث علمية · استطلاعات سابقة
      </text>
      <text x="134" y="34" fill="#a5b4fc" fontSize="7.5" textAnchor="middle" fontFamily="Cairo, sans-serif">
        موجودة مسبقاً ➔ توفر الوقت والمجهود والتكلفة
      </text>
    </g>

    {/* 6 Audit Questions */}
    <g transform="translate(16, 94)">
      <rect x="0" y="0" width="268" height="104" rx="10" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.5" />
      <text x="134" y="18" fill="#fde68a" fontSize="9" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
        🔍 6 أسئلة لازم تراجعها قبل استخدامها:
      </text>
      {[
        { x: 66, y: 38, t: '1. مين جمعها؟' },
        { x: 200, y: 38, t: '2. اتجمعت إمتى؟' },
        { x: 66, y: 60, t: '3. اتجمعت إزاي؟' },
        { x: 200, y: 60, t: '4. هل التعريفات مناسبة؟' },
        { x: 66, y: 82, t: '5. فيها نقص أو تحيز؟' },
        { x: 200, y: 82, t: '6. مناسبة لسؤالنا؟' },
      ].map((q) => (
        <text key={q.t} x={q.x} y={q.y} fill="#e2e8f0" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">
          {q.t}
        </text>
      ))}
    </g>
  </svg>
);


/** 5. Primary vs Secondary Visual Contrast */
export const PrimaryVsSecondarySvg = ({ size = 280 }: { size?: number }) => (
  <svg width={size} height={size * 0.72} viewBox="0 0 300 216" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="288" height="204" rx="14" fill="#0f172a" stroke="#f59e0b" strokeWidth="2" />
    <text x="150" y="26" fill="#fde68a" fontSize="10.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
      ⚖️ أولية vs ثانوية: الجودة أهم من النوع!
    </text>

    <g transform="translate(16, 40)">
      <rect x="0" y="0" width="128" height="114" rx="10" fill="#052e16" stroke="#22c55e" strokeWidth="1.8" />
      <text x="64" y="20" fill="#86efac" fontSize="9.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">بيانات أولية ✍️</text>
      <text x="64" y="42" fill="#dcfce7" fontSize="8" textAnchor="middle" fontFamily="Cairo, sans-serif">تُجمع مباشرة الآن</text>
      <text x="64" y="60" fill="#dcfce7" fontSize="8" textAnchor="middle" fontFamily="Cairo, sans-serif">تحكم أكبر في التصميم</text>
      <text x="64" y="78" fill="#fde047" fontSize="8" textAnchor="middle" fontFamily="Cairo, sans-serif">وقت ومجهود أطول</text>
      <text x="64" y="100" fill="#4ade80" fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">مثال: استبيان جديد</text>
    </g>

    <g transform="translate(156, 40)">
      <rect x="0" y="0" width="128" height="114" rx="10" fill="#2e1065" stroke="#c084fc" strokeWidth="1.8" />
      <text x="64" y="20" fill="#e9d5ff" fontSize="9.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">بيانات ثانوية 📂</text>
      <text x="64" y="42" fill="#f3e8ff" fontSize="8" textAnchor="middle" fontFamily="Cairo, sans-serif">موجودة مسبقاً</text>
      <text x="64" y="60" fill="#f3e8ff" fontSize="8" textAnchor="middle" fontFamily="Cairo, sans-serif">تُعاد لغرض جديد</text>
      <text x="64" y="78" fill="#86efac" fontSize="8" textAnchor="middle" fontFamily="Cairo, sans-serif">وقت ومجهود أقل</text>
      <text x="64" y="100" fill="#d8b4fe" fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">مثال: تقرير العام الماضي</text>
    </g>

    <rect x="16" y="164" width="268" height="34" rx="8" fill="#431407" stroke="#f97316" strokeWidth="1.2" />
    <text x="150" y="185" fill="#fed7aa" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">
      ⚠️ الثقة تعتمد على طريقة الجمع وجودة التنفيذ، وليس على نوع البيانات
    </text>
  </svg>
);


/** 6. Population vs Sample Jar & Census vs Sample Survey */
export const PopulationVsSampleSvg = ({ size = 300 }: { size?: number }) => (
  <svg width={size} height={size * 0.72} viewBox="0 0 320 230" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="308" height="218" rx="14" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
    <text x="160" y="26" fill="#7dd3fc" fontSize="10.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
      🫙 المجتمع الإحصائي (Population) vs العينة (Sample)
    </text>

    {/* Left: Jar with 500 balls */}
    <g transform="translate(20, 42)">
      <rect x="0" y="0" width="132" height="126" rx="10" fill="#1e293b" stroke="#64748b" strokeWidth="1.5" />
      <text x="66" y="18" fill="#cbd5e1" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">البرطمان (500 كرة)</text>
      {/* Jar shape */}
      <rect x="42" y="26" width="48" height="6" rx="2" fill="#94a3b8" />
      <rect x="30" y="32" width="72" height="62" rx="12" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.5" />
      {/* Mixed balls */}
      <circle cx="46" cy="48" r="5" fill="#3b82f6" />
      <circle cx="62" cy="52" r="5" fill="#f59e0b" />
      <circle cx="78" cy="46" r="5" fill="#3b82f6" />
      <circle cx="88" cy="60" r="5" fill="#ec4899" />
      <circle cx="50" cy="68" r="5" fill="#22c55e" />
      <circle cx="68" cy="72" r="5" fill="#3b82f6" />
      <circle cx="84" cy="78" r="5" fill="#f59e0b" />
      <circle cx="44" cy="82" r="5" fill="#3b82f6" />
      <text x="66" y="114" fill="#7dd3fc" fontSize="8.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">المجتمع الإحصائي كله</text>
    </g>

    <path d="M156 105 H168 M163 100 L168 105 L163 110" stroke="#22c55e" strokeWidth="2.5" strokeLinecap="round" />

    {/* Right: Small Sample */}
    <g transform="translate(172, 42)">
      <rect x="0" y="0" width="132" height="126" rx="10" fill="#052e16" stroke="#22c55e" strokeWidth="2" />
      <text x="66" y="18" fill="#86efac" fontSize="9" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">مجموعة صغيرة ممثلة</text>
      <circle cx="46" cy="54" r="7" fill="#3b82f6" stroke="#fff" strokeWidth="1" />
      <circle cx="68" cy="54" r="7" fill="#f59e0b" stroke="#fff" strokeWidth="1" />
      <circle cx="90" cy="54" r="7" fill="#3b82f6" stroke="#fff" strokeWidth="1" />
      <circle cx="57" cy="76" r="7" fill="#22c55e" stroke="#fff" strokeWidth="1" />
      <circle cx="79" cy="76" r="7" fill="#ec4899" stroke="#fff" strokeWidth="1" />
      <text x="66" y="114" fill="#4ade80" fontSize="8.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">العينة (Sample)</text>
    </g>

    {/* Bottom: Census vs Sample Survey */}
    <rect x="16" y="178" width="288" height="36" rx="8" fill="#1e1b4b" stroke="#818cf8" strokeWidth="1.2" />
    <text x="160" y="194" fill="#c7d2fe" fontSize="8.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
      الحصر الشامل = دراسة كل الـ 800 طالب | مسح العينة = دراسة 40 طالباً فقط
    </text>
    <text x="160" y="207" fill="#a5b4fc" fontSize="7.5" textAnchor="middle" fontFamily="Cairo, sans-serif">
      العينة الجيدة تمثل المجتمع الإحصائي قدر الإمكان
    </text>
  </svg>
);


/** 7. Simple Random Sampling vs Stratified Sampling */
export const SimpleRandomVsStratifiedSvg = ({ size = 300 }: { size?: number }) => (
  <svg width={size} height={size * 0.72} viewBox="0 0 320 230" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="308" height="218" rx="14" fill="#0f172a" stroke="#10b981" strokeWidth="2" />
    <text x="160" y="26" fill="#6ee7b7" fontSize="10.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
      🎲 العشوائية البسيطة vs المعاينة الطبقية
    </text>

    {/* Left: Simple Random */}
    <g transform="translate(14, 40)">
      <rect x="0" y="0" width="138" height="172" rx="10" fill="#082f49" stroke="#38bdf8" strokeWidth="1.8" />
      <text x="69" y="18" fill="#7dd3fc" fontSize="9" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">1. العشوائية البسيطة</text>
      <text x="69" y="32" fill="#bae6fd" fontSize="7.5" textAnchor="middle" fontFamily="Cairo, sans-serif">اختيار من المجتمع كله</text>
      {/* Full list box */}
      <rect x="18" y="42" width="102" height="62" rx="6" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.2" />
      <circle cx="36" cy="58" r="4" fill="#64748b" />
      <circle cx="56" cy="58" r="4.5" fill="#22c55e" stroke="#fff" strokeWidth="1" />
      <circle cx="76" cy="58" r="4" fill="#64748b" />
      <circle cx="96" cy="58" r="4" fill="#64748b" />
      <circle cx="36" cy="76" r="4" fill="#64748b" />
      <circle cx="56" cy="76" r="4" fill="#64748b" />
      <circle cx="76" cy="76" r="4.5" fill="#22c55e" stroke="#fff" strokeWidth="1" />
      <circle cx="96" cy="76" r="4.5" fill="#22c55e" stroke="#fff" strokeWidth="1" />
      <text x="69" y="96" fill="#94a3b8" fontSize="7" textAnchor="middle" fontFamily="Cairo, sans-serif">قرعة من القائمة الكاملة (100 ➔ 10)</text>
      <text x="69" y="124" fill="#7dd3fc" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">فرصة متساوية للجميع</text>
      <text x="69" y="140" fill="#cbd5e1" fontSize="7.5" textAnchor="middle" fontFamily="Cairo, sans-serif">دون تقسيم إلى فئات</text>
    </g>

    {/* Right: Stratified */}
    <g transform="translate(168, 40)">
      <rect x="0" y="0" width="138" height="172" rx="10" fill="#052e16" stroke="#22c55e" strokeWidth="1.8" />
      <text x="69" y="18" fill="#86efac" fontSize="9" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">2. المعاينة الطبقية</text>
      <text x="69" y="32" fill="#bbf7d0" fontSize="7.5" textAnchor="middle" fontFamily="Cairo, sans-serif">تقسيم لطبقات ثم اختيار</text>
      {/* 3 Strata */}
      <rect x="14" y="42" width="110" height="20" rx="4" fill="#1e293b" stroke="#38bdf8" strokeWidth="1" />
      <text x="69" y="55" fill="#7dd3fc" fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">الصف الأول (300) ➔ عينة</text>
      <rect x="14" y="66" width="110" height="20" rx="4" fill="#1e293b" stroke="#a855f7" strokeWidth="1" />
      <text x="69" y="79" fill="#d8b4fe" fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">الصف الثاني (250) ➔ عينة</text>
      <rect x="14" y="90" width="110" height="20" rx="4" fill="#1e293b" stroke="#f59e0b" strokeWidth="1" />
      <text x="69" y="103" fill="#fde68a" fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">الصف الثالث (250) ➔ عينة</text>

      <text x="69" y="128" fill="#4ade80" fontSize="8" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">نجمع العينات مع بعض</text>
      <text x="69" y="144" fill="#dcfce7" fontSize="7.5" textAnchor="middle" fontFamily="Cairo, sans-serif">تراعي اختلاف الفئات</text>
    </g>
  </svg>
);


/** 8. Three Types of Sampling Bias */
export const SamplingBiasTypesSvg = ({ size = 300 }: { size?: number }) => (
  <svg width={size} height={size * 0.72} viewBox="0 0 320 230" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="308" height="218" rx="14" fill="#0f172a" stroke="#ef4444" strokeWidth="2" />
    <text x="160" y="26" fill="#fca5a5" fontSize="10.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
      ⚠️ أنواع التحيز الثلاثة (عينة غير ممثلة للمجتمع)
    </text>

    {[
      { y: 40, icon: '🙋', title: '1. تحيز الاختيار الذاتي', desc: 'يختار الشخص المشاركة بنفسه (يشارك المهتمون فقط)', c: '#f59e0b', bg: '#451a03' },
      { y: 98, icon: '💬', title: '2. تحيز الاستجابة', desc: 'إجابة غير دقيقة (طالب يذاكر ساعتين ويقول 5)', c: '#a855f7', bg: '#3b0764' },
      { y: 156, icon: '🕒', title: '3. تحيز الوقت أو الموقع', desc: 'استطلاع أمام محطة ظهراً يستبعد الموظفين والطلاب', c: '#ef4444', bg: '#450a0a' },
    ].map((b) => (
      <g key={b.title} transform={`translate(16, ${b.y})`}>
        <rect x="0" y="0" width="288" height="48" rx="10" fill={b.bg} stroke={b.c} strokeWidth="1.5" />
        <text x="264" y="29" fontSize="18" textAnchor="middle">{b.icon}</text>
        <text x="136" y="20" fill={b.c} fontSize="9.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">{b.title}</text>
        <text x="136" y="36" fill="#e2e8f0" fontSize="8" textAnchor="middle" fontFamily="Cairo, sans-serif">{b.desc}</text>
      </g>
    ))}
  </svg>
);


/** 9. 6 Steps to Reduce Sampling Bias */
export const ReduceBiasChecklistSvg = ({ size = 280 }: { size?: number }) => (
  <svg width={size} height={size * 0.72} viewBox="0 0 300 216" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="288" height="204" rx="14" fill="#0f172a" stroke="#22c55e" strokeWidth="2" />
    <text x="150" y="26" fill="#86efac" fontSize="10.5" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
      🛡️ 6 خطوات لتقليل تحيز أخذ العينات
    </text>

    {[
      { x: 14, y: 40, t: '1. اختيار المشاركين بعدالة' },
      { x: 154, y: 40, t: '2. تحسين إطار المعاينة' },
      { x: 14, y: 92, t: '3. مراعاة فئات المجتمع' },
      { x: 154, y: 92, t: '4. اختيار الوقت والمكان' },
      { x: 14, y: 144, t: '5. تحسين صياغة الأسئلة' },
      { x: 154, y: 144, t: '6. حجم العينة وعدم الاستجابة' },
    ].map((step) => (
      <g key={step.t} transform={`translate(${step.x}, ${step.y})`}>
        <rect x="0" y="0" width="132" height="42" rx="8" fill="#052e16" stroke="#22c55e" strokeWidth="1.5" />
        <text x="66" y="25" fill="#dcfce7" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">{step.t}</text>
      </g>
    ))}
  </svg>
);


/** 10. School Commute Case Study (تطبيق شامل على 800 طالب) */
export const CommuteCaseStudySvg = ({ size = 280 }: { size?: number }) => (
  <svg width={size} height={size * 0.72} viewBox="0 0 300 216" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="288" height="204" rx="14" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
    <text x="150" y="26" fill="#7dd3fc" fontSize="10" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
      🚌 تطبيق شامل: وقت انتقال 800 طالب للمدرسة
    </text>

    {[
      { y: 38, t: 'المجتمع الإحصائي: كل طلاب المدرسة (800) | العينة: مجموعة مختارة', c: '#38bdf8' },
      { y: 74, t: 'الاختيار: طبقية (حسب الصف/المنطقة) أو عشوائية بسيطة', c: '#22c55e' },
      { y: 110, t: 'أولية: إجابات الطلاب الآن | ثانوية: سجلات وتقارير سابقة', c: '#a855f7' },
      { y: 146, t: 'تحيز محتمل: سؤال الموجودين مبكراً يستبعد المتأخرين لبُعد المسافة!', c: '#ef4444' },
    ].map((row) => (
      <g key={row.t} transform={`translate(14, ${row.y})`}>
        <rect x="0" y="0" width="272" height="28" rx="6" fill="#1e293b" stroke={row.c} strokeWidth="1.4" />
        <text x="136" y="18" fill="#f8fafc" fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="Cairo, sans-serif">{row.t}</text>
      </g>
    ))}
    <text x="150" y="196" fill="#fde68a" fontSize="8" fontWeight="black" textAnchor="middle" fontFamily="Cairo, sans-serif">
      كل مصطلحات الدرس تجتمع في مشكلة واقعية واحدة
    </text>
  </svg>
);
