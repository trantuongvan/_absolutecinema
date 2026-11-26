import type {
  CastMember,
  CreateReviewPayload,
  GenreCategory,
  HeroSlide,
  MediaCardItem,
  MediaDetail,
  MoviesAndShowsCatalog,
  ReviewItem,
} from '@shared/types';
import { HOME_CATEGORIES } from './home.mock';

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'avengers-endgame',
    mediaType: 'movie',
    title: 'Avengers : Endgame',
    description:
      "With the help of remaining allies, the Avengers must assemble once more in order to undo Thanos's actions and undo the chaos to the universe, no matter what consequences may be in store, and no matter who they face... Avenge the fallen.",
    backdropImage: '/assets/figma/images/c1cbd.png',
    trailerUrl: 'https://www.youtube.com/embed/TcMBFSGVi1c',
  },
  {
    id: 'kantara',
    mediaType: 'movie',
    title: 'Kantara',
    description:
      'A fiery young man clashes with an unflinching forest officer in a south Indian village where spirituality, fate and folklore rule the lands.',
    backdropImage: '/assets/figma/images/e844d.png',
    trailerUrl: 'https://www.youtube.com/embed/8mrVmf239GU',
  },
  {
    id: 'stranger-things',
    mediaType: 'show',
    title: 'Stranger Things',
    description:
      'When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces and one strange little girl.',
    backdropImage: '/assets/figma/images/c7c91.png',
    trailerUrl: 'https://www.youtube.com/embed/b9EkMc79ZSU',
  },
  {
    id: 'blade-runner-2049',
    mediaType: 'movie',
    title: 'Blade Runner 2049',
    description:
      'Young Blade Runner K discovers a long-buried secret that leads him to track down former Blade Runner Rick Deckard, who has been missing for thirty years.',
    backdropImage: '/assets/figma/images/d4c08.png',
    trailerUrl: 'https://www.youtube.com/embed/gCcx85zbxz4',
  },
];

const MOVIES_TOP10_GENRES: GenreCategory[] = [
  {
    id: 'm-top10-action',
    name: 'Action',
    slug: 'action',
    badge: 'Top 10 In',
    mediaType: 'movie',
    posters: [
      '/assets/figma/images/532ea.png',
      '/assets/figma/images/2322b.png',
      '/assets/figma/images/4c3f0.png',
      '/assets/figma/images/7f769.png',
    ],
  },
  {
    id: 'm-top10-adventure',
    name: 'Adventure',
    slug: 'adventure',
    badge: 'Top 10 In',
    mediaType: 'movie',
    posters: [
      '/assets/figma/images/07a86.png',
      '/assets/figma/images/5ff28.png',
      '/assets/figma/images/8eb8a.png',
      '/assets/figma/images/79596.png',
    ],
  },
  {
    id: 'm-top10-comedy',
    name: 'Comedy',
    slug: 'comedy',
    badge: 'Top 10 In',
    mediaType: 'movie',
    posters: [
      '/assets/figma/images/55002.png',
      '/assets/figma/images/ec1dc.png',
      '/assets/figma/images/6f4f3.png',
      '/assets/figma/images/4cdbb.png',
    ],
  },
  {
    id: 'm-top10-drama',
    name: 'Drama',
    slug: 'drama',
    badge: 'Top 10 In',
    mediaType: 'movie',
    posters: [
      '/assets/figma/images/c6837.png',
      '/assets/figma/images/a3e32.png',
      '/assets/figma/images/cefae.png',
      '/assets/figma/images/3fe00.png',
    ],
  },
  {
    id: 'm-top10-horror',
    name: 'Horror',
    slug: 'horror',
    badge: 'Top 10 In',
    mediaType: 'movie',
    posters: [
      '/assets/figma/images/15e9a.png',
      '/assets/figma/images/faa62.png',
      '/assets/figma/images/09c4f.png',
      '/assets/figma/images/c1924.png',
    ],
  },
  {
    id: 'm-top10-scifi',
    name: 'Sci-Fi',
    slug: 'sci-fi',
    badge: 'Top 10 In',
    mediaType: 'movie',
    posters: [
      '/assets/figma/images/d4c08.png',
      '/assets/figma/images/ca2c3.png',
      '/assets/figma/images/57398.png',
      '/assets/figma/images/a91cb.png',
    ],
  },
  {
    id: 'm-top10-thriller',
    name: 'Thriller',
    slug: 'thriller',
    badge: 'Top 10 In',
    mediaType: 'movie',
    posters: [
      '/assets/figma/images/39137.png',
      '/assets/figma/images/9795a.png',
      '/assets/figma/images/f3905.png',
      '/assets/figma/images/34288.png',
    ],
  },
  {
    id: 'm-top10-fantasy',
    name: 'Fantasy',
    slug: 'fantasy',
    badge: 'Top 10 In',
    mediaType: 'movie',
    posters: [
      '/assets/figma/images/72dfc.png',
      '/assets/figma/images/f7a86.png',
      '/assets/figma/images/7170b.png',
      '/assets/figma/images/b67d5.png',
    ],
  },
];

