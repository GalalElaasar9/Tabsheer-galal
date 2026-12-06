// Board scenes · Unit 5 · Lesson 2 · Part 2: Missing, Outliers, Duplicates, & Type/Format Conversion
import type { FrameDef } from '../../board/types';
import { Heading, Place, Scene } from '../../sketch/Sketch';
import {
  BoxPlotOutlierSvg,
  DuplicateCheckSvg,
  MissingValuesMethodsSvg,
  TypeVsFormatSvg,
} from './visuals';

export const part2: FrameDef[] = [
  // Slide 5: 3. التعامل مع القيم المفقودة (Missing Values)
  {
    id: 'missing-values',
    title: '٣ · التعامل مع القيم المفقودة (Missing Values)',
    scene: true,
    notes: (
      <>
        <p><b>القيمة المفقودة:</b> قيمة المفروض تكون موجودة في الجدول، لكن الخلية فارغة أو غير متاحة (مثل عمر علي فارغ).</p>
        <p><b>3 طرق أساسية للتعامل معها:</b> 1) الحذف (Deletion)، 2) التعويض (Imputation) بالمتوسط (Mean) أو الوسيط (Median)، 3) وضع علامة (Flagging).</p>
        <p><b>تنبيه:</b> لو 70% من عمود مفقود لا نعوضه بالمتوسط تلقائياً؛ يجب فهم سبب الفقد ونمطه أولاً.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="القيمة المفقودة: قيمة غائبة · طرق التعامل: الحذف (Deletion) · التعويض (Imputation) · وضع علامة (Flagging)">
          ٣ · التعامل مع القيم المفقودة (Missing Values) 🧩
        </Heading>

        {/* Left: 3 Methods SVG */}
        <Place x={60} y={108} w={520} h={365} at={1}>
          <div className="p-3 rounded-2xl bg-[var(--surface-2)] border border-amber-500/40 h-full flex items-center justify-center shadow-sm">
            <MissingValuesMethodsSvg size={445} />
          </div>
        </Place>

        {/* Right: Mean, Median & Flagging Details */}
        <Place x={600} y={108} w={620} h={365} at={2}>
          <div className="grid grid-rows-3 gap-2.5 h-full text-right font-sans" dir="rtl">
            {/* 1. Deletion */}
            <div className="p-3 rounded-2xl bg-[var(--surface-2)] border border-rose-500/50 flex flex-col justify-between">
              <span className="font-black text-xs text-rose-400">1. الحذف (Deletion): إزالة السجل أو المتغير بشرط عدم إحداث تحيز</span>
              <p className="text-[11px] text-[var(--text)] font-bold m-0">
                مثال: طالب واحد من 100 بدون إجابة ➔ نحذفه إذا لم يؤثر على النتائج، لكن لا نحذف كل خلية فارغة دون دراسة التأثير.
              </p>
            </div>

            {/* 2. Imputation */}
            <div className="p-3 rounded-2xl bg-[var(--surface-2)] border border-emerald-500/50 flex flex-col justify-between">
              <span className="font-black text-xs text-emerald-400">2. التعويض (Imputation): وضع قيمة بديلة مناسبة (المتوسط أو الوسيط)</span>
              <div className="grid grid-cols-2 gap-2 text-[10.5px] font-bold">
                <div className="p-1.5 rounded-lg bg-[var(--board-bg)] border border-emerald-500/30 text-emerald-200">
                  • <b>المتوسط (Mean):</b> مجموع القيم ÷ عددها (مثال: 10,12,14,16 ➔ 13).
                </div>
                <div className="p-1.5 rounded-lg bg-[var(--board-bg)] border border-emerald-500/30 text-emerald-200">
                  • <b>الوسيط (Median):</b> القيمة بالمنتصف بعد الترتيب (3,5,7,9,11 ➔ 7).
                </div>
              </div>
            </div>

            {/* 3. Flagging */}
            <div className="p-3 rounded-2xl bg-[var(--surface-2)] border border-sky-500/50 flex flex-col justify-between">
              <span className="font-black text-xs text-sky-400">3. وضع علامة (Flagging): نتركها فارغة مع إضافة عمود «هل القيمة مفقودة؟»</span>
              <p className="text-[11px] text-[var(--text)] font-bold m-0">
                مفيدة عندما يكون سبب عدم وجود البيانات مهماً (رفض الإجابة يختلف عن نسيان التسجيل). مثال: محمد | فارغ | هل العمر مفقود؟ نعم.
              </p>
            </div>
          </div>
        </Place>

        {/* Bottom Thinking Question */}
        <Place x={60} y={488} w={1160} h={172} at={3}>
          <div className="p-4 rounded-2xl bg-[var(--safe-soft)] border-2 border-[var(--safe)]/50 h-full flex items-center justify-between gap-4 text-right font-sans" dir="rtl">
            <div className="flex-1">
              <span className="font-black text-sm text-[var(--safe)] block mb-1.5">
                🤔 سؤال للتفكير: لو 70% من بيانات عمود معين مفقودة، هل من المنطقي نعوض كل القيم بالمتوسط؟
              </span>
              <p className="text-xs text-[var(--text)] font-bold leading-relaxed m-0">
                <span className="text-rose-300 font-black">مش بالضرورة!</span> لأننا ممكن ننتج بيانات لا تعبر عن الواقع، فلازم نفهم <span className="text-amber-300">سبب الفقد ونمطه</span> قبل اتخاذ القرار.
              </p>
            </div>
            <div className="px-4 py-2.5 rounded-xl bg-[var(--board-bg)] border border-[var(--safe)]/40 text-xs font-bold text-[var(--safe)] shrink-0 text-center">
              الحذف ✂️ | التعويض 🧮 | وضع علامة 🚩
            </div>
          </div>
        </Place>
      </Scene>
    ),
  },

  // Slide 6: 4. التعامل مع القيم الشاذة (Outliers)
  {
    id: 'outliers-handling',
    title: '٤ · التعامل مع القيم الشاذة (Outliers)',
    scene: true,
    notes: (
      <>
        <p><b>القيمة الشاذة (Outlier):</b> قيمة بعيدة عن معظم القيم الموجودة في مجموعة البيانات (مثل 9999 وسط ساعات المذاكرة 2, 3, 3, 4, 4, 5).</p>
        <p><b>تنبيه مهم:</b> ليست كل قيمة شاذة خطأ (طالب يذاكر 10 ساعات قد يكون حقيقياً، أما 9999 بدل 9 فخطأ إدخال).</p>
        <p><b>4 خطوات عند اكتشاف قيمة شاذة:</b> 1) نحدد سبب ظهورها، 2) نتحقق هل هي خطأ إدخال أو قياس، 3) لو خطأ نصححه أو نحذفه حسب الحالة، 4) لو قيمة حقيقية لا نحذفها لمجرد أنها بعيدة عن باقي القيم.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="قيمة بعيدة عن معظم القيم · ليست كل قيمة شاذة خطأً · والخطوات الأربع للتعامل معها">
          ٤ · التعامل مع القيم الشاذة (Outliers) 📊
        </Heading>

        {/* Left: Box Plot SVG */}
        <Place x={60} y={108} w={560} h={375} at={1}>
          <div className="p-3 rounded-2xl bg-[var(--surface-2)] border border-rose-500/40 h-full flex items-center justify-center shadow-sm">
            <BoxPlotOutlierSvg size={465} />
          </div>
        </Place>

        {/* Right: Definition + Real vs Typo */}
        <Place x={640} y={108} w={580} h={375} at={2}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-rose-500/50 h-full flex flex-col justify-between shadow-md text-right font-sans" dir="rtl">
            <div>
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-2 mb-2.5">
                <span className="font-black text-sm text-rose-400">📌 ما هي القيمة الشاذة (Outlier)؟</span>
                <span className="text-[10px] text-[var(--muted)] font-mono">2, 3, 3, 4, 4, 5, 9999</span>
              </div>
              <p className="text-[11px] text-rose-200 font-bold leading-relaxed mb-2 p-2 rounded-xl bg-rose-950/35 border border-rose-500/40">
                <span className="text-rose-400 font-black">التعريف <span className="text-[9.5px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>: </span>
                قيمة بعيدة عن باقي القيم (ليست أخطاء بالضرورة؛ فقد تنتج عن خطأ إدخال أو قياس، وقد تكون قيمة حقيقية نادرة). أما <span className="text-rose-300">القيمة غير الطبيعية</span> فهي قيمة شاذة ناتجة عن خطأ.
              </p>
              <p className="text-[11px] text-[var(--text)] font-bold leading-relaxed mb-2">
                ويمكن اكتشافها بصرياً عبر مخطط الصندوق (<span className="font-mono text-sky-300">Box Plot</span>).
              </p>

              <div className="space-y-2 text-xs font-bold">
                <div className="p-2.5 rounded-xl bg-emerald-950/30 border border-emerald-500/40">
                  <span className="text-emerald-300 font-black block mb-0.5">✅ قيمة حقيقية (لا نحذفها):</span>
                  معظم الطلاب يذاكرون 2–5 ساعات، لكن طالباً واحداً يذاكر <b>10 ساعات</b> ➔ قد تكون حقيقية!
                </div>
                <div className="p-2.5 rounded-xl bg-rose-950/30 border border-rose-500/40">
                  <span className="text-rose-300 font-black block mb-0.5">❌ خطأ إدخال (نصححه أو نحذفه):</span>
                  شخص كتب <b>9999</b> بدل <b>9</b> بسبب خطأ في الإدخال ➔ قيمة غير طبيعية ناتجة عن خطأ.
                </div>
              </div>
            </div>
          </div>
        </Place>

        {/* Bottom: 4 Steps */}
        <Place x={60} y={498} w={1160} h={162} at={3}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-amber-500/50 h-full flex flex-col justify-between shadow-md text-right font-sans" dir="rtl">
            <span className="font-black text-sm text-amber-400 block">🛠️ عند اكتشاف قيمة شاذة نتبع 4 خطوات:</span>
            <div className="grid grid-cols-4 gap-3 text-xs font-bold text-center">
              <div className="p-2.5 rounded-xl bg-[var(--board-bg)] border border-amber-500/30 text-[var(--text)]">1. نحدد سبب ظهورها</div>
              <div className="p-2.5 rounded-xl bg-[var(--board-bg)] border border-amber-500/30 text-[var(--text)]">2. نتحقق: خطأ إدخال أم قياس؟</div>
              <div className="p-2.5 rounded-xl bg-[var(--board-bg)] border border-rose-500/40 text-rose-300">3. لو خطأ: نصححه أو نحذفه</div>
              <div className="p-2.5 rounded-xl bg-[var(--board-bg)] border border-emerald-500/40 text-emerald-300">4. لو حقيقية: لا نحذفها</div>
            </div>
          </div>
        </Place>
      </Scene>
    ),
  },

  // Slide 7: 5. البيانات المكررة (Duplicate Data)
  {
    id: 'duplicate-data',
    title: '٥ · البيانات المكررة (Duplicate Data)',
    scene: true,
    notes: (
      <>
        <p><b>البيانات المكررة (Duplicate Data):</b> نفس السجل أو الملاحظة تم إدخالها أكثر من مرة بدون قصد (مثل رقم الطالب 101 أحمد 90 مكرر مرتين).</p>
        <p><b>تنبيه مهم:</b> لا نحذف أي سجلين متشابهين تلقائياً؛ قد يشتري نفس الطالب نفس المنتج في يومين مختلفين (عمليتان حقيقيتان). يجب التأكد أن التكرار غير مقصود قبل الحذف.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="التكرار غير المقصود يشوّه النتائج · لكن لا نحذف إلا بعد التأكد أنه غير مقصود">
          ٥ · البيانات المكررة (Duplicate Data) 🔁
        </Heading>

        {/* Left: Duplicate Check SVG */}
        <Place x={60} y={108} w={560} h={375} at={1}>
          <div className="p-3 rounded-2xl bg-[var(--surface-2)] border border-purple-500/40 h-full flex items-center justify-center shadow-sm">
            <DuplicateCheckSvg size={465} />
          </div>
        </Place>

        {/* Right: Definition & Table Example */}
        <Place x={640} y={108} w={580} h={375} at={2}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-purple-500/50 h-full flex flex-col justify-between shadow-md text-right font-sans" dir="rtl">
            <div>
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-2 mb-2.5">
                <span className="font-black text-sm text-purple-400">🔁 يعني إيه بيانات مكررة؟</span>
                <span className="text-[10px] text-[var(--muted)] font-mono">Duplicate Data</span>
              </div>
              <p className="text-xs text-[var(--text)] font-bold leading-relaxed mb-3">
                يعني <span className="text-purple-300">نفس السجل أو الملاحظة</span> تم إدخالها أكثر من مرة <span className="text-rose-300">بدون قصد</span>.
              </p>

              <div className="space-y-1.5 text-xs font-bold text-center mb-3">
                <div className="grid grid-cols-3 gap-2 p-1.5 rounded-lg bg-[var(--board-bg)] text-[var(--muted)]">
                  <div>رقم الطالب</div><div>الاسم</div><div>الدرجة</div>
                </div>
                <div className="grid grid-cols-3 gap-2 p-1.5 rounded-lg bg-[var(--board-bg)] border border-slate-600/50">
                  <div className="font-mono">101</div><div>أحمد</div><div>90</div>
                </div>
                <div className="grid grid-cols-3 gap-2 p-1.5 rounded-lg bg-[var(--board-bg)] border border-slate-600/50">
                  <div className="font-mono">102</div><div>محمد</div><div>85</div>
                </div>
                <div className="grid grid-cols-3 gap-2 p-1.5 rounded-lg bg-rose-950/35 border border-rose-500/50 text-rose-300">
                  <div className="font-mono">101</div><div>أحمد (مكرر!)</div><div>90</div>
                </div>
              </div>
            </div>

            <div className="p-2.5 rounded-xl bg-purple-950/35 border border-purple-500/40 text-xs font-bold text-purple-200 text-center">
              لو حسبنا عدد الطلاب نحسب أحمد مرتين فتكون النتيجة غير دقيقة ➔ نتحقق ونحذف التكرار غير المقصود!
            </div>
          </div>
        </Place>

        {/* Bottom Critical Rule */}
        <Place x={60} y={498} w={1160} h={162} at={3}>
          <div className="p-4 rounded-2xl bg-[var(--safe-soft)] border-2 border-[var(--safe)]/50 h-full flex items-center justify-between gap-4 shadow-md text-right font-sans" dir="rtl">
            <div className="flex-1">
              <span className="font-black text-sm text-[var(--safe)] block mb-1.5">
                🛡️ سؤال حاسم: هل أي سجلين متشابهين نحذف واحداً منهم فوراً؟
              </span>
              <p className="text-xs text-[var(--text)] font-bold leading-relaxed m-0">
                <span className="text-rose-300 font-black">لأ!</span> ممكن نفس الطالب يشتري نفس المنتج مرتين في يومين مختلفين؛ هنا السجلان متشابهان في بعض البيانات لكنهما يمثلان <span className="text-emerald-300 font-black">عمليتين حقيقيتين مختلفتين</span>. إذن لازم نتأكد أن التكرار غير مقصود قبل الحذف!
              </p>
            </div>
          </div>
        </Place>
      </Scene>
    ),
  },

  // Slide 8: 6. تحويل نوع البيانات وتوحيد الصيغ (Data Type Conversion)
  {
    id: 'type-and-format-conversion',
    title: '٦ · تحويل نوع البيانات وتوحيد الصيغ',
    scene: true,
    notes: (
      <>
        <p><b>تحويل نوع البيانات (Data Type Conversion):</b> تغيير نوع البيانات لتناسب العمليات الحسابية، مثل تحويل النص الرقمي &quot;123&quot; (String) إلى القيمة الرقمية 123 (Number).</p>
        <p><b>توحيد الصيغ وطريقة الكتابة:</b> توحيد أشكال التاريخ (2026/4/1، 01-04-2026، Apr 01 2026 ➔ 2026-04-01) وتوحيد القيم المتطابقة المعنى (ذكر، M، Male).</p>
        <p><b>الفرق المهم:</b> تحويل نوع البيانات ليس هو نفسه توحيد صيغة البيانات.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="تغيير نوع البيانات مثل تحويل نص رقمي إلى رقم، وتوحيد الصيغ أو الترميز مثل توحيد كتابة التاريخ أو القيم الفئوية">
          ٦ · تحويل نوع البيانات وتوحيد الصيغ 🔄
        </Heading>

        {/* Left: Type vs Format SVG */}
        <Place x={60} y={108} w={560} h={375} at={1}>
          <div className="p-3 rounded-2xl bg-[var(--surface-2)] border border-cyan-500/40 h-full flex items-center justify-center shadow-sm">
            <TypeVsFormatSvg size={465} />
          </div>
        </Place>

        {/* Right: 3 Practical Examples */}
        <Place x={640} y={108} w={580} h={375} at={2}>
          <div className="grid grid-rows-3 gap-2.5 h-full text-right font-sans" dir="rtl">
            <div className="p-3.5 rounded-2xl bg-[var(--surface-2)] border border-sky-500/50 flex flex-col justify-between">
              <span className="font-black text-xs text-sky-400">أ. التحويل من نص (String) إلى رقم (Number)</span>
              <p className="text-[11px] text-[var(--text)] font-bold m-0">
                الرقم المكتوب كنص <span className="font-mono text-amber-300">&quot;123&quot;</span> لا يصلح للجمع والحساب إلا بعد تحويله لقيمة رقمية <span className="font-mono text-emerald-300">123</span>.
              </p>
            </div>

            <div className="p-3.5 rounded-2xl bg-[var(--surface-2)] border border-purple-500/50 flex flex-col justify-between">
              <span className="font-black text-xs text-purple-400">ب. توحيد صيغة التاريخ</span>
              <p className="text-[11px] text-[var(--text)] font-bold m-0">
                نفس التاريخ مكتوب بأكثر من شكل (<span className="font-mono">2026/4/1</span> · <span className="font-mono">01-04-2026</span> · <span className="font-mono">Apr 01 2026</span>) ➔ نوحده في صيغة واحدة مثل <span className="font-mono text-cyan-300">2026-04-01</span>.
              </p>
            </div>

            <div className="p-3.5 rounded-2xl bg-[var(--surface-2)] border border-emerald-500/50 flex flex-col justify-between">
              <span className="font-black text-xs text-emerald-400">ج. توحيد طريقة الكتابة</span>
              <p className="text-[11px] text-[var(--text)] font-bold m-0">
                بيانات النوع المكتوبة بأشكال مختلفة (<span className="text-amber-300">ذكر · M · Male</span>) كلها تعبر عن نفس المعنى، فنخليها بصيغة واحدة.
              </p>
            </div>
          </div>
        </Place>

        {/* Bottom Exam Difference Banner */}
        <Place x={60} y={498} w={1160} h={162} at={3}>
          <div className="p-4 rounded-2xl bg-amber-950/20 border-2 border-amber-500/60 h-full flex flex-col justify-between shadow-md text-right font-sans" dir="rtl">
            <span className="font-black text-sm text-amber-400 block">🎯 فرق مهم جداً: تحويل نوع البيانات ≠ توحيد صيغة البيانات!</span>
            <div className="grid grid-cols-2 gap-4 text-xs font-bold">
              <div className="p-2.5 rounded-xl bg-[var(--board-bg)] border border-sky-500/40">
                <span className="text-sky-300 font-black">• تحويل النوع (Type Conversion):</span> تحويل نص رقمي <span className="font-mono">&quot;123&quot;</span> إلى رقم <span className="font-mono">123</span> لإجراء العمليات الحسابية.
              </div>
              <div className="p-2.5 rounded-xl bg-[var(--board-bg)] border border-purple-500/40">
                <span className="text-purple-300 font-black">• توحيد الصيغة (Format Standardization):</span> توحيد التاريخ أو القيم المكتوبة بأكثر من شكل لتصبح بشكل واحد متناسق.
              </div>
            </div>
          </div>
        </Place>
      </Scene>
    ),
  },
];
