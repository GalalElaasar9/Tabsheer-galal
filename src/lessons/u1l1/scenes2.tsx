// Board scenes · Unit 1 · Lesson 1 · Eras 3, 4, 5 and Master Comparison Table
import type { FrameDef } from '../../board/types';
import { Heading, Place, Scene } from '../../sketch/Sketch';
import { CloudAiSvg, CloudPhotoFlowSvg, EvolutionStrip, SmartphoneSvg, WebInternetSvg } from './visuals';

export const part2: FrameDef[] = [
  {
    id: 'era-3',
    title: 'المرحلة الثالثة: التسعينيات',
    scene: true,
    notes: (
      <>
        <p><b>3 التسعينيات:</b></p>
        <p><b>حدث تطور مهم جداً:</b></p>
        <ul>
          <li>ظهور الإنترنت والويب.</li>
          <li>وأصبح الإنترنت متاحاً للاستخدام التجاري.</li>
          <li>وبالتالي أصبح الوصول إلى المعلومات عالمياً وأسهل.</li>
          <li>كما انتشر البريد الإلكتروني.</li>
        </ul>
        <p><b>الأثر على المجتمع:</b></p>
        <ul>
          <li>بدل أن تكون المعلومات موجودة في أماكن محدودة، أصبح بإمكان الناس الوصول إليها من خلال الإنترنت.</li>
          <li>وأصبح التواصل الإلكتروني أسرع وأسهل.</li>
        </ul>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="ظهور الإنترنت والويب · الاستخدام التجاري والبريد الإلكتروني · الانفتاح المعلوماتي العالمي">
          3 · المرحلة الثالثة: التسعينيات 🌐
        </Heading>

        {/* Top Era Banner */}
        <Place x={60} y={115} w={1160} h={85} at={1}>
          <div className="p-3.5 rounded-2xl bg-[var(--surface-2)] border border-emerald-500/40 flex items-center justify-between shadow-sm text-right font-sans" dir="rtl">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/20 border border-emerald-500 flex items-center justify-center font-mono font-black text-xl text-emerald-400">
                3
              </div>
              <div>
                <span className="font-extrabold text-sm text-emerald-400 block">المرحلة الثالثة: التسعينيات</span>
                <p className="text-xs text-[var(--text)] m-0 font-bold leading-relaxed">
                  ثورة شبكة الإنترنت العالمية وظهور الويب والبريد الإلكتروني والاستخدام التجاري.
                </p>
              </div>
            </div>
            <div className="px-3 py-1.5 rounded-xl bg-[var(--board-bg)] border border-[var(--border)] text-xs text-[var(--muted)] font-mono whitespace-nowrap">
              1990s · Internet & Web Revolution
            </div>
          </div>
        </Place>

        {/* Left Card: حدث تطور مهم جداً + الرسم التوضيحي للويب والإيميل */}
        <Place x={630} y={215} w={590} h={375} at={2}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border border-[var(--border)] h-full flex flex-col justify-between shadow-sm text-right font-sans" dir="rtl">
            <div>
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-2 mb-2.5">
                <span className="font-extrabold text-sm text-[var(--text)] flex items-center gap-2">
                  <span>⚡</span>
                  <span>حدث تطور مهم جداً:</span>
                </span>
                <span className="text-[11px] text-emerald-400 font-bold">الشبكة والبريد الإلكتروني</span>
              </div>

              {/* Two columns: text on right + Web/Email SVG illustration on left */}
              <div className="grid grid-cols-12 gap-3 items-center">
                {/* Text column (col 7) */}
                <div className="col-span-7 space-y-2">
                  <div className="p-2 rounded-xl bg-[var(--board-bg)] border border-[var(--border)] flex items-start gap-2">
                    <span className="text-emerald-400 font-bold text-xs">✦</span>
                    <div>
                      <span className="font-bold text-xs text-[var(--text)] block">ظهور الإنترنت والويب:</span>
                      <span className="text-[10px] text-[var(--muted)]">ربط الحواسيب حول العالم عبر شبكة WWW.</span>
                    </div>
                  </div>

                  <div className="p-2 rounded-xl bg-[var(--board-bg)] border border-[var(--border)] flex items-start gap-2">
                    <span className="text-emerald-400 font-bold text-xs">✦</span>
                    <div>
                      <span className="font-bold text-xs text-[var(--text)] block">الاستخدام التجاري:</span>
                      <span className="text-[10px] text-[var(--muted)]">أصبح متاحاً للشركات والمؤسسات والجمهور.</span>
                    </div>
                  </div>

                  <div className="p-2 rounded-xl bg-[var(--board-bg)] border border-[var(--border)] flex items-start gap-2">
                    <span className="text-emerald-400 font-bold text-xs">✦</span>
                    <div>
                      <span className="font-bold text-xs text-[var(--text)] block">سهولة الوصول للمعلومات:</span>
                      <span className="text-[10px] text-[var(--muted)]">أصبح الوصول إلى المعلومات عالمياً وأسهل.</span>
                    </div>
                  </div>

                  <div className="p-2 rounded-xl bg-emerald-950/30 border border-emerald-500/30 flex items-center gap-1.5 text-[11px] font-bold text-emerald-300">
                    <span>✉️</span>
                    <span>كما انتشر البريد الإلكتروني (Email) للتواصل السريع.</span>
                  </div>
                </div>

                {/* Illustrated Web & Email SVG (col 5) */}
                <div className="col-span-5 flex flex-col items-center justify-center p-2 rounded-xl bg-[var(--board-bg)] border border-emerald-500/30 text-center">
                  <WebInternetSvg size={145} />
                  <span className="text-[10px] font-black text-emerald-400 mt-1 block">متصفح الويب والبريد</span>
                  <span className="text-[9px] text-[var(--muted)] block">اتصال عالمي ومعلومات مفتوحة</span>
                </div>
              </div>
            </div>

            <div className="text-[11px] text-[var(--muted)] text-left font-mono">
              World Wide Web · Commercial Internet · Email
            </div>
          </div>
        </Place>

        {/* Right Card: الأثر على المجتمع */}
        <Place x={60} y={215} w={550} h={375} at={3}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border border-[var(--border)] h-full flex flex-col justify-between shadow-sm text-right font-sans" dir="rtl">
            <div>
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-2 mb-3">
                <span className="font-extrabold text-sm text-[var(--safe)] flex items-center gap-2">
                  <span>🌍</span>
                  <span>الأثر على المجتمع:</span>
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-950/40 text-emerald-300 text-[11px] font-bold">
                  الانفتاح المعلوماتي
                </span>
              </div>

              <div className="space-y-3 my-1">
                {/* Impact point 1 */}
                <div className="p-3.5 rounded-xl bg-[var(--board-bg)] border border-emerald-500/30 flex items-start gap-3">
                  <span className="text-2xl">🌐</span>
                  <div>
                    <span className="font-bold text-xs text-[var(--text)] block mb-1">الوصول المفتوح للمعلومات:</span>
                    <p className="text-xs text-[var(--text)] font-bold m-0 leading-relaxed">
                      بدل أن تكون المعلومات موجودة في أماكن محدودة، أصبح بإمكان الناس الوصول إليها من خلال الإنترنت.
                    </p>
                  </div>
                </div>

                {/* Impact point 2 */}
                <div className="p-3.5 rounded-xl bg-[var(--board-bg)] border border-blue-500/30 flex items-start gap-3">
                  <span className="text-2xl">⚡</span>
                  <div>
                    <span className="font-bold text-xs text-[var(--text)] block mb-1">سرعة وسهولة التراسل:</span>
                    <p className="text-xs text-[var(--text)] font-bold m-0 leading-relaxed">
                      وأصبح التواصل الإلكتروني أسرع وأسهل بكثير من البريد الورقي التقليدي.
                    </p>
                  </div>
                </div>
              </div>

              {/* 3 Visual Badges */}
              <div className="grid grid-cols-3 gap-2 mt-3 text-center text-[10.5px] font-bold">
                <div className="p-1.5 rounded-lg bg-[var(--board-bg)] border border-[var(--border)] text-emerald-400">
                  📚 معلومات عالمية
                </div>
                <div className="p-1.5 rounded-lg bg-[var(--board-bg)] border border-[var(--border)] text-blue-400">
                  ✉️ تواصل إلكتروني
                </div>
                <div className="p-1.5 rounded-lg bg-[var(--board-bg)] border border-[var(--border)] text-amber-400">
                  🏢 استخدام تجاري
                </div>
              </div>
            </div>

            <div className="p-2.5 rounded-xl bg-[var(--board-bg)] border border-[var(--border)] flex items-center justify-between text-xs text-[var(--muted)]">
              <span>المرحلة القادمة:</span>
              <span className="text-[var(--pen-amber)] font-bold">4 · العقد الأول من الألفية (الهواتف الذكية) ➡️</span>
            </div>
          </div>
        </Place>

        {/* Bottom Banner */}
        <Place x={60} y={605} w={1160} h={60} at={4}>
          <div className="p-2.5 rounded-xl bg-[var(--board-bg)] border border-[var(--border)] flex items-center justify-between text-xs font-bold text-[var(--text)]" dir="rtl">
            <span className="flex items-center gap-2 text-emerald-400">
              <span>💡</span>
              <span>التسعينيات: كسر الحواجز المكانية؛ المعلومات والرسائل أصبحت تنتقل حول كوكب الأرض في ثوانٍ معدودة.</span>
            </span>
            <span className="text-xs text-[var(--muted)] font-mono">Global Information Accessibility</span>
          </div>
        </Place>
      </Scene>
    ),
  },
  {
    id: 'era-4',
    title: 'المرحلة الرابعة: العقد الأول من الألفية',
    scene: true,
    notes: (
      <>
        <p><b>4 العقد الأول من الألفية:</b></p>
        <p>ظهور الهواتف الذكية (مثل الآيفون).</p>
        <p><b>التحول الكبير:</b></p>
        <ul>
          <li>الإنترنت أصبح موجوداً مع الشخص أينما ذهب تقريباً.</li>
          <li>ولم يعد مرتبطاً بجهاز كمبيوتر في المنزل أو العمل.</li>
        </ul>
        <p><b>النتيجة:</b> أصبح الوصول إلى المعلومات والخدمات أسرع وأسهل في أي وقت وأي مكان.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="ظهور الهواتف الذكية · الآيفون · الإنترنت المتنقل في الجيب · خدمات ومعلومات 24/7">
          4 · المرحلة الرابعة: العقد الأول من الألفية (2000 – 2010) 📱
        </Heading>

        {/* Top Era Banner */}
        <Place x={60} y={115} w={1160} h={85} at={1}>
          <div className="p-3.5 rounded-2xl bg-[var(--surface-2)] border border-amber-500/40 flex items-center justify-between shadow-sm text-right font-sans" dir="rtl">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-500 flex items-center justify-center font-mono font-black text-xl text-amber-400">
                4
              </div>
              <div>
                <span className="font-extrabold text-sm text-amber-400 block">المرحلة الرابعة: العقد الأول من الألفية (2000 – 2010)</span>
                <p className="text-xs text-[var(--text)] m-0 font-bold leading-relaxed">
                  ثورة الهواتف الذكية (Smartphones) وانتقال الإنترنت من مكاتب العمل والمنازل إلى جيب الإنسان.
                </p>
              </div>
            </div>
            <div className="px-3 py-1.5 rounded-xl bg-[var(--board-bg)] border border-[var(--border)] text-xs text-[var(--muted)] font-mono whitespace-nowrap">
              2000s · The Smartphone Era
            </div>
          </div>
        </Place>

        {/* Left Card: ظهور الهواتف الذكية + الرسم التوضيحي للهاتف الذكي */}
        <Place x={630} y={215} w={590} h={375} at={2}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border border-[var(--border)] h-full flex flex-col justify-between shadow-sm text-right font-sans" dir="rtl">
            <div>
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-2 mb-2.5">
                <span className="font-extrabold text-sm text-[var(--text)] flex items-center gap-2">
                  <span>📱</span>
                  <span>القفزة النقالة الكبرى:</span>
                </span>
                <span className="text-[11px] text-amber-400 font-bold">الهواتف الذكية المصورة</span>
              </div>

              {/* Two columns: text on right + Smartphone SVG on left */}
              <div className="grid grid-cols-12 gap-3 items-center">
                {/* Text column (col 7) */}
                <div className="col-span-7 space-y-2">
                  <div className="p-2 rounded-xl bg-[var(--board-bg)] border border-[var(--border)]">
                    <span className="font-black text-xs text-amber-400 block mb-0.5">ظهور الهواتف الذكية:</span>
                    <p className="text-[11px] text-[var(--text)] m-0 leading-relaxed font-bold">
                      ظهور الهواتف الذكية (مثل الآيفون) وشاشات اللمس والتطبيقات.
                    </p>
                  </div>

                  <div className="p-2 rounded-xl bg-amber-950/30 border border-amber-500/30">
                    <span className="font-black text-xs text-amber-300 block mb-0.5">التحول الكبير:</span>
                    <ul className="text-[10.5px] text-[var(--text)] m-0 pr-4 leading-relaxed font-bold list-disc">
                      <li>الإنترنت أصبح موجوداً مع الشخص أينما ذهب تقريباً.</li>
                      <li>ولم يعد مرتبطاً بجهاز كمبيوتر في المنزل أو العمل.</li>
                    </ul>
                  </div>

                  <div className="p-2 rounded-xl bg-[var(--safe-soft)] border border-[var(--safe)]/40">
                    <span className="font-black text-xs text-[var(--safe)] block mb-0.5 flex items-center gap-1.5">
                      <span>🎯</span>
                      <span>النتيجة المباشرة:</span>
                    </span>
                    <p className="text-[11px] text-[var(--text)] m-0 leading-relaxed font-black">
                      أصبح الوصول إلى المعلومات والخدمات أسرع وأسهل في أي وقت وأي مكان.
                    </p>
                  </div>
                </div>

                {/* Illustrated Smartphone SVG (col 5) */}
                <div className="col-span-5 flex flex-col items-center justify-center p-2 rounded-xl bg-[var(--board-bg)] border border-amber-500/30 text-center">
                  <SmartphoneSvg size={110} />
                  <span className="text-[10px] font-black text-amber-400 mt-1 block">الهاتف الذكي (الآيفون)</span>
                  <span className="text-[9px] text-[var(--muted)] block">الإنترنت في جيبك 24/7</span>
                </div>
              </div>
            </div>

            <div className="text-[11px] text-[var(--muted)] text-left font-mono">
              Smartphones · Mobile Internet · Any Time, Any Where
            </div>
          </div>
        </Place>

        {/* Right Card: مقارنة التحول الاجتماعي (قبل وبعد) */}
        <Place x={60} y={215} w={550} h={375} at={3}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border border-[var(--border)] h-full flex flex-col justify-between shadow-sm text-right font-sans" dir="rtl">
            <div>
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-2 mb-3">
                <span className="font-extrabold text-sm text-[var(--pen-amber)] flex items-center gap-2">
                  <span>🔄</span>
                  <span>التحول من الكمبيوتر المكتبي إلى المحمول في الجيب:</span>
                </span>
                <span className="px-2 py-0.5 rounded-full bg-amber-950/40 text-amber-300 text-[11px] font-bold">
                  حرية الحركة
                </span>
              </div>

              {/* Comparison Visual Cards */}
              <div className="space-y-3 my-1">
                <div className="p-3 rounded-xl bg-[var(--board-bg)] border border-[var(--border)]">
                  <span className="text-[10px] text-[var(--muted)] font-black block mb-1">في التسعينيات (كمبيوتر ثابت):</span>
                  <div className="text-xs text-[var(--text)] font-bold flex items-center gap-2">
                    <span className="text-lg">🖥️</span>
                    <span>تنتظر حتى تعود لمنزلك أو مكتبك لفتح الحاسب واستخدام الإنترنت.</span>
                  </div>
                </div>

                <div className="text-center font-black text-sm text-amber-400 my-0.5">
                  ⬇️ القفزة الذكية مع الهواتف ⬇️
                </div>

                <div className="p-3 rounded-xl bg-amber-950/30 border border-amber-500/40">
                  <span className="text-[10px] text-amber-400 font-black block mb-1">العقد الأول وما بعده (هاتف بالجيب):</span>
                  <div className="text-xs text-amber-200 font-bold flex items-center gap-2">
                    <span className="text-lg">📱</span>
                    <span>الإنترنت مصاحب لك في الشارع، المواصلات، السفر.. في أي لحظة!</span>
                  </div>
                </div>
              </div>

              <div className="p-2.5 rounded-xl bg-[var(--board-bg)] border border-[var(--border)] text-xs text-[var(--muted)] flex items-center gap-2 mt-2">
                <span>⚡</span>
                <span>تطبيقات الخرائط، الدفع، التراسل، والتصوير أصبحت كلها مدمجة في جهاز واحد.</span>
              </div>
            </div>

            <div className="p-2.5 rounded-xl bg-[var(--board-bg)] border border-[var(--border)] flex items-center justify-between text-xs text-[var(--muted)]">
              <span>المرحلة القادمة:</span>
              <span className="text-[var(--pen-cyan)] font-bold">5 · العقد الثاني وما بعده (السحابة والذكاء) ➡️</span>
            </div>
          </div>
        </Place>

        {/* Bottom Banner */}
        <Place x={60} y={605} w={1160} h={60} at={4}>
          <div className="p-2.5 rounded-xl bg-[var(--board-bg)] border border-[var(--border)] flex items-center justify-between text-xs font-bold text-[var(--text)]" dir="rtl">
            <span className="flex items-center gap-2 text-amber-400">
              <span>💡</span>
              <span>العقد الأول من الألفية: الإنترنت تحول من خدمة تجلس لها خصيصاً إلى هواء رقمي يرافقك في كل خطوة.</span>
            </span>
            <span className="text-xs text-[var(--muted)] font-mono">Mobile Connectivity Revolution</span>
          </div>
        </Place>
      </Scene>
    ),
  },
  {
    id: 'era-5',
    title: 'المرحلة الخامسة: العقد الثاني من الألفية وما بعده',
    scene: true,
    notes: (
      <>
        <p><b>5 العقد الثاني من الألفية وما بعده:</b></p>
        <p><b>انتشرت الحوسبة السحابية (Cloud Computing):</b></p>
        <p>أصبح من الممكن تقديم موارد تكنولوجيا المعلومات كخدمات عبر الإنترنت.</p>
        <p><b>وفي نفس الفترة تطورت:</b></p>
        <ul>
          <li>البيانات الضخمة (Big Data).</li>
          <li>الذكاء الاصطناعي (AI).</li>
          <li>خدمات تكنولوجيا المعلومات عبر الإنترنت.</li>
          <li>التقنيات الحديثة والناشئة.</li>
        </ul>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="الحوسبة السحابية · البيانات الضخمة · الذكاء الاصطناعي والتقنيات الحديثة والناشئة">
          5 · المرحلة الخامسة: العقد الثاني من الألفية وما بعده ☁️
        </Heading>

        {/* Top Era Banner */}
        <Place x={60} y={115} w={1160} h={85} at={1}>
          <div className="p-3.5 rounded-2xl bg-[var(--surface-2)] border border-cyan-500/40 flex items-center justify-between shadow-sm text-right font-sans" dir="rtl">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/20 border border-cyan-500 flex items-center justify-center font-mono font-black text-xl text-cyan-400">
                5
              </div>
              <div>
                <span className="font-extrabold text-sm text-cyan-400 block">المرحلة الخامسة: العقد الثاني من الألفية وما بعده (2010 – حتى اليوم)</span>
                <p className="text-xs text-[var(--text)] m-0 font-bold leading-relaxed">
                  عصر الحوسبة السحابية والبيانات الضخمة والذكاء الاصطناعي والخدمات الرقمية الذكية.
                </p>
              </div>
            </div>
            <div className="px-3 py-1.5 rounded-xl bg-[var(--board-bg)] border border-[var(--border)] text-xs text-[var(--muted)] font-mono whitespace-nowrap">
              2010s & Beyond · Cloud & AI Era
            </div>
          </div>
        </Place>

        {/* Left Card: انتشرت الحوسبة السحابية + الرسم التوضيحي للسحابة والـ AI */}
        <Place x={630} y={215} w={590} h={375} at={2}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border border-[var(--border)] h-full flex flex-col justify-between shadow-sm text-right font-sans" dir="rtl">
            <div>
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-2 mb-2.5">
                <span className="font-extrabold text-sm text-[var(--text)] flex items-center gap-2">
                  <span>☁️</span>
                  <span>انتشرت الحوسبة السحابية:</span>
                </span>
                <span className="text-[11px] text-cyan-400 font-bold">Cloud & AI المصور</span>
              </div>

              {/* Two columns: text on right + Cloud/AI SVG on left */}
              <div className="grid grid-cols-12 gap-3 items-center">
                {/* Text column (col 7) */}
                <div className="col-span-7 space-y-2.5">
                  <div className="p-2.5 rounded-xl bg-cyan-950/30 border border-cyan-500/30">
                    <span className="font-black text-xs text-cyan-300 block mb-1">المفهوم الأساسي للسحابة:</span>
                    <p className="text-xs text-[var(--text)] m-0 leading-relaxed font-bold">
                      أصبح من الممكن تقديم موارد تكنولوجيا المعلومات كخدمات عبر الإنترنت.
                    </p>
                  </div>

                  <div className="p-2.5 rounded-xl bg-[var(--board-bg)] border border-[var(--border)] text-[11px] text-[var(--muted)] space-y-1.5 font-bold">
                    <div className="flex items-start gap-1.5">
                      <span className="text-cyan-400 font-bold">✓</span>
                      <span>لا حاجة لشراء خوادم وسيرفرات باهظة محلياً.</span>
                    </div>
                    <div className="flex items-start gap-1.5">
                      <span className="text-cyan-400 font-bold">✓</span>
                      <span>الوصول لقوة المعالجة والمساحات بنقرة زر.</span>
                    </div>
                    <div className="flex items-start gap-1.5">
                      <span className="text-cyan-400 font-bold">✓</span>
                      <span>موارد تكنولوجيا المعلومات متاحة كخدمات مرنة.</span>
                    </div>
                  </div>
                </div>

                {/* Illustrated Cloud & AI SVG (col 5) */}
                <div className="col-span-5 flex flex-col items-center justify-center p-2 rounded-xl bg-[var(--board-bg)] border border-cyan-500/30 text-center">
                  <CloudAiSvg size={145} />
                  <span className="text-[10px] font-black text-cyan-400 mt-1 block">السحابة والذكاء والبيانات</span>
                  <span className="text-[9px] text-[var(--muted)] block">خوادم افتراضية وخدمات رقمية</span>
                </div>
              </div>
            </div>

            <div className="text-[11px] text-[var(--muted)] text-left font-mono">
              Infrastructure as a Service · Cloud Computing
            </div>
          </div>
        </Place>

        {/* Right Card: وفي نفس الفترة تطورت */}
        <Place x={60} y={215} w={550} h={375} at={3}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border border-[var(--border)] h-full flex flex-col justify-between shadow-sm text-right font-sans" dir="rtl">
            <div>
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-2 mb-2.5">
                <span className="font-extrabold text-sm text-[var(--pen-purple)] flex items-center gap-2">
                  <span>🚀</span>
                  <span>وفي نفس الفترة تطورت:</span>
                </span>
                <span className="px-2 py-0.5 rounded-full bg-purple-950/40 text-purple-300 text-[11px] font-bold">
                  التقنيات الحديثة والناشئة
                </span>
              </div>

              {/* 4 Key Pillars */}
              <div className="space-y-2">
                <div className="p-2 rounded-xl bg-[var(--board-bg)] border-r-4 border-r-blue-500 border border-[var(--border)] flex items-center gap-2.5">
                  <span className="text-lg">📊</span>
                  <div>
                    <span className="font-black text-xs text-[var(--text)]">البيانات الضخمة (Big Data)</span>
                    <span className="text-[10px] text-[var(--muted)] block">تحليل ومعالجة كميات هائلة من البيانات المعقدة.</span>
                  </div>
                </div>

                <div className="p-2 rounded-xl bg-[var(--board-bg)] border-r-4 border-r-purple-500 border border-[var(--border)] flex items-center gap-2.5">
                  <span className="text-lg">🧠</span>
                  <div>
                    <span className="font-black text-xs text-[var(--text)]">الذكاء الاصطناعي (AI)</span>
                    <span className="text-[10px] text-[var(--muted)] block">النماذج التوليدية، التعلم الآلي، وأتمتة القرارات الذكية.</span>
                  </div>
                </div>

                <div className="p-2 rounded-xl bg-[var(--board-bg)] border-r-4 border-r-emerald-500 border border-[var(--border)] flex items-center gap-2.5">
                  <span className="text-lg">🌐</span>
                  <div>
                    <span className="font-black text-xs text-[var(--text)]">خدمات تكنولوجيا المعلومات عبر الإنترنت</span>
                    <span className="text-[10px] text-[var(--muted)] block">التطبيقات السحابية الشاملة وحلول الأعمال الفورية.</span>
                  </div>
                </div>

                <div className="p-2 rounded-xl bg-[var(--board-bg)] border-r-4 border-r-amber-500 border border-[var(--border)] flex items-center gap-2.5">
                  <span className="text-lg">⚡</span>
                  <div>
                    <span className="font-black text-xs text-[var(--text)]">التقنيات الحديثة والناشئة</span>
                    <span className="text-[10px] text-[var(--muted)] block">إنترنت الأشياء، البلوك تشين، والأنظمة المستقلة.</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-2 rounded-xl bg-[var(--board-bg)] border border-[var(--border)] flex items-center justify-between text-xs text-[var(--muted)]">
              <span>المحطة التالية:</span>
              <span className="text-cyan-400 font-bold">تفصيل الحوسبة السحابية ومثال الصورة ➡️</span>
            </div>
          </div>
        </Place>

        {/* Bottom Banner */}
        <Place x={60} y={605} w={1160} h={60} at={4}>
          <div className="p-2.5 rounded-xl bg-[var(--board-bg)] border border-[var(--border)] flex items-center justify-between text-xs font-bold text-[var(--text)]" dir="rtl">
            <span className="flex items-center gap-2 text-cyan-400">
              <span>💡</span>
              <span>العقد الثاني وما بعده: لم نعد نحمل البرامج أو نخزن الملفات محلياً؛ كل شيء يعيش في السحابة ويدار بالذكاء الاصطناعي.</span>
            </span>
            <span className="text-xs text-[var(--muted)] font-mono">The Intelligent Cloud Ecosystem</span>
          </div>
        </Place>
      </Scene>
    ),
  },
  {
    id: 'cloud-deep-dive',
    title: 'تفصيل الحوسبة السحابية وسؤال التثبيت',
    scene: true,
    notes: (
      <>
        <p><b>☁️ يعني إيه الحوسبة السحابية؟</b></p>
        <p>ببساطة، الحوسبة السحابية (Cloud Computing) هي: استخدام موارد الحاسب مثل التخزين والمعالجة عن طريق الإنترنت، بدل الاعتماد على موارد الجهاز الموجود معك فقط.</p>
        <p>يعني بدل ما كل حاجة تكون موجودة على الكمبيوتر أو الموبايل بتاعك، تقدر تستخدم موارد موجودة على أجهزة وخوادم أخرى عبر الإنترنت.</p>
        <p><b>مثال بسيط جدًا:</b> لو عندك صورة على موبايلك ورفعتها على خدمة تخزين سحابية: الموبايل ➔ الإنترنت ➔ خدمة سحابية تخزن الصورة ➔ تقدر تفتح الصورة من جهاز آخر. فالصورة لم تعد معتمدة على وجودها في موبايلك فقط.</p>
        <p><b>☁️ طب ليه اسمها «سحابية»؟</b> السحابة هنا مش سحابة حقيقية 😅 هي طريقة مبسطة للإشارة إلى الخدمات والموارد الموجودة على أجهزة وخوادم متصلة عبر الإنترنت.</p>
        <p><b>مثال من حياتنا:</b> لما تستخدم خدمة تسمح لك بحفظ ملفاتك على الإنترنت، وتقدر تدخل عليها من: الكمبيوتر 💻، الموبايل 📱، جهاز آخر 💻، فأنت تستفيد من الحوسبة السحابية.</p>
        <p><b>وده بالضبط علاقتها بالدرس:</b> الكتاب بيذكر أن الحوسبة السحابية انتشرت في العقد الثاني من الألفية، وأصبح من الممكن تقديم موارد تكنولوجيا المعلومات كخدمات عبر الإنترنت. يعني بدل ما المؤسسة تحتاج توفر كل موارد الحوسبة عندها فقط، يمكنها الاستفادة من موارد حوسبية تقدم لها عبر الإنترنت كخدمة.</p>
        <p><b>احفظها كده:</b> الحوسبة السحابية = استخدام موارد الحوسبة عبر الإنترنت كخدمة.</p>
        <p><b>سؤال تثبيت:</b> ما المقصود بالحوسبة السحابية؟ <b>الإجابة:</b> هي استخدام موارد تكنولوجيا المعلومات، مثل التخزين والمعالجة، عبر الإنترنت كخدمات.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="مفهوم Cloud Computing · سر التسمية · مثال الصورة المحفوظة سحابياً · سؤال التثبيت وعلاقتها بالدرس">
          ☁️ يعني إيه الحوسبة السحابية؟ وليه اسمها «سحابية»؟
        </Heading>

        {/* Top Concept Banner */}
        <Place x={60} y={115} w={1160} h={85} at={1}>
          <div className="p-3.5 rounded-2xl bg-[var(--surface-2)] border-2 border-cyan-500/50 flex items-center justify-between shadow-sm text-right font-sans" dir="rtl">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/20 border border-cyan-500 flex items-center justify-center font-mono font-black text-xl text-cyan-400">
                ☁️
              </div>
              <div>
                <span className="font-extrabold text-sm text-cyan-400 block">
                  ببساطة، الحوسبة السحابية (Cloud Computing) هي:
                </span>
                <p className="text-xs text-[var(--text)] m-0 font-bold leading-relaxed">
                  استخدام موارد الحاسب مثل التخزين والمعالجة عن طريق الإنترنت، بدل الاعتماد على موارد الجهاز الموجود معك فقط.
                </p>
              </div>
            </div>
            <div className="px-3 py-1.5 rounded-xl bg-[var(--board-bg)] border border-[var(--border)] text-xs text-[var(--muted)] font-mono whitespace-nowrap">
              Cloud Computing Explained
            </div>
          </div>
        </Place>

        {/* Left Card: سر التسمية + مثال الصورة المحفوظة سحابياً */}
        <Place x={630} y={215} w={590} h={375} at={2}>
          <div className="p-3.5 rounded-2xl bg-[var(--surface-2)] border border-[var(--border)] h-full flex flex-col justify-between shadow-sm text-right font-sans" dir="rtl">
            <div>
              {/* Part 1: ليه اسمها سحابية؟ */}
              <div className="border-b border-[var(--border)] pb-2 mb-2">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-extrabold text-xs text-cyan-400 flex items-center gap-1.5">
                    <span>☁️</span>
                    <span>طب ليه اسمها «سحابية»؟</span>
                  </span>
                  <span className="text-[10px] text-[var(--muted)]">السحابة مش حقيقية 😅</span>
                </div>
                <p className="text-[11px] text-[var(--text)] m-0 font-bold leading-relaxed">
                  هي طريقة مبسطة للإشارة إلى الخدمات والموارد الموجودة على أجهزة وخوادم متصلة عبر الإنترنت.
                </p>
              </div>

              {/* Part 2: مثال بسيط جداً (حفظ الصورة) */}
              <div>
                <span className="font-black text-xs text-blue-400 block mb-1">
                  مثال بسيط جدًا (لو عندك صورة على موبايلك ورفعتها):
                </span>
                
                {/* Embedded SVG Illustration */}
                <div className="flex justify-center my-0.5">
                  <CloudPhotoFlowSvg size={225} />
                </div>
              </div>
            </div>

            <div className="p-2 rounded-xl bg-[var(--board-bg)] border border-[var(--border)] text-[10.5px] text-[var(--muted)] font-bold">
              مثال من حياتنا: لما تستخدم خدمة تحفظ ملفاتك وتدخل عليها من الكمبيوتر أو الموبايل أو أي جهاز آخر ➔ فأنت تستفيد من الحوسبة السحابية.
            </div>
          </div>
        </Place>

        {/* Right Card: علاقتها بالدرس + احفظها كده + سؤال تثبيت */}
        <Place x={60} y={215} w={550} h={375} at={3}>
          <div className="p-3.5 rounded-2xl bg-[var(--surface-2)] border border-[var(--border)] h-full flex flex-col justify-between shadow-sm text-right font-sans" dir="rtl">
            <div>
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-2 mb-2">
                <span className="font-extrabold text-xs text-emerald-400 flex items-center gap-1.5">
                  <span>🎯</span>
                  <span>وده بالضبط علاقتها بالدرس:</span>
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-950/40 text-emerald-300 text-[10px] font-bold">
                  الربط بالمنهج
                </span>
              </div>

              {/* Lesson Connection Quote */}
              <div className="p-2.5 rounded-xl bg-[var(--board-bg)] border border-[var(--border)] mb-2 space-y-1">
                <p className="text-[11px] text-[var(--text)] m-0 font-bold leading-relaxed">
                  الكتاب بيذكر أن الحوسبة السحابية انتشرت في العقد الثاني من الألفية، وأصبح من الممكن تقديم موارد تكنولوجيا المعلومات كخدمات عبر الإنترنت.
                </p>
                <p className="text-[10.5px] text-[var(--muted)] m-0 font-bold leading-relaxed">
                  يعني بدل ما المؤسسة تحتاج توفر كل موارد الحوسبة عندها فقط، يمكنها الاستفادة من موارد حوسبية تقدم لها عبر الإنترنت كخدمة.
                </p>
              </div>

              {/* Golden Formula: احفظها كده */}
              <div className="p-2.5 rounded-xl bg-cyan-950/40 border border-cyan-500/40 text-center mb-2">
                <span className="text-[10px] text-cyan-400 font-black block">احفظها كده:</span>
                <span className="text-xs font-black text-cyan-200 block mt-0.5">
                  الحوسبة السحابية = استخدام موارد الحوسبة عبر الإنترنت كخدمة.
                </span>
              </div>

              {/* Confirmation Question: سؤال تثبيت */}
              <div className="p-2.5 rounded-xl bg-emerald-950/30 border border-emerald-500/40 text-right">
                <div className="flex items-center gap-1.5 text-xs font-black text-emerald-400 mb-1">
                  <span>❓</span>
                  <span>سؤال تثبيت: ما المقصود بالحوسبة السحابية؟</span>
                </div>
                <div className="text-[11px] font-black text-emerald-200 pr-3 border-r-2 border-r-emerald-500">
                  الإجابة: هي استخدام موارد تكنولوجيا المعلومات، مثل التخزين والمعالجة، عبر الإنترنت كخدمات.
                </div>
              </div>
            </div>

            <div className="p-2 rounded-xl bg-[var(--board-bg)] border border-[var(--border)] flex items-center justify-between text-xs text-[var(--muted)]">
              <span>المحطة التالية:</span>
              <span className="text-[var(--primary)] font-bold">المعرض البصري وجدول المقارنة الشامل ➡️</span>
            </div>
          </div>
        </Place>

        {/* Bottom Banner */}
        <Place x={60} y={605} w={1160} h={60} at={4}>
          <div className="p-2.5 rounded-xl bg-[var(--board-bg)] border border-[var(--border)] flex items-center justify-between text-xs font-bold text-[var(--text)]" dir="rtl">
            <span className="flex items-center gap-2 text-cyan-400">
              <span>💡</span>
              <span>الخلاصة: الحوسبة السحابية حررت الأفراد والشركات من قيود الجهاز الواحد وفتحت آفاق العمل والوصول المشترك من أي مكان.</span>
            </span>
            <span className="text-xs text-[var(--muted)] font-mono">Cloud Computing Deep Dive</span>
          </div>
        </Place>
      </Scene>
    ),
  },
  {
    id: 'stages-summary',
    title: 'المعرض البصري وجدول المقارنة الشامل للمراحل الخمس',
    scene: true,
    notes: (
      <>
        <p><b>المعرض البصري وجدول المقارنة الشامل للمراحل الخمس:</b></p>
        <p>شريط مصور يجمع الرسومات التوضيحية للمراحل الخمس المقررة، يليه جدول ملخص يجمع الفترات الزمنية الخمس، وأبرز التقنيات، وطبيعة الاستخدام، والأثر الاجتماعي المترتب على كل مرحلة في كتاب المدرسة.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="المعرض المصور للمراحل الخمس · المقارنة الشاملة للتقنيات والتحول الاجتماعي عبر التاريخ">
          المعرض البصري وجدول المقارنة الشامل لمراحل تطور تكنولوجيا المعلومات 📊
        </Heading>

        {/* Top Illustrated Evolution Strip */}
        <Place x={60} y={105} w={1160} h={185} at={1}>
          <EvolutionStrip />
        </Place>

        {/* Bottom Master Comparison Table Card */}
        <Place x={60} y={300} w={1160} h={365} at={2}>
          <div className="p-3.5 rounded-2xl bg-[var(--surface-2)] border border-[var(--border)] h-full flex flex-col justify-between shadow-md text-right font-sans" dir="rtl">
            <div>
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-2 mb-2">
                <span className="font-extrabold text-xs text-[var(--primary)] flex items-center gap-2">
                  <span>📋</span>
                  <span>جدول المقارنة الشامل للتقنيات والأثر على المجتمع (كتاب الوزارة)</span>
                </span>
                <span className="text-[11px] text-[var(--muted)] font-mono">5 Eras Master Summary Table</span>
              </div>

              {/* Table Header */}
              <div className="grid grid-cols-12 gap-2 px-3 py-1.5 rounded-xl bg-[var(--board-bg)] border border-[var(--border)] text-[11px] font-black text-[var(--muted)] mb-1.5 text-center">
                <div className="col-span-1">المرحلة</div>
                <div className="col-span-3">الفترة الزمنية</div>
                <div className="col-span-4">أبرز ما ظهر فيها</div>
                <div className="col-span-4">التحول والأثر على المجتمع</div>
              </div>

              {/* Table Rows */}
              <div className="space-y-1 text-xs">
                {/* Stage 1 */}
                <div className="grid grid-cols-12 gap-2 p-1.5 rounded-xl bg-[var(--board-bg)] border border-[var(--border)] items-center text-center">
                  <div className="col-span-1 font-mono font-black text-rose-400">١</div>
                  <div className="col-span-3 font-bold text-[var(--text)] text-[11px]">الأربعينيات والستينيات</div>
                  <div className="col-span-4 text-right text-[10.5px] text-[var(--muted)]">الحواسب الإلكترونية (ENIAC) والصمامات المفرغة.</div>
                  <div className="col-span-4 text-right text-[10.5px] font-bold text-rose-300">أجهزة ضخمة محصورة في الأغراض العسكرية والعلمية.</div>
                </div>

                {/* Stage 2 */}
                <div className="grid grid-cols-12 gap-2 p-1.5 rounded-xl bg-[var(--board-bg)] border border-[var(--border)] items-center text-center">
                  <div className="col-span-1 font-mono font-black text-blue-400">٢</div>
                  <div className="col-span-3 font-bold text-[var(--text)] text-[11px]">السبعينيات والثمانينيات</div>
                  <div className="col-span-4 text-right text-[10.5px] text-[var(--muted)]">ظهور الحواسب الشخصية (PCs) وانتشار استخدامها.</div>
                  <div className="col-span-4 text-right text-[10.5px] font-bold text-blue-300">من جهاز للمؤسسات فقط إلى جهاز يمكن أن يمتلكه ويستخدمه الفرد.</div>
                </div>

                {/* Stage 3 */}
                <div className="grid grid-cols-12 gap-2 p-1.5 rounded-xl bg-[var(--board-bg)] border border-[var(--border)] items-center text-center">
                  <div className="col-span-1 font-mono font-black text-emerald-400">٣</div>
                  <div className="col-span-3 font-bold text-[var(--text)] text-[11px]">التسعينيات</div>
                  <div className="col-span-4 text-right text-[10.5px] text-[var(--muted)]">ظهور الإنترنت والويب، الاستخدام التجاري، والبريد الإلكتروني.</div>
                  <div className="col-span-4 text-right text-[10.5px] font-bold text-emerald-300">وصول عالمي وأسهل للمعلومات وتواصل إلكتروني أسرع وأسهل.</div>
                </div>

                {/* Stage 4 */}
                <div className="grid grid-cols-12 gap-2 p-1.5 rounded-xl bg-[var(--board-bg)] border border-[var(--border)] items-center text-center">
                  <div className="col-span-1 font-mono font-black text-amber-400">٤</div>
                  <div className="col-span-3 font-bold text-[var(--text)] text-[11px]">العقد الأول من الألفية</div>
                  <div className="col-span-4 text-right text-[10.5px] text-[var(--muted)]">ظهور الهواتف الذكية (مثل الآيفون).</div>
                  <div className="col-span-4 text-right text-[10.5px] font-bold text-amber-300">الإنترنت أصبح في الجيب أينما ذهب؛ وصول أسرع في أي وقت ومكان.</div>
                </div>

                {/* Stage 5 */}
                <div className="grid grid-cols-12 gap-2 p-1.5 rounded-xl bg-[var(--board-bg)] border border-[var(--border)] items-center text-center">
                  <div className="col-span-1 font-mono font-black text-cyan-400">٥</div>
                  <div className="col-span-3 font-bold text-[var(--text)] text-[11px]">العقد الثاني وما بعده</div>
                  <div className="col-span-4 text-right text-[10.5px] text-[var(--muted)]">الحوسبة السحابية، البيانات الضخمة، والذكاء الاصطناعي.</div>
                  <div className="col-span-4 text-right text-[10.5px] font-bold text-cyan-300">تقديم موارد IT كخدمات عبر الإنترنت والتقنيات الحديثة والناشئة.</div>
                </div>
              </div>
            </div>

            <div className="p-2 rounded-xl bg-[var(--safe-soft)] border border-[var(--safe)]/40 text-[11px] font-bold text-[var(--safe)] text-center">
              💡 المعادلة المحورية: تطور التكنولوجيا ➔ ظهور تقنيات جديدة ➔ تغير طريقة استخدام الناس ➔ حدوث تحول شامل في المجتمع.
            </div>
          </div>
        </Place>
      </Scene>
    ),
  },
];
