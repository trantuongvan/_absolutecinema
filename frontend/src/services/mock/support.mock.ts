import type {
  DeviceFeature,
  FaqItem,
  SupportTicketPayload,
  SupportTicketResponse,
} from '@shared/types';

export const DEVICES_LIST: DeviceFeature[] = [
  {
    id: 'dev-smartphones',
    title: 'Smartphones',
    description:
      'AbsoluteCinema is optimized for both Android and iOS smartphones. Download our app from the Google Play Store or the Apple App Store',
    iconPath: '/assets/figma/icons/00037.svg',
  },
  {
    id: 'dev-tablet',
    title: 'Tablet',
    description:
      'AbsoluteCinema is optimized for both Android and iOS tablets. Download our app from the Google Play Store or the Apple App Store',
    iconPath: '/assets/figma/icons/c8781.svg',
  },
  {
    id: 'dev-smart-tv',
    title: 'Smart TV',
    description:
      'AbsoluteCinema is optimized for Android TV, Apple TV, Samsung, and LG Smart TVs. Enjoy 4K HDR streaming right from your living room',
    iconPath: '/assets/figma/icons/4f3ef.svg',
  },
  {
    id: 'dev-laptops',
    title: 'Laptops',
    description:
      'AbsoluteCinema works seamlessly across modern web browsers on Windows, macOS, and Linux, or via our dedicated desktop experience',
    iconPath: '/assets/figma/icons/cad8f.svg',
  },
  {
    id: 'dev-consoles',
    title: 'Gaming Consoles',
    description:
      'AbsoluteCinema is available for PlayStation and Xbox consoles. Download our app from the console store and start streaming instantly',
    iconPath: '/assets/figma/icons/96aaf.svg',
  },
  {
    id: 'dev-vr',
    title: 'VR Headsets',
    description:
      'AbsoluteCinema brings immersive virtual theater rooms to supported VR headsets so you can enjoy blockbusters on a giant screen anywhere',
    iconPath: '/assets/figma/icons/fecb6.svg',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-01',
    number: '01',
    question: 'What is AbsoluteCinema?',
    answer:
      'AbsoluteCinema is a streaming service that allows you to watch movies and shows on demand.',
  },
  {
    id: 'faq-02',
    number: '02',
    question: 'How much does AbsoluteCinema cost?',
    answer:
      'AbsoluteCinema offers three flexible plans starting at $9.99/month for Basic, $12.99/month for Standard, and $14.99/month for Premium.',
  },
  {
    id: 'faq-03',
    number: '03',
    question: 'What content is available on AbsoluteCinema?',
    answer:
      'We provide a vast catalog of blockbuster movies, critically acclaimed series, documentaries, regional cinema, and exclusive originals.',
  },
  {
    id: 'faq-04',
    number: '04',
    question: 'How can I watch AbsoluteCinema?',
    answer:
      'You can stream AbsoluteCinema on smartphones, tablets, Smart TVs, laptops, gaming consoles, and VR headsets anywhere with an internet connection.',
  },
  {
    id: 'faq-05',
    number: '05',
    question: 'How do I sign up for AbsoluteCinema?',
    answer:
      'Visit our Subscriptions page, pick a plan that fits your needs, and start your 7-day free trial in under a minute.',
  },
  {
    id: 'faq-06',
    number: '06',
    question: 'What is the AbsoluteCinema free trial?',
    answer:
      'Every new subscription includes a 7-day free trial with full access to your selected plan’s movies, shows, and streaming quality—cancel anytime.',
  },
  {
    id: 'faq-07',
    number: '07',
    question: 'How do I contact AbsoluteCinema customer support?',
    answer:
      'Use our Support contact form on the Support page or reach out to our 24/7 support team and we will respond promptly.',
  },
  {
    id: 'faq-08',
    number: '08',
    question: 'What are the AbsoluteCinema payment methods?',
    answer:
      'We accept all major credit and debit cards, digital wallets, and regional online payment methods.',
  },
];

export const SUPPORT_MOSAIC_IMAGES: string[] = [
  '/assets/figma/images/a1ee8.png',
  '/assets/figma/images/1352a.png',
  '/assets/figma/images/61606.png',
  '/assets/figma/images/918b2.png',
  '/assets/figma/images/17fa2.png',
  '/assets/figma/images/28202.png',
  '/assets/figma/images/74beb.png',
  '/assets/figma/images/73c30.png',
  '/assets/figma/images/96b82.png',
  '/assets/figma/images/2d2e9.png',
  '/assets/figma/images/8d55b.png',
  '/assets/figma/images/e1016.png',
  '/assets/figma/images/3305c.png',
  '/assets/figma/images/2357b.png',
  '/assets/figma/images/fb0a2.png',
  '/assets/figma/images/2bacf.png',
];

export interface CountryOption {
  code: string;
  dial: string;
  name: string;
  flagLabel: string;
}

export const COUNTRY_DIAL_OPTIONS: CountryOption[] = [
  { code: 'IN', dial: '+91', name: 'India', flagLabel: '🇮🇳' },
  { code: 'VN', dial: '+84', name: 'Vietnam', flagLabel: '🇻🇳' },
  { code: 'US', dial: '+1', name: 'United States', flagLabel: '🇺🇸' },
  { code: 'GB', dial: '+44', name: 'United Kingdom', flagLabel: '🇬🇧' },
  { code: 'JP', dial: '+81', name: 'Japan', flagLabel: '🇯🇵' },
  { code: 'KR', dial: '+82', name: 'South Korea', flagLabel: '🇰🇷' },
];

export async function getFaqsMock(): Promise<FaqItem[]> {
  return FAQ_ITEMS;
}

export async function getDevicesMock(): Promise<DeviceFeature[]> {
  return DEVICES_LIST;
}

export async function getSupportMosaicMock(): Promise<string[]> {
  return SUPPORT_MOSAIC_IMAGES;
}

export async function submitSupportTicketMock(
  payload: SupportTicketPayload,
): Promise<SupportTicketResponse> {
  return {
    ticketId: `TKT-${Math.floor(100000 + Math.random() * 900000)}`,
    status: 'received',
    createdAt: new Date().toISOString(),
    message: `Thank you ${payload.firstName}! Our AbsoluteCinema support team has received your message and will reply to ${payload.email}.`,
  };
}
