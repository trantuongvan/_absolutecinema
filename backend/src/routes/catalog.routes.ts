export interface RouteDefinition {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  path: string;
  handler: string;
}

export const catalogRoutes: RouteDefinition[] = [
  { method: 'GET', path: '/catalog/home', handler: 'catalogController.getHome' },
  { method: 'GET', path: '/catalog/movies-shows', handler: 'catalogController.getMoviesAndShows' },
  { method: 'GET', path: '/movies/:id', handler: 'catalogController.getDetail' },
  { method: 'GET', path: '/shows/:id', handler: 'catalogController.getDetail' },
  { method: 'GET', path: '/search', handler: 'catalogController.search' },
];
