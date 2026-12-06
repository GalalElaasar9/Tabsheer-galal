// Board scenes · Grade 2 · Unit 7 · Lesson 2 · Part 2: Neuron Math, Training & Loss, Generalization & Overfitting, Deep Learning
import type { FrameDef } from '../../board/types';
import { Heading, Place, Scene } from '../../sketch/Sketch';
import { DeepHierarchySvg, NeuronComputationSvg, TrainingLoopSvg } from './visuals';

export const part2: FrameDef[] = [
  {
    id: 'neuron-operation-math',
    title: 'آلية عمل الخلية العصبية والانحياز ودالة التنشيط',
    scene: true,
    notes: (
      <>
        <p><b>٥. إزاي الخلية العصبية بتشتغل؟</b></p>
        <p>الخطوات الست، المثال الحسابي المبسط (x1=2, x2=3, w1=0.5, w2=0.2, Bias=0.4)، الانحياز (Bias)، ودالة التنشيط (Activation Function).</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="من استقبال المدخلات وضربها في الأوزان إلى الانحياز ودالة التنشيط">
          ٥ · إزاي الخلية العصبية بتشتغل؟ (مثال حسابي) 🧮
        </Heading>

        {/* Right: 6 steps + Bias & Activation definitions */}
        <Place x={50} y={112} w={575} h={575} at={1}>
          <div className="p-3.5 rounded-2xl bg-[var(--surface-2)] border-2 border-[var(--info)] h-full flex flex-col justify-between gap-2 shadow-md text-right font-sans" dir="rtl">
            <div className="rounded-xl bg-[var(--info-soft)] border border-[var(--info)] p-3 text-[12px] text-[var(--text)] font-semibold">
              <div className="font-black text-[var(--info)] text-[13.5px] mb-1">🔄 ٦ خطوات داخل الخلية العصبية:</div>
              <ol className="list-decimal pr-5 space-y-0.5">
                <li>تستقبل مجموعة من المدخلات.</li>
                <li>تضرب كل مدخل في الوزن الخاص بيه.</li>
                <li>تجمع نواتج الضرب.</li>
                <li>تضيف قيمة اسمها الانحياز (<span dir="ltr">Bias</span>).</li>
                <li>تطبق دالة التنشيط (<span dir="ltr">Activation Function</span>).</li>
                <li>تمرر الناتج للجزء التالي من الشبكة.</li>
              </ol>
            </div>

            <div className="rounded-xl bg-[var(--primary-soft)] border border-[var(--primary)] p-2.5 text-[11.8px] text-[var(--text)] font-semibold">
              <div className="font-black text-[var(--primary)]">➕ يعني إيه الانحياز (Bias)؟</div>
              قيمة إضافية تدخل في الحساب مع مجموع المدخلات الموزونة وتساعد الشبكة على ضبط ناتج الخلية (مثل إضافة قيمة ثابتة لضبط النتيجة بصورة أفضل).
            </div>

            <div className="rounded-xl bg-[var(--safe-soft)] border border-[var(--safe)] p-2.5 text-[11.8px] text-[var(--text)] font-semibold">
              <div className="font-black text-[var(--safe)]">⚡ يعني إيه دالة التنشيط (Activation Function)؟</div>
              دالة رياضية تُطبق على ناتج الخلية بعد جمع المدخلات وإضافة الانحياز؛ وظيفتها مساعدة الشبكة على تعلم علاقات وأنماط <b>غير خطية ومعقدة</b>، فالخلية تعالج المدخلات وتنتج قيمة جديدة وليست مجرد ناقل للمعلومات.
            </div>
          </div>
        </Place>

        {/* Left: Numeric example + SVG */}
        <Place x={645} y={112} w={585} h={575} at={2}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-[var(--primary)] h-full flex flex-col justify-between gap-2.5 shadow-md text-right font-sans" dir="rtl">
            <div className="rounded-xl bg-[var(--surface)] border border-[var(--border)] p-3.5 text-[12.5px] text-[var(--text)] font-semibold space-y-2">
              <div className="font-black text-[var(--primary)] text-[14.5px]">🧮 مثال حسابي مبسط</div>
              <div className="text-center font-bold bg-[var(--surface-2)] rounded-lg py-1.5" dir="ltr">
                x₁ = 2, &nbsp; x₂ = 3 &nbsp;&nbsp;|&nbsp;&nbsp; w₁ = 0.5, &nbsp; w₂ = 0.2
              </div>
              <div><b>أولاً:</b> نضرب كل مدخل في وزنه: <span dir="ltr" className="font-bold">(2 × 0.5) + (3 × 0.2)</span></div>
              <div><b>ثانياً:</b> نجمع النتائج: <span dir="ltr" className="font-bold">1 + 0.6 = 1.6</span></div>
              <div><b>ثالثاً:</b> نضيف الانحياز (<span dir="ltr">0.4</span>): <span dir="ltr" className="font-bold text-[var(--safe)]">1.6 + 0.4 = 2</span></div>
              <div className="text-[11.5px] text-[var(--muted)]">بعد كده تطبق الخلية دالة التنشيط على الناتج، ثم تمرر القيمة الناتجة للطبقة التالية.</div>
            </div>

            <NeuronComputationSvg />
          </div>
        </Place>
      </Scene>
    ),
  },
  {
    id: 'training-loss-backprop',
    title: 'تدريب الشبكة العصبية ودالة الخسارة والانتشار العكسي',
    scene: true,
    notes: (
      <>
        <p><b>٦. تدريب الشبكة العصبية (Neural Network Training)</b></p>
        <p>تعريف التدريب، دالة الخسارة (Loss Function)، خطوات التحسين الخمس، والانتشار العكسي (Backpropagation).</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="تعديل الأوزان والمعلمات تدريجياً لتقليل دالة الخسارة">
          ٦ · تدريب الشبكة العصبية (Training &amp; Backpropagation) 📉
        </Heading>

        {/* Right: Training definition + Loss Function */}
        <Place x={50} y={115} w={575} h={570} at={1}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-[var(--danger)] h-full flex flex-col justify-between gap-3 shadow-md text-right font-sans" dir="rtl">
            <div className="rounded-xl bg-[var(--info-soft)] border border-[var(--info)] p-3.5">
              <div className="font-black text-[var(--info)] text-[14.5px] mb-1">🎯 تعريف التدريب (Training)</div>
              <p className="text-[12.8px] text-[var(--text)] font-bold leading-relaxed">
                <span className="text-[var(--info)] font-black">التعريف <span className="text-[10px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>: </span>
                عملية تعديل معلمات الشبكة تدريجياً لتقليل دالة الخسارة على بيانات التدريب.
              </p>
              <p className="text-[12px] text-[var(--text)] font-bold mt-2 pt-2 border-t border-[var(--info)]/30">
                <span className="text-[var(--info)] font-black">بيانات التدريب <span className="text-[9.5px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>: </span>
                الأمثلة الموسومة التي تتعلم منها الشبكة.
              </p>
            </div>

            <div className="rounded-xl bg-[var(--danger-soft)] border border-[var(--danger)] p-3.5 text-[12.5px] text-[var(--text)] font-semibold space-y-1.5">
              <div className="font-black text-[var(--danger)] text-[14px]">📉 يعني إيه دالة الخسارة (Loss Function)؟</div>
              <p>لو عرضنا صورة قطة فقالت الشبكة «كلب»، فيه فرق بين التوقع والإجابة الصحيحة. دالة الخسارة طريقة رياضية تقيس <b>مدى اختلاف توقع النموذج عن الإجابة المستهدفة</b>.</p>
              <p className="font-black text-[var(--safe)]">✓ كل ما كانت الخسارة أقل، معناه إن التوقع أقرب للإجابة المستهدفة.</p>
            </div>
          </div>
        </Place>

        {/* Left: How training improves + Backpropagation + SVG */}
        <Place x={645} y={115} w={585} h={570} at={2}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-[var(--primary)] h-full flex flex-col justify-between gap-2.5 shadow-md text-right font-sans" dir="rtl">
            <div className="rounded-xl bg-[var(--surface)] border border-[var(--border)] p-3 text-[12px] text-[var(--text)] font-semibold">
              <div className="font-black text-[var(--safe)] mb-1">🔄 إزاي التدريب بيحسّن الشبكة؟</div>
              <div>الشبكة تطلع توقع ➔ نقارن التوقع بالإجابة المستهدفة ➔ نحسب مقدار الخطأ/الخسارة ➔ خوارزمية التدريب تعدّل الأوزان والمعلمات ➔ نكرر العملية على أمثلة كثيرة.</div>
            </div>

            <TrainingLoopSvg />

            <div className="rounded-xl bg-[var(--primary-soft)] border border-[var(--primary)] p-3 text-[12px] text-[var(--text)] font-semibold">
              <div className="font-black text-[var(--primary)] text-[13.5px] mb-1">🔙 ما هو الانتشار العكسي (Backpropagation)؟</div>
              يحسب التدرجات اللازمة لتعديل معلمات الشبكة: ببساطة يساعدنا نعرف إزاي كل وزن ساهم في الخطأ وإزاي نغير الأوزان لتقليل الخسارة (ومش معناه مسح البيانات أو إعادة التدريب من البداية).
            </div>
          </div>
        </Place>
      </Scene>
    ),
  },
  {
    id: 'stages-generalization-overfitting',
    title: 'مراحل التدريب والتقييم والتعميم وفرط التخصيص',
    scene: true,
    notes: (
      <>
        <p><b>٧. مراحل التدريب والتقييم + التعميم (Generalization) + فرط التخصيص (Overfitting)</b></p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="قبل وأثناء وبعد التدريب · والفرق بين التعميم وفرط التخصيص">
          ٧ · مراحل التدريب والتقييم والتعميم وفرط التخصيص 🎯
        </Heading>

        {/* Top: 3 Stages */}
        <Place x={50} y={112} w={1180} h={175} at={1}>
          <div className="grid grid-cols-3 gap-3 h-full text-right font-sans" dir="rtl">
            <div className="rounded-2xl bg-[var(--surface-2)] border-2 border-[var(--warn)] p-3.5 shadow-md">
              <div className="font-black text-[var(--warn)] text-[14.5px] mb-1">١. قبل التدريب</div>
              <p className="text-[12.5px] text-[var(--text)] font-semibold leading-relaxed">
                تبدأ الشبكة بأوزان ومعلمات مبدئية، وغالباً التوقعات بتكون ضعيفة.
              </p>
            </div>
            <div className="rounded-2xl bg-[var(--surface-2)] border-2 border-[var(--info)] p-3.5 shadow-md">
              <div className="font-black text-[var(--info)] text-[14.5px] mb-1">٢. أثناء التدريب</div>
              <p className="text-[12.5px] text-[var(--text)] font-semibold leading-relaxed">
                تقارن الشبكة النتائج بالإجابات المستهدفة، وتُعدَّل الأوزان تدريجياً لتقليل الخسارة.
              </p>
            </div>
            <div className="rounded-2xl bg-[var(--surface-2)] border-2 border-[var(--safe)] p-3.5 shadow-md">
              <div className="font-black text-[var(--safe)] text-[14.5px] mb-1">٣. بعد التدريب</div>
              <p className="text-[12.5px] text-[var(--text)] font-semibold leading-relaxed">
                نختبر أداء الشبكة على <b>بيانات منفصلة</b> لم تُستخدم في تعديل الأوزان، لنعرف هل تقدر تتعامل مع أمثلة جديدة ولا لأ.
              </p>
            </div>
          </div>
        </Place>

        {/* Bottom Right: Generalization */}
        <Place x={50} y={305} w={575} h={380} at={2}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-[var(--safe)] h-full flex flex-col justify-between gap-3 shadow-md text-right font-sans" dir="rtl">
            <div className="rounded-xl bg-[var(--safe-soft)] border border-[var(--safe)] p-3.5">
              <div className="font-black text-[var(--safe)] text-[15px] mb-1">✅ ما هو التعميم (Generalization)؟</div>
              <p className="text-[13px] text-[var(--text)] font-bold leading-relaxed">
                <span className="text-[var(--safe)] font-black">التعريف <span className="text-[10px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>: </span>
                قدرة النموذج على العمل بشكل صحيح على بيانات جديدة لم يشاهدها من قبل.
              </p>
            </div>

            <div className="rounded-xl bg-[var(--surface)] border border-[var(--border)] p-3.5 text-[12.5px] text-[var(--text)] font-semibold space-y-2">
              <p><b>مثال:</b> لو درّبنا الشبكة على صور قطط وكلاب، وبعد كده عرضنا عليها صورة جديدة تماماً، وقدرت تحدد الحيوان بشكل صحيح، يبقى النموذج قدر يعمّم اللي اتعلمه.</p>
              <p className="text-[var(--warn)] font-bold">⚠️ نجاح الشبكة في صور التدريب لا يعني بالضرورة نجاحها في أي صورة جديدة؛ لذا نختبرها على بيانات منفصلة.</p>
            </div>
          </div>
        </Place>

        {/* Bottom Left: Overfitting */}
        <Place x={645} y={305} w={585} h={380} at={3}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-[var(--danger)] h-full flex flex-col justify-between gap-3 shadow-md text-right font-sans" dir="rtl">
            <div className="rounded-xl bg-[var(--danger-soft)] border border-[var(--danger)] p-3.5">
              <div className="font-black text-[var(--danger)] text-[15px] mb-1">🚨 ما هو فرط التخصيص (Overfitting)؟</div>
              <p className="text-[12.8px] text-[var(--text)] font-bold leading-relaxed">
                تحفظ الشبكة تفاصيل وأمثلة التدريب بشكل مبالغ فيه، فتنجح جداً على الصور اللي اتدربت عليها، لكنها <b>تفشل مع الصور الجديدة</b>.
              </p>
            </div>

            <div className="rounded-xl bg-[var(--surface)] border border-[var(--border)] p-3.5 text-[12.8px] text-[var(--text)] font-semibold space-y-2">
              <div className="font-black text-[var(--warn)]">📝 مثال من الحياة الدراسية:</div>
              <p>طالب حفظ إجابات نموذج امتحان واحد، لكنه مش فاهم طريقة الحل: لما يلاقي سؤال جديد بصياغة مختلفة يتلخبط.</p>
              <p className="text-[var(--danger)] font-bold">← نجاح النموذج على بيانات التدريب وحدها مش كفاية!</p>
            </div>
          </div>
        </Place>
      </Scene>
    ),
  },
  {
    id: 'deep-learning-and-compare',
    title: 'التعلم العميق والفرق بينه وبين الشبكة العصبية',
    scene: true,
    notes: (
      <>
        <p><b>٨. ما هو التعلم العميق (Deep Learning)؟ والفرق بين الشبكة العصبية والتعلم العميق</b></p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="شبكات عصبية متعددة الطبقات المخفية تتعلم تمثيلات متتابعة ومعقدة">
          ٨ · التعلم العميق (Deep Learning) والفرق عن الشبكة العصبية 🔬
        </Heading>

        {/* Right: Definition + Hierarchy SVG */}
        <Place x={50} y={112} w={615} h={575} at={1}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-[var(--primary)] h-full flex flex-col justify-between gap-2.5 shadow-md text-right font-sans" dir="rtl">
            <div className="rounded-xl bg-[var(--primary-soft)] border border-[var(--primary)] p-3.5">
              <div className="font-black text-[var(--primary)] text-[15px] mb-1">🔬 ما هو التعلم العميق (Deep Learning)؟</div>
              <p className="text-[12.8px] text-[var(--text)] font-bold leading-relaxed">
                <span className="text-[var(--primary)] font-black">التعريف <span className="text-[10px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>: </span>
                تعلّم باستخدام شبكات عصبية متعددة الطبقات قادرة على تعلم تمثيلات متتابعة من البيانات.
              </p>
              <p className="text-[12px] text-[var(--text)] font-semibold mt-1.5">
                في الشبكات العصبية ممكن يكون عندنا طبقة مخفية واحدة أو أكثر؛ أما في التعلم العميق بنستخدم شبكات عصبية فيها <b>طبقات مخفية متعددة ومتراكبة بعمق</b> لفهم أنماط أكثر تعقيداً.
              </p>
            </div>

            <DeepHierarchySvg />

            <div className="text-[11.5px] text-[var(--muted)] font-bold text-center">
              مثال التعرف على الوجه (تدرج تقريبي: مش شرط كل شبكة تتعلم السمات بنفس الترتيب)
            </div>
          </div>
        </Place>

        {/* Left: Difference + Summary */}
        <Place x={680} y={112} w={550} h={575} at={2}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-[var(--info)] h-full flex flex-col justify-between gap-3 shadow-md text-right font-sans" dir="rtl">
            <div className="rounded-xl bg-[var(--info-soft)] border border-[var(--info)] p-4">
              <div className="font-black text-[var(--info)] text-[15px] mb-2.5">⚖️ إيه الفرق بين الشبكة العصبية والتعلم العميق؟</div>
              <div className="grid gap-2.5 text-[12.8px] text-[var(--text)] font-semibold">
                <div className="rounded-xl bg-[var(--surface)] border border-[var(--border)] p-3">
                  <span className="font-black text-[var(--info)]">الشبكة العصبية: </span>
                  النموذج اللي بيتكون من خلايا عصبية وطبقات مترابطة.
                </div>
                <div className="rounded-xl bg-[var(--surface)] border border-[var(--border)] p-3">
                  <span className="font-black text-[var(--primary)]">التعلم العميق: </span>
                  استخدام شبكات عصبية متعددة الطبقات المخفية لتعلم تمثيلات متتابعة ومعقدة.
                </div>
              </div>
              <p className="text-[12.5px] font-black text-[var(--safe)] mt-2.5">
                ✓ يعني التعلم العميق بيعتمد على الشبكات العصبية، لكنه بيستخدم عمقاً أكبر في بنيتها.
              </p>
            </div>

            <div className="rounded-xl bg-[var(--surface)] border border-[var(--border)] p-3.5 text-[12px] text-[var(--text)] font-semibold">
              <div className="font-black text-[var(--warn)] text-[13.5px] mb-1.5">📚 خلاصة الدرس الثاني</div>
              <ul className="space-y-1">
                <li>• <b>الطبقات:</b> إدخال ➔ مخفية ➔ إخراج.</li>
                <li>• <b>الخلية:</b> مدخلات × أوزان + انحياز ➔ دالة تنشيط.</li>
                <li>• <b>التدريب:</b> تقليل دالة الخسارة عبر الانتشار العكسي.</li>
                <li>• <b>التقييم:</b> على بيانات منفصلة للتحقق من التعميم وتجنب فرط التخصيص.</li>
              </ul>
            </div>
          </div>
        </Place>
      </Scene>
    ),
  },
];
