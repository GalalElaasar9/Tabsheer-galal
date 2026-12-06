// Board scenes · Grade 2 · Unit 7 · Lesson 1 · Part 1: Intro, 4 Parts of ML, Traditional vs ML, Supervised Learning
import type { FrameDef } from '../../board/types';
import { Box, Doodle, Heading, Line, Num, Place, Scene, Txt, Underline } from '../../sketch/Sketch';
import { CatIntroSvg, MlTrainingPredictSvg, SupervisedCatDogSvg, ThreeParadigmsSvg, TraditionalVsMlSvg } from './visuals';

const STOPS = [
  'مقدمة: كيف يتعلم الكمبيوتر؟',
  'تعريف التعلم الآلي',
  'الأجزاء الأربعة للتعلم الآلي',
  'البرمجة التقليدية vs التعلم الآلي',
  'التعلم الخاضع للإشراف والوسم',
  'التعلم غير الخاضع للإشراف والتجميع',
  'التعلم المعزز ومقارنة الأنواع',
  'التصنيف (Classification) ومراحله',
  'السمة (Feature)',
  'التطبيق والتقييم 🏁',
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
        <Txt x={640} y={272} size={36} c="blue">البيانات والأنماط · البرمجة التقليدية vs التعلم الآلي · الأنواع الثلاثة · التصنيف والسمة</Txt>
        <Underline x={280} y={312} w={720} c="blue" />
        <Txt x={640} y={360} size={25} c="blue">Machine Learning · Supervised · Unsupervised · Reinforcement · Classification · Feature</Txt>

        {[
          ['🤖', 'التعلم الآلي'],
          ['📊', 'البيانات والأنماط'],
          ['🏷️', 'الوسم والتصنيف'],
          ['🧩', 'التجميع والعناقيد'],
          ['🎮', 'التعلم المعزز'],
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
          ❓ هل الكمبيوتر يقدر يتعلم من غير ما نكتب له كل خطوة يعملها، وكيف يتعلم الأنماط ويصنّف أو يجمّع البيانات؟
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
    title: 'المقدمة وما المقصود بالتعلم الآلي',
    scene: true,
    notes: (
      <>
        <p><b>مقدمة الدرس + ١. ما المقصود بالتعلم الآلي؟</b></p>
        <p>مثال صور القطط المختلفة، ثم تعريف كتاب الوزارة وتوضيحه بأسلوب مبسط.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="هل الكمبيوتر يقدر يتعلم من غير ما نكتب له كل خطوة يعملها؟">
          ١ · مقدمة الدرس وما المقصود بالتعلم الآلي 🤖
        </Heading>

        {/* Right: Intro */}
        <Place x={50} y={115} w={575} h={570} at={1}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-[var(--warn)] h-full flex flex-col justify-between gap-3 shadow-md text-right font-sans" dir="rtl">
            <div className="rounded-xl bg-[var(--warn-soft)] border border-[var(--warn)] p-3.5">
              <div className="font-black text-[var(--warn)] text-[14.5px] mb-1.5">🐱 مثال من حياتنا: تخيّل أول مرة تشوف قطة</div>
              <p className="text-[12.5px] text-[var(--text)] font-semibold leading-relaxed">
                حد قالك دي قطة، وبدأ يوريك صور قطط مختلفة: <b>قطة بيضاء · قطة سوداء · قطة صغيرة · قطة كبيرة · قطة واقفة وقطة نايمة</b>. بعد ما تشوف صور كتير، هتبدأ تعرف شكل القطة، ولما تشوف صورة جديدة غالباً هتقدر تميّزها.
              </p>
            </div>

            <CatIntroSvg />

            <div className="rounded-xl bg-[var(--surface)] border border-[var(--border)] p-3 text-[13px] text-[var(--text)] font-bold text-center">
              ✓ الكمبيوتر يعمل حاجة مشابهة: بياخد مجموعة بيانات وأمثلة، ويتعلم منها أنماطاً تساعده ينفذ مهمة معينة على بيانات جديدة.
            </div>
          </div>
        </Place>

        {/* Left: Official definition */}
        <Place x={645} y={115} w={585} h={570} at={2}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-[var(--info)] h-full flex flex-col justify-center gap-4 shadow-md text-right font-sans" dir="rtl">
            <div className="rounded-xl bg-[var(--info-soft)] border border-[var(--info)] p-4">
              <div className="font-black text-[var(--info)] text-[15px] mb-2">
                💡 ما المقصود بالتعلم الآلي؟
              </div>
              <p className="text-[13.5px] text-[var(--text)] font-bold leading-relaxed">
                <span className="text-[var(--info)] font-black">التعريف <span className="text-[10px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>: </span>
                تقنية تتعلم الأنماط والانتظامات من كميات كبيرة من البيانات بحيث يمكن إصدار أحكام وتنبؤات على بيانات جديدة.
              </p>
            </div>

            <div className="rounded-xl bg-[var(--safe-soft)] border border-[var(--safe)] p-4">
              <div className="font-black text-[var(--safe)] text-[14.5px] mb-1.5">✨ بمعنى أبسط</div>
              <p className="text-[13.5px] text-[var(--text)] font-semibold leading-relaxed">
                التعلم الآلي هو إننا ندي الكمبيوتر <b>بيانات وأمثلة</b>، وهو يتعلم منها <b>العلاقات والأنماط</b>، وبعد كده يستخدم اللي اتعلمه علشان يتعامل مع <b>بيانات جديدة</b> ويطلع توقع أو قرار.
              </p>
            </div>
          </div>
        </Place>
      </Scene>
    ),
  },
  {
    id: 'definition-four-parts',
    title: 'تفكيك تعريف التعلم الآلي: ٤ أجزاء رئيسية',
    scene: true,
    notes: (
      <>
        <p><b>تفصيل التعريف كلمة كلمة:</b> أولاً البيانات (Data)، ثانياً الأنماط والانتظامات (Patterns)، ثالثاً التنبؤ (Prediction)، رابعاً بيانات جديدة (New Data).</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="البيانات (Data) · الأنماط (Patterns) · التنبؤ (Prediction) · بيانات جديدة (New Data)">
          ١ · تفكيك تعريف التعلم الآلي (٤ خطوات مترابطة) 🔍
        </Heading>

        {/* Right: Data + Table */}
        <Place x={50} y={112} w={575} h={575} at={1}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-[var(--info)] h-full flex flex-col justify-between gap-2.5 shadow-md text-right font-sans" dir="rtl">
            <div className="rounded-xl bg-[var(--info-soft)] border border-[var(--info)] p-3">
              <div className="font-black text-[var(--info)] text-[14px]">أولاً: البيانات (Data) — بيانات التدريب</div>
              <p className="text-[12.2px] text-[var(--text)] font-semibold mt-1">
                هي المعلومات اللي بندخلها للكمبيوتر علشان يتعلم منها. مثال: لو عايزين نعلمه يتوقع نتيجة طالب:
              </p>
              <table className="w-full text-[11.8px] border-collapse bg-[var(--surface)] rounded-xl overflow-hidden border border-[var(--border)] text-[var(--text)] mt-2">
                <thead>
                  <tr className="border-b border-[var(--border)] text-[var(--warn)]">
                    <th className="py-1.5 px-2 text-right">الطالب</th>
                    <th className="py-1.5 px-2 text-right">درجاته السابقة</th>
                    <th className="py-1.5 px-2 text-right">الحضور</th>
                    <th className="py-1.5 px-2 text-right">النتيجة</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border)] font-semibold">
                  <tr><td className="py-1 px-2">أحمد</td><td className="py-1 px-2">85</td><td className="py-1 px-2">95%</td><td className="py-1 px-2 text-[var(--safe)] font-black">ناجح</td></tr>
                  <tr><td className="py-1 px-2">محمد</td><td className="py-1 px-2">40</td><td className="py-1 px-2">60%</td><td className="py-1 px-2 text-[var(--danger)] font-black">يحتاج دعم</td></tr>
                  <tr><td className="py-1 px-2">سارة</td><td className="py-1 px-2">92</td><td className="py-1 px-2">98%</td><td className="py-1 px-2 text-[var(--safe)] font-black">ناجحة</td></tr>
                  <tr><td className="py-1 px-2">منى</td><td className="py-1 px-2">55</td><td className="py-1 px-2">70%</td><td className="py-1 px-2 text-[var(--danger)] font-black">تحتاج دعم</td></tr>
                </tbody>
              </table>
            </div>

            <div className="rounded-xl bg-[var(--primary-soft)] border border-[var(--primary)] p-3">
              <div className="font-black text-[var(--primary)] text-[14px]">ثانياً: الأنماط والانتظامات (Patterns)</div>
              <p className="text-[12px] text-[var(--text)] font-semibold mt-1">
                الكمبيوتر يحاول يكتشف العلاقات المتكررة الموجودة في البيانات (مثلاً: الطلاب اللي درجاتهم السابقة مرتفعة وحضورهم منتظم غالباً يحققون نتائج جيدة).
              </p>
              <p className="text-[11.5px] text-[var(--warn)] font-black mt-1">
                ⚠️ خد بالك: ده نمط اكتشفه من البيانات، مش قاعدة مؤكدة تنطبق على كل طالب.
              </p>
            </div>
          </div>
        </Place>

        {/* Left: Prediction + New Data + Visual */}
        <Place x={645} y={112} w={585} h={575} at={2}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-[var(--safe)] h-full flex flex-col justify-between gap-2.5 shadow-md text-right font-sans" dir="rtl">
            <div className="rounded-xl bg-[var(--safe-soft)] border border-[var(--safe)] p-3">
              <div className="font-black text-[var(--safe)] text-[14px]">ثالثاً: التنبؤ (Prediction)</div>
              <p className="text-[12.2px] text-[var(--text)] font-semibold mt-1">
                استخدام اللي اتعلمه الكمبيوتر علشان يتوقع نتيجة بيانات جديدة (مثلاً نديله بيانات طالب جديد فيتوقع هل محتاج دعم دراسي أم لا).
              </p>
            </div>

            <MlTrainingPredictSvg />

            <div className="rounded-xl bg-[var(--warn-soft)] border border-[var(--warn)] p-3">
              <div className="font-black text-[var(--warn)] text-[14px]">رابعاً: بيانات جديدة (New Data)</div>
              <p className="text-[12px] text-[var(--text)] font-semibold mt-1 leading-relaxed">
                بيانات الكمبيوتر مشافهاش أثناء التدريب؛ هدفنا مش إن الكمبيوتر <b>يحفظ</b> الأمثلة، لكن <b>يتعلم منها</b> ويقدر يتعامل مع أمثلة جديدة.
              </p>
              <p className="text-[11.8px] text-[var(--text)] font-bold mt-1">
                🐱 <b>مثال:</b> لو درّبنا الكمبيوتر على صور 100 قطة، وبعد كده عرضنا صورة قطة مختلفة تماماً، يستخدم الأنماط اللي اتعلمها ليتوقع إن الصورة لقطة.
              </p>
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
        <p>مثال البريد المزعج، المخططين، جدول المقارنة، وملاحظة عملية الجمع البسيطة.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="مثال برنامج يحدد إذا كانت الرسالة الإلكترونية مزعجة أم عادية">
          ٢ · الفرق بين البرمجة التقليدية والتعلم الآلي ⚙️
        </Heading>

        <Place x={50} y={110} w={1180} h={215} at={1}>
          <div className="p-2.5 rounded-2xl bg-[var(--surface-2)] border-2 border-[var(--border)] h-full flex items-center justify-center shadow-md">
            <TraditionalVsMlSvg />
          </div>
        </Place>

        {/* Bottom Right: Examples of both */}
        <Place x={50} y={338} w={575} h={350} at={2}>
          <div className="p-3.5 rounded-2xl bg-[var(--surface-2)] border-2 border-[var(--info)] h-full flex flex-col justify-between gap-2 shadow-md text-right font-sans" dir="rtl">
            <div className="rounded-xl bg-[var(--info-soft)] border border-[var(--info)] p-2.5 text-[12px] text-[var(--text)] font-semibold">
              <div className="font-black text-[var(--info)] text-[13px] mb-1">الطريقة الأولى: البرمجة التقليدية (المبرمج يكتب القواعد)</div>
              <ul className="list-disc pr-4 space-y-0.5">
                <li>لو الرسالة فيها كلمة معينة ➔ زوّد احتمال إنها مزعجة.</li>
                <li>لو المرسل معروف ➔ اعتبرها رسالة عادية.</li>
                <li>لو الرسالة فيها علامات كثيرة ➔ افحصها.</li>
              </ul>
            </div>
            <div className="rounded-xl bg-[var(--safe-soft)] border border-[var(--safe)] p-2.5 text-[12px] text-[var(--text)] font-semibold">
              <div className="font-black text-[var(--safe)] text-[13px] mb-1">الطريقة الثانية: التعلم الآلي</div>
              <p>بدل ما نكتب كل القواعد، ندي الكمبيوتر أمثلة كثيرة لرسائل مصنفة بالفعل (رسالة مزعجة / رسالة عادية)، فيتعلم الأنماط ويصنّف رسائل جديدة.</p>
            </div>
          </div>
        </Place>

        {/* Bottom Left: Table + Note */}
        <Place x={645} y={338} w={585} h={350} at={3}>
          <div className="p-3.5 rounded-2xl bg-[var(--surface-2)] border-2 border-[var(--primary)] h-full flex flex-col justify-between gap-2 shadow-md text-right font-sans" dir="rtl">
            <table className="w-full text-[12px] border-collapse bg-[var(--surface)] rounded-xl overflow-hidden border border-[var(--border)] text-[var(--text)]">
              <thead>
                <tr className="bg-[var(--primary-soft)] text-[var(--primary)]">
                  <th className="py-2 px-2.5 text-right font-black">وجه المقارنة</th>
                  <th className="py-2 px-2.5 text-right font-black">البرمجة التقليدية</th>
                  <th className="py-2 px-2.5 text-right font-black">التعلم الآلي</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)] font-bold">
                <tr>
                  <td className="py-2 px-2.5">القواعد</td>
                  <td className="py-2 px-2.5">يكتبها المبرمج</td>
                  <td className="py-2 px-2.5 text-[var(--safe)]">يتعلمها النموذج من البيانات</td>
                </tr>
                <tr>
                  <td className="py-2 px-2.5">دور البيانات</td>
                  <td className="py-2 px-2.5">مدخلات للتنفيذ</td>
                  <td className="py-2 px-2.5 text-[var(--safe)]">أمثلة للتعلم</td>
                </tr>
                <tr>
                  <td className="py-2 px-2.5">النتيجة</td>
                  <td className="py-2 px-2.5">تنفيذ القواعد</td>
                  <td className="py-2 px-2.5 text-[var(--safe)]">توقع أو قرار مبني على الأنماط</td>
                </tr>
              </tbody>
            </table>

            <div className="rounded-xl bg-[var(--warn-soft)] border border-[var(--warn)] p-2.5 text-[12px] text-[var(--text)] font-bold">
              <span className="text-[var(--warn)] font-black">📌 معلومة مهمة: </span>
              مش معنى كده إن التعلم الآلي أفضل في كل حاجة؛ لو عايزين نحسب <b>مجموع عددين</b> تكفي عملية جمع بسيطة. التعلم الآلي مفيد خصوصاً لما تكون المشكلة معقدة ويصعب كتابة قواعدها يدوياً.
            </div>
          </div>
        </Place>
      </Scene>
    ),
  },
  {
    id: 'three-types-and-supervised',
    title: 'الأنواع الثلاثة وأولاً: التعلم الخاضع للإشراف',
    scene: true,
    notes: (
      <>
        <p><b>٣. الأنواع الثلاثة للتعلم الآلي + النوع الأول: التعلم الخاضع للإشراف (Supervised) + الوسم (Label)</b></p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="السؤال الأهم: إيه نوع البيانات اللي الكمبيوتر بيتعلم منها؟">
          ٣ · الأنواع الثلاثة — أولاً: التعلم الخاضع للإشراف 🏷️
        </Heading>

        {/* Top overview SVG */}
        <Place x={50} y={108} w={1180} h={155} at={1}>
          <div className="p-2 rounded-2xl bg-[var(--surface-2)] border-2 border-[var(--border)] h-full flex items-center justify-center shadow-sm">
            <ThreeParadigmsSvg />
          </div>
        </Place>

        {/* Bottom Right: Supervised + Cat/Dog */}
        <Place x={50} y={276} w={575} h={412} at={2}>
          <div className="p-3.5 rounded-2xl bg-[var(--surface-2)] border-2 border-[var(--info)] h-full flex flex-col justify-between gap-2 shadow-md text-right font-sans" dir="rtl">
            <div className="rounded-xl bg-[var(--info-soft)] border border-[var(--info)] p-2.5">
              <div className="font-black text-[var(--info)] text-[14px]">النوع الأول: التعلم الخاضع للإشراف (Supervised Learning)</div>
              <p className="text-[12.2px] text-[var(--text)] font-bold mt-1">
                <span className="text-[var(--info)] font-black">التعريف <span className="text-[9.5px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>: </span>
                يتعلم من أمثلة موسومة (كل مثال معاه الإجابة الصحيحة المعروفة).
              </p>
            </div>

            <SupervisedCatDogSvg />

            <p className="text-[12px] text-[var(--text)] font-semibold">
              الكمبيوتر عنده: <b>صورة + الإجابة الصحيحة المرتبطة بالصورة</b>. وبعد التدريب يتوقع لصور جديدة. <b>وليه اسمه خاضع للإشراف؟</b> لأننا أثناء التدريب بنوفر له الإجابات الصحيحة وكأننا بنشرف على عملية التعلم ونوجهها.
            </p>
          </div>
        </Place>

        {/* Bottom Left: News Articles table + Label term */}
        <Place x={645} y={276} w={585} h={412} at={3}>
          <div className="p-3.5 rounded-2xl bg-[var(--surface-2)] border-2 border-[var(--safe)] h-full flex flex-col justify-between gap-2 shadow-md text-right font-sans" dir="rtl">
            <div className="rounded-xl bg-[var(--surface)] border border-[var(--border)] p-2.5">
              <div className="font-black text-[var(--info)] text-[12.5px] mb-1">📰 مثال ثانٍ: تصنيف المقالات الإخبارية</div>
              <table className="w-full text-[11.8px] border-collapse text-[var(--text)]">
                <thead>
                  <tr className="border-b border-[var(--border)] text-[var(--warn)]">
                    <th className="py-1 px-2 text-right">المقال</th>
                    <th className="py-1 px-2 text-right">الفئة الصحيحة</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border)] font-semibold">
                  <tr><td className="py-1 px-2">خبر عن مباراة</td><td className="py-1 px-2 font-black">رياضة</td></tr>
                  <tr><td className="py-1 px-2">خبر عن الانتخابات</td><td className="py-1 px-2 font-black">سياسة</td></tr>
                  <tr><td className="py-1 px-2">خبر عن الأسعار</td><td className="py-1 px-2 font-black">اقتصاد</td></tr>
                  <tr><td className="py-1 px-2">خبر عن بطولة</td><td className="py-1 px-2 font-black">رياضة</td></tr>
                </tbody>
              </table>
            </div>

            <div className="rounded-xl bg-[var(--safe-soft)] border-2 border-[var(--safe)] p-3">
              <div className="font-black text-[var(--safe)] text-[13.5px]">🏷️ مصطلح مهم: الوسم (Label)</div>
              <p className="text-[12.2px] text-[var(--text)] font-bold mt-1">
                <span className="text-[var(--safe)] font-black">التعريف <span className="text-[9.5px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>: </span>
                الإجابة الصحيحة المعروفة المرفقة بالبيانات.
              </p>
              <div className="text-[11.5px] text-[var(--text)] font-semibold mt-1">
                مثال: صورة القطة ➔ «قطة» · صورة الكلب ➔ «كلب» · البريد المزعج ➔ «مزعجة».
              </div>
            </div>
          </div>
        </Place>
      </Scene>
    ),
  },
];
