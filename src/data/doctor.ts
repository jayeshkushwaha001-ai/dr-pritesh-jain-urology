export const doctor = {
  name: 'Dr. Pritesh Jain',
  nameHi: 'डॉ. प्रीतेश जैन',
  role: 'Consultant Urologist & Endourologist',
  credentialsLine: 'MBBS · MS (Surgery) · MCh (Urology) · DNB (GU Surgery)',
  honorsLine: 'All India Gold Medallist',
  rmcNumber: 'RMC 28060',
  practiceName: 'Dr. Pritesh Jain Urology Clinic',
  hospitalName: 'Preksha Hospital and IVF Centre',
  sisterClinic: {
    doctor: 'Dr. Preksha Jain',
    rmc: 'RMC 32402',
    credentials: 'MS (ObGy), Ex-AP Umaid Hospital, Fellow in Infertility & Endoscopy',
    note: 'PCOS Wellness & IVF Centre',
  },

  fees: {
    clinic: 500,
    clinicDisplay: '₹500',
    video: 700,
    videoDisplay: '₹700',
  },

  djStentGuide: {
    title: 'DJ Stent Care Guide',
    titleHi: 'डीजे स्टेंट देखभाल गाइड (PDF)',
    price: 199,
    priceDisplay: '₹199',
    deliveryNote: 'Delivered manually on WhatsApp after checking your UPI payment screenshot.',
    whatsappOrderUrl:
      'https://wa.me/918824264532?text=' +
      encodeURIComponent(
        'Hello Dr. Pritesh Jain Clinic, I would like to purchase the DJ Stent Care Guide PDF (₹199). Please share the UPI payment details so I can send the screenshot.'
      ),
  },

  address: {
    line1: 'Basement, Room No. 2, Plot No. 4, Pal Rd',
    landmark: 'Near Reliance Fresh & Preksha Hospital, Shankar Nagar, Milkman Colony',
    city: 'Jodhpur',
    state: 'Rajasthan',
    pincode: '342003',
    plusCode: '7X5P+HM Jodhpur, Rajasthan',
    full: 'Basement, Room No. 2, Plot No. 4, Pal Rd, near Reliance Fresh, Near Preksha Hospital, Shankar Nagar, Milkman Colony, Jodhpur, Rajasthan 342003',
    mapsQueryUrl:
      'https://www.google.com/maps/search/?api=1&query=Dr.+Pritesh+Jain+Urologist+Preksha+Hospital+Pal+Road+Jodhpur+342003',
    mapsEmbedUrl:
      'https://maps.google.com/maps?q=Preksha%20Hospital%20Plot%20No%204%20Pal%20Road%20Shankar%20Nagar%20Jodhpur%20342003&t=&z=16&ie=UTF8&iwloc=&output=embed',
    geo: {
      lat: 26.265,
      lng: 72.99,
    },
  },

  contact: {
    phoneDisplay: '088242 64532',
    phoneHref: 'tel:+918824264532',
    whatsappNumber: '918824264532',
    whatsappBookingUrl:
      'https://wa.me/918824264532?text=Hello%20Dr.%20Pritesh%20Jain%20Clinic%2C%20I%20would%20like%20to%20book%20an%20appointment.',
    email: '',
  },

  hours: {
    summary: 'Mon–Sat: 9:00 AM – 3:00 PM & 5:00 PM – 7:30 PM · Sun: 9:00 AM – 3:00 PM',
    morning: 'Mon–Sat: 9:00 AM – 3:00 PM',
    evening: 'Mon–Sat: 5:00 PM – 7:30 PM',
    closed: 'Sun: 9:00 AM – 3:00 PM (Morning only)',
    schemaSpecs: [
      {
        days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '09:00',
        closes: '15:00',
      },
      {
        days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '17:00',
        closes: '19:30',
      },
    ],
  },

  onlineConsult: {
    feePlaceholder: '₹700 (Online Video Consultation)',
    upiId: '',
    preferredWindow: 'Evening teleconsultation slots (by prior appointment)',
  },

  socials: {
    youtube: 'https://www.youtube.com/@drpriteshjain',
    youtubeHandle: '@drpriteshjain',
    instagram: 'https://www.instagram.com/uroandgyne/',
    instagramHandle: '@uroandgyne',
    googleReviewsUrl: 'https://share.google/QO6g45tXqlBnDJjOa',
  },

  images: {
    heroPortrait: '/images/dr-pritesh-jain-urologist-jodhpur.webp',
    consultScene: '/images/dr-pritesh-jain-urologist-jodhpur.webp',
    surgicalDetail: '/images/treatment-laparoscopy.webp',
    otPreksha: '/images/ot-preksha-hospital.webp',
    ogImage: '/images/dr-pritesh-jain-urologist-jodhpur.webp',
  },

  metrics: [
    { value: '4.9 / 5', label: '270 Google Reviews' },
    { value: '5.38M+', label: 'YouTube Education Views' },
    { value: '23', label: 'Indexed Research Papers' },
    { value: '₹500 / ₹700', label: 'Clinic OPD / Video Consult Fee' },
  ],

  ratings: {
    googleScore: '4.9',
    googleCount: '270',
    justdialLabel: 'JustDial',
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
  ],

  reviewSummary: {
    label: 'Patient Feedback Summary · Google (4.9/5, 270 reviews) & JustDial (4.8/5, 264 reviews)',
    text: 'Consistently appreciated across Jodhpur for humble behaviour, clear explanation before procedures, smooth recovery coordination, and supportive nursing staff.',
  },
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
    title: 'DNB — Genitourinary Surgery',
    institution: 'National Board of Examinations',
    detail: 'Super-specialty board qualification in genitourinary surgery with All India Gold Medal academic distinction.',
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
  url: string;
  isShort?: boolean;
  summary: string;
  thumb: string;
}

