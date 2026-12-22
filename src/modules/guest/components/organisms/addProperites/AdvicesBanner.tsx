import Image from 'next/image';
import { Camera, MessageCircle, NotebookPen, Tag } from 'lucide-react';
import { house } from '@/assets/images/images';

const advices = [
  {
    title: 'أضف صوراً واضحة وعالية الجودة',
    description: 'صور واضحة من زوايا متعددة',
    Icon: Camera,
  },
  {
    title: 'حدد بيانات دقيقة',
    description: 'سعر مناسب يزيد من فرص البيع',
    Icon: Tag,
  },
  {
    title: 'اكتب وصفاً دقيقاً',
    description: 'وضح تفاصيل تجذب الاهتمام',
    Icon: NotebookPen,
  },
  {
    title: 'استجب للاستفسارات',
    description: 'معلومات محددة وسريعة للتواصل',
    Icon: MessageCircle,
  },
];

export default function AdvicesBanner() {
  return (
    <aside
      aria-labelledby="advices-banner-title"
      className="w-full rounded-2xl border border-gold bg-background p-2"
    >
      <div className="relative flex min-h-[215px] flex-col gap-4 overflow-hidden rounded-lg border border-border/50 bg-panel p-5 sm:gap-5">
        <h2 id="advices-banner-title" className="flex items-center justify-end gap-2 text-[18px]  font-bold leading-5 text-blue-dark">
          نصائح لإعلان ناجح
          <span aria-hidden className="text-sm text-gold-dark">💡</span>
        </h2>

        <div className="flex flex-1 flex-col items-center justify-between gap-5 sm:flex-row sm:gap-4">
          <Image
            src={house}
            alt="منزل"
            width={125}
            height={125}
            className="size-[125px] shrink-0 object-cover "
          />
          <ul className="grid w-full flex-1 grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2 xl:grid-cols-4">
            {advices.map(({ title, description, Icon }) => (
              <li key={title} className="flex min-w-0 items-start justify-start gap-2 text-right">
                <div className='flex flex-col   gap-1'>
                  <h3 className="text-[18px] font-bold leading-[22px]  text-foreground">{title}</h3>
                  <p className="text-sm leading-[22px] text-foreground">{description}</p>
                </div>
                <Icon aria-hidden className="mt-0.5 size-6 shrink-0 text-gold-dark" strokeWidth={1.8} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </aside>
  );
}
