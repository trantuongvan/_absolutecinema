import type { CreateReviewPayload, ReviewItem } from '@shared/types';
import { env } from '@/config/env';
import { httpRequest } from './httpClient';
import { addReviewMock } from '@/services/mock/catalog.mock';

export const reviewsApi = {
  async addReview(mediaId: string, payload: CreateReviewPayload): Promise<ReviewItem> {
    if (env.useMockApi) {
      return addReviewMock(mediaId, payload);
    }
    return httpRequest<ReviewItem>(`/media/${mediaId}/reviews`, {
      method: 'POST',
      body: payload,
    });
  },
};
