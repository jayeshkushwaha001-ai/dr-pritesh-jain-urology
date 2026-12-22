export const doctor = {
  name: 'Dr. Pritesh Jain',
  nameHi: 'डॉ. प्रीतेश जैन',
  role: 'Consultant Urologist & Endourologist',
  credentialsLine: 'MBBS · MS (Surgery) · MCh (Urology) · DNB (GU Surgery)',
  honorsLine: 'All India Gold Medalist', // Exact citation/year Dr. Jain se confirm karna
  rmcNumber: 'RMC 28060',
  practiceName: 'Dr. Pritesh Jain Urology Clinic',
  hospitalName: 'Preksha Hospital and IVF Centre',
  sisterClinic: {
    doctor: 'Dr. Preksha Jain',
    rmc: 'RMC 32402',
    credentials: 'MS (ObGy), Ex-AP Umaid Hospital, Fellow in Infertility & Endoscopy',
    note: 'PCOS Wellness & IVF Centre — located on the same campus',
  },

  // Google listing ke exact details (PIN: 342003 as instructed)
  address: {
    line1: 'Basement, Room No. 2, Plot No. 4, Pal Rd',
    landmark: 'Near Reliance Fresh & Preksha Hospital, Shanker Nagar, Milkman Colony',
    city: 'Jodhpur',
    state: 'Rajasthan',
    pincode: '342003',
    plusCode: '7X5P+HM Jodhpur, Rajasthan',
    full: 'Basement, Room No. 2, Plot No. 4, Pal Rd, near Reliance Fresh, Near Preksha Hospital, Shanker Nagar, Milkman Colony, Jodhpur, Rajasthan 342003',
    mapsQueryUrl:
      'https://www.google.com/maps/search/?api=1&query=Dr.+Pritesh+Jain+Urologist+Preksha+Hospital+Pal+Road+Jodhpur+342003',
    mapsEmbedUrl:
      'https://maps.google.com/maps?q=Preksha%20Hospital%20Plot%20No%204%20Pal%20Road%20Shanker%20Nagar%20Jodhpur%20342003&t=&z=16&ie=UTF8&iwloc=&output=embed',
    geo: {
      lat: 26.265, // Live launch pe GBP pin se exact coordinates verify kar lena
      lng: 72.990,
    },
  },

  contact: {
    phoneDisplay: '088242 64532',
    phoneHref: 'tel:+918824264532',
    whatsappNumber: '918824264532',
    email: '', // Confirm karne ke baad daalna
  },

  hours: {
    summary: 'Mon–Sat · 9:00 AM – 3:00 PM & 5:00 PM – 7:30 PM · Sun: 9:00 AM – 3:00 PM',
    morning: '9:00 AM – 3:00 PM',
    evening: '5:00 PM – 7:30 PM',
    closed: 'Sunday: 9:00 AM – 3:00 PM (Morning OPD only)',
    schemaSpecs: [
      { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '09:00', closes: '15:00' },
      { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '17:00', closes: '19:30' },
    ],
  },

  // Phase 2 ke liye ready — abhi demo me WhatsApp workflow active
  onlineConsult: {
    feePlaceholder: 'Fee confirmed on WhatsApp',
    upiId: '', // Phase 2: e.g. clinic@upi
    preferredWindow: 'Evening teleconsultation slots (by prior appointment)',
  },

  socials: {
    youtube: 'https://www.youtube.com/@drpriteshjain',
    youtubeHandle: '@drpriteshjain',
    instagram: 'https://www.instagram.com/uroandgyne/',
    instagramHandle: '@uroandgyne',
    googleReviewsUrl:
      'https://www.google.com/maps/search/?api=1&query=Dr.+Pritesh+Jain+Urologist+Jodhpur+reviews',
  },

  // Verified image slots (public/images/ me WebP dalte hi auto display hongi)
images: {
    heroPortrait: '/images/dr-pritesh-jain-urologist-jodhpur.webp',
    consultScene: '/images/dr-pritesh-jain-urologist-jodhpur.webp', 
    surgicalDetail: '/images/surgical-editorial.webp',
    ogImage: '/images/dr-pritesh-jain-urologist-jodhpur.webp',
  },

  // Strictly verified metrics (no invented claims!)
  metrics: [
    { value: '4.9 / 5', label: '270 Google Reviews' },
    { value: '5.38M+', label: 'YouTube Education Views' },
    { value: '23', label: 'Indexed Research Papers' },
    { value: '1,000+', label: 'Cystoscopy & Stent Procedures' },
  ],

  /*
   * TODO — Dr. Pritesh Jain se confirm hone ke baad hi uncomment/update karo:
   * verifiedTotalsDraft: {
   *   yearsClinicalExperience: '16+ Years', // 2010 internship se 2026 tak valid
   *   stoneSurgeriesTotal: '',
   *   prostateSurgeriesTotal: '',
   *   urethroplastyTotal: '',
   * }
   */

  ratings: {
    googleScore: '4.9',
    googleCount: '270',
    justdialScore: '4.8',
    justdialCount: '264',
    youtubeSubscribers: '6.83K',
    youtubeVideos: '225',
    youtubeViews: '5,388,177',
    instagramFollowers: '3,078',
    instagramPosts: '246',
    lgbtqFriendly: true,
  },

  reviewTopics: [
    { topic: 'Kidney stone treatment', count: 20 },
    { topic: "Doctor's behaviour", count: 9 },
    { topic: 'Stone surgery', count: 6 },
    { topic: 'Supportive staff', count: 5 },
    { topic: 'Prostate surgery', count: 3 },
    { topic: 'Kidney problem treatment', count: 3 },
    { topic: 'Laparoscopic surgery', count: 2 },
    { topic: 'Operation explanation', count: 2 },
    { topic: 'Cooperative doctor', count: 2 },
    { topic: 'Smooth procedure', count: 2 },
  ],

  reviews: [
    {
      author: 'Rakesh Singh',
      tag: 'URSL & PCNL Surgery · Preksha Hospital',
      rating: 5,
      date: 'Google Review',
      quote:
        'I had a very good experience at Preksha Hospital with Dr. Pritesh Jain. My father underwent both URSL and PCNL procedures under Dr. Jain’s care, and everything went smoothly and successfully.',
    },
    {
      author: 'Ranu Biyani',
      tag: 'Kidney Stone Care',
      rating: 5,
      date: 'Google Review',
      quote:
        'We had a wonderful experience with Dr. Pritesh Jain. He is an excellent urologist and kidney stone surgeon. He treated my sister with great care and professionalism — explaining everything clearly.',
    },
    {
      author: 'Suresh Rathore',
      tag: 'OPD Consultation',
      rating: 5,
      date: 'Google Review',
      quote:
        'Dr. Pritesh Jain is incredibly kind and attentive. I never felt rushed, and he listened to all my concerns, making me feel completely at ease throughout the treatment.',
    },
    {
      author: 'Verified Patient Feedback',
      tag: 'Patient Experience Summary',
      rating: 5,
      date: 'Google · 270 Reviews',
      quote:
        'Consistently appreciated across Jodhpur for humble behaviour, clear explanation before procedures, smooth recovery coordination, and supportive nursing staff.',
    },
  ],
};

