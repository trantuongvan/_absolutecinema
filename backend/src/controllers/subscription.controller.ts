import type { SubscribePayload } from '../../../shared/types/subscription';
import type { HttpRequest, HttpResponse } from '../middlewares/auth.middleware';
import { subscriptionService } from '../services/subscription.service';

export class SubscriptionController {
  async getPlans(_req: HttpRequest, res: HttpResponse): Promise<void> {
    const data = await subscriptionService.getPlans();
    res.status(200).json({ success: true, data });
  }

  async getComparison(_req: HttpRequest, res: HttpResponse): Promise<void> {
    const data = await subscriptionService.getComparison();
    res.status(200).json({ success: true, data });
  }

  async checkout(req: HttpRequest, res: HttpResponse): Promise<void> {
    const data = await subscriptionService.checkout(req.body as SubscribePayload);
    res.status(201).json({ success: true, data });
  }
}

export const subscriptionController = new SubscriptionController();
