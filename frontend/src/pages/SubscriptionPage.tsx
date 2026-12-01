import { useState } from 'react';
import { PricingSection } from '@/components/PricingSection';
import { useAsyncData } from '@/hooks/useAsyncData';
import { useI18n } from '@/i18n/LanguageContext';
import { subscriptionApi } from '@/services/api/subscription.api';

export function SubscriptionPage() {
  const { t } = useI18n();
  const plansData = useAsyncData(() => subscriptionApi.getPlans(), []);
  const comparisonData = useAsyncData(() => subscriptionApi.getComparison(), []);
  const [mobilePlan, setMobilePlan] = useState<'basic' | 'standard' | 'premium'>('standard');

  const rows = t.subscriptionsPage.comparisonRows.length
    ? t.subscriptionsPage.comparisonRows
    : (comparisonData.data ?? []);

  return (
    <div>
      {/* Pricing Plans */}
      <div id="plans" className="mt-8 md:mt-12 xl:mt-[100px]">
        <PricingSection plans={plansData.data ?? []} headingSize="page" />
      </div>

      {/* Compare Our Plans */}
      <section
        id="compare-plans"
        className="app-container mt-[80px] md:mt-[120px] xl:mt-[150px]"
      >
        <div className="flex flex-col gap-[40px] md:gap-[60px] xl:gap-[80px]">
          <div className="flex flex-col gap-[10px] xl:gap-[14px] max-w-[1296px]">
            <h2 className="text-[24px] md:text-[38px] xl:text-[48px] font-bold leading-[1.5] text-white">
              {t.subscriptionsPage.compareTitle}
            </h2>
            <p className="text-[14px] md:text-[16px] xl:text-[18px] font-normal leading-[1.5] text-[#999999]">
              {t.subscriptionsPage.compareSubtitle}
            </p>
          </div>

          {/* Desktop 4-Column Comparison Table */}
          <div className="hidden md:block overflow-hidden rounded-[12px] border border-[#262626]">
            {/* Header Row */}
            <div className="grid grid-cols-4 bg-[#0f0f0f] border-b border-[#262626]">
              <div className="p-[24px] xl:p-[30px] text-[18px] xl:text-[20px] font-semibold text-white">
                {t.subscriptionsPage.featuresHeader}
              </div>
              <div className="border-l border-[#262626] p-[24px] xl:p-[30px] text-[18px] xl:text-[20px] font-semibold text-white">
                {t.subscriptionsPage.basicHeader}
              </div>
              <div className="flex items-center gap-[8px] border-l border-[#262626] p-[24px] xl:p-[30px]">
                <span className="text-[18px] xl:text-[20px] font-semibold text-white">
                  {t.subscriptionsPage.standardHeader}
                </span>
                <span className="inline-flex items-center rounded-[4px] bg-[#ffc300] px-[10px] py-[4px] text-[13px] font-semibold text-[#0f0f0f]">
                  {t.subscriptionsPage.popularBadge}
                </span>
              </div>
              <div className="border-l border-[#262626] p-[24px] xl:p-[30px] text-[18px] xl:text-[20px] font-semibold text-white">
                {t.subscriptionsPage.premiumHeader}
              </div>
            </div>

            {/* Feature Rows */}
            {rows.map((row, idx) => (
              <div
                key={row.feature}
                className={`grid grid-cols-4 ${
                  idx < rows.length - 1 ? 'border-b border-[#262626]' : ''
                }`}
              >
                <div className="flex items-center p-[24px] xl:p-[30px] text-[16px] xl:text-[18px] font-medium leading-[1.5] text-[#999999]">
                  {row.feature}
                </div>
                <div className="flex items-center border-l border-[#262626] p-[24px] xl:p-[30px] text-[16px] xl:text-[18px] font-medium leading-[1.5] text-[#999999]">
                  {row.basic}
                </div>
                <div className="flex items-center border-l border-[#262626] p-[24px] xl:p-[30px] text-[16px] xl:text-[18px] font-medium leading-[1.5] text-[#999999]">
                  {row.standard}
                </div>
                <div className="flex items-center border-l border-[#262626] p-[24px] xl:p-[30px] text-[16px] xl:text-[18px] font-medium leading-[1.5] text-[#999999]">
                  {row.premium}
                </div>
              </div>
            ))}
          </div>

          {/* Mobile Plan Tab Switcher & Feature Card */}
          <div className="flex flex-col gap-[20px] md:hidden">
            <div className="grid grid-cols-3 rounded-[8px] border border-[#262626] bg-[#0f0f0f] p-[8px]">
              {(['basic', 'standard', 'premium'] as const).map((tier) => {
                const active = mobilePlan === tier;
                return (
                  <button
                    key={tier}
                    type="button"
                    onClick={() => setMobilePlan(tier)}
                    className={`rounded-[6px] py-[12px] text-[14px] font-medium transition-colors ${
                      active ? 'bg-[#1f1f1f] text-white' : 'text-[#999999]'
                    }`}
                  >
                    {t.subscriptionsPage.mobileTabLabels[tier]}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-2 gap-[24px] rounded-[12px] border border-[#262626] bg-[#0f0f0f] p-[24px]">
              {rows.map((row, idx) => (
                <div
                  key={row.feature}
                  className={idx === 1 ? 'col-span-2' : 'col-span-1'}
                >
                  <p className="text-[14px] font-medium text-[#999999]">
                    {row.feature}
                  </p>
                  <p className="mt-1 text-[14px] font-medium leading-[1.5] text-white">
                    {row[mobilePlan]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
