import type { FrameDef } from '../../board/types';
import { Heading, Place, Scene } from '../../sketch/Sketch';
import { DeepApplicationsSvg } from './visuals';

export const part3: FrameDef[] = [
  {
    id: 'deep-learning-leap',
    title: 'ليه التعلم العميق أحدث نقلة في الذكاء الاصطناعي؟',
    scene: true,
    notes: (
      <>
        <p><b>٩. ليه التعلم العميق أحدث نقلة في الذكاء الاصطناعي؟</b></p>
        <p>العوامل الثلاثة (البيانات الكبيرة، القدرة الحاسوبية GPU/TPU، تطور الخوارزميات والأدوات) + أهم التطبيقات (الصور، الصوت، اللغة الطبيعية).</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="التعلم العميق حقق تقدماً كبيراً في تصنيف الصور، التعرف على الكلام، ومعالجة اللغة">
          ٩ · ليه التعلم العميق أحدث نقلة في الذكاء الاصطناعي؟ 🚀
        </Heading>

        {/* Right: 3 Success Factors */}
        <Place x={50} y={112} w={575} h={575} at={1}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-[var(--info)] h-full flex flex-col justify-between gap-2.5 shadow-md text-right font-sans" dir="rtl">
            <div className="font-black text-[var(--info)] text-[15px]">💡 إيه اللي ساعد التعلم العميق ينجح؟</div>

            <div className="rounded-xl bg-[var(--surface)] border border-[var(--border)] p-3">
              <div className="font-black text-[var(--primary)] text-[13.5px] mb-1">أولاً: توافر بيانات كبيرة</div>
              <p className="text-[12.2px] text-[var(--text)] font-semibold leading-relaxed">
                الشبكات العميقة بتحتاج في مهام كثيرة إلى أمثلة وبيانات تساعدها على تعلم الأنماط.
              </p>
            </div>

            <div className="rounded-xl bg-[var(--info-soft)] border border-[var(--info)] p-3">
              <div className="font-black text-[var(--info)] text-[13.5px] mb-1">ثانياً: تطور القدرة الحاسوبية</div>
              <p className="text-[12.2px] text-[var(--text)] font-semibold leading-relaxed mb-1.5">
                ظهور معالجات قوية ساعد على تنفيذ العمليات الحسابية الكثيرة المطلوبة في التدريب، ومن أمثلتها:
              </p>
              <div className="grid grid-cols-2 gap-2 text-[11.8px] font-bold text-[var(--text)]">
                <div className="rounded-lg bg-[var(--surface)] border border-[var(--border)] px-2.5 py-1.5">
                  <span dir="ltr" className="font-black text-[var(--info)]">GPU:</span> وحدة معالجة الرسوميات
                </div>
                <div className="rounded-lg bg-[var(--surface)] border border-[var(--border)] px-2.5 py-1.5">
                  <span dir="ltr" className="font-black text-[var(--safe)]">TPU:</span> وحدة معالجة متخصصة في بعض عمليات التعلم الآلي
                </div>
              </div>
            </div>

            <div className="rounded-xl bg-[var(--safe-soft)] border border-[var(--safe)] p-3">
              <div className="font-black text-[var(--safe)] text-[13.5px] mb-1">ثالثاً: تطور الخوارزميات والمعماريات والأدوات</div>
              <p className="text-[12.2px] text-[var(--text)] font-semibold leading-relaxed">
                تطورت طرق بناء الشبكات العصبية وتدريبها، وظهرت أدوات برمجية ساعدت في استخدامها.
              </p>
            </div>
          </div>
        </Place>

        {/* Left: Applications + SVG + Important Warning */}
        <Place x={645} y={112} w={585} h={575} at={2}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-[var(--primary)] h-full flex flex-col justify-between gap-2.5 shadow-md text-right font-sans" dir="rtl">
            <div className="font-black text-[var(--primary)] text-[14.5px]">🌍 أهم تطبيقات التعلم العميق</div>

            <DeepApplicationsSvg />

            <div className="grid grid-cols-3 gap-2 text-[11px] text-[var(--text)] font-semibold">
              <div className="rounded-xl bg-[var(--info-soft)] border border-[var(--info)] p-2">
                <div className="font-black text-[var(--info)] mb-1">التعرف على الصور</div>
                <ul className="space-y-0.5 list-disc pr-3.5">
                  <li>التعرف على الوجه</li>
                  <li>تحليل الصور الطبية</li>
                  <li>اكتشاف الأجسام بالسيارات ذاتية القيادة</li>
                </ul>
              </div>
              <div className="rounded-xl bg-[var(--safe-soft)] border border-[var(--safe)] p-2">
                <div className="font-black text-[var(--safe)] mb-1">التعرف على الصوت</div>
                <ul className="space-y-0.5 list-disc pr-3.5">
                  <li>تحويل الكلام إلى نص</li>
                  <li>التشغيل الصوتي للسماعات الذكية</li>
                  <li>الترجمة الآلية</li>
                </ul>
              </div>
              <div className="rounded-xl bg-[var(--primary-soft)] border border-[var(--primary)] p-2">
                <div className="font-black text-[var(--primary)] mb-1">معالجة اللغة الطبيعية</div>
                <ul className="space-y-0.5 list-disc pr-3.5">
                  <li>تلخيص النصوص</li>
                  <li>الإجابة عن الأسئلة</li>
                  <li>الترجمة الآلية</li>
                </ul>
              </div>
            </div>

            <div className="rounded-xl bg-[var(--danger-soft)] border border-[var(--danger)] p-2.5 text-[11.8px] text-[var(--text)] font-bold leading-relaxed">
              <span className="text-[var(--danger)] font-black">⚠️ نقطة مهمة جداً: </span>
              وصول نموذج لأداء أعلى من البشر في اختبار معين لا يعني إنه بقى أذكى من الإنسان في كل المجالات أو إنه بيفهم كل حاجة؛ الأداء مرتبط بالمهمة وظروف الاختبار.
            </div>
          </div>
        </Place>
      </Scene>
    ),
  },
  {
    id: 'lesson2-final-summary',
    title: 'ملخص الدرس الثاني',
    scene: true,
    notes: (
      <>
        <p><b>١٠. ملخص الدرس الثاني</b> — النقاط الثماني الأساسية + المصطلحات الأساسية من كتاب الوزارة.</p>
      </>
    ),
    render: () => {
      const points = [
        'الشبكة العصبية نموذج يتكون من وحدات حسابية مترابطة.',
        'تتكون في النموذج المبسط من طبقة إدخال وطبقات مخفية وطبقة إخراج.',
        'الخلية العصبية تستقبل المدخلات وتضربها في الأوزان وتجمعها وتضيف الانحياز ثم تطبق دالة تنشيط.',
        'التدريب بيعدّل المعلمات لتقليل الخسارة.',
        'التعميم هو التعامل الصحيح مع بيانات جديدة.',
        'التعلم العميق يستخدم شبكات عصبية متعددة الطبقات المخفية لاستخراج سمات أكثر تعقيداً.',
        'ساعدت البيانات الكبيرة والحوسبة المتطورة والخوارزميات على انتشار التعلم العميق.',
        'زيادة عدد الطبقات وحدها لا تضمن تحسن الأداء.',
      ];

      return (
        <Scene>
          <Heading sub="مراجعة سريعة لأهم أفكار الشبكات العصبية والتعلم العميق">
            ١٠ · ملخص الدرس الثاني 📌
          </Heading>

          {/* 8 Summary Points in 2 balanced columns */}
          <Place x={50} y={114} w={1180} h={410} at={1}>
            <div className="grid grid-cols-2 gap-3 h-full text-right font-sans" dir="rtl">
              {points.map((pt, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl bg-[var(--surface-2)] border-2 border-[var(--border)] px-4 py-3 flex items-center gap-3 shadow-sm"
                >
                  <div className="w-8 h-8 rounded-full bg-[var(--primary-soft)] border border-[var(--primary)] text-[var(--primary)] font-black text-[14px] flex items-center justify-center shrink-0">
                    {idx + 1}
                  </div>
                  <p className="text-[13.5px] text-[var(--text)] font-bold leading-snug">{pt}</p>
                </div>
              ))}
            </div>
          </Place>

          {/* Bottom Textbook Glossary Recap */}
          <Place x={50} y={538} w={1180} h={148} at={2}>
            <div className="p-3.5 rounded-2xl bg-[var(--surface-2)] border-2 border-[var(--info)] h-full flex flex-col justify-center gap-2 shadow-md text-right font-sans" dir="rtl">
              <div className="font-black text-[var(--info)] text-[14px]">
                📖 مصطلحات أساسية <span className="text-[10px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>
              </div>
              <div className="grid grid-cols-4 gap-2.5 text-[11.5px] text-[var(--text)] font-semibold">
                <div className="rounded-xl bg-[var(--surface)] border border-[var(--border)] p-2">
                  <span className="font-black text-[var(--info)]">عقدة (خلية عصبية):</span> وحدة معالجة واحدة.
                </div>
                <div className="rounded-xl bg-[var(--surface)] border border-[var(--border)] p-2">
                  <span className="font-black text-[var(--primary)]">طبقة:</span> مجموعة من الخلايا العصبية في مرحلة واحدة (تستقبل، تعالج، تجيب).
                </div>
                <div className="rounded-xl bg-[var(--surface)] border border-[var(--border)] p-2">
                  <span className="font-black text-[var(--warn)]">الوزن:</span> مقدار التركيز على أحد المدخلات (معامل عددي).
                </div>
                <div className="rounded-xl bg-[var(--surface)] border border-[var(--border)] p-2">
                  <span className="font-black text-[var(--safe)]">بيانات التدريب:</span> الأمثلة الموسومة التي تتعلم منها الشبكة.
                </div>
              </div>
            </div>
          </Place>
        </Scene>
      );
    },
  },
];
