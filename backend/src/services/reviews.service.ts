import type { CreateReviewPayload, ReviewItem } from '../../../shared/types/media';

export class ReviewsService {
  async createReview(mediaId: string, payload: CreateReviewPayload): Promise<ReviewItem> {
    return {
      id: `rev_${Date.now()}`,
      author: payload.author,
      origin: payload.origin,
      rating: payload.rating,
      comment: payload.comment,
      createdAt: new Date().toISOString(),
    };
  }
}

export const reviewsService = new ReviewsService();
