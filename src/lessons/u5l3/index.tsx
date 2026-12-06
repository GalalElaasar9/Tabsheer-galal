// Unit 5 · Lesson 3 — Open Data & APIs (البيانات المفتوحة وواجهات برمجة التطبيقات)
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
  id: 'u5l3',
  title: 'البيانات المفتوحة وواجهات برمجة التطبيقات',
  subtitle: 'البيانات المفتوحة وتراخيصها · World Bank و UN Data و Kaggle · التنزيل المباشر و API · مكونات الاتصال و JSON',
  sections: [
    {
      title: '١ · البيانات المفتوحة ومنصاتها ومعايير اختيارها',
      frames: [
        ...intro,
        part1[0], // open-data-concept
        part1[1], // open-data-sources-and-access
        check('check-opendata', 'تأكد من فهمك للبيانات المفتوحة ومنصاتها', CHECKS.openDataBasics),
      ],
    },
    {
      title: '٢ · واجهات برمجة التطبيقات (API) ومكونات الاتصال وصيغة JSON',
      frames: [
        part2[0], // api-concept-restaurant
        part2[1], // api-components
        order('order-api', 'رتّب خطوات عملية الاتصال بالـ API', ORDERS.apiFlowSteps),
        part2[2], // json-format
        part2[3], // license-and-attribution
        part2[4], // lesson-case-and-summary
        check('check-api', 'تأكد من فهمك لآلية عمل الـ API ونقطة النهاية', CHECKS.apiAndJson),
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
              <ScoredQuiz title="اختبر فهمك لدرس البيانات المفتوحة والـ APIs" items={QUIZ} />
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
export const u5l3: LessonDef = {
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
