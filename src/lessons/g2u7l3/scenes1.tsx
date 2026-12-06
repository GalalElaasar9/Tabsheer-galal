// Board scenes · Grade 2 · Unit 7 · Lesson 3 · Part 1:
// Intro, Language Model & Generative AI, Next-Token Prediction & Tokens, Hallucination & Fact-Checking
import type { FrameDef } from '../../board/types';
import { Box, Doodle, Heading, Line, Num, Place, Scene, Txt, Underline } from '../../sketch/Sketch';
import { FluencyVsTruthSvg, NextTokenLoopSvg } from './visuals';

const STOPS = [
  'مقدمة: إزاي يكتب ويرد؟',
  'نموذج اللغة والتوليدي',
  'التنبؤ بالرمز التالي',
  'يعني إيه Token (الرمز)؟',
  'الهلوسة والتحقق من الحقائق',
  'نموذج اللغة الكبير (LLM)',
  'التدريب بـ RLHF وحدوده',
  'الذكاء متعدد الوسائط ومخاطره',
  'الربط بين دروس الوحدة ٧',
  'الملخص والمناقشة والتطبيق 🏁',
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
        <p><b>الدرس الثالث (7-3): نماذج اللغة الكبيرة والذكاء الاصطناعي التوليدي</b></p>
        <p>الصف الثاني الثانوي (بكالوريا) · الفصل السابع: مقدمة في التعلم الآلي.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Txt x={640} y={110} size={28} c="purple">الصف الثاني الثانوي · بكالوريا · الفصل السابع · الدرس الثالث (7-3)</Txt>
        <Txt x={640} y={205} size={50}>نماذج اللغة الكبيرة والذكاء الاصطناعي التوليدي</Txt>
        <Txt x={640} y={272} size={34} c="blue">نموذج اللغة · التنبؤ بالرمز · الهلوسة · LLM · RLHF · تعدد الوسائط</Txt>
        <Underline x={240} y={312} w={800} c="blue" />
        <Txt x={640} y={360} size={24} c="blue">Language Models · Tokens · Hallucination · Large Language Models · RLHF · Multimodal AI</Txt>

        {[
          ['💬', 'نموذج اللغة'],
          ['🧩', 'الرمز (Token)'],
          ['⚠️', 'الهلوسة والتحقق'],
          ['🏛️', 'LLM و RLHF'],
          ['🎨', 'تعدد الوسائط'],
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
        <p>خريطة الدرس الثالث: نبدأ بفهم نموذج اللغة وتوليد النص رمزاً بعد رمز، ثم الهلوسة والتحقق من الحقائق، ثم LLM وRLHF، وتعدد الوسائط، ونختتم بالربط بين دروس الوحدة والملخص والتطبيق.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="من التنبؤ بالرمز التالي حتى الذكاء الاصطناعي متعدد الوسائط">رحلة الدرس الثالث (7-3)</Heading>
        <Line at={1} c="ink" sw={3} dashed pts={[...STOP_PTS.slice(0, 5), [200, 330], [140, 438], [200, 545], ...STOP_PTS.slice(5)]} />

        {STOP_PTS.map(([x, y], i) => {
          const t = 0.3 + i * 0.35;
          const isLast = i === STOPS.length - 1;
          return (
            <g key={STOPS[i]}>
              <Box x={x - 90} y={y - 34} w={180} h={68} fill={isLast ? 'green' : 'blue'} c={isLast ? 'green' : 'blue'} at={t} />
              <Num x={x + 62} y={y - 16} n={i + 1} c={isLast ? 'green' : 'blue'} at={t + 0.1} />
              <Txt x={x - 10} y={y + 8} size={14} c="ink" w={140} at={t + 0.15}>{STOPS[i]}</Txt>
            </g>
          );
        })}
      </Scene>
    ),
  },
];

