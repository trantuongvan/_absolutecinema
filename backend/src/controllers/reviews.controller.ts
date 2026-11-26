import type { CreateReviewPayload } from '../../../shared/types/media';
import type { HttpRequest, HttpResponse } from '../middlewares/auth.middleware';
import { reviewsService } from '../services/reviews.service';

export class ReviewsController {
  async create(req: HttpRequest, res: HttpResponse): Promise<void> {
    const data = await reviewsService.createReview(
      req.params.id,
      req.body as CreateReviewPayload,
    );
    res.status(201).json({ success: true, data });
  }
}

export const reviewsController = new ReviewsController();