export interface TimelineEntry {
  period: string;
  title: string;
  institution: string;
  detail: string;
  type: 'practice' | 'education' | 'recognition';
}

export const careerTimeline: TimelineEntry[] = [
  {
    period: 'Current Practice',
    title: 'Consultant Urologist',
    institution: 'Preksha Hospital & IVF Centre, Jodhpur',
    detail: 'Dedicated OPD, endourology, kidney stone management, prostate care, and surgical follow-ups on Pal Road.',
    type: 'practice',
  },
  {
    period: 'Distinction',
    title: 'DNB — Genitourinary Surgery & All India Gold Medalist',
    institution: 'National Board of Examinations',
    detail: 'Super-specialty board qualification in genitourinary surgery alongside national academic distinction.',
    type: 'recognition',
  },
  {
    period: 'Joined Oct 2018',
    title: 'Senior Resident — Urology',
    institution: 'All India Institute of Medical Sciences (AIIMS), Jodhpur',
    detail: 'General urology, uro-oncology, female urology, infertility & neuro-urology OPDs; laparoscopic & robot-assisted surgical exposure.',
    type: 'practice',
  },
  {
    period: '2015 — 2018',
    title: 'MCh (Urology) & Senior Resident',
    institution: 'IPGMER, Kolkata (WBUHS)',
    detail: 'Second highest marks (71%) in MCh Urology final exam 2018. Dissertation on HPV infection and chronic prostatitis symptoms.',
    type: 'education',
  },
  {
    period: 'Post-MS Tenure',
    title: 'Senior Resident — General Surgery',
    institution: 'JLN Medical College, Ajmer',
    detail: 'Managed general surgery OPD, emergency operative duties, and undergraduate & postgraduate surgical teaching.',
    type: 'practice',
  },
  {
    period: '2011 — 2014',
    title: 'MS — General Surgery',
    institution: 'JLN Medical College, Ajmer, Rajasthan',
    detail: 'Core surgical training across elective, trauma, and emergency operative disciplines.',
    type: 'education',
  },
  {
    period: '2004 — 2009',
    title: 'MBBS',
    institution: 'Dr. SN Medical College, Jodhpur, Rajasthan',
    detail: 'Completed foundational medical education and 1-year rotatory internship (March 2009 – March 2010).',
    type: 'education',
  },
];

