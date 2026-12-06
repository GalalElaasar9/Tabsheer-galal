// Board scenes · Grade 2 · Unit 7 · Lesson 1 · Part 3: Detailed Clustering, Limits & Risks, School Application & Final Summary
import type { FrameDef } from '../../board/types';
import { Heading, Place, Scene } from '../../sketch/Sketch';
import { BlackBoxHitlSvg, CustomerSegmentationSvg } from './visuals';

export const part3: FrameDef[] = [
  {
    id: 'clustering-detailed',
    title: 'التجميع (Clustering) بالتفصيل والفرق عن التصنيف',
    scene: true,
    notes: (
      <>
        <p><b>٧. التجميع (Clustering) بالتفصيل</b></p>
        <p>تمثيل كل عميل كنقطة (عدد مرات الشراء وقيمة المشتريات)، دور الإنسان في تسمية المجموعات، والفرق الأساسي بين التصنيف والتجميع.</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="كيف يجمع الكمبيوتر النقاط المتقاربة وفق السمات ومقياس التشابه، ودور الإنسان في تفسيرها">
          ٧ · التجميع (Clustering) بالتفصيل 🧩
        </Heading>

        {/* Right: Customer Segmentation scatter + explanation */}
        <Place x={50} y={115} w={575} h={570} at={1}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-[var(--info)] h-full flex flex-col justify-between gap-2.5 shadow-md text-right font-sans" dir="rtl">
            <div className="rounded-xl bg-[var(--info-soft)] border border-[var(--info)] p-3 text-[12.5px] text-[var(--text)] font-semibold">
              <div className="font-black text-[var(--info)] text-[14px] mb-1">📊 تمثيل العملاء على رسم بياني</div>
              عندنا بيانات مجموعة من العملاء، وكل عميل عنده معلومتين: <b>عدد مرات الشراء</b> و<b>قيمة المشتريات</b>. نمثل كل عميل كنقطة؛ الكمبيوتر يقارن بين النقاط باستخدام <b>السمات ومقياس التشابه</b> فتتجمع النقاط المتقاربة مع بعضها.
            </div>

            <CustomerSegmentationSvg />

            <div className="rounded-xl bg-[var(--surface)] border border-[var(--border)] p-3 text-[12px] text-[var(--text)] font-semibold">
              <b>هل الكمبيوتر يعرف اسم كل مجموعة؟</b> لا؛ هو يحدد المجموعات المحتملة، والإنسان هو الذي يفسّرها (مثلاً: عملاء يشترون باستمرار · عملاء يشترون بشكل قليل · عملاء متوسطو الشراء).
            </div>
          </div>
        </Place>

        {/* Left: Core difference between Classification & Clustering */}
        <Place x={645} y={115} w={585} h={570} at={2}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-[var(--primary)] h-full flex flex-col justify-center gap-4 shadow-md text-right font-sans" dir="rtl">
            <div className="font-black text-[var(--primary)] text-[16px]">⚖️ الفرق الأساسي بين التصنيف والتجميع</div>
            <div className="rounded-xl bg-[var(--warn-soft)] border border-[var(--warn)] p-3.5 text-[13px] text-[var(--text)] font-bold">
              الفرق بين التصنيف والتجميع <b>مش في عدد المجموعات</b>، بل في:
            </div>

            <div className="rounded-xl bg-[var(--info-soft)] border-2 border-[var(--info)] p-4 text-[13px] text-[var(--text)] font-semibold">
              <div className="font-black text-[var(--info)] text-[14.5px] mb-1">🏷️ التصنيف (Classification)</div>
              الإجابات الصحيحة (الوسوم) <b>معروفة مسبقاً</b>.
            </div>

            <div className="rounded-xl bg-[var(--safe-soft)] border-2 border-[var(--safe)] p-4 text-[13px] text-[var(--text)] font-semibold">
              <div className="font-black text-[var(--safe)] text-[14.5px] mb-1">🧩 التجميع (Clustering)</div>
              الإجابات الصحيحة <b>غير معروفة</b>، والهدف اكتشاف بنية تجميعية محتملة.
            </div>
          </div>
        </Place>
      </Scene>
    ),
  },
  {
    id: 'limits-bias-blackbox-hitl',
    title: 'حدود التعلم الآلي ومخاطره (التحيز والصندوق الأسود والإنسان في الحلقة)',
    scene: true,
    notes: (
      <>
        <p><b>٨. حدود التعلم الآلي ومخاطره:</b> أولاً التحيز (Bias)، ثانياً مشكلة الصندوق الأسود (Black Box)، ثالثاً الإنسان في الحلقة (Human in the Loop).</p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="التعلم الآلي أداة قوية لكنه مش معصوم من الخطأ — يدعم الحكم البشري ولا يستبدله">
          ٨ · حدود التعلم الآلي ومخاطره ⚠️
        </Heading>

        {/* Right: Bias */}
        <Place x={50} y={115} w={575} h={570} at={1}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-[var(--danger)] h-full flex flex-col justify-between gap-3 shadow-md text-right font-sans" dir="rtl">
            <div className="rounded-xl bg-[var(--danger-soft)] border border-[var(--danger)] p-3.5">
              <div className="font-black text-[var(--danger)] text-[15px] mb-1.5">⚖️ أولاً: التحيز في البيانات (Bias)</div>
              <p className="text-[13px] text-[var(--text)] font-bold leading-relaxed">
                <span className="text-[var(--danger)] font-black">التعريف <span className="text-[10px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>: </span>
                بيانات منحرفة تؤدي إلى أحكام منحرفة.
              </p>
            </div>

            <div className="rounded-xl bg-[var(--surface)] border border-[var(--border)] p-3.5 text-[12.5px] text-[var(--text)] font-semibold leading-relaxed space-y-2">
              <div className="font-black text-[var(--warn)]">✍️ مثال: نظام ذكي للتعرف على خط اليد في مدرسة</div>
              <p>لو بيانات التدريب معظمها من طلاب يكتبون بطريقة معينة ومفيهاش أمثلة كافية لطرق كتابة مختلفة ➔ لما النظام يشوف خط يد مختلف، ممكن يخطئ بشكل متكرر.</p>
              <p><b>ليه؟</b> لأن البيانات اللي اتعلم منها مش بتمثل كل الحالات بشكل مناسب.</p>
            </div>

            <div className="rounded-xl bg-[var(--warn-soft)] border border-[var(--warn)] p-3 text-[13px] text-[var(--text)] font-black text-center">
              ✓ إذن جودة البيانات وتنوعها وتمثيلها مهم جداً.
            </div>
          </div>
        </Place>

        {/* Left: Black Box + Human in the Loop */}
        <Place x={645} y={115} w={585} h={570} at={2}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-[var(--primary)] h-full flex flex-col justify-between gap-2.5 shadow-md text-right font-sans" dir="rtl">
            <div className="rounded-xl bg-[var(--primary-soft)] border border-[var(--primary)] p-3">
              <div className="font-black text-[var(--primary)] text-[14.5px] mb-1">⬛ ثانياً: مشكلة الصندوق الأسود (Black Box)</div>
              <p className="text-[12.5px] text-[var(--text)] font-bold">
                <span className="text-[var(--primary)] font-black">التعريف <span className="text-[10px] font-normal text-[var(--muted)]">(من كتاب الوزارة)</span>: </span>
                يصعب رؤية أساس أحكام النموذج.
              </p>
              <p className="text-[12px] text-[var(--text)] font-semibold mt-1">
                <b>مثال:</b> نظام ذكي يحلل طلبات وطلع قرار برفض أحد الطلبات؛ في بعض النماذج بيكون تفسير أساس القرار صعباً على المستخدم.
              </p>
            </div>

            <BlackBoxHitlSvg />

            <div className="rounded-xl bg-[var(--safe-soft)] border-2 border-[var(--safe)] p-3 text-[12px] text-[var(--text)] font-semibold">
              <div className="font-black text-[var(--safe)] text-[13.5px] mb-1">👤 ثالثاً: الإنسان في الحلقة (Human in the Loop)</div>
              <p>الإنسان لازم يراجع أو يوافق على ناتج النموذج (مش كل قرار يطلعه الكمبيوتر ناخده على إنه صحيح 100% — مثل اقتراح يخص طالباً يراجعه شخص مسؤول).</p>
              <div className="mt-1.5 font-black text-[var(--safe)]">الخلاصة: التعلم الآلي يدعم الحكم البشري، لكنه لا يستبدله.</div>
            </div>
          </div>
        </Place>
      </Scene>
    ),
  },
  {
    id: 'school-app-summary-link',
    title: 'التطبيق الشامل وملخص الدرس والربط بالدرس الثاني',
    scene: true,
    notes: (
      <>
        <p><b>٩. تطبيق يجمع أفكار الدرس + ١٠. ملخص الدرس الأول + الربط بالدرس الثاني</b></p>
      </>
    ),
    render: () => (
      <Scene>
        <Heading sub="تطبيق مدرسي شامل · ملخص الدرس الأول · تمهيد الشبكات العصبية والتعلم العميق">
          ٩ &amp; ١٠ · التطبيق الشامل والملخص والربط بالدرس الثاني 🏫
        </Heading>

        {/* Right: School Application + Link to Lesson 2 */}
        <Place x={50} y={115} w={575} h={570} at={1}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-[var(--safe)] h-full flex flex-col justify-between gap-2.5 shadow-md text-right font-sans" dir="rtl">
            <div className="rounded-xl bg-[var(--safe-soft)] border border-[var(--safe)] p-3">
              <div className="font-black text-[var(--safe)] text-[14px] mb-1.5">🏫 ٩. تطبيق يجمع أفكار الدرس (مشروعان في مدرسة)</div>
              <ul className="text-[12px] text-[var(--text)] font-semibold space-y-1.5">
                <li><b>المشروع الأول:</b> التنبؤ بالطلاب اللي ممكن يحتاجوا دعم دراسي إضافي (بيانات سابقة + نتائج معروفة) ➔ <b>نموذج خاضع للإشراف</b>.</li>
                <li><b>المشروع الثاني:</b> اكتشاف مجموعات من الطلاب ليهم عادات مذاكرة متشابهة بدون تحديد المجموعات مسبقاً ➔ <b>غير خاضع للإشراف وتجميع</b>.</li>
              </ul>
            </div>

            <div className="rounded-xl bg-[var(--surface)] border border-[var(--border)] p-3 text-[12px] text-[var(--text)] font-semibold">
              <div className="font-black text-[var(--warn)] mb-1">📋 شروط لا بد أن تراعيها المدرسة:</div>
              <ol className="list-decimal pr-5 space-y-0.5">
                <li>إن البيانات تمثل الطلاب بشكل عادل.</li>
                <li>إن النتائج لا تُعامل كحقيقة مؤكدة.</li>
                <li>إن الإنسان يراجع القرارات المهمة.</li>
                <li>إن البيانات تُستخدم بطريقة مسؤولة وتحافظ على الخصوصية.</li>
              </ol>
            </div>

            <div className="rounded-xl bg-[var(--primary-soft)] border border-[var(--primary)] p-3 text-[12px] text-[var(--text)] font-semibold">
              <div className="font-black text-[var(--primary)] mb-0.5">🔗 الربط بالدرس الثاني: الشبكات العصبية والتعلم العميق</div>
              عرفنا إن الكمبيوتر يتعلم الأنماط من البيانات، لكن لسه محتاجين نفهم إزاي بيتعلمها من الناحية الداخلية (التعرف على شكل القطة والحواف والأشكال وتعديل نفسه لما يخطئ) — وده موضوع الدرس الثاني!
            </div>
          </div>
        </Place>

        {/* Left: Complete 10. Lesson Summary */}
        <Place x={645} y={115} w={585} h={570} at={2}>
          <div className="p-4 rounded-2xl bg-[var(--surface-2)] border-2 border-[var(--info)] h-full flex flex-col justify-between shadow-md text-right font-sans" dir="rtl">
            <div className="font-black text-[var(--info)] text-[14.5px] border-b border-[var(--border)] pb-1.5">📚 ١٠. ملخص الدرس الأول</div>
            <div className="rounded-xl bg-[var(--info-soft)] border border-[var(--info)] p-2.5 text-[11.8px] text-[var(--text)] font-bold">
              <b>التعلم الآلي:</b> يتعلم الأنماط والانتظامات من البيانات لإصدار أحكام وتنبؤات على بيانات جديدة.
              <div className="mt-1 font-semibold"><b>الأنواع الثلاثة:</b> خاضع للإشراف (أمثلة موسومة) · غير خاضع للإشراف (بدون وسوم) · معزز (من المكافآت).</div>
            </div>
            <div className="grid grid-cols-2 gap-1.5 text-[11.5px] text-[var(--text)] font-semibold">
              {[
                ['الوسم:', 'الإجابة الصحيحة المعروفة.'],
                ['التصنيف:', 'التنبؤ بالفئة.'],
                ['السمة:', 'دليل مفيد للتنبؤ.'],
                ['التجميع:', 'تقسيم البيانات إلى عناقيد وفق التشابه.'],
                ['الحالة:', 'موقف الوكيل.'],
                ['الإجراء:', 'اختيار يمكن تنفيذه.'],
                ['المكافأة:', 'إشارة عددية تقيم نتيجة الإجراء.'],
                ['التحيز:', 'بيانات منحرفة تؤدي لأحكام منحرفة.'],
                ['الصندوق الأسود:', 'صعوبة رؤية أساس الحكم.'],
              ].map(([k, v]) => (
                <div key={k} className="rounded-xl bg-[var(--surface)] border border-[var(--border)] px-2.5 py-1.5">
                  <span className="font-black text-[var(--primary)]">{k} </span>
                  <span>{v}</span>
                </div>
              ))}
            </div>
          </div>
        </Place>
      </Scene>
    ),
  },
];
