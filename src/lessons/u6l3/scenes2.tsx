// Board scenes · Unit 6 · Lesson 3 · Part 2: Multivariate Charts, Overplotting, Data Storytelling, Comprehensive App & Summary
import type { FrameDef } from '../../board/types';
import { Heading, Place, Scene } from '../../sketch/Sketch';
import { DataStorytellingSvg, HeatmapLegendSvg, MosaicTreemapSvg, OverplottingSvg } from './visuals';

export const part2: FrameDef[] = [
  {
    id: 'multivariate-and-overplotting',
    title: 'تصور البيانات متعددة المتغيرات وتداخل النقاط',
    scene: true,
    notes: (
      <>
        <p><b>٤. تصور البيانات متعددة المتغيرات + ٥. مشكلة تداخل النقاط (Overplotting)</b></p>
        <p>نغطي الخريطة الحرارية (Heatmap) ومفتاح الألوان (Legend)، ومخطط المستطيلات (Treemap / Mosaic Plot) والجدولة المتقاطعة (Cross-tabulation)، والفرق بينهما، ثم مشكلة Overplotting في 10,000 نقطة وطرق معالجتها الثلاث.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading>٤ &amp; ٥ · البيانات متعددة المتغيرات ومشكلة تداخل النقاط (Overplotting) 🗺️</Heading>

        {/* Left column: Multivariate (Heatmap + Treemap/Mosaic) */}
        <Place x={45} y={108} w={600} h={592}>
          <div className="grid gap-2 text-right" dir="rtl">
            <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 px-3 py-1.5 text-[12px]">
              <b className="text-amber-300">٤. تصور البيانات متعددة المتغيرات:</b> نحتاجه عند التعامل مع <b>٣ متغيرات أو أكثر</b> (مثال: المدينة، الشهر، ودرجة الحرارة).
            </div>

            <div className="rounded-xl border border-orange-500/40 bg-orange-500/10 p-2.5">
              <div className="font-bold text-orange-300 text-[13px]">
                أولاً: الخريطة الحرارية (Heatmap) <span className="text-[9.5px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>
              </div>
              <p className="text-[11.8px] mt-0.5 leading-relaxed">
                <b>التعريف <span className="text-[9.5px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>:</b> شبكة أو مصفوفة يُستخدم فيها اللون لتمثيل قيمة عند كل خلية، مع مفتاح يوضح معنى الألوان.
              </p>
              <p className="text-[11.5px] mt-0.5">
                <b>مثال:</b> الصفوف = المدن، الأعمدة = الشهور، اللون = درجة الحرارة (غامق = مرتفعة، فاتح = أقل).
              </p>
              <p className="text-[11.5px] mt-0.5 text-sky-200">
                <b>مفتاح الألوان (Legend):</b> الجزء الذي يوضح معنى كل لون والقيمة التي يمثلها؛ بدونه قد يفسّر المستخدم الرسم بشكل خاطئ.
              </p>
              <div className="mt-1"><HeatmapLegendSvg /></div>
            </div>

            <div className="rounded-xl border border-sky-500/40 bg-sky-500/10 p-2.5">
              <div className="font-bold text-sky-300 text-[13px]">
                ثانياً: مخطط المستطيلات (Treemap / Mosaic Plot) <span className="text-[9.5px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>
              </div>
              <p className="text-[11.8px] mt-0.5 leading-relaxed">
                <b>التعريف <span className="text-[9.5px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>:</b> يعرض تكرارات أو نسب توليفات متغيرين فئويين باستخدام مساحات المستطيلات.
                {' '}<b>والجدولة المتقاطعة (Cross-tabulation) <span className="text-[9.5px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>:</b> جدول لعدد الحالات لتوليفات الفئات.
              </p>
              <p className="text-[11.5px] mt-0.5">
                <b>مثال:</b> نوع الطلاب × المادة المفضلة (مساحة المستطيل = التكرار أو النسبة، التقسيمات = الفئات).
              </p>
              <div className="mt-1"><MosaicTreemapSvg /></div>
            </div>
          </div>
        </Place>

        {/* Right column: Comparison + Overplotting */}
        <Place x={665} y={108} w={570} h={592}>
          <div className="grid gap-2.5 text-right" dir="rtl">
            <div className="rounded-xl border border-white/15 bg-black/25 p-2.5">
              <div className="font-bold text-[12.5px] text-purple-300 mb-1">⚖️ الفرق بين الخريطة الحرارية ومخطط المستطيلات</div>
              <table className="w-full text-[11.5px] border-collapse">
                <thead>
                  <tr className="border-b border-white/15 text-amber-300">
                    <th className="py-1 px-2 text-right">الأداة</th>
                    <th className="py-1 px-2 text-right">كيف تعرض البيانات؟</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  <tr>
                    <td className="py-1 px-2 font-bold text-orange-300">الخريطة الحرارية (Heatmap)</td>
                    <td className="py-1 px-2">اللون يمثل قيمة ثالثة داخل شبكة ذات محورين</td>
                  </tr>
                  <tr>
                    <td className="py-1 px-2 font-bold text-sky-300">مخطط المستطيلات (Treemap / Mosaic)</td>
                    <td className="py-1 px-2">مساحة المستطيل تمثل تكرارات أو نسب توليفات متغيرين فئويين</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-3">
              <div className="font-bold text-rose-300 text-[13.5px]">
                🫧 ٥. مشكلة تداخل النقاط (Overplotting) <span className="text-[9.5px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>
              </div>
              <p className="text-[12px] mt-1 leading-relaxed">
                <b>التعريف <span className="text-[9.5px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>:</b> تداخل النقاط بحيث تختفي الكثافة (تظهر غالباً في المخطط المبعثر).
              </p>
              <p className="text-[12px] mt-1">
                <b>مثال:</b> عند رسم بيانات <b>10,000 طالب</b> (ساعات المذاكرة والدرجات) في Scatter Plot، تقع نقاط كثيرة فوق بعضها فتختفي الكثافة ولا نعرف أين تتركز القيم!
              </p>

              <div className="mt-2 rounded-lg bg-black/25 p-2.5 text-[12px]">
                <div className="font-bold text-emerald-300 mb-1">🛠️ ٣ طرق للتعامل مع مشكلة تداخل النقاط:</div>
                <ol className="list-decimal pr-4 space-y-1">
                  <li><b>استخدام الشفافية (Transparency):</b> جعل النقاط شبه شفافة فتبدو المناطق المزدحمة أغمق.</li>
                  <li><b>تجميع النقاط في خلايا:</b> تقسيم المساحة لخلايا وحساب عدد النقاط داخل كل خلية.</li>
                  <li><b>تمثيل الكثافة ثنائي الأبعاد:</b> عرض توزيع الكثافة حسب طبيعة البيانات.</li>
                </ol>
              </div>

              <div className="mt-2 rounded-lg border border-amber-400/40 bg-amber-500/10 p-2 text-[11.5px] text-amber-200">
                <b>⚠️ ملحوظة مهمة:</b> الخريطة الحرارية ليست حلاً تلقائياً لكل مشكلة تداخل؛ نختار أسلوب العرض المناسب للسؤال والبيانات.
              </div>

              <div className="mt-2"><OverplottingSvg /></div>
            </div>
          </div>
        </Place>
      </Scene>
    ),
  },
  {
    id: 'data-storytelling',
    title: 'سرد القصص المستندة إلى البيانات والرسم المضلل',
    scene: true,
    notes: (
      <>
        <p><b>٦. سرد القصص المستندة إلى البيانات (Data Storytelling)</b></p>
        <p>نقدم التعريف الرسمي من كتاب الوزارة، المثال العملي لمتوسط الدرجات (60، 70، 85) مع التحذير من الجزم بالسببية، العناصر الأساسية الـ 5، ثم الرسم البياني المضلل (Misleading Chart).</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading>٦ · سرد القصص المستندة إلى البيانات (Data Storytelling) 📖</Heading>

        <Place x={48} y={108} w={585} h={590}>
          <div className="grid gap-2.5 text-right" dir="rtl">
            <div className="rounded-xl border border-purple-500/40 bg-purple-500/10 p-3">
              <div className="font-bold text-purple-300 text-[13.5px]">
                📖 تعريف سرد قصص البيانات <span className="text-[9.5px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>
              </div>
              <p className="text-[12.2px] mt-1 leading-relaxed">
                <b>التعريف <span className="text-[9.5px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>:</b> تنظيم عرض البيانات حول سؤال أو نتيجة واضحة، مع إبقاء السياق والمعلومات التي يحتاجها القارئ لفهم البيانات وعدم إخفاء ما قد يغير التفسير.
              </p>
              <p className="text-[12px] text-[var(--muted)] mt-1">
                <b>الهدف:</b> توصيل رسالة واضحة وصادقة مبنية على البيانات — مش مجرد أرقام، بل ماذا تقول البيانات ولماذا هي مهمة.
              </p>
            </div>

            <div className="rounded-xl border border-sky-500/40 bg-sky-500/10 p-3">
              <div className="font-bold text-sky-300 text-[13px]">🧪 مثال عملي: متوسط درجات ٣ فصول</div>
              <div className="grid grid-cols-3 gap-2 my-1.5 text-center text-[12px]">
                <div className="rounded-lg bg-black/25 p-1.5">الفصل الأول: <b>60</b></div>
                <div className="rounded-lg bg-black/25 p-1.5">الفصل الثاني: <b>70</b></div>
                <div className="rounded-lg bg-black/25 p-1.5">الفصل الثالث: <b>85</b></div>
              </div>
              <ul className="text-[12px] space-y-1">
                <li><b>الرسالة الأساسية:</b> متوسط درجات الطلاب ارتفع بين الفصول الثلاثة.</li>
                <li><b>العناصر المستخدمة:</b> رسم بالأعمدة + عنوان واضح + أسماء الفصول + مقياس الدرجات + توضيح مصدر البيانات.</li>
                <li><b>الاستنتاج الصحيح:</b> الفصل الثالث حقق أعلى متوسط والأول أقل — <span className="text-rose-300 font-bold">لكن لا نجزم أن طريقة التدريس هي سبب التحسن دون أدلة إضافية!</span></li>
              </ul>
            </div>

            <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3">
              <div className="font-bold text-emerald-300 text-[13px]">
                🧱 العناصر الأساسية الـ ٥ لسرد قصة البيانات <span className="text-[9.5px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>
              </div>
              <ol className="text-[12px] list-decimal pr-4 mt-1 space-y-0.5">
                <li><b>توضيح الرسالة (رسالة واضحة):</b> ماذا نريد أن يفهم القارئ؟</li>
                <li><b>اختيار العناصر المناسبة:</b> مثل اختيار نوع الرسم البياني الأنسب.</li>
                <li><b>توفير المعلومات الداعمة:</b> الأرقام والسياق اللازم للتحقق.</li>
                <li><b>التسميات التوضيحية:</b> أسماء المحاور، الوحدات، ومفتاح الألوان.</li>
                <li><b>السياق والمصدر:</b> من أين جاءت البيانات ومتى جُمعت؟</li>
              </ol>
            </div>
          </div>
        </Place>

        <Place x={650} y={108} w={580} h={590}>
          <div className="grid gap-3 text-right" dir="rtl">
            <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-3.5">
              <div className="font-bold text-rose-300 text-[14px]">
                🚨 الرسم البياني المضلِّل (Misleading Chart) <span className="text-[9.5px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>
              </div>
              <p className="text-[12.5px] mt-1.5 leading-relaxed">
                <b>التعريف <span className="text-[9.5px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>:</b> رسم بياني يشوّه تصميمه النمط الحقيقي.
              </p>
              <div className="mt-2 rounded-lg bg-black/25 p-2.5 text-[12.2px]">
                <div className="font-bold text-amber-300 mb-1">⚠️ خلي بالك — الأمانة في التصور:</div>
                <p>مينفعش نحذف جزء من المحور (مثلاً نبدأ المحور الرأسي من 58 بدل 0) أو نغيّر مقياس الرسم بطريقة تخلي الفرق يبدو أكبر من حقيقته؛ لازم يكون التصور صادقاً ومناسباً للبيانات.</p>
              </div>
            </div>

            <div className="rounded-xl border border-white/15 bg-black/25 p-3">
              <DataStorytellingSvg />
            </div>

            <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-3 text-[12.2px]">
              <div className="font-bold text-amber-300 mb-1">✅ قاعدة ذهبية في التواصل بالبيانات:</div>
              إخفاء السياق أو قص المحاور قد يبيع فكرة خاطئة بسرعة، لكنه يدمّر الثقة في التحليل. الصدق البصري جزء أساسي من سرد قصص البيانات!
            </div>
          </div>
        </Place>
      </Scene>
    ),
  },
  {
    id: 'comprehensive-and-summary',
    title: 'تطبيق شامل وملخص مصطلحات الدرس',
    scene: true,
    notes: (
      <>
        <p><b>٧. تطبيق شامل على الدرس الثالث + ٨. ملخص المصطلحات الـ ٩</b></p>
        <p>تقرير مدير المدرسة عن أداء الطلاب خلال العام عبر جدول الحالات الخمس لاختيار الرسم المناسب، ثم ملخص كامل للمصطلحات التسعة للدرس الثالث.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading>٧ &amp; ٨ · تطبيق شامل (تقرير مدير المدرسة) وملخص الدرس 📋</Heading>

        {/* Left: Comprehensive Application */}
        <Place x={45} y={108} w={590} h={590}>
          <div className="grid gap-2.5 text-right" dir="rtl">
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3">
              <div className="font-bold text-emerald-300 text-[13.5px]">🏫 ٧. تطبيق شامل: تقرير لمدير المدرسة عن أداء الطلاب خلال العام</div>
              <p className="text-[12px] mt-1">نختار لكل سؤال أو نوع بيانات الرسم الأنسب من جدول الحالات الخمس:</p>
              <table className="w-full text-[11.8px] border-collapse mt-2">
                <thead>
                  <tr className="border-b border-white/15 text-amber-300">
                    <th className="py-1.5 px-2 text-right">المطلوب / الحالة</th>
                    <th className="py-1.5 px-2 text-right">الرسم المناسب</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  <tr>
                    <td className="py-1.5 px-2">مقارنة متوسط الدرجات بين الفصول</td>
                    <td className="py-1.5 px-2 font-bold text-sky-300" dir="ltr">Bar Chart</td>
                  </tr>
                  <tr>
                    <td className="py-1.5 px-2">متابعة الدرجات خلال الشهور</td>
                    <td className="py-1.5 px-2 font-bold text-emerald-300" dir="ltr">Line Chart</td>
                  </tr>
                  <tr>
                    <td className="py-1.5 px-2">دراسة العلاقة بين المذاكرة والدرجات</td>
                    <td className="py-1.5 px-2 font-bold text-purple-300" dir="ltr">Scatter Plot</td>
                  </tr>
                  <tr>
                    <td className="py-1.5 px-2">مقارنة قيم الحرارة حسب المدينة والشهر</td>
                    <td className="py-1.5 px-2 font-bold text-orange-300" dir="ltr">Heatmap</td>
                  </tr>
                  <tr>
                    <td className="py-1.5 px-2">تمثيل توليفات متغيرين فئويين بالمساحات</td>
                    <td className="py-1.5 px-2 font-bold text-cyan-300" dir="ltr">Treemap / Mosaic Plot</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="rounded-xl border border-purple-500/40 bg-purple-500/10 p-3 text-[12px]">
              <div className="font-bold text-purple-300 mb-1">📝 الخطوة الأخيرة في التقرير (Data Storytelling):</div>
              بعد اختيار الرسوم المناسبة لكل سؤال، نحوّل النتائج إلى تقرير متكامل لمدير المدرسة يحتوي على: <b>رسالة واضحة</b> + <b>رسوم صادقة غير مضللة</b> + <b>عناوين وتسميات ومفتاح ألوان</b> + <b>سياق ومصادر موثوقة</b>.
            </div>
          </div>
        </Place>

        {/* Right: 9-Term Summary Table */}
        <Place x={655} y={108} w={580} h={590}>
          <div className="rounded-xl border border-white/15 bg-black/25 p-3 text-right" dir="rtl">
            <div className="font-bold text-amber-300 text-[13.5px] mb-2">📚 ٨. ملخص الدرس الثالث — المصطلحات الـ ٩ الأساسية</div>
            <table className="w-full text-[11.5px] border-collapse">
              <thead>
                <tr className="border-b border-white/15 text-sky-300">
                  <th className="py-1 px-2 text-right">المصطلح</th>
                  <th className="py-1 px-2 text-right">المعنى المختصر</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                <tr>
                  <td className="py-1.5 px-2 font-bold text-sky-200" dir="ltr">Data Visualization</td>
                  <td className="py-1.5 px-2">تصور البيانات: تمثيل البيانات كرسوم وأشكال لإدراك سماتها بصرياً</td>
                </tr>
                <tr>
                  <td className="py-1.5 px-2 font-bold text-sky-200" dir="ltr">Bar Chart</td>
                  <td className="py-1.5 px-2">الرسم البياني بالأعمدة: مقارنة القيم بين الفئات المختلفة</td>
                </tr>
                <tr>
                  <td className="py-1.5 px-2 font-bold text-emerald-200" dir="ltr">Line Chart</td>
                  <td className="py-1.5 px-2">الرسم البياني الخطي: عرض التغيّر والاتجاه عبر الزمن</td>
                </tr>
                <tr>
                  <td className="py-1.5 px-2 font-bold text-purple-200" dir="ltr">Scatter Plot</td>
                  <td className="py-1.5 px-2">المخطط المبعثر: إظهار العلاقة بين متغيرين كميين</td>
                </tr>
                <tr>
                  <td className="py-1.5 px-2 font-bold text-orange-200" dir="ltr">Heatmap</td>
                  <td className="py-1.5 px-2">الخريطة الحرارية: شبكة ملونة على محورين تمثل قيمة ثالثة</td>
                </tr>
                <tr>
                  <td className="py-1.5 px-2 font-bold text-cyan-200" dir="ltr">Treemap / Mosaic Plot</td>
                  <td className="py-1.5 px-2">مخطط المستطيلات: مساحات مستطيلة لتكرارات/نسب متغيرين فئويين</td>
                </tr>
                <tr>
                  <td className="py-1.5 px-2 font-bold text-rose-200" dir="ltr">Overplotting</td>
                  <td className="py-1.5 px-2">التراكب الزائد للنقاط: تداخل النقاط بحيث تختفي الكثافة</td>
                </tr>
                <tr>
                  <td className="py-1.5 px-2 font-bold text-amber-200" dir="ltr">Legend</td>
                  <td className="py-1.5 px-2">مفتاح الألوان: يوضح معنى كل لون والقيمة التي يمثلها</td>
                </tr>
                <tr>
                  <td className="py-1.5 px-2 font-bold text-emerald-300" dir="ltr">Data Storytelling</td>
                  <td className="py-1.5 px-2">سرد القصص المستندة للبيانات: هيكلة رسالة البيانات بوضوح وصدق وسياق</td>
                </tr>
              </tbody>
            </table>
          </div>
        </Place>
      </Scene>
    ),
  },
];
