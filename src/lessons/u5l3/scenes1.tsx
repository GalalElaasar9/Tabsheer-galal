// Board scenes · Unit 5 · Lesson 3 · Part 1: Intro, Open Data, Platforms, & Selection
import type { FrameDef } from '../../board/types';
import { Box, Doodle, Heading, Line, Num, Place, Scene, Txt, Underline } from '../../sketch/Sketch';
import { OpenDataLicenseSvg, OpenDataSourcesSvg } from './visuals';

const STOPS = [
  'الربط بالدرسين السابقين',
  'مفهوم البيانات المفتوحة',
  'البيانات المجانية vs المفتوحة',
  'World Bank و UN Data و Kaggle',
  '4 معايير لاختيار البيانات',
  'التنزيل المباشر vs API',
  'يعني إيه API؟ (تشبيه المطعم)',
  'مكونات الاتصال (Client/Server)',
  'Endpoint و Request و Response',
  'صيغة JSON وبنك الأسئلة 🏁',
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
        <p><b>الدرس الثالث (5-3): البيانات المفتوحة وواجهات برمجة التطبيقات</b></p>
        <p>الصف الثاني الثانوي (بكالوريا) · الفصل الخامس: جمع البيانات وتحليلها.</p>
        <p>نتعرف في هذا الدرس على البيانات المفتوحة وأشهر منصاتها العالمية، ومعايير اختيارها، ثم واجهات برمجة التطبيقات (API) ومكوناتها وصيغة JSON.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Txt x={640} y={110} size={28} c="purple">الصف الثاني الثانوي · بكالوريا · الفصل الخامس · الدرس الثالث (5-3)</Txt>
        <Txt x={640} y={205} size={52}>البيانات المفتوحة وواجهات برمجة التطبيقات</Txt>
        <Txt x={640} y={272} size={38} c="blue">Open Data &amp; Application Programming Interfaces (APIs)</Txt>
        <Underline x={360} y={312} w={560} c="blue" />
        <Txt x={640} y={360} size={28} c="blue">World Bank · UN Data · Kaggle · Client / Server · JSON</Txt>

        {[
          ['🔓', 'البيانات المفتوحة'],
          ['🏛️', 'منصات عالمية (3)'],
          ['📥', 'تنزيل مباشر / API'],
          ['🍽️', 'آلية عمل الـ API'],
          ['📦', 'صيغة JSON'],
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
        <p><b>خريطة محطات الدرس:</b> 10 محطات تبدأ بالربط بالدرسين السابقين، ثم البيانات المفتوحة ومنصاتها ومعايير اختيارها، ثم التنزيل المباشر و API ومكوناته وصيغة JSON.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading>خريطة محطات البيانات المفتوحة و الـ APIs 🗺️</Heading>
        <Box x={110} y={135} w={1060} h={95} c="pink" fill="pink" size={22} tc="ink">
          ❓ هل لازم أجمع كل البيانات بنفسي؟ وإزاي أوصل لبيانات المنصات العالمية عبر التنزيل المباشر أو الـ API؟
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
  // Slide 3: 1. الربط بالدرسين السابقين + 2. مفهوم البيانات المفتوحة (Open Data)
  {
    id: 'open-data-concept',
    title: '١ و ٢ · مفهوم البيانات المفتوحة (Open Data)',
    scene: true,
    notes: (
      <>
        <p><b>الربط بالدرسين السابقين:</b> في الدرس الأول عرفنا جمع البيانات واختيار العينة، وفي الثاني تنظيف البيانات وتحويلها. والآن: ليس ضرورياً جمع كل البيانات بأنفسنا؛ هناك جهات ومنصات تنشر بيانات مفتوحة.</p>
        <p><b>البيانات المفتوحة (Open Data):</b> بيانات متاحة للعموم بشروط أو تراخيص تسمح بالوصول إليها وإعادة استخدامها وإعادة توزيعها.</p>
        <p><b>تنبيه:</b> ليست كل البيانات المجانية بيانات مفتوحة؛ لا بد من وجود شروط أو تراخيص تسمح بإعادة الاستخدام.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="متاحة للعموم بشروط وتراخيص تسمح بالوصول وإعادة الاستخدام والتوزيع">
          ١ · البيانات المفتوحة (Open Data) 🔓
        </Heading>

        {/* Top Bridge Banner */}
        <Place x={60} y={108} w={1160} h={86} at={1}>
          <div className="p-3.5 rounded-2xl bg-[var(--surface-2)] border border-sky-500/50 h-full flex items-center justify-between shadow-sm text-right font-sans" dir="rtl">
            <div className="flex items-center gap-3">
              <span className="text-2xl">🌍</span>
              <div>
                <span className="font-black text-xs text-sky-400 block mb-0.5">هل لازم أجمع كل البيانات بنفسي؟</span>
                <p className="text-xs text-[var(--text)] font-bold m-0">
                  لو عايز تقارن عدد السكان في دول العالم أو مستوى التعليم بين مصر ودول أخرى، مش هتسافر كل دولة! فيه جهات ومنصات بتنشر مجموعات بيانات متاحة للاستخدام.
                </p>
              </div>
            </div>
            <span className="px-2.5 py-1 rounded-xl bg-sky-950/40 border border-sky-500/40 text-[10px] text-sky-300 font-mono font-bold shrink-0">
              Open Data
            </span>
          </div>
        </Place>

        {/* Left: Open Data vs Free Data SVG */}
        <Place x={60} y={208} w={540} h={452} at={2}>
          <div className="p-3 rounded-2xl bg-[var(--surface-2)] border border-emerald-500/40 h-full flex items-center justify-center shadow-sm">
            <OpenDataLicenseSvg size={450} />
          </div>
        </Place>

        {/* Right: Definition & Government Example */}
        <Place x={620} y={208} w={600} h={452} at={3}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-emerald-500/50 h-full flex flex-col justify-between shadow-md text-right font-sans" dir="rtl">
            <div>
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-2 mb-2.5">
                <span className="font-black text-sm text-emerald-400">📌 يعني إيه بيانات مفتوحة (Open Data)؟</span>
                <span className="text-[10px] text-[var(--muted)] font-mono">License &amp; Reuse</span>
              </div>
              <p className="text-[11px] text-emerald-200 font-bold leading-relaxed mb-2 p-2 rounded-xl bg-emerald-950/35 border border-emerald-500/40">
                <span className="text-emerald-400 font-black">التعريف <span className="text-[9.5px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>: </span>
                بيانات متاحة للعموم ليستخدمها أي شخص، ويتطلب الانفتاح ترخيصًا أو شروطًا واضحة تسمح بالوصول وإعادة الاستخدام وإعادة التوزيع.
              </p>
              <p className="text-xs text-[var(--text)] font-bold leading-relaxed mb-2.5">
                يعني بيانات منشورة للجميع بشروط واضحة تتيح استخدامها وإعادة توزيعها، مش مجرد ملف مجاني وخلاص.
              </p>

              <span className="text-xs font-black text-amber-400 block mb-1.5">🏛️ مثال: جهة حكومية تنشر بيانات عن:</span>
              <div className="grid grid-cols-3 gap-2 text-xs font-bold text-center mb-3">
                {['عدد السكان', 'معدلات التعليم', 'معدلات البطالة', 'الصحة', 'الاقتصاد'].map((item) => (
                  <span key={item} className="p-2 rounded-xl bg-[var(--board-bg)] border border-emerald-500/30 text-[var(--text)]">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-3 rounded-xl bg-rose-950/30 border border-rose-500/50 text-xs font-bold text-rose-200 leading-relaxed">
              ⚠️ <span className="text-rose-300 font-black">خلي بالك:</span> مش كل البيانات المجانية تعتبر بيانات مفتوحة! لازم تكون فيه شروط أو تراخيص تسمح بإعادة الاستخدام، وقد تسمح بإعادة التوزيع أيضاً.
            </div>
          </div>
        </Place>
      </Scene>
    ),
  },

  // Slide 4: 3. مصادر البيانات المفتوحة + 4. معايير الاختيار + 5. طرق الحصول عليها
  {
    id: 'open-data-sources-and-access',
    title: '٣ و ٤ و ٥ · مصادر البيانات المفتوحة وطرق الحصول عليها',
    scene: true,
    notes: (
      <>
        <p><b>3 منصات أساسية للبيانات المفتوحة:</b> World Bank Open Data (الاقتصاد والسكان والتعليم والصحة)، UN Data (إحصائيات الأمم المتحدة)، Kaggle (مجموعات بيانات ومسابقات التعلم الآلي).</p>
        <p><b>4 أمور للتحقق قبل الاستخدام:</b> المصدر وجودته، طريقة الوصول، الترخيص وشروط الاستخدام، ومناسبتها للسؤال.</p>
        <p><b>طرق الحصول عليها:</b> 1) التنزيل المباشر (مثل ملف CSV)، 2) من خلال API.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="World Bank · UN Data · Kaggle · التحقق الرباعي قبل الاستخدام · التنزيل المباشر vs API">
          ٢ · مصادر البيانات المفتوحة وطرق الوصول إليها 🌐
        </Heading>

        {/* Left: 3 Platforms SVG */}
        <Place x={60} y={108} w={520} h={355} at={1}>
          <div className="p-3 rounded-2xl bg-[var(--surface-2)] border border-sky-500/40 h-full flex flex-col justify-between shadow-sm">
            <div className="flex-1 flex items-center justify-center">
              <OpenDataSourcesSvg size={440} />
            </div>
            <div className="p-2 rounded-xl bg-amber-950/30 border border-amber-500/40 text-[11px] font-bold text-amber-200 text-center" dir="rtl">
              ⚠️ مش كل مجموعة بيانات على أي منصة موثوقة تلقائياً؛ لازم نفحص المصدر والترخيص والجودة.
            </div>
          </div>
        </Place>

        {/* Right: 4 Verification Criteria + Egypt Internet Example */}
        <Place x={600} y={108} w={620} h={355} at={2}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-purple-500/50 h-full flex flex-col justify-between shadow-md text-right font-sans" dir="rtl">
            <div>
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-2 mb-2.5">
                <span className="font-black text-sm text-purple-400">🔍 4 أمور نتحقق منها قبل استخدام أي بيانات:</span>
                <span className="text-[10px] text-[var(--muted)] font-mono">4 Quality Checks</span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs font-bold text-[var(--text)] mb-3">
                <div className="p-2.5 rounded-xl bg-[var(--board-bg)] border border-sky-500/30">1. <span className="text-sky-300">المصدر وجودته:</span> مين الجهة اللي نشرت البيانات؟</div>
                <div className="p-2.5 rounded-xl bg-[var(--board-bg)] border border-emerald-500/30">2. <span className="text-emerald-300">طريقة الوصول:</span> تنزيل مباشر ولا من خلال API؟</div>
                <div className="p-2.5 rounded-xl bg-[var(--board-bg)] border border-amber-500/30">3. <span className="text-amber-300">الترخيص والشروط:</span> مسموح نستخدمها ونعيد نشرها؟</div>
                <div className="p-2.5 rounded-xl bg-[var(--board-bg)] border border-purple-500/30">4. <span className="text-purple-300">مناسبتها للسؤال:</span> هل بتجاوب عن مشكلتنا؟</div>
              </div>
            </div>

            <div className="p-2.5 rounded-xl bg-purple-950/30 border border-purple-500/40 text-xs font-bold text-purple-100">
              💡 مثال: لو مشروعك عن استخدام الإنترنت في <b>مصر</b>، ولقيت بيانات دولة أخرى؛ قد تفيد للمقارنة لكنها مش هتجاوب وحدها عن سؤالك الخاص بمصر!
            </div>
          </div>
        </Place>

        {/* Bottom: 2 Ways to Access Open Data */}
        <Place x={60} y={478} w={1160} h={182} at={3}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-emerald-500/50 h-full flex flex-col justify-between shadow-md text-right font-sans" dir="rtl">
            <span className="font-black text-sm text-emerald-400 block">📥 طرق الحصول على البيانات المفتوحة:</span>
            <div className="grid grid-cols-2 gap-4 text-xs font-bold">
              <div className="p-3 rounded-xl bg-[var(--board-bg)] border border-sky-500/40">
                <span className="text-sky-300 font-black block mb-1">1. التنزيل المباشر (Direct Download):</span>
                ندخل على موقع البيانات وننزل الملف مباشرة (مثل تنزيل ملف <span className="font-mono text-amber-300">CSV</span> يحتوي على إحصائيات السكان).
              </div>
              <div className="p-3 rounded-xl bg-emerald-950/35 border border-emerald-500/50">
                <span className="text-emerald-300 font-black block mb-1">2. من خلال واجهة برمجة التطبيقات (API):</span>
                طلب البيانات برمجياً بشكل منظم وتلقائي من الخادم (وهو موضوع الجزء التالي!).
              </div>
            </div>
          </div>
        </Place>
      </Scene>
    ),
  },
];
