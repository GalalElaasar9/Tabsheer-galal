// Teacher narration script & story tags · Grade 2 · Unit 7 · Lesson 3 (g2u7l3)
export const SCRIPT: Record<string, string[]> = {
  cover: ['أهلاً بكم في الدرس الثالث والأخير من الفصل السابع: نماذج اللغة الكبيرة والذكاء الاصطناعي التوليدي.'],
  journey: ['في هذا الدرس سنفهم كيف يكتب نموذج اللغة ويرد علينا، ما هو الـ Token، ولماذا تحدث الهلوسة، وما معنى LLM وRLHF وتعدد الوسائط.'],
  'intro-and-language-model': ['نموذج اللغة لا يحفظ الفقرات من الإنترنت، بل يتعلم أنماط تسلسل الرموز ويحسب احتمالات الرمز التالي بناءً على السياق. والذكاء الاصطناعي التوليدي ينشئ نصاً أو صوراً أو صوتاً جديداً.'],
  'next-token-and-tokens': ['توليد النص يتم رمزاً بعد رمز: مثل "طقس اليوم" ➔ "مشمس" ➔ "و" ➔ "دافئ". والرمز Token قد يكون كلمة كاملة أو جزءاً من كلمة أو علامة ترقيم.'],
  'hallucination-and-factcheck': ['الهلوسة تعني إنتاج معلومة غير صحيحة أو مختلقة بأسلوب مقنع. تذكروا دائماً: الطلاقة لا تساوي الحقيقة، ولذلك نحتاج للتحقق من الحقائق من مصادر موثوقة.'],
  'order-next-token': ['رتّبوا خطوات توليد النص بالتنبؤ بالرمز التالي بالترتيب الصحيح.'],
  'check-lm-hallucination': ['دعونا نختبر فهمنا للرمز (Token) والفرق بين الطلاقة وصحة المعلومات.'],
  'llm-three-pillars': ['نموذج اللغة الكبير LLM يعتمد على ٣ جوانب مترابطة: عدد المعلمات Parameters (بالمليارات)، حجم بيانات التدريب بالـ Tokens، والقدرة الحاسوبية مثل GPU.'],
  'rlhf-alignment': ['تقنية RLHF تضبط النموذج بجعل التقييم البشري مكافأة عبر ٣ مراحل لتحسين اتباع التعليمات والأسلوب، لكنها لا تضمن صحة كل معلومة.'],
  'order-rlhf': ['رتّبوا مراحل عمل RLHF الثلاث من التدريب الأولي حتى الضبط بالتعلم المعزز.'],
  'multimodal-ai': ['الذكاء الاصطناعي متعدد الوسائط يتعامل مع أنواع مختلفة من البيانات مثل النص والصورة والصوت والفيديو، مع ضرورة الانتباه لمخاطر الأخطاء والخصوصية وحقوق الاستخدام.'],
  'check-llm-rlhf-multimodal': ['تحققوا من فهمكم لدور RLHF وحدود تعدد الوسائط.'],
  'unit7-bridge-and-summary': ['هكذا تكتمل الصورة في الوحدة السابعة: من التعلم الآلي (٧-١) إلى الشبكات العصبية والتعلم العميق (٧-٢) إلى نماذج اللغة الكبيرة والذكاء التوليدي (٧-٣).'],
  'class-discussion': ['ناقشوا أسئلة الفصل الثمانية مع الطلاب وتأكدوا من الإجابات النموذجية.'],
  'applied-school-club': ['حالة تطبيقية مهمة: لماذا أخطأ روبوت المحادثة في تواريخ تأسيس المدرسة رغم أسلوبه الممتاز؟'],
  'final-quiz': ['اختبار ختامي سريع من ٧ أسئلة لقياس استيعاب الدرس الثالث بالكامل.'],
};

type TagKind =
  | 'answer' | 'careful' | 'compare' | 'detail' | 'example'
  | 'how' | 'journey' | 'parts' | 'problem' | 'question'
  | 'review' | 'solution' | 'story' | 'summary' | 'term';

export const TAG: Record<string, TagKind> = {
  journey: 'journey',
  'intro-and-language-model': 'term',
  'next-token-and-tokens': 'how',
  'order-next-token': 'question',
  'hallucination-and-factcheck': 'careful',
  'check-lm-hallucination': 'question',
  'llm-three-pillars': 'parts',
  'rlhf-alignment': 'how',
  'order-rlhf': 'question',
  'multimodal-ai': 'example',
  'check-llm-rlhf-multimodal': 'question',
  'unit7-bridge-and-summary': 'summary',
  'class-discussion': 'review',
  'applied-school-club': 'story',
  'final-quiz': 'question',
};