const SHOWS_TOP10_GENRES: GenreCategory[] = [
  {
    id: 's-top10-action',
    name: 'Action',
    slug: 'action',
    badge: 'Top 10 In',
    mediaType: 'show',
    posters: [
      '/assets/figma/images/85d7c.png',
      '/assets/figma/images/28a04.png',
      '/assets/figma/images/f337d.png',
      '/assets/figma/images/96feb.png',
    ],
  },
  {
    id: 's-top10-adventure',
    name: 'Adventure',
    slug: 'adventure',
    badge: 'Top 10 In',
    mediaType: 'show',
    posters: [
      '/assets/figma/images/07a86.png',
      '/assets/figma/images/5ff28.png',
      '/assets/figma/images/8eb8a.png',
      '/assets/figma/images/79596.png',
    ],
  },
  {
    id: 's-top10-comedy',
    name: 'Comedy',
    slug: 'comedy',
    badge: 'Top 10 In',
    mediaType: 'show',
    posters: [
      '/assets/figma/images/55002.png',
      '/assets/figma/images/ec1dc.png',
      '/assets/figma/images/6f4f3.png',
      '/assets/figma/images/4cdbb.png',
    ],
  },
  {
    id: 's-top10-drama',
    name: 'Drama',
    slug: 'drama',
    badge: 'Top 10 In',
    mediaType: 'show',
    posters: [
      '/assets/figma/images/c6837.png',
      '/assets/figma/images/a3e32.png',
      '/assets/figma/images/cefae.png',
      '/assets/figma/images/3fe00.png',
    ],
  },
  {
    id: 's-top10-scifi',
    name: 'Sci-Fi TV',
    slug: 'sci-fi-tv',
    badge: 'Top 10 In',
    mediaType: 'show',
    posters: [
      '/assets/figma/images/de8a9.png',
      '/assets/figma/images/3bb2e.png',
      '/assets/figma/images/076cf.png',
      '/assets/figma/images/e8b49.png',
    ],
  },
  {
    id: 's-top10-crime',
    name: 'Crime',
    slug: 'crime',
    badge: 'Top 10 In',
    mediaType: 'show',
    posters: [
      '/assets/figma/images/d1211.png',
      '/assets/figma/images/4f6f2.png',
      '/assets/figma/images/f96b3.png',
      '/assets/figma/images/fc490.png',
    ],
  },
  {
    id: 's-top10-mystery',
    name: 'Mystery',
    slug: 'mystery',
    badge: 'Top 10 In',
    mediaType: 'show',
    posters: [
      '/assets/figma/images/dcef7.png',
      '/assets/figma/images/6518d.png',
      '/assets/figma/images/0d9c4.png',
      '/assets/figma/images/de8a9.png',
    ],
  },
  {
    id: 's-top10-thriller',
    name: 'Thriller',
    slug: 'thriller',
    badge: 'Top 10 In',
    mediaType: 'show',
    posters: [
      '/assets/figma/images/3bb2e.png',
      '/assets/figma/images/d1211.png',
      '/assets/figma/images/4f6f2.png',
      '/assets/figma/images/dcef7.png',
    ],
  },
];

const MOVIES_TRENDING: MediaCardItem[] = [
  {
    id: 'morbius',
    mediaType: 'movie',
    variant: 'trending-movie',
    title: 'Morbius',
    posterImage: '/assets/figma/images/39137.png',
    duration: '1h 30min',
    views: '2K',
    genres: ['Action', 'Sci-Fi'],
  },
  {
    id: 'kisi-ka-bhai',
    mediaType: 'movie',
    variant: 'trending-movie',
    title: 'Kisi Ka Bhai Kisi Ki Jaan',
    posterImage: '/assets/figma/images/7170b.png',
    duration: '1h 57min',
    views: '1.5K',
    genres: ['Action', 'Drama'],
  },
  {
    id: 'suraj-pe-mangal-bhari',
    mediaType: 'movie',
    variant: 'trending-movie',
    title: 'Suraj Pe Mangal Bhari',
    posterImage: '/assets/figma/images/b67d5.png',
    duration: '2h 10min',
    views: '1.8K',
    genres: ['Comedy', 'Drama'],
  },
  {
    id: 'pathan',
    mediaType: 'movie',
    variant: 'trending-movie',
    title: 'Pathaan',
    posterImage: '/assets/figma/images/9795a.png',
    duration: '2h 20min',
    views: '3K',
    genres: ['Action', 'Thriller'],
  },
  {
    id: 'ant-man',
    mediaType: 'movie',
    variant: 'trending-movie',
    title: 'Ant-Man',
    posterImage: '/assets/figma/images/ca2c3.png',
    duration: '1h 42min',
    views: '5K',
    genres: ['Action', 'Adventure'],
  },
  {
    id: 'kantara',
    mediaType: 'movie',
    variant: 'trending-movie',
    title: 'Kantara',
    posterImage: '/assets/figma/images/34288.png',
    duration: '2h 28min',
    views: '20K',
    genres: ['Action', 'Adventure'],
  },
  {
    id: 'pushpa-2',
    mediaType: 'movie',
    variant: 'trending-movie',
    title: 'Pushpa 2',
    posterImage: '/assets/figma/images/f7a86.png',
    duration: '2h 45min',
    views: '18K',
    genres: ['Action', 'Drama'],
  },
  {
    id: 'blade-runner-2049',
    mediaType: 'movie',
    variant: 'trending-movie',
    title: 'Blade Runner 2049',
    posterImage: '/assets/figma/images/d4c08.png',
    duration: '2h 44min',
    views: '14K',
    genres: ['Sci-Fi', 'Thriller'],
  },
  {
    id: 'the-tomorrow-war',
    mediaType: 'movie',
    variant: 'trending-movie',
    title: 'The Tomorrow War',
    posterImage: '/assets/figma/images/a91cb.png',
    duration: '2h 18min',
    views: '9K',
    genres: ['Action', 'Sci-Fi'],
  },
  {
    id: 'sin-city',
    mediaType: 'movie',
    variant: 'trending-movie',
    title: 'Sin City',
    posterImage: '/assets/figma/images/57398.png',
    duration: '2h 04min',
    views: '6.4K',
    genres: ['Crime', 'Thriller'],
  },
];

