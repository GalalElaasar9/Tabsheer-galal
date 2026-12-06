// Board scenes · Unit 5 · Lesson 2 · Part 1: Intro, Cleaning & Transformation
import type { FrameDef } from '../../board/types';
import { Box, Doodle, Heading, Line, Num, Place, Scene, Txt, Underline } from '../../sketch/Sketch';
import { DataJourneyGigoSvg, DirtyDataTableSvg } from './visuals';

const STOPS = [
  'مشكلة جدول الـ 100 طالب',
  'تنظيف البيانات vs تحويلها',
  'الرحلة الكاملة وقاعدة GIGO',
  'القيم المفقودة: الحذف',
  'التعويض (المتوسط والوسيط)',
  'وضع علامة (Flagging)',
  'القيم الشاذة (Box Plot)',
  'البيانات المكررة',
  'تحويل النوع وتوحيد الصيغة',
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
        <p><b>الدرس الثاني (5-2): تنظيف البيانات وتحويلها</b></p>
        <p>الصف الثاني الثانوي (بكالوريا) · الفصل الخامس: جمع البيانات وتحليلها.</p>
        <p>بعد جمع البيانات، نتعلم كيف نتأكد من سلامتها ونعالج القيم المفقودة والشاذة والمكررة، ثم نحول أنواعها ونوحد صيغها قبل التحليل.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Txt x={640} y={110} size={28} c="purple">الصف الثاني الثانوي · بكالوريا · الفصل الخامس · الدرس الثاني (5-2)</Txt>
        <Txt x={640} y={205} size={58}>تنظيف البيانات وتحويلها</Txt>
        <Txt x={640} y={272} size={40} c="blue">من البيانات الخام إلى بيانات جاهزة للتحليل</Txt>
        <Underline x={360} y={312} w={560} c="blue" />
        <Txt x={640} y={360} size={30} c="blue">Data Cleaning & Data Transformation</Txt>

        {[
          ['🔍', 'اكتشاف الأخطاء'],
          ['🧩', 'القيم المفقودة'],
          ['📊', 'القيم الشاذة'],
          ['🔁', 'البيانات المكررة'],
          ['🔄', 'تحويل النوع والصيغة'],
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
        <p><b>خريطة محطات الدرس:</b> 10 محطات تبدأ بمشكلة جدول الـ 100 طالب، ثم التنظيف والتحويل وقاعدة GIGO، ثم معالجة المفقود والشاذ والمكرر، وصولاً لتحويل النوع وتوحيد الصيغة وبنك الأسئلة.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading>خريطة محطات تنظيف البيانات وتحويلها 🗺️</Heading>
        <Box x={110} y={135} w={1060} h={95} c="pink" fill="pink" size={22} tc="ink">
          ❓ بعد ما جمعنا البيانات، إزاي نتأكد إنها سليمة وجاهزة للتحليل بدون أخطاء أو تكرار أو صيغ متضاربة؟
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
  // Slide 3: 1. مقدمة الدرس — الربط بالدرس الأول ومشاكل جدول الـ 100 طالب
  {
    id: 'intro-dirty-table',
    title: '١ · مقدمة الدرس: مشاكل جدول الـ 100 طالب',
    scene: true,
    notes: (
      <>
        <p><b>الربط بالدرس الأول:</b> بعد جمع البيانات الأولية أو الثانوية واختيار العينة، قد نجد الجدول غير جاهز للتحليل لوجود: خلية فاضية (علي)، قيمة غريبة جداً (سارة 9999)، وسجل متكرر (أحمد). حساب المتوسط قبل التنظيف يعطي نتيجة غير منطقية.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="بعد جمع البيانات: هل الجدول جاهز للتحليل مباشرة؟">
          ١ · مقدمة الدرس: مشاكل البيانات الواقعية 🔍
        </Heading>

        {/* Left: Dirty Table SVG */}
        <Place x={60} y={108} w={560} h={375} at={1}>
          <div className="p-3 rounded-2xl bg-[var(--surface-2)] border border-rose-500/40 h-full flex items-center justify-center shadow-sm">
            <DirtyDataTableSvg size={465} />
          </div>
        </Place>

        {/* Right: Full Student Table & 3 Problems */}
        <Place x={640} y={108} w={580} h={375} at={2}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-rose-500/50 h-full flex flex-col justify-between shadow-md text-right font-sans" dir="rtl">
            <div>
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-2 mb-2">
                <span className="font-black text-sm text-rose-400">📋 جدول ساعات المذاكرة (عينة من 100 طالب):</span>
                <span className="text-[10px] text-[var(--muted)] font-mono">Raw Data</span>
              </div>

              <div className="grid grid-cols-2 gap-1.5 text-xs font-bold text-center mb-2.5">
                {[
                  ['أحمد', '3', 'border-[var(--border)] text-[var(--text)]'],
                  ['محمد', '4', 'border-[var(--border)] text-[var(--text)]'],
                  ['علي', 'فارغ ⚠️', 'border-amber-500/50 text-amber-300 bg-amber-950/30'],
                  ['محمود', '2', 'border-[var(--border)] text-[var(--text)]'],
                  ['سارة', '9999 🚨', 'border-rose-500/60 text-rose-300 bg-rose-950/35'],
                  ['منى', '3', 'border-[var(--border)] text-[var(--text)]'],
                  ['أحمد', '3 (مكرر 🔁)', 'border-purple-500/50 text-purple-300 bg-purple-950/30'],
                ].map(([name, val, cls], idx) => (
                  <div key={idx} className={`p-1.5 rounded-lg bg-[var(--board-bg)] border flex items-center justify-between px-3 ${cls}`}>
                    <span>{name}</span>
                    <span className="font-mono">{val}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-2.5 rounded-xl bg-rose-950/30 border border-rose-500/40 text-xs font-bold text-rose-200 text-center">
              ❌ هل البيانات دي جاهزة للتحليل؟ لأ! لو حسبنا المتوسط زي ما هو، النتيجة مش هتكون منطقية!
            </div>
          </div>
        </Place>

        {/* Bottom Bridge: Lesson 1 vs Lesson 2 */}
        <Place x={60} y={498} w={1160} h={162} at={3}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-sky-500/50 h-full flex flex-col justify-between shadow-md text-right font-sans" dir="rtl">
            <span className="font-black text-sm text-sky-400 block">🔗 كيف يرتبط هذا الدرس بما قبله؟</span>
            <div className="grid grid-cols-2 gap-4 text-xs font-bold">
              <div className="p-3 rounded-xl bg-[var(--board-bg)] border border-slate-600/50 text-[var(--muted)]">
                <span className="text-[var(--text)] font-black block mb-0.5">الدرس الأول (جمع البيانات):</span>
                كان بيجاوب عن سؤال: هنجيب البيانات منين وإزاي؟ (أولية / ثانوية / عينات).
              </div>
              <div className="p-3 rounded-xl bg-sky-950/35 border border-sky-500/50 text-sky-100">
                <span className="text-sky-300 font-black block mb-0.5">الدرس الثاني (تنظيف البيانات وتحويلها):</span>
                بيجاوب عن سؤال: بعد ما جمعنا البيانات، إزاي نتأكد إنها سليمة وجاهزة للتحليل؟
              </div>
            </div>
          </div>
        </Place>
      </Scene>
    ),
  },

  // Slide 4: 2. يعني إيه تنظيف البيانات وتحويلها؟ + الرحلة الكاملة + GIGO
  {
    id: 'cleaning-vs-transformation',
    title: '٢ · تنظيف البيانات وتحويلها وقاعدة GIGO',
    scene: true,
    notes: (
      <>
        <p><b>تنظيف البيانات (Data Cleaning):</b> اكتشاف المشكلات الموجودة في البيانات وتصحيحها أو التعامل معها بطريقة مناسبة (القيم المفقودة، الشاذة، المكررة).</p>
        <p><b>تحويل البيانات (Data Transformation):</b> تعديل صيغ البيانات أو أنواعها أو مقاييسها أو بنيتها لتناسب السؤال وطريقة التحليل.</p>
        <p><b>قاعدة GIGO:</b> مدخلات خاطئة = مخرجات خاطئة (Garbage In, Garbage Out).</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="الفرق بين التنظيف والتحويل · الرحلة الكاملة (4 مراحل) · وقاعدة مدخلات خاطئة = مخرجات خاطئة">
          ٢ · يعني إيه تنظيف البيانات وتحويلها؟ 🧹🔄
        </Heading>

        {/* Left: 4-Stage Pipeline + GIGO SVG */}
        <Place x={60} y={108} w={560} h={375} at={1}>
          <div className="p-3 rounded-2xl bg-[var(--surface-2)] border border-sky-500/40 h-full flex items-center justify-center shadow-sm">
            <DataJourneyGigoSvg size={465} />
          </div>
        </Place>

        {/* Right: Cleaning vs Transformation Definitions */}
        <Place x={640} y={108} w={580} h={375} at={2}>
          <div className="grid grid-rows-2 gap-3 h-full text-right font-sans" dir="rtl">
            {/* Data Cleaning */}
            <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-emerald-500/50 flex flex-col justify-between shadow-md">
              <div>
                <div className="flex items-center justify-between border-b border-[var(--border)] pb-1.5 mb-2">
                  <span className="font-black text-sm text-emerald-400">🧹 أولاً: تنظيف البيانات (Data Cleaning)</span>
                  <span className="text-[10px] text-[var(--muted)] font-mono">Stage 2</span>
                </div>
                <p className="text-[11px] text-emerald-200 font-bold leading-relaxed mb-1.5 p-2 rounded-xl bg-emerald-950/35 border border-emerald-500/40">
                  <span className="text-emerald-400 font-black">التعريف <span className="text-[9.5px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>: </span>
                  اكتشاف مشكلات البيانات المجمعة وتصحيحها أو التعامل معها بطريقة مناسبة (إصلاح القيم المفقودة والقيم الشاذة والتكرارات).
                </p>
                <p className="text-[11px] text-[var(--text)] font-bold leading-relaxed mb-1.5">
                  يعني نراجع البيانات ونعالج أي مشاكل فيها قبل التحليل:
                </p>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center text-[11px] font-black text-emerald-200">
                <span className="p-1.5 rounded-lg bg-emerald-950/40 border border-emerald-500/30">القيم المفقودة</span>
                <span className="p-1.5 rounded-lg bg-emerald-950/40 border border-emerald-500/30">القيم الشاذة</span>
                <span className="p-1.5 rounded-lg bg-emerald-950/40 border border-emerald-500/30">البيانات المكررة</span>
              </div>
            </div>

            {/* Data Transformation */}
            <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-amber-500/50 flex flex-col justify-between shadow-md">
              <div>
                <div className="flex items-center justify-between border-b border-[var(--border)] pb-1.5 mb-2">
                  <span className="font-black text-sm text-amber-400">🔄 ثانياً: تحويل البيانات (Data Transformation)</span>
                  <span className="text-[10px] text-[var(--muted)] font-mono">Stage 3</span>
                </div>
                <p className="text-[11px] text-amber-200 font-bold leading-relaxed mb-1.5 p-2 rounded-xl bg-amber-950/35 border border-amber-500/40">
                  <span className="text-amber-400 font-black">التعريف <span className="text-[9.5px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>: </span>
                  تعديل الصيغ أو البنية لتناسب السؤال وطريقة التحليل (إعادة تشكيل وضبط مقياس البيانات لتناسب الغرض).
                </p>
                <p className="text-[11px] text-[var(--text)] font-bold leading-relaxed m-0">
                  يعني عندي بيانات، لكن محتاج أجهز صيغها أو أنواعها أو مقاييسها قبل ما أبدأ التحليل.
                </p>
              </div>
              <div className="p-1.5 rounded-lg bg-amber-950/35 border border-amber-500/30 text-xs font-black text-amber-300 text-center">
                تجهيز الصيغ والأنواع والمقاييس قبل التحليل!
              </div>
            </div>
          </div>
        </Place>

        {/* Bottom GIGO Principle Banner */}
        <Place x={60} y={498} w={1160} h={162} at={3}>
          <div className="p-4 rounded-2xl bg-rose-950/25 border-2 border-rose-500/60 h-full flex items-center justify-between gap-4 shadow-md text-right font-sans" dir="rtl">
            <div className="flex-1">
              <span className="font-black text-sm text-rose-400 block mb-1.5">
                🚨 قاعدة ذهبية في علم البيانات: مدخلات خاطئة = مخرجات خاطئة (Garbage In, Garbage Out)
              </span>
              <p className="text-xs text-[var(--text)] font-bold leading-relaxed m-0">
                حتى لو استخدمت برنامجاً ممتازاً أو خوارزمية دقيقة جداً، لو البيانات اللي دخلتها غلط أو غير منظفة، فالنتائج النهائية ممكن تكون غلط!
              </p>
            </div>
            <div className="px-4 py-3 rounded-xl bg-[var(--board-bg)] border border-rose-500/40 text-xs font-mono font-black text-rose-300 shrink-0 text-center">
              Garbage In ➔ Garbage Out
            </div>
          </div>
        </Place>
      </Scene>
    ),
  },
];
