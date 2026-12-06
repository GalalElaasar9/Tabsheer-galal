// Board scenes · Grade 2 · Unit 7 · Lesson 1 · Part 2: Unsupervised & Clustering, Reinforcement & Comparison, Classification, Feature
import type { FrameDef } from '../../board/types';
import { Heading, Place, Scene } from '../../sketch/Sketch';
import {
  ClassificationStagesSvg,
  FeaturesVisualSvg,
  ReinforcementLoopSvg,
  UnsupervisedClustersSvg,
} from './visuals';

export const part2: FrameDef[] = [
  {
    id: 'unsupervised-and-clustering',
    title: 'التعلم غير الخاضع للإشراف والتجميع',
    scene: true,
    notes: (
      <>
        <p><b>النوع الثاني: التعلم غير الخاضع للإشراف (Unsupervised Learning) + التجميع (Clustering)</b></p>
        <p>مثال المتجر الإلكتروني وجدول العملاء الخمسة، دور الإنسان في تفسير المجموعات، وتفكيك مصطلح التجميع وملاحظة K-means.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="اكتشاف المجموعات بدون وسوم · وتقسيم البيانات إلى عناقيد وفق السمات ومقياس التشابه">
          ٣ · التعلم غير الخاضع للإشراف والتجميع (Clustering) 🧩
        </Heading>

        {/* Right: Unsupervised Learning + 5-customer table + SVG */}
        <Place x={50} y={112} w={575} h={575} at={1}>
          <div className="p-3.5 rounded-2xl bg-[var(--surface-2)] border-2 border-[var(--safe)] h-full flex flex-col justify-between gap-2 shadow-md text-right font-sans" dir="rtl">
            <div className="rounded-xl bg-[var(--safe-soft)] border border-[var(--safe)] p-2.5">
              <div className="font-black text-[var(--safe)] text-[14px]">النوع الثاني: التعلم غير الخاضع للإشراف (Unsupervised)</div>
              <p className="text-[12px] text-[var(--text)] font-bold mt-0.5">
                <span className="text-[var(--safe)] font-black">التعريف <span className="text-[9.5px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>: </span>
                يجد مجموعات بدون وسوم (بدون إرفاق الإجابة الصحيحة لكل عميل).
              </p>
            </div>

            <div className="rounded-xl bg-[var(--surface)] border border-[var(--border)] p-2.5">
              <div className="font-black text-[var(--safe)] text-[12px] mb-1">🛒 مثال: متجر إلكتروني عنده بيانات العملاء (بدون وسوم)</div>
              <table className="w-full text-[11.2px] border-collapse text-[var(--text)]">
                <thead>
                  <tr className="border-b border-[var(--border)] text-[var(--warn)]">
                    <th className="py-1 px-2 text-right">العميل</th>
                    <th className="py-1 px-2 text-right">عدد مرات الشراء</th>
                    <th className="py-1 px-2 text-right">قيمة المشتريات</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border)] font-semibold">
                  <tr><td className="py-0.5 px-2">أحمد</td><td className="py-0.5 px-2">20</td><td className="py-0.5 px-2">5000</td></tr>
                  <tr><td className="py-0.5 px-2">محمد</td><td className="py-0.5 px-2">18</td><td className="py-0.5 px-2">4500</td></tr>
                  <tr><td className="py-0.5 px-2">سارة</td><td className="py-0.5 px-2">3</td><td className="py-0.5 px-2">500</td></tr>
                  <tr><td className="py-0.5 px-2">منى</td><td className="py-0.5 px-2">4</td><td className="py-0.5 px-2">600</td></tr>
                  <tr><td className="py-0.5 px-2">علي</td><td className="py-0.5 px-2">10</td><td className="py-0.5 px-2">2000</td></tr>
                </tbody>
              </table>
            </div>

            <UnsupervisedClustersSvg />
          </div>
        </Place>

        {/* Left: Human interpretation note + Clustering term */}
        <Place x={645} y={112} w={585} h={575} at={2}>
          <div className="p-3.5 rounded-2xl bg-[var(--surface-2)] border-2 border-[var(--primary)] h-full flex flex-col justify-between gap-2.5 shadow-md text-right font-sans" dir="rtl">
            <div className="rounded-xl bg-[var(--warn-soft)] border border-[var(--warn)] p-3 text-[12px] text-[var(--text)] font-semibold leading-relaxed">
              <div className="font-black text-[var(--warn)] text-[13px] mb-1">⚠️ نقطة مهمة: دور الإنسان لا ينتهي</div>
              الكمبيوتر يقترح مجموعات محتملة حسب السمات ومقياس التشابه والإعدادات، لكنه مش بيثبت إن المجموعات دي موجودة طبيعياً أو إنها التفسير الوحيد للبيانات؛ <b>الإنسان هو اللي بيفسر معنى المجموعات ويفحص هل النتائج منطقية</b>.
            </div>

            <div className="rounded-xl bg-[var(--primary-soft)] border border-[var(--primary)] p-3">
              <div className="font-black text-[var(--primary)] text-[14px] mb-1">🧩 مصطلح مهم: التجميع (Clustering)</div>
              <p className="text-[12.2px] text-[var(--text)] font-bold leading-relaxed">
                <span className="text-[var(--primary)] font-black">التعريف <span className="text-[9.5px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>: </span>
                طريقة تقسم البيانات إلى عناقيد وفق السمات ومقياس التشابه والإعدادات المستخدمة.
              </p>
              <div className="grid grid-cols-2 gap-1.5 mt-2 text-[11.5px] text-[var(--text)] font-semibold">
                <div className="rounded-lg bg-[var(--surface)] px-2.5 py-1.5"><b>البيانات:</b> المعلومات اللي عندنا</div>
                <div className="rounded-lg bg-[var(--surface)] px-2.5 py-1.5"><b>السمات:</b> الخصائص اللي بنقارن بينها</div>
                <div className="rounded-lg bg-[var(--surface)] px-2.5 py-1.5"><b>التشابه:</b> مدى قرب البيانات من بعضها</div>
                <div className="rounded-lg bg-[var(--surface)] px-2.5 py-1.5"><b>العناقيد:</b> مجموعات العناصر المتشابهة</div>
              </div>
            </div>

            <div className="rounded-xl bg-[var(--info-soft)] border border-[var(--info)] p-2.5 text-[11.8px] text-[var(--text)] font-semibold">
              <b className="text-[var(--info)]">📌 ملحوظة إضافية: </b>
              بعض خوارزميات التجميع مثل <b dir="ltr">K-means</b> تحتاج تحديد عدد العناقيد مسبقاً، وخوارزميات أخرى لا تتطلب ذلك بالطريقة نفسها.
            </div>
          </div>
        </Place>
      </Scene>
    ),
  },
  {
    id: 'reinforcement-and-compare',
    title: 'التعلم المعزز ومقارنة الأنواع الثلاثة',
    scene: true,
    notes: (
      <>
        <p><b>النوع الثالث: التعلم المعزز (Reinforcement Learning) + ٤. مقارنة الأنواع الثلاثة</b></p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="التعلم بالتجربة والمكافآت (الحالة · الإجراء · المكافأة · الوكيل) ومقارنة الأنواع الثلاثة">
          ٣ &amp; ٤ · التعلم المعزز ومقارنة الأنواع الثلاثة 🎮
        </Heading>

        {/* Right: Reinforcement Learning */}
        <Place x={50} y={112} w={575} h={575} at={1}>
          <div className="p-3.5 rounded-2xl bg-[var(--surface-2)] border-2 border-[var(--primary)] h-full flex flex-col justify-between gap-2 shadow-md text-right font-sans" dir="rtl">
            <div className="rounded-xl bg-[var(--primary-soft)] border border-[var(--primary)] p-2.5">
              <div className="font-black text-[var(--primary)] text-[14px]">النوع الثالث: التعلم المعزز (Reinforcement Learning)</div>
              <p className="text-[12px] text-[var(--text)] font-bold mt-0.5">
                <span className="text-[var(--primary)] font-black">التعريف <span className="text-[9.5px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>: </span>
                يتعلم الإجراءات من المكافآت.
              </p>
              <p className="text-[11.5px] text-[var(--text)] font-semibold mt-1">
                <b>مثال:</b> روبوت يمشي في بيئة افتراضية أو شخصية في لعبة كمبيوتر: لو الحركة قرّبتها من الهدف تحصل على مكافأة، ولو أبعدتها تحصل على مكافأة أقل، ومع التكرار تتعلم اختيار الأفعال الأفضل.
              </p>
            </div>

            <ReinforcementLoopSvg />

            <table className="w-full text-[11.2px] border-collapse bg-[var(--surface)] rounded-xl border border-[var(--border)] text-[var(--text)]">
              <thead>
                <tr className="border-b border-[var(--border)] text-[var(--warn)]">
                  <th className="py-1 px-2 text-right">المصطلح</th>
                  <th className="py-1 px-2 text-right">التعريف والمثال (الروبوت)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)] font-semibold">
                <tr><td className="py-1 px-2 font-black">الحالة (State)</td><td className="py-1 px-2">الموقف الذي يوضع فيه الوكيل (مكان الروبوت)</td></tr>
                <tr><td className="py-1 px-2 font-black">الإجراء (Action)</td><td className="py-1 px-2">الخيارات الممكنة في الموقف (يتحرك يمين أو شمال)</td></tr>
                <tr><td className="py-1 px-2 font-black">المكافأة (Reward)</td><td className="py-1 px-2">إشارة عددية توجه التعلم نحو هدف محدد</td></tr>
                <tr><td className="py-1 px-2 font-black">الوكيل (Agent)</td><td className="py-1 px-2">الطرف المتعلم الذي يتفاعل مع البيئة ويختار الأفعال</td></tr>
              </tbody>
            </table>
          </div>
        </Place>

        {/* Left: Comparison of 3 types */}
        <Place x={645} y={112} w={585} h={575} at={2}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-[var(--info)] h-full flex flex-col justify-between gap-3 shadow-md text-right font-sans" dir="rtl">
            <div>
              <div className="font-black text-[var(--info)] text-[15px] mb-2">⚖️ ٤. مقارنة الأنواع الثلاثة للتعلم الآلي</div>
              <table className="w-full text-[12px] border-collapse bg-[var(--surface)] rounded-xl overflow-hidden border border-[var(--border)] text-[var(--text)]">
                <thead>
                  <tr className="bg-[var(--info-soft)] text-[var(--info)]">
                    <th className="py-2 px-2 text-right font-black">وجه المقارنة</th>
                    <th className="py-2 px-2 text-right font-black">خاضع للإشراف</th>
                    <th className="py-2 px-2 text-right font-black">غير خاضع</th>
                    <th className="py-2 px-2 text-right font-black">معزز</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border)] font-semibold">
                  <tr>
                    <td className="py-2 px-2 font-black">البيانات</td>
                    <td className="py-2 px-2">معها وسوم</td>
                    <td className="py-2 px-2">بدون وسوم</td>
                    <td className="py-2 px-2">تفاعل مع بيئة</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-2 font-black">طريقة التعلم</td>
                    <td className="py-2 px-2">أمثلة وإجابات صحيحة</td>
                    <td className="py-2 px-2">اكتشاف الأنماط</td>
                    <td className="py-2 px-2">تجربة ومكافآت</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-2 font-black">الهدف</td>
                    <td className="py-2 px-2">التنبؤ بقيمة أو فئة</td>
                    <td className="py-2 px-2">اكتشاف مجموعات</td>
                    <td className="py-2 px-2">اختيار أفعال أفضل</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-2 font-black">مثال</td>
                    <td className="py-2 px-2">تصنيف البريد</td>
                    <td className="py-2 px-2">تقسيم العملاء</td>
                    <td className="py-2 px-2">تدريب روبوت</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="rounded-xl bg-[var(--safe-soft)] border border-[var(--safe)] p-3 text-[12px] text-[var(--text)] font-semibold">
              <div className="font-black text-[var(--safe)] mb-1">🎯 مواقف سريعة للتطبيق:</div>
              <ul className="space-y-1">
                <li>• صور حيوانات مكتوب عليها نوع الحيوان ➔ <b>خاضع للإشراف</b></li>
                <li>• بيانات عملاء لاكتشاف مجموعات متشابهة ➔ <b>غير خاضع للإشراف</b></li>
                <li>• روبوت يتعلم الحركة من المكافآت ➔ <b>تعلّم معزز</b></li>
              </ul>
            </div>
          </div>
        </Place>
      </Scene>
    ),
  },
  {
    id: 'classification-stages',
    title: 'التصنيف (Classification) ومراحله',
    scene: true,
    notes: (
      <>
        <p><b>٥. التصنيف (Classification):</b> التعريف من كتاب الوزارة، الفئات، الأمثلة الثلاثة، ومرحلتا التدريب والتنبؤ.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="مثال تمثيلي للتعلم الخاضع للإشراف: التنبؤ بالفئة عبر مرحلتي التدريب والتنبؤ">
          ٥ · التصنيف (Classification) ومراحله 🏷️
        </Heading>

        {/* Right: Definition + Examples */}
        <Place x={50} y={115} w={575} h={570} at={1}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-[var(--info)] h-full flex flex-col justify-between gap-3 shadow-md text-right font-sans" dir="rtl">
            <div className="rounded-xl bg-[var(--info-soft)] border border-[var(--info)] p-3.5">
              <div className="font-black text-[var(--info)] text-[15px] mb-1">🏷️ تعريف التصنيف (Classification)</div>
              <p className="text-[13px] text-[var(--text)] font-bold leading-relaxed">
                <span className="text-[var(--info)] font-black">التعريف <span className="text-[10px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>: </span>
                طريقة للتنبؤ بالنوع (الفئة) الذي تنتمي إليه بيانات الإدخال. وهو مثال تمثيلي للتعلم الخاضع للإشراف.
              </p>
            </div>

            <div className="rounded-xl bg-[var(--surface)] border border-[var(--border)] p-3.5 text-[12.5px] text-[var(--text)] font-semibold">
              <div className="font-black text-[var(--info)] mb-1.5">🐾 مثال: نظام يستقبل صور حيوانات ويحدد الفئة المناسبة</div>
              <div className="flex gap-2 mb-2.5">
                {['🐱 قطة (Cat)', '🐶 كلب (Dog)', '🐦 طائر (Bird)'].map(c => (
                  <span key={c} className="px-3 py-1 rounded-full bg-[var(--info-soft)] border border-[var(--info)] text-[12px] font-bold">{c}</span>
                ))}
              </div>
              <div className="font-black text-[var(--safe)] mb-1">أمثلة على التصنيف:</div>
              <ul className="list-disc pr-5 space-y-1">
                <li>فرز رسائل البريد الإلكتروني إلى <b>مزعجة أو عادية</b>.</li>
                <li>فرز الصور الطبية إلى <b>طبيعية أو غير طبيعية</b>.</li>
                <li>تصنيف الحيوانات في الصور إلى <b>كلب أو قطة أو طائر</b>.</li>
              </ul>
            </div>
          </div>
        </Place>

        {/* Left: Two stages */}
        <Place x={645} y={115} w={585} h={570} at={2}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-[var(--safe)] h-full flex flex-col justify-between gap-3 shadow-md text-right font-sans" dir="rtl">
            <div>
              <div className="font-black text-[var(--safe)] text-[15px] mb-2">🔄 مراحل التصنيف (مرحلتان مهمتان)</div>
              <div className="grid gap-2.5">
                <div className="rounded-xl bg-[var(--info-soft)] border border-[var(--info)] p-3 text-[12.5px] text-[var(--text)] font-semibold">
                  <div className="font-black text-[var(--info)]">المرحلة الأولى: التدريب (Training)</div>
                  <p className="mt-0.5">يتعلم النموذج من أمثلة المدخلات والفئات المستهدفة المعروفة (صور مع الفئة الصحيحة لكل صورة).</p>
                </div>
                <div className="rounded-xl bg-[var(--safe-soft)] border border-[var(--safe)] p-3 text-[12.5px] text-[var(--text)] font-semibold">
                  <div className="font-black text-[var(--safe)]">المرحلة الثانية: التنبؤ (Prediction)</div>
                  <p className="mt-0.5">يستخدم النموذج اللي اتعلمه علشان يحدد الفئة التي تنتمي إليها بيانات جديدة.</p>
                </div>
              </div>
            </div>

            <ClassificationStagesSvg />
          </div>
        </Place>
      </Scene>
    ),
  },
  {
    id: 'feature-and-summary',
    title: 'السمة (Feature) وملخص الدرس',
    scene: true,
    notes: (
      <>
        <p><b>٦. السمة (Feature):</b> التعريف، مثال البريد ومثال تصنيف الحيوانات، وهل كل سمة مفيدة بنفس الدرجة.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="المعلومات في بيانات التدريب التي تعمل كدليل مفيد للتنبؤ">
          ٦ · السمة (Feature) وملخص المفاهيم الأساسية 🔎
        </Heading>

        {/* Right: Feature definition + visual */}
        <Place x={50} y={115} w={575} h={570} at={1}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-[var(--warn)] h-full flex flex-col justify-between gap-3 shadow-md text-right font-sans" dir="rtl">
            <div className="rounded-xl bg-[var(--warn-soft)] border border-[var(--warn)] p-3.5">
              <div className="font-black text-[var(--warn)] text-[15px] mb-1">🔎 ٦. تعريف السمة (Feature)</div>
              <p className="text-[13px] text-[var(--text)] font-bold leading-relaxed">
                <span className="text-[var(--warn)] font-black">التعريف <span className="text-[10px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>: </span>
                المعلومات في بيانات التدريب التي تعمل كدليل مفيد للتنبؤ.
              </p>
              <p className="text-[12.2px] text-[var(--text)] mt-1.5 font-semibold">
                <b>بمعنى أبسط:</b> السمة هي خاصية أو معلومة بنستخدمها علشان تساعد النموذج يتوقع النتيجة.
              </p>
            </div>

            <FeaturesVisualSvg />

            <div className="rounded-xl bg-[var(--surface)] border border-[var(--border)] p-3 text-[12px] text-[var(--text)] font-semibold">
              <div className="font-black text-[var(--primary)] mb-1">❓ هل كل سمة مفيدة بنفس الدرجة؟</div>
              لا؛ بعض السمات تساعد النموذج أكثر من غيرها، واختيار السمات أو تعلم تمثيل مناسب لها يؤثر على أداء النموذج. وبعض السمات يحددها المطور يدوياً، وبعض النماذج الحديثة تتعلم تمثيلاتها تلقائياً.
            </div>
          </div>
        </Place>

        {/* Left: Lesson Summary */}
        <Place x={645} y={115} w={585} h={570} at={2}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-[var(--info)] h-full flex flex-col justify-between shadow-md text-right font-sans" dir="rtl">
            <div className="font-black text-[var(--info)] text-[15px] border-b border-[var(--border)] pb-1.5">📚 ملخص مصطلحات الدرس الأول</div>
            <ul className="grid gap-1.5 text-[12px] text-[var(--text)] font-semibold">
              {[
                ['التعلم الآلي:', 'تقنية تتعلم الأنماط والانتظامات من البيانات للتنبؤ على بيانات جديدة.'],
                ['البرمجة التقليدية:', 'المبرمج يكتب القواعد والكمبيوتر ينفذها.'],
                ['الخاضع للإشراف:', 'يتعلم من أمثلة موسومة (معها الوسم / Label الصحيح).'],
                ['غير الخاضع للإشراف:', 'يجد مجموعات بدون وسوم، والإنسان يفسر معناها.'],
                ['التجميع (Clustering):', 'تقسيم البيانات إلى عناقيد وفق السمات ومقياس التشابه.'],
                ['التعلم المعزز:', 'يتعلم الوكيل الإجراءات من المكافآت عبر التفاعل مع البيئة.'],
                ['التصنيف (Classification):', 'التنبؤ بالفئة عبر مرحلتي التدريب والتنبؤ.'],
                ['السمة (Feature):', 'معلومة في بيانات التدريب تعمل كدليل مفيد للتنبؤ.'],
              ].map(([k, v]) => (
                <li key={k} className="rounded-xl bg-[var(--surface)] border border-[var(--border)] px-3 py-1.5 flex items-start gap-2">
                  <span className="font-black text-[var(--primary)] shrink-0">{k}</span>
                  <span>{v}</span>
                </li>
              ))}
            </ul>
          </div>
        </Place>
      </Scene>
    ),
  },
];