const MOVIES_NEW_RELEASES: MediaCardItem[] = [
  {
    id: 'adipurush',
    mediaType: 'movie',
    variant: 'new-release-movie',
    title: 'Adipurush',
    posterImage: '/assets/figma/images/72dfc.png',
    releasedAt: '14 April 2023',
    genres: ['Action', 'Adventure'],
  },
  {
    id: 'vikram-new',
    mediaType: 'movie',
    variant: 'new-release-movie',
    title: 'Sniper Strike',
    posterImage: '/assets/figma/images/4c3f0.png',
    releasedAt: '22 April 2023',
    genres: ['Action', 'Thriller'],
  },
  {
    id: 'sin-city',
    mediaType: 'movie',
    variant: 'new-release-movie',
    title: 'Sin City',
    posterImage: '/assets/figma/images/57398.png',
    releasedAt: '13 April 2023',
    genres: ['Crime', 'Thriller'],
  },
  {
    id: 'the-tomorrow-war',
    mediaType: 'movie',
    variant: 'new-release-movie',
    title: 'The Tomorrow War',
    posterImage: '/assets/figma/images/a91cb.png',
    releasedAt: '19 April 2023',
    genres: ['Sci-Fi', 'Action'],
  },
  {
    id: 'misfire',
    mediaType: 'movie',
    variant: 'new-release-movie',
    title: 'Misfire',
    posterImage: '/assets/figma/images/f3905.png',
    releasedAt: '11 April 2023',
    genres: ['Action'],
  },
  {
    id: 'kantara',
    mediaType: 'movie',
    variant: 'new-release-movie',
    title: 'Kantara',
    posterImage: '/assets/figma/images/34288.png',
    releasedAt: '30 September 2022',
    genres: ['Action', 'Adventure'],
  },
  {
    id: 'pathan',
    mediaType: 'movie',
    variant: 'new-release-movie',
    title: 'Pathaan',
    posterImage: '/assets/figma/images/9795a.png',
    releasedAt: '25 January 2023',
    genres: ['Action', 'Thriller'],
  },
  {
    id: 'morbius',
    mediaType: 'movie',
    variant: 'new-release-movie',
    title: 'Morbius',
    posterImage: '/assets/figma/images/39137.png',
    releasedAt: '01 April 2022',
    genres: ['Action', 'Sci-Fi'],
  },
  {
    id: 'ant-man',
    mediaType: 'movie',
    variant: 'new-release-movie',
    title: 'Ant-Man',
    posterImage: '/assets/figma/images/ca2c3.png',
    releasedAt: '17 February 2023',
    genres: ['Action', 'Adventure'],
  },
  {
    id: 'blade-runner-2049',
    mediaType: 'movie',
    variant: 'new-release-movie',
    title: 'Blade Runner 2049',
    posterImage: '/assets/figma/images/d4c08.png',
    releasedAt: '06 October 2017',
    genres: ['Sci-Fi', 'Drama'],
  },
];

