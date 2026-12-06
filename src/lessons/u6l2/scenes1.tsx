// Board scenes · Unit 6 · Lesson 2 · Part 1: Intro, Variables, Simple/Multiple Regression, Least Squares
import type { FrameDef } from '../../board/types';
import { Box, Doodle, Heading, Line, Num, Place, Scene, Txt, Underline } from '../../sketch/Sketch';
import { LeastSquaresResidualSvg, RegressionScatterSvg, SimpleSlopeInterceptSvg } from './visuals';

const STOPS = [
  'الربط بالدرس الأول (الآيس كريم)',
  'تعريف تحليل الانحدار',
  'متغير الاستجابة والتفسيري',
  'الانحدار البسيط (y = ax + b)',
  'الانحدار المتعدد',
  'المربعات الصغرى والمتبقي',
  'مؤشرات التقييم: R² و RMSE و MAE',
  'الارتباط والسببية',
  'تطبيق مقصف المدرسة',
  'ملخص الدرس والتقييم 🏁',
];

const STOP_PTS: [number, number][] = [
  [1100, 330], [900, 330], [700, 330], [500, 330], [300, 330],
  [300, 545], [500, 545], [700, 545], [900, 545], [1100, 545],
];

export const intro: FrameDef[] = [
  {
    id: 'cover',
    title: 'الغلاف',
    scene: true,
    notes: (
      <>
        <p><b>الدرس الثاني (6-2): استخدام تحليل الانحدار وتقييمه</b></p>
        <p>الصف الثاني الثانوي (بكالوريا) · الفصل السادس: تحليل البيانات والتواصل.</p>
        <p>نتعلم بناء نماذج الانحدار البسيط والمتعدد للتنبؤ، وطريقة المربعات الصغرى، ومؤشرات التقييم (R² و RMSE و MAE)، والفرق بين الارتباط والسببية.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Txt x={640} y={110} size={28} c="purple">الصف الثاني الثانوي · بكالوريا · الفصل السادس · الدرس الثاني (6-2)</Txt>
        <Txt x={640} y={205} size={56}>استخدام تحليل الانحدار وتقييمه</Txt>
        <Txt x={640} y={272} size={40} c="blue">النماذج الرياضية · التنبؤ · مؤشرات التقييم · الارتباط والسببية</Txt>
        <Underline x={360} y={312} w={560} c="blue" />
        <Txt x={640} y={360} size={28} c="blue">Regression Analysis · Least Squares · R² · RMSE · MAE</Txt>

        {[
          ['🍦', 'التنبؤ بالمبيعات'],
          ['📐', 'الانحدار البسيط والمتعدد'],
          ['📏', 'المربعات الصغرى'],
          ['📊', 'R² · RMSE · MAE'],
          ['☀️', 'الارتباط vs السببية'],
        ].map(([icon, label], i) => (
          <Doodle
            key={label}
            x={1080 - i * 220}
            y={535}
            icon={icon}
            size={80}
            label={label}
            lsize={18}
            lc="blue"
            at={1}
            delay={i * 0.2}
          />
        ))}
      </Scene>
    ),
  },
  {
    id: 'journey',
    title: 'رحلة الدرس',
    scene: true,
    notes: (
      <>
        <p><b>خريطة محطات الدرس:</b> 10 محطات تغطي تحليل الانحدار، المتغير التفسيري والاستجابة، الانحدار البسيط والمتعدد، المربعات الصغرى والمتبقي، R² و RMSE و MAE، الارتباط والسببية، وتطبيق مقصف المدرسة.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading>خريطة محطات تحليل الانحدار وتقييمه 🗺️</Heading>
        <Box x={110} y={135} w={1060} h={95} c="pink" fill="pink" size={22} tc="ink">
          ❓ إزاي نبني نموذجاً رياضياً يصف العلاقة بين المتغيرات للتنبؤ بالمستقبل ونقيّم دقته بدون خلط الارتباط بالسببية؟
        </Box>
        <Line at={1} c="ink" sw={3} dashed pts={[...STOP_PTS.slice(0, 5), [200, 330], [140, 438], [200, 545], ...STOP_PTS.slice(5)]} />
        {STOP_PTS.map(([x, y], i) => (
          <span key={i} className="contents">
            <Num at={1} delay={i * 0.1} x={x} y={y} n={i + 1} c="purple" />
            <Txt at={1} delay={i * 0.1} x={x} y={y + 48} size={14}>{STOPS[i]}</Txt>
          </span>
        ))}
      </Scene>
    ),
  },
];

