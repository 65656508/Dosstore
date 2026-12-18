export type Language = 'kk' | 'ru';

export interface FAQItem {
  id: string;
  questionKk: string;
  questionRu: string;
  answerKk: string;
  answerRu: string;
  category: string;
}

export interface Review {
  id: string;
  author: string;
  dateKk: string;
  dateRu: string;
  commentKk: string;
  commentRu: string;
  score: string; // e.g. "4.9 / 5.0"
  productBoughtKk: string;
  productBoughtRu: string;
  isVerified2Gis: boolean;
  avatarLetter: string;
}

export interface CategoryItem {
  id: string;
  titleKk: string;
  titleRu: string;
  descKk: string;
  descRu: string;
  iconType: 'sneakers' | 'classic' | 'boots' | 'casual' | 'accessories';
  badgeKk: string;
  badgeRu: string;
  instagramUrl: string;
  imageSeed: string;
}

export interface StoreInfo {
  name: string;
  cityKk: string;
  cityRu: string;
  addressKk: string;
  addressRu: string;
  coords: [number, number];
  workingHoursKk: string;
  workingHoursRu: string;
  phone: string;
  formattedPhone: string;
  whatsappNumber: string;
  whatsappCatalogUrl: string;
  instagramUrl: string;
  gisUrl: string;
  googleMapsUrl: string;
}
