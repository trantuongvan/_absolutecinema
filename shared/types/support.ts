export interface FaqItem {
  id: string;
  number: string;
  question: string;
  answer: string;
}

export interface DeviceFeature {
  id: string;
  title: string;
  description: string;
  iconPath: string;
}

export interface SupportTicketPayload {
  firstName: string;
  lastName: string;
  email: string;
  countryCode: string;
  phoneNumber: string;
  message: string;
  acceptedPolicy: boolean;
}

export interface SupportTicketResponse {
  ticketId: string;
  status: 'received';
  createdAt: string;
  message: string;
}
