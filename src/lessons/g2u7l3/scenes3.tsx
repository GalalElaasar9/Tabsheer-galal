// Board scenes · Grade 2 · Unit 7 · Lesson 3 · Part 3:
// Unit 7 Bridge (7-1 -> 7-2 -> 7-3) & Student Summary (9 points)
import type { FrameDef } from '../../board/types';
import { Heading, Place, Scene } from '../../sketch/Sketch';
import { Unit7BridgeSvg } from './visuals';

export const part3: FrameDef[] = [
  {
    id: 'unit7-bridge-and-summary',
    title: '٨ و ٩ · الربط بين دروس الوحدة والملخص',
    scene: true,
    notes: (
      <>
        <p>اختم الدرس بربط الدروس الثلاثة للوحدة السابعة: ٧-١ التعلم الآلي ➔ ٧-٢ الشبكات العصبية والتعلم العميق ➔ ٧-٣ نماذج اللغة الكبيرة والذكاء الاصطناعي التوليدي.</p>
        <p>راجع النقاط التسع في ملخص الدرس قبل الانتقال للنقاش والتطبيق.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="رحلة الوحدة السابعة كاملة + أهم ٩ نقاط للدرس الثالث">
          ٨. الربط بين دروس الوحدة الثلاثة · ٩. ملخص الدرس الثالث للطالب
        </Heading>

        {/* Right Column: Unit 7 Bridge SVG + 3 cards */}
        <Place x={645} y={134} w={595} h={556} at={0.3}>
          <div className="h-full flex flex-col gap-3 text-right" dir="rtl">
            <Unit7BridgeSvg className="w-full h-auto rounded-2xl shadow-sm" />

            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-sm space-y-2.5">
              <div className="text-sm font-black text-[var(--primary)]">🔗 ٨. الربط بين دروس الوحدة الثلاثة:</div>
              <div className="rounded-xl bg-[var(--info-soft)] border border-[var(--info)] p-2.5 text-xs text-[var(--text)]">
                <b>٧-١ التعلم الآلي:</b> عرفنا إزاي الكمبيوتر يتعلم الأنماط من البيانات للتنبؤ أو التصنيف أو التجميع.
              </div>
              <div className="rounded-xl bg-[var(--primary-soft)] border border-[var(--primary)] p-2.5 text-xs text-[var(--text)]">
                <b>٧-٢ الشبكات العصبية والتعلم العميق:</b> عرفنا كيف تتعلم الأنظمة الحديثة عبر طبقات متصلة ومعلمات وأوزان وتدريب تدريجي.
              </div>
              <div className="rounded-xl bg-[var(--safe-soft)] border border-[var(--safe)] p-2.5 text-xs text-[var(--text)]">
                <b>٧-٣ نماذج اللغة الكبيرة والذكاء الاصطناعي التوليدي:</b> شفنا إزاي الأفكار دي توصلت لتكوين نماذج تتعامل مع اللغة وتنتج نصوصاً وصوراً وأصواتاً متعددة الوسائط، مع ضرورة فهم حدودها والتحقق من مخرجاتها.
              </div>
            </div>
          </div>
        </Place>

        {/* Left Column: Student Summary (9 points) */}
        <Place x={40} y={134} w={580} h={556} at={0.7}>
          <div className="h-full flex flex-col justify-between text-right" dir="rtl">
            <div className="rounded-2xl border border-[var(--safe)] bg-[var(--surface)] p-4 shadow-sm h-full flex flex-col justify-between">
              <div className="text-sm font-black text-[var(--safe)] mb-2">📝 ٩. ملخص الدرس الثالث للطالب:</div>
              <ul className="space-y-1.5 text-[11.5px] leading-snug text-[var(--text)]">
                <li><b>١.</b> نموذج اللغة يتعلم أنماط تسلسل الرموز ويقدر احتمال الرمز التالي بناءً على السياق.</li>
                <li><b>٢.</b> توليد النص يتم خطوة بخطوة: رمزاً بعد رمز.</li>
                <li><b>٣.</b> الرمز (Token) قد يكون كلمة أو جزءاً من كلمة أو علامة ترقيم.</li>
                <li><b>٤.</b> الهلوسة هي إنتاج معلومات غير صحيحة أو مختلقة أو غير مدعومة رغم أنها تبدو مقنعة.</li>
                <li><b>٥.</b> الطلاقة اللغوية لا تضمن صحة المعلومات، ولذلك نحتاج إلى التحقق من الحقائق (Fact-Checking) من مصادر موثوقة.</li>
                <li><b>٦.</b> نموذج اللغة الكبير (LLM) يتميز بعدد كبير من المعلمات وحجم ضخم من بيانات التدريب والقدرة الحاسوبية.</li>
                <li><b>٧.</b> RLHF هو التعلم المعزز من التغذية الراجعة البشرية لتحسين اتباع التعليمات وجودة الإجابات.</li>
                <li><b>٨.</b> الذكاء الاصطناعي التوليدي ومتعدد الوسائط يتعامل مع أنواع مختلفة من البيانات مثل النص والصورة والصوت والفيديو.</li>
                <li><b>٩.</b> لا بد من الوعي بمخاطر الأخطاء والخصوصية وحقوق الاستخدام عند التعامل مع هذه الأنظمة.</li>
              </ul>
            </div>
          </div>
        </Place>
      </Scene>
    ),
  },
];
