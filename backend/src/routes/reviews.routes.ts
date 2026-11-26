import type { RouteDefinition } from './catalog.routes';

export const reviewsRoutes: RouteDefinition[] = [
  { method: 'POST', path: '/media/:id/reviews', handler: 'reviewsController.create' },
];
