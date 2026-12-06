// Board scenes · Grade 2 · Unit 7 · Lesson 1 · Part 2: Unsupervised, Reinforcement, Classification, Feature, Clustering, Limits & Summary
import type { FrameDef } from '../../board/types';
import { Heading, Place, Scene } from '../../sketch/Sketch';
import {
  BiasAndBlackBoxSvg,
  ClassificationVsClusteringSvg,
  EmailFeaturesSvg,
  ReinforcementLoopSvg,
  UnsupervisedClustersSvg,
} from './visuals';

export const part2: FrameDef[] = [
  {
    id: 'unsupervised-and-reinforcement',
    title: 'التعلم غير الخاضع للإشراف والتعلم المعزز',
    scene: true,
    notes: (
      <>
        <p><b>ثانياً: التعلم غير الخاضع للإشراف + ثالثاً: التعلم المعزز</b></p>
        <p>مثال المتجر والعملاء، ومثال الروبوت ومصطلحات الحالة (State) والإجراء (Action) والمكافأة (Reward).</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="اكتشاف المجموعات بدون وسوم · والتعلم من التجربة والمكافآت">
          ٣ · التعلم غير الخاضع للإشراف والتعلم المعزز 🎮
        </Heading>

        {/* Right: Unsupervised Learning */}
        <Place x={50} y={115} w={575} h={570} at={1}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-[var(--safe)] h-full flex flex-col justify-between gap-2.5 shadow-md text-right font-sans" dir="rtl">
            <div>
              <div className="font-black text-[var(--safe)] text-[15px] mb-1">ثانياً: التعلم غير الخاضع للإشراف (Unsupervised)</div>
              <p className="text-[12.5px] text-[var(--text)] font-bold">
                <span className="text-[var(--safe)] font-black">التعريف <span className="text-[10px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>: </span>
                يجد مجموعات بدون وسوم.
              </p>
            </div>

            <div className="rounded-xl bg-[var(--surface)] border border-[var(--border)] p-3 text-[12px] text-[var(--text)] font-semibold">
              <div className="font-black text-[var(--safe)] mb-1">🛒 مثال: متجر عنده بيانات شراء العملاء</div>
              <p>نعطي الكمبيوتر بيانات عن: <b>عدد مرات الشراء</b>، <b>قيمة المشتريات</b>، <b>المنتجات المفضلة</b> — فيكتشف مجموعات من العملاء المتشابهين: تشتري كثيراً، تشتري أحياناً، تشتري منتجات قليلة السعر.</p>
            </div>

            <UnsupervisedClustersSvg />

            <div className="rounded-xl bg-[var(--warn-soft)] border border-[var(--warn)] p-2.5 text-[12px] text-[var(--text)] font-bold">
              <span className="text-[var(--warn)] font-black">⚠️ خد بالك: </span>
              الكمبيوتر اكتشف مجموعات محتملة، لكن <b>الإنسان هو اللي بيفسّر معنى كل مجموعة</b>.
            </div>
          </div>
        </Place>

        {/* Left: Reinforcement Learning */}
        <Place x={645} y={115} w={585} h={570} at={2}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-[var(--primary)] h-full flex flex-col justify-between gap-2.5 shadow-md text-right font-sans" dir="rtl">
            <div>
              <div className="font-black text-[var(--primary)] text-[15px] mb-1">ثالثاً: التعلم المعزز (Reinforcement Learning)</div>
              <p className="text-[12.5px] text-[var(--text)] font-bold">
                <span className="text-[var(--primary)] font-black">التعريف <span className="text-[10px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>: </span>
                يتعلم الإجراءات من المكافآت.
              </p>
            </div>

            <div className="rounded-xl bg-[var(--surface)] border border-[var(--border)] p-3 text-[12px] text-[var(--text)] font-semibold">
              <div className="font-black text-[var(--primary)] mb-1">🤖 مثال: روبوت بيتعلم يتحرك داخل بيئة افتراضية</div>
              <div>يجرب حركة ← لو الحركة ساعدته يحقق الهدف يحصل على مكافأة، ولو لم تساعده تكون المكافأة أقل أو لا يحصل على مكافأة ← يكرر التجربة ويتعلم اختيار أفعال أفضل.</div>
            </div>

            <ReinforcementLoopSvg />

            <table className="w-full text-[12px] border-collapse bg-[var(--surface)] rounded-xl border border-[var(--border)] text-[var(--text)]">
              <thead>
                <tr className="border-b border-[var(--border)] text-[var(--warn)]">
                  <th className="py-1.5 px-3 text-right">المصطلح</th>
                  <th className="py-1.5 px-3 text-right">معناه</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)] font-semibold">
                <tr><td className="py-1.5 px-3 font-black">الحالة (State)</td><td className="py-1.5 px-3">الموقف الذي يوجد فيه الوكيل</td></tr>
                <tr><td className="py-1.5 px-3 font-black">الإجراء (Action)</td><td className="py-1.5 px-3">الاختيار الذي يمكن تنفيذه</td></tr>
                <tr><td className="py-1.5 px-3 font-black">المكافأة (Reward)</td><td className="py-1.5 px-3">إشارة عددية تقيس نتيجة الإجراء</td></tr>
              </tbody>
            </table>
          </div>
        </Place>
      </Scene>
    ),
  },
  {
    id: 'classification-and-feature',
    title: 'التصنيف (Classification) والسمة (Feature)',
    scene: true,
    notes: (
      <>
        <p><b>٤. التصنيف (Classification) + ٥. السمة (Feature)</b></p>
        <p>تعريف التصنيف وأمثلته ومرحلتاه، ثم تعريف السمة ومثال سمات البريد الإلكتروني.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="التنبؤ بالفئة عبر مرحلتي التدريب والتنبؤ · ودور السمات كأدلة للتنبؤ">
          ٤ &amp; ٥ · التصنيف (Classification) والسمة (Feature) 🔎
        </Heading>

        {/* Right: Classification */}
        <Place x={50} y={115} w={575} h={570} at={1}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-[var(--info)] h-full flex flex-col justify-between gap-3 shadow-md text-right font-sans" dir="rtl">
            <div className="rounded-xl bg-[var(--info-soft)] border border-[var(--info)] p-3.5">
              <div className="font-black text-[var(--info)] text-[15px] mb-1">🏷️ ٤. التصنيف (Classification)</div>
              <p className="text-[12.5px] text-[var(--text)] font-bold leading-relaxed">
                <span className="text-[var(--info)] font-black">التعريف <span className="text-[10px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>: </span>
                طريقة للتنبؤ بالنوع (الفئة) الذي تنتمي إليه بيانات الإدخال. وهو مثال تمثيلي للتعلم الخاضع للإشراف.
              </p>
              <p className="text-[12.5px] text-[var(--text)] mt-1.5 font-semibold">
                <b>التوضيح:</b> يعني الكمبيوتر يستقبل بيانات، ويحدد هي بتنتمي لأنهي فئة.
              </p>
            </div>

            <div className="rounded-xl bg-[var(--surface)] border border-[var(--border)] p-3.5 text-[12.5px] text-[var(--text)] font-semibold">
              <div className="font-black text-[var(--info)] mb-1.5">أمثلة على التصنيف:</div>
              <ul className="list-disc pr-5 space-y-1">
                <li>تصنيف البريد إلى <b>مزعج أو عادي</b>.</li>
                <li>تصنيف صورة الحيوان إلى <b>قطة أو كلب</b>.</li>
                <li>تصنيف الصور الطبية إلى <b>طبيعية أو غير طبيعية</b>.</li>
              </ul>
            </div>

            <div className="rounded-xl bg-[var(--safe-soft)] border border-[var(--safe)] p-3.5 text-[12.5px] text-[var(--text)] font-semibold">
              <div className="font-black text-[var(--safe)] mb-1.5">التصنيف بيمر بمرحلتين:</div>
              <ol className="list-decimal pr-5 space-y-1">
                <li><b>التدريب:</b> النموذج يتعلم من أمثلة معروفة الفئات.</li>
                <li><b>التنبؤ:</b> يستخدم ما تعلمه لتحديد فئة بيانات جديدة.</li>
              </ol>
            </div>
          </div>
        </Place>

        {/* Left: Feature */}
        <Place x={645} y={115} w={585} h={570} at={2}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-[var(--warn)] h-full flex flex-col justify-between gap-3 shadow-md text-right font-sans" dir="rtl">
            <div className="rounded-xl bg-[var(--warn-soft)] border border-[var(--warn)] p-3.5">
              <div className="font-black text-[var(--warn)] text-[15px] mb-1">🔎 ٥. السمة (Feature)</div>
              <p className="text-[13px] text-[var(--text)] font-bold leading-relaxed">
                <span className="text-[var(--warn)] font-black">التعريف <span className="text-[10px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>: </span>
                دليل في البيانات مفيد للتنبؤ.
              </p>
              <p className="text-[12.5px] text-[var(--text)] mt-1.5 font-semibold">
                <b>بمعنى أبسط:</b> السمة هي معلومة بنستخدمها علشان نساعد الكمبيوتر ياخد قرار.
              </p>
            </div>

            <div className="rounded-xl bg-[var(--surface)] border border-[var(--border)] p-3 text-[12.5px] text-[var(--text)] font-semibold">
              <div className="font-black text-[var(--warn)] mb-1">📧 مثال: لو عايزين نصنف رسالة بريد إلكتروني، ممكن نستخدم:</div>
              <p>الكلمات الموجودة في الرسالة · عنوان المرسل · طول النص — كل دي سمات ممكن تساعد النموذج يحدد هل الرسالة مزعجة أم عادية.</p>
            </div>

            <EmailFeaturesSvg />
          </div>
        </Place>
      </Scene>
    ),
  },
  {
    id: 'clustering-and-compare',
    title: 'التجميع (Clustering) والفرق بين التصنيف والتجميع',
    scene: true,
    notes: (
      <>
        <p><b>٦. التجميع (Clustering) والفرق بين التصنيف والتجميع</b></p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="تجميع العناصر المتشابهة بدون إجابات مسبقة ومقارنته بالتصنيف">
          ٦ · التجميع (Clustering) والفرق بين التصنيف والتجميع 🧩
        </Heading>

        {/* Top Row: Clustering definition & example */}
        <Place x={50} y={112} w={1180} h={175} at={1}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-[var(--safe)] h-full flex flex-col justify-center gap-2 shadow-md text-right font-sans" dir="rtl">
            <div className="font-black text-[var(--safe)] text-[15px]">🧩 ٦. التجميع (Clustering)</div>
            <p className="text-[13px] text-[var(--text)] font-bold">
              <span className="text-[var(--safe)] font-black">التعريف <span className="text-[10px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>: </span>
              طريقة تقسم البيانات إلى عناقيد وفق السمات ومقياس التشابه والإعدادات المستخدمة.
            </p>
            <p className="text-[12.5px] text-[var(--text)] font-semibold">
              <b>التوضيح:</b> التجميع معناه إن الكمبيوتر يجمع العناصر المتشابهة مع بعضها من غير ما نكون محددين له الإجابة الصحيحة مسبقاً. <b>مثال:</b> متجر عايز يقسم العملاء حسب سلوك الشراء؛ الكمبيوتر يكتشف مجموعات متشابهة، وبعد كده الإنسان يفسر كل مجموعة.
            </p>
          </div>
        </Place>

        {/* Bottom Left: Visual comparison */}
        <Place x={50} y={305} w={575} h={380} at={2}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-[var(--border)] h-full flex flex-col items-center justify-center gap-3 shadow-md">
            <ClassificationVsClusteringSvg />
            <div className="text-[12.5px] text-[var(--muted)] font-bold text-center font-sans" dir="rtl">
              التصنيف يفصل فئات معروفة مسبقاً، بينما التجميع يكتشف مجموعات متشابهة تلقائياً
            </div>
          </div>
        </Place>

        {/* Bottom Right: Comparison Table */}
        <Place x={645} y={305} w={585} h={380} at={3}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-[var(--primary)] h-full flex flex-col justify-center shadow-md text-right font-sans" dir="rtl">
            <div className="font-black text-[var(--primary)] text-[15px] mb-3">⚖️ الفرق بين التصنيف والتجميع</div>
            <table className="w-full text-[13.5px] border-collapse text-[var(--text)] bg-[var(--surface)] rounded-xl overflow-hidden border border-[var(--border)]">
              <thead>
                <tr className="bg-[var(--primary-soft)] text-[var(--primary)]">
                  <th className="py-2.5 px-3 text-right font-black">وجه المقارنة</th>
                  <th className="py-2.5 px-3 text-right font-black">التصنيف</th>
                  <th className="py-2.5 px-3 text-right font-black">التجميع</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)] font-bold">
                <tr>
                  <td className="py-3 px-3">الإجابات الصحيحة</td>
                  <td className="py-3 px-3 text-[var(--info)]">معروفة مسبقاً</td>
                  <td className="py-3 px-3 text-[var(--safe)]">غير معروفة</td>
                </tr>
                <tr>
                  <td className="py-3 px-3">نوع التعلم</td>
                  <td className="py-3 px-3">خاضع للإشراف</td>
                  <td className="py-3 px-3">غير خاضع للإشراف</td>
                </tr>
                <tr>
                  <td className="py-3 px-3">الهدف</td>
                  <td className="py-3 px-3">التنبؤ بفئة</td>
                  <td className="py-3 px-3">اكتشاف مجموعات متشابهة</td>
                </tr>
              </tbody>
            </table>
          </div>
        </Place>
      </Scene>
    ),
  },
  {
    id: 'limits-and-summary',
    title: 'حدود التعلم الآلي ومخاطره وملخص الدرس',
    scene: true,
    notes: (
      <>
        <p><b>٧. حدود التعلم الآلي ومخاطره + ملخص الدرس الأول</b></p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="التحيز في البيانات ومشكلة الصندوق الأسود والإنسان في الحلقة · وملخص الدرس">
          ٧ · حدود التعلم الآلي ومخاطره وملخص الدرس الأول ⚠️
        </Heading>

        {/* Right: Bias + Black Box + Visual */}
        <Place x={45} y={112} w={615} h={575} at={1}>
          <div className="p-3.5 rounded-2xl bg-[var(--surface-2)] border-2 border-[var(--danger)] h-full flex flex-col justify-between gap-2 shadow-md text-right font-sans" dir="rtl">
            <div className="rounded-xl bg-[var(--danger-soft)] border border-[var(--danger)] p-2.5">
              <div className="font-black text-[var(--danger)] text-[13.5px]">⚖️ أولاً: التحيز (Bias)</div>
              <p className="text-[12px] text-[var(--text)] font-bold mt-0.5">
                <span className="text-[var(--danger)] font-black">التعريف <span className="text-[9.5px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>: </span>
                بيانات منحرفة تؤدي إلى أحكام منحرفة.
              </p>
              <p className="text-[11.5px] text-[var(--text)] font-semibold mt-0.5 leading-relaxed">
                <b>مثال:</b> لو نظام بيتعلم يميّز خط اليد، وكانت بيانات التدريب فيها أمثلة كثيرة لنوع معين من الخطوط وأمثلة قليلة جداً لأنواع أخرى، ممكن أداء النظام يختلف من مجموعة لأخرى ← إذن جودة البيانات وتمثيلها مهمين جداً.
              </p>
            </div>

            <div className="rounded-xl bg-[var(--primary-soft)] border border-[var(--primary)] p-2.5">
              <div className="font-black text-[var(--primary)] text-[13.5px]">⬛ ثانياً: مشكلة الصندوق الأسود (Black Box Problem)</div>
              <p className="text-[12px] text-[var(--text)] font-bold mt-0.5">
                <span className="text-[var(--primary)] font-black">التعريف <span className="text-[9.5px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>: </span>
                يصعب رؤية أساس الحكم.
              </p>
              <p className="text-[11.5px] text-[var(--text)] font-semibold mt-0.5">
                <b>التوضيح والمثال:</b> أحياناً النموذج يطلع نتيجة لكن مش سهل نفهم إزاي وصل للقرار ده (مثل نظام يرفض طلباً معيناً دون وضوح العوامل). علشان كده لازم يكون فيه <b>إنسان في الحلقة (Human in the Loop)</b> يراجع أو يوافق على ناتج النموذج، خصوصاً في القرارات المهمة والمؤثرة في الناس.
              </p>
            </div>

            <BiasAndBlackBoxSvg />
          </div>
        </Place>

        {/* Left: 10-point summary */}
        <Place x={675} y={112} w={560} h={575} at={2}>
          <div className="p-3.5 rounded-2xl bg-[var(--surface-2)] border-2 border-[var(--info)] h-full flex flex-col justify-between shadow-md text-right font-sans" dir="rtl">
            <div className="font-black text-[var(--info)] text-[14.5px] border-b border-[var(--border)] pb-1.5">📚 ملخص الدرس الأول</div>
            <ul className="grid gap-1.5 text-[12px] text-[var(--text)] font-semibold">
              {[
                ['التعلم الآلي:', 'تعلم الأنماط من البيانات.'],
                ['البرمجة التقليدية:', 'الإنسان يكتب القواعد.'],
                ['التعلم الخاضع للإشراف:', 'أمثلة معها إجابات صحيحة.'],
                ['التعلم غير الخاضع للإشراف:', 'بيانات بدون إجابات جاهزة.'],
                ['التعلم المعزز:', 'التعلم من المكافآت.'],
                ['التصنيف:', 'التنبؤ بالفئة.'],
                ['التجميع:', 'اكتشاف مجموعات متشابهة.'],
                ['السمة:', 'دليل مفيد للتنبؤ.'],
                ['التحيز:', 'بيانات منحرفة تؤدي لأحكام منحرفة.'],
                ['الصندوق الأسود:', 'صعوبة معرفة أساس الحكم.'],
              ].map(([k, v]) => (
                <li key={k} className="rounded-xl bg-[var(--surface)] border border-[var(--border)] px-3 py-1.5 flex items-center gap-2">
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
