// Unit 6 · Lesson 1 — Statistical Inference (الاستدلال الإحصائي)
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
  id: 'u6l1',
  title: 'الاستدلال الإحصائي',
  subtitle: 'الاستدلال من العينة للمجتمع · التقدير النقطي والفاصل · فترة الثقة 95% و 99% · اختبار الفرضيات H0 و H1',
  sections: [
    {
      title: '١ · مفهوم الاستدلال الإحصائي والتقدير النقطي والفاصل',
      frames: [
        ...intro,
        part1[0], // intro-inference
        part1[1], // estimation-approaches
        check('check-inference', 'تأكد من فهمك للاستدلال الإحصائي والتقدير النقطي والفاصل', CHECKS.inferenceBasics),
      ],
    },
    {
      title: '٢ · فترة الثقة واختبار الفرضيات (H0 و H1)',
      frames: [
        part2[0], // confidence-interval
        check('check-confidence', 'تأكد من فهمك للتفسير الدقيق لمستوى الثقة', CHECKS.confidenceAndHypothesis),
        part2[1], // hypothesis-testing
        order('order-hypothesis', 'رتّب خطوات اختبار الفرضيات الإحصائية', ORDERS.hypothesisSteps),
      ],
    },
    {
      title: '٣ · القيمة الاحتمالية (P-value) والأخطاء والاختبارات والأهمية العملية',
      frames: [
        part3[0], // pvalue-and-alpha
        part3[1], // type1-type2-errors
        part3[2], // tests-and-significance
        part3[3], // lesson-case-and-summary
        check('check-pvalue', 'تأكد من فهمك لـ P-value وأخطاء الاختبار والأهمية العملية', CHECKS.pvalueAndErrors),
      ],
    },
    {
      title: '٤ · التقييم وبنك الأسئلة على الدرس',
      frames: [
        {
          id: 'quiz',
          title: 'اختيار من متعدد (Quiz)',
          h: 1150,
          render: () => (
            <>
              <Eyebrow>📝 التقييم · ١</Eyebrow>
              <ScoredQuiz title="اختبر فهمك لدرس الاستدلال الإحصائي" items={QUIZ} />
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
export const u6l1: LessonDef = {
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
