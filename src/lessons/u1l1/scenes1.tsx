// Board scenes · Unit 1 · Lesson 1 · Evolution of IT & Social Transformation
import type { FrameDef } from '../../board/types';
import { Box, Doodle, Heading, Line, Num, Place, Scene, Txt, Underline } from '../../sketch/Sketch';
import { EniacMachineSvg, ItUmbrellaSvg, RetroPcSvg, VacuumTubeSvg, WhatsAppFlowSvg } from './visuals';

const STOPS = [
  'مفهوم IT والأمثلة الخمسة',
  'المراحل التاريخية الخمس',
  'قانون مور (Moore’s Law)',
  'الترانزستور والنظام الثنائي',
  'تيارات التسرب والنفق الكمومي',
  'تعدد الأنوية والمعالجة المتوازية',
  'التصميمات المتخصصة',
  'التغيرات الاجتماعية الخمسة',
  'القيادة الذاتية و AR / VR',
  'الحوسبة الكمومية والتقييم 🏁',
];

const STOP_PTS: [number, number][] = [
  [1100, 330], [900, 330], [700, 330], [500, 330], [300, 330],
  [300, 545], [500, 545], [700, 545], [900, 545], [1100, 545],
];

export const intro: FrameDef[] = [
  {
    id: 'cover',
    title: 'الغلاف',
    scene: true,
    notes: (
      <>
        <p><b>الدرس الأول: تطور تكنولوجيا المعلومات والتحول الاجتماعي</b></p>
        <p>الصف الثاني الثانوي (بكالوريا) · الفصل الأول: تكنولوجيا المعلومات والمجتمع.</p>
        <p>رحلة شاملة تبدأ بمفهوم تكنولوجيا المعلومات والمراحل الخمس لتطورها، مروراً بقانون مور والترانزستور وحدود التصغير وبدائل الأداء الحديث، وصولاً إلى التغيرات الاجتماعية الخمسة والتقنيات الناشئة.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Txt x={640} y={110} size={28} c="purple">الصف الثاني الثانوي · بكالوريا · الفصل الأول · الدرس الأول</Txt>
        <Txt x={640} y={205} size={58}>تطور تكنولوجيا المعلومات</Txt>
        <Txt x={640} y={272} size={46} c="blue">والتحول الاجتماعي</Txt>
        <Underline x={360} y={312} w={560} c="blue" />
        <Txt x={640} y={360} size={30} c="blue">Evolution of Information Technology & Social Transformation</Txt>

        {[
          ['💡', 'مفهوم IT والأمثلة'],
          ['⏳', 'المراحل الخمس للتطور'],
          ['📈', 'قانون مور والترانزستور'],
          ['⚙️', 'حدود التصغير والأنوية'],
          ['🌍', 'التحول والتقنيات الناشئة'],
        ].map(([icon, label], i) => (
          <Doodle
            key={label}
            x={1080 - i * 220}
            y={535}
            icon={icon}
            size={80}
            label={label}
            lsize={18}
            lc="blue"
            at={1}
            delay={i * 0.2}
          />
        ))}
      </Scene>
    ),
  },
  {
    id: 'journey',
    title: 'رحلة الدرس',
    scene: true,
    notes: (
      <>
        <p><b>خريطة محطات الدرس الكاملة:</b> 10 محطات تغطي الدرس بالكامل: مفهوم IT وأمثلته، المراحل التاريخية الخمس، قانون مور والترانزستور، حدود التصغير (تيار التسرب والنفق الكمومي)، بدائل الأداء (تعدد الأنوية والمعالجة المتوازية والتصميمات المتخصصة)، التغيرات الاجتماعية الخمسة، والتقنيات الناشئة (القيادة الذاتية وEdge وAR/VR والحوسبة الكمومية).</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading>خريطة محطات الدرس الكاملة 🗺️</Heading>
        <Box x={130} y={135} w={1020} h={95} c="pink" fill="pink" size={22} tc="ink">
          ❓ كيف تطورت تكنولوجيا المعلومات من الحواسب العملاقة حتى الحوسبة الكمومية؟ وكيف غيّرت حياة المجتمع؟
        </Box>
        <Line at={1} c="ink" sw={3} dashed pts={[...STOP_PTS.slice(0, 5), [200, 330], [140, 438], [200, 545], ...STOP_PTS.slice(5)]} />
        {STOP_PTS.map(([x, y], i) => (
          <span key={i} className="contents">
            <Num at={1} delay={i * 0.1} x={x} y={y} n={i + 1} c="purple" />
            <Txt at={1} delay={i * 0.1} x={x} y={y + 48} size={14}>{STOPS[i]}</Txt>
          </span>
        ))}
      </Scene>
    ),
  },
];