const MOVIES_MUST_WATCH: MediaCardItem[] = [
  {
    id: 'kantara',
    mediaType: 'movie',
    variant: 'must-watch',
    title: 'Kantara',
    posterImage: '/assets/figma/images/34288.png',
    duration: '1h 57min',
    rating: 4.5,
    reviewCount: '20K',
    genres: ['Action', 'Adventure'],
  },
  {
    id: 'pushpa-2',
    mediaType: 'movie',
    variant: 'must-watch',
    title: 'Pushpa 2',
    posterImage: '/assets/figma/images/f7a86.png',
    duration: '1h 30min',
    rating: 4,
    reviewCount: '20K',
    genres: ['Action', 'Drama'],
  },
  {
    id: 'blade-runner-2049',
    mediaType: 'movie',
    variant: 'must-watch',
    title: 'Blade Runner 2049',
    posterImage: '/assets/figma/images/d4c08.png',
    duration: '1h 42min',
    rating: 4.5,
    reviewCount: '20K',
    genres: ['Sci-Fi', 'Thriller'],
  },
  {
    id: 'adipurush',
    mediaType: 'movie',
    variant: 'must-watch',
    title: 'Adipurush',
    posterImage: '/assets/figma/images/72dfc.png',
    duration: '2h 10min',
    rating: 4,
    reviewCount: '20K',
    genres: ['Action', 'Adventure'],
  },
  {
    id: 'avengers-endgame',
    mediaType: 'movie',
    variant: 'must-watch',
    title: 'Avengers : Endgame',
    posterImage: '/assets/figma/images/a82a2.png',
    duration: '3h 01min',
    rating: 5,
    reviewCount: '42K',
    genres: ['Action', 'Sci-Fi'],
  },
  {
    id: 'pathan',
    mediaType: 'movie',
    variant: 'must-watch',
    title: 'Pathaan',
    posterImage: '/assets/figma/images/9795a.png',
    duration: '2h 26min',
    rating: 4.5,
    reviewCount: '18K',
    genres: ['Action', 'Thriller'],
  },
  {
    id: 'the-tomorrow-war',
    mediaType: 'movie',
    variant: 'must-watch',
    title: 'The Tomorrow War',
    posterImage: '/assets/figma/images/a91cb.png',
    duration: '2h 18min',
    rating: 4,
    reviewCount: '11K',
    genres: ['Sci-Fi', 'Action'],
  },
  {
    id: 'ant-man',
    mediaType: 'movie',
    variant: 'must-watch',
    title: 'Ant-Man',
    posterImage: '/assets/figma/images/ca2c3.png',
    duration: '1h 57min',
    rating: 4.5,
    reviewCount: '15K',
    genres: ['Action', 'Comedy'],
  },
];

const SHOWS_TRENDING: MediaCardItem[] = [
  {
    id: 'stranger-things',
    mediaType: 'show',
    variant: 'show-series',
    title: 'Stranger Things',
    posterImage: '/assets/figma/images/de8a9.png',
    duration: '8h 20min',
    seasonCount: '4 Season',
    genres: ['Sci-Fi TV', 'Teen TV Shows', 'US TV Shows'],
  },
  {
    id: 'money-heist',
    mediaType: 'show',
    variant: 'show-series',
    title: 'Money Heist',
    posterImage: '/assets/figma/images/3bb2e.png',
    duration: '12h 23min',
    seasonCount: '5 Season',
    genres: ['Crime', 'Thriller'],
  },
  {
    id: 'lucifer',
    mediaType: 'show',
    variant: 'show-series',
    title: 'Lucifer',
    posterImage: '/assets/figma/images/076cf.png',
    duration: '14h 30min',
    seasonCount: '3 Season',
    genres: ['Crime', 'Fantasy'],
  },
  {
    id: 'the-gray-man',
    mediaType: 'show',
    variant: 'show-series',
    title: 'The Gray Man',
    posterImage: '/assets/figma/images/e8b49.png',
    duration: '7h 40min',
    seasonCount: '2 Season',
    genres: ['Action', 'Thriller'],
  },
  {
    id: 'peaky-blinders',
    mediaType: 'show',
    variant: 'show-series',
    title: 'Peaky Blinders',
    posterImage: '/assets/figma/images/fc490.png',
    duration: '10h 30min',
    seasonCount: '3 Season',
    genres: ['Crime', 'Drama'],
  },
  {
    id: 'mirzapur',
    mediaType: 'show',
    variant: 'show-series',
    title: 'Mirzapur',
    posterImage: '/assets/figma/images/4f6f2.png',
    duration: '7h 40min',
    seasonCount: '2 Season',
    genres: ['Crime', 'Action'],
  },
  {
    id: 'high-town',
    mediaType: 'show',
    variant: 'show-series',
    title: 'High Town',
    posterImage: '/assets/figma/images/d1211.png',
    duration: '12h 23min',
    seasonCount: '5 Season',
    genres: ['Crime', 'Drama'],
  },
  {
    id: 'breathe',
    mediaType: 'show',
    variant: 'show-series',
    title: 'Breathe: Into the Shadows',
    posterImage: '/assets/figma/images/f96b3.png',
    duration: '8h 20min',
    seasonCount: '4 Season',
    genres: ['Thriller', 'Mystery'],
  },
];

