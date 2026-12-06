// Board scenes · Unit 6 · Lesson 3 · Part 1: Intro, Meaning & Functions, Choosing Core Charts
import type { FrameDef } from '../../board/types';
import { Box, Doodle, Heading, Line, Num, Place, Scene, Txt, Underline } from '../../sketch/Sketch';
import { IntroBarVsTableSvg, ThreeChartsSvg } from './visuals';

const STOPS = [
  'الربط بالدرسين السابقين',
  'تعريف تصور البيانات',
  'وظيفتا تصور البيانات',
  'عوامل اختيار الرسم البياني',
  'الأعمدة · الخطي · المبعثر',
  'الخريطة الحرارية ومفتاح الألوان',
  'مخطط المستطيلات والجدولة',
  'مشكلة تداخل النقاط',
  'سرد قصص البيانات والمضلل',
  'تطبيق مدير المدرسة والملخص 🏁',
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
        <p><b>الدرس الثالث (6-3): تصور البيانات والتواصل</b></p>
        <p>الصف الثاني الثانوي (بكالوريا) · الفصل السادس: تحليل البيانات والتواصل.</p>
        <p>نتعلم مفهوم تصور البيانات، وظيفتيه الأساسيتين، اختيار الرسم المناسب (Bar / Line / Scatter / Heatmap / Treemap)، مشكلة تداخل النقاط (Overplotting)، وسرد القصص المستندة إلى البيانات (Data Storytelling).</p>
      </>
    ),
    render: () => (
      <Scene>
        <Txt x={640} y={110} size={28} c="purple">الصف الثاني الثانوي · بكالوريا · الفصل السادس · الدرس الثالث (6-3)</Txt>
        <Txt x={640} y={205} size={56}>تصور البيانات والتواصل</Txt>
        <Txt x={640} y={272} size={38} c="blue">الرسوم البيانية · البيانات متعددة المتغيرات · سرد قصص البيانات</Txt>
        <Underline x={330} y={312} w={620} c="blue" />
        <Txt x={640} y={360} size={26} c="blue">Data Visualization · Heatmap · Treemap · Overplotting · Data Storytelling</Txt>

        {[
          ['📊', 'الأعمدة والخطي والمبعثر'],
          ['🗺️', 'الخريطة الحرارية'],
          ['🧩', 'مخطط المستطيلات'],
          ['🫧', 'تداخل النقاط'],
          ['📖', 'سرد قصص البيانات'],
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
        <p><b>خريطة محطات الدرس:</b> 10 محطات تغطي الربط بالدرسين السابقين، تعريف تصور البيانات ووظيفتيه، اختيار الرسم المناسب، البيانات متعددة المتغيرات، Overplotting، سرد قصص البيانات، وتطبيق مدير المدرسة.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading>خريطة محطات تصور البيانات والتواصل 🗺️</Heading>
        <Box x={110} y={135} w={1060} h={95} c="pink" fill="pink" size={22} tc="ink">
          ❓ إزاي نحول الأرقام والنتائج من مجرد جداول صامتة إلى رسوم بيانية صادقة تساعدنا نفهم البيانات ونوصلها للآخرين بوضوح؟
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
  {
    id: 'intro-visualization-meaning',
    title: 'مقدمة الدرس وتعريف تصور البيانات ووظيفتاه',
    scene: true,
    notes: (
      <>
        <p><b>١. الربط بالدرسين السابقين + ٢. معنى تصور البيانات ووظيفتاه</b></p>
        <p>نربط الاستدلال الإحصائي (6-1) وتحليل الانحدار (6-2) بتصور البيانات (6-3) عبر مثال متوسطات الصفوف ومدير المدرسة، ثم نعرض التعريف الرسمي ووظيفتي تصور البيانات وجدول المقارنة.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading>١ &amp; ٢ · من الأرقام المجردة إلى تصور البيانات (Data Visualization) 📊</Heading>

        <Place x={50} y={108} w={575} h={590}>
          <div className="grid gap-2.5 text-right" dir="rtl">
            <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-2.5">
              <div className="font-bold text-amber-300 text-[13.5px]">🔗 ١. مقدمة الدرس — الربط بالدرسين السابقين</div>
              <p className="text-[12.5px] leading-relaxed mt-1">
                في مشروع المدرسة: بالدرس الأول استخدمنا <b>الاستدلال الإحصائي</b> لنستنتج معلومات عن الطلاب، وفي الدرس الثاني استخدمنا <b>تحليل الانحدار</b> لنتوقع درجات الطلاب أو المبيعات.
              </p>
              <div className="mt-1.5 text-[12px] bg-black/25 rounded-lg p-2">
                <div>لو وصلت لنتائج: متوسط الصف الأول <b>75</b> · الثاني <b>82</b> · الثالث <b>90</b>، وعرضتها أرقاماً فقط على مدير المدرسة فسيحتاج وقتاً للمقارنة؛ أما عند تحويلها لرسم بياني بالأعمدة (مثلاً درجات المواد <b>85، 78، 92</b>) فيرى المدير الفرق بسرعة!</div>
              </div>
              <div className="mt-1.5"><IntroBarVsTableSvg /></div>
            </div>

            <div className="rounded-xl border border-sky-500/40 bg-sky-500/10 p-2.5">
              <div className="font-bold text-sky-300 text-[13.5px]">
                💡 ٢. تعريف تصور البيانات <span className="text-[9.5px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>
              </div>
              <p className="text-[12.5px] leading-relaxed mt-1">
                <b>التعريف <span className="text-[9.5px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>:</b> تمثيل البيانات كرسوم بيانية أو أشكال بحيث يمكن إدراك السمات التي يصعب قراءتها من الأرقام وحدها بصرياً.
              </p>
              <p className="text-[12px] text-[var(--muted)] mt-1">
                <b>بمعنى أبسط:</b> بدل ما تعرض 1000 رقم في جدول، تحوّلها لرسم بياني يساعدك تفهم المعلومات بسرعة وتوصلها للآخرين.
              </p>
            </div>
          </div>
        </Place>

        <Place x={645} y={108} w={585} h={590}>
          <div className="grid gap-2.5 text-right" dir="rtl">
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-2.5">
              <div className="font-bold text-emerald-300 text-[13.5px]">
                🔍 الوظيفة الأولى: تعميق فهم المحلل نفسه <span className="text-[9.5px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>
              </div>
              <p className="text-[12px] mt-1 leading-relaxed">
                <b>التعريف <span className="text-[9.5px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>:</b> إدراك توزيع البيانات واتجاهاتها والقيم الشاذة وغيرها بصرياً واكتساب رؤى.
              </p>
              <ul className="text-[12px] list-disc pr-4 mt-1 space-y-0.5">
                <li>ملاحظة الأنماط، اكتشاف الاتجاهات، ملاحظة القيم الشاذة، وفهم العلاقات بين المتغيرات.</li>
                <li><b>مثال:</b> جدول درجات الطلاب على مدار <b>10 شهور</b> يصعب قراءة اتجاهه رقمياً، لكن برسم خطي يتضح هل الدرجات تزيد أم تقل.</li>
              </ul>
            </div>

            <div className="rounded-xl border border-purple-500/40 bg-purple-500/10 p-2.5">
              <div className="font-bold text-purple-300 text-[13.5px]">
                📢 الوظيفة الثانية: توصيل البيانات للآخرين <span className="text-[9.5px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>
              </div>
              <p className="text-[12px] mt-1 leading-relaxed">
                <b>التعريف <span className="text-[9.5px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>:</b> عرض النتائج والاستنتاجات مع ما يدعمها، بطريقة واضحة للجمهور.
              </p>
              <p className="text-[12px] mt-1">
                <b>مثال:</b> مدير المدرسة (جمهور غير متخصص في تحليل البيانات) لا يحتاج رؤية كل الأرقام الأصلية، بل رسم واضح يبيّن له متوسط درجات كل صف.
              </p>
            </div>

            <div className="rounded-xl border border-white/15 bg-black/25 p-2.5">
              <div className="font-bold text-[13px] mb-1.5">⚖️ الفرق بين الوظيفتين</div>
              <table className="w-full text-[11.5px] border-collapse">
                <thead>
                  <tr className="border-b border-white/15 text-sky-300">
                    <th className="py-1 px-2 text-right">تعميق فهم المحلل</th>
                    <th className="py-1 px-2 text-right">توصيل البيانات للآخرين</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  <tr>
                    <td className="py-1 px-2">مساعدة المحلل على اكتشاف الأنماط</td>
                    <td className="py-1 px-2">مساعدة الجمهور على فهم النتائج</td>
                  </tr>
                  <tr>
                    <td className="py-1 px-2">التركيز على الاستكشاف والتحليل</td>
                    <td className="py-1 px-2">التركيز على التوضيح والتواصل</td>
                  </tr>
                  <tr>
                    <td className="py-1 px-2">اكتشاف الاتجاهات والقيم الشاذة</td>
                    <td className="py-1 px-2">عرض الاستنتاجات والمقارنات</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </Place>
      </Scene>
    ),
  },
  {
    id: 'choosing-chart-types',
    title: 'اختيار الرسم البياني المناسب وأشهر ٣ رسوم',
    scene: true,
    notes: (
      <>
        <p><b>٣. اختيار الرسم البياني المناسب</b></p>
        <p>نستعرض العوامل الخمسة لاختيار الرسم، ثم أشهر 3 رسوم: Bar Chart (الأعمدة)، Line Chart (الخطي)، وScatter Plot (المبعثر) مع أمثلتها وجدول المقارنة.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading>٣ · اختيار الرسم البياني المناسب وأشهر ٣ رسوم أساسية 📈</Heading>

        <Place x={50} y={108} w={1180} h={590}>
          <div className="grid gap-2.5 text-right" dir="rtl">
            {/* 5 Factors */}
            <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 px-3.5 py-2 flex flex-wrap items-center justify-between gap-2">
              <div className="font-bold text-amber-300 text-[13px]">🎯 مش كل البيانات ينفع نعرضها بنفس الرسم — نختار الرسم حسب ٥ عوامل:</div>
              <div className="flex flex-wrap gap-1.5 text-[12px]">
                {['نوع البيانات', 'السؤال المطلوب', 'الجمهور المستهدف', 'عدد المتغيرات', 'نوع المقارنة المطلوبة'].map(f => (
                  <span key={f} className="px-2.5 py-0.5 rounded-full bg-black/30 border border-amber-400/30">{f}</span>
                ))}
              </div>
            </div>

            {/* 3 Cards for Bar, Line, Scatter */}
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-xl border border-sky-500/40 bg-sky-500/10 p-2.5">
                <div className="font-bold text-sky-300 text-[13.5px]">أولاً: الرسم بالأعمدة (Bar Chart)</div>
                <p className="text-[12px] mt-1"><b>الاستخدام:</b> المقارنة بين الفئات.</p>
                <div className="mt-1.5 rounded-lg bg-black/25 p-2 text-[11.5px]">
                  <div className="font-bold text-sky-200 mb-1">مثال: مقارنة متوسط درجات ٣ فصول</div>
                  <div className="flex justify-between"><span>الفصل الأول: <b>75</b></span><span>الثاني: <b>82</b></span><span>الثالث: <b>90</b></span></div>
                </div>
                <p className="text-[11.5px] text-emerald-300 mt-1.5"><b>متى أستخدمه؟</b> لما يكون هدفي مقارنة قيم بين فئات مختلفة.</p>
              </div>

              <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-2.5">
                <div className="font-bold text-emerald-300 text-[13.5px]">ثانياً: الرسم الخطي (Line Chart)</div>
                <p className="text-[12px] mt-1"><b>الاستخدام:</b> عرض التغيّر عبر الزمن أو ترتيب معين.</p>
                <div className="mt-1.5 rounded-lg bg-black/25 p-2 text-[11.5px]">
                  <div className="font-bold text-emerald-200 mb-1">مثال: درجات طالب في ٥ اختبارات</div>
                  <div>الأول <b>60</b> ← الثاني <b>65</b> ← الثالث <b>75</b> ← الرابع <b>80</b> ← الخامس <b>90</b> (تحسّن مستمر)</div>
                </div>
                <p className="text-[11.5px] text-emerald-300 mt-1.5"><b>متى أستخدمه؟</b> لما أتابع التغيرات والاتجاهات مع الوقت.</p>
              </div>

              <div className="rounded-xl border border-purple-500/40 bg-purple-500/10 p-2.5">
                <div className="font-bold text-purple-300 text-[13.5px]">ثالثاً: المخطط المبعثر (Scatter Plot)</div>
                <p className="text-[12px] mt-1"><b>الاستخدام:</b> دراسة العلاقة بين متغيرين كميين.</p>
                <div className="mt-1.5 rounded-lg bg-black/25 p-2 text-[11.5px]">
                  <div className="font-bold text-purple-200 mb-1">مثال: ساعات المذاكرة (أفقي) × الدرجات (رأسي)</div>
                  <div>كل طالب = نقطة. من يذاكرون أكثر يحققون درجات أعلى. <span className="text-rose-300 font-bold">⚠️ تنبيه: ده ارتباط، مش إثبات للسببية!</span></div>
                </div>
                <p className="text-[11.5px] text-emerald-300 mt-1.5"><b>متى أستخدمه؟</b> لما عايز أشوف العلاقة أو الارتباط بين متغيرين كميين.</p>
              </div>
            </div>

            {/* Visual + Comparison table */}
            <div className="grid grid-cols-12 gap-3 items-center">
              <div className="col-span-7 rounded-xl border border-white/10 bg-black/20 p-2">
                <ThreeChartsSvg />
              </div>
              <div className="col-span-5 rounded-xl border border-white/15 bg-black/25 p-2.5">
                <div className="font-bold text-[13px] mb-1.5">📋 مقارنة سريعة بين الرسوم الثلاثة</div>
                <table className="w-full text-[11.5px] border-collapse">
                  <thead>
                    <tr className="border-b border-white/15 text-amber-300">
                      <th className="py-1 px-2 text-right">الرسم</th>
                      <th className="py-1 px-2 text-right">الهدف الأساسي</th>
                      <th className="py-1 px-2 text-right">مثال</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    <tr>
                      <td className="py-1.5 px-2 font-bold text-sky-300" dir="ltr">Bar Chart</td>
                      <td className="py-1.5 px-2">مقارنة فئات</td>
                      <td className="py-1.5 px-2">درجات ٣ فصول</td>
                    </tr>
                    <tr>
                      <td className="py-1.5 px-2 font-bold text-emerald-300" dir="ltr">Line Chart</td>
                      <td className="py-1.5 px-2">تغيّر عبر الزمن</td>
                      <td className="py-1.5 px-2">تطور الدرجات عبر الشهور</td>
                    </tr>
                    <tr>
                      <td className="py-1.5 px-2 font-bold text-purple-300" dir="ltr">Scatter Plot</td>
                      <td className="py-1.5 px-2">علاقة بين متغيرين كميين</td>
                      <td className="py-1.5 px-2">ساعات المذاكرة والدرجات</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </Place>
      </Scene>
    ),
  },
];