export const part1: FrameDef[] = [
  // Slide 3: 1. مقدمة (الآيس كريم) + 2. تحليل الانحدار + 3. المتغير التفسيري ومتغير الاستجابة
  {
    id: 'regression-variables',
    title: '١ و ٢ و ٣ · تحليل الانحدار ومتغير الاستجابة والتفسيري',
    scene: true,
    notes: (
      <>
        <p><b>تحليل الانحدار (Regression Analysis):</b> طريقة لبناء نموذج رياضي يصف العلاقة المقدرة بين متغير استجابة ومتغير أو أكثر من المتغيرات التفسيرية.</p>
        <p><b>متغير الاستجابة (Response Variable):</b> المتغير الذي نحاول تفسيره أو التنبؤ بقيمته (المبيعات).</p>
        <p><b>المتغير التفسيري (Explanatory Variable):</b> المتغير الذي نستخدمه للمساعدة في تفسير أو توقع متغير الاستجابة (درجة الحرارة). وجوده في النموذج لا يعني أنه سبب مؤكد للنتيجة!</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="بناء نموذج رياضي يصف العلاقة بين المتغير التفسيري ومتغير الاستجابة للتنبؤ">
          ١ · تحليل الانحدار ومتغيراته 🍦
        </Heading>

        {/* Left: Ice Cream Scatter Plot SVG */}
        <Place x={60} y={108} w={560} h={375} at={1}>
          <div className="p-3 rounded-2xl bg-[var(--surface-2)] border border-amber-500/40 h-full flex items-center justify-center shadow-sm">
            <RegressionScatterSvg size={465} />
          </div>
        </Place>

        {/* Right: Definitions & Variables */}
        <Place x={640} y={108} w={580} h={375} at={2}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-amber-500/50 h-full flex flex-col justify-between shadow-md text-right font-sans" dir="rtl">
            <div>
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-1.5 mb-2">
                <span className="font-black text-sm text-amber-400">📈 يعني إيه تحليل الانحدار (Regression Analysis)؟</span>
                <span className="text-[10px] text-[var(--muted)] font-mono">Predictive Model</span>
              </div>
              <p className="text-[11px] text-amber-200 font-bold leading-relaxed mb-2 p-2 rounded-xl bg-amber-950/35 border border-amber-500/40">
                <span className="text-amber-400 font-black">التعريف <span className="text-[9.5px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>: </span>
                طريقة لبناء نموذج رياضي يصف العلاقة المقدرة بين متغير استجابة ومتغير أو أكثر من المتغيرات التفسيرية.
              </p>

              <div className="space-y-2 text-xs font-bold">
                <div className="p-2.5 rounded-xl bg-emerald-950/30 border border-emerald-500/40">
                  <span className="text-emerald-400 font-black block mb-0.5">أولاً: متغير الاستجابة (Response Variable)</span>
                  <span className="text-[var(--text)]">المتغير الذي يحاول النموذج تفسيره أو التنبؤ بقيمته (النتيجة / التابع — مثال: مبيعات الآيس كريم).</span>
                </div>
                <div className="p-2.5 rounded-xl bg-sky-950/30 border border-sky-500/40">
                  <span className="text-sky-400 font-black block mb-0.5">ثانياً: المتغير التفسيري (Explanatory Variable)</span>
                  <span className="text-[var(--text)]">متغير نستخدمه للمساعدة على التفسير أو التنبؤ، ولا يمثل سببًا مثبتًا بمجرد دخوله النموذج (مثال: درجة الحرارة).</span>
                </div>
              </div>
            </div>
          </div>
        </Place>

        {/* Bottom Critical Note */}
        <Place x={60} y={498} w={1160} h={162} at={3}>
          <div className="p-4 rounded-2xl bg-rose-950/25 border-2 border-rose-500/60 h-full flex items-center justify-between gap-4 shadow-md text-right font-sans" dir="rtl">
            <div className="flex-1">
              <span className="font-black text-sm text-rose-400 block mb-1.5">⚠️ خلي بالك من نقطة مهمة جداً:</span>
              <p className="text-sm text-[var(--text)] font-bold m-0 leading-relaxed">
                وجود متغير تفسيري في نموذج الانحدار <span className="text-rose-300 underline">لا يعني أنه سبب مؤكد</span> لحدوث النتيجة! فارتباط درجة الحرارة بزيادة مبيعات الآيس كريم لا يعني أن كل تغير في المبيعات سببه درجة الحرارة وحدها.
              </p>
            </div>
          </div>
        </Place>
      </Scene>
    ),
  },

  // Slide 4: 4. الانحدار البسيط (Simple) & 5. الانحدار المتعدد (Multiple)
  {
    id: 'simple-vs-multiple',
    title: '٤ و ٥ · الانحدار البسيط والانحدار المتعدد',
    scene: true,
    notes: (
      <>
        <p><b>الانحدار البسيط (Simple Regression):</b> استخدام متغير تفسيري واحد (y = ax + b). مثال: y = 5x + 10 عند x = 20 ➔ y = 110. الميل 5 يعني زيادة 5 وحدات في المبيعات لكل زيادة درجة واحدة في الحرارة.</p>
        <p><b>الانحدار المتعدد (Multiple Regression):</b> استخدام متغيرين تفسيريين أو أكثر (y = a1x1 + a2x2 + b) مثل الحرارة وعدد الزبائن واليوم والعروض.</p>
        <p><b>تنبيه:</b> إضافة متغيرات أكثر لا يعني بالضرورة تنبؤاً أفضل؛ لا بد من اختيار المتغيرات المناسبة وتقييم النموذج.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="الانحدار البسيط (متغير واحد: y = ax + b) vs الانحدار المتعدد (أكثر من متغير)">
          ٢ · الانحدار البسيط والانحدار المتعدد 📐
        </Heading>

        {/* Left: Simple Slope & Intercept SVG */}
        <Place x={60} y={108} w={540} h={375} at={1}>
          <div className="p-3 rounded-2xl bg-[var(--surface-2)] border border-sky-500/40 h-full flex items-center justify-center shadow-sm">
            <SimpleSlopeInterceptSvg size={450} />
          </div>
        </Place>

        {/* Right: Simple vs Multiple Details */}
        <Place x={620} y={108} w={600} h={375} at={2}>
          <div className="grid grid-rows-2 gap-3 h-full text-right font-sans" dir="rtl">
            {/* Simple */}
            <div className="p-3.5 rounded-2xl bg-[var(--surface-2)] border-2 border-sky-500/50 flex flex-col justify-between shadow-md">
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-1">
                <span className="font-black text-xs text-sky-400">1. الانحدار البسيط (Simple Regression)</span>
                <span className="font-mono text-xs text-amber-300 font-bold" dir="ltr">y = ax + b</span>
              </div>
              <p className="text-[11px] text-[var(--text)] font-bold m-0">
                <span className="text-sky-400 font-black">التعريف <span className="text-[9.5px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>: </span>نمذجة متغير الاستجابة باستخدام متغير تفسيري واحد وفق خط <span className="font-mono">y = ax + b</span> (<span className="font-mono">a</span> = المعامل/الميل، <span className="font-mono">b</span> = نقطة التقاطع الثابتة).
              </p>
              <div className="text-[11px] text-emerald-300 font-bold">
                مثال: <span className="font-mono" dir="ltr">y = 5x + 10</span> عند <span className="font-mono" dir="ltr">x = 20</span> ➔ <span className="font-mono">y = 110</span>. (الميل 5 = تزيد المبيعات 5 وحدات لكل زيادة درجة واحدة).
              </div>
            </div>

            {/* Multiple */}
            <div className="p-3.5 rounded-2xl bg-[var(--surface-2)] border-2 border-purple-500/50 flex flex-col justify-between shadow-md">
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-1">
                <span className="font-black text-xs text-purple-400">2. الانحدار المتعدد (Multiple Regression)</span>
                <span className="font-mono text-xs text-amber-300 font-bold" dir="ltr">y = a₁x₁ + a₂x₂ + b</span>
              </div>
              <p className="text-[11px] text-[var(--text)] font-bold m-0">
                <span className="text-purple-400 font-black">التعريف <span className="text-[9.5px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>: </span>نمذجة متغير الاستجابة باستخدام عدة متغيرات تفسيرية (مثل: درجة الحرارة + عدد الزبائن + اليوم من الأسبوع + العروض والخصومات).
              </p>
              <div className="text-[11px] text-amber-200 font-bold">
                يعبّر عن علاقات أكثر تعقيداً مقارنة بالانحدار البسيط الأسهل في التفسير.
              </div>
            </div>
          </div>
        </Place>

        {/* Bottom Warning */}
        <Place x={60} y={498} w={1160} h={162} at={3}>
          <div className="p-4 rounded-2xl bg-[var(--safe-soft)] border-2 border-[var(--safe)]/50 h-full flex items-center justify-between gap-4 text-right font-sans" dir="rtl">
            <div className="flex-1">
              <span className="font-black text-sm text-[var(--safe)] block mb-1.5">
                🤔 سؤال مهم: هل إضافة متغيرات أكثر معناها دائماً أن التنبؤ هيكون أفضل؟
              </span>
              <p className="text-xs text-[var(--text)] font-bold m-0 leading-relaxed">
                <span className="text-rose-300 font-black">مش بالضرورة!</span> لازم نختار المتغيرات المناسبة ونقيّم النموذج؛ لأن إضافة معلومات غير مفيدة مش شرط تحسن التنبؤ.
              </p>
            </div>
          </div>
        </Place>
      </Scene>
    ),
  },

  // Slide 5: 6. خط الانحدار وطريقة المربعات الصغرى (Least Squares) والمتبقي (Residual)
  {
    id: 'least-squares-residuals',
    title: '٦ · خط الانحدار وطريقة المربعات الصغرى والمتبقي',
    scene: true,
    notes: (
      <>
        <p><b>المربعات الصغرى (Least Squares):</b> طريقة لتقدير معاملات خط الانحدار بحيث تقلل مجموع مربعات المتبقيات.</p>
        <p><b>المتبقي (Residual):</b> الفرق بين القيمة الفعلية والقيمة المتوقعة (مثال: الفعلية 110 والمتوقعة 100 ➔ المتبقي = 110 - 100 = 10).</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="اختيار خط الانحدار الأنسب بتقليل مجموع مربعات المتبقيات">
          ٣ · المربعات الصغرى (Least Squares) والمتبقي (Residual) 📏
        </Heading>

        {/* Left: Least Squares & Residual SVG */}
        <Place x={60} y={108} w={560} h={375} at={1}>
          <div className="p-3 rounded-2xl bg-[var(--surface-2)] border border-emerald-500/40 h-full flex items-center justify-center shadow-sm">
            <LeastSquaresResidualSvg size={465} />
          </div>
        </Place>

        {/* Right: Definitions & Example */}
        <Place x={640} y={108} w={580} h={375} at={2}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-emerald-500/50 h-full flex flex-col justify-between shadow-md text-right font-sans" dir="rtl">
            <div>
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-1.5 mb-2.5">
                <span className="font-black text-sm text-emerald-400">📏 كيف نختار خط الانحدار المناسب؟</span>
                <span className="text-[10px] text-[var(--muted)] font-mono">Least Squares</span>
              </div>

              <div className="space-y-3 text-xs font-bold">
                <div className="p-3 rounded-xl bg-[var(--board-bg)] border border-sky-500/40">
                  <span className="text-sky-400 font-black block mb-1">1. طريقة المربعات الصغرى (Least Squares):</span>
                  <span className="text-[var(--text)]">طريقة لتقدير معاملات خط الانحدار بحيث تصغّر <span className="text-amber-300">مجموع مربعات المتبقيات</span> إلى أقل ما يمكن.</span>
                </div>

                <div className="p-3 rounded-xl bg-[var(--board-bg)] border border-amber-500/40">
                  <span className="text-amber-400 font-black block mb-1">2. يعني إيه المتبقي (Residual)؟</span>
                  <span className="text-[var(--text)]"><span className="text-amber-300 font-black">التعريف <span className="text-[9.5px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>: </span>الفرق بين القيمة الفعلية والقيمة المتوقعة:</span>
                  <div className="mt-1.5 font-mono text-emerald-300 text-center bg-black/30 p-1.5 rounded-lg" dir="ltr">
                    110 (الفعلية) - 100 (المتوقعة) = 10
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Place>

        {/* Bottom Transition Banner */}
        <Place x={60} y={498} w={1160} h={162} at={3}>
          <div className="p-4 rounded-2xl bg-[var(--board-bg)] border border-[var(--border)] h-full flex items-center justify-between text-right font-sans" dir="rtl">
            <span className="text-sm font-bold text-[var(--text)]">
              💡 كلما كانت أخطاء التنبؤ (المتبقيات) أصغر عموماً، كان النموذج أكثر ملاءمة من هذه الناحية — لكننا نحتاج أيضاً إلى مؤشرات تقييم دقيقة مثل <span className="font-mono text-purple-300">R²</span> و <span className="font-mono text-sky-300">RMSE</span> و <span className="font-mono text-amber-300">MAE</span>!
            </span>
          </div>
        </Place>
      </Scene>
    ),
  },
];
