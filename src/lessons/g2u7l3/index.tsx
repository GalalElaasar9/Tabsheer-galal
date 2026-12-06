// Grade 2 · Unit 7 · Lesson 3 — Large Language Models & Generative AI (نماذج اللغة الكبيرة والذكاء الاصطناعي التوليدي)
import type { FrameDef, LessonDef } from '../../board/types';
import { Eyebrow, Title } from '../../kit/blocks';
import { OrderActivity, QuestionList, RevealCard, ScoredQuiz } from '../../kit/questions';
import { APPLIED, CHECKS, DISCUSSION, ORDERS, QUIZ } from './data';
import { intro, part1 } from './scenes1';
import { part2 } from './scenes2';
import { part3 } from './scenes3';
import { SCRIPT, TAG } from './script';
import { Tag } from '../../sketch/Sketch';

const check = (id: string, title: string, items: typeof CHECKS[string], h?: number): FrameDef => ({
  id,
  title: `✋ ${title}`,
  h,
  notes: <p>اسأل الطلاب أولاً واجعلهم يفكرون، ثم اضغط الإجابة مع التفسير المكتوب أسفلها.</p>,
  render: () => (
    <>
      <Eyebrow>✋ تأكد من فهمك</Eyebrow>
      <Title>{title}</Title>
      <QuestionList className="grid gap-3 mt-4" items={items} />
    </>
  ),
});

const order = (id: string, title: string, o: { steps: string[]; done: string }, h?: number): FrameDef => ({
  id,
  title: `✋ ${title}`,
  h,
  notes: <p>رتّب الخطوات بالضغط عليها. الخطوة غير المتطابقة تهتز لتصحيح المسار.</p>,
  render: () => (
    <>
      <Eyebrow>✋ تأكد من فهمك</Eyebrow>
      <Title>{title}</Title>
      <div className="mt-4"><OrderActivity {...o} /></div>
    </>
  ),
});

const lesson: LessonDef = {
  id: 'g2u7l3',
  title: 'نماذج اللغة الكبيرة والذكاء الاصطناعي التوليدي',
  subtitle: 'نموذج اللغة · التنبؤ بالرمز (Token) · الهلوسة والتحقق · LLM و RLHF · الذكاء متعدد الوسائط',
  sections: [
    {
      title: '١ · نموذج اللغة وتوليد النص والهلوسة',
      frames: [
        ...intro,
        part1[0], // intro-and-language-model
        part1[1], // next-token-and-tokens
        order('order-next-token', 'رتّب خطوات توليد النص بالتنبؤ بالرمز التالي', ORDERS.nextToken),
        part1[2], // hallucination-and-factcheck
        check('check-lm-hallucination', 'تأكد من فهمك للرمز (Token) والهلوسة والتحقق', CHECKS.languageModelAndTokens),
      ],
    },
    {
      title: '٢ · نماذج اللغة الكبيرة (LLM) و RLHF وتعدد الوسائط',
      frames: [
        part2[0], // llm-three-pillars
        part2[1], // rlhf-alignment
        order('order-rlhf', 'رتّب مراحل عمل RLHF الثلاث', ORDERS.rlhf),
        part2[2], // multimodal-ai
        check('check-llm-rlhf-multimodal', 'تأكد من فهمك لـ RLHF والذكاء متعدد الوسائط', CHECKS.llmRlhfMultimodal),
      ],
    },
    {
      title: '٣ · الربط بين دروس الوحدة والملخص والمناقشة والتطبيق',
      frames: [
        part3[0], // unit7-bridge-and-summary
        {
          id: 'class-discussion',
          title: '١٠ · أسئلة للمناقشة في الفصل (٨ أسئلة)',
          h: 1120,
          notes: <p>ناقش كل سؤال مع الطلاب ثم اضغط البطاقة لعرض الإجابة النموذجية.</p>,
          render: () => (
            <>
              <Eyebrow>💬 ١٠ · أسئلة للمناقشة في الفصل</Eyebrow>
              <Title>٨ أسئلة للمناقشة الصفية — اضغط كل سؤال لعرض الإجابة</Title>
              <div className="grid grid-cols-2 gap-3 mt-4 items-start">
                {DISCUSSION.map(([q, a]) => <RevealCard key={q} q={q} a={a} />)}
              </div>
            </>
          ),
        },
        {
          id: 'applied-school-club',
          title: 'سؤال تطبيقي مميز للطلاب',
          h: 820,
          notes: <p>اطلب من الطلاب تحليل الموقف قبل الكشف عن كل إجابة.</p>,
          render: () => (
            <>
              <Eyebrow>🎯 سؤال تطبيقي مميز للطلاب</Eyebrow>
              <Title>روبوت المحادثة ومقال تاريخ المدرسة</Title>
              <div className="rounded-2xl border border-[var(--warn)] bg-[var(--warn-soft)] p-4 text-sm font-bold leading-relaxed text-[var(--text)] mt-3 mb-4">
                {APPLIED.scenario}
              </div>
              <div className="grid grid-cols-2 gap-3 items-start">
                {APPLIED.items.map(([q, a]) => <RevealCard key={q} q={q} a={a} />)}
              </div>
            </>
          ),
        },
        {
          id: 'final-quiz',
          title: 'اختبار الدرس التفاعلي',
          h: 1150,
          notes: <p>٧ أسئلة تغطي جميع مفاهيم الدرس الثالث وأسئلة كتاب الوزارة.</p>,
          render: () => (
            <>
              <Eyebrow>🏁 التقييم النهائي</Eyebrow>
              <ScoredQuiz title="اختبر فهمك للدرس الثالث (7-3)" items={QUIZ} />
            </>
          ),
        },
      ],
    },
  ],
};

/** Attach each frame's narration script and story tag */
export const g2u7l3: LessonDef = {
  ...lesson,
  sections: lesson.sections.map(sec => ({
    ...sec,
    frames: sec.frames.map(f => {
      const tag = TAG[f.id];
      return {
        ...f,
        script: SCRIPT[f.id] ?? f.script,
        render: tag ? () => <>{f.render()}<Tag kind={tag} /></> : f.render,
      };
    }),
  })),
};
