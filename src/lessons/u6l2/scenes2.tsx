// Board scenes · Unit 6 · Lesson 2 · Part 2: Evaluation Metrics, Correlation vs Causation, & Summary
import type { FrameDef } from '../../board/types';
import { Heading, Place, Scene } from '../../sketch/Sketch';
import { CorrelationCausationSvg, EvalMetricsSvg } from './visuals';

export const part2: FrameDef[] = [
  // Slide 6: 7. مؤشرات تقييم نموذج الانحدار (R², RMSE, MAE)
  {
    id: 'evaluation-metrics',
    title: '٧ · مؤشرات تقييم نموذج الانحدار (R² و RMSE و MAE)',
    scene: true,
    notes: (
      <>
        <p><b>R² (معامل التحديد):</b> يوضح مدى قدرة النموذج على تفسير التباين (مثلاً 0.80 = 80%). حتى R² = 0.95 لا تكفي وحدها دون فحص الأخطاء وصلاحية النموذج.</p>
        <p><b>RMSE:</b> الجذر التربيعي لمتوسط مربعات الأخطاء، يعطي وزناً أكبر للأخطاء الكبيرة؛ الأصغر أفضل عند المقارنة على نفس البيانات وبنفس الوحدة.</p>
        <p><b>MAE:</b> متوسط القيم المطلقة للفروق (مثال: أحمد |90-88|=2، محمد |80-75|=5، علي |70-72|=2 ➔ MAE = (2+5+2)/3 = 3). الأصغر أفضل.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="معامل التحديد R² · الجذر التربيعي لمتوسط مربعات الأخطاء RMSE · متوسط الخطأ المطلق MAE">
          ٤ · مؤشرات تقييم نموذج الانحدار 📊
        </Heading>

        {/* Left: 3 Metrics SVG */}
        <Place x={60} y={108} w={540} h={375} at={1}>
          <div className="p-3 rounded-2xl bg-[var(--surface-2)] border border-purple-500/40 h-full flex items-center justify-center shadow-sm">
            <EvalMetricsSvg size={450} />
          </div>
        </Place>

        {/* Right: Detailed Breakdown + MAE Calculation */}
        <Place x={620} y={108} w={600} h={375} at={2}>
          <div className="grid grid-rows-3 gap-2.5 h-full text-right font-sans" dir="rtl">
            {/* R2 */}
            <div className="p-3 rounded-2xl bg-[var(--surface-2)] border border-emerald-500/50 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="font-black text-xs text-emerald-400">1. معامل التحديد (R²)</span>
                <span className="font-mono text-xs text-emerald-300 font-bold">مثال: R² = 0.80 (80%)</span>
              </div>
              <p className="text-[11px] text-[var(--text)] font-bold m-0">
                <span className="text-emerald-400 font-black">التعريف <span className="text-[9.5px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>: </span>مؤشر يوضح مقدار التباين الذي يفسره النموذج مقارنة بنموذج مرجعي، ويُعرض عادةً بين 0 و1. <span className="text-rose-300">تنبيه:</span> حتى <span className="font-mono">R² = 0.95</span> لا يكفي وحده دون فحص الأخطاء وصلاحية النموذج!
              </p>
            </div>

            {/* RMSE */}
            <div className="p-3 rounded-2xl bg-[var(--surface-2)] border border-sky-500/50 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="font-black text-xs text-sky-400">2. RMSE (Root Mean Squared Error)</span>
                <span className="text-[10px] text-[var(--muted)] font-bold">الأصغر أفضل</span>
              </div>
              <p className="text-[11px] text-[var(--text)] font-bold m-0">
                <span className="text-sky-400 font-black">التعريف <span className="text-[9.5px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>: </span>الجذر التربيعي لمتوسط مربعات الفروق بين القيم المتوقعة والفعلية (يعطي <span className="text-amber-300">وزناً أكبر للأخطاء الكبيرة</span>). الأصغر أفضل على نفس البيانات وبنفس الوحدة.
              </p>
            </div>

            {/* MAE */}
            <div className="p-3 rounded-2xl bg-[var(--surface-2)] border border-amber-500/50 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="font-black text-xs text-amber-400">3. MAE (Mean Absolute Error)</span>
                <span className="font-mono text-xs text-amber-300 font-bold" dir="ltr">(2+5+2)/3 = 3</span>
              </div>
              <p className="text-[11px] text-[var(--text)] font-bold m-0">
                <span className="text-amber-400 font-black">التعريف <span className="text-[9.5px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>: </span>متوسط القيم المطلقة للفروق بين القيم المتوقعة والفعلية (أقل تأثراً بالقيم المتطرفة). مثال: <span className="text-emerald-300">MAE = (2+5+2)/3 = 3 درجات</span>.
              </p>
            </div>
          </div>
        </Place>

        {/* Bottom Reminder */}
        <Place x={60} y={498} w={1160} h={162} at={3}>
          <div className="p-4 rounded-2xl bg-[var(--safe-soft)] border-2 border-[var(--safe)]/50 h-full flex items-center justify-between text-right font-sans" dir="rtl">
            <span className="text-sm font-bold text-[var(--text)] leading-relaxed">
              🎯 <span className="text-[var(--safe)] font-black">خلاصة التقييم:</span> لا نكتفي برقم <span className="font-mono">R²</span> وحده؛ نقارن <span className="font-mono text-sky-300">RMSE</span> و <span className="font-mono text-amber-300">MAE</span> (الأصغر أفضل في نفس الظروف والوحدة) ونراجع صلاحية النموذج للغرض المطلوب.
            </span>
          </div>
        </Place>
      </Scene>
    ),
  },

  // Slide 7: 8. الارتباط والسببية (Correlation vs Causation)
  {
    id: 'correlation-vs-causation',
    title: '٨ · الارتباط والسببية (Correlation vs Causation)',
    scene: true,
    notes: (
      <>
        <p><b>الارتباط (Correlation):</b> وجود علاقة أو نمط مشترك بين متغيرين (مثل زيادة مبيعات الآيس كريم وحوادث السباحة معاً).</p>
        <p><b>السببية (Causation):</b> تغير عامل معين يؤدي إلى حدوث تغير في عامل آخر (ارتفاع حرارة الصيف هو العامل الثالث المشترك).</p>
        <p><b>شروط ادعاء السببية:</b> السبب يسبق النتيجة زمنياً، استبعاد تأثير العوامل الأخرى، وجود إطار نظري أو أدلة داعمة، وتصميم دراسة مناسب لإثبات التأثير.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="وجود ارتباط لا يعني بالضرورة وجود علاقة سببية — انتبه للعامل الثالث المشترك!">
          ٥ · الارتباط والسببية (Correlation vs Causation) ☀️
        </Heading>

        {/* Left: Correlation vs Causation SVG */}
        <Place x={60} y={108} w={560} h={375} at={1}>
          <div className="p-3 rounded-2xl bg-[var(--surface-2)] border border-rose-500/40 h-full flex items-center justify-center shadow-sm">
            <CorrelationCausationSvg size={465} />
          </div>
        </Place>

        {/* Right: Correlation vs Causation + 4 Requirements for Causation */}
        <Place x={640} y={108} w={580} h={375} at={2}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-rose-500/50 h-full flex flex-col justify-between shadow-md text-right font-sans" dir="rtl">
            <div className="space-y-2.5 text-xs font-bold">
              <div className="p-2.5 rounded-xl bg-sky-950/30 border border-sky-500/40">
                <span className="text-sky-400 font-black block mb-0.5">🔗 الارتباط (Correlation):</span>
                <span className="text-[var(--text)]">وجود علاقة أو نمط مشترك بين متغيرين (مبيعات الآيس كريم وحوادث السباحة تزيدان معاً بسبب <b>العامل المربك</b> — سبب ثالث خفي وهو ارتفاع الحرارة).</span>
              </div>

              <div className="p-2.5 rounded-xl bg-emerald-950/30 border border-emerald-500/40">
                <span className="text-emerald-400 font-black block mb-0.5">⚡ السببية (Causation):</span>
                <span className="text-[var(--text)]">تغير عامل معين يؤدي إلى حدوث تغير في عامل آخر.</span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-[var(--board-bg)] border border-amber-500/40">
              <span className="font-black text-xs text-amber-400 block mb-1.5">🔍 علشان ندّعي وجود سببية، نحتاج أدلة إضافية:</span>
              <div className="grid grid-cols-2 gap-1.5 text-[11px] font-bold text-[var(--text)]">
                <div>1. السبب يسبق النتيجة زمنياً.</div>
                <div>2. استبعاد تأثير العوامل الأخرى.</div>
                <div>3. وجود إطار نظري أو أدلة داعمة.</div>
                <div>4. تصميم دراسة مناسب لإثبات التأثير.</div>
              </div>
            </div>
          </div>
        </Place>

        {/* Bottom Golden Rule */}
        <Place x={60} y={498} w={1160} h={162} at={3}>
          <div className="p-4 rounded-2xl bg-rose-950/25 border-2 border-rose-500/60 h-full flex items-center justify-between gap-4 shadow-md text-right font-sans" dir="rtl">
            <div className="flex-1">
              <span className="font-black text-sm text-rose-400 block mb-1">🚨 قاعدة أساسية:</span>
              <p className="text-base text-[var(--text)] font-black m-0">
                وجود ارتباط (Correlation) لا يعني بالضرورة وجود علاقة سببية (Causation)!
              </p>
            </div>
            <span className="px-3 py-2 rounded-xl bg-[var(--board-bg)] border border-rose-500/40 text-xs font-mono font-bold text-rose-300 shrink-0">
              Correlation ≠ Causation
            </span>
          </div>
        </Place>
      </Scene>
    ),
  },

  // Slide 8: 9. تطبيق شامل (مقصف المدرسة) + 10. ملخص المصطلحات الـ 13
  {
    id: 'canteen-case-summary',
    title: '٩ و ١٠ · تطبيق مقصف المدرسة وملخص الدرس الثاني',
    scene: true,
    notes: (
      <>
        <p><b>تطبيق شامل (مقصف المدرسة):</b> توقع مبيعات المشروبات الباردة (استجابة) باستخدام الحرارة وعدد الطلاب ويوم الامتحان (تفسيرية)، بمقارنة البسيط والمتعدد وحساب التوقعات والمتبقيات وR² وRMSE وMAE دون استنتاج السببية لمجرد الارتباط.</p>
        <p><b>ملخص 13 مصطلحاً:</b> Regression Analysis, Response/Explanatory Variable, Simple/Multiple Regression, Regression Line, Least Squares, Residual, R², RMSE, MAE, Correlation, Causation.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="تطبيق عملي على مقصف المدرسة · وجدول ملخص الـ 13 مصطلحاً">
          ٦ · تطبيق شامل وملخص الدرس الثاني 🏁
        </Heading>

        {/* Left: School Canteen Case Study */}
        <Place x={60} y={108} w={560} h={552} at={1}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-amber-500/50 h-full flex flex-col justify-between shadow-md text-right font-sans" dir="rtl">
            <div>
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-1.5 mb-2">
                <span className="font-black text-sm text-amber-400">🥤 تطبيق شامل: مقصف المدرسة (توقع مبيعات المشروبات)</span>
                <span className="text-[10px] text-[var(--muted)] font-mono">Case Study</span>
              </div>

              <div className="p-2.5 rounded-xl bg-[var(--board-bg)] border border-sky-500/30 text-xs font-bold mb-2.5 space-y-1">
                <div>• <span className="text-emerald-300">متغير الاستجابة:</span> عدد المشروبات المباعة.</div>
                <div>• <span className="text-sky-300">المتغيرات التفسيرية:</span> درجة الحرارة، عدد الطلاب الحاضرين، هل اليوم يوم امتحان؟</div>
                <div className="text-[var(--muted)]">نبدأ بانحدار بسيط (الحرارة وحدها) ثم نقارن نموذجاً متعدداً بعوامل أخرى.</div>
              </div>

              <span className="font-black text-xs text-emerald-400 block mb-1.5">بعد بناء النموذج ننفذ 6 خطوات:</span>
              <div className="grid grid-cols-2 gap-1.5 text-[11px] font-bold text-[var(--text)]">
                <div className="p-2 rounded-lg bg-[var(--board-bg)] border border-emerald-500/25">1. نحسب التوقعات.</div>
                <div className="p-2 rounded-lg bg-[var(--board-bg)] border border-emerald-500/25">2. نحسب المتبقيات.</div>
                <div className="p-2 rounded-lg bg-[var(--board-bg)] border border-emerald-500/25">3. نراجع R².</div>
                <div className="p-2 rounded-lg bg-[var(--board-bg)] border border-emerald-500/25">4. نراجع RMSE و MAE.</div>
                <div className="p-2 rounded-lg bg-[var(--board-bg)] border border-emerald-500/25">5. نتحقق أنه مناسب للغرض.</div>
                <div className="p-2 rounded-lg bg-rose-950/35 border border-rose-500/40 text-rose-200">6. لا نستنتج السببية لمجرد ارتباط!</div>
              </div>
            </div>
          </div>
        </Place>

        {/* Right: 13-Term Summary Table */}
        <Place x={640} y={108} w={580} h={552} at={2}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-[var(--border)] h-full flex flex-col justify-between shadow-md text-right font-sans" dir="rtl">
            <div className="flex items-center justify-between border-b border-[var(--border)] pb-1.5 mb-1">
              <span className="font-black text-sm text-[var(--primary)]">📋 ملخص مصطلحات الدرس الثاني</span>
              <span className="text-[10px] text-[var(--muted)] font-mono">13 Key Terms</span>
            </div>

            <div className="space-y-1 text-[10.5px] font-bold">
              {[
                ['Regression Analysis', 'تحليل الانحدار'],
                ['Response Variable', 'متغير الاستجابة'],
                ['Explanatory Variable', 'المتغير التفسيري'],
                ['Simple Regression', 'الانحدار البسيط'],
                ['Multiple Regression', 'الانحدار المتعدد'],
                ['Regression Line', 'خط الانحدار'],
                ['Least Squares', 'المربعات الصغرى'],
                ['Residual', 'المتبقي'],
                ['R²', 'معامل التحديد'],
                ['RMSE', 'الجذر التربيعي لمتوسط مربعات الأخطاء'],
                ['MAE', 'متوسط الخطأ المطلق'],
                ['Correlation', 'الارتباط'],
                ['Causation', 'السببية'],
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
