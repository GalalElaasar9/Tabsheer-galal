// Board scenes · Unit 6 · Lesson 1 · Part 1: Intro, Statistical Inference, & Estimation
import type { FrameDef } from '../../board/types';
import { Box, Doodle, Heading, Line, Num, Place, Scene, Txt, Underline } from '../../sketch/Sketch';
import { PointVsIntervalSvg, PopulationSampleInferenceSvg, Unit6RoadmapSvg } from './visuals';

const STOPS = [
  'علاقة الوحدة السادسة بالخامسة',
  'مشكلة الـ 1000 طالب vs 100',
  'تعريف الاستدلال الإحصائي',
  'التقدير vs اختبار الفرضيات',
  'التقدير النقطي (80)',
  'التقدير الفاصل (78–82)',
  'فترة الثقة (95% vs 99%)',
  'اختبار الفرضيات (H0 و H1)',
  'تقييم الدليل ضد فرضية العدم',
  'بنك الأسئلة والتقييم 🏁',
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
        <p><b>الدرس الأول (6-1): الاستدلال الإحصائي</b></p>
        <p>الصف الثاني الثانوي (بكالوريا) · الفصل السادس: تحليل البيانات والتواصل.</p>
        <p>نتعلم كيف نستخدم بيانات العينة لتقدير خصائص المجتمع (التقدير النقطي والفاصل وفترة الثقة) واختبار الفرضيات (H0 و H1).</p>
      </>
    ),
    render: () => (
      <Scene>
        <Txt x={640} y={110} size={28} c="purple">الصف الثاني الثانوي · بكالوريا · الفصل السادس · الدرس الأول (6-1)</Txt>
        <Txt x={640} y={205} size={58}>الاستدلال الإحصائي</Txt>
        <Txt x={640} y={272} size={42} c="blue">التقدير · فترة الثقة · اختبار الفرضيات</Txt>
        <Underline x={360} y={312} w={560} c="blue" />
        <Txt x={640} y={360} size={30} c="blue">Statistical Inference · Estimation &amp; Hypothesis Testing</Txt>

        {[
          ['🎯', 'الاستدلال من العينة'],
          ['📌', 'التقدير النقطي'],
          ['↔️', 'التقدير الفاصل'],
          ['📊', 'فترة الثقة 95%'],
          ['⚖️', 'اختبار الفرضيات'],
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
        <p><b>خريطة محطات الدرس:</b> 10 محطات تبدأ بربط الوحدة السادسة بالخامسة، ثم مفهوم الاستدلال الإحصائي، والتقدير النقطي والفاصل، وفترة الثقة 95%، واختبار الفرضيات H0 و H1.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading>خريطة محطات الاستدلال الإحصائي 🗺️</Heading>
        <Box x={110} y={135} w={1060} h={95} c="pink" fill="pink" size={22} tc="ink">
          ❓ إزاي نستخدم بيانات عينة صغيرة للاستنتاج عن المجتمع كله مع مراعاة عدم اليقين؟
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
  // Slide 3: علاقة الوحدة السادسة بالخامسة + مقدمة الاستدلال الإحصائي (1000 vs 100)
  {
    id: 'intro-inference',
    title: '١ و ٢ · مفهوم الاستدلال الإحصائي',
    scene: true,
    notes: (
      <>
        <p><b>علاقة الوحدة السادسة بالخامسة:</b> بعد جمع البيانات وتنظيفها وتجهيزها في الوحدة الخامسة، نستخدم في السادسة الإحصاء للاستنتاج (6-1)، والانحدار للتنبؤ (6-2)، والرسوم البيانية للتواصل (6-3).</p>
        <p><b>الاستدلال الإحصائي (Statistical Inference):</b> استخدام بيانات عينة لتقدير خصائص المجتمع أو اختبار ادعاءات عنه، مع مراعاة عدم اليقين وشروط تصميم الدراسة.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="من تجهيز البيانات إلى الاستنتاج عن المجتمع كله (1000 طالب) عبر العينة (100 طالب)">
          ١ · الاستدلال الإحصائي (Statistical Inference) 🎯
        </Heading>

        {/* Top Left: Unit 6 Roadmap SVG */}
        <Place x={60} y={108} w={480} h={255} at={1}>
          <div className="p-2.5 rounded-2xl bg-[var(--surface-2)] border border-sky-500/40 h-full flex items-center justify-center shadow-sm">
            <Unit6RoadmapSvg size={355} />
          </div>
        </Place>

        {/* Top Right: School 1000 vs 100 & Inference Definition */}
        <Place x={560} y={108} w={660} h={255} at={1}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-emerald-500/50 h-full flex flex-col justify-between shadow-md text-right font-sans" dir="rtl">
            <div>
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-1.5 mb-2">
                <span className="font-black text-sm text-emerald-400">📌 يعني إيه الاستدلال الإحصائي؟</span>
                <span className="text-[10px] text-[var(--muted)] font-mono">Statistical Inference</span>
              </div>
              <p className="text-[11px] text-emerald-200 font-bold leading-relaxed mb-1.5 p-2 rounded-xl bg-emerald-950/35 border border-emerald-500/40">
                <span className="text-emerald-400 font-black">التعريف <span className="text-[9.5px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>: </span>
                استخدام بيانات عينة لتقدير خصائص المجتمع أو اختبار ادعاءات عنه، مع مراعاة عدم اليقين وشروط تصميم الدراسة.
              </p>
            </div>
            <div className="p-2.5 rounded-xl bg-[var(--board-bg)] border border-sky-500/30 text-xs font-bold text-[var(--text)]">
              🏫 <span className="text-sky-300">مثال المدرسة:</span> مدير المدرسة عنده <span className="text-sky-300">1000 طالب</span>؛ بدل تصحيح الكل، اختار <span className="text-emerald-300">100 طالب</span> وحسب متوسطهم لتقدير متوسط المدرسة كلها — مع وجود قدر من <span className="text-amber-300">عدم اليقين</span>!
            </div>
          </div>
        </Place>

        {/* Bottom Left: Population -> Sample -> Inference SVG */}
        <Place x={60} y={378} w={560} h={282} at={2}>
          <div className="p-2.5 rounded-2xl bg-[var(--surface-2)] border border-emerald-500/40 h-full flex items-center justify-center shadow-sm">
            <PopulationSampleInferenceSvg size={380} />
          </div>
        </Place>

        {/* Bottom Right: Mobile Hours Example & 3 Terms */}
        <Place x={640} y={378} w={580} h={282} at={3}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-purple-500/50 h-full flex flex-col justify-between shadow-md text-right font-sans" dir="rtl">
            <div>
              <span className="font-black text-sm text-purple-400 block mb-1.5">📱 مثال: متوسط استخدام الموبايل يومياً</span>
              <p className="text-xs text-[var(--text)] font-bold mb-2.5">
                من مدرسة فيها 1000 طالب، اخترت 100 طالب فكان متوسط استخدامهم <span className="text-emerald-300">4 ساعات يومياً</span> ➔ استخدام متوسط العينة لتقدير متوسط المجتمع!
              </p>
            </div>

            <div className="space-y-1.5 text-xs font-bold">
              <div className="p-2 rounded-xl bg-[var(--board-bg)] border border-sky-500/30">
                • <span className="text-sky-300">المجتمع الإحصائي:</span> كل الطلاب الـ 1000.
              </div>
              <div className="p-2 rounded-xl bg-[var(--board-bg)] border border-emerald-500/30">
                • <span className="text-emerald-300">العينة:</span> الطلاب الـ 100.
              </div>
              <div className="p-2 rounded-xl bg-[var(--board-bg)] border border-amber-500/30">
                • <span className="text-amber-300">الاستدلال الإحصائي:</span> استخدام بيانات الـ 100 للاستنتاج عن الـ 1000.
              </div>
            </div>
          </div>
        </Place>
      </Scene>
    ),
  },

  // Slide 4: 3. النهجان الأساسيان + 4. التقدير النقطي + 5. التقدير الفاصل
  {
    id: 'estimation-approaches',
    title: '٣ و ٤ و ٥ · التقدير النقطي والتقدير الفاصل',
    scene: true,
    notes: (
      <>
        <p><b>النهجان الأساسيان للاستدلال الإحصائي:</b> 1) التقدير (Estimation)، 2) اختبار الفرضيات (Hypothesis Testing).</p>
        <p><b>التقدير النقطي (Point Estimation):</b> تقدير خاصية للمجتمع بقيمة واحدة محسوبة من العينة (مثال: 70,80,90,80,80 ➔ المتوسط = 80). سهل الفهم والمقارنة لكنه لا يظهر مدى عدم اليقين.</p>
        <p><b>التقدير الفاصل (Interval Estimation):</b> تقدير خاصية المجتمع على شكل مدى من القيم (مثل بين 78 و 82)، وهو أفضل في إظهار عدم اليقين.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="التقدير النقطي (قيمة واحدة: 80) vs التقدير الفاصل (مدى من القيم: 78 إلى 82)">
          ٢ · النهجان الأساسيان: التقدير النقطي والفاصل 📊
        </Heading>

        {/* Top Strip: Two Approaches */}
        <Place x={60} y={108} w={1160} h={82} at={1}>
          <div className="grid grid-cols-2 gap-4 h-full text-right font-sans" dir="rtl">
            <div className="p-2.5 rounded-2xl bg-emerald-950/30 border-2 border-emerald-500/60 flex items-center justify-between">
              <div>
                <span className="font-black text-xs text-emerald-400 block">1. التقدير (Estimation) — نركز عليه الآن</span>
                <span className="text-xs text-[var(--text)] font-bold">مثال: ما متوسط درجات جميع الطلاب المتوقع؟</span>
              </div>
              <span className="text-xl">🎯</span>
            </div>
            <div className="p-2.5 rounded-2xl bg-indigo-950/30 border border-indigo-500/50 flex items-center justify-between">
              <div>
                <span className="font-black text-xs text-indigo-400 block">2. اختبار الفرضيات (Hypothesis Testing)</span>
                <span className="text-xs text-[var(--text)] font-bold">مثال: هل طريقة التدريس الجديدة تحقق درجات أعلى من القديمة؟</span>
              </div>
              <span className="text-xl">⚖️</span>
            </div>
          </div>
        </Place>

        {/* Left: Point vs Interval SVG */}
        <Place x={60} y={204} w={540} h={345} at={2}>
          <div className="p-3 rounded-2xl bg-[var(--surface-2)] border border-amber-500/40 h-full flex items-center justify-center shadow-sm">
            <PointVsIntervalSvg size={445} />
          </div>
        </Place>

        {/* Right: Point vs Interval Details */}
        <Place x={620} y={204} w={600} h={345} at={2}>
          <div className="grid grid-rows-2 gap-3 h-full text-right font-sans" dir="rtl">
            <div className="p-3.5 rounded-2xl bg-[var(--surface-2)] border-2 border-sky-500/50 flex flex-col justify-between shadow-md">
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-1">
                <span className="font-black text-xs text-sky-400">📌 التقدير النقطي (Point Estimation): قيمة واحدة</span>
                <span className="font-mono text-xs text-emerald-300 font-bold" dir="ltr">(70+80+90+80+80)/5 = 80</span>
              </div>
              <p className="text-[11px] text-[var(--text)] font-bold m-0 leading-relaxed">
                <span className="text-sky-300 font-black">التعريف <span className="text-[9.5px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>: </span>تقدير خاصية للمجتمع بقيمة واحدة تُحسب من العينة. (مثال: القيمة <span className="text-sky-300">80</span>). <span className="text-emerald-300">مميزاته:</span> سهل الفهم والمقارنة، لكن <span className="text-rose-300">مشكلته:</span> لا يُظهر مدى عدم اليقين.
              </p>
            </div>

            <div className="p-3.5 rounded-2xl bg-[var(--surface-2)] border-2 border-emerald-500/50 flex flex-col justify-between shadow-md">
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-1">
                <span className="font-black text-xs text-emerald-400">↔️ التقدير الفاصل (Interval Estimation): مدى من القيم</span>
                <span className="font-mono text-xs text-emerald-300 font-bold">78 ➔ 82</span>
              </div>
              <p className="text-[11px] text-[var(--text)] font-bold m-0 leading-relaxed">
                <span className="text-emerald-300 font-black">التعريف <span className="text-[9.5px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>: </span>تقدير أن خصائص المجتمع تقع ضمن مدى معين (فاصل)، مثل أن يقع متوسط الدرجات بين <b>78 و 82</b>. لذلك هو أفضل في إظهار مدى عدم اليقين!
              </p>
            </div>
          </div>
        </Place>

        {/* Bottom Comparison Summary */}
        <Place x={60} y={562} w={1160} h={98} at={3}>
          <div className="p-3.5 rounded-2xl bg-[var(--board-bg)] border border-[var(--border)] h-full grid grid-cols-2 gap-4 items-center text-xs font-bold text-center" dir="rtl">
            <div className="text-sky-300">التقدير النقطي = قيمة واحدة (80) · سهل العرض</div>
            <div className="text-emerald-300">التقدير الفاصل = مدى من القيم (78 إلى 82) · يوضح عدم اليقين بشكل أفضل</div>
          </div>
        </Place>
      </Scene>
    ),
  },
];
