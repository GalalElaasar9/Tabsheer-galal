// Unit 1 · Lesson 1 — Evolution of Information Technology and Social Transformation
import type { FrameDef, LessonDef } from '../../board/types';
import { Eyebrow, Title } from '../../kit/blocks';
import { OrderActivity, QuestionList, RevealCard, ScoredQuiz } from '../../kit/questions';
import { APPLIED, CHECKS, DIFF, ORDERS, QUIZ } from './data';
import { intro, part1 } from './scenes1';
import { part2 } from './scenes2';
import { part3 } from './scenes3';
import { part4 } from './scenes4';
import { SCRIPT, TAG } from './script';
import { Tag } from '../../sketch/Sketch';

const check = (id: string, title: string, items: typeof CHECKS[string], h?: number): FrameDef => ({
  id,
  title: `✋ ${title}`,
  h,
  notes: <p>اسأل الحاضرين أولاً واجعلهم يفكرون، ثم اضغط الإجابة مع التفسير العلمي المكتوب أسفلها.</p>,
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
  id: 'u1l1',
  title: 'تطور تكنولوجيا المعلومات والتحول الاجتماعي',
  subtitle: 'الفصل الأول: تكنولوجيا المعلومات والمجتمع · المراحل الخمس للتطور التقني والتحول الاجتماعي · بنك الأسئلة والتقييم',
  sections: [
    {
      title: 'المقدمة وخريطة الرحلة',
      frames: [...intro],
    },
    {
      title: '١ · مفهوم تكنولوجيا المعلومات وفكرة الدرس والمراحل الأولى',
      frames: [
        ...part1,
        check('check-intro', 'تأكد من استيعابك لمفهوم IT وفكرة الدرس والتحول الاجتماعي', CHECKS.introBasics),
      ],
    },
    {
      title: '٢ · ثورة الويب والهواتف والسحابة والذكاء الاصطناعي',
      frames: [
        ...part2,
      ],
    },
    {
      title: '٣ · قانون مور والترانزستور (بدون أي لخبطة)',
      frames: [
        ...part3,
        check('check-moore', 'تأكد من استيعابك للفرق بين قانون مور والترانزستور', CHECKS.mooreAndTransistor),
      ],
    },
    {
      title: '٤ · التغيرات الاجتماعية الخمسة والتقنيات الناشئة',
      frames: [
        ...part4,
        check('check-emerging', 'تأكد من فهمك للتقنيات الناشئة والحوسبة الطرفية والكمومية', CHECKS.emergingTech),
      ],
    },
    {
      title: '٥ · بنك الأسئلة والتقييم الشامل على الدرس',
      frames: [
        order('order-eras', 'رتّب مراحل تطور تكنولوجيا المعلومات الخمس ترتيباً زمنياً', ORDERS.erasOrder),
        {
          id: 'quiz',
          title: 'اختيار من متعدد (Quiz)',
          h: 1400,
          render: () => (
            <>
              <Eyebrow>📝 التقييم · ١</Eyebrow>
              <ScoredQuiz title="بنك أسئلة الدرس: اختر الإجابة الصحيحة (مراحل تطور تكنولوجيا المعلومات والتحول الاجتماعي)" items={QUIZ} />
            </>
          ),
        },
        {
          id: 'diff',
          title: 'فرّق بين المراحل التاريخية والمفاهيم الأساسية',
          h: 1100,
          render: () => (
            <>
              <Eyebrow>📝 التقييم · ٢</Eyebrow>
              <ScoredQuiz title="فرّق بين العصور التقنية وأثرها الاجتماعي" items={DIFF} />
            </>
          ),
        },
        {
          id: 'applied',
          title: 'أسئلة تطبيقية وسيناريوهات من الحياة',
          h: 1050,
          render: () => (
            <>
              <Eyebrow>📝 التقييم · ٣</Eyebrow>
              <Title>سيناريوهات واقعية ومواقف من امتحانات البكالوريا: فكّر واكشف الإجابة</Title>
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
export const u1l1: LessonDef = {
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
