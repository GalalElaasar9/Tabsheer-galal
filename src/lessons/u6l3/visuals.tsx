// Custom pedagogical SVG diagrams for Unit 6 Lesson 3 (Data Visualization & Communication)

/** Intro comparison: raw numbers table vs bar chart for school principal */
export function IntroBarVsTableSvg() {
  const bars = [
    { label: 'الصف الأول', val: 75, h: 90, fill: '#60a5fa' },
    { label: 'الصف الثاني', val: 82, h: 105, fill: '#34d399' },
    { label: 'الصف الثالث', val: 90, h: 125, fill: '#a78bfa' },
  ];
  return (
    <svg viewBox="0 0 430 220" className="w-full h-auto max-w-[430px] mx-auto" role="img" aria-label="مقارنة الجدول الرقمي بالرسم البياني بالأعمدة">
      {/* Left: Raw numbers box */}
      <rect x="10" y="18" width="165" height="178" rx="12" fill="rgba(255,255,255,0.03)" stroke="var(--ink-soft)" strokeWidth="1.5" strokeDasharray="4 4" />
      <text x="92" y="42" textAnchor="middle" fill="var(--ink)" fontSize="13" fontWeight="700">أرقام مجردة في جدول</text>
      <text x="92" y="76" textAnchor="middle" fill="var(--muted)" fontSize="12">الصف الأول: 75</text>
      <text x="92" y="106" textAnchor="middle" fill="var(--muted)" fontSize="12">الصف الثاني: 82</text>
      <text x="92" y="136" textAnchor="middle" fill="var(--muted)" fontSize="12">الصف الثالث: 90</text>
      <text x="92" y="172" textAnchor="middle" fill="#fb7185" fontSize="11" fontWeight="600">تحتاج وقتاً للمقارنة</text>

      {/* Arrow */}
      <path d="M 184 106 L 210 106" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" />
      <polygon points="210,101 220,106 210,111" fill="var(--accent)" />

      {/* Right: Bar chart */}
      <rect x="226" y="18" width="194" height="178" rx="12" fill="rgba(96,165,250,0.07)" stroke="#60a5fa" strokeWidth="1.5" />
      <text x="323" y="40" textAnchor="middle" fill="var(--ink)" fontSize="13" fontWeight="700">رسم بياني بالأعمدة</text>
      <line x1="244" y1="162" x2="404" y2="162" stroke="var(--ink-soft)" strokeWidth="1.5" />
      {bars.map((b, i) => {
        const x = 252 + i * 50;
        const y = 162 - b.h * 0.78;
        const h = b.h * 0.78;
        return (
          <g key={b.label}>
            <rect x={x} y={y} width="34" height={h} rx="5" fill={b.fill} opacity="0.88" />
            <text x={x + 17} y={y - 6} textAnchor="middle" fill="var(--ink)" fontSize="11" fontWeight="700">{b.val}</text>
            <text x={x + 17} y={178} textAnchor="middle" fill="var(--muted)" fontSize="9.5">{b.label.replace('الصف ', '')}</text>
          </g>
        );
      })}
      <text x="323" y="191" textAnchor="middle" fill="#34d399" fontSize="10.5" fontWeight="700">الفرق واضح فوراً!</text>
    </svg>
  );
}

