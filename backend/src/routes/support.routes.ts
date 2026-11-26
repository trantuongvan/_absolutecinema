import type { RouteDefinition } from './catalog.routes';

export const supportRoutes: RouteDefinition[] = [
  { method: 'GET', path: '/support/faqs', handler: 'supportController.getFaqs' },
  { method: 'POST', path: '/support/tickets', handler: 'supportController.submitTicket' },
];
