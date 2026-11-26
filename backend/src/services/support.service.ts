import type {
  FaqItem,
  SupportTicketPayload,
  SupportTicketResponse,
} from '../../../shared/types/support';

export class SupportService {
  async getFaqs(): Promise<FaqItem[]> {
    throw new Error('Not implemented in Phase 2 scaffold');
  }

  async submitTicket(payload: SupportTicketPayload): Promise<SupportTicketResponse> {
    return {
      ticketId: `tkt_${Date.now()}`,
      status: 'received',
      createdAt: new Date().toISOString(),
      message: `Ticket received for ${payload.email}`,
    };
  }
}

export const supportService = new SupportService();
