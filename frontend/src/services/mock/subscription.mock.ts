import type {
  PlanComparisonRow,
  SubscribePayload,
  SubscribeResponse,
  SubscriptionPlan,
} from '@shared/types';

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: 'basic',
    name: 'Basic Plan',
    description:
      'Enjoy an extensive library of movies and shows, featuring a range of content, including recently released titles.',
    monthlyPrice: 9.99,
    yearlyPrice: 99.99,
  },
  {
    id: 'standard',
    name: 'Standard Plan',
    description:
      'Access to a wider selection of movies and shows, including most new releases and exclusive content',
    monthlyPrice: 12.99,
    yearlyPrice: 129.99,
    isPopular: true,
  },
  {
    id: 'premium',
    name: 'Premium Plan',
    description:
      'Access to a widest selection of movies and shows, including all new releases and Offline Viewing',
    monthlyPrice: 14.99,
    yearlyPrice: 149.99,
  },
];

export const PLAN_COMPARISON_ROWS: PlanComparisonRow[] = [
  {
    feature: 'Price',
    basic: '$9.99/Month',
    standard: '$12.99/Month',
    premium: '$14.99/Month',
  },
  {
    feature: 'Content',
    basic:
      'Access to a wide selection of movies and shows, including some new releases.',
    standard:
      'Access to a wider selection of movies and shows, including most new releases and exclusive content',
    premium:
      'Access to a widest selection of movies and shows, including all new releases and Offline Viewing',
  },
  {
    feature: 'Devices',
    basic: 'Watch on one device simultaneously',
    standard: 'Watch on Two device simultaneously',
    premium: 'Watch on Four device simultaneously',
  },
  {
    feature: 'Free Trial',
    basic: '7 Days',
    standard: '7 Days',
    premium: '7 Days',
  },
  {
    feature: 'Cancel Anytime',
    basic: 'Yes',
    standard: 'Yes',
    premium: 'Yes',
  },
  {
    feature: 'HDR',
    basic: 'No',
    standard: 'Yes',
    premium: 'Yes',
  },
  {
    feature: 'Dolby Atmos',
    basic: 'No',
    standard: 'Yes',
    premium: 'Yes',
  },
  {
    feature: 'Ad - Free',
    basic: 'No',
    standard: 'Yes',
    premium: 'Yes',
  },
  {
    feature: 'Offline Viewing',
    basic: 'No',
    standard: 'Yes, for select titles.',
    premium: 'Yes, for all titles.',
  },
  {
    feature: 'Family Sharing',
    basic: 'No',
    standard: 'Yes, up to 5 family members.',
    premium: 'Yes, up to 6 family members.',
  },
];

export async function getPlansMock(): Promise<SubscriptionPlan[]> {
  return SUBSCRIPTION_PLANS;
}

export async function getComparisonMock(): Promise<PlanComparisonRow[]> {
  return PLAN_COMPARISON_ROWS;
}

export async function checkoutSubscriptionMock(
  payload: SubscribePayload,
): Promise<SubscribeResponse> {
  return {
    checkoutId: `chk_${Date.now()}`,
    planId: payload.planId,
    billingCycle: payload.billingCycle,
    status: payload.isTrial ? 'trial_started' : 'active',
    message: payload.isTrial
      ? `Your 7-day free trial for the ${payload.planId} plan (${payload.billingCycle}) has started!`
      : `Subscribed to the ${payload.planId} plan (${payload.billingCycle}) on AbsoluteCinema.`,
  };
}