export const part1: FrameDef[] = [
  {
    id: 'intro-and-language-model',
    title: '١ · المقدمة ونموذج اللغة والذكاء التوليدي',
    scene: true,
    notes: (
      <>
        <p>ابدأ بسؤال الطلاب: لو طلبت من روبوت محادثة فقرة عن أهمية التكنولوجيا في التعليم، هل هو حافظ كل الفقرات أم يحسب احتمالات الرموز؟</p>
        <p>أكد على تعريف نموذج اللغة وتعريف الذكاء الاصطناعي التوليدي من كتاب الوزارة، وأن النموذج يحسب احتمالات بناءً على السياق.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="نموذج اللغة (Language Model) والذكاء الاصطناعي التوليدي (Generative AI)">
          أولاً: إزاي الذكاء الاصطناعي يكتب ويرد علينا؟ · ١. نموذج اللغة
        </Heading>

        {/* Right Column: Intro + Language Model Definition + Generative AI */}
        <Place x={650} y={136} w={590} h={554} at={0.3}>
          <div className="h-full flex flex-col gap-3 text-right" dir="rtl">
            <div className="rounded-2xl border border-[var(--info)] bg-[var(--info-soft)] p-3.5 shadow-sm">
              <div className="text-sm font-black text-[var(--info)] mb-1">💡 سؤال لشد انتباه الطالب</div>
              <p className="text-xs leading-relaxed text-[var(--text)]">
                لو فتحت نظام محادثة وكتبت له: <b>«اكتب لي فقرة عن أهمية التكنولوجيا في التعليم»</b>. إزاي النظام قدر يفهم طلبك ويكتب فقرة كاملة؟
                هل هو حافظ كل الفقرات الموجودة على الإنترنت؟ ولا بيختار كلمات ويركبها مع بعض؟
              </p>
              <p className="text-xs font-bold text-[var(--primary)] mt-1">
                علشان نفهم ده، لازم نعرف يعني إيه نموذج لغة، وإزاي بيولد النص.
              </p>
            </div>

            <div className="rounded-2xl border border-[var(--primary)] bg-[var(--primary-soft)] p-3.5 shadow-sm">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-black text-[var(--primary)]">📘 ما هو نموذج اللغة (Language Model)؟</span>
                <span className="text-[10px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>
              </div>
              <p className="text-xs leading-relaxed text-[var(--text)] font-semibold">
                «نموذج اللغة هو نموذج يتعلم أنماط تسلسل الرموز في البيانات، ويمكن للنموذج التوليدي تقدير احتمال الرمز النصي التالي اعتماداً على السياق.»
              </p>
            </div>

            <div className="rounded-2xl border border-[var(--safe)] bg-[var(--safe-soft)] p-3.5 shadow-sm">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-black text-[var(--safe)]">✨ الذكاء الاصطناعي التوليدي (Generative AI)</span>
                <span className="text-[10px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>
              </div>
              <p className="text-xs leading-relaxed text-[var(--text)] font-semibold">
                «ذكاء اصطناعي يُنشئ نصاً أو صوراً أو صوتاً جديداً.»
              </p>
            </div>
          </div>
        </Place>

        {/* Left Column: Simple Explanation + Example + Important Note */}
        <Place x={40} y={136} w={585} h={554} at={0.7}>
          <div className="h-full flex flex-col gap-3 text-right" dir="rtl">
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-sm">
              <div className="text-sm font-black text-[var(--text)] mb-1.5">🔍 الشرح المبسط</div>
              <p className="text-xs leading-relaxed text-[var(--text)]">
                نموذج اللغة هو نموذج ذكاء اصطناعي بيتعلم من كميات كبيرة من النصوص، وبيتعلم إيه الكلمات أو الرموز اللي ممكن تيجي بعد بعضها في سياقات مختلفة.
              </p>
            </div>

            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-4 shadow-sm">
              <div className="text-sm font-black text-[var(--info)] mb-2">✏️ مثال توضيحي: «الطالب يذهب إلى ...»</div>
              <p className="text-xs text-[var(--muted)] mb-2">النموذج ممكن يتوقع كلمات زي:</p>
              <div className="grid grid-cols-3 gap-2 text-center">
                {['المدرسة 🏫', 'الجامعة 🎓', 'الفصل 📚'].map((w) => (
                  <div key={w} className="rounded-xl border border-[var(--info)] bg-[var(--info-soft)] py-2 px-2 text-xs font-black text-[var(--text)]">
                    {w}
                  </div>
                ))}
              </div>
              <p className="text-xs leading-relaxed text-[var(--text)] mt-2.5">
                <b>ليه؟</b> لأنه اتعلم من أمثلة كثيرة إن الكلمات دي ممكن تيجي في السياق ده.
              </p>
            </div>

            <div className="rounded-2xl border border-[var(--warn)] bg-[var(--warn-soft)] p-4 shadow-sm">
              <div className="text-sm font-black text-[var(--warn)] mb-1">⚠️ خد بالك!</div>
              <p className="text-xs leading-relaxed text-[var(--text)] font-bold">
                النموذج مش بيختار بالضرورة الإجابة الصحيحة الوحيدة، هو بيحسب <u>احتمالات</u> للرموز الممكنة بناءً على السياق.
              </p>
            </div>
          </div>
        </Place>
      </Scene>
    ),
  },
  {
    id: 'next-token-and-tokens',
    title: '٢ و ٣ · توليد النص والرمز (Token)',
    scene: true,
    notes: (
      <>
        <p>اشرح أن التوليد يتم رمزاً بعد رمز وليس الجملة كلها دفعة واحدة.</p>
        <p>أكد أن Token ليس بالضرورة كلمة كاملة؛ قد يكون جزءاً من كلمة أو علامة ترقيم.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="التنبؤ بالرمز التالي رمزاً بعد رمز + مفهوم الوحدة النصية (Token)">
          ٢. إزاي نموذج اللغة بيولد النص؟ · ٣. يعني إيه Token (الرمز)؟
        </Heading>

        {/* Right Column: Visual + 6 Steps */}
        <Place x={645} y={134} w={595} h={556} at={0.3}>
          <div className="h-full flex flex-col gap-3 text-right" dir="rtl">
            <NextTokenLoopSvg className="w-full h-auto rounded-2xl shadow-sm" />

            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3.5 shadow-sm">
              <div className="text-xs font-black text-[var(--primary)] mb-1.5">🔄 خطوات التوليد (رمز بعد رمز):</div>
              <ol className="grid grid-cols-2 gap-x-3 gap-y-1 text-[11.5px] leading-snug text-[var(--text)] list-decimal list-inside">
                <li>النموذج استقبل الجملة («طقس اليوم»).</li>
                <li>حسب احتمالات الرموز اللي ممكن تيجي بعدها.</li>
                <li>اختار رمزاً مناسباً وفق طريقة التوليد وإعداداتها.</li>
                <li>أضاف الرمز للنص («مشمس»).</li>
                <li>استخدم النص الجديد كسياق للرمز اللي بعده.</li>
                <li>كرر العملية لحد ما يوصل لنهاية الإجابة.</li>
              </ol>
              <p className="text-[11.5px] font-black text-[var(--safe)] mt-2">
                ✓ إذن النص بيتولد رمز بعد رمز، مش لازم يتولد كله مرة واحدة.
              </p>
            </div>
          </div>
        </Place>

        {/* Left Column: Section 3 - Token */}
        <Place x={40} y={134} w={580} h={556} at={0.7}>
          <div className="h-full flex flex-col gap-3 text-right" dir="rtl">
            <div className="rounded-2xl border border-[var(--primary)] bg-[var(--primary-soft)] p-4 shadow-sm">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-sm font-black text-[var(--primary)]">🧩 ٣. يعني إيه Token أو الرمز؟</span>
                <span className="text-[10px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>
              </div>
              <p className="text-xs leading-relaxed text-[var(--text)] font-bold">
                «الرمز هو وحدة نصية يمكن أن تكون كلمة أو جزءاً من كلمة أو علامة ترقيم.»
              </p>
              <p className="text-[11.5px] text-[var(--muted)] mt-1.5">
                دي نقطة مهمة جداً: لأن بعض الطلاب ممكن يفتكروا إن الرمز معناه كلمة كاملة دائماً.
              </p>
            </div>

            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-sm">
              <div className="text-xs font-black text-[var(--text)] mb-2">أشكال الرمز (Token):</div>
              <div className="grid grid-cols-3 gap-2">
                <div className="rounded-xl border border-[var(--info)] bg-[var(--info-soft)] p-2.5 text-center">
                  <div className="text-xs font-black text-[var(--info)]">كلمة كاملة</div>
                  <div className="text-[11px] text-[var(--text)] mt-1">مثل: «مشمس»</div>
                </div>
                <div className="rounded-xl border border-[var(--warn)] bg-[var(--warn-soft)] p-2.5 text-center">
                  <div className="text-xs font-black text-[var(--warn)]">جزء من كلمة</div>
                  <div className="text-[11px] text-[var(--text)] mt-1">مثل: «الـ» أو مقطع</div>
                </div>
                <div className="rounded-xl border border-[var(--safe)] bg-[var(--safe-soft)] p-2.5 text-center">
                  <div className="text-xs font-black text-[var(--safe)]">علامة ترقيم</div>
                  <div className="text-[11px] text-[var(--text)] mt-1">مثل: النقطة (.) أو (،)</div>
                </div>
              </div>
              <p className="text-xs text-[var(--text)] mt-2.5">
                إذن لما نقول إن النموذج بيتنبأ بالرمز التالي، مش شرط يكون بيتنبأ بكلمة كاملة.
              </p>
            </div>

            <div className="rounded-2xl border border-[var(--info)] bg-[var(--info-soft)] p-4 shadow-sm">
              <div className="text-xs font-black text-[var(--info)] mb-1">🙋 سؤال للطلاب</div>
              <p className="text-xs font-bold text-[var(--text)]">هل كل Token لازم يكون كلمة كاملة؟</p>
              <p className="text-xs font-semibold text-[var(--safe)] mt-1.5">
                الإجابة: لا، ممكن يكون كلمة أو جزءاً منها أو علامة ترقيم.
              </p>
            </div>
          </div>
        </Place>
      </Scene>
    ),
  },
  {
    id: 'hallucination-and-factcheck',
    title: '٤ · الهلوسة والتحقق من الحقائق',
    scene: true,
    notes: (
      <>
        <p>أكد على الفرق بين الطلاقة والصحة: الطلاقة لا تساوي الحقيقة!</p>
        <p>عرّف مصطلح التحقق من الحقائق (Fact-Checking) من كتاب الوزارة، وناقش خطوات التعامل مع الهلوسة.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="الطلاقة لا تساوي الحقيقة · إزاي نتعامل مع الهلوسة؟ · التحقق من الحقائق">
          ٤. ليه نموذج اللغة ممكن يطلع معلومات غلط؟ — الهلوسة (Hallucination)
        </Heading>

        {/* Right Column: Definition + Example + Visual */}
        <Place x={645} y={134} w={595} h={556} at={0.3}>
          <div className="h-full flex flex-col gap-3 text-right" dir="rtl">
            <div className="rounded-2xl border border-[var(--danger)] bg-[var(--danger-soft)] p-3.5 shadow-sm">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-black text-[var(--danger)]">🌀 ما هي الهلوسة (Hallucination)؟</span>
                <span className="text-[10px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>
              </div>
              <p className="text-xs leading-relaxed text-[var(--text)] font-bold">
                «الهلوسة هي إنتاج معلومة غير صحيحة أو مختلقة أو غير مدعومة، وقد تبدو مقنعة في صياغتها.»
              </p>
            </div>

            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3.5 shadow-sm">
              <div className="text-xs font-black text-[var(--warn)] mb-1">📌 مثال: «اكتب لي تاريخ إنشاء مدرسة معينة»</div>
              <p className="text-xs leading-relaxed text-[var(--text)]">
                ممكن يرد بتاريخ محدد وبأسلوب واثق جداً، لكن التاريخ يكون غير صحيح أو مختلق!
                لأن مجرد إن الجملة شكلها منطقي مش معناه إنها صحيحة؛ التنبؤ بالرمز التالي مش معناه إن النموذج عنده وسيلة مضمونة للتحقق من صحة كل معلومة بيقولها.
              </p>
            </div>

            <FluencyVsTruthSvg className="w-full h-auto rounded-2xl shadow-sm" />
          </div>
        </Place>

        {/* Left Column: How to handle + Fact-Checking + Student Question */}
        <Place x={40} y={134} w={580} h={556} at={0.7}>
          <div className="h-full flex flex-col gap-3 text-right" dir="rtl">
            <div className="rounded-2xl border border-[var(--safe)] bg-[var(--safe-soft)] p-4 shadow-sm">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-black text-[var(--safe)]">🔎 التحقق من الحقائق (Fact-Checking)</span>
                <span className="text-[10px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>
              </div>
              <p className="text-xs leading-relaxed text-[var(--text)] font-bold">
                «التحقق من صحة ادعاء ما بمقارنته بمصدر موثوق.»
              </p>
            </div>

            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-sm">
              <div className="text-sm font-black text-[var(--primary)] mb-2">🛡️ إزاي نتعامل مع الهلوسة؟</div>
              <ul className="space-y-2 text-xs leading-relaxed text-[var(--text)]">
                <li className="flex gap-2"><span className="font-black text-[var(--safe)]">✓</span><span>نتحقق من التواريخ والأسماء والأرقام المهمة.</span></li>
                <li className="flex gap-2"><span className="font-black text-[var(--safe)]">✓</span><span>نرجع لمصادر موثوقة.</span></li>
                <li className="flex gap-2"><span className="font-black text-[var(--safe)]">✓</span><span>ما نعتمدش على الإجابة لمجرد إنها مكتوبة بثقة.</span></li>
                <li className="flex gap-2"><span className="font-black text-[var(--safe)]">✓</span><span>نخلي الإنسان يراجع المعلومات المهمة قبل استخدامها أو نشرها.</span></li>
              </ul>
            </div>

            <div className="rounded-2xl border border-[var(--info)] bg-[var(--info-soft)] p-4 shadow-sm">
              <div className="text-xs font-black text-[var(--info)] mb-1">🙋 سؤال للطلاب</div>
              <p className="text-xs font-bold text-[var(--text)]">
                لو الذكاء الاصطناعي كتب إجابة ممتازة لغوياً، هل ده يضمن صحة المعلومات؟
              </p>
              <p className="text-xs font-semibold text-[var(--safe)] mt-1.5">
                الإجابة: لا، لازم نتحقق من المعلومات من مصادر موثوقة.
              </p>
            </div>
          </div>
        </Place>
      </Scene>
    ),
  },
];
