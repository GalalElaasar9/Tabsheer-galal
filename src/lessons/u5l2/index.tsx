// Unit 5 · Lesson 2 — Data Cleaning & Transformation (تنظيف البيانات وتحويلها)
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
  id: 'u5l2',
  title: 'تنظيف البيانات وتحويلها',
  subtitle: 'الربط بالدرس الأول · التنظيف والتحويل وقاعدة GIGO · القيم المفقودة · القيم الشاذة · التكرار · تحويل النوع وتوحيد الصيغ',
  sections: [
    {
      title: '١ · المقدمة ومفهوم التنظيف والتحويل وقاعدة GIGO',
      frames: [
        ...intro,
        part1[0], // intro-dirty-table
        part1[1], // cleaning-vs-transformation
        check('check-cleaning', 'تأكد من فهمك لرحلة البيانات وقاعدة GIGO', CHECKS.cleaningBasics),
      ],
    },
    {
      title: '٢ · معالجة القيم المفقودة والشاذة والمكررة وتحويل البيانات',
      frames: [
        part2[0], // missing-values
        part2[1], // outliers-handling
        order('order-outliers', 'رتّب الخطوات الأربع للتعامل مع القيم الشاذة', ORDERS.outlierSteps),
        part2[2], // duplicate-data
        part2[3], // type-and-format-conversion
        check('check-methods', 'تأكد من فهمك للمتوسط والوسيط وتحويل النوع وتوحيد الصيغة', CHECKS.methodsCheck),
      ],
    },
    {
      title: '٣ · التحجيم (Min-Max و Z-Score) وإعادة تشكيل البيانات والتطبيق الشامل',
      frames: [
        part3[0], // scaling-minmax-standardization
        part3[1], // reshaping-pivot
        part3[2], // reshaping-join-aggregation
        part3[3], // lesson-case-and-summary
        check('check-scaling', 'تأكد من فهمك للتحجيم وإعادة تشكيل البيانات', CHECKS.scalingAndReshaping),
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
              <ScoredQuiz title="اختبر فهمك لدرس تنظيف البيانات وتحويلها" items={QUIZ} />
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
export const u5l2: LessonDef = {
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
