// Board scenes · Unit 6 · Lesson 1 · Part 2: Confidence Interval & Hypothesis Testing
import type { FrameDef } from '../../board/types';
import { Heading, Place, Scene } from '../../sketch/Sketch';
import { ConfidenceIntervals95Svg, HypothesisH0H1Svg } from './visuals';

export const part2: FrameDef[] = [
  // Slide 5: 6. فترة الثقة (Confidence Interval) ومستوى الثقة 95% vs 99%
  {
    id: 'confidence-interval',
    title: '٦ · فترة الثقة (Confidence Interval) ومستوى الثقة',
    scene: true,
    notes: (
      <>
        <p><b>فترة الثقة (Confidence Interval):</b> الفترة أو المدى الذي نبنيه من العينة لتقدير قيمة مجهولة في المجتمع (مثل 78 إلى 82 بمستوى ثقة 95%).</p>
        <p><b>مستوى الثقة (Confidence Level):</b> وصف لمدى نجاح طريقة بناء فترات الثقة عند تكرار أخذ عينات وبناء فترات بالطريقة نفسها (حوالي 95 فترة من أصل 100 تحتوي على المتوسط الحقيقي).</p>
        <p><b>مقارنة 95% vs 99%:</b> مستوى 99% أعلى ثقة، لكن زيادة مستوى الثقة غالباً تؤدي إلى زيادة عرض الفترة (تكون أوسع) عند ثبات بقية العوامل.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="المدى المبني من العينة لتقدير قيمة مجهولة · والتفسير الدقيق لمستوى الثقة 95% و 99%">
          ٣ · فترة الثقة (Confidence Interval) 📊
        </Heading>

        {/* Left: 95% Confidence Intervals SVG */}
        <Place x={60} y={108} w={560} h={375} at={1}>
          <div className="p-3 rounded-2xl bg-[var(--surface-2)] border border-purple-500/40 h-full flex items-center justify-center shadow-sm">
            <ConfidenceIntervals95Svg size={465} />
          </div>
        </Place>

        {/* Right: Definitions & Accurate Interpretation */}
        <Place x={640} y={108} w={580} h={375} at={2}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-purple-500/50 h-full flex flex-col justify-between shadow-md text-right font-sans" dir="rtl">
            <div>
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-1.5 mb-2">
                <span className="font-black text-sm text-purple-400">📌 فترة الثقة ومستوى الثقة</span>
                <span className="text-[10px] text-[var(--muted)] font-mono">Confidence Interval &amp; Level</span>
              </div>
              <p className="text-[11px] text-purple-200 font-bold leading-relaxed mb-2 p-2 rounded-xl bg-purple-950/35 border border-purple-500/40">
                <span className="text-purple-400 font-black">التعريف <span className="text-[9.5px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>: </span>
                يُسمى الفاصل <b>فترة ثقة</b>، ويصف <b>مستوى الثقة</b> أداء طريقة بناء الفترات عند تكرار أخذ العينات، لا احتمالًا لاحقًا لاحتواء فترة بعينها.
              </p>
              <p className="text-xs text-[var(--text)] font-bold leading-relaxed mb-2">
                مثال: مدى من <span className="font-mono text-emerald-300">78</span> إلى <span className="font-mono text-emerald-300">82</span> بمستوى ثقة <span className="font-mono text-amber-300">95%</span>.
              </p>

              <div className="p-3 rounded-xl bg-[var(--board-bg)] border border-sky-500/40 space-y-1.5 text-xs font-bold">
                <span className="text-sky-400 font-black block">🎯 يعني إيه مستوى ثقة 95%؟</span>
                <p className="text-[var(--text)] m-0 leading-relaxed">
                  هو وصف لمدى <span className="text-emerald-300">نجاح طريقة بناء فترات الثقة</span> عند تكرار أخذ عينات وبناء فترات بالطريقة نفسها: لو كررنا الدراسة 100 مرة، من المتوقع أن <span className="text-amber-300">95 فترة من أصل 100</span> تحتوي على المتوسط الحقيقي للمجتمع!
                </p>
              </div>
            </div>

            <div className="p-2 rounded-xl bg-rose-950/35 border border-rose-500/50 text-[11px] font-bold text-rose-200 text-center">
              ⚠️ انتبه: مش معناها إن فيه احتمال 95% إن القيمة الحقيقية داخل الفترة المحددة بعد حسابها!
            </div>
          </div>
        </Place>

        {/* Bottom Question: 95% vs 99% */}
        <Place x={60} y={498} w={1160} h={162} at={3}>
          <div className="p-4 rounded-2xl bg-[var(--safe-soft)] border-2 border-[var(--safe)]/50 h-full flex items-center justify-between gap-4 shadow-md text-right font-sans" dir="rtl">
            <div className="flex-1">
              <span className="font-black text-sm text-[var(--safe)] block mb-1.5">
                🤔 سؤال مهم: لو عندنا فترة ثقة 95% وفترة ثقة 99%، أي مستوى ثقة أعلى؟ وما تأثيره على عرض الفترة؟
              </span>
              <p className="text-xs text-[var(--text)] font-bold leading-relaxed m-0">
                <span className="text-emerald-300 font-black">الإجابة: 99% أعلى ثقة.</span> لكن زيادة مستوى الثقة غالباً تؤدي إلى <span className="text-amber-300 font-black">زيادة عرض الفترة</span> (يعني الفترة تكون أوسع) عند ثبات بقية العوامل.
              </p>
            </div>
            <div className="px-4 py-2.5 rounded-xl bg-[var(--board-bg)] border border-[var(--safe)]/40 text-xs font-bold text-amber-300 shrink-0 text-center">
              ثقة أعلى (99%) ➔ فترة أوسع ↔️
            </div>
          </div>
        </Place>
      </Scene>
    ),
  },

  // Slide 6: 7. اختبار الفرضيات (Hypothesis Testing: H0 vs H1)
  {
    id: 'hypothesis-testing',
    title: '٧ · اختبار الفرضيات (H0 و H1)',
    scene: true,
    notes: (
      <>
        <p><b>اختبار الفرضيات (Hypothesis Testing):</b> إجراء يستخدم البيانات لتقييم الدليل ضد فرضية العدم، ولا يثبت صحة فرضية أو خطأها بشكل يقيني.</p>
        <p><b>فرضية العدم (H0 — Null Hypothesis):</b> الفرضية التي نبدأ منها (لا يوجد فرق / لا توجد علاقة / لا يوجد تأثير).</p>
        <p><b>الفرضية البديلة (H1 — Alternative Hypothesis):</b> تعبر عن الفرق أو العلاقة التي يهتم الباحث باكتشافها.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="تقييم الدليل ضد فرضية العدم (H0) لدعم الفرضية البديلة (H1) دون إثبات يقيني">
          ٤ · اختبار الفرضيات (Hypothesis Testing) ⚖️
        </Heading>

        {/* Left: H0 vs H1 SVG */}
        <Place x={60} y={108} w={560} h={375} at={1}>
          <div className="p-3 rounded-2xl bg-[var(--surface-2)] border border-indigo-500/40 h-full flex items-center justify-center shadow-sm">
            <HypothesisH0H1Svg size={465} />
          </div>
        </Place>

        {/* Right: H0 & H1 Cards */}
        <Place x={640} y={108} w={580} h={375} at={2}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-indigo-500/50 h-full flex flex-col justify-between shadow-md text-right font-sans" dir="rtl">
            <div>
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-1.5 mb-2">
                <span className="font-black text-sm text-indigo-400">⚖️ يعني إيه اختبار الفرضيات؟</span>
                <span className="text-[10px] text-[var(--muted)] font-mono">Hypothesis Testing</span>
              </div>
              <p className="text-[11px] text-indigo-200 font-bold leading-relaxed mb-2 p-2 rounded-xl bg-indigo-950/35 border border-indigo-500/40">
                <span className="text-indigo-400 font-black">التعريف <span className="text-[9.5px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>: </span>
                إجراء يستخدم البيانات لتقييم الدليل ضد فرضية العدم، ولا يثبت صحة فرضية أو خطأها يقينًا.
              </p>

              <div className="space-y-2 text-xs font-bold">
                <div className="p-2.5 rounded-xl bg-[var(--board-bg)] border border-sky-500/40">
                  <span className="text-sky-400 font-black block mb-0.5">أولاً: فرضية العدم (H0 — Null Hypothesis)</span>
                  <span className="text-[var(--text)]">فرضية تُستخدم كنقطة بداية للاختبار مثل «لا فرق» أو «لا علاقة». مثال: لا يوجد فرق في متوسط الدرجات بين طريقتي التدريس.</span>
                </div>
                <div className="p-2.5 rounded-xl bg-emerald-950/30 border border-emerald-500/40">
                  <span className="text-emerald-400 font-black block mb-0.5">ثانياً: الفرضية البديلة (H1 — Alternative Hypothesis)</span>
                  <span className="text-[var(--text)]">فرضية تصف نوع الفرق أو العلاقة التي يهتم بها السؤال، وتُتبنّى إذا رُفضت H0. مثال: طريقة التدريس الجديدة تحقق متوسط درجات أعلى من القديمة.</span>
                </div>
              </div>
            </div>
          </div>
        </Place>

        {/* Bottom: Why start with H0 */}
        <Place x={60} y={498} w={1160} h={162} at={3}>
          <div className="p-4 rounded-2xl bg-[var(--safe-soft)] border-2 border-[var(--safe)]/50 h-full flex items-center justify-between gap-4 shadow-md text-right font-sans" dir="rtl">
            <div className="flex-1">
              <span className="font-black text-sm text-[var(--safe)] block mb-1.5">
                ❓ ليه بنبدأ بفرضية العدم (H0) بدل ما نحاول نثبت الفرضية البديلة (H1) مباشرة؟
              </span>
              <p className="text-xs text-[var(--text)] font-bold leading-relaxed m-0">
                لأننا نحدد ادعاءً مبدئياً (<span className="font-mono text-sky-300">H0</span>)، ثم نبحث عن <span className="text-amber-300">دليل إحصائي كافٍ</span> يجعله غير متوافق مع البيانات. لو الدليل كافٍ، نرفض فرضية العدم، وهذا يدعم الفرضية البديلة (<span className="font-mono text-emerald-300">H1</span>) وفق تصميم الاختبار.
              </p>
            </div>
          </div>
        </Place>
      </Scene>
    ),
  },
];
