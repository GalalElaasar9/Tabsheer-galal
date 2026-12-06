// Board scenes · Grade 2 · Unit 7 · Lesson 3 · Part 2:
// Large Language Models (LLM), RLHF, Multimodal AI & Risks
import type { FrameDef } from '../../board/types';
import { Heading, Place, Scene } from '../../sketch/Sketch';
import { LlmPillarsSvg, MultimodalFlowSvg, RlhfPipelineSvg } from './visuals';

export const part2: FrameDef[] = [
  {
    id: 'llm-three-pillars',
    title: '٥ · نموذج اللغة الكبير (LLM) والجوانب الثلاثة',
    scene: true,
    notes: (
      <>
        <p>اربط المعلمات (Parameters) بالدرس الثاني (الأوزان والانحياز) ووضح تعريف المعامل من كتاب الوزارة.</p>
        <p>أكد أن زيادة الحجم وحدها لا تضمن أن النموذج أفضل في كل المهام دائماً.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="المعلمات (Parameters) · حجم بيانات التدريب (Tokens) · القدرة الحاسوبية (GPU)">
          ٥. ما هو نموذج اللغة الكبير (Large Language Model - LLM)؟
        </Heading>

        {/* Right Column: Definition + Three Pillars Details */}
        <Place x={645} y={134} w={595} h={556} at={0.3}>
          <div className="h-full flex flex-col gap-2.5 text-right" dir="rtl">
            <div className="rounded-2xl border border-[var(--primary)] bg-[var(--primary-soft)] p-3 shadow-sm">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-black text-[var(--primary)]">🏛️ نموذج اللغة الكبير (LLM)</span>
                <span className="text-[10px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>
              </div>
              <p className="text-xs leading-relaxed text-[var(--text)] font-bold">
                نموذج لغوي ذو عدد كبير من المعلمات ومدرب على بيانات واسعة — «شبكة ضخمة مدرّبة على نصوص هائلة.»
              </p>
              <p className="text-[11px] text-[var(--muted)] mt-1">
                مش أي نموذج لغة بنسميه نموذج لغة كبير؛ الكتاب يوضح كبر النموذج من خلال ٣ جوانب مترابطة:
              </p>
            </div>

            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3 shadow-sm">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-black text-[var(--primary)]">أ- عدد معلمات النموذج (Parameters)</span>
                <span className="text-[10px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>
              </div>
              <p className="text-[11.5px] leading-relaxed text-[var(--text)]">
                <b>المعامل:</b> قيم عددية يتعلمها النموذج أثناء التدريب — «قيمة وزن؛ تحتوي نماذج اللغة الكبيرة على مليارات منها.»
                <br />
                <b>ربط بالدرس الثاني:</b> الأوزان اللي كانت في الشبكة العصبية جزء من المعلمات، وفيه معلمات أخرى زي الانحياز، بتتعدل أثناء التدريب علشان يتعلم الأنماط.
              </p>
              <p className="text-[11px] text-[var(--info)] font-bold mt-1">
                💡 تشبيه للطالب: تخيل إن النموذج عنده عدد ضخم من القيم اللي بتتحكم في طريقة معالجته للمعلومات، كل قيمة ليها دور داخل الحسابات.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-2xl border border-[var(--info)] bg-[var(--info-soft)] p-3 shadow-sm">
                <div className="text-xs font-black text-[var(--info)] mb-1">ب- حجم بيانات التدريب</div>
                <p className="text-[11px] leading-snug text-[var(--text)]">
                  يتعلم من بيانات كثيرة ومتنوعة: <b>نصوص، كتب، مقالات، برمجيات</b> ومصادر أخرى حسب طبيعة النموذج.
                  <br />
                  وحجم النصوص الحديثة ينقاس بعدد الرموز <b>Tokens</b> مش بعدد الكلمات فقط.
                </p>
              </div>
              <div className="rounded-2xl border border-[var(--safe)] bg-[var(--safe-soft)] p-3 shadow-sm">
                <div className="text-xs font-black text-[var(--safe)] mb-1">ج- القدرة الحاسوبية</div>
                <p className="text-[11px] leading-snug text-[var(--text)]">
                  تدريب نموذج كبير محتاج عمليات حسابية كثيرة وموارد حاسوبية مناسبة؛ وده يربطنا بالدرس الثاني لما اتكلمنا عن وحدات المعالجة زي <b>GPU</b>.
                </p>
              </div>
            </div>
          </div>
        </Place>

        {/* Left Column: Diagram + Size Question + Examples */}
        <Place x={40} y={134} w={580} h={556} at={0.7}>
          <div className="h-full flex flex-col gap-3 text-right" dir="rtl">
            <LlmPillarsSvg className="w-full h-auto rounded-2xl shadow-sm" />

            <div className="rounded-2xl border border-[var(--warn)] bg-[var(--warn-soft)] p-3.5 shadow-sm">
              <div className="text-xs font-black text-[var(--warn)] mb-1">❓ هل كل ما زاد حجم النموذج أصبح أفضل؟</div>
              <p className="text-xs leading-relaxed text-[var(--text)]">
                <b>مش بالضرورة.</b> زيادة الحجم قد تساعد في قدرات كثيرة، لكن جودة البيانات وطريقة التدريب وتصميم النموذج عوامل مهمة أيضاً، وليس كل نموذج أكبر هو الأنسب دائماً لكل مهمة.
              </p>
            </div>

            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3.5 shadow-sm">
              <div className="text-xs font-black text-[var(--text)] mb-2">🌐 أمثلة على نماذج اللغة الكبيرة أو أنظمة تعتمد عليها:</div>
              <div className="grid grid-cols-3 gap-2 text-center">
                {['ChatGPT', 'Claude', 'Gemini'].map((ex) => (
                  <div key={ex} className="rounded-xl border border-[var(--primary)] bg-[var(--primary-soft)] py-2 px-2 text-xs font-black text-[var(--primary)]">
                    {ex}
                  </div>
                ))}
              </div>
              <p className="text-[11px] text-[var(--muted)] mt-2">
                مش محتاجين نحفظ أرقامهم، المهم نفهم المفهوم العام.
              </p>
            </div>
          </div>
        </Place>
      </Scene>
    ),
  },
  {
    id: 'rlhf-alignment',
    title: '٦ · التعلم المعزز من التغذية الراجعة البشرية (RLHF)',
    scene: true,
    notes: (
      <>
        <p>اشرح أن النموذج بعد التدريب الأولي قد يكتب نصوصاً سليمة لغوياً لكنها لا تتبع التعليمات؛ وهنا يأتي دور RLHF.</p>
        <p>أكد أن RLHF يحسّن السلوك والأسلوب لكنه لا يضمن صحة كل معلومة.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="التعلم المعزز من خلال التغذية الراجعة البشرية · المراحل الثلاث · حدوده">
          ٦. ما هو RLHF؟ (Reinforcement Learning from Human Feedback)
        </Heading>

        {/* Right Column: Definition + Why + 3 Stages */}
        <Place x={645} y={134} w={595} h={556} at={0.3}>
          <div className="h-full flex flex-col gap-3 text-right" dir="rtl">
            <div className="rounded-2xl border border-[var(--primary)] bg-[var(--primary-soft)] p-3.5 shadow-sm">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-black text-[var(--primary)]">🤝 التعلم المعزز من التغذية الراجعة البشرية</span>
                <span className="text-[10px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>
              </div>
              <p className="text-xs leading-relaxed text-[var(--text)] font-bold">
                «الضبط بجعل التقييم البشري مكافأة.»
              </p>
              <p className="text-[11.5px] text-[var(--text)] mt-1.5">
                النموذج بعد التدريب الأولي ممكن يكتب كلام صحيح لغوياً، لكن أحياناً:
                لا يتبع التعليمات بدقة · يخرج عن الموضوع · أو يعطي إجابات غير مناسبة أو غير مفيدة.
              </p>
            </div>

            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3.5 shadow-sm">
              <div className="text-xs font-black text-[var(--info)] mb-2">⚙️ إزاي RLHF بيشتغل؟ (٣ مراحل):</div>
              <div className="space-y-2 text-xs leading-relaxed text-[var(--text)]">
                <div className="rounded-xl bg-[var(--info-soft)] p-2.5 border border-[var(--info)]">
                  <b>١- التدريب الأولي:</b> النموذج بيتعلم اللغة من بيانات ضخمة.
                </div>
                <div className="rounded-xl bg-[var(--warn-soft)] p-2.5 border border-[var(--warn)]">
                  <b>٢- التقييم البشري:</b> بشر بيقيموا إجابات مختلفة للنموذج ويحددوا أي إجابة أفضل أو أكثر ملاءمة.
                </div>
                <div className="rounded-xl bg-[var(--safe-soft)] p-2.5 border border-[var(--safe)]">
                  <b>٣- الضبط باستخدام التعلم المعزز:</b> يتم استخدام التقييم البشري كمكافأة لتوجيه النموذج نحو الإجابات الأفضل.
                </div>
              </div>
            </div>
          </div>
        </Place>

        {/* Left Column: Diagram + Practical Example + Limits + Student Question */}
        <Place x={40} y={134} w={580} h={556} at={0.7}>
          <div className="h-full flex flex-col gap-2.5 text-right" dir="rtl">
            <RlhfPipelineSvg className="w-full h-auto rounded-2xl shadow-sm" />

            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3 shadow-sm">
              <div className="text-xs font-black text-[var(--primary)] mb-1">💡 مثال يقرب الفكرة للطالب:</div>
              <p className="text-[11.5px] leading-relaxed text-[var(--text)]">
                لو سألنا النموذج سؤالاً وطلع إجابتين: <b>الأولى</b> طويلة وخارج الموضوع، و<b>الثانية</b> واضحة ومباشرة ومناسبة للمستخدم.
                البشر بيفضلوا الإجابة الثانية، والنموذج بيتعلم يميل للأسلوب الأفضل.
              </p>
            </div>

            <div className="rounded-2xl border border-[var(--danger)] bg-[var(--danger-soft)] p-3 shadow-sm">
              <div className="text-xs font-black text-[var(--danger)] mb-1">❓ هل RLHF بيضمن إن الذكاء الاصطناعي مش هيغلط؟</div>
              <p className="text-[11.5px] leading-snug text-[var(--text)]">
                <b>لا.</b> RLHF يحسّن اتباع التعليمات، أسلوب الإجابة، وبعض جوانب السلوك والسلامة؛ لكنه مش ضمان لصحة كل معلومة أو أمان كل مخرج.
              </p>
            </div>

            <div className="rounded-2xl border border-[var(--info)] bg-[var(--info-soft)] p-2.5 shadow-sm">
              <p className="text-[11.5px] font-bold text-[var(--text)]">
                🙋 <b>سؤال للطلاب:</b> ما الفائدة الأساسية من RLHF؟ <span className="text-[var(--safe)]">تحسين مواءمة إجابات النموذج مع تفضيلات البشر وتعليماتهم.</span>
              </p>
            </div>
          </div>
        </Place>
      </Scene>
    ),
  },
  {
    id: 'multimodal-ai',
    title: '٧ · الذكاء الاصطناعي متعدد الوسائط ومخاطره',
    scene: true,
    notes: (
      <>
        <p>عرّف تعدد الوسائط والوسيط من كتاب الوزارة، واستعرض الأمثلة الأربعة والتمثيلات الرقمية والمخاطر.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="الوسيط (Media) · أمثلة عملية · التمثيلات الرقمية · مخاطر لازم ناخد بالنا منها">
          ٧. ما هو الذكاء الاصطناعي متعدد الوسائط (Multimodal AI)؟
        </Heading>

        {/* Right Column: Definitions + 4 Practical Examples */}
        <Place x={645} y={134} w={595} h={556} at={0.3}>
          <div className="h-full flex flex-col gap-2.5 text-right" dir="rtl">
            <div className="rounded-2xl border border-[var(--primary)] bg-[var(--primary-soft)] p-3 shadow-sm">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-black text-[var(--primary)]">🎨 تعدد الوسائط والوسيط</span>
                <span className="text-[10px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>
              </div>
              <p className="text-xs leading-relaxed text-[var(--text)]">
                <b>تعدد الوسائط (Multimodal AI):</b> «نموذج واحد يتعامل مع أنواع متعددة من البيانات.»
                <br />
                <b>الوسيط (Media):</b> «نوع واحد من البيانات (نص، صورة، صوت...).»
              </p>
            </div>

            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3 shadow-sm">
              <div className="text-xs font-black text-[var(--info)] mb-2">🛠️ أمثلة عملية قريبة من الطالب:</div>
              <div className="grid grid-cols-2 gap-2 text-[11.5px]">
                <div className="rounded-xl border border-[var(--info)] bg-[var(--info-soft)] p-2.5">
                  <div className="font-black text-[var(--info)]">🖼️ صورة ➔ نص</div>
                  <p className="text-[var(--text)] mt-0.5">يصف محتوى الصورة أو يقرأ سؤالاً مكتوباً داخلها.</p>
                </div>
                <div className="rounded-xl border border-[var(--safe)] bg-[var(--safe-soft)] p-2.5">
                  <div className="font-black text-[var(--safe)]">🎙️ صوت ➔ نص</div>
                  <p className="text-[var(--text)] mt-0.5">يحول الكلام المسموع إلى نص مكتوب.</p>
                </div>
                <div className="rounded-xl border border-[var(--primary)] bg-[var(--primary-soft)] p-2.5">
                  <div className="font-black text-[var(--primary)]">📝 نص ➔ صورة</div>
                  <p className="text-[var(--text)] mt-0.5">ينشئ صورة بناءً على وصف نصي.</p>
                </div>
                <div className="rounded-xl border border-[var(--warn)] bg-[var(--warn-soft)] p-2.5">
                  <div className="font-black text-[var(--warn)]">🎬 تحليل الفيديو</div>
                  <p className="text-[var(--text)] mt-0.5">يتعامل مع اللقطات والصوت والنص معاً.</p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-3 shadow-sm">
              <div className="text-xs font-black text-[var(--text)] mb-1">🔢 إزاي الكمبيوتر بيتعامل معها مع بعض؟</div>
              <p className="text-[11.5px] leading-relaxed text-[var(--text)]">
                كل نوع بيانات يتحول لـ <b>قيم رقمية</b>، والأنظمة الحديثة تربط التمثيلات الرقمية للنص والصورة والصوت معاً (عبر نموذج واحد أو مكونات متخصصة متكاملة).
                <br />
                <span className="text-[var(--muted)]">ملحوظة مهمة: كون النموذج متعدد الوسائط مش معناه إنه بيدعم كل أنواع البيانات دائماً.</span>
              </p>
            </div>
          </div>
        </Place>

        {/* Left Column: Diagram + 4 Risks */}
        <Place x={40} y={134} w={580} h={556} at={0.7}>
          <div className="h-full flex flex-col gap-3 text-right" dir="rtl">
            <MultimodalFlowSvg className="w-full h-auto rounded-2xl shadow-sm" />

            <div className="rounded-2xl border border-[var(--danger)] bg-[var(--danger-soft)] p-4 shadow-sm">
              <div className="text-sm font-black text-[var(--danger)] mb-2">⚠️ مخاطر لازم ناخد بالنا منها:</div>
              <ul className="space-y-1.5 text-xs leading-relaxed text-[var(--text)]">
                <li className="flex gap-2"><span className="font-black text-[var(--danger)]">•</span><span>ممكن يقرأ جزءاً من الصورة بشكل غير صحيح.</span></li>
                <li className="flex gap-2"><span className="font-black text-[var(--danger)]">•</span><span>ممكن يخطئ في تحويل الكلام إلى نص.</span></li>
                <li className="flex gap-2"><span className="font-black text-[var(--danger)]">•</span><span>الصور والأصوات أحياناً تحتوي على معلومات خاصة وحساسة.</span></li>
                <li className="flex gap-2"><span className="font-black text-[var(--danger)]">•</span><span>يجب مراعاة حقوق استخدام الصور والصوت والبيانات.</span></li>
              </ul>
            </div>
          </div>
        </Place>
      </Scene>
    ),
  },
];