const SHOWS_NEW_RELEASES: MediaCardItem[] = [
  {
    id: 'high-town',
    mediaType: 'show',
    variant: 'show-series',
    title: 'High Town',
    posterImage: '/assets/figma/images/d1211.png',
    duration: '12h 23min',
    seasonCount: '5 Season',
    genres: ['Crime', 'Drama'],
  },
  {
    id: 'mirzapur',
    mediaType: 'show',
    variant: 'show-series',
    title: 'Mirzapur',
    posterImage: '/assets/figma/images/4f6f2.png',
    duration: '7h 40min',
    seasonCount: '2 Season',
    genres: ['Crime', 'Action'],
  },
  {
    id: 'breathe',
    mediaType: 'show',
    variant: 'show-series',
    title: 'Breathe: Into the Shadows',
    posterImage: '/assets/figma/images/f96b3.png',
    duration: '8h 20min',
    seasonCount: '4 Season',
    genres: ['Thriller', 'Mystery'],
  },
  {
    id: 'peaky-blinders',
    mediaType: 'show',
    variant: 'show-series',
    title: 'Peaky Blinders',
    posterImage: '/assets/figma/images/fc490.png',
    duration: '10h 30min',
    seasonCount: '3 Season',
    genres: ['Crime', 'Drama'],
  },
  {
    id: 'stranger-things',
    mediaType: 'show',
    variant: 'show-series',
    title: 'Stranger Things',
    posterImage: '/assets/figma/images/de8a9.png',
    duration: '8h 20min',
    seasonCount: '4 Season',
    genres: ['Sci-Fi TV', 'Teen TV Shows'],
  },
  {
    id: 'duranga',
    mediaType: 'show',
    variant: 'show-series',
    title: 'Duranga',
    posterImage: '/assets/figma/images/dcef7.png',
    duration: '7h 40min',
    seasonCount: '2 Season',
    genres: ['Crime', 'Thriller'],
  },
  {
    id: 'mai',
    mediaType: 'show',
    variant: 'show-series',
    title: 'Mai',
    posterImage: '/assets/figma/images/0d9c4.png',
    duration: '10h 30min',
    seasonCount: '1 Season',
    genres: ['Crime', 'Drama'],
  },
  {
    id: 'money-heist',
    mediaType: 'show',
    variant: 'show-series',
    title: 'Money Heist',
    posterImage: '/assets/figma/images/3bb2e.png',
    duration: '12h 23min',
    seasonCount: '5 Season',
    genres: ['Crime', 'Thriller'],
  },
];

const SHOWS_MUST_WATCH: MediaCardItem[] = [
  {
    id: 'duranga',
    mediaType: 'show',
    variant: 'must-watch',
    title: 'Duranga',
    posterImage: '/assets/figma/images/dcef7.png',
    duration: '7h 40min',
    rating: 4.5,
    reviewCount: '12K',
    genres: ['Crime', 'Thriller'],
  },
  {
    id: 'money-heist',
    mediaType: 'show',
    variant: 'must-watch',
    title: 'Money Heist Part 3',
    posterImage: '/assets/figma/images/6518d.png',
    duration: '12h 23min',
    rating: 5,
    reviewCount: '28K',
    genres: ['Crime', 'Action'],
  },
  {
    id: 'mai',
    mediaType: 'show',
    variant: 'must-watch',
    title: 'Mai',
    posterImage: '/assets/figma/images/0d9c4.png',
    duration: '10h 30min',
    rating: 4,
    reviewCount: '2K',
    genres: ['Drama', 'Thriller'],
  },
  {
    id: 'stranger-things',
    mediaType: 'show',
    variant: 'must-watch',
    title: 'Stranger Things',
    posterImage: '/assets/figma/images/de8a9.png',
    duration: '8h 20min',
    rating: 4.5,
    reviewCount: '32K',
    genres: ['Sci-Fi TV', 'Teen TV Shows'],
  },
  {
    id: 'peaky-blinders',
    mediaType: 'show',
    variant: 'must-watch',
    title: 'Peaky Blinders',
    posterImage: '/assets/figma/images/fc490.png',
    duration: '10h 30min',
    rating: 5,
    reviewCount: '38K',
    genres: ['Crime', 'Drama'],
  },
  {
    id: 'lucifer',
    mediaType: 'show',
    variant: 'must-watch',
    title: 'Lucifer',
    posterImage: '/assets/figma/images/076cf.png',
    duration: '14h 30min',
    rating: 4.5,
    reviewCount: '24K',
    genres: ['Fantasy', 'Crime'],
  },
  {
    id: 'mirzapur',
    mediaType: 'show',
    variant: 'must-watch',
    title: 'Mirzapur',
    posterImage: '/assets/figma/images/4f6f2.png',
    duration: '7h 40min',
    rating: 4.5,
    reviewCount: '19K',
    genres: ['Crime', 'Action'],
  },
  {
    id: 'high-town',
    mediaType: 'show',
    variant: 'must-watch',
    title: 'High Town',
    posterImage: '/assets/figma/images/d1211.png',
    duration: '12h 23min',
    rating: 4,
    reviewCount: '9K',
    genres: ['Crime', 'Drama'],
  },
];

const KANTARA_CAST: CastMember[] = [
  { id: 'kc-1', name: 'Rishab Shetty', avatarImage: '/assets/figma/images/db168.png' },
  { id: 'kc-2', name: 'Kishore', avatarImage: '/assets/figma/images/a1f45.png' },
  { id: 'kc-3', name: 'Achyuth Kumar', avatarImage: '/assets/figma/images/f5b98.png' },
  { id: 'kc-4', name: 'Sapthami Gowda', avatarImage: '/assets/figma/images/81380.png' },
  { id: 'kc-5', name: 'Manasi Sudhir', avatarImage: '/assets/figma/images/d91bb.png' },
  { id: 'kc-6', name: 'Pramod Shetty', avatarImage: '/assets/figma/images/0abe3.png' },
  { id: 'kc-7', name: 'Prakash Thuminad', avatarImage: '/assets/figma/images/26c2c.png' },
  { id: 'kc-8', name: 'Naveen D Padil', avatarImage: '/assets/figma/images/02838.png' },
  { id: 'kc-9', name: 'Deepak Rai', avatarImage: '/assets/figma/images/db168.png' },
  { id: 'kc-10', name: 'Shaneel Gautham', avatarImage: '/assets/figma/images/a1f45.png' },
];

