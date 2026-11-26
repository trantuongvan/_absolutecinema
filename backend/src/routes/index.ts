import { catalogRoutes } from './catalog.routes';
import { reviewsRoutes } from './reviews.routes';
import { subscriptionRoutes } from './subscription.routes';
import { supportRoutes } from './support.routes';

export const apiV1Routes = [
  ...catalogRoutes,
  ...reviewsRoutes,
  ...subscriptionRoutes,
  ...supportRoutes,
];
