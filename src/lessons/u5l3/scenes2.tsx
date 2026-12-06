// Board scenes · Unit 5 · Lesson 3 · Part 2: API Concept, Components, & JSON
import type { FrameDef } from '../../board/types';
import { Heading, Place, Scene } from '../../sketch/Sketch';
import { ApiFlowPipelineSvg, ApiRestaurantSvg, JsonAnatomySvg, LicenseAttributionSvg } from './visuals';

export const part2: FrameDef[] = [
  // Slide 5: 6. يعني إيه API؟ (المفهوم وتشبيه المطعم ومثال الطقس)
  {
    id: 'api-concept-restaurant',
    title: '٦ · يعني إيه API؟ (تشبيه المطعم)',
    scene: true,
    notes: (
      <>
        <p><b>API (Application Programming Interface — واجهة برمجة التطبيقات):</b> مجموعة من القواعد التي تسمح لبرنامج بطلب بيانات أو وظائف من برنامج أو خدمة أخرى.</p>
        <p><b>تشبيه المطعم:</b> العميل (Client) · النادل (API) · المطبخ (Server) · طلب الأكل (Request) · الأكل الجاهز (Response).</p>
        <p><b>مثال برمجي:</b> تطبيق الطقس يطلب درجة الحرارة في القاهرة من خدمة متخصصة عبر API، فترجع له البيانات ويعرضها للمستخدم.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="Application Programming Interface — وسيط منظم بين البرامج والخدمات">
          ٣ · يعني إيه API؟ (تشبيه المطعم) 🍽️
        </Heading>

        {/* Left: Restaurant Analogy SVG */}
        <Place x={60} y={108} w={560} h={375} at={1}>
          <div className="p-3 rounded-2xl bg-[var(--surface-2)] border border-amber-500/40 h-full flex items-center justify-center shadow-sm">
            <ApiRestaurantSvg size={465} />
          </div>
        </Place>

        {/* Right: Definition + Restaurant Mapping Table */}
        <Place x={640} y={108} w={580} h={375} at={2}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-amber-500/50 h-full flex flex-col justify-between shadow-md text-right font-sans" dir="rtl">
            <div>
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-1.5 mb-2">
                <span className="font-black text-sm text-amber-400">🔌 واجهة برمجة التطبيقات (API)</span>
                <span className="text-[10px] text-[var(--muted)] font-mono">Application Programming Interface</span>
              </div>
              <p className="text-[11px] text-amber-200 font-bold leading-relaxed mb-1.5 p-2 rounded-xl bg-amber-950/35 border border-amber-500/40">
                <span className="text-amber-400 font-black">التعريف <span className="text-[9.5px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>: </span>
                مجموعة قواعد تتيح لبرنامج أن يطلب بيانات أو وظائف من برنامج أو خدمة أخرى.
              </p>
              <p className="text-[11px] text-[var(--text)] font-bold leading-relaxed mb-2">
                يعني بتشتغل كوسيط منظم بين البرامج، زي النادل في المطعم:
              </p>

              <div className="space-y-1 text-xs font-bold text-center">
                <div className="grid grid-cols-2 gap-2 p-1.5 rounded-lg bg-[var(--board-bg)] text-[var(--muted)]">
                  <div>في المطعم</div><div>في عالم البرمجة</div>
                </div>
                {[
                  ['العميل', 'Client'],
                  ['النادل (الوسيط)', 'API'],
                  ['المطبخ', 'Server'],
                  ['طلب الأكل', 'Request'],
                  ['الأكل الجاهز', 'Response'],
                ].map(([rest, prog]) => (
                  <div key={prog} className="grid grid-cols-2 gap-2 p-1.5 rounded-lg bg-[var(--board-bg)] border border-[var(--border)]">
                    <div className="text-[var(--text)]">{rest}</div>
                    <div className="font-mono text-sky-300">{prog}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Place>

        {/* Bottom Programming Example */}
        <Place x={60} y={498} w={1160} h={162} at={3}>
          <div className="p-4 rounded-2xl bg-[var(--safe-soft)] border-2 border-[var(--safe)]/50 h-full flex items-center justify-between gap-4 shadow-md text-right font-sans" dir="rtl">
            <div className="flex-1">
              <span className="font-black text-sm text-[var(--safe)] block mb-1.5">🌤️ مثال برمجي (تطبيق الطقس):</span>
              <p className="text-xs text-[var(--text)] font-bold leading-relaxed m-0">
                تطبيق الطقس على موبايلك مش لازم يمتلك بيانات الطقس بنفسه؛ لما تسأل عن درجة الحرارة في القاهرة، التطبيق يطلبها من خدمة متخصصة عبر <span className="font-mono text-amber-300">API</span>، والخدمة ترجع له البيانات فيعرضها للمستخدم فوراً!
              </p>
            </div>
            <span className="px-3 py-2 rounded-xl bg-[var(--board-bg)] border border-[var(--safe)]/40 text-xs font-mono font-bold text-[var(--safe)] shrink-0">
              Weather App ➔ API ➔ Data
            </span>
          </div>
        </Place>
      </Scene>
    ),
  },

  // Slide 6: 7. مكونات عملية الاتصال بالـ API (Client, Endpoint, Server, Request, Response)
  {
    id: 'api-components',
    title: '٧ · مكونات عملية الاتصال بالـ API',
    scene: true,
    notes: (
      <>
        <p><b>مكونات عملية الاتصال بالـ API:</b></p>
        <ul>
          <li><b>العميل (Client):</b> البرنامج الذي يطلب البيانات (تطبيق الطقس).</li>
          <li><b>نقطة النهاية (Endpoint):</b> عنوان أو مسار محدد داخل الـ API يستقبل نوعاً معيناً من الطلبات (مثل https://api.example.com/weather).</li>
          <li><b>الخادم (Server):</b> النظام الذي يستقبل الطلب ويعالجه ثم يرجع الاستجابة.</li>
          <li><b>الطلب (Request):</b> الرسالة التي يرسلها العميل للخادم (هات درجة الحرارة في القاهرة).</li>
          <li><b>الاستجابة (Response):</b> النتيجة التي يرجعها الخادم (بيانات مطلوبة، رسالة خطأ، أو حالة الطلب).</li>
        </ul>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="Client · Endpoint · Server · Request · Response — كيف تتكامل أثناء الطلب؟">
          ٤ · مكونات عملية الاتصال بالـ API 📡
        </Heading>

        {/* Left: API Flow SVG */}
        <Place x={60} y={108} w={540} h={452} at={1}>
          <div className="p-3 rounded-2xl bg-[var(--surface-2)] border border-indigo-500/40 h-full flex items-center justify-center shadow-sm">
            <ApiFlowPipelineSvg size={445} />
          </div>
        </Place>

        {/* Right: 5 Components Cards */}
        <Place x={620} y={108} w={600} h={552} at={2}>
          <div className="grid grid-rows-5 gap-2.5 h-full text-right font-sans" dir="rtl">
            {[
              {
                t: 'أولاً: العميل (Client)',
                d: 'البرنامج الذي يطلب البيانات (مثال: تطبيق الطقس على الموبايل).',
                c: 'border-sky-500/50 text-sky-400',
              },
              {
                t: 'ثانياً: نقطة النهاية (Endpoint)',
                d: 'عنوان أو مسار محدد في API يستقبل نوعًا معينًا من الطلبات (عنوان URL الذي يُرسل إليه الطلب)، مثل: https://api.example.com/weather.',
                c: 'border-amber-500/50 text-amber-400',
              },
              {
                t: 'ثالثاً: الخادم (Server)',
                d: 'النظام الذي يستقبل الطلب ويعالجه ثم يرجع الاستجابة (خدمة الطقس التي عندها البيانات).',
                c: 'border-emerald-500/50 text-emerald-400',
              },
              {
                t: 'رابعاً: الطلب (Request)',
                d: 'الرسالة التي يبعثها العميل للخادم لطلب بيانات أو وظيفة معينة (مثال: هات درجة الحرارة في القاهرة).',
                c: 'border-indigo-500/50 text-indigo-400',
              },
              {
                t: 'خامساً: الاستجابة (Response)',
                d: 'النتيجة التي يرجعها الخادم للعميل، وقد تكون: بيانات مطلوبة · رسالة خطأ · معلومات عن حالة الطلب.',
                c: 'border-purple-500/50 text-purple-400',
              },
            ].map((item) => (
              <div key={item.t} className={`p-3 rounded-2xl bg-[var(--surface-2)] border ${item.c.split(' ')[0]} flex flex-col justify-center`}>
                <span className={`font-black text-xs ${item.c.split(' ')[1]} block mb-0.5`}>{item.t}</span>
                <p className="text-[11px] text-[var(--text)] font-bold m-0 leading-snug">{item.d}</p>
              </div>
            ))}
          </div>
        </Place>

        {/* Bottom Left Tip */}
        <Place x={60} y={572} w={540} h={88} at={3}>
          <div className="p-3 rounded-2xl bg-[var(--board-bg)] border border-[var(--border)] h-full flex items-center justify-center text-xs font-bold text-indigo-300 text-center" dir="rtl">
            العميل يبعث Request إلى الـ Endpoint ➔ الخادم يعالج ويرد بـ Response!
          </div>
        </Place>
      </Scene>
    ),
  },

  // Slide 7: 8. يعني إيه JSON؟
  {
    id: 'json-format',
    title: '٨ · صيغة JSON لتمثيل البيانات المهيكلة',
    scene: true,
    notes: (
      <>
        <p><b>JSON (JavaScript Object Notation):</b> صيغة شائعة لتمثيل البيانات المهيكلة في صورة أزواج من الاسم والقيمة (Key-Value)، ويمكن أن تستخدم كائنات ومصفوفات.</p>
        <p><b>مثال:</b> {"{ \"city\": \"Cairo\", \"temperature\": 25, \"weather\": \"Sunny\" }"}</p>
        <p><b>تنبيه:</b> JSON صيغة شائعة، لكنها ليست الصيغة الوحيدة التي تستخدمها واجهات برمجة التطبيقات.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="JavaScript Object Notation — صيغة شائعة لتمثيل البيانات في صورة أزواج (الاسم والقيمة)">
          ٥ · يعني إيه JSON؟ 📦
        </Heading>

        {/* Left: JSON Anatomy SVG */}
        <Place x={60} y={108} w={560} h={375} at={1}>
          <div className="p-3 rounded-2xl bg-[var(--surface-2)] border border-cyan-500/40 h-full flex items-center justify-center shadow-sm">
            <JsonAnatomySvg size={465} />
          </div>
        </Place>

        {/* Right: JSON Breakdown */}
        <Place x={640} y={108} w={580} h={375} at={2}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-cyan-500/50 h-full flex flex-col justify-between shadow-md text-right font-sans" dir="rtl">
            <div>
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-2 mb-2.5">
                <span className="font-black text-sm text-cyan-400">📦 تعريف JSON</span>
                <span className="text-[10px] text-[var(--muted)] font-mono">JavaScript Object Notation</span>
              </div>
              <p className="text-[11px] text-cyan-200 font-bold leading-relaxed mb-2 p-2 rounded-xl bg-cyan-950/35 border border-cyan-500/40">
                <span className="text-cyan-400 font-black">التعريف <span className="text-[9.5px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>: </span>
                صيغة نصية شائعة لتمثيل البيانات المهيكلة باستخدام كائنات ومصفوفات وقيم مختلفة (بيانات الاسم/القيمة).
              </p>
              <p className="text-[11px] text-[var(--text)] font-bold leading-relaxed mb-2">
                يعني طريقة منظمة بنكتب بيها البيانات في أزواج من الاسم والقيمة علشان البرنامج يقرأها بسهولة:
              </p>

              <div className="space-y-1.5 text-xs font-bold">
                <div className="p-2 rounded-xl bg-[var(--board-bg)] border border-sky-500/30 flex items-center justify-between">
                  <span className="font-mono text-sky-300">&quot;city&quot;: &quot;Cairo&quot;</span>
                  <span className="text-[var(--text)]">اسم الخاصية (city) ➔ القيمة (Cairo)</span>
                </div>
                <div className="p-2 rounded-xl bg-[var(--board-bg)] border border-amber-500/30 flex items-center justify-between">
                  <span className="font-mono text-amber-300">&quot;temperature&quot;: 25</span>
                  <span className="text-[var(--text)]">اسم الخاصية (temperature) ➔ القيمة (25)</span>
                </div>
                <div className="p-2 rounded-xl bg-[var(--board-bg)] border border-emerald-500/30 flex items-center justify-between">
                  <span className="font-mono text-emerald-300">&quot;weather&quot;: &quot;Sunny&quot;</span>
                  <span className="text-[var(--text)]">حالة الطقس (weather) ➔ القيمة (Sunny)</span>
                </div>
              </div>
            </div>
          </div>
        </Place>

        {/* Bottom Warning Banner */}
        <Place x={60} y={498} w={1160} h={162} at={3}>
          <div className="p-4 rounded-2xl bg-amber-950/25 border-2 border-amber-500/60 h-full flex items-center justify-between gap-4 shadow-md text-right font-sans" dir="rtl">
            <div className="flex-1">
              <span className="font-black text-sm text-amber-400 block mb-1.5">⚠️ خلي بالك:</span>
              <p className="text-sm text-[var(--text)] font-bold m-0 leading-relaxed">
                الخادم يرجع بيانات منظمة بصيغة <span className="font-mono text-cyan-300">JSON</span> ليقرأها البرنامج ويتعامل معها بسهولة؛ لكنها <span className="text-rose-300 underline">ليست الصيغة الوحيدة</span> التي يمكن أن تستخدمها واجهات برمجة التطبيقات!
              </p>
            </div>
            <span className="px-3 py-2 rounded-xl bg-[var(--board-bg)] border border-amber-500/40 text-xs font-mono font-bold text-amber-300 shrink-0">
              Key : Value Pairs
            </span>
          </div>
        </Place>
      </Scene>
    ),
  },

  // Slide 8: 9. الترخيص (License) والإشارة إلى المصدر (Attribution)
  {
    id: 'license-and-attribution',
    title: '٩ · الترخيص (License) والإشارة إلى المصدر (Attribution)',
    scene: true,
    notes: (
      <>
        <p><b>الترخيص (License):</b> مجموعة شروط تحدد المسموح وغير المسموح عند استخدام البيانات (حتى لو كانت مجانية ومتاحة وعبر API).</p>
        <p><b>الإشارة إلى المصدر (Attribution):</b> توضيح من أين جاءت البيانات بذكر: اسم الجهة الناشرة، اسم مجموعة البيانات، الإصدار أو تاريخ التحديث/الحصول، ورابط المصدر URL.</p>
        <p><b>الأهمية:</b> احترام الحقوق وشروط الترخيص، مساعدة الآخرين على الوصول للبيانات الأصلية، وتمكينهم من مراجعة المعلومات والتحقق من التحليل.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="الترخيص (License) · الإشارة إلى المصدر (Attribution) · وتقييم الجودة بجانب ذكر المصدر">
          ٦ · شروط الاستخدام: الترخيص والإشارة إلى المصدر 📜
        </Heading>

        {/* Left: License & Attribution SVG */}
        <Place x={60} y={108} w={540} h={375} at={1}>
          <div className="p-3 rounded-2xl bg-[var(--surface-2)] border border-amber-500/40 h-full flex items-center justify-center shadow-sm">
            <LicenseAttributionSvg size={450} />
          </div>
        </Place>

        {/* Right: License, Attribution, & Why It Matters */}
        <Place x={620} y={108} w={600} h={375} at={2}>
          <div className="grid grid-rows-2 gap-3 h-full text-right font-sans" dir="rtl">
            <div className="p-3.5 rounded-2xl bg-[var(--surface-2)] border-2 border-amber-500/50 flex flex-col justify-between shadow-md">
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-1">
                <span className="font-black text-xs text-amber-400">📜 الترخيص (License)</span>
                <span className="text-[10px] text-[var(--muted)] font-mono">Permissions &amp; Rules</span>
              </div>
              <p className="text-[10.5px] text-amber-200 font-bold m-0 leading-relaxed">
                <span className="text-amber-400 font-black">التعريف <span className="text-[9.5px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>: </span>
                القواعد المحددة لكل مجموعة بيانات التي تحدد ما يُسمح به عند الوصول إليها وإعادة استخدامها وإعادة توزيعها (حتى لو كانت مجانية وعبر API).
              </p>
              <div className="text-[11px] text-amber-200 font-bold">
                مثال: جهة سمحت بإعادة الاستخدام لكن طلبت الإشارة إليها كمصدر ➔ لازم نذكر المصدر!
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-[var(--surface-2)] border-2 border-sky-500/50 flex flex-col justify-between shadow-md">
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-1">
                <span className="font-black text-xs text-sky-400">🔖 الإشارة إلى المصدر (الإسناد / Attribution)</span>
                <span className="text-[10px] text-[var(--muted)] font-mono">3 Reasons</span>
              </div>
              <p className="text-[10.5px] text-sky-200 font-bold m-0 leading-snug">
                <span className="text-sky-400 font-black">التعريف <span className="text-[9.5px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>: </span>
                توضيح مصدر البيانات وذكر معلوماته بالطريقة المطلوبة (الجهة الناشرة، اسم مجموعة البيانات، الإصدار أو تاريخ التحديث/الحصول، ورابط المصدر URL).
              </p>
              <div className="space-y-1 text-[11px] font-bold text-[var(--text)]">
                <div>1. احترام حقوق الجهة الناشرة وشروط الترخيص.</div>
                <div>2. مساعدة الآخرين على الوصول للبيانات الأصلية.</div>
                <div>3. تمكين الآخرين من مراجعة المعلومات والتحقق من التحليل.</div>
              </div>
            </div>
          </div>
        </Place>

        {/* Bottom Critical Note */}
        <Place x={60} y={498} w={1160} h={162} at={3}>
          <div className="p-4 rounded-2xl bg-rose-950/25 border-2 border-rose-500/60 h-full flex items-center justify-between gap-4 shadow-md text-right font-sans" dir="rtl">
            <div className="flex-1">
              <span className="font-black text-sm text-rose-400 block mb-1.5">⚠️ معلومة مهمة جداً:</span>
              <p className="text-sm text-[var(--text)] font-bold m-0 leading-relaxed">
                ذكر المصدر وحده <span className="text-rose-300 underline">ليس دليلاً كافياً</span> على أن البيانات صحيحة؛ لا بد أن نقيم <span className="text-emerald-300">جودة البيانات وطريقة جمعها</span> أيضاً!
              </p>
            </div>
            <span className="px-3 py-2 rounded-xl bg-[var(--board-bg)] border border-rose-500/40 text-xs font-mono font-bold text-rose-300 shrink-0">
              Attribution + Quality Check
            </span>
          </div>
        </Place>
      </Scene>
    ),
  },

  // Slide 9: 10. تطبيق شامل على الدرس الثالث + 11. ملخص المصطلحات الـ 13
  {
    id: 'lesson-case-and-summary',
    title: '١٠ و ١١ · تطبيق شامل وملخص الدرس الثالث',
    scene: true,
    notes: (
      <>
        <p><b>تطبيق شامل:</b> بناء تطبيق يعرض عدد السكان ومعدل التعليم والناتج المحلي الإجمالي لدول العالم عبر 9 خطوات من تحديد البيانات والمنصة (World Bank / UN Data) حتى الـ API و JSON والترخيص.</p>
        <p><b>ملخص المصطلحات الـ 13:</b> Open Data, World Bank Open Data, UN Data, Kaggle, API, Client, Server, Endpoint, Request, Response, JSON, License, Attribution.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="تطبيق عملي: بناء تطبيق معلومات دول العالم في 9 خطوات · وملخص الـ 13 مصطلحاً">
          ٧ · تطبيق شامل وملخص الدرس الثالث 🏁
        </Heading>

        {/* Left: 9-Step World App Case Study */}
        <Place x={60} y={108} w={560} h={552} at={1}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-emerald-500/50 h-full flex flex-col justify-between shadow-md text-right font-sans" dir="rtl">
            <div>
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-2 mb-2">
                <span className="font-black text-sm text-emerald-400">🌍 تطبيق شامل: تطبيق معلومات دول العالم</span>
                <span className="text-[10px] text-[var(--muted)] font-mono">9 Steps</span>
              </div>
              <p className="text-[11px] text-amber-300 font-bold mb-2">
                المطلوب عرض: عدد السكان · معدل التعليم · الناتج المحلي الإجمالي:
              </p>

              <div className="space-y-1 text-[11px] font-bold text-[var(--text)]">
                {[
                  '1. نحدد البيانات المطلوبة.',
                  '2. نبحث عن مصدر مناسب، مثل World Bank Open Data أو UN Data.',
                  '3. نراجع جودة المصدر وحداثة البيانات.',
                  '4. نحدد طريقة الوصول: تنزيل مباشر أو API.',
                  '5. لو استخدمنا API: العميل يرسل طلباً إلى Endpoint.',
                  '6. الخادم يعالج الطلب ويرجع Response.',
                  '7. قد تكون البيانات بصيغة JSON.',
                  '8. نستخدم البيانات في التطبيق.',
                  '9. نلتزم بشروط الاستخدام ونذكر المصدر.',
                ].map((step) => (
                  <div key={step} className="p-1.5 rounded-lg bg-[var(--board-bg)] border border-emerald-500/25">
                    {step}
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
              <span className="font-black text-sm text-[var(--primary)]">📋 ملخص مصطلحات الدرس الثالث</span>
              <span className="text-[10px] text-[var(--muted)] font-mono">13 Key Terms</span>
            </div>

            <div className="space-y-1 text-[10.5px] font-bold">
              {[
                ['Open Data', 'البيانات المفتوحة'],
                ['World Bank Open Data', 'بيانات البنك الدولي'],
                ['UN Data', 'إحصائيات الأمم المتحدة'],
                ['Kaggle', 'منصة مجموعات البيانات والمسابقات'],
                ['API', 'واجهة برمجة التطبيقات'],
                ['Client', 'البرنامج الذي يطلب البيانات'],
                ['Server', 'الخادم الذي يعالج الطلب'],
                ['Endpoint', 'نقطة استقبال الطلب'],
                ['Request', 'الطلب'],
                ['Response', 'الاستجابة'],
                ['JSON', 'صيغة لتمثيل البيانات المهيكلة'],
                ['License', 'شروط وترخيص الاستخدام'],
                ['Attribution', 'الإشارة إلى المصدر'],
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