const STRANGER_THINGS_CAST: CastMember[] = [
  { id: 'sc-1', name: 'Winona Ryder', avatarImage: '/assets/figma/images/add4e.png' },
  { id: 'sc-2', name: 'David Harbour', avatarImage: '/assets/figma/images/3218c.png' },
  { id: 'sc-3', name: 'Millie Bobby Brown', avatarImage: '/assets/figma/images/31dc9.png' },
  { id: 'sc-4', name: 'Finn Wolfhard', avatarImage: '/assets/figma/images/d1fe7.png' },
  { id: 'sc-5', name: 'Gaten Matarazzo', avatarImage: '/assets/figma/images/17137.png' },
  { id: 'sc-6', name: 'Caleb McLaughlin', avatarImage: '/assets/figma/images/0f686.png' },
  { id: 'sc-7', name: 'Noah Schnapp', avatarImage: '/assets/figma/images/9399e.png' },
  { id: 'sc-8', name: 'Sadie Sink', avatarImage: '/assets/figma/images/bbd4a.png' },
  { id: 'sc-9', name: 'Joe Keery', avatarImage: '/assets/figma/images/3218c.png' },
  { id: 'sc-10', name: 'Natalia Dyer', avatarImage: '/assets/figma/images/31dc9.png' },
];

const DEFAULT_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Aniket Roy',
    origin: 'From India',
    rating: 4.5,
    comment:
      'This movie was recommended to me by a very dear friend who went for the movie by herself. I went to the cinemas to watch but had a houseful board so couldn’t watch it.',
  },
  {
    id: 'rev-2',
    author: 'Swaraj',
    origin: 'From India',
    rating: 5,
    comment:
      'A restless king promises his lands to the local tribals in exchange of a stone (Panjurli, a deity of Keradi Village) wherein he finds solace and peace of mind.',
  },
  {
    id: 'rev-3',
    author: 'Minh Nguyen',
    origin: 'From Vietnam',
    rating: 5,
    comment:
      'Atmospheric cinematography, unforgettable sound design, and an intense emotional climax. Streaming in 4K HDR on AbsoluteCinema felt truly theatrical.',
  },
  {
    id: 'rev-4',
    author: 'Elena Brooks',
    origin: 'From USA',
    rating: 4.5,
    comment:
      'Incredible pacing from start to finish with deeply grounded world-building and memorable performances across the entire ensemble.',
  },
];

const KANTARA_DETAIL: MediaDetail = {
  id: 'kantara',
  mediaType: 'movie',
  title: 'Kantara',
  heroDescription:
    'A fiery young man clashes with an unflinching forest officer in a south Indian village where spirituality, fate and folklore rule the lands.',
  backdropImage: '/assets/figma/images/e844d.png',
  description:
    'A fiery young man clashes with an unflinching forest officer in a south Indian village where spirituality, fate and folklore rule the lands.',
  releasedYear: '2022',
  languages: ['English', 'Hindi', 'Tamil', 'Telegu', 'Kannada'],
  ratings: [
    { source: 'IMDb', score: 4.5 },
    { source: 'AbsoluteCinema', score: 4 },
  ],
  genres: ['Action', 'Adventure'],
  director: {
    id: 'dir-rishab',
    name: 'Rishab Shetty',
    origin: 'From India',
    role: 'Director',
    avatarImage: '/assets/figma/images/db168.png',
  },
  music: {
    id: 'mus-ajaneesh',
    name: 'B. Ajaneesh Loknath',
    origin: 'From India',
    role: 'Music',
    avatarImage: '/assets/figma/images/31bcb.png',
  },
  cast: KANTARA_CAST,
  reviews: [...DEFAULT_REVIEWS],
  trailerUrl: 'https://www.youtube.com/embed/8mrVmf239GU',
};

