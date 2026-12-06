// Unit 6 · Lesson 3 — Data Visualization & Communication (تصور البيانات والتواصل)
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
  id: 'u6l3',
  title: 'تصور البيانات والتواصل',
  subtitle: 'مفهوم تصور البيانات ووظيفتاه · Bar و Line و Scatter · Heatmap و Treemap · Overplotting · Data Storytelling',
  sections: [
    {
      title: '١ · مفهوم تصور البيانات واختيار الرسم البياني المناسب',
      frames: [
        ...intro,
        part1[0], // intro-visualization-meaning
        part1[1], // choosing-chart-types
        check('check-charts', 'تأكد من فهمك لاختيار الرسم البياني المناسب', CHECKS.chartSelection),
      ],
    },
    {
      title: '٢ · البيانات متعددة المتغيرات و Overplotting وسرد قصص البيانات',
      frames: [
        part2[0], // multivariate-and-overplotting
        part2[1], // data-storytelling
        check('check-story', 'تأكد من فهمك لتداخل النقاط والرسم البياني المضلل', CHECKS.multivariateAndStory),
        part2[2], // comprehensive-and-summary
        order('order-storytelling', 'رتّب خطوات إعداد قصة بيانات واضحة وصادقة لمدير المدرسة', ORDERS.storytellingSteps),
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
              <ScoredQuiz title="اختبر فهمك لدرس تصور البيانات والتواصل" items={QUIZ} />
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
export const u6l3: LessonDef = {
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
