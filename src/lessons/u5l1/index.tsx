// Unit 5 · Lesson 1 — Data Collection Methods (طرق جمع البيانات)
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
  id: 'u5l1',
  title: 'طرق جمع البيانات',
  subtitle: 'مشكلة العينة العادلة · مفهوم البيانات وجمعها · تسلسل تحليل البيانات · البيانات الأولية والثانوية والمقارنة بينهما',
  sections: [
    {
      title: '١ · المقدمة ومفهوم البيانات وتسلسل التحليل',
      frames: [
        ...intro,
        part1[0], // intro-problem
        part1[1], // data-and-collection
        check('check-basics', 'تأكد من فهمك لمفهوم البيانات وتسلسل تحليلها', CHECKS.dataBasics),
        order('order-study', 'رتّب خطوات دراسة معرفة متوسط ساعات المذاكرة اليومية للطلاب', ORDERS.studySteps),
      ],
    },
    {
      title: '٢ · البيانات الأولية والبيانات الثانوية والمقارنة بينهما',
      frames: [
        part1[2], // primary-data
        part1[3], // secondary-data
        part1[4], // primary-vs-secondary
        check('check-types', 'تأكد من فهمك للفرق بين البيانات الأولية والثانوية', CHECKS.primaryVsSecondary),
      ],
    },
    {
      title: '٣ · أخذ العينات وطرقها وتحيز أخذ العينات والتطبيق الشامل',
      frames: [
        part2[0], // sampling-population-census
        part2[1], // sampling-methods
        part2[2], // sampling-bias-types
        part2[3], // reduce-sampling-bias
        part2[4], // lesson-case-summary
        check('check-sampling', 'تأكد من فهمك لطرق أخذ العينات وأنواع التحيز', CHECKS.samplingAndBias),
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
              <ScoredQuiz title="اختبر فهمك لدرس طرق جمع البيانات" items={QUIZ} />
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
export const u5l1: LessonDef = {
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
