import type { HttpRequest, HttpResponse } from '../middlewares/auth.middleware';
import { catalogService } from '../services/catalog.service';

export class CatalogController {
  async getHome(_req: HttpRequest, res: HttpResponse): Promise<void> {
    const data = await catalogService.getHomeCatalog();
    res.status(200).json({ success: true, data });
  }

  async getMoviesAndShows(_req: HttpRequest, res: HttpResponse): Promise<void> {
    const data = await catalogService.getMoviesAndShows();
    res.status(200).json({ success: true, data });
  }

  async getDetail(type: 'movie' | 'show', req: HttpRequest, res: HttpResponse): Promise<void> {
    const data = await catalogService.getMediaDetail(type, req.params.id);
    if (!data) {
      res.status(404).json({ code: 'NOT_FOUND', message: 'Media not found', status: 404 });
      return;
    }
    res.status(200).json({ success: true, data });
  }

  async search(req: HttpRequest, res: HttpResponse): Promise<void> {
    const q = req.query.q || '';
    const data = await catalogService.searchMedia(q);
    res.status(200).json({ success: true, data });
  }
}

export const catalogController = new CatalogController();
