// Board scenes · Unit 6 · Lesson 1 · Part 3: P-value, Alpha, Type I/II Errors, Tests, Significance & Summary
import type { FrameDef } from '../../board/types';
import { Heading, Place, Scene } from '../../sketch/Sketch';
import {
  PValueAlphaDecisionSvg,
  StatVsPracticalSvg,
  TestsSelectorSvg,
  Type1VsType2FireAlarmSvg,
} from './visuals';

export const part3: FrameDef[] = [
  // Slide 7: 8. القيمة الاحتمالية (P-value) & 9. مستوى الدلالة (α)
  {
    id: 'pvalue-and-alpha',
    title: '٨ و ٩ · القيمة الاحتمالية (P-value) ومستوى الدلالة (α)',
    scene: true,
    notes: (
      <>
        <p><b>القيمة الاحتمالية (P-value):</b> احتمال الحصول على نتيجة مساوية في التطرف للنتيجة المرصودة أو أشد منها، بافتراض صحة فرضية العدم ووفق نموذج الاختبار.</p>
        <p><b>مستوى الدلالة (α):</b> قيمة حدية يحددها الباحث مسبقاً قبل رؤية نتيجة الاختبار (مثل 0.05 أو 0.01) لاتخاذ قرار رفض فرضية العدم.</p>
        <p><b>قاعدة القرار:</b> P ≤ α ➔ نرفض فرضية العدم | P &gt; α ➔ لا نرفض فرضية العدم.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="احتمال تطرف النتيجة بافتراض صحة H0 · ومقارنتها بمستوى الدلالة α لاتخاذ القرار">
          ٥ · القيمة الاحتمالية (P-value) ومستوى الدلالة (α) 🎯
        </Heading>

        {/* Left: P-value vs Alpha SVG */}
        <Place x={60} y={108} w={540} h={375} at={1}>
          <div className="p-3 rounded-2xl bg-[var(--surface-2)] border border-sky-500/40 h-full flex items-center justify-center shadow-sm">
            <PValueAlphaDecisionSvg size={450} />
          </div>
        </Place>

        {/* Right: Definitions & Solved Example */}
        <Place x={620} y={108} w={600} h={375} at={2}>
          <div className="grid grid-rows-2 gap-3 h-full text-right font-sans" dir="rtl">
            {/* P-value */}
            <div className="p-3.5 rounded-2xl bg-[var(--surface-2)] border-2 border-sky-500/50 flex flex-col justify-between shadow-md">
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-1">
                <span className="font-black text-xs text-sky-400">📌 القيمة الاحتمالية (P-value)</span>
                <span className="font-mono text-xs text-amber-300 font-bold">مثال: P = 0.02 (2%)</span>
              </div>
              <p className="text-[11px] text-[var(--text)] font-bold m-0 leading-relaxed">
                <span className="text-sky-400 font-black">التعريف <span className="text-[9.5px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>: </span>احتمال الحصول على نتيجة مساوية في التطرف للنتيجة المرصودة أو أشد منها، بافتراض صحة H0 وبحسب نموذج الاختبار. كلما صغرت <span className="font-mono">P-value</span> كانت النتيجة أقل توافقاً مع فرضية العدم.
              </p>
              <div className="text-[10.5px] text-rose-300 font-bold">
                ⚠️ P-value ليست احتمال أن فرضية العدم نفسها صحيحة أو خاطئة!
              </div>
            </div>

            {/* Alpha */}
            <div className="p-3.5 rounded-2xl bg-[var(--surface-2)] border-2 border-emerald-500/50 flex flex-col justify-between shadow-md">
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-1">
                <span className="font-black text-xs text-emerald-400">📏 مستوى الدلالة (Significance Level — α)</span>
                <span className="font-mono text-xs text-emerald-300 font-bold">الشائع: 0.05 أو 0.01</span>
              </div>
              <p className="text-[11px] text-[var(--text)] font-bold m-0 leading-relaxed">
                <span className="text-emerald-400 font-black">التعريف <span className="text-[9.5px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>: </span>القيمة الحدية التي يحددها الباحث مسبقًا لقرار رفض H0، وترتبط باحتمال خطأ النوع الأول ضمن شروط الاختبار. مثال: <span className="font-mono" dir="ltr">α = 0.05</span> و <span className="font-mono" dir="ltr">P = 0.02</span> ➔ لأن <span className="font-mono text-emerald-300" dir="ltr">0.02 &lt; 0.05</span> نرفض H0!
              </p>
            </div>
          </div>
        </Place>

        {/* Bottom Decision Rule */}
        <Place x={60} y={498} w={1160} h={162} at={3}>
          <div className="p-4 rounded-2xl bg-[var(--safe-soft)] border-2 border-[var(--safe)]/50 h-full flex flex-col justify-between text-right font-sans" dir="rtl">
            <span className="font-black text-sm text-[var(--safe)] block">⚖️ قاعدة القرار الدقيقة:</span>
            <div className="grid grid-cols-2 gap-4 text-xs font-bold text-center">
              <div className="p-2.5 rounded-xl bg-[var(--board-bg)] border border-emerald-500/50 text-emerald-300">
                <span className="font-mono" dir="ltr">P ≤ α</span> ➔ نرفض فرضية العدم (النتيجة ذات دلالة إحصائية)
              </div>
              <div className="p-2.5 rounded-xl bg-[var(--board-bg)] border border-amber-500/50 text-amber-300">
                <span className="font-mono" dir="ltr">P &gt; α</span> ➔ لا نرفض فرضية العدم (لا نقول «أثبتنا أنها صحيحة»!)
              </div>
            </div>
          </div>
        </Place>
      </Scene>
    ),
  },

  // Slide 8: 10. أخطاء اختبار الفرضيات (Type I & Type II Errors)
  {
    id: 'type1-type2-errors',
    title: '١٠ · أخطاء اختبار الفرضيات (Type I & Type II)',
    scene: true,
    notes: (
      <>
        <p><b>خطأ النوع الأول (Type I Error):</b> رفض فرضية العدم رغم أنها صحيحة في الحقيقة = اكتشاف تأثير غير موجود (إنذار حريق رغم عدم وجود حريق).</p>
        <p><b>خطأ النوع الثاني (Type II Error):</b> عدم رفض فرضية العدم رغم أنها خاطئة في الحقيقة = عدم اكتشاف تأثير موجود (حصل حريق ولم يكتشفه الجهاز).</p>
        <p><b>المفاضلة:</b> تقليل احتمال أحدهما قد يؤدي إلى زيادة احتمال الآخر عند ثبات ظروف الدراسة وحجم العينة.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="لأننا نتعامل مع عينة لا المجتمع كله: خطأ النوع الأول vs خطأ النوع الثاني">
          ٦ · أخطاء اختبار الفرضيات (Type I &amp; Type II Errors) 🚨
        </Heading>

        {/* Left: Fire Alarm SVG */}
        <Place x={60} y={108} w={560} h={375} at={1}>
          <div className="p-3 rounded-2xl bg-[var(--surface-2)] border border-rose-500/40 h-full flex items-center justify-center shadow-sm">
            <Type1VsType2FireAlarmSvg size={465} />
          </div>
        </Place>

        {/* Right: Type I & Type II Explanations */}
        <Place x={640} y={108} w={580} h={375} at={2}>
          <div className="grid grid-rows-2 gap-3 h-full text-right font-sans" dir="rtl">
            <div className="p-3.5 rounded-2xl bg-[var(--surface-2)] border-2 border-rose-500/50 flex flex-col justify-between shadow-md">
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-1">
                <span className="font-black text-xs text-rose-400">أولاً: خطأ النوع الأول (Type I Error)</span>
                <span className="px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 text-[10px] font-bold">اكتشاف تأثير غير موجود</span>
              </div>
              <p className="text-[11px] text-[var(--text)] font-bold m-0 leading-relaxed">
                <span className="text-rose-300 font-black">التعريف <span className="text-[9.5px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>: </span>رفض فرضية العدم بينما تكون في الواقع صحيحة. (مثال: الاختبار قال إن طريقة التدريس الجديدة تحسّن الدرجات بينما في الحقيقة لا يوجد تحسن، أو إنذار حريق أعلن حريقاً غير موجود).
              </p>
            </div>

            <div className="p-3.5 rounded-2xl bg-[var(--surface-2)] border-2 border-amber-500/50 flex flex-col justify-between shadow-md">
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-1">
                <span className="font-black text-xs text-amber-400">ثانياً: خطأ النوع الثاني (Type II Error)</span>
                <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[10px] font-bold">عدم اكتشاف تأثير موجود</span>
              </div>
              <p className="text-[11px] text-[var(--text)] font-bold m-0 leading-relaxed">
                <span className="text-amber-300 font-black">التعريف <span className="text-[9.5px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>: </span>عدم رفض فرضية العدم بينما تكون في الواقع خاطئة. (مثال: الطريقة الجديدة تحسّن الدرجات فعلاً، لكن الاختبار لم يقدم دليلاً كافياً، أو حصل حريق ولم يكتشفه الجهاز).
              </p>
            </div>
          </div>
        </Place>

        {/* Bottom Tradeoff Banner */}
        <Place x={60} y={498} w={1160} h={162} at={3}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-purple-500/50 h-full flex items-center justify-between gap-4 shadow-md text-right font-sans" dir="rtl">
            <div className="flex-1">
              <span className="font-black text-sm text-purple-400 block mb-1.5">⚖️ هل نقدر نقلل الخطأين في نفس الوقت؟</span>
              <p className="text-xs text-[var(--text)] font-bold leading-relaxed m-0">
                توجد <span className="text-purple-300 font-black">علاقة مفاضلة</span> بين خطأ النوع الأول وخطأ النوع الثاني؛ فتقليل احتمال أحدهما قد يؤدي إلى زيادة احتمال الآخر عند ثبات ظروف الدراسة وحجم العينة وطريقة الاختبار. لذلك نختار مستوى الدلالة (<span className="font-mono text-amber-300">α</span>) بعناية حسب طبيعة القرار والمخاطر.
              </p>
            </div>
          </div>
        </Place>
      </Scene>
    ),
  },

  // Slide 9: 11. اختبارات إحصائية مختلفة (t-test / Chi-square) & 12. الدلالة الإحصائية vs الأهمية العملية
  {
    id: 'tests-and-significance',
    title: '١١ و ١٢ · الاختبارات الإحصائية والدلالة vs الأهمية العملية',
    scene: true,
    notes: (
      <>
        <p><b>اختيار الاختبار:</b> اختبار t (t-test) لمقارنة متوسطات، واختبار مربع كاي (Chi-square) لفحص العلاقة بين متغيرات فئوية.</p>
        <p><b>الدلالة الإحصائية vs الأهمية العملية:</b> الدلالة الإحصائية تعني أن P-value وصلت للحد المطلوب وفق α، أما الأهمية العملية فتعني أن حجم التأثير كبير ومفيد واقعياً ويستحق اتخاذ قرار.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="اختيار الاختبار المناسب (t-test vs Chi-square) · والفرق بين الدلالة الإحصائية والأهمية العملية">
          ٧ · الاختبارات الإحصائية والأهمية العملية 🧪💡
        </Heading>

        {/* Left: Tests Selector SVG */}
        <Place x={60} y={108} w={560} h={345} at={1}>
          <div className="p-3 rounded-2xl bg-[var(--surface-2)] border border-emerald-500/40 h-full flex items-center justify-center shadow-sm">
            <TestsSelectorSvg size={440} />
          </div>
        </Place>

        {/* Right: Stat vs Practical Significance SVG */}
        <Place x={640} y={108} w={580} h={345} at={2}>
          <div className="p-3 rounded-2xl bg-[var(--surface-2)] border border-amber-500/40 h-full flex items-center justify-center shadow-sm">
            <StatVsPracticalSvg size={440} />
          </div>
        </Place>

        {/* Bottom Key Takeaways */}
        <Place x={60} y={468} w={1160} h={192} at={3}>
          <div className="grid grid-cols-2 gap-4 h-full text-right font-sans" dir="rtl">
            <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-emerald-500/50 flex flex-col justify-between shadow-md">
              <span className="font-black text-sm text-emerald-400 block">🧪 إزاي أختار الاختبار الإحصائي؟</span>
              <div className="space-y-1.5 text-xs font-bold text-[var(--text)]">
                <div>• <span className="text-sky-300">اختبار t (t-test):</span> عائلة اختبارات لمقارنة المتوسطات في حالات محددة (مثل مقارنة متوسط مجموعتين).</div>
                <div>• <span className="text-purple-300">اختبار مربع كاي (Chi-square):</span> اختبار كاي-تربيع للاستقلال لفحص وجود ارتباط بين متغيرين فئويين في جدول تقاطعي.</div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-rose-950/25 border-2 border-rose-500/60 flex flex-col justify-between shadow-md">
              <span className="font-black text-sm text-rose-400 block">🚨 ذو دلالة إحصائية ≠ مهم عمليًا!</span>
              <p className="text-[11px] text-[var(--text)] font-bold m-0 leading-relaxed">
                <span className="text-amber-300 font-black">التعريف <span className="text-[9.5px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>: </span>ذو دلالة إحصائية يعني أن القيمة الاحتمالية أقل من القيمة الحدية؛ بينما مهم عمليًا يعني أنه كبير بما يكفي ليكون له أثر في الواقع. (مثال: زيادة الضغط 0.05 نقطة مئوية بدلالة إحصائية لا تساوي التكلفة عمليًا).
              </p>
            </div>
          </div>
        </Place>
      </Scene>
    ),
  },

  // Slide 10: 13. مثال شامل على الدرس الأول + 14. ملخص المصطلحات الـ 13
  {
    id: 'lesson-case-and-summary',
    title: '١٣ و ١٤ · مثال شامل وملخص الدرس الأول',
    scene: true,
    notes: (
      <>
        <p><b>مثال شامل (9 خطوات):</b> مدرسة تختبر هل استخدام منصة تعليمية جديدة يحسن متوسط الدرجات (المجتمع ➔ العينة ➔ الجمع ➔ H0 و H1 ➔ α = 0.05 ➔ الاختبار وP-value = 0.02 ➔ رفض H0 ➔ مراجعة حجم التأثير والتكلفة).</p>
        <p><b>ملخص 13 مصطلحاً:</b> Statistical Inference, Point/Interval Estimation, Confidence Interval/Level, H0, H1, P-value, α, Type I/II Error, Statistical/Practical Significance.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="تطبيق عملي من 9 خطوات على منصة تعليمية · وجدول ملخص الـ 13 مصطلحاً">
          ٨ · مثال شامل وملخص الدرس الأول 🏁
        </Heading>

        {/* Left: 9-Step Case Study */}
        <Place x={60} y={108} w={560} h={552} at={1}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-emerald-500/50 h-full flex flex-col justify-between shadow-md text-right font-sans" dir="rtl">
            <div>
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-1.5 mb-2">
                <span className="font-black text-sm text-emerald-400">🏫 مثال شامل: هل منصة جديدة تحسّن الدرجات؟</span>
                <span className="text-[10px] text-[var(--muted)] font-mono">9 Steps</span>
              </div>

              <div className="space-y-1 text-[10.5px] font-bold text-[var(--text)]">
                {[
                  '1. نحدد المجتمع: جميع الطلاب المستهدفين.',
                  '2. نختار عينة مناسبة.',
                  '3. نجمع درجات الطلاب.',
                  '4. نحدد فرضية العدم (H0): لا يوجد فرق في المتوسط.',
                  '5. نحدد الفرضية البديلة (H1): المنصة الجديدة تحقق متوسطاً أعلى.',
                  '6. نحدد مستوى الدلالة: α = 0.05.',
                  '7. نختار الاختبار المناسب ونحسب P-value (مثلاً 0.02).',
                  '8. نقارن P-value مع α ➔ 0.02 < 0.05 فنرفض فرضية العدم.',
                  '9. نفسر النتيجة ونراجع حجم التأثير والأهمية العملية والتكلفة قبل التعميم!',
                ].map((s) => (
                  <div key={s} className="p-1.5 rounded-lg bg-[var(--board-bg)] border border-emerald-500/25">
                    {s}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Place>

        {/* Right: 13-Term Summary Table */}
        <Place x={640} y={108} w={580} h={552} at={2}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-[var(--border)] h-full flex flex-col justify-between shadow-md text-right font-sans" dir="rtl">
            <div className="flex items-center justify-between border-b border-[var(--border)] pb-1.5 mb-1">
              <span className="font-black text-sm text-[var(--primary)]">📋 ملخص مصطلحات الدرس الأول</span>
              <span className="text-[10px] text-[var(--muted)] font-mono">13 Key Terms</span>
            </div>

            <div className="space-y-1 text-[10.5px] font-bold">
              {[
                ['Statistical Inference', 'الاستنتاج من العينة إلى المجتمع'],
                ['Point Estimation', 'تقدير بقيمة واحدة'],
                ['Interval Estimation', 'تقدير بمدى'],
                ['Confidence Interval', 'فترة الثقة'],
                ['Confidence Level', 'مستوى الثقة'],
                ['H0', 'فرضية العدم'],
                ['H1', 'الفرضية البديلة'],
                ['P-value', 'القيمة الاحتمالية'],
                ['α', 'مستوى الدلالة'],
                ['Type I Error', 'رفض فرضية العدم وهي صحيحة'],
                ['Type II Error', 'عدم رفض فرضية العدم وهي خاطئة'],
                ['Statistical Significance', 'الدلالة الإحصائية'],
                ['Practical Significance', 'الأهمية العملية'],
              ].map(([en, ar]) => (
                <div key={en} className="grid grid-cols-12 gap-2 px-3 py-1 rounded-lg bg-[var(--board-bg)] border border-[var(--border)] items-center">
                  <div className="col-span-5 font-mono text-sky-300 text-left" dir="ltr">{en}</div>
                  <div className="col-span-7 text-[var(--text)]">{ar}</div>
                </div>
              ))}
            </div>
          </div>
        </Place>
      </Scene>
    ),
  },
];
