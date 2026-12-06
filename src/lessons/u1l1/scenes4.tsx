// Board scenes · Unit 1 · Lesson 1 · Part 4: Social Transformations & Emerging Technologies
import type { FrameDef } from '../../board/types';
import { Heading, Place, Scene } from '../../sketch/Sketch';
import {
  ArVsVrSvg,
  BitVsQubitSvg,
  EdgeVsCloudCarSvg,
  SocialChangesWheelSvg,
} from './visuals';

export const part4: FrameDef[] = [
  // Slide: التغيرات الاجتماعية الخمسة الناتجة عن تكنولوجيا المعلومات
  {
    id: 'social-transformations-5',
    title: 'التغيرات الاجتماعية الخمسة الناتجة عن تكنولوجيا المعلومات',
    scene: true,
    notes: (
      <>
        <p><b>التغيرات الاجتماعية الناتجة عن تكنولوجيا المعلومات:</b></p>
        <p>التحول الاجتماعي يعني أن التكنولوجيا لم تغير الأجهزة فقط، وإنما غيرت طريقة حياة الناس وتعاملهم مع بعضهم ومع الخدمات والعمل والتعليم والتجارة عبر 5 مجالات رئيسية:</p>
        <ol>
          <li><b>شبكات التواصل الاجتماعي (SNS):</b> التواصل + نشر المحتوى + مشاركة المعلومات بسرعة.</li>
          <li><b>التجارة الإلكترونية (E-commerce):</b> بيع السلع والخدمات وشراؤها عبر الإنترنت.</li>
          <li><b>العمل عن بُعد (Remote Work):</b> أداء المهام من المنزل أو موقع بعيد عبر الإنترنت.</li>
          <li><b>التعلم عبر الإنترنت (Online Learning):</b> تقديم الدروس والمواد التعليمية عبر الإنترنت.</li>
          <li><b>الدفع غير النقدي (Cashless Payment):</b> الدفع بالبطاقات المصرفية وتطبيقات الهاتف ورموز QR.</li>
        </ol>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="التكنولوجيا غيّرت طريقة حياة الناس وتعاملهم مع الخدمات والعمل والتعليم والتجارة">
          التغيرات الاجتماعية الخمسة الناتجة عن تكنولوجيا المعلومات 🌍
        </Heading>

        {/* Left: Social Transformations Hub SVG */}
        <Place x={60} y={108} w={400} h={345} at={1}>
          <div className="p-2.5 rounded-2xl bg-[var(--surface-2)] border border-emerald-500/40 h-full flex items-center justify-center shadow-sm">
            <SocialChangesWheelSvg size={360} />
          </div>
        </Place>

        {/* Right: Top 3 Transformations */}
        <Place x={480} y={108} w={740} h={345} at={2}>
          <div className="grid grid-rows-3 gap-2.5 h-full text-right font-sans" dir="rtl">
            {/* 1. SNS */}
            <div className="p-3 rounded-2xl bg-[var(--surface-2)] border border-indigo-500/50 flex items-center justify-between gap-3 shadow-sm">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="text-lg">💬</span>
                  <span className="font-black text-xs text-indigo-300">1. شبكات التواصل الاجتماعي (SNS — Social Networking Services)</span>
                </div>
                <p className="text-[11px] text-[var(--text)] font-bold m-0">
                  منصات تتيح التواصل، نشر المحتوى، ومشاركة المعلومات بسرعة (مثل نشر صورة أو رسالة فتصل لأصدقائك في ثوانٍ).
                </p>
              </div>
              <span className="px-2.5 py-1 rounded-xl bg-indigo-950/50 border border-indigo-500/40 text-[10px] font-black text-indigo-300 shrink-0">
                تواصل + محتوى + مشاركة
              </span>
            </div>

            {/* 2. E-commerce */}
            <div className="p-3 rounded-2xl bg-[var(--surface-2)] border border-amber-500/50 flex items-center justify-between gap-3 shadow-sm">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="text-lg">🛒</span>
                  <span className="font-black text-xs text-amber-300">2. التجارة الإلكترونية (E-commerce)</span>
                </div>
                <p className="text-[11px] text-[var(--text)] font-bold m-0">
                  بيع السلع والخدمات وشراؤها عبر الإنترنت (تدخل الموقع ➔ تختار المنتج ➔ تطلبه ➔ يتم توصيله إليك دون الذهاب للمتجر).
                </p>
              </div>
              <span className="px-2.5 py-1 rounded-xl bg-amber-950/50 border border-amber-500/40 text-[10px] font-black text-amber-300 shrink-0">
                شراء وبيع عبر الإنترنت
              </span>
            </div>

            {/* 3. Remote Work */}
            <div className="p-3 rounded-2xl bg-[var(--surface-2)] border border-sky-500/50 flex items-center justify-between gap-3 shadow-sm">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="text-lg">🏠</span>
                  <span className="font-black text-xs text-sky-300">3. العمل عن بُعد (Remote Work)</span>
                </div>
                <p className="text-[11px] text-[var(--text)] font-bold m-0">
                  عمل يؤدي فيه الشخص مهامه من المنزل أو من موقع آخر بعيد باستخدام الإنترنت دون الذهاب لمقر الشركة.
                </p>
              </div>
              <span className="px-2.5 py-1 rounded-xl bg-sky-950/50 border border-sky-500/40 text-[10px] font-black text-sky-300 shrink-0">
                العمل من مكان بعيد
              </span>
            </div>
          </div>
        </Place>

        {/* Bottom Row: Transformations 4 & 5 */}
        <Place x={60} y={468} w={1160} h={192} at={3}>
          <div className="grid grid-cols-2 gap-4 h-full text-right font-sans" dir="rtl">
            {/* 4. Online Learning */}
            <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-emerald-500/50 flex flex-col justify-between shadow-md">
              <div>
                <div className="flex items-center justify-between border-b border-[var(--border)] pb-2 mb-2">
                  <span className="font-black text-sm text-emerald-400 flex items-center gap-2">
                    <span>🎓</span>
                    <span>4. التعلم عبر الإنترنت (Online Learning)</span>
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-950/40 text-emerald-300 font-bold">التعليم الرقمي</span>
                </div>
                <p className="text-xs text-[var(--text)] font-bold leading-relaxed m-0">
                  نمط تعليمي تُقدّم فيه الدروس والمواد التعليمية عبر الإنترنت، مثل طالب يحضر درساً أو يشاهد محتوى تعليمياً من أي مكان.
                </p>
              </div>
              <div className="p-2 rounded-xl bg-[var(--board-bg)] border border-emerald-500/30 text-[11px] font-black text-emerald-300 text-center">
                Online Learning = التعلم باستخدام الإنترنت
              </div>
            </div>

            {/* 5. Cashless Payment */}
            <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-purple-500/50 flex flex-col justify-between shadow-md">
              <div>
                <div className="flex items-center justify-between border-b border-[var(--border)] pb-2 mb-2">
                  <span className="font-black text-sm text-purple-400 flex items-center gap-2">
                    <span>💳</span>
                    <span>5. الدفع غير النقدي (Cashless Payment)</span>
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-950/40 text-purple-300 font-bold">بدون أوراق نقدية</span>
                </div>
                <p className="text-xs text-[var(--text)] font-bold leading-relaxed m-0">
                  دفع قيمة السلع أو الخدمات بوسائل إلكترونية غير نقدية بدلاً من الأوراق النقدية، من خلال:
                </p>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center text-[11px] font-black text-purple-200">
                <span className="p-1.5 rounded-lg bg-[var(--board-bg)] border border-purple-500/30">البطاقات المصرفية</span>
                <span className="p-1.5 rounded-lg bg-[var(--board-bg)] border border-purple-500/30">تطبيقات الهاتف</span>
                <span className="p-1.5 rounded-lg bg-[var(--board-bg)] border border-purple-500/30">رموز QR</span>
              </div>
            </div>
          </div>
        </Place>
      </Scene>
    ),
  },

  // Slide: التقنيات الناشئة ① القيادة الذاتية والحوسبة الطرفية (Edge Computing)
  {
    id: 'autonomous-edge-computing',
    title: 'التقنيات الناشئة: ① القيادة الذاتية والحوسبة الطرفية',
    scene: true,
    notes: (
      <>
        <p><b>التقنيات الناشئة البارزة:</b> القيادة الذاتية، الواقع المعزز AR، الواقع الافتراضي VR، والحوسبة الكمومية.</p>
        <p><b>أولاً: القيادة الذاتية والحوسبة الطرفية (Edge Computing):</b></p>
        <p>القيادة الذاتية تستخدم الذكاء الاصطناعي للمساعدة في قيادة المركبات عبر الكاميرات والمستشعرات لإدراك البيئة المحيطة واتخاذ قرارات الاتجاه والحركة والاستجابة للموقف.</p>
        <p><b>الحوسبة الطرفية (Edge Computing):</b> معالجة البيانات على الجهاز نفسه أو بالقرب من مصدر توليدها بدلاً من إرسالها بالكامل للسحابة، لتقليل زمن الاستجابة ومعالجة بيانات القيادة بسرعة.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="الذكاء الاصطناعي في المركبات · ولماذا تعتمد على الحوسبة الطرفية (Edge Computing)؟">
          التقنيات الناشئة: ① القيادة الذاتية والحوسبة الطرفية 🚗⚡
        </Heading>

        {/* Left: Edge vs Cloud Car SVG */}
        <Place x={60} y={108} w={560} h={375} at={1}>
          <div className="p-3 rounded-2xl bg-[var(--surface-2)] border border-cyan-500/40 h-full flex items-center justify-center shadow-sm">
            <EdgeVsCloudCarSvg size={465} />
          </div>
        </Place>

        {/* Right: Autonomous Driving + Edge Computing */}
        <Place x={640} y={108} w={580} h={375} at={2}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-cyan-500/50 h-full flex flex-col justify-between shadow-md text-right font-sans" dir="rtl">
            <div>
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-2 mb-2.5">
                <span className="font-black text-sm text-cyan-400 flex items-center gap-2">
                  <span>🚗</span>
                  <span>أولاً: القيادة الذاتية (Autonomous Driving)</span>
                </span>
                <span className="text-[10px] text-[var(--muted)] font-mono">AI + Sensors</span>
              </div>
              <p className="text-xs text-[var(--text)] font-bold leading-relaxed mb-2.5">
                تقنية تستخدم <span className="text-cyan-300">الذكاء الاصطناعي</span> للمساعدة في قيادة المركبات؛ حيث تعتمد السيارة على <span className="text-amber-300">كاميرات ومستشعرات</span> لإدراك البيئة المحيطة، ثم يعالج النظام البيانات لاتخاذ قرارات: <span className="text-emerald-300">الاتجاه · الحركة · الاستجابة للموقف</span>.
              </p>
            </div>

            <div className="p-3 rounded-xl bg-[var(--board-bg)] border border-blue-500/40 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-black text-xs text-blue-400">⚡ الحوسبة الطرفية (Edge Computing)</span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 font-bold">معالجة محلية</span>
              </div>
              <p className="text-xs text-[var(--text)] font-bold leading-relaxed m-0">
                هي معالجة البيانات <span className="text-blue-300">على الجهاز نفسه أو بالقرب من مصدر توليدها</span>، بدلاً من إرسالها بالكامل إلى السحابة وانتظار الرد مما قد يسبب تأخيراً.
              </p>
            </div>
          </div>
        </Place>

        {/* Bottom Exam Question Banner */}
        <Place x={60} y={498} w={1160} h={162} at={3}>
          <div className="p-4 rounded-2xl bg-[var(--safe-soft)] border-2 border-[var(--safe)]/50 h-full flex items-center justify-between gap-4 text-right font-sans" dir="rtl">
            <div className="flex-1">
              <span className="font-black text-sm text-[var(--safe)] block mb-1.5">
                🎯 سؤال مهم: لماذا تستخدم بعض السيارات ذاتية القيادة الحوسبة الطرفية (Edge Computing)؟
              </span>
              <p className="text-xs text-[var(--text)] font-bold leading-relaxed m-0">
                <span className="text-emerald-300">الإجابة:</span> <span className="text-amber-300 font-black">لتقليل زمن الاستجابة</span> ومعالجة بيانات القيادة بسرعة بالقرب من مصدرها لاتخاذ قرارات فورية وآمنة على الطريق دون انتظار السحابة.
              </p>
            </div>
            <div className="px-4 py-3 rounded-xl bg-[var(--board-bg)] border border-emerald-500/40 text-xs font-black text-emerald-300 shrink-0 text-center">
              بيانات ➔ معالجة محلية ➔ قرار سريع ⚡
            </div>
          </div>
        </Place>
      </Scene>
    ),
  },

  // Slide: التقنيات الناشئة ② الواقع المعزز (AR) vs الواقع الافتراضي (VR)
  {
    id: 'ar-vs-vr',
    title: 'التقنيات الناشئة: ② الواقع المعزز AR والواقع الافتراضي VR',
    scene: true,
    notes: (
      <>
        <p><b>ثانياً: الواقع المعزز (AR) وثالثاً: الواقع الافتراضي (VR):</b></p>
        <ul>
          <li><b>الواقع المعزز (AR):</b> إضافة معلومات أو عناصر رقمية إلى مشهد من العالم الحقيقي (العالم الحقيقي ما زال موجوداً). AR = إضافة.</li>
          <li><b>الواقع الافتراضي (VR):</b> يضع المستخدم داخل بيئة افتراضية مولدة حاسوبياً بالكامل. VR = دخول.</li>
        </ul>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="AR يضيف عناصر رقمية للعالم الحقيقي · بينما VR يدخلك في بيئة افتراضية كاملة">
          التقنيات الناشئة: ② الواقع المعزز (AR) والواقع الافتراضي (VR) 🥽
        </Heading>

        {/* Left: AR vs VR Visual SVG */}
        <Place x={60} y={108} w={560} h={375} at={1}>
          <div className="p-3 rounded-2xl bg-[var(--surface-2)] border border-pink-500/40 h-full flex items-center justify-center shadow-sm">
            <ArVsVrSvg size={465} />
          </div>
        </Place>

        {/* Right: Detailed Cards for AR and VR */}
        <Place x={640} y={108} w={580} h={375} at={2}>
          <div className="grid grid-rows-2 gap-3 h-full text-right font-sans" dir="rtl">
            {/* AR */}
            <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-cyan-500/50 flex flex-col justify-between shadow-md">
              <div>
                <div className="flex items-center justify-between border-b border-[var(--border)] pb-1.5 mb-2">
                  <span className="font-black text-sm text-cyan-400">📱 ثانياً: الواقع المعزز — AR (Augmented Reality)</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 text-[10px] font-black">AR = إضافة</span>
                </div>
                <p className="text-xs text-[var(--text)] font-bold leading-relaxed m-0">
                  فكرته <span className="text-cyan-300">إضافة معلومات أو عناصر رقمية إلى مشهد من العالم الحقيقي</span>؛ أي أن العالم الحقيقي ما زال موجوداً لكننا نضيف عليه عناصر رقمية (مثل النظر عبر هاتفك لمكان حقيقي فيظهر فوقه عنصر رقمي).
                </p>
              </div>
              <div className="p-1.5 rounded-lg bg-cyan-950/40 border border-cyan-500/30 text-xs font-black text-cyan-300 text-center">
                AR = العالم الحقيقي + عناصر رقمية
              </div>
            </div>

            {/* VR */}
            <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-purple-500/50 flex flex-col justify-between shadow-md">
              <div>
                <div className="flex items-center justify-between border-b border-[var(--border)] pb-1.5 mb-2">
                  <span className="font-black text-sm text-purple-400">🥽 ثالثاً: الواقع الافتراضي — VR (Virtual Reality)</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 text-[10px] font-black">VR = دخول</span>
                </div>
                <p className="text-xs text-[var(--text)] font-bold leading-relaxed m-0">
                  هنا الوضع مختلف: الواقع الافتراضي <span className="text-purple-300">يضع المستخدم داخل بيئة افتراضية مولدة حاسوبياً</span>؛ أي بدلاً من إضافة شيء رقمي للعالم الحقيقي، أنت تدخل إلى <span className="text-amber-300">بيئة افتراضية كاملة</span>.
                </p>
              </div>
              <div className="p-1.5 rounded-lg bg-purple-950/40 border border-purple-500/30 text-xs font-black text-purple-300 text-center">
                VR = البيئة الافتراضية الكاملة هي الأساس
              </div>
            </div>
          </div>
        </Place>

        {/* Bottom Comparison Table */}
        <Place x={60} y={498} w={1160} h={162} at={3}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border border-[var(--border)] h-full flex flex-col justify-between text-right font-sans" dir="rtl">
            <div className="grid grid-cols-3 gap-3 px-3 py-1.5 rounded-xl bg-[var(--board-bg)] border border-[var(--border)] text-xs font-black text-[var(--muted)] text-center">
              <div>المقارنة</div>
              <div className="text-cyan-400">الواقع المعزز (AR)</div>
              <div className="text-purple-400">الواقع الافتراضي (VR)</div>
            </div>
            <div className="grid grid-cols-3 gap-3 p-2 rounded-xl bg-[var(--board-bg)] border border-[var(--border)] text-xs font-bold text-center items-center">
              <div className="text-[var(--muted)]">آلية العمل</div>
              <div className="text-cyan-200">يضيف عناصر رقمية للعالم الحقيقي</div>
              <div className="text-purple-200">يضع المستخدم داخل بيئة افتراضية</div>
            </div>
            <div className="grid grid-cols-3 gap-3 p-2 rounded-xl bg-[var(--board-bg)] border border-amber-500/40 text-xs font-black text-center items-center">
              <div className="text-amber-400">كلمة السر (احفظها)</div>
              <div className="text-cyan-300">AR = إضافة ➕</div>
              <div className="text-purple-300">VR = دخول 🚪</div>
            </div>
          </div>
        </Place>
      </Scene>
    ),
  },

  // Slide: التقنيات الناشئة ③ الحوسبة الكمومية (Quantum Computing: Bit vs Qubit)
  {
    id: 'quantum-computing-qubits',
    title: 'التقنيات الناشئة: ③ الحوسبة الكمومية (Bit vs Qubit)',
    scene: true,
    notes: (
      <>
        <p><b>رابعاً: الحوسبة الكمومية (Quantum Computing):</b></p>
        <p>نوع مختلف من الحوسبة يعتمد على قوانين ميكانيكا الكم لمعالجة المعلومات. قد تكون متفوقة في أنواع محددة من المسائل، وليست أسرع في جميع أنواع الحسابات.</p>
        <ul>
          <li><b>الكمبيوتر التقليدي يستخدم Bit:</b> حالة واحدة فقط (0 أو 1).</li>
          <li><b>الكمبيوتر الكمومي يستخدم Qubit:</b> يعتمد على التراكب الكمّي ليمثل مزيجاً من الحالات الكمومية، مما يسمح بمعالجة متوازية ضخمة في مسائل معينة.</li>
        </ul>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="تعتمد على قوانين ميكانيكا الكم و Qubit · متفوقة في مسائل محددة وليس في كل الحسابات">
          التقنيات الناشئة: ③ الحوسبة الكمومية (Bit vs Qubit) ⚛️
        </Heading>

        {/* Left: Bit vs Qubit SVG */}
        <Place x={60} y={108} w={560} h={375} at={1}>
          <div className="p-3 rounded-2xl bg-[var(--surface-2)] border border-indigo-500/40 h-full flex items-center justify-center shadow-sm">
            <BitVsQubitSvg size={465} />
          </div>
        </Place>

        {/* Right: Concept + Bit vs Qubit Cards */}
        <Place x={640} y={108} w={580} h={375} at={2}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-indigo-500/50 h-full flex flex-col justify-between shadow-md text-right font-sans" dir="rtl">
            <div>
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-2 mb-2.5">
                <span className="font-black text-sm text-indigo-400 flex items-center gap-2">
                  <span>⚛️</span>
                  <span>ما هي الحوسبة الكمومية؟</span>
                </span>
                <span className="text-[10px] text-[var(--muted)] font-mono">Quantum Mechanics</span>
              </div>
              <p className="text-xs text-[var(--text)] font-bold leading-relaxed mb-3">
                نوع مختلف من الحوسبة يعتمد على <span className="text-indigo-300">قوانين ميكانيكا الكم</span> لمعالجة المعلومات.
              </p>

              <div className="space-y-2.5 text-xs font-bold">
                <div className="p-3 rounded-xl bg-[var(--board-bg)] border border-slate-600/50">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-black text-slate-300">💻 الكمبيوتر التقليدي يستخدم Bit</span>
                    <span className="font-mono text-amber-300">0 أو 1</span>
                  </div>
                  <p className="text-[11px] text-[var(--muted)] m-0">
                    الـ Bit يمكن أن تكون له حالة واحدة فقط في اللحظة: إما 0 وإما 1.
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-indigo-950/35 border border-indigo-500/50">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-black text-indigo-300">⚛️ الكمبيوتر الكمومي يستخدم Qubit</span>
                    <span className="font-mono text-cyan-300">تراكب كمّي</span>
                  </div>
                  <p className="text-[11px] text-[var(--text)] m-0">
                    يستخدم مبدأ <span className="text-cyan-300 font-black">التراكب الكمّي</span> ليمثل مزيجاً من الحالات الكمومية، مما يسمح بإجراء <span className="text-emerald-300">معالجة متوازية ضخمة</span> في مسائل معينة.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Place>

        {/* Bottom Critical Exam Trap Warning */}
        <Place x={60} y={498} w={1160} h={162} at={3}>
          <div className="p-4 rounded-2xl bg-rose-950/25 border-2 border-rose-500/60 h-full flex items-center justify-between gap-4 shadow-md text-right font-sans" dir="rtl">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1.5">
                <span className="text-xl">🚨</span>
                <span className="font-black text-sm text-rose-400">تنبيه مهم يمنع الفهم الخاطئ للـ Qubit:</span>
              </div>
              <p className="text-xs text-[var(--text)] font-bold leading-relaxed m-0">
                الـ <span className="font-mono text-cyan-300">Qubit</span> يستفيد من التراكب الكمّي لتمثيل مزيج من الحالات، لكن <span className="text-rose-400 underline">لا تحفظها</span> على أن «الكمبيوتر الكمومي أسرع من الكمبيوتر العادي في كل شيء»؛ بل هو متفوق في <span className="text-emerald-300 font-black">أنواع محددة من المسائل فقط</span>، وليس أسرع في جميع أنواع الحسابات.
              </p>
            </div>
            <div className="w-72 shrink-0 space-y-1.5 text-xs font-bold">
              <div className="p-2 rounded-xl bg-emerald-950/40 border border-emerald-500/50 text-emerald-300">
                ✅ متفوق في أنواع محددة من المسائل
              </div>
              <div className="p-2 rounded-xl bg-rose-950/50 border border-rose-500/50 text-rose-300">
                ❌ أسرع من العادي في جميع الحسابات
              </div>
            </div>
          </div>
        </Place>
      </Scene>
    ),
  },
];
