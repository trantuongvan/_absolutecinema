import { useState } from 'react';
import type { BillingCycle, SubscriptionPlan } from '@shared/types';
import { useI18n } from '@/i18n/LanguageContext';
import { subscriptionApi } from '@/services/api/subscription.api';

interface PricingSectionProps {
  plans: SubscriptionPlan[];
  headingSize?: 'home' | 'page';
}

export function PricingSection({
  plans,
  headingSize = 'home',
}: PricingSectionProps) {
  const { t } = useI18n();
  const [billing, setBilling] = useState<BillingCycle>('monthly');
  const [feedback, setFeedback] = useState<string | null>(null);
  const [submittingId, setSubmittingId] = useState<string | null>(null);

  const handleSelect = async (plan: SubscriptionPlan, isTrial: boolean) => {
    setSubmittingId(`${plan.id}-${isTrial ? 'trial' : 'plan'}`);
    try {
      await subscriptionApi.checkout({
        planId: plan.id,
        billingCycle: billing,
        isTrial,
      });
      const planCopy = t.pricing.plans[plan.id] ?? plan;
      const billingLabel =
        billing === 'monthly' ? t.pricing.monthly : t.pricing.yearly;
      setFeedback(
        isTrial
          ? t.pricing.checkoutTrialMessage(planCopy.name, billingLabel)
          : t.pricing.checkoutPlanMessage(planCopy.name, billingLabel),
      );
    } finally {
      setSubmittingId(null);
    }
  };

  return (
    <section id="pricing" className="app-container">
      <div className="flex flex-col gap-[40px] md:gap-[60px] xl:gap-[80px]">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between xl:gap-[100px]">
          <div className="flex flex-1 flex-col gap-[10px] xl:gap-[14px]">
            <h2
              className={`font-bold leading-[1.5] text-white ${
                headingSize === 'page'
                  ? 'text-[28px] md:text-[38px] xl:text-[48px]'
                  : 'text-[24px] md:text-[32px] xl:text-[38px]'
              }`}
            >
              {t.pricing.title}
            </h2>
            <p className="text-[14px] md:text-[16px] xl:text-[18px] font-normal leading-[1.5] text-[#999999]">
              {t.pricing.subtitle}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Billing cycle"
            className="inline-flex items-center self-start md:self-auto rounded-[10px] border border-[#262626] bg-[#0f0f0f] p-[8px] xl:p-[10px] shrink-0"
          >
            {(['monthly', 'yearly'] as const).map((cycle) => {
              const active = billing === cycle;
              return (
                <button
                  key={cycle}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setBilling(cycle)}
                  className={`rounded-[8px] xl:rounded-[10px] px-[20px] py-[12px] xl:px-[24px] xl:py-[14px] text-[14px] xl:text-[18px] leading-[1.5] transition-colors ${
                    active
                      ? 'bg-[#ffc300] text-[#0f0f0f] font-semibold'
                      : 'font-medium text-[#999999] hover:text-white'
                  }`}
                >
                  {cycle === 'monthly' ? t.pricing.monthly : t.pricing.yearly}
                </button>
              );
            })}
          </div>
        </div>

        {feedback && (
          <div className="flex items-center justify-between gap-4 rounded-[10px] border border-[#ffc300]/40 bg-[#1a1a1a] px-5 py-3.5 text-[15px] text-white">
            <span>{feedback}</span>
            <button
              type="button"
              onClick={() => setFeedback(null)}
              className="text-[13px] font-semibold text-[#bfbfbf] hover:text-white"
            >
              {t.pricing.dismiss}
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 gap-[20px] lg:grid-cols-3 xl:gap-[30px]">
          {plans.map((plan) => {
            const copy = t.pricing.plans[plan.id] ?? plan;
            const price =
              billing === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice;
            const unit =
              billing === 'monthly' ? t.pricing.perMonth : t.pricing.perYear;

            return (
              <article
                key={plan.id}
                className="flex flex-col justify-between gap-[30px] md:gap-[40px] xl:gap-[50px] rounded-[12px] border border-[#262626] bg-[#1a1a1a] p-[24px] md:p-[36px] xl:p-[50px]"
              >
                <div className="flex flex-col gap-[12px] xl:gap-[16px]">
                  <h3 className="text-[18px] md:text-[20px] xl:text-[24px] font-bold leading-[1.5] text-white">
                    {copy.name}
                  </h3>
                  <p className="text-[14px] md:text-[16px] xl:text-[18px] font-normal leading-[1.5] text-[#999999]">
                    {copy.description}
                  </p>
                </div>

                <div className="flex items-end gap-[4px] leading-[0.73]">
                  <span className="text-[28px] md:text-[34px] xl:text-[40px] font-semibold text-white">
                    ${price.toFixed(2)}
                  </span>
                  <span className="text-[14px] md:text-[16px] xl:text-[18px] font-medium text-[#999999]">
                    {unit}
                  </span>
                </div>

                <div className="flex items-center gap-[12px] xl:gap-[20px] w-full">
                  <button
                    type="button"
                    disabled={submittingId !== null}
                    onClick={() => handleSelect(plan, true)}
                    className="flex-1 rounded-[8px] border border-[#262626] bg-[#141414] px-4 py-[14px] xl:px-[24px] xl:py-[18px] text-[14px] xl:text-[18px] font-semibold leading-[1.5] text-white whitespace-nowrap transition-colors hover:bg-[#1f1f1f]"
                  >
                    {t.pricing.startFreeTrial}
                  </button>
                  <button
                    type="button"
                    disabled={submittingId !== null}
                    onClick={() => handleSelect(plan, false)}
                    className="flex-1 rounded-[8px] bg-[#ffc300] px-4 py-[14px] xl:px-[24px] xl:py-[18px] text-[14px] xl:text-[18px] font-bold leading-[1.5] text-[#0f0f0f] whitespace-nowrap transition-colors hover:bg-[#e6b000]"
                  >
                    {t.pricing.choosePlan}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
