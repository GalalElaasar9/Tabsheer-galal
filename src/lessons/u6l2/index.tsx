// Unit 6 · Lesson 2 — Regression Analysis & Evaluation (استخدام تحليل الانحدار وتقييمه)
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
  id: 'u6l2',
  title: 'استخدام تحليل الانحدار وتقييمه',
  subtitle: 'المتغير التفسيري والاستجابة · الانحدار البسيط والمتعدد · المربعات الصغرى والمتبقي · R² و RMSE و MAE · الارتباط والسببية',
  sections: [
    {
      title: '١ · تحليل الانحدار البسيط والمتعدد والمربعات الصغرى',
      frames: [
        ...intro,
        part1[0], // regression-variables
        part1[1], // simple-vs-multiple
        part1[2], // least-squares-residuals
        check('check-basics', 'تأكد من فهمك لمعادلة الانحدار البسيط والمتبقي', CHECKS.regressionBasics),
      ],
    },
    {
      title: '٢ · مؤشرات التقييم والارتباط والسببية والتطبيق الشامل',
      frames: [
        part2[0], // evaluation-metrics
        part2[1], // correlation-vs-causation
        check('check-eval', 'تأكد من فهمك لمؤشرات الأخطاء والارتباط والسببية', CHECKS.evaluationAndCausation),
        part2[2], // canteen-case-summary
        order('order-canteen', 'رتّب خطوات بناء وتقييم نموذج توقع مبيعات مقصف المدرسة', ORDERS.canteenSteps),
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
              <ScoredQuiz title="اختبر فهمك لدرس تحليل الانحدار وتقييمه" items={QUIZ} />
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
export const u6l2: LessonDef = {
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
