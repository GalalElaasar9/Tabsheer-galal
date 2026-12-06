// Board scenes · Unit 5 · Lesson 1 — Data Collection Methods (طرق جمع البيانات)
import type { FrameDef } from '../../board/types';
import { Box, Doodle, Heading, Line, Num, Place, Scene, Txt, Underline } from '../../sketch/Sketch';
import {
  DataAnalysisPipelineSvg,
  PrimaryDataSourcesSvg,
  PrimaryVsSecondarySvg,
  SchoolSampleSvg,
  SecondaryDataCheckSvg,
} from './visuals';

const STOPS = [
  'مشكلة مدير المدرسة (800 vs 40)',
  'مفهوم البيانات وجمع البيانات',
  'تسلسل تحليل البيانات',
  'أولاً: البيانات الأولية وأمثلتها',
  'مميزات وتحديات الأولية',
  'ثانياً: البيانات الثانوية وأمثلتها',
  'مراجعة الثانوية (6 أسئلة)',
  'المقارنة الحاسمة بين النوعين',
  'تنبيه الجودة والجمع بينهما',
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
        <p><b>الدرس الأول (5-1): طرق جمع البيانات</b></p>
        <p>الصف الثاني الثانوي (بكالوريا) · الفصل الخامس: جمع البيانات وتحليلها.</p>
        <p>نتعرف في هذا الدرس على معنى البيانات وجمع البيانات، وتسلسل تحليل البيانات، والفرق الدقيق بين البيانات الأولية والثانوية ومميزات وتحديات كل منهما.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Txt x={640} y={110} size={28} c="purple">الصف الثاني الثانوي · بكالوريا · الفصل الخامس · الدرس الأول (5-1)</Txt>
        <Txt x={640} y={205} size={58}>طرق جمع البيانات</Txt>
        <Txt x={640} y={272} size={42} c="blue">البيانات الأولية والبيانات الثانوية</Txt>
        <Underline x={360} y={312} w={560} c="blue" />
        <Txt x={640} y={360} size={30} c="blue">Data Collection Methods · Primary & Secondary Data</Txt>

        {[
          ['🏫', 'مشكلة العينة (800 vs 40)'],
          ['📊', 'البيانات وجمعها'],
          ['📝', 'البيانات الأولية'],
          ['📚', 'البيانات الثانوية'],
          ['⚖️', 'المقارنة والجودة'],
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
        <p><b>خريطة محطات الدرس:</b> 10 محطات تبدأ بمشكلة مدير المدرسة والـ 800 طالب، ثم تعريف البيانات وتسلسل تحليلها، فالبيانات الأولية ثم الثانوية، وصولاً للمقارنة الحاسمة وبنك الأسئلة.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading>خريطة محطات طرق جمع البيانات 🗺️</Heading>
        <Box x={110} y={135} w={1060} h={95} c="pink" fill="pink" size={22} tc="ink">
          ❓ إزاي أجمع بيانات تساعدني أوصل لنتيجة صحيحة، حتى لو مش هقدر أسأل كل الناس؟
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
  // Slide 3: 1. مقدمة الدرس — مشكلة مدير المدرسة (800 طالب vs 40 طالب)
  {
    id: 'intro-problem',
    title: '١ · مقدمة الدرس: مشكلة من الحياة',
    scene: true,
    notes: (
      <>
        <p><b>مقدمة الدرس — مشكلة من الحياة:</b></p>
        <p>تخيل إنك مدير مدرسة عنده 800 طالب، وعايز تعرف رأيهم في نظام اليوم الدراسي الجديد (الرضا عن النظام، وقت الفسحة، وقت المذاكرة). سؤال الـ 800 طالب واحداً واحداً يأخذ وقتاً ومجهوداً كبيراً؛ لذا يمكن سؤال 40 طالباً بشرط اختيارهم بطريقة عادلة ليكونوا ممثلين لباقي الطلاب.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="تخيل إنك مدير مدرسة عندك 800 طالب وعايز تعرف رأيهم في النظام الدراسي الجديد">
          ١ · مقدمة الدرس: نبدأ بمشكلة من الحياة 🏫
        </Heading>

        {/* Left: 800 vs 40 Sampling SVG */}
        <Place x={60} y={108} w={560} h={375} at={1}>
          <div className="p-3 rounded-2xl bg-[var(--surface-2)] border border-sky-500/40 h-full flex items-center justify-center shadow-sm">
            <SchoolSampleSvg size={465} />
          </div>
        </Place>

        {/* Right: Problem Story & Condition */}
        <Place x={640} y={108} w={580} h={375} at={2}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-sky-500/50 h-full flex flex-col justify-between shadow-md text-right font-sans" dir="rtl">
            <div>
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-2 mb-2.5">
                <span className="font-black text-sm text-sky-400 flex items-center gap-2">
                  <span>👨‍🏫</span>
                  <span>الموقف: عندك 800 طالب وعايز تعرف:</span>
                </span>
                <span className="text-[10px] text-[var(--muted)] font-mono">Real-Life Problem</span>
              </div>

              <div className="space-y-1.5 text-xs font-bold text-[var(--text)] mb-3">
                <div className="p-2 rounded-xl bg-[var(--board-bg)] border border-[var(--border)]">• هل الطلاب راضيين عن النظام الجديد؟</div>
                <div className="p-2 rounded-xl bg-[var(--board-bg)] border border-[var(--border)]">• هل وقت الفسحة مناسب؟</div>
                <div className="p-2 rounded-xl bg-[var(--board-bg)] border border-[var(--border)]">• هل الطلاب محتاجين وقت أطول للمذاكرة؟</div>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-amber-950/25 border border-amber-500/50 space-y-1.5 text-xs font-bold">
              <div className="text-rose-300">❌ المشكلة: هل هتسأل الـ 800 طالب واحد واحد؟ ده هياخد وقت ومجهود كبير.</div>
              <div className="text-emerald-300">✅ الحل: ممكن تسأل 40 طالباً بس، بشرط مهم جداً: لازم تختارهم بطريقة عادلة، بحيث يكونوا ممثلين لباقي الطلاب!</div>
            </div>
          </div>
        </Place>

        {/* Bottom Guiding Question */}
        <Place x={60} y={498} w={1160} h={162} at={3}>
          <div className="p-4 rounded-2xl bg-[var(--safe-soft)] border-2 border-[var(--safe)]/50 h-full flex items-center justify-between gap-4 text-right font-sans" dir="rtl">
            <div className="flex-1">
              <span className="font-black text-sm text-[var(--safe)] block mb-1.5">
                💡 السؤال اللي هنفضل فاكرينه طول الدرس:
              </span>
              <p className="text-base text-[var(--text)] font-black m-0">
                إزاي أجمع بيانات تساعدني أوصل لنتيجة صحيحة، حتى لو مش هقدر أسأل كل الناس؟
              </p>
            </div>
            <span className="px-3 py-2 rounded-xl bg-[var(--board-bg)] border border-[var(--safe)]/40 text-xs font-mono font-bold text-[var(--safe)] shrink-0">
              Representative Sampling
            </span>
          </div>
        </Place>
      </Scene>
    ),
  },

  // Slide 4: 2. يعني إيه بيانات؟ ويعني إيه جمع البيانات؟ + تسلسل تحليل البيانات
  {
    id: 'data-and-collection',
    title: '٢ · مفهوم البيانات وجمع البيانات وتسلسل التحليل',
    scene: true,
    notes: (
      <>
        <p><b>البيانات (Data):</b> هي الحقائق أو المعلومات التي نجمعها عن موضوع معين علشان نفهمه أو نحلله أو ناخد قرار بناءً عليه.</p>
        <p><b>جمع البيانات (Data Collection):</b> المرحلة الأولى في تحليل البيانات؛ نخطط فيها إيه البيانات المطلوبة وهنجمعها إزاي لنجاوب عن سؤال محدد.</p>
        <p><b>التسلسل الصحيح لتحليل البيانات:</b> جمع البيانات ➔ تنظيم البيانات ➔ تحليل البيانات.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="البيانات · جمع البيانات · التسلسل الصحيح لتحليل البيانات (جمع ➔ تنظيم ➔ تحليل)">
          ٢ · يعني إيه بيانات؟ ويعني إيه جمع البيانات؟ 📊
        </Heading>

        {/* Right Top: Data Definition & School Examples */}
        <Place x={640} y={108} w={580} h={275} at={1}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-blue-500/50 h-full flex flex-col justify-between shadow-md text-right font-sans" dir="rtl">
            <div>
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-1.5 mb-2">
                <span className="font-black text-sm text-blue-400">📌 البيانات (Data)</span>
                <span className="text-[10px] text-[var(--muted)] font-mono">Facts & Information</span>
              </div>
              <p className="text-xs text-[var(--text)] font-bold leading-relaxed mb-2.5">
                هي <span className="text-blue-300">الحقائق أو المعلومات</span> اللي بنجمعها عن موضوع معين، علشان نقدر نفهمه أو نحلله أو ناخد قرار بناءً عليه.
              </p>
              <span className="text-[11px] font-black text-[var(--muted)] block mb-1.5">أمثلة من المدرسة:</span>
              <div className="grid grid-cols-3 gap-1.5 text-[11px] font-bold text-center">
                {[
                  'أسماء الطلاب',
                  'أعمار الطلاب',
                  'درجات الطلاب',
                  'ساعات المذاكرة',
                  'آراء الطلاب في المدرس',
                  'مستخدمو المنصة التعليمية',
                ].map((ex) => (
                  <span key={ex} className="p-1.5 rounded-lg bg-[var(--board-bg)] border border-blue-500/30 text-[var(--text)]">
                    {ex}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Place>

        {/* Right Bottom: Data Collection + 5-Step Example */}
        <Place x={640} y={398} w={580} h={262} at={2}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-emerald-500/50 h-full flex flex-col justify-between shadow-md text-right font-sans" dir="rtl">
            <div>
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-1.5 mb-2">
                <span className="font-black text-sm text-emerald-400">🧭 جمع البيانات (Data Collection)</span>
                <span className="text-[10px] text-[var(--muted)] font-mono">Stage 1</span>
              </div>
              <p className="text-[11px] text-emerald-200 font-bold leading-relaxed mb-1.5 p-2 rounded-xl bg-emerald-950/35 border border-emerald-500/40">
                <span className="text-emerald-400 font-black">التعريف <span className="text-[9.5px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>: </span>
                التخطيط لما سيُجمع وكيف، بما يتماشى مع غرض التحليل.
              </p>
              <p className="text-[11px] text-[var(--text)] font-bold leading-relaxed mb-2">
                يعني دي <span className="text-emerald-300">المرحلة الأولى</span> في تحليل البيانات؛ بنخطط فيها إيه البيانات اللي محتاجين نجمعها، وهنجمعها إزاي، علشان نجاوب عن سؤال محدد.
              </p>
            </div>

            <div className="p-2.5 rounded-xl bg-[var(--board-bg)] border border-emerald-500/30 text-[11px] font-bold space-y-1">
              <span className="text-amber-300 font-black block">مثال: معرفة متوسط ساعات المذاكرة اليومية للطلاب:</span>
              <div className="text-[var(--text)]">
                1. نحدد السؤال (كام ساعة يومياً؟) ➔ 2. نحدد البيانات (عدد الساعات) ➔ 3. طريقة الجمع (استبيان) ➔ 4. نجمع الإجابات ➔ 5. ننظمها ونحللها.
              </div>
            </div>
          </div>
        </Place>

        {/* Left: Data Analysis Pipeline SVG + Rule */}
        <Place x={60} y={108} w={560} h={552} at={3}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border border-indigo-500/40 h-full flex flex-col justify-between shadow-sm text-right font-sans" dir="rtl">
            <div className="flex-1 flex items-center justify-center">
              <DataAnalysisPipelineSvg size={440} />
            </div>
            <div className="p-3 rounded-xl bg-rose-950/30 border border-rose-500/50 text-xs font-bold text-rose-200 leading-relaxed">
              ⚠️ <span className="text-rose-300 font-black">قاعدة أساسية:</span> مينفعش أبدأ التحليل قبل ما أجمع البيانات المناسبة، ومينفعش أكون جمعت بيانات غلط وأتوقع إن التحليل يطلع نتيجة صحيحة!
            </div>
          </div>
        </Place>
      </Scene>
    ),
  },

  // Slide 5: 3. أولاً: البيانات الأولية (Primary Data)
  {
    id: 'primary-data',
    title: '٣ · أولاً: البيانات الأولية (Primary Data)',
    scene: true,
    notes: (
      <>
        <p><b>أولاً: البيانات الأولية (Primary Data):</b></p>
        <p>هي بيانات يجمعها الباحث أو الفريق مباشرةً لاستخدامها في الدراسة الحالية ولغرض محدد.</p>
        <p><b>أمثلة:</b> استبيان لـ 100 طالب، مقابلة الطلاب، مراقبة مستخدمي معمل الكمبيوتر، إجراء تجربة وتسجيل نتائجها.</p>
        <p><b>المميزات:</b> تناسب سؤالي بالضبط، تحكم في الطريقة والأسئلة، تساعد في دراسة موضوع محدد. <b>التحديات:</b> تحتاج وقت ومجهود وتكلفة، وجودتها تعتمد على جودة تصميم الدراسة وتنفيذها.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="بيانات يجمعها الباحث بنفسه مباشرة للدراسة الحالية ولغرض محدد">
          ٣ · أولاً: البيانات الأولية (Primary Data) 📝
        </Heading>

        {/* Top Definition Banner */}
        <Place x={60} y={108} w={1160} h={86} at={1}>
          <div className="p-3.5 rounded-2xl bg-[var(--surface-2)] border-2 border-emerald-500/60 h-full flex items-center justify-between shadow-md text-right font-sans" dir="rtl">
            <div className="flex items-center gap-3">
              <span className="text-2xl">✍️</span>
              <div>
                <span className="font-black text-xs text-emerald-400 block mb-0.5">البيانات الأولية (Primary Data) <span className="text-[9.5px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>:</span>
                <p className="text-xs text-[var(--text)] font-bold m-0 leading-relaxed">
                  <span className="text-emerald-300">بيانات يجمعها الباحث أو الفريق مباشرة لغرض الدراسة أو التحليل الحالي، مثل بيانات الاستبيانات والمقابلات والملاحظات والتجارب.</span>
                  {' '}— يعني أنا اللي بجمع البيانات بنفسي علشان أجاوب عن سؤالي.
                </p>
              </div>
            </div>
            <span className="px-2.5 py-1 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-[10px] text-emerald-300 font-mono font-bold shrink-0">
              Primary Data
            </span>
          </div>
        </Place>

        {/* Left: 4 Examples SVG */}
        <Place x={60} y={208} w={540} h={452} at={2}>
          <div className="p-3 rounded-2xl bg-[var(--surface-2)] border border-emerald-500/40 h-full flex flex-col justify-between shadow-sm">
            <div className="flex-1 flex items-center justify-center">
              <PrimaryDataSourcesSvg size={440} />
            </div>
            <div className="p-2.5 rounded-xl bg-[var(--board-bg)] border border-emerald-500/30 text-xs font-bold text-emerald-300 text-center" dir="rtl">
              كل دي بيانات أولية؛ لأن الباحث جمعها مباشرة لغرض الدراسة الحالية.
            </div>
          </div>
        </Place>

        {/* Right: Advantages & Challenges */}
        <Place x={620} y={208} w={600} h={452} at={3}>
          <div className="grid grid-rows-2 gap-3 h-full text-right font-sans" dir="rtl">
            {/* Advantages */}
            <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-emerald-500/50 flex flex-col justify-between shadow-md">
              <div>
                <div className="flex items-center justify-between border-b border-[var(--border)] pb-1.5 mb-2.5">
                  <span className="font-black text-sm text-emerald-400">✅ مميزات البيانات الأولية</span>
                  <span className="text-[10px] text-[var(--muted)] font-mono">Strengths</span>
                </div>
                <div className="space-y-2 text-xs font-bold text-[var(--text)]">
                  <div className="p-2 rounded-xl bg-emerald-950/30 border border-emerald-500/30">• أقدر أجمع البيانات اللي تناسب سؤالي بالضبط.</div>
                  <div className="p-2 rounded-xl bg-emerald-950/30 border border-emerald-500/30">• أقدر أتحكم في طريقة الجمع والأسئلة.</div>
                  <div className="p-2 rounded-xl bg-emerald-950/30 border border-emerald-500/30">• بتساعدني في دراسة موضوع محدد بدقة.</div>
                </div>
              </div>
            </div>

            {/* Challenges */}
            <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-rose-500/50 flex flex-col justify-between shadow-md">
              <div>
                <div className="flex items-center justify-between border-b border-[var(--border)] pb-1.5 mb-2.5">
                  <span className="font-black text-sm text-rose-400">⚠️ تحديات البيانات الأولية</span>
                  <span className="text-[10px] text-[var(--muted)] font-mono">Challenges</span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs font-bold text-[var(--text)]">
                  <div className="p-2 rounded-xl bg-rose-950/30 border border-rose-500/30">⏱️ بتحتاج وقت.</div>
                  <div className="p-2 rounded-xl bg-rose-950/30 border border-rose-500/30">💪 بتحتاج مجهود.</div>
                  <div className="p-2 rounded-xl bg-rose-950/30 border border-rose-500/30">💰 ممكن تحتاج تكلفة.</div>
                  <div className="p-2 rounded-xl bg-rose-950/30 border border-rose-500/30">🎯 جودتها تعتمد على تصميم الدراسة وتنفيذها.</div>
                </div>
              </div>
            </div>
          </div>
        </Place>
      </Scene>
    ),
  },

  // Slide 6: ثانياً: البيانات الثانوية (Secondary Data)
  {
    id: 'secondary-data',
    title: 'ثانياً: البيانات الثانوية (Secondary Data)',
    scene: true,
    notes: (
      <>
        <p><b>ثانياً: البيانات الثانوية (Secondary Data):</b></p>
        <p>هي بيانات تم جمعها بالفعل في وقت سابق، ثم نعيد استخدامها لغرض جديد.</p>
        <p><b>أمثلة:</b> إحصائيات منشورة من الجهاز المركزي للتعبئة العامة والإحصاء، تقرير سابق عن عدد الطلاب، بيانات منشورة في بحث علمي، نتائج استطلاع أجراه باحث آخر.</p>
        <p><b>المميزات:</b> توفر الوقت والمجهود والتكلفة. <b>الضوابط:</b> مراجعة من جمعها، ومتى، وكيف، وملاءمة التعريفات، وعدم وجود نقص أو تحيز، ومناسبتها للسؤال الحالي.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="بيانات جُمعت بالفعل في وقت سابق ونعيد استخدامها لغرض جديد — مع فحص جودتها">
          ثانياً: البيانات الثانوية (Secondary Data) 📚
        </Heading>

        {/* Top Definition Banner */}
        <Place x={60} y={108} w={1160} h={86} at={1}>
          <div className="p-3.5 rounded-2xl bg-[var(--surface-2)] border-2 border-purple-500/60 h-full flex items-center justify-between shadow-md text-right font-sans" dir="rtl">
            <div className="flex items-center gap-3">
              <span className="text-2xl">📂</span>
              <div>
                <span className="font-black text-xs text-purple-400 block mb-0.5">البيانات الثانوية (Secondary Data) <span className="text-[9.5px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>:</span>
                <p className="text-xs text-[var(--text)] font-bold m-0 leading-relaxed">
                  <span className="text-purple-300">بيانات موجودة مسبقًا، جُمعت لغرض سابق ثم يعاد استخدامها، سواء جمعها آخرون أو الباحث نفسه سابقًا.</span>
                  {' '}— يعني البيانات موجودة من قبل، ومش محتاج أجمعها من البداية.
                </p>
              </div>
            </div>
            <span className="px-2.5 py-1 rounded-xl bg-purple-950/40 border border-purple-500/40 text-[10px] text-purple-300 font-mono font-bold shrink-0">
              Secondary Data
            </span>
          </div>
        </Place>

        {/* Left: Secondary Data Check SVG */}
        <Place x={60} y={208} w={540} h={452} at={2}>
          <div className="p-3 rounded-2xl bg-[var(--surface-2)] border border-purple-500/40 h-full flex items-center justify-center shadow-sm">
            <SecondaryDataCheckSvg size={460} />
          </div>
        </Place>

        {/* Right: Examples + Advantages + 6 Audit Questions */}
        <Place x={620} y={208} w={600} h={452} at={3}>
          <div className="grid grid-rows-2 gap-3 h-full text-right font-sans" dir="rtl">
            {/* Examples & Advantages */}
            <div className="p-4 rounded-2xl bg-[var(--surface-2)] border border-purple-500/50 flex flex-col justify-between shadow-sm">
              <div>
                <span className="font-black text-xs text-purple-400 block mb-2">📌 أمثلة على البيانات الثانوية:</span>
                <div className="grid grid-cols-2 gap-1.5 text-[11px] font-bold text-[var(--text)] mb-2.5">
                  <div className="p-1.5 rounded-lg bg-[var(--board-bg)] border border-purple-500/30">1. إحصائيات الجهاز المركزي للتعبئة العامة والإحصاء</div>
                  <div className="p-1.5 rounded-lg bg-[var(--board-bg)] border border-purple-500/30">2. تقرير سابق عن عدد الطلاب في المدارس</div>
                  <div className="p-1.5 rounded-lg bg-[var(--board-bg)] border border-purple-500/30">3. بيانات منشورة في بحث علمي</div>
                  <div className="p-1.5 rounded-lg bg-[var(--board-bg)] border border-purple-500/30">4. نتائج استطلاع أجراه باحث آخر</div>
                </div>
              </div>
              <div className="p-2 rounded-xl bg-emerald-950/30 border border-emerald-500/40 text-xs font-black text-emerald-300 text-center">
                ✅ مميزاتها: بتوفر الوقت · بتوفر المجهود · ممكن توفر تكلفة جمع البيانات
              </div>
            </div>

            {/* 6 Audit Questions */}
            <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-amber-500/50 flex flex-col justify-between shadow-md">
              <span className="font-black text-xs text-amber-400 block mb-1.5">🔍 لكن قبل استخدامها لازم نراجع 6 أسئلة:</span>
              <div className="grid grid-cols-2 gap-2 text-xs font-bold text-[var(--text)]">
                <div className="p-1.5 rounded-lg bg-[var(--board-bg)] border border-amber-500/30">1. مين اللي جمع البيانات؟</div>
                <div className="p-1.5 rounded-lg bg-[var(--board-bg)] border border-amber-500/30">2. اتجمعت إمتى؟</div>
                <div className="p-1.5 rounded-lg bg-[var(--board-bg)] border border-amber-500/30">3. اتجمعت إزاي؟</div>
                <div className="p-1.5 rounded-lg bg-[var(--board-bg)] border border-amber-500/30">4. هل التعريفات المستخدمة مناسبة؟</div>
                <div className="p-1.5 rounded-lg bg-[var(--board-bg)] border border-amber-500/30">5. هل فيها بيانات ناقصة أو تحيز؟</div>
                <div className="p-1.5 rounded-lg bg-[var(--board-bg)] border border-amber-500/30">6. هل مناسبة للسؤال الحالي؟</div>
              </div>
            </div>
          </div>
        </Place>
      </Scene>
    ),
  },

  // Slide 7: المقارنة الحاسمة (أولية vs ثانوية) + تنبيه الجودة + مثال الدمج
  {
    id: 'primary-vs-secondary',
    title: 'المقارنة الحاسمة بين البيانات الأولية والثانوية',
    scene: true,
    notes: (
      <>
        <p><b>مقارنة شاملة:</b></p>
        <ul>
          <li><b>مصدر البيانات:</b> الأولية أجمعها مباشرة | الثانوية موجودة مسبقاً.</li>
          <li><b>الغرض:</b> الأولية للدراسة الحالية | الثانوية أعيد استخدامها لغرض جديد.</li>
          <li><b>الوقت:</b> الأولية غالباً أطول | الثانوية غالباً أقل.</li>
          <li><b>التحكم:</b> الأولية تحكم أكبر في تصميم الجمع | الثانوية تعتمد على طريقة جمعها الأصلية.</li>
        </ul>
        <p><b>تنبيه مهم:</b> الجودة والموثوقية تعتمد على طريقة جمع البيانات وتنفيذها ومدى مناسبتها للسؤال، وليس على كونها أولية أو ثانوية. ويمكن الجمع بين النوعين حسب احتياج المشروع.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="جدول المقارنة المباشر · تنبيه الموثوقية والجودة · وإمكانية الجمع بين النوعين">
          المقارنة الحاسمة: الأولية vs الثانوية ⚖️
        </Heading>

        {/* Left: Visual Contrast SVG */}
        <Place x={60} y={108} w={500} h={355} at={1}>
          <div className="p-3 rounded-2xl bg-[var(--surface-2)] border border-amber-500/40 h-full flex items-center justify-center shadow-sm">
            <PrimaryVsSecondarySvg size={430} />
          </div>
        </Place>

        {/* Right: Comparison Table */}
        <Place x={580} y={108} w={640} h={355} at={2}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-[var(--border)] h-full flex flex-col justify-between shadow-md text-right font-sans" dir="rtl">
            <div className="flex items-center justify-between border-b border-[var(--border)] pb-2 mb-2">
              <span className="font-black text-sm text-[var(--primary)]">📋 جدول المقارنة المباشر</span>
              <span className="text-[10px] text-[var(--muted)] font-mono">Primary vs Secondary</span>
            </div>

            <div className="grid grid-cols-3 gap-2 px-3 py-1.5 rounded-xl bg-[var(--board-bg)] border border-[var(--border)] text-xs font-black text-[var(--muted)] text-center">
              <div>وجه المقارنة</div>
              <div className="text-emerald-400">أولية (Primary)</div>
              <div className="text-purple-400">ثانوية (Secondary)</div>
            </div>

            <div className="space-y-1.5 text-xs font-bold text-center">
              {[
                { k: 'مصدر البيانات', p: 'أجمعها مباشرة', s: 'موجودة مسبقاً' },
                { k: 'الغرض', p: 'الدراسة الحالية', s: 'أعيد استخدامها لغرض جديد' },
                { k: 'الوقت', p: 'غالباً أطول', s: 'غالباً أقل' },
                { k: 'التحكم', p: 'تحكم أكبر في تصميم الجمع', s: 'تعتمد على طريقة جمعها الأصلية' },
              ].map((row) => (
                <div key={row.k} className="grid grid-cols-3 gap-2 p-2 rounded-xl bg-[var(--board-bg)] border border-[var(--border)] items-center">
                  <div className="text-[var(--muted)]">{row.k}</div>
                  <div className="text-emerald-300">{row.p}</div>
                  <div className="text-purple-300">{row.s}</div>
                </div>
              ))}
            </div>
          </div>
        </Place>

        {/* Bottom: Quality Warning + Combined Project Example */}
        <Place x={60} y={478} w={1160} h={182} at={3}>
          <div className="grid grid-cols-2 gap-4 h-full text-right font-sans" dir="rtl">
            <div className="p-4 rounded-2xl bg-rose-950/25 border-2 border-rose-500/60 flex flex-col justify-between shadow-md">
              <span className="font-black text-sm text-rose-400 block">🚨 خلي بالك من نقطة مهمة جداً:</span>
              <p className="text-xs text-[var(--text)] font-bold leading-relaxed m-0">
                مش معنى إن البيانات <span className="text-emerald-300">أولية</span> إنها موثوقة تلقائياً، ومش معنى إن البيانات <span className="text-purple-300">ثانوية</span> إنها غير موثوقة.
              </p>
              <div className="p-2 rounded-xl bg-[var(--board-bg)] border border-rose-500/40 text-xs font-black text-amber-300 text-center">
                الجودة تعتمد على طريقة جمع البيانات وتنفيذها ومدى مناسبتها للسؤال!
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[var(--safe-soft)] border-2 border-[var(--safe)]/50 flex flex-col justify-between shadow-md">
              <span className="font-black text-sm text-[var(--safe)] block">🎯 مثال يثبت الفهم (مشروع ساعات استخدام الإنترنت):</span>
              <div className="space-y-1.5 text-xs font-bold text-[var(--text)]">
                <div>• عملت استبياناً جديداً وسألت الطلاب ➔ <span className="text-emerald-300">بيانات أولية</span>.</div>
                <div>• استخدمت تقريراً منشوراً من العام الماضي ➔ <span className="text-purple-300">بيانات ثانوية</span>.</div>
              </div>
              <div className="p-2 rounded-xl bg-[var(--board-bg)] border border-[var(--safe)]/40 text-xs font-black text-[var(--safe)] text-center">
                💡 وممكن تجمع النوعين مع بعض حسب احتياج المشروع!
              </div>
            </div>
          </div>
        </Place>
      </Scene>
    ),
  },
];
