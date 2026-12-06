// Grade 2 · Unit 7 · Lesson 1 — Machine Learning Basics (أساسيات التعلم الآلي)
import type { FrameDef, LessonDef } from '../../board/types';
import { Eyebrow, Title } from '../../kit/blocks';
import { OrderActivity, QuestionList, RevealCard, ScoredQuiz } from '../../kit/questions';
import { APPLIED, CHECKS, ORDERS, QUIZ } from './data';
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
  id: 'g2u7l1',
  title: 'أساسيات التعلم الآلي',
  subtitle: 'البيانات والأنماط · البرمجة التقليدية vs التعلم الآلي · الأنواع الثلاثة · التجميع · التصنيف والسمة',
  sections: [
    {
      title: '١ · مفهوم التعلم الآلي والفرق عن البرمجة التقليدية',
      frames: [
        ...intro,
        part1[0], // intro-and-meaning
        part1[1], // definition-four-parts
        part1[2], // traditional-vs-ml
        part1[3], // three-types-and-supervised
        check('check-types', 'تأكد من فهمك للتعلم الآلي وأنواعه الثلاثة', CHECKS.mlTypes),
      ],
    },
    {
      title: '٢ · غير الخاضع للإشراف والتجميع والمعزز والتصنيف والسمة',
      frames: [
        part2[0], // unsupervised-and-clustering
        part2[1], // reinforcement-and-compare
        part2[2], // classification-stages
        part2[3], // feature-and-summary
        part3[0], // clustering-detailed
        part3[1], // limits-bias-blackbox-hitl
        part3[2], // school-app-summary-link
        check('check-classification', 'تأكد من فهمك للتجميع والسمات وحدود التعلم الآلي', CHECKS.classificationAndFeatures),
        order('order-classification', 'رتّب خطوات التعلم الآلي والتصنيف من البيانات حتى التنبؤ', ORDERS.classificationSteps),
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
