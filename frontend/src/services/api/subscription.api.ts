import type {
  PlanComparisonRow,
  SubscribePayload,
  SubscribeResponse,
  SubscriptionPlan,
} from '@shared/types';
import { env } from '@/config/env';
import { httpRequest } from './httpClient';
import {
  checkoutSubscriptionMock,
  getComparisonMock,
  getPlansMock,
} from '@/services/mock/subscription.mock';

export const subscriptionApi = {
  async getPlans(): Promise<SubscriptionPlan[]> {
    if (env.useMockApi) {
      return getPlansMock();
    }
    return httpRequest<SubscriptionPlan[]>('/subscriptions/plans');
  },

  async getComparison(): Promise<PlanComparisonRow[]> {
    if (env.useMockApi) {
      return getComparisonMock();
    }
    return httpRequest<PlanComparisonRow[]>('/subscriptions/comparison');
  },

  async checkout(payload: SubscribePayload): Promise<SubscribeResponse> {
    if (env.useMockApi) {
      return checkoutSubscriptionMock(payload);
    }
    return httpRequest<SubscribeResponse>('/subscriptions/checkout', {
      method: 'POST',
      body: payload,
    });
  },
};