/** Three core charts: Bar, Line, Scatter */
export function ThreeChartsSvg() {
  return (
    <svg viewBox="0 0 640 190" className="w-full h-auto max-w-[640px] mx-auto" role="img" aria-label="أشهر ثلاثة رسوم بيانية">
      {/* 1. Bar Chart */}
      <g transform="translate(10,10)">
        <rect x="0" y="0" width="195" height="170" rx="12" fill="rgba(96,165,250,0.08)" stroke="#60a5fa" strokeWidth="1.4" />
        <text x="97" y="24" textAnchor="middle" fill="#60a5fa" fontSize="12.5" fontWeight="700">Bar Chart · الأعمدة</text>
        <line x1="26" y1="132" x2="172" y2="132" stroke="var(--ink-soft)" strokeWidth="1.4" />
        <rect x="40" y="72" width="28" height="60" rx="4" fill="#60a5fa" />
        <text x="54" y="66" textAnchor="middle" fill="var(--ink)" fontSize="10">75</text>
        <rect x="84" y="60" width="28" height="72" rx="4" fill="#38bdf8" />
        <text x="98" y="54" textAnchor="middle" fill="var(--ink)" fontSize="10">82</text>
        <rect x="128" y="44" width="28" height="88" rx="4" fill="#818cf8" />
        <text x="142" y="38" textAnchor="middle" fill="var(--ink)" fontSize="10">90</text>
        <text x="97" y="154" textAnchor="middle" fill="var(--muted)" fontSize="10.5">مقارنة بين الفئات</text>
      </g>

      {/* 2. Line Chart */}
      <g transform="translate(222,10)">
        <rect x="0" y="0" width="195" height="170" rx="12" fill="rgba(52,211,153,0.08)" stroke="#34d399" strokeWidth="1.4" />
        <text x="97" y="24" textAnchor="middle" fill="#34d399" fontSize="12.5" fontWeight="700">Line Chart · الخطي</text>
        <line x1="26" y1="132" x2="172" y2="132" stroke="var(--ink-soft)" strokeWidth="1.4" />
        <polyline
          points="36,115 67,104 98,84 129,72 160,50"
          fill="none"
          stroke="#34d399"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {[
          [36, 115, '60'],
          [67, 104, '65'],
          [98, 84, '75'],
          [129, 72, '80'],
          [160, 50, '90'],
        ].map(([cx, cy, lbl]) => (
          <g key={String(lbl)}>
            <circle cx={Number(cx)} cy={Number(cy)} r="4" fill="#34d399" />
            <text x={Number(cx)} y={Number(cy) - 8} textAnchor="middle" fill="var(--ink)" fontSize="9.5">{lbl}</text>
          </g>
        ))}
        <text x="97" y="154" textAnchor="middle" fill="var(--muted)" fontSize="10.5">التغيّر عبر الزمن (5 اختبارات)</text>
      </g>

      {/* 3. Scatter Plot */}
      <g transform="translate(434,10)">
        <rect x="0" y="0" width="195" height="170" rx="12" fill="rgba(167,139,250,0.08)" stroke="#a78bfa" strokeWidth="1.4" />
        <text x="97" y="24" textAnchor="middle" fill="#a78bfa" fontSize="12.5" fontWeight="700">Scatter Plot · المبعثر</text>
        <line x1="26" y1="132" x2="172" y2="132" stroke="var(--ink-soft)" strokeWidth="1.4" />
        <line x1="26" y1="42" x2="26" y2="132" stroke="var(--ink-soft)" strokeWidth="1.4" />
        {[
          [42, 116], [55, 110], [64, 98], [78, 95], [88, 86],
          [102, 78], [116, 70], [128, 65], [142, 54], [156, 48],
        ].map(([cx, cy], idx) => (
          <circle key={idx} cx={cx} cy={cy} r="4.2" fill="#a78bfa" opacity="0.88" />
        ))}
        <text x="97" y="154" textAnchor="middle" fill="var(--muted)" fontSize="10.5">العلاقة بين متغيرين كميين</text>
      </g>
    </svg>
  );
}

/** Heatmap + Color Legend (City x Month -> Temperature) */
export function HeatmapLegendSvg() {
  const cities = ['القاهرة', 'الإسكندرية', 'أسوان'];
  const months = ['يناير', 'أبريل', 'يوليو', 'أكتوبر'];
  const grid = [
    ['#bae6fd', '#7dd3fc', '#f97316', '#fb923c'],
    ['#e0f2fe', '#93c5fd', '#fb923c', '#fdba74'],
    ['#7dd3fc', '#fb923c', '#dc2626', '#ea580c'],
  ];
  return (
    <svg viewBox="0 0 380 185" className="w-full h-auto max-w-[380px] mx-auto" role="img" aria-label="خريطة حرارية لدرجات الحرارة مع مفتاح الألوان">
      <text x="190" y="20" textAnchor="middle" fill="var(--ink)" fontSize="12.5" fontWeight="700">الخريطة الحرارية (Heatmap) + مفتاح الألوان (Legend)</text>
      {months.map((m, c) => (
        <text key={m} x={108 + c * 52} y="42" textAnchor="middle" fill="var(--muted)" fontSize="10.5">{m}</text>
      ))}
      {cities.map((city, r) => (
        <g key={city}>
          <text x="72" y={68 + r * 28} textAnchor="end" fill="var(--ink)" fontSize="10.5" fontWeight="600">{city}</text>
          {grid[r].map((color, c) => (
            <rect key={c} x={86 + c * 52} y={50 + r * 28} width="44" height="22" rx="4" fill={color} opacity="0.9" />
          ))}
        </g>
      ))}
      {/* Legend */}
      <text x="328" y="45" textAnchor="middle" fill="var(--ink)" fontSize="10" fontWeight="700">مفتاح الألوان</text>
      <defs>
        <linearGradient id="hmGrad" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#e0f2fe" />
          <stop offset="50%" stopColor="#fb923c" />
          <stop offset="100%" stopColor="#dc2626" />
        </linearGradient>
      </defs>
      <rect x="318" y="54" width="16" height="76" rx="4" fill="url(#hmGrad)" />
      <text x="342" y="64" fill="#dc2626" fontSize="9.5" fontWeight="700">مرتفعة</text>
      <text x="342" y="128" fill="#60a5fa" fontSize="9.5" fontWeight="700">أقل</text>
      <text x="190" y="165" textAnchor="middle" fill="var(--muted)" fontSize="10.5">بدون مفتاح الألوان قد يُفسَّر الرسم بشكل خاطئ</text>
    </svg>
  );
}

