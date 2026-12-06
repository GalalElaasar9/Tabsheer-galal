// Grade 2 · Unit 7 · Lesson 1 — Machine Learning Basics (أساسيات التعلم الآلي)
import type { FrameDef, LessonDef } from '../../board/types';
import { Eyebrow, Title } from '../../kit/blocks';
import { OrderActivity, QuestionList, RevealCard, ScoredQuiz } from '../../kit/questions';
import { APPLIED, CHECKS, ORDERS, QUIZ } from './data';
import { intro, part1 } from './scenes1';
import { part2 } from './scenes2';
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
  id: 'g2u7l1',
  title: 'أساسيات التعلم الآلي',
  subtitle: 'مفهوم التعلم الآلي · البرمجة التقليدية vs التعلم الآلي · الأنواع الثلاثة · التصنيف والتجميع · التحيز والصندوق الأسود',
  sections: [
    {
      title: '١ · مفهوم التعلم الآلي وأنواعه الثلاثة',
      frames: [
        ...intro,
        part1[0], // intro-and-meaning
        part1[1], // traditional-vs-ml
        part1[2], // supervised-learning
        part2[0], // unsupervised-and-reinforcement
        check('check-types', 'تأكد من فهمك للفرق بين البرمجة التقليدية وأنواع التعلم الآلي', CHECKS.mlTypes),
      ],
    },
    {
      title: '٢ · التصنيف والسمة والتجميع وحدود التعلم الآلي',
      frames: [
        part2[1], // classification-and-feature
        part2[2], // clustering-and-compare
        part2[3], // limits-and-summary
        check('check-limits', 'تأكد من فهمك للتجميع وحدود التعلم الآلي', CHECKS.classificationAndLimits),
        order('order-classification', 'رتّب خطوات بناء واستخدام نموذج التصنيف بمسؤولية', ORDERS.classificationSteps),
      ],
    },
    {
      title: '٣ · التقييم وبنك الأسئلة على الدرس',
      frames: [
        {
          id: 'quiz',
          title: 'اختيار من متعدد (Quiz)',
          h: 1150,
          render: () => (
            <>
              <Eyebrow>📝 التقييم · ١</Eyebrow>
              <ScoredQuiz title="اختبر فهمك لدرس أساسيات التعلم الآلي" items={QUIZ} />
            </>
          ),
        },
        {
          id: 'applied',
          title: 'أسئلة تطبيقية وسيناريوهات من الحياة',
          h: 950,
          render: () => (
            <>
              <Eyebrow>📝 التقييم · ٢</Eyebrow>
              <Title>مواقف تطبيقية: فكّر واكشف الإجابة</Title>
              <div className="grid grid-cols-2 gap-3 mt-4 items-start">
                {APPLIED.map(([q, a]) => <RevealCard key={q} q={q} a={a} />)}
              </div>
            </>
          ),
        },
      ],
    },
  ],
};

/** Attach each frame's narration script and story tag */
export const g2u7l1: LessonDef = {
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
