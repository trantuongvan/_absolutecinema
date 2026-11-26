import type {
  CatalogHomeData,
  MediaCardItem,
  MediaDetail,
  MoviesAndShowsCatalog,
} from '../../../shared/types/media';

export class CatalogService {
  async getHomeCatalog(): Promise<CatalogHomeData> {
    throw new Error('Not implemented: connect database or TMDB provider in Phase 2');
  }

  async getMoviesAndShows(): Promise<MoviesAndShowsCatalog> {
    throw new Error('Not implemented: connect database or TMDB provider in Phase 2');
  }

  async getMediaDetail(_type: 'movie' | 'show', _id: string): Promise<MediaDetail | null> {
    throw new Error('Not implemented: connect database or TMDB provider in Phase 2');
  }

  async searchMedia(_query: string): Promise<MediaCardItem[]> {
    throw new Error('Not implemented: connect database or TMDB provider in Phase 2');
  }
}

export const catalogService = new CatalogService();
