export interface PracticeArea {
  name: string;
  description: string;
}
export interface FaqItem {
  question: string;
  answer: string;
}
export interface Office {
  name: string;
  lawyer: string;
  registration: string;
  location: string;
  audience: string;
  whatsapp: string;
  whatsappDisplay: string;
  portraitUrl: string;
  areas: PracticeArea[];
  faq: FaqItem[];
}
