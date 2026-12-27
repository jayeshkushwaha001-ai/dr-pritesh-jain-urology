import treatmentsData from './cms/treatments.json';

export interface TreatmentFaq {
  question: string;
  answer: string;
}

export interface TreatmentPage {
  slug: string;
  index: string;
  shortTitle: string;
  title: string;
  image?: string;
  seoTitle: string;
  seoDescription: string;
  tags: string;
  symptomTeaser: string;
  lead: string;
  overview: string[];
  whenToConsult: string[];
  procedures: {
    name: string;
    detail: string;
  }[];
  approachNote: string;
  faqs: TreatmentFaq[];
}

export const treatments: TreatmentPage[] = treatmentsData.treatments as TreatmentPage[];