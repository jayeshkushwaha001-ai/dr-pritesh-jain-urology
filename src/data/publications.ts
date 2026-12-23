export interface Publication {
  id: number;
  authors: string;
  title: string;
  journal: string;
  year: string;
  category: 'Laparoscopy & Stones' | 'Female & Obs-Gyne' | 'Oncology & Rare Cases' | 'Transplant & Reconstruction';
  featured?: boolean;
}

export const publications: Publication[] = [
  {
    id: 1,
    authors: 'Sarkar D, Gupta S, Maiti K, Jain P, Pal DK',
    title: 'Penile strangulation by different objects and its removal by the modified string method: Management of four cases with review of literature.',
    journal: 'Urol Ann. 2019;11:1–5',
    year: '2019',
    category: 'Oncology & Rare Cases',
  },
  {
    id: 2,
    authors: 'Jain P, Sarkar D, Maiti K, Gupta S, Pal DK',
    title: 'Rare cases of ectopic ureter: analysis from single centre with review of literature.',
    journal: 'Turkish Journal of Urology. 2018 Nov 21:1–6',
    year: '2018',
    category: 'Transplant & Reconstruction',
    featured: true,
  },
  {
    id: 3,
    authors: 'Ghosh B, Jain P, Pal DK',
    title: 'Managing Mid and Lower Ureteral Benign Strictures: The Laparoscopic Way.',
    journal: 'Journal of Laparoendoscopic & Advanced Surgical Techniques. 2017. doi: 10.1089/lap.2017.0256',
    year: '2017',
    category: 'Laparoscopy & Stones',
    featured: true,
  },
  {
    id: 4,
    authors: 'Jain P, Pal DK',
    title: 'Pelvic epidermoid cyst: A rare cause of lower urinary tract symptoms.',
    journal: 'BMJ Case Rep. 2018. doi: 10.1136/bcr-2017-223258',
    year: '2018',
    category: 'Oncology & Rare Cases',
    featured: true,
  },
  {
    id: 5,
    authors: 'Gupta S, Jain P, Pal DK',
    title: 'An unusually long electric wire in a urethra and bladder.',
    journal: 'Int J Adolesc Med Health. 2016. doi: 2016-0071',
    year: '2016',
    category: 'Oncology & Rare Cases',
  },
  {
    id: 6,
    authors: 'Singh A, Porwal R, Jain P',
    title: 'Retroperitoneal Accessory Spleen Presented As Metastatic Suprarenal Tumour — A Diagnostic Dilemma.',
    journal: 'J Clin Diagn Res. 2015 Jun;9(6):PD07–08',
    year: '2015',
    category: 'Oncology & Rare Cases',
  },
  {
    id: 7,
    authors: 'Jain P, Pal DK',
    title: 'Contemporary Management of Urological Complications in Renal Transplant: Analysis from a Single-centre with Review of the Literature.',
    // TODO: Doctor se issue aur page numbers confirm karke yahan complete karo
    journal: 'Indian J Transplant. 2018;12',
    year: '2018',
    category: 'Transplant & Reconstruction',
    featured: true,
  },
  {
    id: 8,
    authors: 'Choudhury S, Jain P, Pal DK',
    title: 'Retrospective analysis of management of uretero vaginal fistula.',
    journal: 'Sch. J. App. Med. Sci. 2017;5(4F):1674–1678',
    year: '2017',
    category: 'Female & Obs-Gyne',
  },
  {
    id: 9,
    authors: 'Choudhury S, Jain P, Pal DK',
    title: 'Role of Urinary Diversion in Optimisation of Patients of Advanced Cervical Cancer with Obstructive Uropathy.',
    journal: 'Sch. J. App. Med. Sci. 2017;5(7C):2679–2684',
    year: '2017',
    category: 'Female & Obs-Gyne',
  },
  {
    id: 10,
    authors: 'Jain P, Somalwar S, Jain P',
    title: 'Neonatal Outcome and Its Correlation with HemoglobinA1c in Gestational Diabetes Mellitus.',
    journal: 'J South Asian Feder Obst Gynae. 2017;9(3):1–5',
    year: '2017',
    category: 'Female & Obs-Gyne',
  },
  {
    id: 11,
    authors: 'Jain P, Pal DK',
    title: 'Transrectal ultrasound guided prostate biopsy: an institutional audit.',
    journal: 'East Zone Journal of Urology. 2017; Vol-1',
    year: '2017',
    category: 'Oncology & Rare Cases',
    featured: true,
  },
  {
    id: 12,
    authors: 'Gupta S, Jain P, Pal DK',
    title: 'Retained Electric Wire in Urinary Bladder as an Aid to Masturbation.',
    journal: 'IJSS Case Reports & Reviews. 2016;3(8):1–3',
    year: '2016',
    category: 'Oncology & Rare Cases',
  },
  {
    id: 13,
    authors: 'Jain P, Bera DK, Pal DK',
    title: 'Giant Fossa Navicularis Calculus with Urethro-Cutaneous Fistula and Renal failure.',
    journal: 'Sch J Med Case Rep. 2016;4(6):462–463',
    year: '2016',
    category: 'Laparoscopy & Stones',
  },
  {
    id: 14,
    authors: 'Gupta S, Jain P, Pal DK',
    title: 'Bilateral Pelvic Kidneys: A Rare Anomaly.',
    journal: 'Journal of Case Reports. 2016;6(3):411–414',
    year: '2016',
    category: 'Transplant & Reconstruction',
  },
  {
    id: 15,
    authors: 'Gupta S, Jain P, Pal DK',
    title: 'Medullary Sponge Kidney with Incomplete Renal Tubular Acidosis: A Poorly Understood Disease.',
    journal: 'Journal of Case Reports. 2016;6(3):459–462',
    year: '2016',
    category: 'Laparoscopy & Stones',
  },
  {
    id: 16,
    authors: 'Choudhury S, Jain P, Pal DK',
    title: 'Ureteric obstruction due to aberrant vessel masquerading as retrocaval ureter.',
    journal: 'Journal of Clinical and Diagnostic Research. 2017',
    year: '2017',
    category: 'Transplant & Reconstruction',
  },
  {
    id: 17,
    authors: 'Sarkar D, Jain P, Pal DK',
    title: 'Bilateral Complete Duplicated Renal System and its Uncommon Presentation in a Young Female.',
    journal: 'ARC Journal of Urology. 2017;2(4):8–11. doi: 10.20431/2456-060X.0204002',
    year: '2017',
    category: 'Female & Obs-Gyne',
  },
  {
    id: 18,
    authors: 'Jain P, Sarkar D, Pal DK',
    title: 'Penile Carcinoma in Young Age Masquerading as Mondor’s Disease.',
    journal: 'Journal of Clinical and Diagnostic Research. 2018 Jan;12(1):PD09–PD10',
    year: '2018',
    category: 'Oncology & Rare Cases',
  },
  {
    id: 19,
    authors: 'Jain P, Somalwar S, Jain P, Dewani D',
    title: 'Association of Risk Factors and Maternal Outcomes in Gestational Diabetes Mellitus.',
    journal: 'Sch. J. App. Med. Sci. 2019',
    year: '2019',
    category: 'Female & Obs-Gyne',
  },
  {
    id: 20,
    authors: 'Gupta S, Jain P, Pal DK',
    title: 'Scrutinisation and management of urological complications attributed to obstetrics and gynaecological surgery.',
    journal: 'J South Asian Feder Obst Gynae. 2019',
    year: '2019',
    category: 'Female & Obs-Gyne',
    featured: true,
  },
  {
    id: 21,
    authors: 'Bhatt M, Pandey H, Jain P, Gupta P',
    title: 'Female urethral diverticulum — a neglected entity.',
    journal: 'Journal of Clinical Urology. 2019',
    year: '2019',
    category: 'Female & Obs-Gyne',
  },
  {
    id: 22,
    authors: 'Jain P, Sarkar D, Pal DK',
    title: 'Multicystic left kidney and contralateral pelvic kidney with ectopic ureter and renal failure in a young male: An extremely rare association.',
    journal: 'Journal of Clinical and Diagnostic Research. 2019 Jan;Vol-1:PD09–PD10',
    year: '2019',
    category: 'Transplant & Reconstruction',
  },
  {
    id: 23,
    // TODO: Confirm full co-authors list from CV if desired
    authors: 'Dr. Pritesh Jain (author list on CV archive)',
    title: 'Priapism in acute spinal cord injury: case report.',
    journal: 'Sch J Med Case Rep. 2019;7(4):306–308',
    year: '2019',
    category: 'Oncology & Rare Cases',
  },
];

