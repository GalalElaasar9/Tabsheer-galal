// Board scenes · Unit 5 · Lesson 1 · Part 2: Sampling, Methods, Bias, & Summary
import type { FrameDef } from '../../board/types';
import { Heading, Place, Scene } from '../../sketch/Sketch';
import {
  CommuteCaseStudySvg,
  PopulationVsSampleSvg,
  ReduceBiasChecklistSvg,
  SamplingBiasTypesSvg,
  SimpleRandomVsStratifiedSvg,
} from './visuals';

export const part2: FrameDef[] = [
  // Slide 8: 4. أخذ العينات (المجتمع الإحصائي، العينة، الحصر الشامل)
  {
    id: 'sampling-population-census',
    title: '٤ · أخذ العينات: المجتمع الإحصائي والعينة والحصر الشامل',
    scene: true,
    notes: (
      <>
        <p><b>المجتمع الإحصائي (Population):</b> جميع الأفراد أو العناصر التي نريد أن تنطبق عليها الدراسة (مثل كل طلاب المدرسة الـ 800، أو برطمان به 500 كرة).</p>
        <p><b>العينة (Sample):</b> جزء من المجتمع الإحصائي نختاره وندرسه ليمثل المجتمع كله قدر الإمكان (مثل 40 طالباً من أصل 800).</p>
        <p><b>الحصر الشامل vs مسح العينة:</b> الحصر الشامل دراسة جميع وحدات المجتمع (800 طالب)، أما مسح العينة فدراسة جزء منه (40 طالباً فقط).</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="المجتمع الإحصائي (Population) · العينة (Sample) · الفرق بين الحصر الشامل ومسح العينة">
          ٤ · أخذ العينات (Sampling) 🫙
        </Heading>

        {/* Left: Jar & Population vs Sample SVG */}
        <Place x={60} y={108} w={560} h={375} at={1}>
          <div className="p-3 rounded-2xl bg-[var(--surface-2)] border border-sky-500/40 h-full flex items-center justify-center shadow-sm">
            <PopulationVsSampleSvg size={465} />
          </div>
        </Place>

        {/* Right: Population & Sample Cards */}
        <Place x={640} y={108} w={580} h={375} at={2}>
          <div className="grid grid-rows-2 gap-3 h-full text-right font-sans" dir="rtl">
            {/* Population */}
            <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-sky-500/50 flex flex-col justify-between shadow-md">
              <div>
                <div className="flex items-center justify-between border-b border-[var(--border)] pb-1.5 mb-2">
                  <span className="font-black text-sm text-sky-400">👥 أولاً: المجتمع الإحصائي (Population)</span>
                  <span className="text-[10px] text-[var(--muted)] font-mono">All Elements</span>
                </div>
                <p className="text-[11px] text-sky-200 font-bold leading-relaxed mb-1.5 p-2 rounded-xl bg-sky-950/35 border border-sky-500/35">
                  <span className="text-sky-400 font-black">التعريف <span className="text-[9.5px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>: </span>
                  جميع الأفراد أو العناصر التي نريد أن تنطبق عليها الدراسة.
                </p>
                <p className="text-xs text-[var(--text)] font-bold leading-relaxed m-0">
                  يعني كل الفئة الكبيرة اللي بنبحث عنها (المجتمع كله).
                </p>
              </div>
              <div className="p-2 rounded-xl bg-[var(--board-bg)] border border-sky-500/30 text-xs font-bold text-sky-200">
                مثال: لو بندرس رأي طلاب المدرسة في جدول الحصص، يبقى المجتمع الإحصائي = كل طلاب المدرسة الـ 800 (أو البرطمان كله اللي فيه 500 كرة).
              </div>
            </div>

            {/* Sample */}
            <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-emerald-500/50 flex flex-col justify-between shadow-md">
              <div>
                <div className="flex items-center justify-between border-b border-[var(--border)] pb-1.5 mb-2">
                  <span className="font-black text-sm text-emerald-400">🎯 ثانياً: العينة (Sample)</span>
                  <span className="text-[10px] text-[var(--muted)] font-mono">Representative Subset</span>
                </div>
                <p className="text-[11px] text-emerald-200 font-bold leading-relaxed mb-1.5 p-2 rounded-xl bg-emerald-950/35 border border-emerald-500/35">
                  <span className="text-emerald-400 font-black">التعريف <span className="text-[9.5px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>: </span>
                  جزء من المجتمع الإحصائي ندرسه ونريد أن يمثله قدر الإمكان.
                </p>
                <p className="text-xs text-[var(--text)] font-bold leading-relaxed m-0">
                  يعني مجموعة بنختارها من المجتمع علشان تعبر عنه، و«أخذ العينات» هو اختيار عينة من المجتمع الإحصائي.
                </p>
              </div>
              <div className="p-2 rounded-xl bg-[var(--board-bg)] border border-emerald-500/30 text-xs font-bold text-emerald-200">
                مثال: اخترنا 40 طالباً من أصل 800 طالب (أو مجموعة صغيرة من الكرات الزرقاء وغيرها من البرطمان) ➔ العينة = 40 طالباً.
              </div>
            </div>
          </div>
        </Place>

        {/* Bottom: Census vs Sample Survey */}
        <Place x={60} y={498} w={1160} h={162} at={3}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-indigo-500/50 h-full flex flex-col justify-between shadow-md text-right font-sans" dir="rtl">
            <span className="font-black text-sm text-indigo-300 block">
              📋 طيب يعني إيه حصر شامل (Census)؟
            </span>
            <div className="grid grid-cols-2 gap-4 text-xs font-bold">
              <div className="p-3 rounded-xl bg-indigo-950/35 border border-indigo-500/40">
                <span className="text-indigo-300 font-black block mb-1">✅ الحصر الشامل:</span>
                <span className="text-[var(--text)]">دراسة جميع وحدات المجتمع الإحصائي بدل اختيار جزء منه (لو المدرسة سألت كل الـ 800 طالب ➔ حصر شامل).</span>
              </div>
              <div className="p-3 rounded-xl bg-emerald-950/35 border border-emerald-500/40">
                <span className="text-emerald-300 font-black block mb-1">✅ مسح العينة:</span>
                <span className="text-[var(--text)]">دراسة جزء ممثل من المجتمع الإحصائي فقط (لو المدرسة سألت 40 طالباً فقط ➔ مسح عينة).</span>
              </div>
            </div>
          </div>
        </Place>
      </Scene>
    ),
  },

  // Slide 9: 5. طرق أخذ العينات (العشوائية البسيطة vs الطبقية)
  {
    id: 'sampling-methods',
    title: '٥ · طرق أخذ العينات: العشوائية البسيطة والطبقية',
    scene: true,
    notes: (
      <>
        <p><b>المعاينة العشوائية البسيطة (Simple Random Sampling):</b> اختيار أفراد العينة عشوائياً من المجتمع الإحصائي بفرصة معروفة ومتساوية للجميع (اختيار من المجتمع كله).</p>
        <p><b>المعاينة الطبقية (Stratified Sampling):</b> تقسيم المجتمع الإحصائي إلى مجموعات أو طبقات بناءً على صفة مهمة (الصف الدراسي، الفئة العمرية، الجنس، المنطقة الجغرافية) ثم الاختيار عشوائياً من كل طبقة ودمج العينات.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="العشوائية البسيطة (اختيار من الكل) vs المعاينة الطبقية (تقسيم إلى طبقات ثم اختيار)">
          ٥ · طرق أخذ العينات 🎲
        </Heading>

        {/* Left: Simple Random vs Stratified SVG */}
        <Place x={60} y={108} w={560} h={375} at={1}>
          <div className="p-3 rounded-2xl bg-[var(--surface-2)] border border-emerald-500/40 h-full flex items-center justify-center shadow-sm">
            <SimpleRandomVsStratifiedSvg size={465} />
          </div>
        </Place>

        {/* Right: Detailed Explanation of Both Methods */}
        <Place x={640} y={108} w={580} h={375} at={2}>
          <div className="grid grid-rows-2 gap-3 h-full text-right font-sans" dir="rtl">
            {/* Simple Random */}
            <div className="p-3.5 rounded-2xl bg-[var(--surface-2)] border-2 border-sky-500/50 flex flex-col justify-between shadow-md">
              <div>
                <div className="flex items-center justify-between border-b border-[var(--border)] pb-1 mb-1.5">
                  <span className="font-black text-xs text-sky-400">1. المعاينة العشوائية البسيطة (Simple Random Sampling)</span>
                  <span className="px-2 py-0.5 rounded-full bg-sky-500/20 text-sky-300 text-[10px] font-bold">اختيار من المجتمع كله</span>
                </div>
                <p className="text-[11px] text-sky-200 font-bold leading-relaxed mb-1 p-1.5 rounded-lg bg-sky-950/35 border border-sky-500/35">
                  <span className="text-sky-400 font-black">التعريف <span className="text-[9.5px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>: </span>
                  اختيار وحدات عشوائيًا من إطار المجتمع، بحيث تكون لكل وحدة فرصة معروفة ومتساوية في النموذج البسيط.
                </p>
                <p className="text-[11px] text-[var(--text)] font-bold leading-relaxed m-0">
                  يعني بنختار عشوائيًا من الكل من غير تفضيل أحد على غيره (زي اختيار 10 طلاب من 100 بالقرعة).
                </p>
              </div>
            </div>

            {/* Stratified */}
            <div className="p-3.5 rounded-2xl bg-[var(--surface-2)] border-2 border-emerald-500/50 flex flex-col justify-between shadow-md">
              <div>
                <div className="flex items-center justify-between border-b border-[var(--border)] pb-1 mb-1.5">
                  <span className="font-black text-xs text-emerald-400">2. المعاينة الطبقية (Stratified Sampling)</span>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">تقسيم ثم اختيار</span>
                </div>
                <p className="text-[11px] text-emerald-200 font-bold leading-relaxed mb-1 p-1.5 rounded-lg bg-emerald-950/35 border border-emerald-500/35">
                  <span className="text-emerald-400 font-black">التعريف <span className="text-[9.5px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>: </span>
                  تقسيم المجتمع إلى فئات مهمة لسؤال الدراسة، ثم اختيار عينة من كل فئة وفق تصميم محدد.
                </p>
                <p className="text-[11px] text-[var(--text)] font-bold leading-relaxed mb-1">
                  بنقسم المجتمع لطبقات حسب صفة مهمة (الصف الدراسي · العمر · المنطقة)، ونختار عشوائيًا من كل طبقة ونجمعها.
                </p>
                <div className="text-[10.5px] text-amber-300 font-bold">
                  مثال: مدرسة بها 300 بالصف الأول + 250 بالثاني + 250 بالثالث ➔ نختار من كل صف!
                </div>
              </div>
            </div>
          </div>
        </Place>

        {/* Bottom Exam Decision Rule */}
        <Place x={60} y={498} w={1160} h={162} at={3}>
          <div className="p-4 rounded-2xl bg-[var(--safe-soft)] border-2 border-[var(--safe)]/50 h-full flex flex-col justify-between text-right font-sans" dir="rtl">
            <span className="font-black text-sm text-[var(--safe)] block">🎯 متى نستخدم كل طريقة؟ (مثال تطبيقي مهم):</span>
            <div className="grid grid-cols-2 gap-4 text-xs font-bold">
              <div className="p-2.5 rounded-xl bg-[var(--board-bg)] border border-emerald-500/40">
                <span className="text-emerald-300 font-black">• مدرسة تريد معرفة رأي الطلاب مع مراعاة اختلاف الآراء بين الصفوف:</span> الأنسب <span className="text-amber-300">المعاينة الطبقية</span> لأننا نحتاج تمثيل كل صف دراسي.
              </div>
              <div className="p-2.5 rounded-xl bg-[var(--board-bg)] border border-sky-500/40">
                <span className="text-sky-300 font-black">• اختيار 50 طالباً عشوائياً من جميع طلاب المدرسة دون تقسيم لفئات:</span> الأنسب <span className="text-amber-300">المعاينة العشوائية البسيطة</span>.
              </div>
            </div>
          </div>
        </Place>
      </Scene>
    ),
  },

  // Slide 10: 6. تحيز أخذ العينات (Sampling Bias) وأنواعه الثلاثة
  {
    id: 'sampling-bias-types',
    title: '٦ · تحيز أخذ العينات وأنواعه الثلاثة',
    scene: true,
    notes: (
      <>
        <p><b>تحيز أخذ العينات (Sampling Bias):</b> انحراف يحدث عندما تجعل طريقة اختيار العينة بعض أفراد المجتمع لديهم فرصة أكبر أو أقل للظهور في العينة، فلا تمثل المجتمع بشكل صحيح (مثل سؤال لاعبي كرة القدم فقط أمام الملعب عن الأنشطة الرياضية).</p>
        <p><b>الأنواع الثلاثة:</b> 1) تحيز الاختيار الذاتي، 2) تحيز الاستجابة، 3) تحيز الوقت أو الموقع.</p>
        <p><b>الفرق المهم:</b> تحيز المعاينة مشكلة في اختيار المشاركين أو تمثيلهم للمجتمع، أما تحيز الاستجابة فمشكلة في طريقة إجابة المشاركين.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="انحراف يجعل العينة لا تمثل المجتمع بشكل صحيح · والأنواع الثلاثة للتحيز">
          ٦ · تحيز أخذ العينات (Sampling Bias) ⚠️
        </Heading>

        {/* Left: 3 Bias Types SVG */}
        <Place x={60} y={108} w={560} h={375} at={1}>
          <div className="p-3 rounded-2xl bg-[var(--surface-2)] border border-rose-500/40 h-full flex items-center justify-center shadow-sm">
            <SamplingBiasTypesSvg size={465} />
          </div>
        </Place>

        {/* Right: Definition + Playground Example */}
        <Place x={640} y={108} w={580} h={375} at={2}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-rose-500/50 h-full flex flex-col justify-between shadow-md text-right font-sans" dir="rtl">
            <div>
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-2 mb-2.5">
                <span className="font-black text-sm text-rose-400">🚨 يعني إيه تحيز أخذ العينات؟</span>
                <span className="text-[10px] text-[var(--muted)] font-mono">Sampling Bias</span>
              </div>
              <p className="text-[11px] text-rose-200 font-bold leading-relaxed mb-2 p-2 rounded-xl bg-rose-950/35 border border-rose-500/40">
                <span className="text-rose-400 font-black">التعريف <span className="text-[9.5px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>: </span>
                انحراف يحدث عندما تجعل طريقة اختيار العينة بعض أفراد المجتمع أكثر أو أقل احتمالًا للتمثيل، فتكون النتائج أقل تمثيلًا للمجتمع وقد يصبح تعميمها غير موثوق.
              </p>
              <p className="text-xs text-[var(--text)] font-bold leading-relaxed mb-2.5">
                يعني طريقة الاختيار خلت العينة مش بتمثل المجتمع بشكل عادل (مثل: تحيز الاختيار الذاتي عند استجابة من يرغبون فقط، أو تحيز الوقت/الموقع لقصر الاستطلاع على فئات معينة).
              </p>

              <div className="p-3 rounded-xl bg-[var(--board-bg)] border border-amber-500/40 space-y-1.5 text-xs font-bold">
                <span className="text-amber-400 font-black block">⚽ مثال ملعب المدرسة:</span>
                <p className="text-[var(--text)] m-0">
                  لو عايز تعرف رأي كل طلاب المدرسة في الأنشطة الرياضية، فوقفت أمام ملعب المدرسة وسألت الطلاب اللي بيلعبوا كرة القدم فقط ➔ <span className="text-rose-300">عينة غير عادلة</span> لأنك تجاهلت غير المهتمين بالرياضة!
                </p>
              </div>
            </div>

            <div className="p-2.5 rounded-xl bg-rose-950/35 border border-rose-500/40 text-xs font-bold text-rose-200 text-center">
              النتيجة الخاطئة: استنتاج إن كل الطلاب يحبون الرياضة، وده غير صحيح!
            </div>
          </div>
        </Place>

        {/* Bottom: Sampling Bias vs Response Bias Distinction */}
        <Place x={60} y={498} w={1160} h={162} at={3}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-purple-500/50 h-full flex flex-col justify-between shadow-md text-right font-sans" dir="rtl">
            <span className="font-black text-sm text-purple-400 block">
              🔍 تمييز مهم جداً: الفرق بين تحيز المعاينة وتحيز الاستجابة:
            </span>
            <div className="grid grid-cols-2 gap-4 text-xs font-bold">
              <div className="p-2.5 rounded-xl bg-rose-950/30 border border-rose-500/40">
                <span className="text-rose-300 font-black block mb-0.5">• تحيز المعاينة (Sampling Bias):</span>
                <span className="text-[var(--text)]">المشكلة في اختيار المشاركين أو تمثيلهم للمجتمع (مثل الاختيار الذاتي أو الوقت والموقع).</span>
              </div>
              <div className="p-2.5 rounded-xl bg-purple-950/30 border border-purple-500/40">
                <span className="text-purple-300 font-black block mb-0.5">• تحيز الاستجابة (Response Bias):</span>
                <span className="text-[var(--text)]">تحيز ناتج عن اختيار المستجيبين إجابات تبدو مرغوبة بدلًا من استجابة دقيقة (المشكلة هنا في طريقة إجابة المشاركين لا في اختيار العينة).</span>
              </div>
            </div>
          </div>
        </Place>
      </Scene>
    ),
  },

  // Slide 11: 7. إزاي نقلل تحيز أخذ العينات؟ (6 خطوات)
  {
    id: 'reduce-sampling-bias',
    title: '٧ · كيف نقلل تحيز أخذ العينات؟',
    scene: true,
    notes: (
      <>
        <p><b>كيف نقلل تحيز أخذ العينات؟</b> 1) اختيار المشاركين بطريقة عادلة، 2) تحسين إطار المعاينة، 3) مراعاة الفئات المختلفة داخل المجتمع، 4) اختيار الوقت والمكان المناسبين، 5) تحسين صياغة الأسئلة، 6) الاهتمام بحجم العينة وعدم الاستجابة.</p>
        <p><b>تنبيه:</b> اختيار عينة عشوائية لا يعني اختفاء كل مشاكل الدراسة؛ لا بد من مراجعة طريقة الجمع وجودة البيانات أيضاً.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="6 خطوات عملية لتقليل التحيز · مع مراجعة طريقة الجمع وجودة البيانات">
          ٧ · إزاي نقلل تحيز أخذ العينات؟ 🛡️
        </Heading>

        {/* Left: 6-Step Checklist SVG */}
        <Place x={60} y={108} w={540} h={375} at={1}>
          <div className="p-3 rounded-2xl bg-[var(--surface-2)] border border-emerald-500/40 h-full flex items-center justify-center shadow-sm">
            <ReduceBiasChecklistSvg size={440} />
          </div>
        </Place>

        {/* Right: Detailed 6 Steps */}
        <Place x={620} y={108} w={600} h={375} at={2}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-emerald-500/50 h-full flex flex-col justify-between shadow-md text-right font-sans" dir="rtl">
            <div className="flex items-center justify-between border-b border-[var(--border)] pb-2 mb-2">
              <span className="font-black text-sm text-emerald-400">✅ نقدر نقلل مشكلة التحيز عن طريق:</span>
              <span className="text-[10px] text-[var(--muted)] font-mono">6 Best Practices</span>
            </div>

            <div className="space-y-2 text-xs font-bold text-[var(--text)]">
              {[
                { n: '1', t: 'اختيار المشاركين بطريقة عادلة.' },
                { n: '2', t: 'تحسين إطار المعاينة، يعني القائمة أو المصدر اللي هنختار منه المشاركين.' },
                { n: '3', t: 'مراعاة الفئات المختلفة داخل المجتمع.' },
                { n: '4', t: 'اختيار الوقت والمكان المناسبين للاستطلاع.' },
                { n: '5', t: 'تحسين صياغة الأسئلة حتى يستطيع المشاركون الإجابة بصدق.' },
                { n: '6', t: 'الاهتمام بحجم العينة وعدم الاستجابة.' },
              ].map((s) => (
                <div key={s.n} className="p-2 rounded-xl bg-[var(--board-bg)] border border-emerald-500/30 flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-lg bg-emerald-500/20 text-emerald-300 font-mono font-black flex items-center justify-center shrink-0">
                    {s.n}
                  </span>
                  <span>{s.t}</span>
                </div>
              ))}
            </div>
          </div>
        </Place>

        {/* Bottom Reminder Banner */}
        <Place x={60} y={498} w={1160} h={162} at={3}>
          <div className="p-4 rounded-2xl bg-amber-950/25 border-2 border-amber-500/60 h-full flex items-center justify-between gap-4 shadow-md text-right font-sans" dir="rtl">
            <div className="flex-1">
              <span className="font-black text-sm text-amber-400 block mb-1.5">⚠️ خلي بالك:</span>
              <p className="text-sm text-[var(--text)] font-bold m-0 leading-relaxed">
                اختيار عينة عشوائية مش معناه إن كل مشاكل الدراسة اختفت؛ لازم نراجع <span className="text-emerald-300">طريقة الجمع وجودة البيانات</span> أيضاً (مثل صياغة الأسئلة، الوقت والمكان، وعدم الاستجابة).
              </p>
            </div>
            <span className="px-3 py-2 rounded-xl bg-[var(--board-bg)] border border-amber-500/40 text-xs font-mono font-bold text-amber-300 shrink-0">
              Quality & Fairness
            </span>
          </div>
        </Place>
      </Scene>
    ),
  },

  // Slide 12: 8. تطبيق شامل على الدرس + 9. ملخص المصطلحات الثمانية
  {
    id: 'lesson-case-summary',
    title: '٨ · تطبيق شامل وملخص مصطلحات الدرس',
    scene: true,
    notes: (
      <>
        <p><b>تطبيق شامل:</b> معرفة متوسط وقت انتقال 800 طالب من البيت للمدرسة يجمع بين المجتمع الإحصائي، العينة، المعاينة الطبقية أو البسيطة، البيانات الأولية والثانوية، وتجنب تحيز سؤال الموجودين مبكراً فقط.</p>
        <p><b>ملخص المصطلحات:</b> البيانات الأولية، الثانوية، المجتمع الإحصائي، العينة، أخذ العينات، العشوائية البسيطة، الطبقية، وتحيز أخذ العينات.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="تطبيق عملي يجمع كل مفاهيم الدرس معاً · وجدول ملخص المصطلحات الثمانية">
          ٨ · تطبيق شامل وملخص الدرس الأول 🏁
        </Heading>

        {/* Left: Commute Case Study SVG */}
        <Place x={60} y={108} w={500} h={552} at={1}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border border-sky-500/40 h-full flex flex-col justify-between shadow-sm text-right font-sans" dir="rtl">
            <div className="flex-1 flex items-center justify-center">
              <CommuteCaseStudySvg size={430} />
            </div>
            <div className="p-3 rounded-xl bg-[var(--board-bg)] border border-sky-500/30 text-xs font-bold text-[var(--text)] space-y-1">
              <span className="text-sky-300 font-black block">🚌 سيناريو التطبيق الشامل (800 طالب):</span>
              <div>• المجتمع = كل الـ 800 طالب | العينة = مجموعة مختارة.</div>
              <div>• الاختيار = طبقية (لو اختلف الوقت حسب الصف/المنطقة) أو عشوائية بسيطة.</div>
              <div>• أولية = إجابات الطلاب | ثانوية = سجلات أو تقارير سابقة.</div>
              <div className="text-rose-300">• تحيز محتمل: سؤال الموجودين مبكراً يستبعد المتأخرين لبُعد المسافة!</div>
            </div>
          </div>
        </Place>

        {/* Right: 8-Term Summary Table */}
        <Place x={580} y={108} w={640} h={552} at={2}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-[var(--border)] h-full flex flex-col justify-between shadow-md text-right font-sans" dir="rtl">
            <div className="flex items-center justify-between border-b border-[var(--border)] pb-2 mb-2">
              <span className="font-black text-sm text-[var(--primary)]">📋 ملخص أهم مصطلحات الدرس الأول</span>
              <span className="text-[10px] text-[var(--muted)] font-mono">8 Key Terms</span>
            </div>

            <div className="grid grid-cols-12 gap-2 px-3 py-1.5 rounded-xl bg-[var(--board-bg)] border border-[var(--border)] text-xs font-black text-[var(--muted)]">
              <div className="col-span-4">المصطلح</div>
              <div className="col-span-8">المعنى المبسط</div>
            </div>

            <div className="space-y-1.5 text-xs font-bold">
              {[
                ['البيانات الأولية', 'بيانات نجمعها مباشرة لغرض الدراسة', 'text-emerald-300'],
                ['البيانات الثانوية', 'بيانات موجودة مسبقاً ونعيد استخدامها', 'text-purple-300'],
                ['المجتمع الإحصائي', 'المجموعة الكاملة محل الدراسة', 'text-sky-300'],
                ['العينة', 'جزء من المجتمع الإحصائي', 'text-teal-300'],
                ['أخذ العينات', 'اختيار عينة من المجتمع', 'text-blue-300'],
                ['العشوائية البسيطة', 'اختيار عشوائي من المجتمع كله', 'text-cyan-300'],
                ['الطبقية', 'تقسيم المجتمع إلى فئات ثم الاختيار من كل فئة', 'text-amber-300'],
                ['تحيز أخذ العينات', 'عينة لا تمثل المجتمع بصورة عادلة', 'text-rose-300'],
              ].map(([term, def, c]) => (
                <div key={term} className="grid grid-cols-12 gap-2 p-2 rounded-xl bg-[var(--board-bg)] border border-[var(--border)] items-center">
                  <div className={`col-span-4 font-black ${c}`}>{term}</div>
                  <div className="col-span-8 text-[var(--text)]">{def}</div>
                </div>
              ))}
            </div>
          </div>
        </Place>
      </Scene>
    ),
  },
];
