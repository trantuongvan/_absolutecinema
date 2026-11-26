import type {
  PlanComparisonRow,
  SubscribePayload,
  SubscribeResponse,
  SubscriptionPlan,
} from '../../../shared/types/subscription';

export class SubscriptionService {
  async getPlans(): Promise<SubscriptionPlan[]> {
    throw new Error('Not implemented in Phase 2 scaffold');
  }

  async getComparison(): Promise<PlanComparisonRow[]> {
    throw new Error('Not implemented in Phase 2 scaffold');
  }

  async checkout(payload: SubscribePayload): Promise<SubscribeResponse> {
    return {
      checkoutId: `chk_${Date.now()}`,
      planId: payload.planId,
      billingCycle: payload.billingCycle,
      status: payload.isTrial ? 'trial_started' : 'pending_payment',
      message: 'Checkout session initialized.',
    };
  }
}

export const subscriptionService = new SubscriptionService();
