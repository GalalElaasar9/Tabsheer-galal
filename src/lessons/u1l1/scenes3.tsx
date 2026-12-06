// Board scenes · Unit 1 · Lesson 1 · Part 3: Moore's Law & The Transistor (Slides 15-18)
import type { FrameDef } from '../../board/types';
import { Heading, Place, Scene } from '../../sketch/Sketch';
import {
  ChipDensitySvg,
  LeakageFaucetSvg,
  MooreDoublingChartSvg,
  MultiCoreSchoolSvg,
  ParallelImagesSvg,
  QuantumTunnelingSvg,
  SpecializedChipsSvg,
  TransistorComponentSvg,
  TransistorSwitchSvg,
} from './visuals';

export const part3: FrameDef[] = [
  // Slide 15: أولاً: قانون مور (Moore's Law) — المفهوم والجدول والتنبيه الحاسم
  {
    id: 'moore-law-concept',
    title: 'أولاً: قانون مور (Moore’s Law)',
    scene: true,
    notes: (
      <>
        <p><b>[٢] قانون مور (Moore&apos;s Law):</b></p>
        <p>فكرة قانون مور هي أن: <b>كل عامين تقريباً ⟵ يتضاعف عدد الترانزستورات التي يمكن وضعها داخل شريحة إلكترونية.</b></p>
        <p>مثال للتوضيح: 2020 (1 مليار) ➔ 2022 (2 مليار) ➔ 2024 (4 مليارات) ➔ 2026 (8 مليارات). كلمة «يتضاعف» معناها أن العدد يصبح ضعف العدد السابق.</p>
        <p><b>لكن المهم:</b> قانون مور ليس قانوناً فيزيائياً ثابتاً مثل قوانين الحركة أو الجاذبية، وإنما هو ملاحظة واتجاه تاريخي في تطور صناعة الإلكترونيات.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="اتجاه تاريخي لتضاعف عدد الترانزستورات في الشريحة الإلكترونية كل عامين تقريباً">
          أولاً: ما هو قانون مور (Moore&apos;s Law)؟ 📈
        </Heading>

        {/* Top Concept Banner */}
        <Place x={60} y={108} w={1160} h={92} at={1}>
          <div className="p-3.5 rounded-2xl bg-[var(--surface-2)] border-2 border-amber-500/60 h-full flex items-center justify-between shadow-md text-right font-sans" dir="rtl">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-400 flex items-center justify-center text-2xl">
                📈
              </div>
              <div>
                <span className="font-black text-xs text-amber-400 block mb-0.5">فكرة قانون مور (القاعدة / الاتجاه التاريخي):</span>
                <p className="text-sm font-black text-[var(--text)] m-0">
                  كل عامين تقريباً ⟵ <span className="text-amber-300">يتضاعف عدد الترانزستورات</span> التي يمكن وضعها داخل شريحة إلكترونية.
                </p>
              </div>
            </div>
            <div className="px-3 py-1.5 rounded-xl bg-[var(--board-bg)] border border-amber-500/40 text-center shrink-0">
              <span className="text-[10px] text-[var(--muted)] block font-bold">معنى «يتضاعف»</span>
              <span className="text-xs font-black text-amber-400 font-mono">×2 ضعف السابق</span>
            </div>
          </div>
        </Place>

        {/* Right Side: Example Table (2020 -> 2026) */}
        <Place x={660} y={212} w={560} h={285} at={2}>
          <div className="p-3.5 rounded-2xl bg-[var(--surface-2)] border border-blue-500/40 h-full flex flex-col justify-between shadow-sm text-right font-sans" dir="rtl">
            <div>
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-2 mb-2.5">
                <span className="font-extrabold text-xs text-blue-400 flex items-center gap-2">
                  <span>📊</span>
                  <span>مثال للتوضيح (جدول الكتاب المدرسي):</span>
                </span>
                <span className="text-[10px] text-[var(--muted)] font-mono">Doubling Every ~2 Years</span>
              </div>

              <div className="grid grid-cols-2 gap-2 px-3 py-1.5 rounded-xl bg-[var(--board-bg)] border border-[var(--border)] text-xs font-black text-[var(--muted)] text-center mb-1.5">
                <div>السنة</div>
                <div>عدد الترانزستورات بشكل افتراضي</div>
              </div>

              <div className="space-y-1.5 text-xs font-bold text-center">
                {[
                  { year: '2020', count: '1 مليار ترانزستور', badge: 'البداية', c: 'text-sky-300 border-sky-500/30' },
                  { year: '2022', count: '2 مليار ترانزستور', badge: '×2 بعد عامين', c: 'text-teal-300 border-teal-500/30' },
                  { year: '2024', count: '4 مليارات ترانزستور', badge: '×2 بعد عامين', c: 'text-purple-300 border-purple-500/30' },
                  { year: '2026', count: '8 مليارات ترانزستور', badge: '×2 بعد عامين', c: 'text-amber-300 border-amber-500/40' },
                ].map((row) => (
                  <div key={row.year} className={`grid grid-cols-2 gap-2 p-2 rounded-xl bg-[var(--board-bg)] border ${row.c} items-center`}>
                    <div className="font-mono font-black text-sm">{row.year}</div>
                    <div className="flex items-center justify-center gap-2">
                      <span>{row.count}</span>
                      <span className="text-[9px] px-1.5 py-0.5 rounded bg-white/5 text-[var(--muted)]">{row.badge}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Place>

        {/* Left Side: Exponential Growth SVG Chart */}
        <Place x={60} y={212} w={580} h={285} at={2}>
          <div className="p-3 rounded-2xl bg-[var(--surface-2)] border border-amber-500/40 h-full flex items-center justify-center shadow-sm">
            <MooreDoublingChartSvg size={380} />
          </div>
        </Place>

        {/* Bottom Critical Warning Box: NOT a Physical Law */}
        <Place x={60} y={510} w={1160} h={150} at={3}>
          <div className="p-3.5 rounded-2xl bg-rose-950/25 border-2 border-rose-500/60 h-full flex items-center justify-between gap-4 shadow-md text-right font-sans" dir="rtl">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1.5">
                <span className="text-xl">⚠️</span>
                <span className="font-black text-sm text-rose-400">نقطة مهمة جداً في الامتحان: هل قانون مور قانون فيزيائي؟</span>
              </div>
              <p className="text-xs text-[var(--text)] font-bold leading-relaxed m-0">
                قانون مور <span className="text-rose-400 underline">ليس قانوناً فيزيائياً ثابتاً</span> مثل قوانين الحركة أو الجاذبية، وإنما هو <span className="text-emerald-400 font-black">ملاحظة واتجاه تاريخي</span> لاحظه مور كنمط متكرر في تطور صناعة الإلكترونيات.
              </p>
            </div>
            <div className="flex flex-col gap-1.5 shrink-0 w-72 text-xs font-bold">
              <div className="p-2 rounded-xl bg-emerald-950/40 border border-emerald-500/50 text-emerald-300">
                ✅ اتجاه / ملاحظة تاريخية لتضاعف الترانزستورات
              </div>
              <div className="p-2 rounded-xl bg-rose-950/50 border border-rose-500/50 text-rose-300">
                ❌ قانون فيزيائي ثابت كالجاذبية والحركة
              </div>
            </div>
          </div>
        </Place>
      </Scene>
    ),
  },

  // Slide 16: أهمية قانون مور وعلاقته بقوة المعالج
  {
    id: 'moore-law-importance',
    title: 'أهمية قانون مور وعلاقته بقوة المعالج',
    scene: true,
    notes: (
      <>
        <p><b>علاقة الترانزستورات بقوة المعالج:</b></p>
        <ul>
          <li>شريحة فيها عدد قليل من الترانزستورات ➔ إمكانيات المعالجة محدودة.</li>
          <li>شريحة فيها عدد أكبر من الترانزستورات ➔ زيادة قدرات المعالجة ➔ أداء أفضل.</li>
        </ul>
        <p><b>أهمية قانون مور:</b> 1) زيادة قدرات الحوسبة، 2) تحسين أداء المعالجات، 3) ظهور أجهزة حديثة وهواتف ذكية ذات إمكانيات كبيرة.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="كلما زادت الترانزستورات في الشريحة زادت قدرات الحوسبة وظهرت الأجهزة الحديثة">
          أهمية قانون مور وعلاقته بقوة المعالج 🚀
        </Heading>

        {/* Top Row: Chip Density Visual + Causal Equation */}
        <Place x={60} y={108} w={580} h={285} at={1}>
          <div className="p-3 rounded-2xl bg-[var(--surface-2)] border border-cyan-500/40 h-full flex items-center justify-center shadow-sm">
            <ChipDensitySvg size={420} />
          </div>
        </Place>

        <Place x={660} y={108} w={560} h={285} at={1}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border border-blue-500/40 h-full flex flex-col justify-between shadow-sm text-right font-sans" dir="rtl">
            <div>
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-2 mb-3">
                <span className="font-extrabold text-sm text-blue-400 flex items-center gap-2">
                  <span>🧠</span>
                  <span>طيب إيه علاقة عدد الترانزستورات بقوة المعالج؟</span>
                </span>
                <span className="text-[10px] text-[var(--muted)] font-mono">Processing Power</span>
              </div>

              <div className="space-y-2.5 text-xs font-bold">
                <div className="p-2.5 rounded-xl bg-[var(--board-bg)] border border-slate-600/50 text-[var(--muted)]">
                  🔹 لو عندي شريحة تحتوي على <span className="text-rose-400">عدد قليل</span> من الترانزستورات ➔ إمكانيات المعالجة تكون <span className="text-rose-300">محدودة</span>.
                </div>
                <div className="p-2.5 rounded-xl bg-[var(--board-bg)] border border-cyan-500/50 text-[var(--text)]">
                  🔹 لو قدرت أضع <span className="text-cyan-400">عدداً أكبر</span> داخل نفس الشريحة ➔ يمكن <span className="text-emerald-400">زيادة قدرات المعالجة</span> وتنفيذ عمليات أكثر بسرعة وكفاءة أكبر.
                </div>
              </div>
            </div>

            <div className="p-2.5 rounded-xl bg-emerald-950/30 border border-emerald-500/40 text-xs font-black text-emerald-300 text-center">
              زيادة عدد الترانزستورات ➔ زيادة قدرات الحوسبة ➔ أداء أفضل ⚡
            </div>
          </div>
        </Place>

        {/* Bottom Row: 3 Pillars of Moore's Law Importance */}
        <Place x={60} y={408} w={1160} h={252} at={2}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-amber-500/50 h-full flex flex-col justify-between shadow-md text-right font-sans" dir="rtl">
            <div className="flex items-center justify-between border-b border-[var(--border)] pb-2">
              <span className="font-black text-sm text-amber-400 flex items-center gap-2">
                <span>⭐</span>
                <span>أهمية قانون مور (ماذا حقق للعالم؟):</span>
              </span>
              <span className="text-[11px] text-[var(--muted)] font-mono">3 Key Impacts</span>
            </div>

            <div className="grid grid-cols-3 gap-4 my-1">
              <div className="p-3.5 rounded-xl bg-[var(--board-bg)] border border-blue-500/40 flex flex-col justify-between">
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-7 h-7 rounded-lg bg-blue-500/20 text-blue-400 font-mono font-black flex items-center justify-center">1</span>
                  <span className="font-black text-xs text-blue-400">زيادة قدرات الحوسبة</span>
                </div>
                <p className="text-xs text-[var(--text)] font-bold leading-relaxed m-0">
                  كلما أصبح من الممكن وضع عدد أكبر من الترانزستورات في الشرائح، أصبح بالإمكان بناء معالجات ذات قدرات أكبر.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-[var(--board-bg)] border border-emerald-500/40 flex flex-col justify-between">
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 font-mono font-black flex items-center justify-center">2</span>
                  <span className="font-black text-xs text-emerald-400">تحسين أداء المعالجات</span>
                </div>
                <p className="text-xs text-[var(--text)] font-bold leading-relaxed m-0">
                  زيادة عدد الترانزستورات ساهمت في تطوير المعالجات وتحسين قدرتها على تنفيذ العمليات بسرعة وكفاءة.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-[var(--board-bg)] border border-purple-500/40 flex flex-col justify-between">
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-7 h-7 rounded-lg bg-purple-500/20 text-purple-400 font-mono font-black flex items-center justify-center">3</span>
                  <span className="font-black text-xs text-purple-400">ظهور أجهزة حديثة وهواتف ذكية</span>
                </div>
                <p className="text-xs text-[var(--text)] font-bold leading-relaxed m-0">
                  تطور قدرات المعالجة ساعد في ظهور أجهزة حديثة ذات إمكانيات كبيرة، ومنها الهواتف الذكية.
                </p>
              </div>
            </div>
          </div>
        </Place>
      </Scene>
    ),
  },

  // Slide 17: ثانياً: ما هو الترانزستور (Transistor)؟ وكيف يعمل؟
  {
    id: 'transistor-concept',
    title: 'ثانياً: ما هو الترانزستور وكيف يعمل؟',
    scene: true,
    notes: (
      <>
        <p><b>ما هو الترانزستور (Transistor)؟</b></p>
        <p>هو مكوّن إلكتروني صغير جداً داخل المعالج، يتحكم في الإشارات الكهربائية، ويمكن اعتباره مثل مفتاح إلكتروني (تماماً مثل مفتاح النور في البيت).</p>
        <p><b>كيف يعمل الترانزستور؟ له حالتان:</b></p>
        <ul>
          <li><b>حالة الإيقاف (OFF = 0):</b> دائرة مفتوحة، يمنع مرور التيار الكهربائي.</li>
          <li><b>حالة التشغيل (ON = 1):</b> دائرة مغلقة، يسمح بمرور التيار الكهربائي.</li>
        </ul>
        <p>ومن هنا نفهم علاقته بالكمبيوتر؛ لأن الكمبيوتر يعتمد على النظام الثنائي (0 و 1) في تمثيل ومعالجة المعلومات.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="المكوّن الإلكتروني الصغير داخل المعالج · يعمل كمفتاح كهربائي يمثل القيم الثنائية (0 و 1)">
          ثانياً: ما هو الترانزستور (Transistor)؟ وكيف يعمل؟ ⚡
        </Heading>

        {/* Top Left: Transistor Physical Component + Switch Analogy SVG */}
        <Place x={60} y={108} w={420} h={245} at={1}>
          <div className="p-2.5 rounded-2xl bg-[var(--surface-2)] border border-emerald-500/40 h-full flex items-center justify-center shadow-sm">
            <TransistorComponentSvg size={325} />
          </div>
        </Place>

        {/* Top Right: Definition & Light Switch Analogy */}
        <Place x={500} y={108} w={720} h={245} at={1}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-emerald-500/50 h-full flex flex-col justify-between shadow-md text-right font-sans" dir="rtl">
            <div>
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-2 mb-2.5">
                <span className="font-black text-sm text-emerald-400 flex items-center gap-2">
                  <span>🔌</span>
                  <span>تعريف الترانزستور (المكوّن المادي نفسه):</span>
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-950/40 text-emerald-300 text-[10px] font-mono font-bold border border-emerald-800">
                  Electronic Switch
                </span>
              </div>
              <p className="text-xs text-[var(--text)] font-bold leading-relaxed mb-2.5">
                هو <span className="text-emerald-300">مكوّن إلكتروني صغير جداً</span> داخل المعالج، يتحكم في الإشارات الكهربائية، ويمكن اعتباره <span className="text-amber-300">مفتاحاً إلكترونياً</span> يساعد المعالج على تنفيذ العمليات.
              </p>
            </div>

            <div className="p-3 rounded-xl bg-[var(--board-bg)] border border-amber-500/40">
              <span className="font-black text-xs text-amber-400 block mb-1">💡 يعني إيه مفتاح إلكتروني؟ تخيل مفتاح النور في البيت:</span>
              <div className="grid grid-cols-2 gap-2 text-xs font-bold">
                <div className="p-1.5 rounded-lg bg-emerald-950/30 border border-emerald-500/40 text-emerald-300">
                  🟢 لما تشغّله (ON) ➔ يسمح بمرور الكهرباء
                </div>
                <div className="p-1.5 rounded-lg bg-rose-950/30 border border-rose-500/40 text-rose-300">
                  🔴 لما تطفئه (OFF) ➔ يمنع مرور الكهرباء
                </div>
              </div>
            </div>
          </div>
        </Place>

        {/* Bottom Left: ON / OFF Circuit SVG */}
        <Place x={60} y={368} w={620} h={292} at={2}>
          <div className="p-2.5 rounded-2xl bg-[var(--surface-2)] border border-[var(--border)] h-full flex items-center justify-center shadow-sm">
            <TransistorSwitchSvg size={490} />
          </div>
        </Place>

        {/* Bottom Right: Binary System (0 and 1) Explanation */}
        <Place x={700} y={368} w={520} h={292} at={2}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-purple-500/50 h-full flex flex-col justify-between shadow-md text-right font-sans" dir="rtl">
            <div>
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-2 mb-2.5">
                <span className="font-black text-sm text-purple-400 flex items-center gap-2">
                  <span>💻</span>
                  <span>علاقة الترانزستور بالنظام الثنائي:</span>
                </span>
                <span className="text-[10px] text-[var(--muted)] font-mono">Binary (0 & 1)</span>
              </div>

              <div className="space-y-2 text-xs font-bold">
                <div className="p-2.5 rounded-xl bg-emerald-950/30 border border-emerald-500/40 flex items-center justify-between">
                  <span className="text-emerald-300">حالة التشغيل (ON): يسمح بمرور التيار الكهربائي</span>
                  <span className="px-2.5 py-0.5 rounded-lg bg-emerald-500/20 text-emerald-300 font-mono font-black">1</span>
                </div>
                <div className="p-2.5 rounded-xl bg-rose-950/30 border border-rose-500/40 flex items-center justify-between">
                  <span className="text-rose-300">حالة الإيقاف (OFF): يمنع مرور التيار الكهربائي</span>
                  <span className="px-2.5 py-0.5 rounded-lg bg-rose-500/20 text-rose-300 font-mono font-black">0</span>
                </div>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-purple-950/30 border border-purple-500/40 text-xs font-bold text-purple-200 leading-relaxed">
              🎯 <span className="text-purple-300 font-black">الخلاصة:</span> الترانزستور يُستخدم لتمثيل القيم الثنائية (0 و 1)، والكمبيوتر يعتمد على <span className="text-amber-300 font-black">النظام الثنائي</span> في تمثيل ومعالجة جميع المعلومات!
            </div>
          </div>
        </Place>
      </Scene>
    ),
  },

  // Slide 18: مميزات الترانزستور + الفرق الحاسم مع قانون مور (بدون أي لخبطة)
  {
    id: 'transistor-vs-moore',
    title: 'مميزات الترانزستور والفرق الحاسم مع قانون مور',
    scene: true,
    notes: (
      <>
        <p><b>مميزات الترانزستور:</b></p>
        <ul>
          <li>حجمه صغير جداً.</li>
          <li>استهلاكه للطاقة أقل مقارنة بالصمامات المفرغة القديمة.</li>
          <li>سرعته عالية في التحكم في الإشارات الكهربائية.</li>
          <li>يمكن دمج أعداد ضخمة منه داخل شريحة إلكترونية واحدة.</li>
          <li>ساعد في تطوير أجهزة الكمبيوتر وتصغير حجمها وزيادة قدراتها.</li>
        </ul>
        <p><b>مقارنة تمنع اللخبطة:</b> الترانزستور هو المكوّن المادي الصغير (المفتاح الإلكتروني 0/1) داخل المعالج، أما قانون مور فهو الملاحظة/الاتجاه التاريخي لتضاعف عدد الترانزستورات في الشريحة كل عامين تقريباً.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="مميزات الترانزستور الخمس · ومقارنة واضحة تفصل تماماً بين الترانزستور وقانون مور">
          مميزات الترانزستور والفرق الحاسم مع قانون مور 🎯
        </Heading>

        {/* Right Column: 5 Advantages of Transistor */}
        <Place x={660} y={108} w={560} h={430} at={1}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-emerald-500/50 h-full flex flex-col justify-between shadow-md text-right font-sans" dir="rtl">
            <div>
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-2 mb-3">
                <span className="font-black text-sm text-emerald-400 flex items-center gap-2">
                  <span>✨</span>
                  <span>مميزات الترانزستور (لماذا غيّر العالم؟):</span>
                </span>
                <span className="text-[10px] text-[var(--muted)] font-mono">5 Key Advantages</span>
              </div>

              <div className="space-y-2.5 text-xs font-bold">
                {[
                  { n: '1', icon: '🔬', text: 'حجمه صغير جداً.' },
                  { n: '2', icon: '🔋', text: 'استهلاكه للطاقة أقل مقارنة بالصمامات المفرغة القديمة.' },
                  { n: '3', icon: '⚡', text: 'سرعته عالية في التحكم في الإشارات الكهربائية.' },
                  { n: '4', icon: '🧩', text: 'يمكن دمج أعداد ضخمة منه داخل شريحة إلكترونية واحدة.' },
                  { n: '5', icon: '💻', text: 'ساعد في تطوير أجهزة الكمبيوتر وتصغير حجمها وزيادة قدراتها.' },
                ].map((item) => (
                  <div key={item.n} className="p-2.5 rounded-xl bg-[var(--board-bg)] border border-emerald-500/30 flex items-center gap-3">
                    <span className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 font-mono font-black flex items-center justify-center shrink-0">
                      {item.n}
                    </span>
                    <span className="text-base shrink-0">{item.icon}</span>
                    <span className="text-[var(--text)] leading-snug">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Place>

        {/* Left Column: Zero-Confusion Comparison Card */}
        <Place x={60} y={108} w={580} h={430} at={2}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-amber-500/60 h-full flex flex-col justify-between shadow-md text-right font-sans" dir="rtl">
            <div>
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-2 mb-3">
                <span className="font-black text-sm text-amber-400 flex items-center gap-2">
                  <span>🛡️</span>
                  <span>مقارنة تمنع اللخبطة نهائياً:</span>
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-mono font-bold">
                  Zero Confusion
                </span>
              </div>

              {/* Box A: Transistor */}
              <div className="p-3 rounded-xl bg-emerald-950/25 border-2 border-emerald-500/50 mb-3">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-black text-xs text-emerald-400">🔌 الترانزستور (Transistor)</span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">مكوّن مادي</span>
                </div>
                <p className="text-xs text-[var(--text)] font-bold leading-relaxed m-0">
                  هو <span className="text-emerald-300">القطعة الإلكترونية نفسها</span> داخل المعالج — مفتاح كهربائي صغير جداً يعمل بحالتي <span className="font-mono text-amber-300">ON (1) / OFF (0)</span> لتمثيل البيانات.
                </p>
              </div>

              {/* Box B: Moore's Law */}
              <div className="p-3 rounded-xl bg-amber-950/25 border-2 border-amber-500/50 mb-3">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-black text-xs text-amber-400">📈 قانون مور (Moore&apos;s Law)</span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold">اتجاه تاريخي</span>
                </div>
                <p className="text-xs text-[var(--text)] font-bold leading-relaxed m-0">
                  هو <span className="text-amber-300">الملاحظة والاتجاه التاريخي</span> الذي يصف كيف <span className="text-cyan-300">يتضاعف عدد الترانزستورات</span> في الشريحة الإلكترونية كل عامين تقريباً (1B ➔ 2B ➔ 4B ➔ 8B).
                </p>
              </div>
            </div>

            <div className="p-2.5 rounded-xl bg-[var(--board-bg)] border border-purple-500/40 text-xs font-bold text-purple-300 text-center leading-relaxed">
              🔗 <span className="font-black text-purple-200">الربط الذكي:</span> الترانزستور هو «الطوبة» الصغيرة، وقانون مور هو «معدل تضاعف عدد الطوب» كل سنتين!
            </div>
          </div>
        </Place>

        {/* Bottom Summary Banner */}
        <Place x={60} y={552} w={1160} h={108} at={3}>
          <div className="p-3.5 rounded-2xl bg-[var(--board-bg)] border border-[var(--border)] h-full flex items-center justify-between text-right font-sans" dir="rtl">
            <div className="flex items-center gap-3">
              <span className="text-2xl">🚀</span>
              <div>
                <span className="font-black text-xs text-[var(--primary)] block mb-0.5">كيف يرتبط الترانزستور بقانون مور عملياً؟</span>
                <p className="text-xs text-[var(--text)] font-bold m-0">
                  تخيل شريحة بها <span className="text-sky-400">1 مليار</span> ترانزستور ➔ ثم <span className="text-teal-400">2 مليار</span> ➔ ثم <span className="text-purple-400">4 مليارات</span> ➔ ثم <span className="text-amber-400">8 مليارات</span>... هذا التضاعف المستمر هو ما زاد قدرات الحوسبة وحسّن أداء المعالجات!
                </p>
              </div>
            </div>
            <span className="text-xs text-[var(--muted)] font-mono shrink-0">Moore × Transistor</span>
          </div>
        </Place>
      </Scene>
    ),
  },

  // Slide 19: حدود تصغير الترانزستورات: ① زيادة تيارات التسرب (Leakage Current)
  {
    id: 'scaling-limits-leakage',
    title: 'حدود التصغير: ① تيارات التسرب (Leakage Current)',
    scene: true,
    notes: (
      <>
        <p><b>لماذا لا يمكن تصغير الترانزستورات إلى ما لا نهاية؟</b></p>
        <p>لزيادة عدد الترانزستورات حسب قانون مور لجأنا لتصغير مكوناتها، لكن للتصغير حدوداً عملية تسبب مشكلات هندسية وفيزيائية أهمها:</p>
        <p><b>① زيادة تيارات التسرب (Leakage Current):</b> مع التصغير الشديد يصبح منع التيار في حالة الإيقاف (OFF) صعباً، فيمر تيار غير مرغوب فيه (مثل صنبور مياه مغلق لكنه يسرّب قطرات).</p>
        <p><b>لماذا هو مشكلة؟</b> تيارات تسرب أكبر ➔ استهلاك طاقة أكبر ➔ حرارة أكبر 🔥 داخل الشريحة.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="التصغير الشديد له حدود عملية · يسبب تحديات هندسية وفيزيائية أهمها تيارات التسرب">
          لماذا لا نصغّر الترانزستور للأبد؟ ① تيارات التسرب 💧🔥
        </Heading>

        {/* Top Banner: Why Scaling Hits a Wall */}
        <Place x={60} y={108} w={1160} h={86} at={1}>
          <div className="p-3 rounded-2xl bg-[var(--surface-2)] border border-orange-500/50 h-full flex items-center justify-between shadow-sm text-right font-sans" dir="rtl">
            <div className="flex items-center gap-3">
              <span className="text-2xl">🧱</span>
              <div>
                <span className="font-black text-xs text-orange-400 block mb-0.5">الفكرة الأساسية: التصغير له حدود عملية!</span>
                <p className="text-xs text-[var(--text)] font-bold m-0">
                  لكي نحقق قانون مور قمنا بتصغير الترانزستورات، لكن عندما أصبحت صغيرة جداً ظهرت مشكلتان: <span className="text-orange-300">① زيادة تيارات التسرب</span> و <span className="text-purple-300">② التأثيرات الكمومية (النفق الكمومي)</span>.
                </p>
              </div>
            </div>
            <span className="px-2.5 py-1 rounded-xl bg-orange-950/40 border border-orange-500/40 text-[10px] text-orange-300 font-mono font-bold shrink-0">
              Scaling Limits
            </span>
          </div>
        </Place>

        {/* Left: Faucet & Leakage Analogy SVG */}
        <Place x={60} y={208} w={540} h={335} at={2}>
          <div className="p-3 rounded-2xl bg-[var(--surface-2)] border border-orange-500/40 h-full flex items-center justify-center shadow-sm">
            <LeakageFaucetSvg size={440} />
          </div>
        </Place>

        {/* Right: Explanation + Why It's a Problem */}
        <Place x={620} y={208} w={600} h={335} at={2}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-orange-500/50 h-full flex flex-col justify-between shadow-md text-right font-sans" dir="rtl">
            <div>
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-2 mb-2.5">
                <span className="font-black text-sm text-orange-400 flex items-center gap-2">
                  <span>⚡</span>
                  <span>يعني إيه تيار التسرب (Leakage Current)؟</span>
                </span>
                <span className="text-[10px] text-[var(--muted)] font-mono">OFF ≠ Zero</span>
              </div>
              <p className="text-xs text-[var(--text)] font-bold leading-relaxed mb-2.5">
                في حالة التشغيل (<span className="text-emerald-400 font-mono">ON</span>) يمر التيار، وفي حالة الإيقاف (<span className="text-rose-400 font-mono">OFF</span>) المفروض يمنع التيار. لكن مع <span className="text-orange-300">التصغير الشديد</span> يصبح منع التيار بالكامل صعباً، فيمر تيار غير مرغوب فيه حتى في حالة الإيقاف!
              </p>
            </div>

            <div className="p-3 rounded-xl bg-[var(--board-bg)] border border-rose-500/40 space-y-1.5">
              <span className="font-black text-xs text-rose-400 block">🔥 طيب ليه تيار التسرب مشكلة خطيرة؟</span>
              <div className="flex items-center justify-between text-xs font-black text-center gap-2">
                <span className="flex-1 p-1.5 rounded-lg bg-orange-950/40 border border-orange-500/30 text-orange-300">تيارات تسرب أكبر</span>
                <span className="text-[var(--muted)]">➔</span>
                <span className="flex-1 p-1.5 rounded-lg bg-amber-950/40 border border-amber-500/30 text-amber-300">استهلاك طاقة أكبر</span>
                <span className="text-[var(--muted)]">➔</span>
                <span className="flex-1 p-1.5 rounded-lg bg-rose-950/40 border border-rose-500/40 text-rose-300">حرارة أكبر 🔥</span>
              </div>
              <p className="text-[11px] text-[var(--muted)] font-bold m-0 pt-1">
                مثال: جزء من الطاقة المستهلكة يتحول لحرارة، مما يمثل تحدياً عند تصميم المعالجات.
              </p>
            </div>
          </div>
        </Place>

        {/* Bottom Reinforcement Question */}
        <Place x={60} y={556} w={1160} h={104} at={3}>
          <div className="p-3.5 rounded-2xl bg-[var(--safe-soft)] border border-[var(--safe)]/50 h-full flex items-center justify-between text-right font-sans" dir="rtl">
            <div>
              <span className="font-black text-xs text-[var(--safe)] block mb-1">🎯 سؤال تثبيت: لماذا يؤدي تصغير الترانزستورات بدرجة كبيرة إلى مشكلة تيارات التسرب؟</span>
              <p className="text-xs text-[var(--text)] font-bold m-0">
                <span className="text-emerald-300">الإجابة:</span> لأن التصغير الشديد يجعل منع مرور التيار بشكل كامل أكثر صعوبة، فيتسرب جزء من التيار حتى في حالة إيقاف الترانزستور (OFF)، مما يزيد استهلاك الطاقة والحرارة.
              </p>
            </div>
          </div>
        </Place>
      </Scene>
    ),
  },

  // Slide 20: ② التأثيرات الكمومية: النفق الكمومي (Quantum Tunneling)
  {
    id: 'quantum-tunneling',
    title: '② التأثيرات الكمومية: النفق الكمومي (Quantum Tunneling)',
    scene: true,
    notes: (
      <>
        <p><b>② التأثيرات الكمومية — النفق الكمومي (Quantum Tunneling):</b></p>
        <p>عندما تصبح مكونات الترانزستور والحواجز داخله صغيرة للغاية، تبدأ ظواهر فيزياء الكم في الظهور.</p>
        <p>في الفيزياء الكلاسيكية لا يعبر الجسم الحاجز، لكن على المستوى الكمومي يمكن للجسيمات الصغيرة جداً أن تعبر عبر الحاجز الرقيق!</p>
        <p><b>علاقة مهمة:</b> النفق الكمومي ليس هو نفسه تيار التسرب، ولكنه من الظواهر الكمومية التي يمكن أن تساهم في مشكلة التسرب عند التصغير الشديد.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="عندما تصبح الحواجز داخل الترانزستور دقيقة للغاية تبدأ ظواهر فيزياء الكم في الظهور">
          ② التأثيرات الكمومية: النفق الكمومي (Quantum Tunneling) ⚛️
        </Heading>

        {/* Left: Quantum Tunneling SVG */}
        <Place x={60} y={108} w={560} h={380} at={1}>
          <div className="p-3 rounded-2xl bg-[var(--surface-2)] border border-purple-500/40 h-full flex items-center justify-center shadow-sm">
            <QuantumTunnelingSvg size={470} />
          </div>
        </Place>

        {/* Right: Concept + Relation to Transistor */}
        <Place x={640} y={108} w={580} h={380} at={2}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-purple-500/50 h-full flex flex-col justify-between shadow-md text-right font-sans" dir="rtl">
            <div>
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-2 mb-2.5">
                <span className="font-black text-sm text-purple-400 flex items-center gap-2">
                  <span>🌌</span>
                  <span>يعني إيه النفق الكمومي (Quantum Tunneling)؟</span>
                </span>
                <span className="px-2 py-0.5 rounded-full bg-purple-950/50 text-purple-300 text-[10px] font-mono font-bold border border-purple-700">
                  Quantum Physics
                </span>
              </div>

              <div className="space-y-2 text-xs font-bold mb-3">
                <div className="p-2.5 rounded-xl bg-[var(--board-bg)] border border-slate-600/50 text-[var(--muted)]">
                  🧱 <span className="text-[var(--text)]">في عالمنا العادي:</span> لو جسم أمامه حاجز لا يستطيع تجاوزه ➔ <span className="text-rose-400">لن يعبره</span>.
                </div>
                <div className="p-2.5 rounded-xl bg-purple-950/35 border border-purple-500/50 text-[var(--text)]">
                  ⚛️ <span className="text-purple-300">على المستوى الكمومي:</span> الجسيمات الصغيرة جداً قد يكون لديها احتمال <span className="text-cyan-300">للعبور عبر الحاجز</span> بطريقة لا تتوقعها الفيزياء الكلاسيكية!
                </div>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-[var(--board-bg)] border border-cyan-500/40">
              <span className="font-black text-xs text-cyan-400 block mb-1.5">🔗 طيب إيه علاقته بالترانزستور؟</span>
              <div className="text-xs font-bold text-[var(--text)] text-center p-2 rounded-lg bg-cyan-950/30 border border-cyan-500/30">
                حواجز دقيقة جداً داخل الترانزستور ➔ النفق الكمومي ➔ عبور الجسيمات للحواجز ➔ <span className="text-orange-300">تسرب للتيار ⚡</span>
              </div>
            </div>
          </div>
        </Place>

        {/* Bottom Critical Distinction Banner */}
        <Place x={60} y={504} w={1160} h={156} at={3}>
          <div className="p-4 rounded-2xl bg-amber-950/20 border-2 border-amber-500/60 h-full flex items-center justify-between gap-4 shadow-md text-right font-sans" dir="rtl">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1.5">
                <span className="text-xl">🛡️</span>
                <span className="font-black text-sm text-amber-400">تنبيه مهم يمنع الخلط بين المفهومين:</span>
              </div>
              <p className="text-xs text-[var(--text)] font-bold leading-relaxed m-0">
                <span className="text-purple-300 font-black">النفق الكمومي</span> ليس هو نفسه <span className="text-orange-300 font-black">تيار التسرب</span>؛ بل إن النفق الكمومي هو <span className="text-cyan-300">ظاهرة كمومية فيزيائية</span> (عبور الجسيمات عبر الحواجز الدقيقة) يمكن أن <span className="text-emerald-300 font-black">تساهم</span> في حدوث مشكلة تيار التسرب عند التصغير الشديد للترانزستور.
              </p>
            </div>
            <div className="w-64 shrink-0 space-y-1.5 text-xs font-bold">
              <div className="p-2 rounded-xl bg-purple-950/40 border border-purple-500/40 text-purple-200 text-center">
                ⚛️ النفق الكمومي = السبب / الظاهرة
              </div>
              <div className="p-2 rounded-xl bg-orange-950/40 border border-orange-500/40 text-orange-200 text-center">
                💧 تيار التسرب = النتيجة / المشكلة
              </div>
            </div>
          </div>
        </Place>
      </Scene>
    ),
  },

  // Slide 21: ماذا نفعل عندما يصبح التصغير صعباً؟ ① تعدد الأنوية (Multi-Core)
  {
    id: 'multi-core-architecture',
    title: 'بدائل التصغير: ① تعدد الأنوية (Multi-Core)',
    scene: true,
    notes: (
      <>
        <p><b>ماذا نفعل عندما يصبح التصغير أكثر صعوبة؟</b></p>
        <p>بدلاً من الاعتماد فقط على تصغير الترانزستورات، اتجه تحسين الأداء لـ 3 طرق: 1) تعدد الأنوية (Multi-Core)، 2) المعالجة المتوازية (Parallel Processing)، 3) التصميمات المتخصصة (Specialized Designs).</p>
        <p><b>① تعدد الأنوية:</b> النواة (Core) هي وحدة معالجة داخل المعالج تستطيع تنفيذ التعليمات والعمليات. تعدد الأنوية يعني وجود أكثر من وحدة معالجة داخل المعالج (أحادي، ثنائي، رباعي النواة).</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="تعدد الأنوية · المعالجة المتوازية · التصميمات المتخصصة — طرق حديثة لتحسين الأداء">
          ماذا نفعل عندما يصبح التصغير صعباً؟ ① تعدد الأنوية 🧠
        </Heading>

        {/* Top 3 Methods Overview Strip */}
        <Place x={60} y={108} w={1160} h={82} at={1}>
          <div className="grid grid-cols-3 gap-3 h-full text-right font-sans" dir="rtl">
            <div className="p-2.5 rounded-2xl bg-blue-950/35 border-2 border-blue-500 flex items-center justify-between shadow-sm">
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-blue-500/20 text-blue-300 font-mono font-black flex items-center justify-center">1</span>
                <div>
                  <span className="font-black text-xs text-blue-300 block">تعدد الأنوية</span>
                  <span className="text-[10px] text-[var(--muted)] font-mono">Multi-Core</span>
                </div>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 font-bold">نركز عليها الآن</span>
            </div>

            <div className="p-2.5 rounded-2xl bg-[var(--surface-2)] border border-emerald-500/40 flex items-center gap-2.5 shadow-sm">
              <span className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 font-mono font-black flex items-center justify-center">2</span>
              <div>
                <span className="font-black text-xs text-emerald-400 block">المعالجة المتوازية</span>
                <span className="text-[10px] text-[var(--muted)] font-mono">Parallel Processing</span>
              </div>
            </div>

            <div className="p-2.5 rounded-2xl bg-[var(--surface-2)] border border-purple-500/40 flex items-center gap-2.5 shadow-sm">
              <span className="w-7 h-7 rounded-lg bg-purple-500/20 text-purple-400 font-mono font-black flex items-center justify-center">3</span>
              <div>
                <span className="font-black text-xs text-purple-400 block">التصميمات المتخصصة</span>
                <span className="text-[10px] text-[var(--muted)] font-mono">Specialized Designs</span>
              </div>
            </div>
          </div>
        </Place>

        {/* Left: Multi-Core School Analogy SVG */}
        <Place x={60} y={204} w={560} h={355} at={2}>
          <div className="p-3 rounded-2xl bg-[var(--surface-2)] border border-blue-500/40 h-full flex items-center justify-center shadow-sm">
            <MultiCoreSchoolSvg size={460} />
          </div>
        </Place>

        {/* Right: Core Definition + Examples */}
        <Place x={640} y={204} w={580} h={355} at={2}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-blue-500/50 h-full flex flex-col justify-between shadow-md text-right font-sans" dir="rtl">
            <div>
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-2 mb-2.5">
                <span className="font-black text-sm text-blue-400 flex items-center gap-2">
                  <span>⚙️</span>
                  <span>أولاً: ما هي النواة (Core)؟</span>
                </span>
                <span className="text-[10px] text-[var(--muted)] font-mono">Processing Unit</span>
              </div>
              <p className="text-xs text-[var(--text)] font-bold leading-relaxed mb-3">
                <span className="text-blue-300">النواة (Core)</span> هي وحدة معالجة داخل المعالج تستطيع تنفيذ التعليمات والعمليات. و<span className="text-cyan-300">تعدد الأنوية</span> يعني وجود أكثر من وحدة معالجة داخل المعالج الواحد.
              </p>

              <div className="space-y-2 text-xs font-bold">
                <div className="p-2 rounded-xl bg-[var(--board-bg)] border border-slate-600/50 flex items-center justify-between">
                  <span className="text-[var(--text)]">معالج أحادي النواة</span>
                  <span className="font-mono text-slate-300">Core 1</span>
                </div>
                <div className="p-2 rounded-xl bg-[var(--board-bg)] border border-teal-500/40 flex items-center justify-between">
                  <span className="text-[var(--text)]">معالج ثنائي النواة</span>
                  <span className="font-mono text-teal-300">Core 1 + Core 2</span>
                </div>
                <div className="p-2 rounded-xl bg-[var(--board-bg)] border border-blue-500/50 flex items-center justify-between">
                  <span className="text-[var(--text)]">معالج رباعي النواة</span>
                  <span className="font-mono text-blue-300">Core 1 + Core 2 + Core 3 + Core 4</span>
                </div>
              </div>
            </div>

            <div className="p-2.5 rounded-xl bg-blue-950/30 border border-blue-500/40 text-xs font-bold text-blue-200 text-center">
              💡 نواة واحدة ➔ قدرة محدودة في نفس اللحظة | عدة أنوية ➔ توزيع مهام متعددة بينها
            </div>
          </div>
        </Place>

        {/* Bottom Banner */}
        <Place x={60} y={572} w={1160} h={88} at={3}>
          <div className="p-3 rounded-2xl bg-[var(--board-bg)] border border-[var(--border)] h-full flex items-center justify-between text-right font-sans" dir="rtl">
            <span className="text-xs font-bold text-[var(--text)] flex items-center gap-2">
              <span className="text-lg">🏫</span>
              <span>تماماً مثل المدرسة: مدرس واحد يدرّس 4 فصول واحداً تلو الآخر، أما 4 مدرسين فيتعاملون مع الفصول الأربعة معاً!</span>
            </span>
            <span className="text-xs text-[var(--muted)] font-mono shrink-0">Multi-Core Architecture</span>
          </div>
        </Place>
      </Scene>
    ),
  },

  // Slide 22: ② المعالجة المتوازية (Parallel Processing) والعلاقة مع تعدد الأنوية
  {
    id: 'parallel-processing',
    title: '② المعالجة المتوازية والفرق مع تعدد الأنوية',
    scene: true,
    notes: (
      <>
        <p><b>② المعالجة المتوازية (Parallel Processing):</b></p>
        <p>تعني تنفيذ عدة عمليات بالتوازي بدل تنفيذها واحدة بعد الأخرى، عندما تكون هذه العمليات قابلة للتنفيذ بشكل متوازٍ (مثل تقسيم 100 صورة على 4 مجموعات).</p>
        <p><b>الفرق والعلاقة مع تعدد الأنوية:</b> تعدد الأنوية يوفر وحدات معالجة متعددة («العمال»)، والمعالجة المتوازية تستفيد من هذه الوحدات لتنفيذ عمليات متعددة بالتوازي («طريقة توزيع العمل بينهم»).</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="تنفيذ عدة عمليات بالتوازي في الوقت نفسه · والفرق الدقيق بينها وبين تعدد الأنوية">
          ② المعالجة المتوازية (Parallel Processing) ⚡
        </Heading>

        {/* Left: 100 Images Parallel Processing SVG */}
        <Place x={60} y={108} w={560} h={365} at={1}>
          <div className="p-3 rounded-2xl bg-[var(--surface-2)] border border-emerald-500/40 h-full flex items-center justify-center shadow-sm">
            <ParallelImagesSvg size={460} />
          </div>
        </Place>

        {/* Right: Definition + 100 Images Explanation */}
        <Place x={640} y={108} w={580} h={365} at={2}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-emerald-500/50 h-full flex flex-col justify-between shadow-md text-right font-sans" dir="rtl">
            <div>
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-2 mb-2.5">
                <span className="font-black text-sm text-emerald-400 flex items-center gap-2">
                  <span>⚡</span>
                  <span>ما هي المعالجة المتوازية؟</span>
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-950/40 text-emerald-300 text-[10px] font-mono font-bold border border-emerald-800">
                  Parallel Processing
                </span>
              </div>
              <p className="text-xs text-[var(--text)] font-bold leading-relaxed mb-3">
                تعني <span className="text-emerald-300">تنفيذ عدة عمليات بالتوازي</span> بدل تنفيذها واحدة بعد الأخرى، عندما تكون هذه العمليات قابلة للتنفيذ بشكل متوازٍ.
              </p>

              <div className="p-3 rounded-xl bg-[var(--board-bg)] border border-emerald-500/30 space-y-2 text-xs font-bold">
                <span className="font-black text-emerald-400 block">🖼️ مثال الـ 100 صورة:</span>
                <div className="text-[var(--muted)]">• المتتابعة: صورة 1 ➔ صورة 2 ➔ صورة 3 ... (بطيئة)</div>
                <div className="text-emerald-300">• المتوازية: نقسّم العمل على 4 مجموعات (1–25، 26–50، 51–75، 76–100) فتُنجز أجزاء متعددة في الوقت نفسه!</div>
              </div>
            </div>

            <div className="p-2.5 rounded-xl bg-emerald-950/30 border border-emerald-500/40 text-xs font-bold text-emerald-200 text-center">
              🎯 إنجاز مهام أكبر في وقت أقل عندما تكون المهام قابلة للتقسيم
            </div>
          </div>
        </Place>

        {/* Bottom: Zero Confusion Between Multi-Core & Parallel Processing */}
        <Place x={60} y={488} w={1160} h={172} at={3}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-amber-500/60 h-full flex flex-col justify-between shadow-md text-right font-sans" dir="rtl">
            <div className="flex items-center justify-between border-b border-[var(--border)] pb-1.5">
              <span className="font-black text-sm text-amber-400 flex items-center gap-2">
                <span>🛡️</span>
                <span>العلاقة والفرق الحاسم بين تعدد الأنوية والمعالجة المتوازية (مهم جداً):</span>
              </span>
              <span className="text-[10px] text-[var(--muted)] font-mono">Workers vs Work Distribution</span>
            </div>

            <div className="grid grid-cols-2 gap-4 my-1">
              <div className="p-2.5 rounded-xl bg-blue-950/30 border border-blue-500/40 flex items-center justify-between">
                <div>
                  <span className="font-black text-xs text-blue-400 block">👷 تعدد الأنوية (Multi-Core)</span>
                  <span className="text-xs text-[var(--text)] font-bold">يوفر وحدات معالجة متعددة = «عندي كام عامل؟»</span>
                </div>
                <span className="text-2xl">⚙️</span>
              </div>

              <div className="p-2.5 rounded-xl bg-emerald-950/30 border border-emerald-500/40 flex items-center justify-between">
                <div>
                  <span className="font-black text-xs text-emerald-400 block">📋 المعالجة المتوازية (Parallel)</span>
                  <span className="text-xs text-[var(--text)] font-bold">تستفيد من هذه الوحدات بالتوازي = «إزاي أوزع العمل بينهم؟»</span>
                </div>
                <span className="text-2xl">⚡</span>
              </div>
            </div>
          </div>
        </Place>
      </Scene>
    ),
  },

  // Slide 23: ③ التصميمات المتخصصة (Specialized Designs)
  {
    id: 'specialized-designs',
    title: '③ التصميمات المتخصصة (Specialized Designs)',
    scene: true,
    notes: (
      <>
        <p><b>③ التصميمات المتخصصة (Specialized Designs):</b></p>
        <p>بدلاً من معالج عام يفعل كل شيء، نصمم شريحة مصممة بكفاءة لمهمة معينة: مثل معالجة الرسومات، معالجة الفيديو (الترميز وفك الترميز)، ومعالجة الصور.</p>
        <p>إذن: التصميم المتخصص = تصميم العتاد ليناسب نوعاً محدداً من العمليات بكفاءة.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="بدلاً من معالج يفعل كل شيء: تصميم عتاد متخصص لمهام محددة بكفاءة وسرعة عالية">
          ③ التصميمات المتخصصة (Specialized Designs) 🎛️
        </Heading>

        {/* Left: Specialized Chips SVG */}
        <Place x={60} y={108} w={560} h={375} at={1}>
          <div className="p-3 rounded-2xl bg-[var(--surface-2)] border border-purple-500/40 h-full flex items-center justify-center shadow-sm">
            <SpecializedChipsSvg size={460} />
          </div>
        </Place>

        {/* Right: 3 Examples */}
        <Place x={640} y={108} w={580} h={375} at={2}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-purple-500/50 h-full flex flex-col justify-between shadow-md text-right font-sans" dir="rtl">
            <div>
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-2 mb-2.5">
                <span className="font-black text-sm text-purple-400 flex items-center gap-2">
                  <span>🎯</span>
                  <span>فكرة التصميم المتخصص وأمثلته في المنهج:</span>
                </span>
                <span className="text-[10px] text-[var(--muted)] font-mono">Specialized Hardware</span>
              </div>

              <p className="text-xs text-[var(--text)] font-bold leading-relaxed mb-2.5">
                بدل ما نقول «عايزين معالج يعمل كل حاجة»، نصمم <span className="text-purple-300">شريحة مصممة بكفاءة لمهمة معينة</span>:
              </p>

              <div className="space-y-2 text-xs font-bold">
                <div className="p-2.5 rounded-xl bg-[var(--board-bg)] border border-indigo-500/40">
                  <span className="text-indigo-300 font-black block mb-0.5">🎮 معالجة الرسومات:</span>
                  <span className="text-[var(--muted)]">شرائح مصممة لتكون فعالة جداً في عمليات الرسومات والحسابات المتوازية المرتبطة بها.</span>
                </div>
                <div className="p-2.5 rounded-xl bg-[var(--board-bg)] border border-purple-500/40">
                  <span className="text-purple-300 font-black block mb-0.5">🎬 معالجة الفيديو:</span>
                  <span className="text-[var(--muted)]">استخدام عتاد متخصص لتسريع عمليات معينة مرتبطة بترميز وفك ترميز الفيديو.</span>
                </div>
                <div className="p-2.5 rounded-xl bg-[var(--board-bg)] border border-cyan-500/40">
                  <span className="text-cyan-300 font-black block mb-0.5">🖼️ معالجة الصور:</span>
                  <span className="text-[var(--muted)]">تصميم وحدات أو شرائح متخصصة لتسريع عمليات معينة على الصور.</span>
                </div>
              </div>
            </div>
          </div>
        </Place>

        {/* Bottom Summary Banner */}
        <Place x={60} y={500} w={1160} h={160} at={3}>
          <div className="p-4 rounded-2xl bg-[var(--safe-soft)] border-2 border-[var(--safe)]/50 h-full flex flex-col justify-between text-right font-sans" dir="rtl">
            <span className="font-black text-sm text-[var(--safe)] block">
              🏁 خلاصة مسار الأداء الحديث (بجانب تصغير المكونات):
            </span>
            <div className="grid grid-cols-3 gap-3 text-xs font-bold">
              <div className="p-2.5 rounded-xl bg-[var(--board-bg)] border border-blue-500/40 text-blue-300 text-center">
                1️⃣ تعدد الأنوية = زيادة عدد وحدات المعالجة (العمال)
              </div>
              <div className="p-2.5 rounded-xl bg-[var(--board-bg)] border border-emerald-500/40 text-emerald-300 text-center">
                2️⃣ المعالجة المتوازية = تنفيذ العمليات معاً في نفس الوقت
              </div>
              <div className="p-2.5 rounded-xl bg-[var(--board-bg)] border border-purple-500/40 text-purple-300 text-center">
                3️⃣ التصميمات المتخصصة = عتاد مخصص لنوع معين من العمليات
              </div>
            </div>
          </div>
        </Place>
      </Scene>
    ),
  },
];
