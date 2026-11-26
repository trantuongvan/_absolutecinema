export type BillingCycle = 'monthly' | 'yearly';

export interface SubscriptionPlan {
  id: 'basic' | 'standard' | 'premium';
  name: string;
  description: string;
  monthlyPrice: number;
  yearlyPrice: number;
  isPopular?: boolean;
}

export interface PlanComparisonRow {
  feature: string;
  basic: string;
  standard: string;
  premium: string;
}

export interface SubscribePayload {
  planId: SubscriptionPlan['id'];
  billingCycle: BillingCycle;
  isTrial: boolean;
}

export interface SubscribeResponse {
  checkoutId: string;
  planId: SubscriptionPlan['id'];
  billingCycle: BillingCycle;
  status: 'trial_started' | 'pending_payment' | 'active';
  message: string;
}
