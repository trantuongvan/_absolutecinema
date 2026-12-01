import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { FaqItem } from '@shared/types';
import { useI18n } from '@/i18n/LanguageContext';

interface FaqSectionProps {
  items: FaqItem[];
}

export function FaqSection({ items }: FaqSectionProps) {
  const { t } = useI18n();
  const [openId, setOpenId] = useState<string>(items[0]?.id ?? 'faq-01');

  const toggle = (id: string) => {
    setOpenId((current) => (current === id ? '' : id));
  };

  const leftItems = items.slice(0, Math.ceil(items.length / 2));
  const rightItems = items.slice(Math.ceil(items.length / 2));

  const renderColumn = (colItems: FaqItem[]) => (
    <div className="flex flex-1 flex-col">
      {colItems.map((item, idx) => {
        const isOpen = openId === item.id;
        const copy = t.faq.items[item.id] ?? item;
        return (
          <div key={item.id}>
            <button
              type="button"
              onClick={() => toggle(item.id)}
              aria-expanded={isOpen}
              className={`flex w-full items-start gap-[16px] xl:gap-[20px] px-2 py-5 md:px-6 md:py-7 xl:px-[34px] xl:py-[30px] text-left transition-colors hover:bg-[#1a1a1a]/40 ${
                isOpen ? 'items-start' : 'items-center'
              }`}
            >
              <span className="flex items-center justify-center rounded-[10px] border border-[#262626] bg-[#1f1f1f] px-4 py-3 xl:p-[20px] text-[16px] xl:text-[20px] font-semibold leading-none text-white shrink-0">
                {item.number}
              </span>

              <div className="flex flex-1 flex-col gap-[14px] xl:gap-[20px] min-w-0">
                <span className="text-[18px] md:text-[20px] xl:text-[22px] font-medium leading-[1.5] text-white">
                  {copy.question}
                </span>
                {isOpen && (
                  <p className="text-[14px] md:text-[16px] xl:text-[18px] font-normal leading-[1.5] text-[#999999]">
                    {copy.answer}
                  </p>
                )}
              </div>

              <img
                src={
                  isOpen
                    ? '/assets/figma/icons/89315.svg'
                    : '/assets/figma/icons/7962c.svg'
                }
                alt={isOpen ? t.faq.collapse : t.faq.expand}
                className="size-6 xl:size-[30px] shrink-0 mt-1"
              />
            </button>
            {idx < colItems.length - 1 && <div className="faq-divider" />}
          </div>
        );
      })}
    </div>
  );

  return (
    <section id="faq" className="app-container mt-[80px] md:mt-[120px] xl:mt-[150px]">
      <div className="flex flex-col gap-[40px] md:gap-[60px] xl:gap-[80px]">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between xl:gap-[100px]">
          <div className="flex flex-1 flex-col gap-[10px] xl:gap-[14px]">
            <h2 className="text-[24px] md:text-[32px] xl:text-[38px] font-bold leading-[1.5] text-white">
              {t.faq.title}
            </h2>
            <p className="text-[14px] md:text-[16px] xl:text-[18px] font-normal leading-[1.5] text-[#999999]">
              {t.faq.subtitle}
            </p>
          </div>

          <Link
            to="/support"
            className="inline-flex items-center justify-center self-start md:self-auto rounded-[8px] bg-[#ffc300] px-[20px] py-[14px] xl:px-[24px] xl:py-[18px] text-[14px] xl:text-[18px] font-bold leading-[1.5] text-[#0f0f0f] whitespace-nowrap transition-colors hover:bg-[#e6b000] shrink-0"
          >
            {t.faq.askQuestion}
          </Link>
        </div>

        <div className="flex flex-col lg:flex-row lg:gap-[50px] xl:gap-[80px]">
          {renderColumn(leftItems)}
          <div className="faq-divider lg:hidden" />
          {renderColumn(rightItems)}
        </div>
      </div>
    </section>
  );
}