export const awards = [
  {
    year: '2018',
    title: 'Second Highest Marks (71%) — MCh Urology Final Examination',
    body: 'West Bengal University of Health Sciences (WBUHS), Kolkata.',
  },
  {
    year: '2018',
    title: 'Organising Committee — “Robotic Surgery: Expanding Horizons”',
    body: 'National workshop organised by AIIMS Jodhpur and the Vattikuti Foundation (November 2018).',
  },
  {
    year: '2017',
    title: 'First Prize — Competitive Essay Writing',
    body: 'East Zone Urology Annual Conference: “Role of Biomarkers in Urology”.',
  },
  {
    year: '2016',
    title: 'First Prize — Competitive Essay Writing',
    body: 'East Zone Urology Annual Conference: “Role of Simulators in Urological Training in India”.',
  },
];

export const presentations = [
  {
    type: 'Podium Presentation',
    event: 'East Zone Urology Conference, Imphal · 2016',
    title: 'Urologic complications following obstetrics and gynaecological surgery: Our experience in a tertiary care hospital.',
    authors: 'Dr. Pritesh Jain, Dr. Bastab Ghosh, Dr. Dilip Kumar Pal',
  },
  {
    type: 'Podium Presentation',
    event: 'East Zone Urology Conference, Imphal · 2016',
    title: 'Laparoscopic management of mid and lower ureteric strictures — Experience at our centre.',
    authors: 'Dr. Pritesh Jain, Dr. Sandeep Gupta, Dr. Dilip Kumar Pal',
  },
  {
    type: 'Poster Presentation',
    event: 'USICON · 2018',
    title: 'Chronic pelvic pain syndrome / Chronic prostatitis: is it related to Human Papillomavirus infection? A case-control study.',
    authors: 'Dr. Pritesh Jain, Dr. Amlan Ghosh, Dr. Dilip Kumar Pal',
  },
];