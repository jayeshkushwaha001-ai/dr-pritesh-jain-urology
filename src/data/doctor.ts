import doctorData from './cms/doctor.json';
import reviewsData from './cms/reviews.json';
import careerData from './cms/career.json';
import videosData from './cms/videos.json';

const phoneDigits = String(doctorData.contact.phoneDisplay ?? '').replace(/\D/g, '');
const phoneHrefDigits =
  phoneDigits.length === 11 && phoneDigits.startsWith('0')
    ? `91${phoneDigits.slice(1)}`
    : phoneDigits.length === 10
      ? `91${phoneDigits}`
      : phoneDigits;

const rawWaDigits = String(doctorData.contact.whatsappNumber ?? '').replace(/\D/g, '');
const waDigits = rawWaDigits.length === 10 ? `91${rawWaDigits}` : rawWaDigits;

const clinicDisplay = `₹${doctorData.fees.clinic}`;
const videoDisplay = `₹${doctorData.fees.video}`;
const stentPriceDisplay = `₹${doctorData.djStentGuide.price}`;

export const doctor = {
  ...doctorData,
  fees: {
    ...doctorData.fees,
    clinicDisplay,
    videoDisplay,
  },
  djStentGuide: {
    ...doctorData.djStentGuide,
    priceDisplay: stentPriceDisplay,
    whatsappOrderUrl:
      `https://wa.me/${waDigits}?text=` +
      encodeURIComponent(
        `Hello ${doctorData.name} Clinic, I would like to purchase the ${doctorData.djStentGuide.title} PDF (${stentPriceDisplay}). Please share the UPI payment details so I can send the screenshot.`
      ),
  },
  contact: {
    ...doctorData.contact,
    phoneHref: `tel:+${phoneHrefDigits}`,
    whatsappNumber: waDigits,
    whatsappBookingUrl:
      `https://wa.me/${waDigits}?text=` +
      encodeURIComponent(
        `Hello ${doctorData.name} Clinic, I would like to book an appointment.`
      ),
  },
  onlineConsult: {
    ...doctorData.onlineConsult,
    feePlaceholder: `${videoDisplay} (Online Video Consultation)`,
  },
  reviewTopics: reviewsData.reviewTopics,
  reviews: reviewsData.reviews,
  reviewSummary: reviewsData.reviewSummary,
};

export interface TimelineEntry {
  period: string;
  title: string;
  institution: string;
  detail: string;
  type: 'practice' | 'education' | 'recognition';
}

export const careerTimeline: TimelineEntry[] = careerData.timeline as TimelineEntry[];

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

export const videos: VideoItem[] = videosData.videos.map((v, index) => ({
  ...v,
  id: v.id || `video-${index + 1}`,
  thumb: v.thumb ?? '',
})) as VideoItem[];