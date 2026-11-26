export type MediaType = 'movie' | 'show';

export interface GenreCategory {
  id: string;
  name: string;
  slug: string;
  posters: [string, string, string, string];
  badge?: string;
  mediaType?: MediaType;
}

export interface HeroSlide {
  id: string;
  mediaType: MediaType;
  title: string;
  description: string;
  backdropImage: string;
  trailerUrl?: string;
}

export type MediaCardVariant =
  | 'trending-movie'
  | 'new-release-movie'
  | 'must-watch'
  | 'show-series';

export interface MediaCardItem {
  id: string;
  mediaType: MediaType;
  variant: MediaCardVariant;
  title: string;
  posterImage: string;
  duration?: string;
  views?: string;
  releasedAt?: string;
  rating?: number;
  reviewCount?: string;
  seasonCount?: string;
  genres?: string[];
}

export interface CastMember {
  id: string;
  name: string;
  role?: string;
  avatarImage: string;
}

export interface CrewMember {
  id: string;
  name: string;
  origin: string;
  role: 'Director' | 'Music';
  avatarImage: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  origin: string;
  rating: number;
  comment: string;
  createdAt?: string;
}

export interface CreateReviewPayload {
  author: string;
  origin: string;
  rating: number;
  comment: string;
}

export interface EpisodeItem {
  id: string;
  number: string;
  title: string;
  duration: string;
  thumbnail: string;
  description: string;
  videoUrl?: string;
}

export interface SeasonItem {
  id: string;
  seasonNumber: string;
  title: string;
  episodeCountLabel: string;
  episodes: EpisodeItem[];
}

export interface MediaRatingBreakdown {
  source: string;
  score: number;
}

export interface MediaDetail {
  id: string;
  mediaType: MediaType;
  title: string;
  heroDescription: string;
  backdropImage: string;
  description: string;
  releasedYear: string;
  languages: string[];
  ratings: MediaRatingBreakdown[];
  genres: string[];
  director: CrewMember;
  music: CrewMember;
  cast: CastMember[];
  reviews: ReviewItem[];
  seasons?: SeasonItem[];
  trailerUrl?: string;
}

export interface CatalogHomeData {
  heroPosterRows: string[][];
  categories: GenreCategory[];
}

export interface MoviesAndShowsCatalog {
  heroSlides: HeroSlide[];
  movies: {
    genres: GenreCategory[];
    top10Genres: GenreCategory[];
    trending: MediaCardItem[];
    newReleases: MediaCardItem[];
    mustWatch: MediaCardItem[];
  };
  shows: {
    genres: GenreCategory[];
    top10Genres: GenreCategory[];
    trending: MediaCardItem[];
    newReleases: MediaCardItem[];
    mustWatch: MediaCardItem[];
  };
}
