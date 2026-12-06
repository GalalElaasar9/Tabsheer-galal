// Board scenes · Grade 2 · Unit 7 · Lesson 1 · Part 1: Intro, Meaning, Traditional vs ML, Supervised Learning
import type { FrameDef } from '../../board/types';
import { Box, Doodle, Heading, Line, Num, Place, Scene, Txt, Underline } from '../../sketch/Sketch';
import { CatVsDogVisualSvg, SpamClassifierSvg, SupervisedPetsSvg, TraditionalVsMlSvg } from './visuals';

const STOPS = [
  'مقدمة: قطة أم كلب؟',
  'تعريف التعلم الآلي',
  'البرمجة التقليدية vs التعلم الآلي',
  'التعلم الخاضع للإشراف والوسم',
  'التعلم غير الخاضع للإشراف',
  'التعلم المعزز (State·Action·Reward)',
  'التصنيف (Classification)',
  'السمة (Feature)',
  'التجميع (Clustering) والمقارنة',
  'التحيز والصندوق الأسود والملخص 🏁',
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
        <p><b>الدرس الأول (7-1): أساسيات التعلم الآلي</b></p>
        <p>الصف الثاني الثانوي (بكالوريا) · الفصل السابع: مقدمة في التعلم الآلي.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Txt x={640} y={110} size={28} c="purple">الصف الثاني الثانوي · بكالوريا · الفصل السابع · الدرس الأول (7-1)</Txt>
        <Txt x={640} y={205} size={56}>أساسيات التعلم الآلي</Txt>
        <Txt x={640} y={272} size={38} c="blue">تعلم الأنماط · الأنواع الثلاثة · التصنيف والتجميع · التحيز والصندوق الأسود</Txt>
        <Underline x={300} y={312} w={680} c="blue" />
        <Txt x={640} y={360} size={26} c="blue">Machine Learning · Supervised · Unsupervised · Reinforcement · Bias &amp; Black Box</Txt>

        {[
          ['🤖', 'التعلم الآلي'],
          ['🏷️', 'التصنيف والوسم'],
          ['🧩', 'التجميع والسمات'],
          ['🎮', 'التعلم المعزز'],
          ['⚖️', 'التحيز والصندوق الأسود'],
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
        <p><b>خريطة محطات الدرس:</b> 10 محطات تغطي أساسيات التعلم الآلي.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading>خريطة محطات أساسيات التعلم الآلي 🗺️</Heading>
        <Box x={110} y={135} w={1060} h={95} c="pink" fill="pink" size={22} tc="ink">
          ❓ إزاي الكمبيوتر يقدر يتعلم من البيانات والأمثلة بدل ما نكتب له كل قاعدة يدوياً، وإيه حدوده ومخاطره؟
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
    id: 'intro-and-meaning',
    title: 'مقدمة الدرس وتعريف التعلم الآلي',
    scene: true,
    notes: (
      <>
        <p><b>مقدمة الدرس + ١. يعني إيه التعلم الآلي؟</b></p>
        <p>مثال القطة والكلب، تعريف كتاب الوزارة، التوضيح المبسط، ومثال تمييز البريد المزعج.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="لماذا نحتاج التعلم الآلي بدلاً من كتابة كل قاعدة يدوياً؟">
          ١ · مقدمة الدرس ومعنى التعلم الآلي 🤖
        </Heading>

        {/* Right column: Cat vs Dog intro + Definition */}
        <Place x={50} y={115} w={575} h={570} at={1}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-[var(--border)] h-full flex flex-col justify-between gap-3 shadow-md text-right font-sans" dir="rtl">
            <div className="rounded-xl bg-[var(--warn-soft)] border border-[var(--warn)] p-3">
              <div className="font-black text-[var(--warn)] text-[14px] mb-1">🐱 لو عايزين نعلّم الكمبيوتر يفرّق بين صورة قطة وصورة كلب</div>
              <p className="text-[12.5px] text-[var(--text)] font-semibold leading-relaxed mb-2">
                صعب نكتب كل المواصفات يدوياً؛ هنلاقي إن كتابة كل القواعد يدوياً صعبة جداً، ومن هنا ظهرت فكرة <b>التعلم الآلي (Machine Learning)</b>.
              </p>
              <CatVsDogVisualSvg />
            </div>

            <div className="rounded-xl bg-[var(--info-soft)] border border-[var(--info)] p-3.5">
              <div className="font-black text-[var(--info)] text-[14px] mb-1">💡 يعني إيه التعلم الآلي؟</div>
              <p className="text-[12.5px] text-[var(--text)] font-bold leading-relaxed">
                <span className="text-[var(--info)] font-black">التعريف <span className="text-[10px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>: </span>
                مجال يستخدم خوارزميات تتعلم أنماطاً من البيانات لبناء نموذج يؤدي مهمة محددة، مثل التنبؤ أو التصنيف أو دعم قرار على بيانات جديدة. وهو أحد الأساليب الرئيسة المستخدمة في بناء أنظمة الذكاء الاصطناعي.
              </p>
              <p className="text-[12.5px] text-[var(--text)] mt-2 leading-relaxed">
                <b>بمعنى أبسط:</b> بدل ما الإنسان يكتب للكمبيوتر كل القواعد اللي يمشي عليها، بنديله بيانات وأمثلة، والكمبيوتر يتعلم منها الأنماط، وبعد كده يستخدم اللي اتعلمه علشان يتعامل مع بيانات جديدة.
              </p>
            </div>
          </div>
        </Place>

        {/* Left column: Spam example */}
        <Place x={645} y={115} w={585} h={570} at={2}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-[var(--safe)] h-full flex flex-col justify-between gap-3 shadow-md text-right font-sans" dir="rtl">
            <div>
              <div className="font-black text-[var(--safe)] text-[15px] mb-2">📧 مثال بسيط: تمييز رسائل البريد المزعجة</div>
              <div className="rounded-xl bg-[var(--surface)] border border-[var(--border)] p-3.5 text-[13px] text-[var(--text)] font-semibold leading-relaxed space-y-2">
                <p>عايزين نعلّم الكمبيوتر يميّز رسائل البريد المزعجة، فنديله أمثلة كثيرة:</p>
                <ul className="list-disc pr-5 space-y-1">
                  <li>رسائل مزعجة ونعرفه إنها <b>مزعجة</b>.</li>
                  <li>رسائل عادية ونعرفه إنها <b>عادية</b>.</li>
                </ul>
                <p>بعد ما يتدرب، لما توصله رسالة جديدة يحاول يتوقع هل هي مزعجة ولا عادية.</p>
              </div>
            </div>

            <SpamClassifierSvg />

            <div className="rounded-xl bg-[var(--safe-soft)] border border-[var(--safe)] p-3 text-[13px] text-[var(--text)] font-bold text-center">
              ✓ إذن الكمبيوتر لم نكتب له كل قاعدة بنفسنا، لكنه تعلّم أنماطاً من الأمثلة.
            </div>
          </div>
        </Place>
      </Scene>
    ),
  },
  {
    id: 'traditional-vs-ml',
    title: 'الفرق بين البرمجة التقليدية والتعلم الآلي',
    scene: true,
    notes: (
      <>
        <p><b>٢. الفرق بين البرمجة التقليدية والتعلم الآلي</b></p>
        <p>مخطط الفرق بين الطريقتين ومثال درجة النجاح (50 فأكثر).</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="إمتى نكتب القواعد بنفسنا، وإمتى نخلي الكمبيوتر يتعلم الأنماط؟">
          ٢ · الفرق بين البرمجة التقليدية والتعلم الآلي ⚙️
        </Heading>

        <Place x={60} y={115} w={1160} h={285} at={1}>
          <div className="p-3.5 rounded-2xl bg-[var(--surface-2)] border-2 border-[var(--border)] h-full flex items-center justify-center shadow-md">
            <TraditionalVsMlSvg />
          </div>
        </Place>

        <Place x={60} y={415} w={740} h={270} at={2}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-[var(--primary)] h-full flex flex-col justify-center gap-2.5 shadow-md text-right font-sans" dir="rtl">
            <div className="font-black text-[var(--primary)] text-[15px]">🎓 مثال من الحياة اليومية: هل الطالب ناجح أم راسب؟</div>
            <div className="rounded-xl bg-[var(--info-soft)] border border-[var(--info)] p-3 text-[13px] text-[var(--text)] font-semibold">
              <b className="text-[var(--info)]">في البرمجة التقليدية:</b> نكتب قاعدة إن الدرجة <b>50 أو أكثر</b> تعني ناجح.
            </div>
            <div className="rounded-xl bg-[var(--safe-soft)] border border-[var(--safe)] p-3 text-[13px] text-[var(--text)] font-semibold">
              <b className="text-[var(--safe)]">في التعلم الآلي:</b> ممكن نستخدم بيانات طلاب سابقين، مثل درجاتهم ونتائجهم، ليتعلم النموذج أنماطاً تساعده على التنبؤ بنتيجة طالب جديد.
            </div>
          </div>
        </Place>

        <Place x={820} y={415} w={400} h={270} at={3}>
          <div className="p-4 rounded-2xl bg-[var(--warn-soft)] border-2 border-[var(--warn)] h-full flex flex-col justify-center gap-2 shadow-md text-right font-sans" dir="rtl">
            <div className="font-black text-[var(--warn)] text-[16px]">📌 ملحوظة مهمة</div>
            <p className="text-[14px] text-[var(--text)] font-bold leading-relaxed">
              لو عندنا قاعدة واضحة وبسيطة زي شرط النجاح (50 فأكثر)، مش لازم نستخدم التعلم الآلي؛ <b>البرمجة العادية تكفي</b>.
            </p>
          </div>
        </Place>
      </Scene>
    ),
  },
  {
    id: 'supervised-learning',
    title: 'أنواع التعلم الآلي وأولاً: التعلم الخاضع للإشراف',
    scene: true,
    notes: (
      <>
        <p><b>٣. أنواع التعلم الآلي + أولاً: التعلم الخاضع للإشراف ومصطلح الوسم (Label)</b></p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="نظرة على الأنواع الثلاثة ثم تفصيل النوع الأول: التعلم الخاضع للإشراف">
          ٣ · أنواع التعلم الآلي — أولاً: التعلم الخاضع للإشراف 🏷️
        </Heading>

        {/* Top strip: 3 types overview */}
        <Place x={50} y={110} w={1180} h={135} at={1}>
          <div className="grid grid-cols-3 gap-3 h-full text-right font-sans" dir="rtl">
            <div className="rounded-2xl bg-[var(--info-soft)] border-2 border-[var(--info)] p-3 shadow-sm">
              <div className="font-black text-[var(--info)] text-[13.5px]">١. التعلم الخاضع للإشراف (Supervised)</div>
              <p className="text-[12px] text-[var(--text)] font-semibold mt-1">بيانات معها إجابات صحيحة، وبعد التدريب يتنبأ بإجابات بيانات جديدة.</p>
            </div>
            <div className="rounded-2xl bg-[var(--safe-soft)] border-2 border-[var(--safe)] p-3 shadow-sm">
              <div className="font-black text-[var(--safe)] text-[13.5px]">٢. غير الخاضع للإشراف (Unsupervised)</div>
              <p className="text-[12px] text-[var(--text)] font-semibold mt-1">بيانات بدون إجابات جاهزة؛ يكتشف الأنماط والتجمعات بنفسه.</p>
            </div>
            <div className="rounded-2xl bg-[var(--primary-soft)] border-2 border-[var(--primary)] p-3 shadow-sm">
              <div className="font-black text-[var(--primary)] text-[13.5px]">٣. التعلم المعزز (Reinforcement)</div>
              <p className="text-[12px] text-[var(--text)] font-semibold mt-1">يتعلم بالتجربة والتفاعل مع البيئة ويحصل على مكافآت.</p>
            </div>
          </div>
        </Place>

        {/* Bottom Left: Supervised details + table */}
        <Place x={50} y={260} w={600} h={430} at={2}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-[var(--info)] h-full flex flex-col justify-between gap-2.5 shadow-md text-right font-sans" dir="rtl">
            <div>
              <div className="font-black text-[var(--info)] text-[15px] mb-1">أولاً: التعلم الخاضع للإشراف (Supervised Learning)</div>
              <p className="text-[13px] text-[var(--text)] font-bold">
                <span className="text-[var(--info)] font-black">التعريف <span className="text-[10px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>: </span>
                يتعلم من أمثلة موسومة (يعني كل مثال معاه الإجابة الصحيحة بتاعته).
              </p>
            </div>

            <div className="rounded-xl bg-[var(--surface)] border border-[var(--border)] p-3">
              <div className="font-black text-[var(--info)] text-[12.5px] mb-1.5">مثال: صور حيوانات، وكل صورة مكتوب عليها نوع الحيوان</div>
              <table className="w-full text-[12.5px] border-collapse text-[var(--text)]">
                <thead>
                  <tr className="border-b border-[var(--border)] text-[var(--warn)]">
                    <th className="py-1.5 px-2 text-right">الصورة</th>
                    <th className="py-1.5 px-2 text-right">الوسم</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border)] font-semibold">
                  <tr><td className="py-1.5 px-2">صورة قطة 🐱</td><td className="py-1.5 px-2 font-black">قطة</td></tr>
                  <tr><td className="py-1.5 px-2">صورة كلب 🐶</td><td className="py-1.5 px-2 font-black">كلب</td></tr>
                  <tr><td className="py-1.5 px-2">صورة طائر 🐦</td><td className="py-1.5 px-2 font-black">طائر</td></tr>
                </tbody>
              </table>
            </div>

            <p className="text-[12.5px] text-[var(--text)] font-semibold">
              الكمبيوتر يتعلم من الصور والإجابات، وبعد كده لو عرضنا عليه صورة جديدة يحاول يحدد نوع الحيوان.
            </p>
          </div>
        </Place>

        {/* Bottom Right: Label term + Visual */}
        <Place x={670} y={260} w={560} h={430} at={3}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-[var(--safe)] h-full flex flex-col justify-between gap-3 shadow-md text-right font-sans" dir="rtl">
            <SupervisedPetsSvg />

            <div className="rounded-xl bg-[var(--safe-soft)] border-2 border-[var(--safe)] p-3.5">
              <div className="font-black text-[var(--safe)] text-[14.5px] mb-1">🏷️ مصطلح مهم: الوسم (Label)</div>
              <p className="text-[13px] text-[var(--text)] font-bold leading-relaxed">
                <span className="text-[var(--safe)] font-black">التعريف <span className="text-[10px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>: </span>
                الإجابة الصحيحة المعروفة المرفقة بالبيانات.
              </p>
              <p className="text-[12.5px] text-[var(--text)] mt-1.5 font-semibold">
                <b>بمعنى أبسط:</b> يعني الإجابة اللي بنرفقها بالمثال علشان النموذج يتعلم منها.
              </p>
            </div>
          </div>
        </Place>
      </Scene>
    ),
  },
];