export const videos: VideoItem[] = [
  {
    id: 'laser-vs-pneumatic',
    title: 'Laser vs Pneumatic Lithotripsy: Choosing the Right Kidney Stone Procedure',
    titleHi: 'लेज़र बनाम न्यूमेटिक: गुर्दे की पथरी का सही इलाज',
    category: 'Kidney Stone',
    duration: '00:59',
    platform: 'YouTube Short',
    url: 'https://www.youtube.com/shorts/KnB1QMZl_Ec',
    isShort: true,
    summary: 'How laser energy compares with pneumatic breaking for hard kidney stones — and why medicines alone cannot dissolve them.',
    thumb: '',
  },
  {
    id: 'dj-stent-removal',
    title: 'DJ Stent Removal: Full Procedure & Does It Hurt?',
    titleHi: 'डीजे स्टेंट हटाने की पूरी प्रक्रिया: दर्द होता है या नहीं?',
    category: 'Surgery & Stents',
    duration: '01:21',
    platform: 'YouTube Short',
    url: 'https://www.youtube.com/shorts/FH81fgNurRM',
    isShort: true,
    summary: 'Step-by-step look at gentle OPD DJ stent removal using lignocaine gel and a fine cystoscope — clearing anxiety around pain and duration.',
    thumb: '',
  },
  {
    id: 'turp-precautions',
    title: '5 Essential Precautions After TURP (Prostate Surgery)',
    titleHi: 'TURP के बाद घर पर 5 ज़रूरी सावधानियाँ',
    category: 'Prostate & Urine',
    duration: '00:56',
    platform: 'YouTube Short',
    url: 'https://www.youtube.com/shorts/WDFyzUR4QOk',
    isShort: true,
    summary: 'When mild blood in urine is normal (10–15 days), avoiding straining and constipation, hydration, and resuming sexual activity after 4–6 weeks.',
    thumb: '',
  },
  {
    id: 'long-term-symptoms-tumor',
    title: 'Seven Years of Urinary Symptoms — When to Rule Out Serious Causes',
    titleHi: '7 साल से पेशाब में तकलीफ़: जाँच कब ज़रूरी है?',
    category: 'Prostate & Urine',
    duration: '01:01',
    platform: 'YouTube Short',
    url: 'https://www.youtube.com/shorts/QevwgTHAdvE',
    isShort: true,
    summary: 'Why proper evaluation and cystoscopy before stone surgery matter — so serious bladder tumours are never missed early.',
    thumb: '',
  },
  {
    id: 'urethral-stricture',
    title: 'Understanding Urethral Stricture: Laser OIU & Long-Term Relief',
    titleHi: 'यूरेथ्रल स्ट्रक्चर का लेज़र इलाज',
    category: 'Urethra & Men',
    duration: '00:51',
    platform: 'YouTube Short',
    url: 'https://www.youtube.com/shorts/tmqlYdYRSSk',
    isShort: true,
    summary: 'Endoscopic view of how laser optical internal urethrotomy (OIU) carefully opens a narrowed urinary passage.',
    thumb: '',
  },
  {
    id: 'night-urination',
    title: 'Why Do You Wake Up Repeatedly at Night to Urinate (Nocturia)?',
    titleHi: 'रात में बार-बार पेशाब क्यों आता है?',
    category: 'Prostate & Urine',
    duration: '03:20',
    platform: 'Instagram Reel',
    url: 'https://www.instagram.com/p/DeHVYqQzNIH/',
    isShort: true,
    summary: 'Separating prostate enlargement (BPH), bladder sensitivity, diabetes, and evening fluid habits.',
    thumb: '/images/reel-night-urination.jpg',
  },
];