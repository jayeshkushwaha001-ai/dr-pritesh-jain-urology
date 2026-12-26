import publicationsData from './cms/publications.json';

export interface Publication {
  id: number;
  authors: string;
  title: string;
  journal: string;
  year: string;
  category:
    | 'Laparoscopy & Stones'
    | 'Female & Obs-Gyne'
    | 'Oncology & Rare Cases'
    | 'Transplant & Reconstruction';
  featured?: boolean;
}

export const publications: Publication[] = publicationsData.publications.map(
  (pub, index) => ({
    ...pub,
    id: typeof pub.id === 'number' && Number.isFinite(pub.id) ? pub.id : index + 1,
  })
) as Publication[];

export const awards = publicationsData.awards;
export const presentations = publicationsData.presentations;