export interface VideoItem {
  id: string;
  title: string;
  titleHi?: string;
  category: 'Kidney Stone' | 'Prostate & Urine' | 'Surgery & Stents' | 'Urethra & Men';
  duration: string;
  platform: 'YouTube' | 'YouTube Short' | 'Instagram Reel';
  url: string; // Full YouTube link / Shorts link / exact Instagram Reel link yahan paste karo
  isShort?: boolean; // Vertical 9:16 video ke liye true rakho (Shorts URL pe auto-detect bhi hota hai)
  summary: string;
  thumb: string; // Khaali '' chhodoge toh YouTube se real thumbnail auto aa jayega
}

export const videos: VideoItem[] = [
  {
    id: 'laser-vs-pneumatic',
    title: 'Laser vs Pneumatic Lithotripsy: Choosing the Right Kidney Stone Procedure',
    titleHi: 'Laser vs Pneumatic: गुर्दे की पथरी का सही इलाज',
    category: 'Kidney Stone',
    duration: '04:12',
    platform: 'YouTube Short',
    url: 'https://www.youtube.com/shorts/KnB1QMZl_Ec', // TODO: exact YouTube video URL paste karo
    summary: 'How laser energy compares with pneumatic breaking for stone size, location, and patient recovery comfort.',
    thumb: '',
  },
  {
    id: 'dj-stent-pain',
    title: 'Does DJ Stent Removal Hurt? What Patients Actually Feel',
    titleHi: 'डी जे स्टेंट निकालने में कितना दर्द होता है?',
    category: 'Surgery & Stents',
    duration: '02:45',
    platform: 'Instagram Reel',
    url: 'https://www.instagram.com/p/DWv_yW3E6Ug/', // TODO: exact Reel URL ya same video ka YouTube Shorts URL paste karo
    isShort: true,
    summary: 'Clearing fear around DJ stent removal — local anaesthetic gel, duration of the OPD step, and post-removal care.',
    thumb: '/images/reel-dj-stent.jpg',
  },
  {
    id: 'night-urination',
    title: 'Why Do You Wake Up Repeatedly at Night to Urinate (Nocturia)?',
    titleHi: 'रात में बार-बार पेशाब क्यों आता है?',
    category: 'Prostate & Urine',
    duration: '03:20',
    platform: 'Instagram Reel',
    url: 'https://www.instagram.com/p/DeHVYqQzNIH/', // TODO: exact Reel URL paste karo
    isShort: true,
    summary: 'Separating prostate enlargement (BPH), bladder sensitivity, diabetes, and evening fluid habits.',
    thumb: '/images/reel-night-urination.jpg',
  },
  {
    id: 'long-term-symptoms-tumor',
    title: 'Seven Years of Urinary Symptoms — When to Rule Out Serious Causes',
    titleHi: '7 साल से पेशाब में तकलीफ: जांच कब ज़रूरी है?',
    category: 'Prostate & Urine',
    duration: '03:05',
    platform: 'YouTube Short',
    url: 'https://www.youtube.com/shorts/QevwgTHAdvE', // TODO: exact Reel URL paste karo
    isShort: true,
    summary: 'Why persistent pain, weak flow, or blood in urine should never be ignored for years without specialist evaluation.',
    thumb: '',
  },
  {
    id: 'urethral-stricture',
    title: 'Understanding Urethral Stricture: Diagnosis & Long-Term Relief',
    category: 'Urethra & Men',
    duration: '0:50',
    platform: 'YouTube Short',
    url: 'https://www.youtube.com/shorts/tmqlYdYRSSk', // TODO: exact YouTube video URL paste karo
    summary: 'Why repeated dilation may only give temporary relief and when RGU/MCU imaging guides permanent urethroplasty.',
    thumb: '',
  },
  {
    id: 'advanced-laser-stones',
    title: 'Breaking Complex Stones with Modern Laser Technology',
    category: 'Kidney Stone',
    duration: '02:58',
    platform: 'Instagram Reel',
    url: '', // TODO: exact YouTube Shorts/video URL paste karo
    isShort: true,
    summary: 'A calm walkthrough of minimally invasive endoscopic stone dusting and fragmentation.',
    thumb: '/images/reel-advanced-laser-stones.jpg',
  },
];