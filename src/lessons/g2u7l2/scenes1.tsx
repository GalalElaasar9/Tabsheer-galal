// Board scenes · Grade 2 · Unit 7 · Lesson 2 · Part 1: Intro, Neural Networks, Layers, Neuron & Weights
import type { FrameDef } from '../../board/types';
import { Box, Doodle, Heading, Line, Num, Place, Scene, Txt, Underline } from '../../sketch/Sketch';
import { FactoryVsNeuralSvg, NeuralLayersSvg } from './visuals';

const STOPS = [
  'مقدمة: قطة أم كلب؟',
  'تعريف الشبكة العصبية وخط الإنتاج',
  'طبقة الإدخال والمخفية والإخراج',
  'الخلية العصبية والوزن (Weight)',
  'آلية عمل الخلية (Bias & Activation)',
  'تدريب الشبكة ودالة الخسارة',
  'الانتشار العكسي (Backprop)',
  'مراحل التدريب والتعميم',
  'فرط التخصيص (Overfitting)',
  'التعلم العميق والفرق والملخص 🏁',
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
        <p><b>الدرس الثاني (7-2): الشبكات العصبية والتعلم العميق</b></p>
        <p>الصف الثاني الثانوي (بكالوريا) · الفصل السابع: مقدمة في التعلم الآلي.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Txt x={640} y={110} size={28} c="purple">الصف الثاني الثانوي · بكالوريا · الفصل السابع · الدرس الثاني (7-2)</Txt>
        <Txt x={640} y={205} size={56}>الشبكات العصبية والتعلم العميق</Txt>
        <Txt x={640} y={272} size={36} c="blue">الطبقات · الأوزان والانحياز · التدريب والانتشار العكسي · التعميم والتعلم العميق</Txt>
        <Underline x={270} y={312} w={740} c="blue" />
        <Txt x={640} y={360} size={25} c="blue">Neural Networks · Weights &amp; Bias · Loss &amp; Backpropagation · Overfitting · Deep Learning</Txt>

        {[
          ['🧠', 'الشبكة العصبية'],
          ['⚙️', 'الخلية والوزن'],
          ['📉', 'الخسارة والتدريب'],
          ['🎯', 'التعميم vs فرط التخصيص'],
          ['🔬', 'التعلم العميق'],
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
        <p><b>خريطة محطات الدرس:</b> 10 محطات تشرح الشبكات العصبية من الداخل وحتى التعلم العميق.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading>خريطة محطات الشبكات العصبية والتعلم العميق 🗺️</Heading>
        <Box x={110} y={135} w={1060} h={95} c="pink" fill="pink" size={22} tc="ink">
          ❓ إزاي الكمبيوتر بيستفيد من الصور ويتعلم يميز بين القطة والكلب من الداخل، وإيه الفرق بين الشبكة العصبية والتعلم العميق؟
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
    id: 'intro-and-neural-networks',
    title: 'مقدمة الدرس وتعريف الشبكات العصبية',
    scene: true,
    notes: (
      <>
        <p><b>مقدمة الدرس + ١. ما هي الشبكات العصبية (Neural Networks)؟</b></p>
        <p>مثال القطة والكلب، تعريف كتاب الوزارة، تشبيه خط الإنتاج في مصنع، والملحوظة المهمة عن المخ البشري.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="وحدات حسابية متصلة ببعضها في طبقات تعالج البيانات على مراحل">
          ١ · مقدمة الدرس وما هي الشبكات العصبية؟ 🧠
        </Heading>

        {/* Right: Intro + Definition */}
        <Place x={50} y={115} w={575} h={570} at={1}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-[var(--info)] h-full flex flex-col justify-between gap-3 shadow-md text-right font-sans" dir="rtl">
            <div className="rounded-xl bg-[var(--warn-soft)] border border-[var(--warn)] p-3.5">
              <div className="font-black text-[var(--warn)] text-[14px] mb-1">🐱 إزاي الكمبيوتر يقدر يتعرف على صورة قطة؟</div>
              <p className="text-[12.2px] text-[var(--text)] font-semibold leading-relaxed">
                لما نعرض على البرنامج صور قطط وكلاب مع تحديد نوع الحيوان، كيف يستفيد الكمبيوتر منها ويتعلم يميّز بينها؟ هنا يجي دور <b>الشبكات العصبية</b>: وحدات حسابية متصلة ببعض تعالج البيانات على مراحل، وكل مرحلة تستخرج معلومات وسمات جديدة.
              </p>
            </div>

            <div className="rounded-xl bg-[var(--info-soft)] border border-[var(--info)] p-3.5">
              <div className="font-black text-[var(--info)] text-[14.5px] mb-1">💡 تعريف الشبكات العصبية (Neural Networks)</div>
              <p className="text-[12.8px] text-[var(--text)] font-bold leading-relaxed">
                <span className="text-[var(--info)] font-black">التعريف <span className="text-[10px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>: </span>
                تتكون من وحدات حسابية وروابط، وتُنظم هذه الوحدات في طبقات في النموذج المبسط.
              </p>
              <p className="text-[12px] text-[var(--text)] mt-1.5 font-semibold">
                <b>التوضيح:</b> نموذج في التعلم الآلي يتكون من وحدات حسابية تُسمى <b>خلايا عصبية</b> متصلة في شكل طبقات؛ كل خلية تستقبل معلومات وتعالجها وتمرر النتيجة للخلية أو الطبقة التالية.
              </p>
            </div>
          </div>
        </Place>

        {/* Left: Factory analogy + Brain note */}
        <Place x={645} y={115} w={585} h={570} at={2}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-[var(--primary)] h-full flex flex-col justify-between gap-3 shadow-md text-right font-sans" dir="rtl">
            <div className="rounded-xl bg-[var(--surface)] border border-[var(--border)] p-3 text-[12.2px] text-[var(--text)] font-semibold">
              <div className="font-black text-[var(--primary)] text-[14px] mb-1">🏭 تشبيه خط الإنتاج في مصنع</div>
              <p>أول مرحلة تستقبل المواد الخام (طبقة تستقبل البيانات)، والمرحلة اللي بعدها تعالج المواد وتجهزها (طبقات تستخرج السمات)، والأخيرة تطلع المنتج النهائي (طبقة النتيجة النهائية).</p>
            </div>

            <FactoryVsNeuralSvg />

            <div className="rounded-xl bg-[var(--danger-soft)] border border-[var(--danger)] p-3.5 text-[12.5px] text-[var(--text)] font-bold">
              <span className="text-[var(--danger)] font-black">⚠️ ملحوظة مهمة: </span>
              الشبكات العصبية استوحت اسمها تاريخياً من فكرة الخلايا العصبية في المخ، لكنها <b>مش نسخة من المخ البشري</b>، ومش بتفكر بنفس طريقته.
            </div>
          </div>
        </Place>
      </Scene>
    ),
  },
  {
    id: 'neural-components',
    title: 'مكونات الشبكة العصبية (الطبقات الثلاث)',
    scene: true,
    notes: (
      <>
        <p><b>٢. مكونات الشبكة العصبية:</b> طبقة الإدخال (Input Layer)، الطبقات المخفية (Hidden Layers)، وطبقة الإخراج (Output Layer).</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="تدفق البيانات من البكسلات إلى استخراج السمات ثم احتمالات الفئات · الطبقة: مجموعة من الخلايا العصبية في مرحلة واحدة (تستقبل، تعالج، تجيب)">
          ٢ · مكونات الشبكة العصبية (الطبقات الثلاث) 🏗️
        </Heading>

        {/* Top diagram + Textbook Layer definition */}
        <Place x={50} y={108} w={1180} h={178} at={1}>
          <div className="p-2.5 rounded-2xl bg-[var(--surface-2)] border-2 border-[var(--border)] h-full flex items-center justify-between gap-3 shadow-sm">
            <div className="w-[310px] shrink-0 rounded-xl bg-[var(--primary-soft)] border border-[var(--primary)] p-3 text-right font-sans" dir="rtl">
              <div className="font-black text-[var(--primary)] text-[13px] mb-1">
                🧱 الطبقة (Layer) <span className="text-[9.5px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>
              </div>
              <p className="text-[11.8px] text-[var(--text)] font-bold leading-relaxed">
                مجموعة من الخلايا العصبية في مرحلة واحدة.
              </p>
              <div className="mt-1.5 text-[11px] text-[var(--muted)] font-semibold">
                وظيفة الطبقات الثلاث: <b>تستقبل، تعالج، تجيب</b>.
              </div>
            </div>
            <div className="flex-1 flex items-center justify-center">
              <NeuralLayersSvg />
            </div>
          </div>
        </Place>

        {/* Bottom 3 columns */}
        <Place x={50} y={298} w={1180} h={390} at={2}>
          <div className="grid grid-cols-3 gap-3 h-full text-right font-sans" dir="rtl">
            {/* Input Layer */}
            <div className="rounded-2xl bg-[var(--surface-2)] border-2 border-[var(--info)] p-3.5 flex flex-col justify-between shadow-md">
              <div>
                <div className="font-black text-[var(--info)] text-[14.5px] mb-1.5">أ- طبقة الإدخال (Input Layer)</div>
                <p className="text-[12.2px] text-[var(--text)] font-bold">
                  <span className="text-[var(--info)] font-black">التعريف <span className="text-[9.5px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>: </span>
                  الطبقة التي تستقبل القيم أو البيانات الداخلة إلى النموذج.
                </p>
                <p className="text-[12px] text-[var(--text)] font-semibold mt-1.5">
                  دي أول نقطة بتدخل منها البيانات إلى الشبكة العصبية.
                </p>
              </div>
              <div className="rounded-xl bg-[var(--info-soft)] border border-[var(--info)] p-2.5 text-[11.8px] text-[var(--text)] font-semibold">
                <b>مثال:</b> صورة القطة (أو صورة رقم 5 بخط اليد) بتكون ممثلة داخل الكمبيوتر في صورة <b>قيم رقمية للبكسلات</b> تدخل عبر طبقة الإدخال.
              </div>
            </div>

            {/* Hidden Layers */}
            <div className="rounded-2xl bg-[var(--surface-2)] border-2 border-[var(--safe)] p-3.5 flex flex-col justify-between shadow-md">
              <div>
                <div className="font-black text-[var(--safe)] text-[14.5px] mb-1.5">ب- الطبقات المخفية (Hidden Layers)</div>
                <p className="text-[12.2px] text-[var(--text)] font-bold">
                  <span className="text-[var(--safe)] font-black">التعريف <span className="text-[9.5px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>: </span>
                  طبقات تحوّل تمثيل البيانات إلى تمثيلات جديدة تتعلمها الشبكة.
                </p>
                <p className="text-[11.8px] text-[var(--text)] font-semibold mt-1">
                  دي أهم مرحلة لأنها تعالج المعلومات وتستخرج السمات المهمة.
                </p>
              </div>
              <div className="rounded-xl bg-[var(--safe-soft)] border border-[var(--safe)] p-2.5 text-[11.5px] text-[var(--text)] font-semibold">
                <b>تدرّج مثال القطة:</b> خطوط وحواف ➔ أجزاء زي العينين والأذنين ➔ شكل عام لوجه أو جسم القطة.
                <div className="mt-1 text-[var(--muted)]"><b>ليه اسمها مخفية؟</b> لأنها بين الإدخال والإخراج وليست النتيجة المباشرة للمستخدم.</div>
              </div>
            </div>

            {/* Output Layer */}
            <div className="rounded-2xl bg-[var(--surface-2)] border-2 border-[var(--danger)] p-3.5 flex flex-col justify-between shadow-md">
              <div>
                <div className="font-black text-[var(--danger)] text-[14.5px] mb-1.5">ج- طبقة الإخراج (Output Layer)</div>
                <p className="text-[12.2px] text-[var(--text)] font-bold">
                  <span className="text-[var(--danger)] font-black">التعريف <span className="text-[9.5px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>: </span>
                  الطبقة التي تنتج قيماً مناسبة للمهمة المطلوبة.
                </p>
                <p className="text-[12px] text-[var(--text)] font-semibold mt-1.5">
                  دي آخر مرحلة في الشبكة، ومنها تخرج النتيجة.
                </p>
              </div>
              <div className="rounded-xl bg-[var(--danger-soft)] border border-[var(--danger)] p-2.5 text-[11.8px] text-[var(--text)] font-semibold">
                <b>مثال صورة القطة:</b> تنتج الشبكة درجات أو احتمالات للفئات:
                <div className="flex justify-around mt-1.5 font-black">
                  <span className="text-[var(--safe)]">قطة: 90%</span>
                  <span className="text-[var(--danger)]">كلب: 10%</span>
                </div>
                <div className="mt-1">وبناءً عليها تحدد الفئة الأقرب حسب قاعدة القرار المستخدمة.</div>
              </div>
            </div>
          </div>
        </Place>
      </Scene>
    ),
  },
  {
    id: 'neuron-and-weights',
    title: 'الخلية العصبية (Node / Neuron) والوزن (Weight)',
    scene: true,
    notes: (
      <>
        <p><b>٣. الخلية العصبية (Node / Neuron) + ٤. الوزن (Weight)</b></p>
        <p>تعريف الخلية العصبية، تعريف الوزن، جدول الأوزان التوضيحية لتقييم الطالب (0.6، 0.3، 0.1)، وتأثير تفاعل الأوزان.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="وحدة المعالجة الأساسية داخل الشبكة وكيفية تحديد أهمية كل مدخل">
          ٣ &amp; ٤ · الخلية العصبية (Node) والوزن (Weight) ⚖️
        </Heading>

        {/* Right: Node / Neuron */}
        <Place x={50} y={115} w={575} h={570} at={1}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-[var(--primary)] h-full flex flex-col justify-between gap-3 shadow-md text-right font-sans" dir="rtl">
            <div className="rounded-xl bg-[var(--primary-soft)] border border-[var(--primary)] p-4">
              <div className="font-black text-[var(--primary)] text-[15px] mb-1.5">🔵 ٣. الخلية العصبية (Node / Neuron)</div>
              <p className="text-[13px] text-[var(--text)] font-bold leading-relaxed">
                <span className="text-[var(--primary)] font-black">التعريف <span className="text-[10px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>: </span>
                العقدة أو الخلية العصبية هي وحدة معالجة واحدة داخل الشبكة العصبية.
              </p>
            </div>

            <div className="rounded-xl bg-[var(--surface)] border border-[var(--border)] p-4 text-[13px] text-[var(--text)] font-semibold leading-relaxed space-y-2.5">
              <p><b>التوضيح:</b> تخيّل إن كل خلية عصبية عبارة عن موظف يستقبل شوية معلومات، ويعمل عليها عملية حسابية، وبعد كده يبعث النتيجة للمرحلة اللي بعدها.</p>
              <p>الخلية العصبية مش بتاخد القرار من معلومة واحدة بالضرورة، لكنها ممكن تستقبل عدة مدخلات، وكل مدخل بيكون ليه <b>وزن مختلف</b>.</p>
            </div>
          </div>
        </Place>

        {/* Left: Weight + Table */}
        <Place x={645} y={115} w={585} h={570} at={2}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-[var(--warn)] h-full flex flex-col justify-between gap-2.5 shadow-md text-right font-sans" dir="rtl">
            <div className="rounded-xl bg-[var(--warn-soft)] border border-[var(--warn)] p-3.5">
              <div className="font-black text-[var(--warn)] text-[15px] mb-1">⚖️ ٤. الوزن (Weight)</div>
              <p className="text-[12.8px] text-[var(--text)] font-bold">
                <span className="text-[var(--warn)] font-black">التعريف <span className="text-[10px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>: </span>
                معامل عددي يحدد مقدار واتجاه مساهمة قيمة ما في الحساب.
              </p>
            </div>

            <div className="rounded-xl bg-[var(--surface)] border border-[var(--border)] p-3 text-[12px] text-[var(--text)] font-semibold">
              <div className="font-black text-[var(--info)] mb-1">🎓 مثال توضيحي: تقييم المستوى الدراسي لطالب</div>
              <table className="w-full text-[12px] border-collapse mt-1">
                <thead>
                  <tr className="border-b border-[var(--border)] text-[var(--warn)]">
                    <th className="py-1 px-2 text-right">المدخل</th>
                    <th className="py-1 px-2 text-right">الوزن التوضيحي</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border)] font-bold">
                  <tr><td className="py-1.5 px-2">درجة الاختبار</td><td className="py-1.5 px-2 text-[var(--info)]" dir="ltr">0.6</td></tr>
                  <tr><td className="py-1.5 px-2">الحضور</td><td className="py-1.5 px-2 text-[var(--safe)]" dir="ltr">0.3</td></tr>
                  <tr><td className="py-1.5 px-2">المشاركة في الفصل</td><td className="py-1.5 px-2 text-[var(--muted)]" dir="ltr">0.1</td></tr>
                </tbody>
              </table>
              <div className="text-[10.5px] text-[var(--muted)] mt-1">الأرقام هنا للتوضيح فقط، وليست أوزاناً ثابتة في أي شبكة عصبية.</div>
            </div>

            <div className="rounded-xl bg-[var(--danger-soft)] border border-[var(--danger)] p-2.5 text-[11.8px] text-[var(--text)] font-semibold">
              لو الوزن كبير ➔ مساهمة المدخل أكبر (مع مراعاة أن الإشارة قد تكون <b>موجبة أو سالبة</b>).
              <b> ومهم:</b> الوزن وحده لا يحدد النتيجة؛ النتيجة تتأثر بتفاعل أوزان ومعلمات كثيرة داخل الشبكة.
            </div>
          </div>
        </Place>
      </Scene>
    ),
  },
];