const STRANGER_THINGS_DETAIL: MediaDetail = {
  id: 'stranger-things',
  mediaType: 'show',
  title: 'Stranger Things',
  heroDescription:
    'When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces and one strange little girl.',
  backdropImage: '/assets/figma/images/c7c91.png',
  description:
    'When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces and one strange little girl.',
  releasedYear: '2022',
  languages: ['English', 'Hindi', 'Tamil', 'Telegu', 'Kannada'],
  ratings: [
    { source: 'IMDb', score: 4.5 },
    { source: 'AbsoluteCinema', score: 4 },
  ],
  genres: ['Sci-Fi TV', 'Teen TV Shows', 'US TV Shows'],
  director: {
    id: 'dir-duffer',
    name: 'The Duffer Brothers',
    origin: 'From USA',
    role: 'Director',
    avatarImage: '/assets/figma/images/96746.png',
  },
  music: {
    id: 'mus-kyle',
    name: 'Kyle Dixon',
    origin: 'From USA',
    role: 'Music',
    avatarImage: '/assets/figma/images/ea0bd.png',
  },
  cast: STRANGER_THINGS_CAST,
  reviews: [...DEFAULT_REVIEWS],
  trailerUrl: 'https://www.youtube.com/embed/b9EkMc79ZSU',
  seasons: [
    {
      id: 'season-1',
      seasonNumber: '01',
      title: 'Season 01',
      episodeCountLabel: '9 Episodes',
      episodes: [
        {
          id: 's1-e1',
          number: '01',
          title: 'Chapter One : The Vanishing of Will Byers',
          duration: '49 min',
          thumbnail: '/assets/figma/images/c7c91.png',
          description:
            'On his way from a friend’s house, young Will sees something terrifying. Nearby, a sinister secret lurks in the depths of a government lab.',
          videoUrl: 'https://www.youtube.com/embed/b9EkMc79ZSU',
        },
        {
          id: 's1-e2',
          number: '02',
          title: 'Chapter Two: The Weirdo on Maple Street',
          duration: '56 min',
          thumbnail: '/assets/figma/images/b6ca4.png',
          description:
            'Lucas, Mike and Dustin try to talk to the girl they found in the woods. Hopper questions an anxious Joyce about an unsettling phone call.',
          videoUrl: 'https://www.youtube.com/embed/b9EkMc79ZSU',
        },
        {
          id: 's1-e3',
          number: '03',
          title: 'Chapter Three: Holly, Jolly',
          duration: '52 min',
          thumbnail: '/assets/figma/images/b4bcb.png',
          description:
            "An increasingly concerned Nancy looks for Barb and finds out what Jonathan's been up to. Joyce is convinced Will is trying to talk to her.",
          videoUrl: 'https://www.youtube.com/embed/b9EkMc79ZSU',
        },
      ],
    },
    {
      id: 'season-2',
      seasonNumber: '02',
      title: 'Season 02',
      episodeCountLabel: '5 Episodes',
      episodes: [
        {
          id: 's2-e1',
          number: '01',
          title: 'Chapter One : The Vanishing of Will Byers',
          duration: '49 min',
          thumbnail: '/assets/figma/images/c7c91.png',
          description:
            'On his way from a friend’s house, young Will sees something terrifying . Nearby, a sinister secret lurks in the depths of a government lab.',
          videoUrl: 'https://www.youtube.com/embed/b9EkMc79ZSU',
        },
        {
          id: 's2-e2',
          number: '02',
          title: 'Chapter Two: The Weirdo on Maple Street',
          duration: '56 min',
          thumbnail: '/assets/figma/images/b6ca4.png',
          description:
            'Lucas, Mike and Dustin try to talk to the girl they found in the woods. Hopper questions an anxious Joyce about an unsettling phone call.',
          videoUrl: 'https://www.youtube.com/embed/b9EkMc79ZSU',
        },
        {
          id: 's2-e3',
          number: '03',
          title: 'Chapter Three: Holly, Jolly',
          duration: '52 min',
          thumbnail: '/assets/figma/images/b4bcb.png',
          description:
            "An increasingly concerned Nancy looks for Barb and finds out what Jonathan's been up to. Joyce is convinced Will is trying to talk to her.",
          videoUrl: 'https://www.youtube.com/embed/b9EkMc79ZSU',
        },
        {
          id: 's2-e4',
          number: '04',
          title: 'Chapter Four: The Body',
          duration: '51 min',
          thumbnail: '/assets/figma/images/8b237.png',
          description:
            'Refusing to believe Will is dead, Joyce tries to connect with her son. The boys give Eleven a makeover..',
          videoUrl: 'https://www.youtube.com/embed/b9EkMc79ZSU',
        },
        {
          id: 's2-e5',
          number: '05',
          title: 'Chapter Five: The Flea and the Acrobat',
          duration: '53 min',
          thumbnail: '/assets/figma/images/158cf.png',
          description:
            'Hopper breaks into the lab while Nancy and Jonathan confront the force that took Will. The boys ask Mr. Clarke how to travel to another dimension.',
          videoUrl: 'https://www.youtube.com/embed/b9EkMc79ZSU',
        },
      ],
    },
    {
      id: 'season-3',
      seasonNumber: '03',
      title: 'Season 03',
      episodeCountLabel: '7 Episodes',
      episodes: [
        {
          id: 's3-e1',
          number: '01',
          title: 'Chapter One: Suzie, Do You Copy?',
          duration: '51 min',
          thumbnail: '/assets/figma/images/8b237.png',
          description:
            'Summer brings new jobs and budding romance to Hawkins, but an unsettling radio signal hints at an awakening beneath Starcourt Mall.',
          videoUrl: 'https://www.youtube.com/embed/b9EkMc79ZSU',
        },
        {
          id: 's3-e2',
          number: '02',
          title: 'Chapter Two: The Mall Rats',
          duration: '50 min',
          thumbnail: '/assets/figma/images/158cf.png',
          description:
            'Nancy and Jonathan follow a strange lead while Billy experiences terrifying visions connected to the Upside Down.',
          videoUrl: 'https://www.youtube.com/embed/b9EkMc79ZSU',
        },
      ],
    },
  ],
};

