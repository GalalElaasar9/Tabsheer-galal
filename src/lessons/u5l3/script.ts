// Narration script and tags for Unit 5 Lesson 3 — Open Data & APIs
import type { TagKind } from '../../sketch/Sketch';

export const SCRIPT: Record<string, string[]> = {
  cover: [
    'أهلاً بكم في الدرس الثالث من الوحدة الخامسة: البيانات المفتوحة وواجهات برمجة التطبيقات.',
    'النهارده هنتعلم إزاي نستفيد من البيانات المنشورة عالمياً، وإزاي البرامج بتطلب البيانات من بعضها عبر الـ API.',
  ],
  journey: [
    'خريطة رحلتنا في الدرس: بنبدأ بمفهوم البيانات المفتوحة والفرق بينها وبين المجانية، ثم أشهر 3 منصات عالمية ومعايير الاختيار، وبعدين الـ API ومكوناته وصيغة JSON.',
  ],
  'open-data-concept': [
    'مش لازم تجمع كل البيانات بنفسك! البيانات المفتوحة هي بيانات متاحة للعموم بشروط وتراخيص تسمح بالوصول إليها وإعادة استخدامها وتوزيعها.',
    'وخلي بالك: مش كل البيانات المجانية بيانات مفتوحة؛ لازم يكون فيه ترخيص يسمح بإعادة الاستخدام.',
  ],
  'open-data-sources-and-access': [
    'أشهر 3 منصات للبيانات المفتوحة هي: World Bank Open Data، و UN Data، و Kaggle.',
    'وقبل ما نستخدم أي بيانات نتحقق من 4 أمور: المصدر، طريقة الوصول، الترخيص، ومناسبتها للسؤال.. ونقدر نحصل عليها بالتنزيل المباشر زي ملف CSV أو من خلال API.',
  ],
  'api-concept-restaurant': [
    'الـ API أو واجهة برمجة التطبيقات هي مجموعة من القواعد تسمح لبرنامج يطلب بيانات من برنامج آخر، زي النادل في المطعم بالظبط!',
    'النادل بينقل طلب الأكل من العميل للمطبخ ويرجع بالأكل الجاهز، والـ API بينقل Request من الـ Client للـ Server ويرجع بالـ Response.',
  ],
  'api-components': [
    'مكونات الاتصال بالـ API خمسة: العميل Client، نقطة النهاية Endpoint وهي المسار المحدد للطلب، الخادم Server، الطلب Request، والاستجابة Response.',
  ],
  'json-format': [
    'الخادم غالباً بيرجع البيانات بصيغة JSON، وهي أزواج من الاسم والقيمة زي city و Cairo و temperature و 25.',
    'وخلي بالك: JSON صيغة شائعة جداً، لكنها مش الصيغة الوحيدة اللي بتستخدمها الـ APIs.',
  ],
  'license-and-attribution': [
    'هل البيانات المفتوحة معناها نستخدمها من غير شروط؟ لأ طبعاً! لازم نراجع الترخيص License اللي بيحدد المسموح والممنوع، ونلتزم بالإشارة إلى المصدر Attribution بذكر الجهة واسم البيانات والتاريخ والرابط.',
  ],
  'lesson-case-and-summary': [
    'تطبيق شامل لتصميم تطبيق معلومات دول العالم في 9 خطوات متكاملة، ومعاه ملخص لأهم 13 مصطلحاً في الدرس.',
  ],
  'check-opendata': [
    'أسئلة سريعة نتأكد بيها من فهم شروط البيانات المفتوحة ومنصاتها.',
  ],
  'check-api': [
    'أسئلة سريعة عن تشبيه المطعم ونقطة النهاية Endpoint.',
  ],
  'order-api': [
    'رتّب خطوات عملية الاتصال بواجهة برمجة التطبيقات من العميل حتى عرض النتيجة.',
  ],
  quiz: [
    'اختبار قصير يغطي البيانات المفتوحة ومكونات الـ API وصيغة JSON.',
  ],
  applied: [
    'مواقف تطبيقية واقعية: فكّر في كل موقف ثم اكشف الإجابة.',
  ],
};

export const TAG: Record<string, TagKind> = {
  cover: 'story',
  journey: 'journey',
  'open-data-concept': 'term',
  'open-data-sources-and-access': 'parts',
  'api-concept-restaurant': 'example',
  'api-components': 'detail',
  'json-format': 'careful',
  'license-and-attribution': 'careful',
  'lesson-case-and-summary': 'summary',
  'check-opendata': 'question',
  'check-api': 'question',
  'order-api': 'how',
  quiz: 'how',
  applied: 'example',
};
