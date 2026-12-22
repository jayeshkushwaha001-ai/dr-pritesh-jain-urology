# Dr. Pritesh Jain — Urology Clinic Website

A fast, SEO-oriented multi-page static website built for **Dr. Pritesh Jain** (MBBS, MS, MCh Urology, DNB · RMC 28060), Consultant Urologist at Preksha Hospital, Pal Road, Jodhpur.

## Key Features

- **12 Static SEO Pages:** Dedicated treatment guides, doctor profile, research publications, online consultation workflow, video hub, and contact page.
- **Structured Data & Technical SEO:** Self-referencing canonical tags, auto-generated `sitemap-index.xml`, `robots.txt`, and JSON-LD schema (`Physician`, `MedicalClinic`, `FAQPage`, and `BreadcrumbList`).
- **Appointment Booking Drawer:** Slide-over booking panel supporting In-Clinic OPD (Mon–Sun) and Video Consultation requests routed directly via pre-filled WhatsApp messages.
- **Patient Education Video Hub:** On-demand lightweight YouTube lightbox player supporting standard `16:9` videos and `9:16` Shorts without slowing down initial page load, paired with Instagram Reel links.
- **Responsive Design:** Custom editorial layout with compressed WebP clinic and portrait media and crisp SVG platform badges.

## Pages Included

- `/` — Home
- `/dr-pritesh-jain/` — Credentials & career timeline
- `/kidney-stone-treatment-jodhpur/` — Kidney stone treatment guide
- `/prostate-treatment-jodhpur/` — Prostate care guide
- `/urethral-stricture-reconstructive-urology/` — Stricture & reconstructive urology
- `/laparoscopic-uro-oncology-jodhpur/` — Laparoscopic & uro-oncology care
- `/andrology-male-infertility/` — Andrology & male infertility
- `/female-urology-diagnostics/` — Female urology & diagnostics
- `/research-publications/` — Peer-reviewed publications & honors
- `/videos/` — Educational video archive
- `/online-consultation/` — Teleconsultation details
- `/contact/` — Clinic location, map & OPD timings

## Tech Stack

- **Framework:** Astro (static output)
- **Styling:** Tailwind CSS
- **SEO:** `@astrojs/sitemap` & JSON-LD structured data
- **Deployment:** Vercel

## Local Development

```bash
npm install
npm run dev      # Local server at http://localhost:4321
npm run build    # Production build to ./dist/
npm run preview  # Preview production build locally