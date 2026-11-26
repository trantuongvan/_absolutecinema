import type { RouteDefinition } from './catalog.routes';

export const subscriptionRoutes: RouteDefinition[] = [
  { method: 'GET', path: '/subscriptions/plans', handler: 'subscriptionController.getPlans' },
  { method: 'GET', path: '/subscriptions/comparison', handler: 'subscriptionController.getComparison' },
  { method: 'POST', path: '/subscriptions/checkout', handler: 'subscriptionController.checkout' },
];
