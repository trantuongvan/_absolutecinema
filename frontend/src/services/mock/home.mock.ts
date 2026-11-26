import type { CatalogHomeData, GenreCategory } from '@shared/types';

export const HERO_POSTER_ROWS: string[][] = [
  [
    '/assets/figma/images/a1ee8.png',
    '/assets/figma/images/1352a.png',
    '/assets/figma/images/61606.png',
    '/assets/figma/images/918b2.png',
    '/assets/figma/images/062f0.png',
    '/assets/figma/images/125b9.png',
    '/assets/figma/images/9cca5.png',
    '/assets/figma/images/1c4c8.png',
    '/assets/figma/images/40c19.png',
  ],
  [
    '/assets/figma/images/17fa2.png',
    '/assets/figma/images/28202.png',
    '/assets/figma/images/74beb.png',
    '/assets/figma/images/73c30.png',
    '/assets/figma/images/4939d.png',
    '/assets/figma/images/99982.png',
    '/assets/figma/images/e8b49.png',
    '/assets/figma/images/c98ec.png',
    '/assets/figma/images/b4ae1.png',
  ],
  [
    '/assets/figma/images/96b82.png',
    '/assets/figma/images/2d2e9.png',
    '/assets/figma/images/8d55b.png',
    '/assets/figma/images/e1016.png',
    '/assets/figma/images/d82a4.png',
    '/assets/figma/images/88ab3.png',
    '/assets/figma/images/eee65.png',
    '/assets/figma/images/189fe.png',
    '/assets/figma/images/8d0ce.png',
  ],
  [
    '/assets/figma/images/3305c.png',
    '/assets/figma/images/2357b.png',
    '/assets/figma/images/fb0a2.png',
    '/assets/figma/images/2bacf.png',
    '/assets/figma/images/1ae07.png',
    '/assets/figma/images/4625d.png',
    '/assets/figma/images/e6d2f.png',
    '/assets/figma/images/00dab.png',
    '/assets/figma/images/7570a.png',
  ],
];

export const HOME_OVERLAY_TEXTURE = '/assets/figma/images/d039f.png';

export const HOME_CATEGORIES: GenreCategory[] = [
  {
    id: 'cat-action',
    name: 'Action',
    slug: 'action',
    posters: [
      '/assets/figma/images/a82a2.png',
      '/assets/figma/images/96b82.png',
      '/assets/figma/images/8d55b.png',
      '/assets/figma/images/511a4.png',
    ],
  },
  {
    id: 'cat-adventure',
    name: 'Adventure',
    slug: 'adventure',
    posters: [
      '/assets/figma/images/07a86.png',
      '/assets/figma/images/5ff28.png',
      '/assets/figma/images/92d54.png',
      '/assets/figma/images/51ff6.png',
    ],
  },
  {
    id: 'cat-comedy',
    name: 'Comedy',
    slug: 'comedy',
    posters: [
      '/assets/figma/images/bc48f.png',
      '/assets/figma/images/55002.png',
      '/assets/figma/images/6f344.png',
      '/assets/figma/images/a6d6f.png',
    ],
  },
  {
    id: 'cat-drama',
    name: 'Drama',
    slug: 'drama',
    posters: [
      '/assets/figma/images/518b4.png',
      '/assets/figma/images/49289.png',
      '/assets/figma/images/07606.png',
      '/assets/figma/images/4ded1.png',
    ],
  },
  {
    id: 'cat-horror',
    name: 'Horror',
    slug: 'horror',
    posters: [
      '/assets/figma/images/15e9a.png',
      '/assets/figma/images/faa62.png',
      '/assets/figma/images/09c4f.png',
      '/assets/figma/images/c1924.png',
    ],
  },
  {
    id: 'cat-scifi',
    name: 'Sci-Fi',
    slug: 'sci-fi',
    posters: [
      '/assets/figma/images/a1ee8.png',
      '/assets/figma/images/1352a.png',
      '/assets/figma/images/d4c08.png',
      '/assets/figma/images/de8a9.png',
    ],
  },
  {
    id: 'cat-thriller',
    name: 'Thriller',
    slug: 'thriller',
    posters: [
      '/assets/figma/images/3bb2e.png',
      '/assets/figma/images/076cf.png',
      '/assets/figma/images/e8b49.png',
      '/assets/figma/images/d1211.png',
    ],
  },
  {
    id: 'cat-crime',
    name: 'Crime',
    slug: 'crime',
    posters: [
      '/assets/figma/images/4f6f2.png',
      '/assets/figma/images/f96b3.png',
      '/assets/figma/images/fc490.png',
      '/assets/figma/images/dcef7.png',
    ],
  },
  {
    id: 'cat-fantasy',
    name: 'Fantasy',
    slug: 'fantasy',
    posters: [
      '/assets/figma/images/34288.png',
      '/assets/figma/images/f7a86.png',
      '/assets/figma/images/72dfc.png',
      '/assets/figma/images/57398.png',
    ],
  },
  {
    id: 'cat-mystery',
    name: 'Mystery',
    slug: 'mystery',
    posters: [
      '/assets/figma/images/6518d.png',
      '/assets/figma/images/0d9c4.png',
      '/assets/figma/images/39137.png',
      '/assets/figma/images/7170b.png',
    ],
  },
];

export async function getHomeCatalogMock(): Promise<CatalogHomeData> {
  return {
    heroPosterRows: HERO_POSTER_ROWS,
    categories: HOME_CATEGORIES,
  };
}
