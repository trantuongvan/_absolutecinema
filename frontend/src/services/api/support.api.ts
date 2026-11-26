import type {
  DeviceFeature,
  FaqItem,
  SupportTicketPayload,
  SupportTicketResponse,
} from '@shared/types';
import { env } from '@/config/env';
import { httpRequest } from './httpClient';
import {
  getDevicesMock,
  getFaqsMock,
  getSupportMosaicMock,
  submitSupportTicketMock,
} from '@/services/mock/support.mock';

export const supportApi = {
  async getFaqs(): Promise<FaqItem[]> {
    if (env.useMockApi) {
      return getFaqsMock();
    }
    return httpRequest<FaqItem[]>('/support/faqs');
  },

  async getDevices(): Promise<DeviceFeature[]> {
    return getDevicesMock();
  },

  async getSupportMosaic(): Promise<string[]> {
    return getSupportMosaicMock();
  },

  async submitTicket(payload: SupportTicketPayload): Promise<SupportTicketResponse> {
    if (env.useMockApi) {
      return submitSupportTicketMock(payload);
    }
    return httpRequest<SupportTicketResponse>('/support/tickets', {
      method: 'POST',
      body: payload,
    });
  },
};
