import type { SupportTicketPayload } from '../../../shared/types/support';
import type { HttpRequest, HttpResponse } from '../middlewares/auth.middleware';
import { supportService } from '../services/support.service';

export class SupportController {
  async getFaqs(_req: HttpRequest, res: HttpResponse): Promise<void> {
    const data = await supportService.getFaqs();
    res.status(200).json({ success: true, data });
  }

  async submitTicket(req: HttpRequest, res: HttpResponse): Promise<void> {
    const data = await supportService.submitTicket(req.body as SupportTicketPayload);
    res.status(201).json({ success: true, data });
  }
}

export const supportController = new SupportController();