/** Treemap / Mosaic Plot (2 categorical variables: Student Type x Favorite Subject) */
export function MosaicTreemapSvg() {
  return (
    <svg viewBox="0 0 360 175" className="w-full h-auto max-w-[360px] mx-auto" role="img" aria-label="مخطط المستطيلات لمتغيرين فئويين">
      <text x="180" y="20" textAnchor="middle" fill="var(--ink)" fontSize="12.5" fontWeight="700">مخطط المستطيلات (Treemap / Mosaic)</text>
      {/* Row 1: طلاب علمي */}
      <rect x="28" y="34" width="165" height="62" rx="6" fill="#60a5fa" opacity="0.85" />
      <text x="110" y="62" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="700">علمي × رياضيات</text>
      <text x="110" y="78" textAnchor="middle" fill="#e0f2fe" fontSize="10">نسبة عالية (مساحة أكبر)</text>

      <rect x="198" y="34" width="134" height="62" rx="6" fill="#34d399" opacity="0.85" />
      <text x="265" y="62" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="700">علمي × برمجة</text>
      <text x="265" y="78" textAnchor="middle" fill="#ecfdf5" fontSize="10">مساحة متوسطة</text>

      {/* Row 2: طلاب أدبي */}
      <rect x="28" y="102" width="110" height="44" rx="6" fill="#a78bfa" opacity="0.85" />
      <text x="83" y="128" textAnchor="middle" fill="#fff" fontSize="10.5" fontWeight="700">أدبي × تاريخ</text>

      <rect x="143" y="102" width="189" height="44" rx="6" fill="#f59e0b" opacity="0.85" />
      <text x="237" y="128" textAnchor="middle" fill="#fff" fontSize="10.5" fontWeight="700">أدبي × لغات (أكبر في هذه الفئة)</text>

      <text x="180" y="165" textAnchor="middle" fill="var(--muted)" fontSize="10.5">المساحة = تكرار أو نسبة توليفة متغيرين فئويين</text>
    </svg>
  );
}

/** Overplotting problem vs solutions */
export function OverplottingSvg() {
  const pts = [
    [55, 110], [58, 108], [60, 105], [61, 107], [63, 102], [65, 100], [66, 98], [68, 99],
    [70, 95], [71, 93], [73, 94], [74, 91], [76, 89], [77, 88], [79, 86], [81, 84],
    [82, 85], [84, 82], [85, 80], [87, 79], [89, 77], [90, 76], [92, 74], [94, 72],
    [62, 103], [67, 97], [72, 92], [75, 90], [78, 87], [83, 83], [88, 78], [91, 75],
  ];
  return (
    <svg viewBox="0 0 420 165" className="w-full h-auto max-w-[420px] mx-auto" role="img" aria-label="مشكلة تداخل النقاط وحلولها">
      {/* Left: Overplotting */}
      <rect x="10" y="12" width="185" height="140" rx="10" fill="rgba(251,113,133,0.07)" stroke="#fb7185" strokeWidth="1.4" />
      <text x="102" y="32" textAnchor="middle" fill="#fb7185" fontSize="11.5" fontWeight="700">تداخل النقاط (Overplotting)</text>
      <line x1="30" y1="126" x2="175" y2="126" stroke="var(--ink-soft)" strokeWidth="1.2" />
      <line x1="30" y1="45" x2="30" y2="126" stroke="var(--ink-soft)" strokeWidth="1.2" />
      {pts.map(([cx, cy], i) => (
        <circle key={i} cx={cx + 28} cy={cy - 4} r="5.5" fill="#fb7185" opacity="0.95" />
      ))}
      <text x="102" y="142" textAnchor="middle" fill="var(--muted)" fontSize="9.8">10,000 نقطة فوق بعضها ← تختفي الكثافة</text>

      {/* Right: Transparency + Binning */}
      <rect x="225" y="12" width="185" height="140" rx="10" fill="rgba(52,211,153,0.07)" stroke="#34d399" strokeWidth="1.4" />
      <text x="317" y="32" textAnchor="middle" fill="#34d399" fontSize="11.5" fontWeight="700">الشفافية / الخلايا / الكثافة 2D</text>
      <line x1="245" y1="126" x2="390" y2="126" stroke="var(--ink-soft)" strokeWidth="1.2" />
      <line x1="245" y1="45" x2="245" y2="126" stroke="var(--ink-soft)" strokeWidth="1.2" />
      {pts.map(([cx, cy], i) => (
        <circle key={i} cx={cx + 243} cy={cy - 4} r="5.5" fill="#34d399" opacity="0.22" />
      ))}
      <text x="317" y="142" textAnchor="middle" fill="var(--muted)" fontSize="9.8">تظهر مناطق التركز والكثافة بوضوح</text>
    </svg>
  );
}

