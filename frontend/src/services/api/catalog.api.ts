import type {
  CatalogHomeData,
  MediaCardItem,
  MediaDetail,
  MoviesAndShowsCatalog,
} from '@shared/types';
import { env } from '@/config/env';
import { httpRequest } from './httpClient';
import { getHomeCatalogMock } from '@/services/mock/home.mock';
import {
  getMediaDetailMock,
  getMoviesAndShowsCatalogMock,
  searchMediaMock,
} from '@/services/mock/catalog.mock';

export const catalogApi = {
  async getHome(): Promise<CatalogHomeData> {
    if (env.useMockApi) {
      return getHomeCatalogMock();
    }
    return httpRequest<CatalogHomeData>('/catalog/home');
  },

  async getMoviesAndShows(): Promise<MoviesAndShowsCatalog> {
    if (env.useMockApi) {
      return getMoviesAndShowsCatalogMock();
    }
    return httpRequest<MoviesAndShowsCatalog>('/catalog/movies-shows');
  },

  async getMediaDetail(type: 'movie' | 'show', id: string): Promise<MediaDetail> {
    if (env.useMockApi) {
      return getMediaDetailMock(type, id);
    }
    return httpRequest<MediaDetail>(type === 'movie' ? `/movies/${id}` : `/shows/${id}`);
  },

  async searchMedia(query: string): Promise<MediaCardItem[]> {
    if (env.useMockApi) {
      return searchMediaMock(query);
    }
    return httpRequest<MediaCardItem[]>(`/search?q=${encodeURIComponent(query)}`);
  },
};
