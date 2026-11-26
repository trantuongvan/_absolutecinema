export interface UserEntity {
  id: string;
  email: string;
  fullName: string;
  passwordHash: string;
  role: 'member' | 'admin';
  createdAt: string;
}

export interface MediaEntity {
  id: string;
  slug: string;
  mediaType: 'movie' | 'show';
  title: string;
  description: string;
  backdropImage: string;
  posterImage: string;
  releasedYear: string;
  duration?: string;
  languages: string[];
  genres: string[];
  imdbRating: number;
  platformRating: number;
}

export interface SeasonEntity {
  id: string;
  mediaId: string;
  seasonNumber: string;
  title: string;
}

export interface EpisodeEntity {
  id: string;
  seasonId: string;
  episodeNumber: string;
  title: string;
  duration: string;
  thumbnail: string;
  description: string;
  streamUrl?: string;
}

export interface ReviewEntity {
  id: string;
  mediaId: string;
  userId?: string;
  author: string;
  origin: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface SubscriptionEntity {
  id: string;
  userId: string;
  planId: 'basic' | 'standard' | 'premium';
  billingCycle: 'monthly' | 'yearly';
  status: 'trialing' | 'active' | 'canceled';
  renewsAt: string;
}

export interface SupportTicketEntity {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  countryCode: string;
  phoneNumber: string;
  message: string;
  status: 'open' | 'resolved';
  createdAt: string;
}