/** Honest vs Misleading chart (Data Storytelling) */
export function DataStorytellingSvg() {
  return (
    <svg viewBox="0 0 430 170" className="w-full h-auto max-w-[430px] mx-auto" role="img" aria-label="الفرق بين الرسم الصادق والرسم المضلل">
      {/* Right (Honest) */}
      <rect x="10" y="12" width="195" height="146" rx="10" fill="rgba(52,211,153,0.07)" stroke="#34d399" strokeWidth="1.4" />
      <text x="107" y="32" textAnchor="middle" fill="#34d399" fontSize="11.5" fontWeight="700">✓ رسم صادق (محور يبدأ من 0)</text>
      <line x1="36" y1="124" x2="184" y2="124" stroke="var(--ink-soft)" strokeWidth="1.2" />
      <text x="26" y="126" textAnchor="end" fill="var(--muted)" fontSize="9">0</text>
      <rect x="50" y="82" width="28" height="42" rx="4" fill="#60a5fa" />
      <text x="64" y="77" textAnchor="middle" fill="var(--ink)" fontSize="9.5">60</text>
      <rect x="94" y="75" width="28" height="49" rx="4" fill="#34d399" />
      <text x="108" y="70" textAnchor="middle" fill="var(--ink)" fontSize="9.5">70</text>
      <rect x="138" y="64" width="28" height="60" rx="4" fill="#a78bfa" />
      <text x="152" y="59" textAnchor="middle" fill="var(--ink)" fontSize="9.5">85</text>
      <text x="107" y="146" textAnchor="middle" fill="var(--muted)" fontSize="9.5">يعرض النمط الحقيقي بأمانة</text>

      {/* Left (Misleading) */}
      <rect x="225" y="12" width="195" height="146" rx="10" fill="rgba(251,113,133,0.07)" stroke="#fb7185" strokeWidth="1.4" />
      <text x="322" y="32" textAnchor="middle" fill="#fb7185" fontSize="11.5" fontWeight="700">✗ رسم مضلل (حذف جزء من المحور)</text>
      <line x1="255" y1="124" x2="399" y2="124" stroke="var(--ink-soft)" strokeWidth="1.2" />
      <text x="249" y="126" textAnchor="end" fill="#fb7185" fontSize="9">58</text>
      <rect x="268" y="114" width="28" height="10" rx="3" fill="#fb7185" opacity="0.65" />
      <text x="282" y="109" textAnchor="middle" fill="var(--ink)" fontSize="9.5">60</text>
      <rect x="312" y="88" width="28" height="36" rx="3" fill="#fb7185" opacity="0.8" />
      <text x="326" y="83" textAnchor="middle" fill="var(--ink)" fontSize="9.5">70</text>
      <rect x="356" y="50" width="28" height="74" rx="3" fill="#fb7185" />
      <text x="370" y="45" textAnchor="middle" fill="var(--ink)" fontSize="9.5">85</text>
      <text x="322" y="146" textAnchor="middle" fill="var(--muted)" fontSize="9.5">يضخّم الفرق ويشوّه النمط الحقيقي!</text>
    </svg>
  );
}