export const part1: FrameDef[] = [
  // Slide 3: ما المقصود بتكنولوجيا المعلومات ومثال الواتساب
  {
    id: 'it-definition',
    title: 'تكنولوجيا المعلومات يعني إيه؟ ومثال الواتساب',
    scene: true,
    notes: (
      <>
        <p><b>تكنولوجيا المعلومات (Information Technology - IT) يعني إيه؟</b></p>
        <p><b>تكنولوجيا المعلومات هي:</b> استخدام أجهزة وبرامج وشبكات وتقنيات مختلفة لجمع المعلومات ومعالجتها وتخزينها ونقلها ومشاركتها.</p>
        <p>يعني عندنا معلومات، ونستخدم التكنولوجيا علشان نتعامل مع المعلومات دي.</p>
        <p><b>مثال بسيط جدًا:</b> لما تبعت رسالة على واتساب:</p>
        <ol>
          <li>تكتب الرسالة (هاتف ذكي).</li>
          <li>يتم تخزينها/معالجتها (ذاكرة ومعالج).</li>
          <li>تنتقل عبر الشبكة (إنترنت وأبراج اتصال).</li>
          <li>تصل للشخص الآخر.</li>
        </ol>
        <p>كل التكنولوجيا المستخدمة في التعامل مع المعلومات دي تدخل ضمن تكنولوجيا المعلومات.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="التعريف العلمي لمصطلح (IT) · استخدام التكنولوجيا للتعامل مع المعلومات · سيناريو عملي لرسالة واتساب">
          تكنولوجيا المعلومات (Information Technology - IT) يعني إيه؟ 💡
        </Heading>

        {/* Top Concept Banner */}
        <Place x={60} y={115} w={1160} h={85} at={1}>
          <div className="p-3.5 rounded-2xl bg-[var(--surface-2)] border border-[var(--pen-blue)]/50 flex items-center justify-between shadow-sm text-right font-sans" dir="rtl">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-blue-500/20 border border-blue-500 flex items-center justify-center font-mono font-black text-xl text-blue-400">
                IT
              </div>
              <div>
                <span className="font-extrabold text-sm text-[var(--pen-blue)] block">
                  تكنولوجيا المعلومات هي:
                </span>
                <p className="text-xs text-[var(--text)] m-0 font-bold leading-relaxed">
                  استخدام أجهزة وبرامج وشبكات وتقنيات مختلفة لجمع المعلومات ومعالجتها وتخزينها ونقلها ومشاركتها.
                </p>
              </div>
            </div>
            <div className="px-3 py-1.5 rounded-xl bg-[var(--board-bg)] border border-[var(--border)] text-xs text-[var(--muted)] font-mono whitespace-nowrap">
              Information Technology (IT)
            </div>
          </div>
        </Place>

        {/* Left Card: يعني عندنا معلومات ونستخدم التكنولوجيا للتعامل معها */}
        <Place x={630} y={215} w={590} h={375} at={2}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border border-[var(--border)] h-full flex flex-col justify-between shadow-sm text-right font-sans" dir="rtl">
            <div>
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-2 mb-3">
                <span className="font-extrabold text-sm text-[var(--text)] flex items-center gap-2">
                  <span>🎯</span>
                  <span>المفهوم ببساطة شديدة:</span>
                </span>
                <span className="text-[11px] text-blue-400 font-bold">جوهر التعريف</span>
              </div>

              <div className="p-3 rounded-xl bg-blue-950/30 border border-blue-500/30 text-xs text-blue-300 font-bold leading-relaxed mb-3">
                يعني عندنا معلومات، ونستخدم التكنولوجيا علشان نتعامل مع المعلومات دي.
              </div>

              {/* 5 Core Actions */}
              <div className="space-y-2">
                <span className="text-xs font-black text-[var(--muted)] block">العمليات الخمس للتعامل مع المعلومات:</span>
                <div className="grid grid-cols-5 gap-1.5 text-center">
                  <div className="p-2 rounded-lg bg-[var(--board-bg)] border border-rose-500/40">
                    <span className="text-base block">📥</span>
                    <span className="text-[10.5px] font-bold text-[var(--text)]">جمعها</span>
                  </div>
                  <div className="p-2 rounded-lg bg-[var(--board-bg)] border border-purple-500/40">
                    <span className="text-base block">⚙️</span>
                    <span className="text-[10.5px] font-bold text-[var(--text)]">معالجتها</span>
                  </div>
                  <div className="p-2 rounded-lg bg-[var(--board-bg)] border border-blue-500/40">
                    <span className="text-base block">💾</span>
                    <span className="text-[10.5px] font-bold text-[var(--text)]">تخزينها</span>
                  </div>
                  <div className="p-2 rounded-lg bg-[var(--board-bg)] border border-emerald-500/40">
                    <span className="text-base block">🌐</span>
                    <span className="text-[10.5px] font-bold text-[var(--text)]">نقلها</span>
                  </div>
                  <div className="p-2 rounded-lg bg-[var(--board-bg)] border border-amber-500/40">
                    <span className="text-base block">👥</span>
                    <span className="text-[10.5px] font-bold text-[var(--text)]">مشاركتها</span>
                  </div>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-[var(--safe-soft)] border border-[var(--safe)]/40 text-xs text-[var(--safe)] font-bold mt-4 leading-relaxed">
                أي جهاز أو كود برمجي أو شبكة تساعد في إنجاز إحدى هذه العمليات الخمس يدخل مباشرة في تكنولوجيا المعلومات.
              </div>
            </div>

            <div className="text-[11px] text-[var(--muted)] text-left font-mono">
              Gather · Process · Store · Transmit · Share
            </div>
          </div>
        </Place>

        {/* Right Card: مثال بسيط جداً - لما تبعت رسالة على واتساب */}
        <Place x={60} y={215} w={550} h={375} at={3}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border border-[var(--border)] h-full flex flex-col justify-between shadow-sm text-right font-sans" dir="rtl">
            <div>
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-2 mb-2">
                <span className="font-extrabold text-sm text-emerald-400 flex items-center gap-2">
                  <span>💬</span>
                  <span>مثال بسيط جدًا: لما تبعت رسالة على واتساب</span>
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-950/40 text-emerald-300 text-[11px] font-bold">
                  تطبيق عملي
                </span>
              </div>

              {/* Two columns: 4 steps text on right + SVG diagram on left */}
              <div className="grid grid-cols-12 gap-2 items-center my-1">
                <div className="col-span-6 space-y-1.5 text-xs">
                  <div className="p-1.5 rounded-lg bg-[var(--board-bg)] border border-emerald-500/40 flex items-center gap-2">
                    <span className="text-emerald-400 font-bold">📱</span>
                    <span className="font-bold text-[11px] text-[var(--text)]">تكتب الرسالة</span>
                  </div>
                  <div className="text-center text-xs text-[var(--muted)]">⬇️</div>
                  <div className="p-1.5 rounded-lg bg-[var(--board-bg)] border border-blue-500/40 flex items-center gap-2">
                    <span className="text-blue-400 font-bold">💾</span>
                    <span className="font-bold text-[11px] text-[var(--text)]">يتم تخزينها/معالجتها</span>
                  </div>
                  <div className="text-center text-xs text-[var(--muted)]">⬇️</div>
                  <div className="p-1.5 rounded-lg bg-[var(--board-bg)] border border-purple-500/40 flex items-center gap-2">
                    <span className="text-purple-400 font-bold">🌐</span>
                    <span className="font-bold text-[11px] text-[var(--text)]">تنتقل عبر الشبكة</span>
                  </div>
                  <div className="text-center text-xs text-[var(--muted)]">⬇️</div>
                  <div className="p-1.5 rounded-lg bg-[var(--board-bg)] border border-emerald-500/40 flex items-center gap-2">
                    <span className="text-emerald-400 font-bold">📱</span>
                    <span className="font-bold text-[11px] text-[var(--text)]">تصل للشخص الآخر</span>
                  </div>
                </div>

                <div className="col-span-6 flex items-center justify-center">
                  <WhatsAppFlowSvg size={210} />
                </div>
              </div>

              <div className="p-2 rounded-xl bg-emerald-950/30 border border-emerald-500/30 text-xs font-bold text-emerald-300 text-center mt-1">
                كل التكنولوجيا المستخدمة في التعامل مع المعلومات دي تدخل ضمن تكنولوجيا المعلومات.
              </div>
            </div>

            <div className="p-2 rounded-xl bg-[var(--board-bg)] border border-[var(--border)] flex items-center justify-between text-xs text-[var(--muted)]">
              <span>المحطة التالية:</span>
              <span className="text-[var(--primary)] font-bold">أمثلة تكنولوجيا المعلومات الخمسة ➡️</span>
            </div>
          </div>
        </Place>

        {/* Bottom Banner */}
        <Place x={60} y={605} w={1160} h={60} at={4}>
          <div className="p-2.5 rounded-xl bg-[var(--board-bg)] border border-[var(--border)] flex items-center justify-between text-xs font-bold text-[var(--text)]" dir="rtl">
            <span className="flex items-center gap-2 text-blue-400">
              <span>📌</span>
              <span>الخلاصة: تكنولوجيا المعلومات ليست مجرد أجهزة، بل هي كل الوسائل التي تدير دورة حياة البيانات والمعلومات.</span>
            </span>
            <span className="text-xs text-[var(--muted)] font-mono">Definition & Practical Scenario</span>
          </div>
        </Place>
      </Scene>
    ),
  },

  // Slide 4: أمثلة على تكنولوجيا المعلومات (الخمس أمثلة المقررة)
  {
    id: 'it-examples',
    title: 'أمثلة على تكنولوجيا المعلومات',
    scene: true,
    notes: (
      <>
        <p><b>أمثلة على تكنولوجيا المعلومات:</b></p>
        <p><b>1. أجهزة الكمبيوتر:</b> تستخدم في: كتابة المستندات، تخزين البيانات، تشغيل البرامج، معالجة المعلومات.</p>
        <p><b>2. شبكات الكمبيوتر والإنترنت:</b> تسمح بنقل المعلومات بين الأجهزة. مثال: إرسال ملف من جهاز لجهاز أو الوصول إلى موقع على الإنترنت.</p>
        <p><b>3. الهواتف الذكية:</b> تتعامل مع المعلومات من خلال: التطبيقات، الإنترنت، الرسائل، الصور، الملفات.</p>
        <p><b>4. الحوسبة السحابية:</b> تسمح بتخزين ومعالجة البيانات باستخدام خدمات عبر الإنترنت بدل الاعتماد على الجهاز وحده. مثل تخزين الملفات على خدمة سحابية والوصول إليها من أجهزة مختلفة.</p>
        <p><b>5. قواعد البيانات:</b> تُستخدم لتخزين وتنظيم المعلومات بحيث يمكن البحث فيها واسترجاعها. مثال: مدرسة لديها قاعدة بيانات تحتوي على: الاسم + الصف + الدرجات + بيانات الحضور.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="الحواسب · الشبكات والإنترنت · الهواتف الذكية · الحوسبة السحابية · قواعد البيانات">
          أمثلة على تكنولوجيا المعلومات 💻🌐📱☁️🗄️
        </Heading>

        {/* Top 3 Examples Row */}
        <Place x={60} y={110} w={1160} h={240} at={1}>
          <div className="grid grid-cols-3 gap-3 h-full font-sans text-right" dir="rtl">
            {/* 1. أجهزة الكمبيوتر */}
            <div className="p-3.5 rounded-2xl bg-[var(--surface-2)] border border-blue-500/40 flex flex-col justify-between shadow-sm">
              <div>
                <div className="flex items-center gap-2 border-b border-[var(--border)] pb-2 mb-2">
                  <span className="text-2xl">💻</span>
                  <span className="font-extrabold text-sm text-blue-400">1. أجهزة الكمبيوتر</span>
                </div>
                <span className="text-xs font-black text-[var(--muted)] block mb-1.5">تُستخدم في:</span>
                <ul className="text-xs text-[var(--text)] font-bold space-y-1 pr-4 list-disc m-0">
                  <li>كتابة المستندات.</li>
                  <li>تخزين البيانات.</li>
                  <li>تشغيل البرامج.</li>
                  <li>معالجة المعلومات.</li>
                </ul>
              </div>
              <div className="text-[10px] text-blue-400/80 font-mono text-left">Hardware & Computation</div>
            </div>

            {/* 2. شبكات الكمبيوتر والإنترنت */}
            <div className="p-3.5 rounded-2xl bg-[var(--surface-2)] border border-emerald-500/40 flex flex-col justify-between shadow-sm">
              <div>
                <div className="flex items-center gap-2 border-b border-[var(--border)] pb-2 mb-2">
                  <span className="text-2xl">🌐</span>
                  <span className="font-extrabold text-sm text-emerald-400">2. شبكات الكمبيوتر والإنترنت</span>
                </div>
                <p className="text-xs text-[var(--text)] font-bold leading-relaxed mb-2">
                  تسمح بنقل المعلومات بين الأجهزة.
                </p>
                <div className="p-2 rounded-xl bg-[var(--board-bg)] border border-emerald-500/30 text-xs text-emerald-300">
                  <span className="font-black block mb-0.5">مثال:</span>
                  إرسال ملف من جهاز لجهاز، أو الوصول إلى موقع على الإنترنت.
                </div>
              </div>
              <div className="text-[10px] text-emerald-400/80 font-mono text-left">Networks & Data Transfer</div>
            </div>

            {/* 3. الهواتف الذكية */}
            <div className="p-3.5 rounded-2xl bg-[var(--surface-2)] border border-amber-500/40 flex flex-col justify-between shadow-sm">
              <div>
                <div className="flex items-center gap-2 border-b border-[var(--border)] pb-2 mb-2">
                  <span className="text-2xl">📱</span>
                  <span className="font-extrabold text-sm text-amber-400">3. الهواتف الذكية</span>
                </div>
                <span className="text-xs font-black text-[var(--muted)] block mb-1.5">تتعامل مع المعلومات من خلال:</span>
                <div className="grid grid-cols-2 gap-1.5 text-center text-[11px] font-bold">
                  <span className="p-1 rounded-lg bg-[var(--board-bg)] border border-[var(--border)] text-[var(--text)]">التطبيقات</span>
                  <span className="p-1 rounded-lg bg-[var(--board-bg)] border border-[var(--border)] text-[var(--text)]">الإنترنت</span>
                  <span className="p-1 rounded-lg bg-[var(--board-bg)] border border-[var(--border)] text-[var(--text)]">الرسائل</span>
                  <span className="p-1 rounded-lg bg-[var(--board-bg)] border border-[var(--border)] text-[var(--text)]">الصور والملفات</span>
                </div>
              </div>
              <div className="text-[10px] text-amber-400/80 font-mono text-left">Smartphones & Mobile Data</div>
            </div>
          </div>
        </Place>

        {/* Bottom 2 Examples Row */}
        <Place x={60} y={360} w={1160} h={235} at={2}>
          <div className="grid grid-cols-2 gap-3 h-full font-sans text-right" dir="rtl">
            {/* 4. الحوسبة السحابية */}
            <div className="p-3.5 rounded-2xl bg-[var(--surface-2)] border border-cyan-500/40 flex flex-col justify-between shadow-sm">
              <div>
                <div className="flex items-center justify-between border-b border-[var(--border)] pb-2 mb-2">
                  <span className="font-extrabold text-sm text-cyan-400 flex items-center gap-2">
                    <span className="text-2xl">☁️</span>
                    <span>4. الحوسبة السحابية</span>
                  </span>
                  <span className="text-[11px] text-cyan-300 font-mono font-bold">Cloud Computing</span>
                </div>
                <p className="text-xs text-[var(--text)] font-bold leading-relaxed mb-2">
                  تسمح بتخزين ومعالجة البيانات باستخدام خدمات عبر الإنترنت بدل الاعتماد على الجهاز وحده.
                </p>
                <div className="p-2 rounded-xl bg-cyan-950/30 border border-cyan-500/30 text-xs text-cyan-300">
                  <span className="font-black block mb-0.5">مثال:</span>
                  تخزين الملفات على خدمة سحابية والوصول إليها من أجهزة مختلفة.
                </div>
              </div>
              <div className="text-[10px] text-cyan-400/80 font-mono text-left">Online Storage & Processing</div>
            </div>

            {/* 5. قواعد البيانات */}
            <div className="p-3.5 rounded-2xl bg-[var(--surface-2)] border border-purple-500/40 flex flex-col justify-between shadow-sm">
              <div>
                <div className="flex items-center justify-between border-b border-[var(--border)] pb-2 mb-2">
                  <span className="font-extrabold text-sm text-purple-400 flex items-center gap-2">
                    <span className="text-2xl">🗄️</span>
                    <span>5. قواعد البيانات</span>
                  </span>
                  <span className="text-[11px] text-purple-300 font-mono font-bold">Databases</span>
                </div>
                <p className="text-xs text-[var(--text)] font-bold leading-relaxed mb-2">
                  تُستخدم لتخزين وتنظيم المعلومات بحيث يمكن البحث فيها واسترجاعها بسهولة.
                </p>
                <div className="p-2 rounded-xl bg-purple-950/30 border border-purple-500/30 text-xs text-purple-200">
                  <span className="font-black block mb-0.5">مثال واقعي:</span>
                  مدرسة لديها قاعدة بيانات تحتوي على: (الاسم + الصف + الدرجات + بيانات الحضور).
                </div>
              </div>
              <div className="text-[10px] text-purple-400/80 font-mono text-left">Organized Structured Data</div>
            </div>
          </div>
        </Place>

        {/* Bottom Banner */}
        <Place x={60} y={605} w={1160} h={60} at={3}>
          <div className="p-2.5 rounded-xl bg-[var(--board-bg)] border border-[var(--border)] flex items-center justify-between text-xs font-bold text-[var(--text)]" dir="rtl">
            <span className="flex items-center gap-2 text-[var(--primary)]">
              <span>💡</span>
              <span>الأمثلة الخمسة تشترك في أنها أنظمة تقنية تساعدنا في جمع وحفظ ونقل ومشاركة المعلومات.</span>
            </span>
            <span className="text-xs text-[var(--muted)] font-mono">5 Essential Examples of IT</span>
          </div>
        </Place>
      </Scene>
    ),
  },

  // Slide 5: خلي بالك من نقطة مهمة + الربط بعنوان الدرس
  {
    id: 'it-scope',
    title: 'تنبيه مهم: مفهوم IT والربط بعنوان الدرس',
    scene: true,
    notes: (
      <>
        <p><b>خلي بالك من نقطة مهمة:</b></p>
        <p>تكنولوجيا المعلومات مش معناها الكمبيوتر بس. الكمبيوتر جزء من تكنولوجيا المعلومات.</p>
        <p>وكذلك: الإنترنت + الشبكات + البرامج + قواعد البيانات + الحوسبة السحابية + الأجهزة الذكية كلها أمثلة مرتبطة بتكنولوجيا المعلومات.</p>
        <p><b>احفظها ببساطة:</b> تكنولوجيا المعلومات = التكنولوجيا التي نستخدمها للتعامل مع المعلومات.</p>
        <p><b>ومن هنا نفهم عنوان الدرس:</b></p>
        <p><b>تطور تكنولوجيا المعلومات:</b> يعني تطور الأجهزة والبرامج والشبكات والتقنيات التي نتعامل بها مع المعلومات عبر الزمن، وهذا التطور أدى إلى تغيرات كبيرة في المجتمع.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="الكمبيوتر جزء من تكنولوجيا المعلومات وليس كلها · المظلة الكبرى · فهم عنوان الدرس والتحول الاجتماعي">
          ⚠️ خلي بالك من نقطة مهمة: تكنولوجيا المعلومات مش كمبيوتر بس!
        </Heading>

        {/* Top Warning Banner */}
        <Place x={60} y={115} w={1160} h={85} at={1}>
          <div className="p-3.5 rounded-2xl bg-[var(--surface-2)] border-2 border-amber-500/60 flex items-center justify-between shadow-sm text-right font-sans" dir="rtl">
            <div className="flex items-center gap-3">
              <span className="text-3xl">⚠️</span>
              <div>
                <span className="font-black text-sm text-amber-400 block">خلي بالك من نقطة مهمة:</span>
                <p className="text-xs text-[var(--text)] m-0 font-extrabold leading-relaxed">
                  تكنولوجيا المعلومات مش معناها الكمبيوتر بس! الكمبيوتر جزء من تكنولوجيا المعلومات.
                </p>
              </div>
            </div>
            <div className="px-3 py-1.5 rounded-xl bg-amber-950/40 border border-amber-500/40 text-xs text-amber-300 font-mono font-bold whitespace-nowrap">
              Crucial Distinction
            </div>
          </div>
        </Place>

        {/* Left Card: المظلة الشاملة لـ IT + الرسم التوضيحي */}
        <Place x={630} y={215} w={590} h={375} at={2}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border border-[var(--border)] h-full flex flex-col justify-between shadow-sm text-right font-sans" dir="rtl">
            <div>
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-2 mb-2">
                <span className="font-extrabold text-sm text-[var(--text)] flex items-center gap-2">
                  <span>☂️</span>
                  <span>المظلة الشاملة لتكنولوجيا المعلومات:</span>
                </span>
                <span className="text-[11px] text-amber-400 font-bold">مكونات المنظومة</span>
              </div>

              {/* Two columns inside card */}
              <div className="grid grid-cols-12 gap-2 items-center my-1">
                <div className="col-span-6 space-y-2">
                  <div className="p-2.5 rounded-xl bg-[var(--board-bg)] border border-[var(--border)] text-xs leading-relaxed text-[var(--muted)]">
                    <span className="font-black text-amber-400 block mb-1">وكذلك:</span>
                    الإنترنت + الشبكات + البرامج + قواعد البيانات + الحوسبة السحابية + الأجهزة الذكية كلها أمثلة مرتبطة بتكنولوجيا المعلومات.
                  </div>

                  <div className="p-2.5 rounded-xl bg-amber-950/30 border border-amber-500/40 text-xs text-amber-300 font-black text-center">
                    احفظها ببساطة:
                    <div className="text-[11px] text-[var(--text)] font-extrabold mt-1">
                      تكنولوجيا المعلومات = التكنولوجيا التي نستخدمها للتعامل مع المعلومات.
                    </div>
                  </div>
                </div>

                <div className="col-span-6 flex items-center justify-center">
                  <ItUmbrellaSvg size={225} />
                </div>
              </div>
            </div>

            <div className="text-[11px] text-[var(--muted)] text-left font-mono">
              IT Scope · Computers are Just One Part
            </div>
          </div>
        </Place>

        {/* Right Card: ومن هنا نفهم عنوان الدرس */}
        <Place x={60} y={215} w={550} h={375} at={3}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-emerald-500/50 h-full flex flex-col justify-between shadow-sm text-right font-sans" dir="rtl">
            <div>
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-2 mb-2.5">
                <span className="font-extrabold text-sm text-emerald-400 flex items-center gap-2">
                  <span>📖</span>
                  <span>ومن هنا نفهم عنوان الدرس:</span>
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-950/40 text-emerald-300 text-[11px] font-bold">
                  ربط المفاهيم
                </span>
              </div>

              <div className="p-3 rounded-xl bg-[var(--board-bg)] border border-[var(--border)] mb-3">
                <span className="font-black text-xs text-emerald-400 block mb-1">تطور تكنولوجيا المعلومات يعني:</span>
                <p className="text-xs text-[var(--text)] font-bold m-0 leading-relaxed">
                  تطور الأجهزة والبرامج والشبكات والتقنيات التي نتعامل بها مع المعلومات عبر الزمن، وهذا التطور أدى إلى تغيرات كبيرة في المجتمع.
                </p>
              </div>

              {/* 3 Chain steps */}
              <div className="space-y-2 text-xs">
                <div className="p-2 rounded-lg bg-[var(--board-bg)] border border-blue-500/30 flex items-center gap-2">
                  <span className="text-blue-400 font-black">١</span>
                  <span className="font-bold text-[var(--text)]">تطور الأدوات والتقنيات عبر الزمن (من الستينيات حتى اليوم).</span>
                </div>
                <div className="p-2 rounded-lg bg-[var(--board-bg)] border border-amber-500/30 flex items-center gap-2">
                  <span className="text-amber-400 font-black">٢</span>
                  <span className="font-bold text-[var(--text)]">تغير أسلوب تعامل الإنسان مع البيانات والمعلومات.</span>
                </div>
                <div className="p-2 rounded-lg bg-[var(--board-bg)] border border-emerald-500/30 flex items-center gap-2">
                  <span className="text-emerald-400 font-black">٣</span>
                  <span className="font-bold text-emerald-400">إحداث تحول وتغيرات عميقة في بنية المجتمع وحياة الناس.</span>
                </div>
              </div>
            </div>

            <div className="p-2.5 rounded-xl bg-[var(--board-bg)] border border-[var(--border)] flex items-center justify-between text-xs text-[var(--muted)]">
              <span>المحطة التالية:</span>
              <span className="text-[var(--pen-purple)] font-bold">فكرة الدرس وبدء الرحلة التاريخية ➡️</span>
            </div>
          </div>
        </Place>

        {/* Bottom Banner */}
        <Place x={60} y={605} w={1160} h={60} at={4}>
          <div className="p-2.5 rounded-xl bg-[var(--board-bg)] border border-[var(--border)] flex items-center justify-between text-xs font-bold text-[var(--text)]" dir="rtl">
            <span className="flex items-center gap-2 text-amber-400">
              <span>💡</span>
              <span>تطور التكنولوجيا أدى لتغير التعامل مع المعلومات، وهذا التغير هو المحرك الرئيسي للتحول الاجتماعي.</span>
            </span>
            <span className="text-xs text-[var(--muted)] font-mono">The Big Picture & Lesson Title</span>
          </div>
        </Place>
      </Scene>
    ),
  },

  // Slide 6: أولاً: فكرة الدرس ببساطة والتحول الاجتماعي
  {
    id: 'intro-concept',
    title: 'أولاً · فكرة الدرس ببساطة والتحول الاجتماعي',
    scene: true,
    notes: (
      <>
        <p><b>أولاً: فكرة الدرس ببساطة:</b></p>
        <p>تخيّل إنك رجعت بالزمن حوالي 50 أو 60 سنة. كان الكمبيوتر جهازاً ضخماً جداً، والإنترنت غير موجود بالشكل الذي نعرفه اليوم، والتواصل كان يعتمد بدرجة كبيرة على الوسائل التقليدية.</p>
        <p><b>مسار تطور تكنولوجيا المعلومات:</b></p>
        <p>الحواسب الأولى ➔ الحواسب الشخصية ➔ الإنترنت والويب ➔ الهواتف الذكية ➔ الحوسبة السحابية ➔ البيانات الضخمة والذكاء الاصطناعي والتقنيات الناشئة.</p>
        <p>ومع كل مرحلة لم يتغير الجهاز فقط، وإنما تغيرت طريقة حياة الناس وتواصلهم وعملهم وتعليمهم وتسوقهم ودفعهم للأموال.</p>
        <p><b>الفكرة المحورية:</b> تطور التكنولوجيا ➔ ظهور تقنيات جديدة ➔ تغير طريقة استخدام الناس للتكنولوجيا ➔ حدوث تحول في المجتمع.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="الرجوع بالزمن 60 عاماً · تغيّر الجهاز وتغيّرت معه طريقة حياة المجتمع كله">
          أولاً: فكرة الدرس ببساطة ⏳
        </Heading>

        {/* Top Row: Time Machine Hook + Core Formula */}
        <Place x={60} y={110} w={680} h={90} at={1}>
          <div className="p-3 rounded-2xl bg-[var(--surface-2)] border border-[var(--pen-purple)]/40 flex items-center justify-between shadow-sm text-right font-sans h-full" dir="rtl">
            <div className="flex items-center gap-3">
              <span className="text-3xl">🕰️</span>
              <div>
                <span className="font-extrabold text-xs text-[var(--pen-purple)] block">تخيّل إنك رجعت بالزمن حوالي 50 أو 60 سنة:</span>
                <p className="text-[11px] text-[var(--text)] m-0 font-bold leading-relaxed">
                  كان الكمبيوتر جهازاً ضخماً جداً، والإنترنت غير موجود بالشكل الحالي، والتواصل يعتمد بدرجة كبيرة على الوسائل التقليدية.
                </p>
              </div>
            </div>
            <div className="px-2.5 py-1 rounded-xl bg-[var(--board-bg)] border border-[var(--border)] text-[10px] text-[var(--muted)] font-mono whitespace-nowrap">
              -60 Years
            </div>
          </div>
        </Place>

        {/* Top Right: Core Equation Box */}
        <Place x={760} y={110} w={460} h={90} at={1}>
          <div className="p-3 rounded-2xl bg-[var(--surface-2)] border-2 border-[var(--pen-blue)] shadow-sm text-right font-sans h-full flex flex-col justify-between" dir="rtl">
            <div className="flex items-center justify-between border-b border-[var(--border)] pb-1">
              <span className="font-black text-xs text-[var(--pen-blue)] flex items-center gap-1.5">
                <span>💡</span>
                <span>المعادلة المحورية للدرس:</span>
              </span>
              <span className="text-[10px] text-blue-400 font-mono font-bold">The Formula</span>
            </div>
            <div className="text-[11px] font-black text-emerald-400 text-center leading-snug">
              تطور التكنولوجيا ➔ تقنيات جديدة ➔ تغير استخدام الناس ➔ تحول في المجتمع
            </div>
          </div>
        </Place>

        {/* 6 Evolution Steps Pathway Strip */}
        <Place x={60} y={212} w={1160} h={115} at={2}>
          <div className="p-3 rounded-2xl bg-[var(--surface-2)] border border-[var(--border)] h-full flex flex-col justify-between shadow-sm text-right font-sans" dir="rtl">
            <div className="flex items-center justify-between border-b border-[var(--border)] pb-1.5">
              <span className="font-black text-xs text-[var(--primary)] flex items-center gap-2">
                <span>📈</span>
                <span>مع مرور الوقت، تكنولوجيا المعلومات تطورت على مراحل:</span>
              </span>
              <span className="text-[11px] text-[var(--muted)] font-bold">المسار التقني</span>
            </div>

            <div className="grid grid-cols-6 gap-2 my-1">
              {[
                { title: 'الحواسب الأولى', icon: '🏛️', color: 'rose' },
                { title: 'الحواسب الشخصية', icon: '💻', color: 'blue' },
                { title: 'الإنترنت والويب', icon: '🌐', color: 'emerald' },
                { title: 'الهواتف الذكية', icon: '📱', color: 'amber' },
                { title: 'الحوسبة السحابية', icon: '☁️', color: 'cyan' },
                { title: 'البيانات والذكاء الاصطناعي', icon: '🧠', color: 'purple' },
              ].map((step, idx) => (
                <div key={idx} className="p-1.5 rounded-xl bg-[var(--board-bg)] border border-[var(--border)] text-center flex flex-col items-center justify-center gap-0.5 shadow-xs">
                  <span className="text-lg">{step.icon}</span>
                  <span className="font-bold text-[10.5px] text-[var(--text)] leading-tight">{step.title}</span>
                </div>
              ))}
            </div>
          </div>
        </Place>

        {/* Illustrated Social Transformation Box */}
        <Place x={60} y={338} w={1160} h={255} at={3}>
          <div className="p-3.5 rounded-2xl bg-[var(--surface-2)] border-2 border-emerald-500/50 h-full flex flex-col justify-between shadow-md text-right font-sans" dir="rtl">
            <div>
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-1.5 mb-2">
                <span className="font-black text-xs text-emerald-400 flex items-center gap-2">
                  <span>🌍</span>
                  <span>ومع كل مرحلة لم يتغير الجهاز فقط، وإنما تغيرت طريقة حياة الناس:</span>
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-950/40 text-emerald-300 text-[10px] font-mono font-bold border border-emerald-800">
                  Social Transformation
                </span>
              </div>

              {/* 4 Pillars of Daily Life with Visual Badges */}
              <div className="grid grid-cols-4 gap-3 my-1">
                {/* 1. العمل والتواصل */}
                <div className="p-3 rounded-xl bg-[var(--board-bg)] border border-blue-500/40 text-right">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-xl">💼</span>
                    <span className="font-black text-xs text-blue-400">العمل والتواصل</span>
                  </div>
                  <span className="text-[11px] text-[var(--muted)] block">من المكاتب والأوراق الرسمية</span>
                  <span className="text-[11px] font-extrabold text-emerald-400 block mt-1">➔ إلى العمل الرقمي والتواصل الفوري</span>
                </div>

                {/* 2. التعليم والمعرفة */}
                <div className="p-3 rounded-xl bg-[var(--board-bg)] border border-emerald-500/40 text-right">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-xl">📚</span>
                    <span className="font-black text-xs text-emerald-400">التعليم والمعرفة</span>
                  </div>
                  <span className="text-[11px] text-[var(--muted)] block">من الكتب والمكتبات المحدودة</span>
                  <span className="text-[11px] font-extrabold text-blue-400 block mt-1">➔ إلى المعرفة العالمية المفتوحة بنقرة</span>
                </div>

                {/* 3. التسوق والتجارة */}
                <div className="p-3 rounded-xl bg-[var(--board-bg)] border border-amber-500/40 text-right">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-xl">🛒</span>
                    <span className="font-black text-xs text-amber-400">التسوق والتجارة</span>
                  </div>
                  <span className="text-[11px] text-[var(--muted)] block">من المتاجر والأسواق التقليدية فقط</span>
                  <span className="text-[11px] font-extrabold text-rose-400 block mt-1">➔ إلى المتاجر الإلكترونية العالمية 24/7</span>
                </div>

                {/* 4. دفع الأموال والخدمات */}
                <div className="p-3 rounded-xl bg-[var(--board-bg)] border border-purple-500/40 text-right">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-xl">💳</span>
                    <span className="font-black text-xs text-purple-400">دفع الأموال والمالية</span>
                  </div>
                  <span className="text-[11px] text-[var(--muted)] block">من النقد الورقي وطوابير الانتظار</span>
                  <span className="text-[11px] font-extrabold text-cyan-400 block mt-1">➔ إلى المحافظ والمدفوعات الإلكترونية</span>
                </div>
              </div>
            </div>

            <div className="p-2 rounded-xl bg-[var(--safe-soft)] border border-[var(--safe)]/40 text-xs font-bold text-[var(--safe)] text-center">
              🎯 المعادلة واضحة: التقنية تتطور ➔ الاستخدام يتغير ➔ المجتمع يتحول جذرياً في العمل والتعليم والتسوق ودفع الأموال.
            </div>
          </div>
        </Place>

        {/* Bottom Banner */}
        <Place x={60} y={605} w={1160} h={60} at={4}>
          <div className="p-2.5 rounded-xl bg-[var(--board-bg)] border border-[var(--border)] flex items-center justify-between text-xs font-bold text-[var(--text)]" dir="rtl">
            <span className="flex items-center gap-2 text-[var(--primary)]">
              <span>🚀</span>
              <span>الكتاب يقسم هذا التطور التاريخي إلى خمس مراحل رئيسية سنفهم كل واحدة منها بالرسومات التوضيحية والشرح التفصيلي.</span>
            </span>
            <span className="text-xs text-[var(--muted)] font-mono">5 Historical Eras</span>
          </div>
        </Place>
      </Scene>
    ),
  },

  // Slide 7: المرحلة الأولى: الأربعينيات والستينيات
  {
    id: 'era-1',
    title: 'المرحلة الأولى: الأربعينيات والستينيات',
    scene: true,
    notes: (
      <>
        <p><b>1 مراحل تطور تكنولوجيا المعلومات - الكتاب يقسم التطور إلى خمس مراحل رئيسية:</b></p>
        <p><b>المرحلة الأولى: الأربعينيات والستينيات:</b></p>
        <p><b>ظهر خلالها:</b></p>
        <ul>
          <li>الحواسب الإلكترونية.</li>
          <li>ومن أمثلتها ENIAC.</li>
          <li>استخدام الصمامات المفرغة.</li>
          <li>وكانت الحواسب في ذلك الوقت ضخمة جداً، وكان استخدامها أساساً في الأغراض العسكرية والحسابات العلمية.</li>
        </ul>
        <p><b>يعني إيه؟</b></p>
        <ul>
          <li>الكمبيوتر وقتها لم يكن جهازاً شخصياً تضعه على مكتبك.</li>
          <li>كان جهازاً ضخماً يشغل مساحة كبيرة، واستخدامه كان محدوداً في جهات ومؤسسات معينة.</li>
        </ul>
        <p><b>أثر هذه المرحلة على المجتمع:</b> بدأ استخدام الحواسب في المجالات العسكرية والعلمية.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="الحواسب الإلكترونية الأولى · الصمامات المفرغة · حاسب ENIAC · الأغراض العسكرية والعلمية">
          1 · المرحلة الأولى: الأربعينيات والستينيات 🏛️
        </Heading>

        {/* Top Era Banner */}
        <Place x={60} y={115} w={1160} h={85} at={1}>
          <div className="p-3.5 rounded-2xl bg-[var(--surface-2)] border border-rose-500/40 flex items-center justify-between shadow-sm text-right font-sans" dir="rtl">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-rose-500/20 border border-rose-500 flex items-center justify-center font-mono font-black text-xl text-rose-400">
                1
              </div>
              <div>
                <span className="font-extrabold text-sm text-rose-400 block">المرحلة الأولى: الأربعينيات والستينيات</span>
                <p className="text-xs text-[var(--text)] m-0 font-bold leading-relaxed">
                  بداية عصر الحوسبة الإلكترونية باستخدام الصمامات المفرغة والآلات العملاقة في المؤسسات.
                </p>
              </div>
            </div>
            <div className="px-3 py-1.5 rounded-xl bg-[var(--board-bg)] border border-[var(--border)] text-xs text-[var(--muted)] font-mono whitespace-nowrap">
              1940s – 1960s · Vacuum Tubes & ENIAC
            </div>
          </div>
        </Place>

        {/* Left Card: ظهر خلالها + الرسومات التوضيحية */}
        <Place x={630} y={215} w={590} h={375} at={2}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border border-[var(--border)] h-full flex flex-col justify-between shadow-sm text-right font-sans" dir="rtl">
            <div>
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-2 mb-2.5">
                <span className="font-extrabold text-sm text-[var(--text)] flex items-center gap-2">
                  <span>⚙️</span>
                  <span>ظهر خلال هذه المرحلة:</span>
                </span>
                <span className="text-[11px] text-rose-400 font-bold">الخصائص والرسومات التوضيحية</span>
              </div>

              {/* Two columns inside card */}
              <div className="grid grid-cols-12 gap-3 items-center">
                <div className="col-span-7 space-y-2">
                  <div className="p-2 rounded-xl bg-[var(--board-bg)] border border-[var(--border)] flex items-start gap-2">
                    <span className="text-rose-400 font-bold text-xs">✦</span>
                    <div>
                      <span className="font-bold text-xs text-[var(--text)] block">الحواسب الإلكترونية:</span>
                      <span className="text-[10px] text-[var(--muted)]">آلات حسابية إلكترونية بدائية ضخمة.</span>
                    </div>
                  </div>

                  <div className="p-2 rounded-xl bg-[var(--board-bg)] border border-[var(--border)] flex items-start gap-2">
                    <span className="text-rose-400 font-bold text-xs">✦</span>
                    <div>
                      <span className="font-bold text-xs text-[var(--text)] block">ومن أمثلتها حاسب ENIAC:</span>
                      <span className="text-[10px] text-[var(--muted)]">أول حاسوب إلكتروني رقمي للأغراض العامة.</span>
                    </div>
                  </div>

                  <div className="p-2 rounded-xl bg-[var(--board-bg)] border border-[var(--border)] flex items-start gap-2">
                    <span className="text-rose-400 font-bold text-xs">✦</span>
                    <div>
                      <span className="font-bold text-xs text-[var(--text)] block">استخدام الصمامات المفرغة:</span>
                      <span className="text-[10px] text-[var(--muted)]">المكون الأساسي لتوصيل الدوائر الإلكترونية.</span>
                    </div>
                  </div>

                  <div className="p-2 rounded-xl bg-rose-950/30 border border-rose-500/30 text-[11px] text-rose-300 font-bold">
                    وكانت الحواسب في ذلك الوقت ضخمة جداً، واستخدامها أساساً في الأغراض العسكرية والحسابات العلمية.
                  </div>
                </div>

                <div className="col-span-5 flex flex-col items-center justify-center p-2.5 rounded-xl bg-[var(--board-bg)] border border-rose-500/30 text-center">
                  <EniacMachineSvg size={140} />
                  <div className="w-full flex items-center justify-center gap-1.5 mt-1">
                    <VacuumTubeSvg size={45} />
                    <div className="text-right">
                      <span className="text-[10px] font-black text-rose-400 block">حاسب ENIAC</span>
                      <span className="text-[9px] text-[var(--muted)] block">صمامات مفرغة متوهجة</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="text-[11px] text-[var(--muted)] text-left font-mono">
              Electronic Computers · ENIAC · Vacuum Tubes
            </div>
          </div>
        </Place>

        {/* Right Card: يعني إيه؟ وأثرها على المجتمع */}
        <Place x={60} y={215} w={550} h={375} at={3}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border border-[var(--border)] h-full flex flex-col justify-between shadow-sm text-right font-sans" dir="rtl">
            <div>
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-2 mb-3">
                <span className="font-extrabold text-sm text-[var(--pen-blue)] flex items-center gap-2">
                  <span>🔍</span>
                  <span>يعني إيه؟</span>
                </span>
                <span className="px-2 py-0.5 rounded-full bg-blue-950/40 text-blue-300 text-[11px] font-bold">
                  طبيعة الاستخدام
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-[var(--board-bg)] border border-[var(--border)] text-xs text-[var(--text)] leading-relaxed space-y-2 mb-3">
                <div className="flex items-center gap-2 text-rose-400 font-bold">
                  <span>❌</span>
                  <span>الكمبيوتر وقتها لم يكن جهازاً شخصياً تضعه على مكتبك!</span>
                </div>
                <div className="flex items-center gap-2 text-[var(--text)]">
                  <span>🏢</span>
                  <span>كان جهازاً ضخماً يشغل مساحة كبيرة (غرفة كاملة أو مبنى).</span>
                </div>
                <div className="flex items-center gap-2 text-[var(--muted)]">
                  <span>🔒</span>
                  <span>استخدامه كان محدوداً في جهات ومؤسسات معينة فقط.</span>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-[var(--safe-soft)] border border-[var(--safe)]/40 text-right">
                <span className="font-black text-xs text-[var(--safe)] block mb-1 flex items-center gap-1.5">
                  <span>🌍</span>
                  <span>أثر هذه المرحلة على المجتمع:</span>
                </span>
                <p className="text-xs text-[var(--text)] font-bold m-0 leading-relaxed">
                  بدأ استخدام الحواسب في المجالات العسكرية والعلمية.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2 mt-3 text-center text-[10.5px] font-bold">
                <div className="p-1.5 rounded-lg bg-[var(--board-bg)] border border-[var(--border)] text-rose-400">
                  🏛️ مؤسسات عسكرية
                </div>
                <div className="p-1.5 rounded-lg bg-[var(--board-bg)] border border-[var(--border)] text-blue-400">
                  🔬 حسابات علمية
                </div>
                <div className="p-1.5 rounded-lg bg-[var(--board-bg)] border border-[var(--border)] text-amber-400">
                  🚫 غير متاح للأفراد
                </div>
              </div>
            </div>

            <div className="p-2.5 rounded-xl bg-[var(--board-bg)] border border-[var(--border)] flex items-center justify-between text-xs text-[var(--muted)]">
              <span>المرحلة القادمة:</span>
              <span className="text-[var(--pen-blue)] font-bold">2 · السبعينيات والثمانينيات (الحواسب الشخصية) ➡️</span>
            </div>
          </div>
        </Place>

        {/* Bottom Banner */}
        <Place x={60} y={605} w={1160} h={60} at={4}>
          <div className="p-2.5 rounded-xl bg-[var(--board-bg)] border border-[var(--border)] flex items-center justify-between text-xs font-bold text-[var(--text)]" dir="rtl">
            <span className="flex items-center gap-2 text-rose-400">
              <span>📌</span>
              <span>الخلاصة: في الأربعينيات والستينيات، كان الحاسب آلة عملاقة مخصصة للمؤسسات العسكرية والعلمية فقط.</span>
            </span>
            <span className="text-xs text-[var(--muted)] font-mono">Giant Machines for Big Institutions</span>
          </div>
        </Place>
      </Scene>
    ),
  },

  // Slide 8: المرحلة الثانية: السبعينيات والثمانينيات
  {
    id: 'era-2',
    title: 'المرحلة الثانية: السبعينيات والثمانينيات',
    scene: true,
    notes: (
      <>
        <p><b>2 السبعينيات والثمانينيات:</b></p>
        <p>هنا بدأ ظهور الحواسب الشخصية (PCs) وانتشار استخدامها.</p>
        <p>بدل ما يكون الكمبيوتر جهازاً ضخماً تستخدمه مؤسسة فقط، أصبح من الممكن أن يمتلكه الأفراد.</p>
        <p><b>النتيجة؟</b> بدأ الأفراد في استخدام الحاسب على نطاق أوسع.</p>
        <p><b>يعني انتقلنا من:</b> الكمبيوتر = جهاز للمؤسسات والمتخصصين، <b>إلى:</b> الكمبيوتر = جهاز يمكن أن يستخدمه الفرد.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="ظهور الحواسب الشخصية (PCs) · انتقال الكمبيوتر من احتكار المؤسسات إلى أيدي الأفراد">
          2 · المرحلة الثانية: السبعينيات والثمانينيات 💻
        </Heading>

        {/* Top Era Banner */}
        <Place x={60} y={115} w={1160} h={85} at={1}>
          <div className="p-3.5 rounded-2xl bg-[var(--surface-2)] border border-blue-500/40 flex items-center justify-between shadow-sm text-right font-sans" dir="rtl">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-blue-500/20 border border-blue-500 flex items-center justify-center font-mono font-black text-xl text-blue-400">
                2
              </div>
              <div>
                <span className="font-extrabold text-sm text-blue-400 block">المرحلة الثانية: السبعينيات والثمانينيات</span>
                <p className="text-xs text-[var(--text)] m-0 font-bold leading-relaxed">
                  ثورة الحواسب الشخصية (Personal Computers - PCs) وانتقال الحاسب للمنازل والمكاتب.
                </p>
              </div>
            </div>
            <div className="px-3 py-1.5 rounded-xl bg-[var(--board-bg)] border border-[var(--border)] text-xs text-[var(--muted)] font-mono whitespace-nowrap">
              1970s – 1980s · Rise of PCs
            </div>
          </div>
        </Place>

        {/* Left Card: ما حدث والنتيجة + الرسم التوضيحي للـ PC */}
        <Place x={630} y={215} w={590} h={375} at={2}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border border-[var(--border)] h-full flex flex-col justify-between shadow-sm text-right font-sans" dir="rtl">
            <div>
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-2 mb-2.5">
                <span className="font-extrabold text-sm text-[var(--text)] flex items-center gap-2">
                  <span>⚡</span>
                  <span>التحول التقني في السبعينيات والثمانينيات:</span>
                </span>
                <span className="text-[11px] text-blue-400 font-bold">الحاسب الشخصي المصور</span>
              </div>

              <div className="grid grid-cols-12 gap-3 items-center">
                <div className="col-span-7 space-y-2">
                  <div className="p-2 rounded-xl bg-[var(--board-bg)] border border-[var(--border)]">
                    <span className="font-black text-xs text-blue-400 block mb-0.5">ظهور الحواسب الشخصية (PCs):</span>
                    <p className="text-[11px] text-[var(--text)] m-0 leading-relaxed font-bold">
                      هنا بدأ ظهور الحواسب الشخصية (PCs) وانتشار استخدامها.
                    </p>
                  </div>

                  <div className="p-2 rounded-xl bg-[var(--primary-soft)] border border-[var(--primary)]/30">
                    <span className="font-black text-xs text-[var(--primary)] block mb-0.5">امتلاك الأفراد:</span>
                    <p className="text-[11px] text-[var(--text)] m-0 leading-relaxed font-bold">
                      بدل ما يكون الكمبيوتر جهازاً ضخماً تستخدمه مؤسسة فقط، أصبح من الممكن أن يمتلكه الأفراد.
                    </p>
                  </div>

                  <div className="p-2 rounded-xl bg-[var(--safe-soft)] border border-[var(--safe)]/40">
                    <span className="font-black text-xs text-[var(--safe)] block mb-0.5 flex items-center gap-1.5">
                      <span>🎯</span>
                      <span>النتيجة؟</span>
                    </span>
                    <p className="text-[11px] text-[var(--text)] m-0 leading-relaxed font-black">
                      بدأ الأفراد في استخدام الحاسب على نطاق أوسع.
                    </p>
                  </div>
                </div>

                <div className="col-span-5 flex flex-col items-center justify-center p-2 rounded-xl bg-[var(--board-bg)] border border-blue-500/30 text-center">
                  <RetroPcSvg size={145} />
                  <span className="text-[10px] font-black text-blue-400 mt-1 block">الحاسب الشخصي (PC)</span>
                  <span className="text-[9px] text-[var(--muted)] block">شاشة CRT وفلوبي ديسك على المكتب</span>
                </div>
              </div>
            </div>

            <div className="text-[11px] text-[var(--muted)] text-left font-mono">
              From Mainframes to Personal Desktops
            </div>
          </div>
        </Place>

        {/* Right Card: يعني انتقلنا من ➔ إلى */}
        <Place x={60} y={215} w={550} h={375} at={3}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border border-[var(--border)] h-full flex flex-col justify-between shadow-sm text-right font-sans" dir="rtl">
            <div>
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-2 mb-3">
                <span className="font-extrabold text-sm text-[var(--pen-blue)] flex items-center gap-2">
                  <span>🔄</span>
                  <span>يعني انتقلنا من ➔ إلى:</span>
                </span>
                <span className="px-2 py-0.5 rounded-full bg-blue-950/40 text-blue-300 text-[11px] font-bold">
                  التحول الجوهري
                </span>
              </div>

              <div className="space-y-3 my-1">
                <div className="p-3 rounded-xl bg-rose-950/30 border border-rose-500/30 text-right">
                  <span className="text-[10px] text-rose-400 font-black block mb-1">الوضع السابق:</span>
                  <div className="font-black text-xs text-[var(--text)] flex items-center gap-2">
                    <span className="text-rose-400 text-base">🏢</span>
                    <span>الكمبيوتر = جهاز للمؤسسات والمتخصصين</span>
                  </div>
                </div>

                <div className="text-center font-black text-sm text-blue-400 my-0.5">
                  ⬇️ حدوث التحول الاجتماعي ⬇️
                </div>

                <div className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/30 text-right">
                  <span className="text-[10px] text-emerald-400 font-black block mb-1">الوضع الجديد:</span>
                  <div className="font-black text-xs text-emerald-300 flex items-center gap-2">
                    <span className="text-emerald-400 text-base">👤💻</span>
                    <span>الكمبيوتر = جهاز يمكن أن يستخدمه الفرد</span>
                  </div>
                </div>
              </div>

              <div className="p-2.5 rounded-xl bg-[var(--board-bg)] border border-[var(--border)] text-xs text-[var(--muted)] flex items-center gap-2 mt-2">
                <span>💡</span>
                <span>أصبح لكل موظف أو باحث حاسوبه الخاص المستقل على مكتبه.</span>
              </div>
            </div>

            <div className="p-2.5 rounded-xl bg-[var(--board-bg)] border border-[var(--border)] flex items-center justify-between text-xs text-[var(--muted)]">
              <span>المرحلة القادمة:</span>
              <span className="text-[var(--pen-green)] font-bold">3 · التسعينيات (الإنترنت والويب) ➡️</span>
            </div>
          </div>
        </Place>

        {/* Bottom Banner */}
        <Place x={60} y={605} w={1160} h={60} at={4}>
          <div className="p-2.5 rounded-xl bg-[var(--board-bg)] border border-[var(--border)] flex items-center justify-between text-xs font-bold text-[var(--text)]" dir="rtl">
            <span className="flex items-center gap-2 text-blue-400">
              <span>💡</span>
              <span>السبعينيات والثمانينيات: بداية دخول الحاسوب إلى المنازل والمكاتب الصغيرة، وبدء ثورة الأفراد الرقمية.</span>
            </span>
            <span className="text-xs text-[var(--muted)] font-mono">Personal Computing Revolution</span>
          </div>
        </Place>
      </Scene>
    ),
  },
];