const EXTRA_MEDIA_DETAILS: Record<string, MediaDetail> = {
  kantara: KANTARA_DETAIL,
  'stranger-things': STRANGER_THINGS_DETAIL,
  'avengers-endgame': {
    ...KANTARA_DETAIL,
    id: 'avengers-endgame',
    title: 'Avengers : Endgame',
    heroDescription: HERO_SLIDES[0].description,
    description: HERO_SLIDES[0].description,
    backdropImage: '/assets/figma/images/c1cbd.png',
    releasedYear: '2019',
    genres: ['Action', 'Sci-Fi', 'Adventure'],
    director: {
      id: 'dir-russo',
      name: 'Anthony & Joe Russo',
      origin: 'From USA',
      role: 'Director',
      avatarImage: '/assets/figma/images/96746.png',
    },
    music: {
      id: 'mus-alan',
      name: 'Alan Silvestri',
      origin: 'From USA',
      role: 'Music',
      avatarImage: '/assets/figma/images/ea0bd.png',
    },
    trailerUrl: HERO_SLIDES[0].trailerUrl,
  },
};

function buildFallbackDetail(type: 'movie' | 'show', id: string): MediaDetail {
  const allItems = [
    ...MOVIES_TRENDING,
    ...MOVIES_NEW_RELEASES,
    ...MOVIES_MUST_WATCH,
    ...SHOWS_TRENDING,
    ...SHOWS_NEW_RELEASES,
    ...SHOWS_MUST_WATCH,
  ];
  const card = allItems.find((item) => item.id === id);
  const template = type === 'show' ? STRANGER_THINGS_DETAIL : KANTARA_DETAIL;

  if (!card) {
    return template;
  }

  return {
    ...template,
    id: card.id,
    mediaType: type,
    title: card.title,
    heroDescription: `${card.title} is streaming in ultra-high definition on AbsoluteCinema with multi-language audio and curated extras.`,
    description: `${card.title} delivers gripping storytelling, standout performances, and cinematic craftsmanship on AbsoluteCinema.`,
    backdropImage:
      card.id === 'blade-runner-2049'
        ? '/assets/figma/images/d4c08.png'
        : card.posterImage,
    genres: card.genres?.length ? card.genres : template.genres,
  };
}

export async function getMoviesAndShowsCatalogMock(): Promise<MoviesAndShowsCatalog> {
  return {
    heroSlides: HERO_SLIDES,
    movies: {
      genres: HOME_CATEGORIES,
      top10Genres: MOVIES_TOP10_GENRES,
      trending: MOVIES_TRENDING,
      newReleases: MOVIES_NEW_RELEASES,
      mustWatch: MOVIES_MUST_WATCH,
    },
    shows: {
      genres: HOME_CATEGORIES,
      top10Genres: SHOWS_TOP10_GENRES,
      trending: SHOWS_TRENDING,
      newReleases: SHOWS_NEW_RELEASES,
      mustWatch: SHOWS_MUST_WATCH,
    },
  };
}

export async function getMediaDetailMock(
  type: 'movie' | 'show',
  id: string,
): Promise<MediaDetail> {
  if (EXTRA_MEDIA_DETAILS[id]) {
    return EXTRA_MEDIA_DETAILS[id];
  }
  return buildFallbackDetail(type, id);
}

export async function addReviewMock(
  mediaId: string,
  payload: CreateReviewPayload,
): Promise<ReviewItem> {
  const newReview: ReviewItem = {
    id: `rev_${Date.now()}`,
    author: payload.author,
    origin: payload.origin,
    rating: payload.rating,
    comment: payload.comment,
    createdAt: new Date().toISOString(),
  };

  if (EXTRA_MEDIA_DETAILS[mediaId]) {
    EXTRA_MEDIA_DETAILS[mediaId] = {
      ...EXTRA_MEDIA_DETAILS[mediaId],
      reviews: [newReview, ...EXTRA_MEDIA_DETAILS[mediaId].reviews],
    };
  }

  return newReview;
}

export async function searchMediaMock(query: string): Promise<MediaCardItem[]> {
  const q = query.trim().toLowerCase();
  const seen = new Set<string>();
  const combined = [
    ...MOVIES_MUST_WATCH,
    ...MOVIES_TRENDING,
    ...MOVIES_NEW_RELEASES,
    ...SHOWS_TRENDING,
    ...SHOWS_MUST_WATCH,
    ...SHOWS_NEW_RELEASES,
  ].filter((item) => {
    if (seen.has(item.id)) return false;
    seen.add(item.id);
    return true;
  });

  if (!q) return combined.slice(0, 8);
  return combined.filter(
    (item) =>
      item.title.toLowerCase().includes(q) ||
      item.genres?.some((g) => g.toLowerCase().includes(q)),
  );
}
