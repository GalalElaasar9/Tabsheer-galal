// Board scenes · Unit 5 · Lesson 2 · Part 3: Scaling, Reshaping (Pivot/Join/Aggregation), & Summary
import type { FrameDef } from '../../board/types';
import { Heading, Place, Scene } from '../../sketch/Sketch';
import {
  AggregationSumSvg,
  JoinTablesSvg,
  MinMaxVsZScoreSvg,
  PivotTransformSvg,
} from './visuals';

export const part3: FrameDef[] = [
  // Slide 9: 7. التحويل الكمي (Min-Max) & 8. التوحيد القياسي (Standardization)
  {
    id: 'scaling-minmax-standardization',
    title: '٧ و ٨ · التحويل الكمي (Min-Max) والتوحيد القياسي',
    scene: true,
    notes: (
      <>
        <p><b>لماذا نحتاج التحجيم (Scaling)؟</b> بعض خوارزميات التعلم الآلي حساسة لمقياس المتغيرات (مثل الطول 160–180 مقابل الوزن 55–80)، فيؤثر المتغير ذو النطاق الأكبر بصورة أكبر لمجرد مقياسه.</p>
        <p><b>التحويل الكمي (Min-Max):</b> يحوّل القيم إلى نطاق من 0 إلى 1 بالقانون X&apos; = (X - X_min) / (X_max - X_min).</p>
        <p><b>التوحيد القياسي (Standardization):</b> يحوّل القيم بحيث يصبح المتوسط = 0 والانحراف المعياري = 1 بالقانون Z = (X - μ) / σ.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="التحويل الكمي Min-Max (من 0 إلى 1) · والتوحيد القياسي Standardization (المتوسط 0 والانحراف 1)">
          ٧ · التحجيم: Min-Max والتوحيد القياسي 📏
        </Heading>

        {/* Left: Min-Max vs Z-Score SVG */}
        <Place x={60} y={108} w={540} h={375} at={1}>
          <div className="p-3 rounded-2xl bg-[var(--surface-2)] border border-sky-500/40 h-full flex items-center justify-center shadow-sm">
            <MinMaxVsZScoreSvg size={450} />
          </div>
        </Place>

        {/* Right: Formulas & Solved Examples */}
        <Place x={620} y={108} w={600} h={375} at={2}>
          <div className="grid grid-rows-2 gap-3 h-full text-right font-sans" dir="rtl">
            {/* Min-Max */}
            <div className="p-3.5 rounded-2xl bg-[var(--surface-2)] border-2 border-sky-500/50 flex flex-col justify-between shadow-md">
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-1">
                <span className="font-black text-xs text-sky-400">1. التحويل الكمي (Min-Max Scaling)</span>
                <span className="font-mono text-xs text-amber-300 font-bold" dir="ltr">X&apos; = (X - X_min) / (X_max - X_min)</span>
              </div>
              <p className="text-[10.5px] text-sky-200 font-bold leading-relaxed m-0">
                <span className="text-sky-400 font-black">التعريف <span className="text-[9.5px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>: </span>
                تحويل البيانات إلى نطاق من 0 إلى 1 لوضع المتغيرات في نطاقات متقاربة عندما تحتاج الخوارزمية إلى ذلك (مثل: أصغر قيمة 160 ➔ 0، أكبر قيمة 180 ➔ 1).
              </p>
              <div className="p-2 rounded-lg bg-[var(--board-bg)] border border-sky-500/30 text-[11px] font-bold text-emerald-300">
                مثال: القيم 10، 20، 30 — لتحويل 20: <span className="font-mono" dir="ltr">(20 - 10) / (30 - 10) = 10 / 20 = 0.5</span>
              </div>
            </div>

            {/* Standardization */}
            <div className="p-3.5 rounded-2xl bg-[var(--surface-2)] border-2 border-purple-500/50 flex flex-col justify-between shadow-md">
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-1">
                <span className="font-black text-xs text-purple-400">2. التوحيد القياسي (Standardization)</span>
                <span className="font-mono text-xs text-amber-300 font-bold" dir="ltr">Z = (X - μ) / σ</span>
              </div>
              <p className="text-[10.5px] text-purple-200 font-bold leading-relaxed m-0">
                <span className="text-purple-400 font-black">التعريف <span className="text-[9.5px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>: </span>
                تحويل البيانات إلى صيغة متوسطها 0 وانحرافها المعياري 1 للتعبير عن بُعد القيمة عن المتوسط بوحدات من الانحراف المعياري.
              </p>
              <div className="p-2 rounded-lg bg-[var(--board-bg)] border border-purple-500/30 text-[11px] font-bold text-amber-200">
                مثال: المتوسط 70 والانحراف 10، طالب حصل على 80: <span className="font-mono" dir="ltr">Z = (80 - 70) / 10 = 1</span> (أعلى بانحراف واحد)
              </div>
            </div>
          </div>
        </Place>

        {/* Bottom Comparison Table & Note */}
        <Place x={60} y={498} w={1160} h={162} at={3}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border border-[var(--border)] h-full flex flex-col justify-between text-right font-sans" dir="rtl">
            <div className="grid grid-cols-3 gap-3 text-xs font-bold text-center">
              <div className="p-2 rounded-xl bg-[var(--board-bg)] text-[var(--muted)] font-black">الفرق</div>
              <div className="p-2 rounded-xl bg-sky-950/35 border border-sky-500/40 text-sky-300">Min-Max: نطاق 0 إلى 1 (يعتمد على أصغر وأكبر قيمة)</div>
              <div className="p-2 rounded-xl bg-purple-950/35 border border-purple-500/40 text-purple-300">Standardization: متوسط 0 وانحراف 1 (يعتمد على μ و σ)</div>
            </div>
            <div className="p-2.5 rounded-xl bg-[var(--safe-soft)] border border-[var(--safe)]/40 text-xs font-bold text-[var(--safe)] text-center">
              💡 ملحوظة: مش كل تحليل محتاج تحجيم؛ بنستخدمه لما تكون طبيعة الخوارزمية (الحساسة لمقياس المتغيرات كالطول مقابل الوزن) أو التحليل محتاجة كده!
            </div>
          </div>
        </Place>
      </Scene>
    ),
  },

  // Slide 10: 9. إعادة تشكيل البيانات — التحويل المحوري (Pivot)
  {
    id: 'reshaping-pivot',
    title: '٩ · إعادة تشكيل البيانات: التحويل المحوري (Pivot)',
    scene: true,
    notes: (
      <>
        <p><b>إعادة تشكيل البيانات (Data Reshaping):</b> تغيير بنية الجدول أو دمج الجداول أو تلخيصها بما يناسب سؤال التحليل عبر 3 عمليات: Pivot، Join، Aggregation.</p>
        <p><b>التحويل المحوري (Pivot):</b> تحويل شكل البيانات من صفوف طويلة إلى جدول منظم في صفوف وأعمدة (تبقى البيانات نفسها لكن تتغير طريقة عرضها).</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="تغيير بنية الجدول من صفوف طويلة إلى جدول منظم في صفوف وأعمدة">
          ٩ · إعادة تشكيل البيانات: التحويل المحوري (Pivot) 🔄
        </Heading>

        {/* Left: Pivot SVG */}
        <Place x={60} y={108} w={560} h={375} at={1}>
          <div className="p-3 rounded-2xl bg-[var(--surface-2)] border border-amber-500/40 h-full flex items-center justify-center shadow-sm">
            <PivotTransformSvg size={465} />
          </div>
        </Place>

        {/* Right: Before & After Tables */}
        <Place x={640} y={108} w={580} h={375} at={2}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-amber-500/50 h-full flex flex-col justify-between shadow-md text-right font-sans" dir="rtl">
            <div>
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-1.5 mb-2">
                <span className="font-black text-sm text-amber-400">🔄 مثال المبيعات اليومية (قبل وبعد Pivot):</span>
                <span className="text-[10px] text-[var(--muted)] font-mono">Data Reshaping</span>
              </div>
              <p className="text-[11px] text-amber-200 font-bold leading-relaxed mb-1.5 p-2 rounded-xl bg-amber-950/35 border border-amber-500/40">
                <span className="text-amber-400 font-black">التعريف <span className="text-[9.5px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>: </span>
                <b>إعادة تشكيل البيانات:</b> تغيير بنية الجدول أو دمج الجداول أو تلخيصها بما يناسب السؤال. <b>التحويل المحوري (Pivot):</b> تحويل البيانات بين شكل طويل وعريض وفق صفوف وأعمدة محددة.
              </p>
              <p className="text-[11px] text-[var(--text)] font-bold mb-1.5">
                مثال: تحويل جدول المبيعات من صفوف طويلة إلى صفوف وأعمدة منظمة:
              </p>
              <div className="grid grid-cols-2 gap-3 text-xs font-bold text-center">
                <div className="p-2.5 rounded-xl bg-[var(--board-bg)] border border-slate-600/50">
                  <span className="text-slate-300 block mb-1">قبل (صفوف طويلة):</span>
                  <div className="font-mono text-[11px] space-y-0.5 text-[var(--muted)]">
                    <div>1/4 · منتج A · 100</div>
                    <div>1/4 · منتج B · 200</div>
                    <div>2/4 · منتج A · 150</div>
                    <div>2/4 · منتج B · 250</div>
                  </div>
                </div>
                <div className="p-2.5 rounded-xl bg-amber-950/30 border border-amber-500/40">
                  <span className="text-amber-300 block mb-1">بعد Pivot:</span>
                  <div className="font-mono text-[11px] space-y-1 text-emerald-300">
                    <div>التاريخ | A | B</div>
                    <div>1/4 | 100 | 200</div>
                    <div>2/4 | 150 | 250</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-2 rounded-xl bg-amber-950/25 border border-amber-500/40 text-xs font-bold text-amber-200 text-center">
              💡 لاحظ أن البيانات نفسها لم تتغير، لكن طريقة عرضها أصبحت أسهل للمقارنة!
            </div>
          </div>
        </Place>

        {/* Bottom 3 Reshaping Operations Overview */}
        <Place x={60} y={498} w={1160} h={162} at={3}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border border-[var(--border)] h-full flex flex-col justify-between text-right font-sans" dir="rtl">
            <span className="font-black text-sm text-[var(--primary)] block">🧩 العمليات الثلاث لإعادة تشكيل البيانات:</span>
            <div className="grid grid-cols-3 gap-4 text-xs font-bold text-center">
              <div className="p-2.5 rounded-xl bg-amber-950/35 border border-amber-500/50 text-amber-300">
                1. Pivot ➔ تغيير شكل الجدول
              </div>
              <div className="p-2.5 rounded-xl bg-emerald-950/35 border border-emerald-500/50 text-emerald-300">
                2. Join ➔ ربط أكثر من جدول بعنصر مشترك
              </div>
              <div className="p-2.5 rounded-xl bg-purple-950/35 border border-purple-500/50 text-purple-300">
                3. Aggregation ➔ تلخيص البيانات حسب مجموعة
              </div>
            </div>
          </div>
        </Place>
      </Scene>
    ),
  },

  // Slide 11: الربط (Join) والتجميع (Aggregation)
  {
    id: 'reshaping-join-aggregation',
    title: '٩ · الربط (Join) والتجميع (Aggregation)',
    scene: true,
    notes: (
      <>
        <p><b>الربط (Join):</b> دمج بيانات من جداول متعددة باستخدام مفتاح أو شرط مشترك (مثل ربط جدول بيانات الطلاب بجدول درجات الطلاب عبر رقم الطالب).</p>
        <p><b>التجميع (Aggregation):</b> تلخيص البيانات وحساب قيم لكل مجموعة (المجموع، المتوسط، العدد، أكبر قيمة، أقل قيمة) مثل حساب إجمالي المبيعات = 700.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="Join لدمج الجداول بمفتاح مشترك · و Aggregation لتلخيص البيانات وحساب قيم المجموعات">
          الربط (Join) والتجميع (Aggregation) 🔗∑
        </Heading>

        {/* Left: Join SVG + Explanation */}
        <Place x={60} y={108} w={560} h={430} at={1}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-emerald-500/50 h-full flex flex-col justify-between shadow-md text-right font-sans" dir="rtl">
            <div>
              <span className="font-black text-sm text-emerald-400 block mb-1">🔗 ثانياً: الربط (Join)</span>
              <p className="text-[11px] text-emerald-200 font-bold m-0 mb-1 p-1.5 rounded-lg bg-emerald-950/35 border border-emerald-500/35">
                <span className="text-emerald-400 font-black">التعريف <span className="text-[9.5px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>: </span>
                دمج بيانات من جداول متعددة باستخدام مفتاح أو شرط مطابق.
              </p>
              <p className="text-[11px] text-[var(--text)] font-bold m-0 mb-1.5">
                مثال: ربط جدول بيانات الطلاب بجدول الدرجات عبر <span className="text-amber-300">رقم الطالب</span> المشترك.
              </p>
            </div>
            <div className="flex-1 flex items-center justify-center">
              <JoinTablesSvg size={430} />
            </div>
          </div>
        </Place>

        {/* Right: Aggregation SVG + Explanation */}
        <Place x={640} y={108} w={580} h={430} at={2}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-purple-500/50 h-full flex flex-col justify-between shadow-md text-right font-sans" dir="rtl">
            <div>
              <span className="font-black text-sm text-purple-400 block mb-1">∑ ثالثاً: التجميع (Aggregation)</span>
              <p className="text-[11px] text-purple-200 font-bold m-0 mb-1 p-1.5 rounded-lg bg-purple-950/35 border border-purple-500/35">
                <span className="text-purple-400 font-black">التعريف <span className="text-[9.5px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>: </span>
                حساب المجاميع والمتوسطات وما إلى ذلك لكل مجموعة وتلخيصها.
              </p>
              <p className="text-[11px] text-[var(--text)] font-bold m-0 mb-1.5">
                مثال: مبيعات السبت 100 + الأحد 200 + الاثنين 150 + الثلاثاء 250 = <span className="text-purple-300 font-black">700</span>.
              </p>
            </div>
            <div className="flex-1 flex items-center justify-center">
              <AggregationSumSvg size={430} />
            </div>
          </div>
        </Place>

        {/* Bottom Comparison Pill */}
        <Place x={60} y={552} w={1160} h={108} at={3}>
          <div className="p-3.5 rounded-2xl bg-[var(--safe-soft)] border border-[var(--safe)]/50 h-full flex items-center justify-between text-right font-sans" dir="rtl">
            <span className="text-xs font-bold text-[var(--text)]">
              🎯 <span className="text-[var(--safe)] font-black">الفرق المختصر:</span> <span className="text-amber-300 font-mono">Pivot</span> يغيّر شكل الجدول · <span className="text-emerald-300 font-mono">Join</span> يربط الجداول بمفتاح مشترك · <span className="text-purple-300 font-mono">Aggregation</span> يلخّص البيانات (المجموع، المتوسط، العدد، أكبر/أقل قيمة).
            </span>
          </div>
        </Place>
      </Scene>
    ),
  },

  // Slide 12: 10. تطبيق شامل يربط الدرس كله + 11. ملخص المصطلحات الـ 11
  {
    id: 'lesson-case-and-summary',
    title: '١٠ و ١١ · تطبيق شامل وملخص الدرس الثاني',
    scene: true,
    notes: (
      <>
        <p><b>تطبيق شامل:</b> معالجة عمر مفقود، عمر 200، سجل مكرر، تواريخ مختلفة، دمج الطلاب بالدرجات (Join)، وحساب متوسط كل صف (Aggregation).</p>
        <p><b>ملخص المصطلحات الـ 11:</b> Data Cleaning, Missing Values, Imputation, Outliers, Duplicates, Data Type Conversion, Min-Max, Standardization, Pivot, Join, Aggregation.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="تطبيق عملي شامل يربط كل مفاهيم الدرس · وجدول ملخص الـ 11 مصطلحاً">
          ١٠ · تطبيق شامل وملخص الدرس الثاني 🏁
        </Heading>

        {/* Left: Comprehensive Case Study */}
        <Place x={60} y={108} w={540} h={552} at={1}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-sky-500/50 h-full flex flex-col justify-between shadow-md text-right font-sans" dir="rtl">
            <div>
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-2 mb-2.5">
                <span className="font-black text-sm text-sky-400">🏫 تطبيق شامل (بيانات طلاب المدرسة):</span>
                <span className="text-[10px] text-[var(--muted)] font-mono">6 Problems ➔ 6 Solutions</span>
              </div>

              <div className="space-y-2 text-xs font-bold">
                {[
                  ['عمر مفقود', 'حذف أو تعويض أو وضع علامة (Flagging)', 'text-amber-300'],
                  ['طالب عمره 200 سنة', 'التحقق من مصدر القيمة الشاذة (Outlier)', 'text-rose-300'],
                  ['سجل مكرر', 'التأكد ثم حذف التكرار غير المقصود', 'text-purple-300'],
                  ['تواريخ بصيغ مختلفة', 'توحيد صيغة التاريخ', 'text-cyan-300'],
                  ['دمج الطلاب بالدرجات', 'الربط (Join) بمفتاح مشترك', 'text-emerald-300'],
                  ['حساب متوسط كل صف', 'التجميع (Aggregation)', 'text-sky-300'],
                ].map(([prob, sol, c]) => (
                  <div key={prob} className="p-2.5 rounded-xl bg-[var(--board-bg)] border border-[var(--border)] flex items-center justify-between gap-2">
                    <span className={`font-black ${c}`}>{prob}</span>
                    <span className="text-[var(--text)]">➔ {sol}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-2.5 rounded-xl bg-[var(--safe-soft)] border border-[var(--safe)]/40 text-xs font-bold text-[var(--safe)] text-center">
              بهذه الخطوات تصبح البيانات نظيفة ومتناسقة وجاهزة للتحليل الدقيق!
            </div>
          </div>
        </Place>

        {/* Right: 11-Term Master Summary Table */}
        <Place x={620} y={108} w={600} h={552} at={2}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-[var(--border)] h-full flex flex-col justify-between shadow-md text-right font-sans" dir="rtl">
            <div className="flex items-center justify-between border-b border-[var(--border)] pb-2 mb-1.5">
              <span className="font-black text-sm text-[var(--primary)]">📋 ملخص مصطلحات الدرس الثاني</span>
              <span className="text-[10px] text-[var(--muted)] font-mono">11 Key Terms</span>
            </div>

            <div className="space-y-1 text-[11px] font-bold">
              {[
                ['Data Cleaning', 'تنظيف البيانات'],
                ['Missing Values', 'القيم المفقودة'],
                ['Imputation', 'التعويض'],
                ['Outliers', 'القيم الشاذة'],
                ['Duplicates', 'البيانات المكررة'],
                ['Data Type Conversion', 'تحويل نوع البيانات'],
                ['Min-Max', 'تحويل القيم إلى 0–1'],
                ['Standardization', 'متوسط 0 وانحراف معياري 1'],
                ['Pivot', 'إعادة تشكيل الجدول'],
                ['Join', 'ربط الجداول'],
                ['Aggregation', 'تجميع وتلخيص البيانات'],
              ].map(([en, ar]) => (
                <div key={en} className="grid grid-cols-12 gap-2 px-3 py-1.5 rounded-lg bg-[var(--board-bg)] border border-[var(--border)] items-center">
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
