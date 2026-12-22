export interface TreatmentFaq {
  question: string;
  answer: string;
}

export interface TreatmentPage {
  slug: string;
  index: string;
  shortTitle: string;
  title: string;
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

export const treatments: TreatmentPage[] = [
  {
    slug: 'kidney-stone-treatment-jodhpur',
    index: '01',
    shortTitle: 'Kidney Stone & Laser Care',
    title: 'Kidney Stone & Endourology Care',
    seoTitle: 'Kidney Stone Treatment in Jodhpur | URSL, PCNL & Laser | Dr. Pritesh Jain',
    seoDescription:
      'Evidence-based kidney stone treatment in Jodhpur by MCh Urologist Dr. Pritesh Jain (RMC 28060). URSL, PCNL, Mini-PCNL, RIRS evaluation, DJ stent care & diet prevention.',
    tags: 'URSL · PCNL · RIRS · DJ Stent',
    symptomTeaser: 'Sudden flank pain, nausea, burning urination, or stone seen on ultrasound?',
    lead: 'Not every kidney stone requires surgery. Treatment begins by matching stone size, density, and position on imaging to the least invasive, safest path.',
    overview: [
      'Kidney and ureteric stones are among the most common urological concerns across western Rajasthan due to climate and hydration patterns. Management depends on accurate CT/ultrasound assessment rather than a one-size-fits-all surgical pitch.',
      'Small stones without infection or obstruction often pass with targeted medical expulsive therapy and hydration monitoring. Larger or impacted stones are treated endoscopically through natural urinary passages or tiny keyhole access — avoiding large open incisions wherever feasible.',
    ],
    whenToConsult: [
      'Sharp pain radiating from lower back or side toward the groin',
      'Blood in urine (pink, red, or cola-coloured urine)',
      'Fever or chills alongside urinary pain — urgent medical review required',
      'Stones larger than 6–7 mm or causing kidney swelling (hydronephrosis)',
      'Recurrent kidney stones needing metabolic & dietary prevention advice',
    ],
    procedures: [
      {
        name: 'URSL (Pneumatic / Laser Ureteroscopy)',
        detail: 'Natural-passage endoscopic removal of ureteric stones without any external skin cut.',
      },
      {
        name: 'PCNL (Prone / Supine · Conventional, Mini & Ultra-Mini)',
        detail: 'Keyhole surgical clearance designed for larger or complex kidney stones requiring high stone-free rates.',
      },
      {
        name: 'Flexible Ureteroscopy (RIRS) Evaluation',
        detail: 'Retrograde intrarenal laser fragmentation guidance for selected renal stones based on anatomy and imaging.',
      },
      {
        name: 'PCCL / PUCLT & Bladder Stone Removal',
        detail: 'Endoscopic management of urinary bladder calculi with minimal hospital downtime.',
      },
      {
        name: 'DJ Stent Insertion, Follow-Up & Removal',
        detail: 'Clear timelines and gentle OPD removal counselling so patients never feel anxious about stent care.',
      },
      {
        name: 'Stone Prevention & Hydration Protocol',
        detail: 'Individualised fluid, salt, oxalate, and protein review after stone passage or surgery.',
      },
    ],
    approachNote:
      'Patients visiting Preksha Hospital are shown their scans in plain language — including whether laser, pneumatic, keyhole surgery, or watchful waiting makes the most medical sense.',
    faqs: [
      {
        question: 'Kya har kidney stone me surgery zaroori hoti hai?',
        answer:
          'Nahi. Chhote stones (aam taur par 5 mm se kam) agar infection ya kidney swelling na kar rahe hon, toh paani aur medications ke saath apne aap nikal sakte hain. Scan dekhkar hi sahi decision liya jata hai.',
      },
      {
        question: 'URSL aur PCNL surgery me kya farq hai?',
        answer:
          'URSL natural urine passage (ureter) ke through bina cut ke ki jaati hai, aam taur par ureteric stones ke liye. PCNL bade kidney stones ke liye hoti hai jisme peeth ya side me ek chhote keyhole se stone nikala jata hai.',
      },
      {
        question: 'DJ stent nikalwane me kitna dard hota hai?',
        answer:
          'Local anaesthetic gel lagane ke baad DJ stent removal OPD me sirf kuch minutes ka procedure hota hai. Halka discomfort ho sakta hai, par severe pain nahi hota aur aap ussi din ghar ja sakte hain.',
      },
    ],
  },
  {
    slug: 'prostate-treatment-jodhpur',
    index: '02',
    shortTitle: 'Prostate & Urinary Health',
    title: 'Prostate Care, BPH & Bladder Function',
    seoTitle: 'Prostate Treatment in Jodhpur | BPH, TURP & Urinary Specialist | Dr. Pritesh Jain',
    seoDescription:
      'Specialist prostate enlargement (BPH), TURP/TUIP, chronic prostatitis, nocturia & urinary flow evaluation in Jodhpur by Dr. Pritesh Jain (MCh Urology, RMC 28060).',
    tags: 'BPH · TURP · TUIP · Prostatitis · Nocturia',
    symptomTeaser: 'Waking up 3+ times at night, weak stream, or feeling your bladder never empties?',
    lead: 'Urinary slowing and frequent nighttime trips are treatable medical conditions — not something men over 50 simply have to accept.',
    overview: [
      'Enlarged prostate (Benign Prostatic Hyperplasia / BPH), chronic prostatitis, and bladder outlet obstruction often present with overlapping symptoms. Careful history, urine flow assessment, ultrasound post-void residual volume, and PSA screening help separate harmless enlargement from inflammation or early malignancy.',
      'Dr. Pritesh Jain’s MCh Urology dissertation specifically investigated chronic prostatitis-related symptoms — grounding everyday consultations in both clinical experience and academic research.',
    ],
    whenToConsult: [
      'Waking up repeatedly at night to pass urine (nocturia)',
      'Weak, interrupted stream or needing to strain to start urination',
      'Sudden urgency or sensation of incomplete bladder emptying',
      'Pelvic discomfort, burning, or recurrent urine infections in men',
      'Elevated PSA report or sudden inability to pass urine (retention)',
    ],
    procedures: [
      {
        name: 'Medical Management of BPH',
        detail: 'Stepwise alpha-blocker and combination therapy tailored to symptom severity and blood pressure profile.',
      },
      {
        name: 'TURP (Transurethral Resection of the Prostate)',
        detail: 'Gold-standard endoscopic procedure for moderate-to-severe obstructive prostate enlargement.',
      },
      {
        name: 'TUIP / Bladder Neck Incision (BNI)',
        detail: 'Targeted endoscopic option for smaller obstructing prostates and bladder neck tightness.',
      },
      {
        name: 'Prostatitis & Chronic Pelvic Pain Evaluation',
        detail: 'Structured diagnostic workup ruling out bacterial infection, voiding dysfunction, and pelvic triggers.',
      },
      {
        name: 'PSA Screening & Prostate Biopsy Guidance',
        detail: 'Balanced counselling on when elevated PSA warrants further imaging or TRUS-guided biopsy.',
      },
      {
        name: 'Overactive Bladder & Urinary Retention Care',
        detail: 'Bladder training, medical therapy, and safe catheter-free trial planning.',
      },
    ],
    approachNote:
      'Many prostate patients manage comfortably with medicines for years. Surgery is advised only when obstruction, recurring retention, bladder stones, or kidney strain make it clearly safer.',
    faqs: [
      {
        question: 'Raat me baar-baar peshab aane ka kya matlab sirf prostate badhna hota hai?',
        answer:
          'Zaroori nahi. BPH ke alawa uncontrolled diabetes, evening caffeine/water intake, bladder overactivity, ya sleep-related causes bhi nocturia kar sakte hain. Proper evaluation se exact cause clear hota hai.',
      },
      {
        question: 'TURP surgery kab suggest ki jaati hai?',
        answer:
          'Jab medicines se flow improve na ho, baar-baar urine ruk jaye (retention), recurrent infection ho, bladder stones ban jayein, ya kidneys pe pressure aa raha ho.',
      },
      {
        question: 'Kya high PSA report ka matlab hamesha cancer hota hai?',
        answer:
          'Nahi. Prostate infection (prostatitis), recent catheterisation, ya benign enlargement (BPH) se bhi PSA badh sakta hai. Report ko clinical exam aur zaroorat padne par MRI ke saath interpret kiya jata hai.',
      },
    ],
  },
  {
    slug: 'urethral-stricture-reconstructive-urology',
    index: '03',
    shortTitle: 'Urethral & Reconstructive Urology',
    title: 'Urethral Stricture & Reconstructive Urology',
    seoTitle: 'Urethral Stricture & Urethroplasty in Jodhpur | Dr. Pritesh Jain',
    seoDescription:
      'Specialized urethral stricture diagnosis (RGU/MCU), BMG urethroplasty, VIU, pyeloplasty & reconstructive urology care in Jodhpur by Dr. Pritesh Jain.',
    tags: 'Stricture · BMG Urethroplasty · Pyeloplasty',
    symptomTeaser: 'Repeated catheterisations or temporary relief after urethral dilation?',
    lead: 'Long-term relief in urethral stricture and urinary tract narrowing relies on precise road-mapping before choosing the first surgery.',
    overview: [
      'Scar tissue inside the urinary passage (urethral stricture) narrows flow and can silently strain the bladder and kidneys over time. Imaging with Retrograde Urethrogram (RGU) and Micturating Cystourethrogram (MCU) helps define the exact length and location of narrowing.',
      'Reconstructive procedures such as Buccal Mucosa Graft (BMG) urethroplasty, anastomotic urethroplasty, pyeloplasty, and ureteric reimplantation aim for durable flow rather than endless temporary dilations.',
    ],
    whenToConsult: [
      'Progressive thinning or splitting of the urinary stream',
      'Straining despite young or middle age with normal prostate size',
      'Prior trauma, pelvic injury, catheterisation, or recurrent infections',
      'Recurrence of narrowing after previous dilation or optical urethrotomy',
      'Diagnosed PUJ obstruction (kidney drainage block) on ultrasound or DTPA scan',
    ],
    procedures: [
      {
        name: 'RGU & MCU Diagnostic Mapping',
        detail: 'Contrast X-ray evaluation to accurately chart urethral stricture length and bladder outlet anatomy.',
      },
      {
        name: 'Visual Internal Urethrotomy (VIU)',
        detail: 'Endoscopic option for carefully selected, short primary strictures.',
      },
      {
        name: 'BMG & Anastomotic Urethroplasty',
        detail: 'Durable surgical reconstruction using native tissue or buccal mucosa graft for recurrent or longer strictures.',
      },
      {
        name: 'Two-Stage Urethroplasty & Hypospadias Repair',
        detail: 'Planned reconstructive care for complex anterior urethral narrowing and congenital anomalies.',
      },
      {
        name: 'Pyeloplasty & Ureteric Reimplantation',
        detail: 'Surgical correction of PUJ obstruction and mid/lower ureteric strictures.',
      },
      {
        name: 'Bladder Rupture & Complex Tract Repair',
        detail: 'Reconstructive trauma and post-surgical urinary tract repair guidance.',
      },
    ],
    approachNote:
      'Every extra unnecessary dilation can lengthen scar tissue. Early accurate imaging preserves better long-term surgical outcomes.',
    faqs: [
      {
        question: 'Kya baar-baar dilation se urethral stricture permanently theek ho sakta hai?',
        answer:
          'Aam taur par nahi. Dilation aksar sirf temporary relief deta hai aur baar-baar karne se scar tissue aur gehra ho sakta hai. Selected short strictures me VIU, aur recurrent ya lambe strictures me urethroplasty better long-term result deti hai.',
      },
      {
        question: 'BMG urethroplasty me munh ke andar ka tissue kyun use hota hai?',
        answer:
          'Buccal mucosa (gaal ke andar ki smooth lining) moisture-resistant aur sturdy hoti hai, jo urinary passage ke saath achhe se heal karti hai. Munh ka area kuch din me normal heal ho jata hai.',
      },
    ],
  },
  {
    slug: 'laparoscopic-uro-oncology-jodhpur',
    index: '04',
    shortTitle: 'Laparoscopic & Uro-Oncology',
    title: 'Laparoscopic Urology & Uro-Oncology',
    seoTitle: 'Laparoscopic Urologist & Uro-Oncology in Jodhpur | Dr. Pritesh Jain',
    seoDescription:
      'Minimally invasive laparoscopic urology & diagnostic evaluation for kidney, bladder, prostate & testicular tumors in Jodhpur by Dr. Pritesh Jain (MCh, Ex-AIIMS SR).',
    tags: 'TURBT · Kidney/Bladder Tumors · Laparoscopy',
    symptomTeaser: 'Painless blood in urine, incidental kidney mass on scan, or ureteric obstruction?',
    lead: 'Structured, evidence-led evaluation for kidney, bladder, prostate, and testicular conditions — prioritizing timely diagnosis and minimally invasive pathways.',
    overview: [
      'Painless blood in the urine (hematuria) or an unexpected kidney mass on routine ultrasound deserves prompt, calm specialist review rather than panic or delay.',
      'Drawing on extensive OPD and operative exposure at IPGMER Kolkata and AIIMS Jodhpur — including laparoscopic procedures and participation in AIIMS–Vattikuti robotic surgery academic forums — Dr. Pritesh Jain provides thorough staging, clear counselling, and tailored surgical or multidisciplinary oncology pathways.',
    ],
    whenToConsult: [
      'Visible or microscopic blood in urine without pain',
      'Ultrasound/CT showing a kidney cyst, solid mass, or bladder growth',
      'Testicular lump, painless swelling, or persistent heaviness',
      'Follow-up surveillance after previous bladder tumor resection (TURBT)',
      'Need for a second opinion on renal, bladder, or prostate pathology',
    ],
    procedures: [
      {
        name: 'Diagnostic Cystoscopy & Bladder Biopsy',
        detail: 'Direct visual evaluation of the bladder lining for hematuria workup and early lesion detection.',
      },
      {
        name: 'TURBT (Transurethral Resection of Bladder Tumor)',
        detail: 'Endoscopic removal and histological staging of bladder growths.',
      },
      {
        name: 'Laparoscopic Kidney & Ureteric Surgery',
        detail: 'Keyhole surgical evaluation for simple/radical nephrectomy, pyeloplasty, and ureteric reconstruction.',
      },
      {
        name: 'Renal, Testicular & Adrenal Mass Evaluation',
        detail: 'Protocol-driven imaging, tumor markers, orchidectomy guidance, and staged oncology coordination.',
      },
      {
        name: 'Robotic Surgery Consultation & Referral Guidance',
        detail: 'Honest discussion on when laparoscopic, open, or robot-assisted surgery at tertiary centres offers clinical advantage.',
      },
    ],
    approachNote:
      'Complex cancer surgeries requiring multidisciplinary tumour boards or robotic platforms are discussed transparently with patients and families — zero guesswork, complete clarity.',
    faqs: [
      {
        question: 'Bina dard ke urine me blood aana kitna serious ho sakta hai?',
        answer:
          'Painless hematuria ko kabhi ignore nahi karna chahiye. Kai baar infection ya stone hota hai, par early bladder ya kidney tumors ka bhi ye pehla signal ho sakta hai — timely ultrasound aur cystoscopy zaroori hoti hai.',
      },
      {
        question: 'Kya robotic surgery har urology patient ke liye zaroori hai?',
        answer:
          'Nahi. Kai procedures endoscopically ya laparoscopically utne hi safe aur effective hote hain. Robot-assisted surgery kuch select complex cases (jaise nerve-sparing radical prostatectomy ya select partial nephrectomy) me extra benefit deti hai.',
      },
    ],
  },
  {
    slug: 'andrology-male-infertility',
    index: '05',
    shortTitle: 'Andrology & Male Infertility',
    title: 'Andrology, Men’s Health & Male Infertility',
    seoTitle: 'Andrologist & Male Infertility Doctor in Jodhpur | Dr. Pritesh Jain',
    seoDescription:
      'Discreet, evidence-based care for varicocele, male infertility, hydrocele, erectile dysfunction & scrotal concerns in Jodhpur by Dr. Pritesh Jain.',
    tags: 'Varicocele · Male Fertility · Hydrocele · Men’s Health',
    symptomTeaser: 'Low sperm count, scrotal heaviness, fertility delays, or private men’s health concerns?',
    lead: 'Confidential, stigma-free urology care — closely coordinated with Preksha Hospital & IVF Centre when couples are planning a family.',
    overview: [
      'Men’s reproductive and sexual health concerns are frequently delayed due to embarrassment or misleading online remedies. A calm 20-minute medical evaluation often replaces months of anxiety with a clear, measurable plan.',
      'Because the clinic operates on the same campus as Dr. Preksha Jain’s ObGy & IVF practice, couples evaluating infertility benefit from seamless coordinated male and female assessment under one roof.',
    ],
    whenToConsult: [
      'Abnormal semen analysis or difficulty conceiving after 12 months',
      'Scrotal aching, visible enlarged veins, or painless testicular swelling',
      'Erectile difficulties, premature ejaculation, or hormonal fatigue',
      'Phimosis, painful foreskin issues, or persistent genital skin discomfort',
      'Follow-up after childhood undescended testis or torsion pain',
    ],
    procedures: [
      {
        name: 'Male Infertility Evaluation & Coordinated Care',
        detail: 'Semen analysis interpretation, hormonal profiling, and ultrasound review alongside IVF/gynecology specialists.',
      },
      {
        name: 'Varicocelectomy',
        detail: 'Targeted surgical correction when clinical varicocele contributes to pain or impaired semen parameters.',
      },
      {
        name: 'Testicular Biopsy & Sperm Retrieval Coordination',
        detail: 'Open, SST, or percutaneous diagnostic evaluation for azoospermia pathways.',
      },
      {
        name: 'Hydrocele, Epididymal Cyst & Circumcision Care',
        detail: 'Straightforward day-care surgical guidance for common scrotal and foreskin conditions.',
      },
      {
        name: 'Confidential Erectile & Sexual Health Consultation',
        detail: 'Evidence-based evaluation covering vascular, hormonal, metabolic, and psychological contributors.',
      },
    ],
    approachNote:
      'Complete patient privacy is maintained throughout OPD visits, records, and follow-up teleconsultations.',
    faqs: [
      {
        question: 'Kya varicocele me har baar operation zaroori hota hai?',
        answer:
          'Nahi. Agar varicocele chhota hai, dard nahi hai aur semen report normal hai toh observation kaafi hai. Operation tab advise hota hai jab persistent pain ho ya fertility parameters affect ho rahe hon.',
      },
      {
        question: 'Couple fertility assessment ek hi jagah possible hai kya?',
        answer:
          'Haan. Dr. Pritesh Jain (Urology) aur Dr. Preksha Jain (ObGy & IVF) Preksha Hospital campus me saath available hain, jisse dono partners ka evaluation smoothly coordinate hota hai.',
      },
    ],
  },
  {
    slug: 'female-urology-diagnostics',
    index: '06',
    shortTitle: 'Female Urology & Diagnostics',
    title: 'Female Urology, Recurrent UTI & Diagnostics',
    seoTitle: 'Female Urology & UTI Specialist in Jodhpur | Dr. Pritesh Jain',
    seoDescription:
      'Compassionate female urology care in Jodhpur: recurrent UTIs, urinary leakage, urogenital fistula, cystoscopy, pediatric concerns & transplant follow-up.',
    tags: 'UTI · Leakage · Fistula · Cystoscopy · Pediatric',
    symptomTeaser: 'Recurring urine infections, leakage while coughing/laughing, or post-surgical urinary doubts?',
    lead: 'Discreet, judgement-free urological evaluation for women, children, and complex diagnostic needs — backed by published research in obs-gyne urologic care.',
    overview: [
      'Women frequently live with recurring UTIs, urge symptoms, or stress urinary leakage for years thinking they are minor or unavoidable. Accurate evaluation identifies simple reversible causes early.',
      'Dr. Pritesh Jain has published multiple peer-reviewed papers on urological complications following obstetric and gynecological surgery, uretero-vaginal fistula, and rare congenital anomalies — offering seasoned judgement for both routine and complex cases.',
    ],
    whenToConsult: [
      'Two or more urinary tract infections within six months',
      'Urine leakage on coughing, sneezing, or sudden urge (incontinence)',
      'Continuous watery leakage following pelvic or gynecological surgery',
      'Pediatric daytime/nighttime wetting or recurrent childhood UTIs',
      'Outpatient urinary evaluation, follow-up after renal transplant, or second opinions',
    ],
    procedures: [
      {
        name: 'Recurrent UTI Root-Cause Evaluation',
        detail: 'Culture-guided antibiotics, imaging for stones/residual urine, and practical prevention habits.',
      },
      {
        name: 'Urinary Incontinence & Overactive Bladder Care',
        detail: 'Conservative pelvic-floor guidance, bladder retraining, medical therapy, and surgical counselling when needed.',
      },
      {
        name: 'Urogenital & Vesico-Vaginal Fistula (VVF) Care',
        detail: 'Specialized assessment and surgical management for complex post-obstetric or post-surgical fistulae.',
      },
      {
        name: 'Diagnostic Cystoscopy & Percutaneous Nephrostomy',
        detail: 'High-precision diagnostic visualisation and urgent drainage care when kidneys are obstructed.',
      },
      {
        name: 'Pediatric Urology Consultations',
        detail: 'Careful evaluation of congenital urinary tract anomalies, PUV history, hydronephrosis, and UTIs.',
      },
      {
        name: 'Post-Transplant Urological Follow-Up Guidance',
        detail: 'Experienced consultation drawn from IPGMER renal transplant clinic exposure and published transplant review.',
      },
    ],
    approachNote:
      'For women preferring combined gynecological evaluation, coordinated consultation with Dr. Preksha Jain (MS ObGy) is available right on the same premises.',
    faqs: [
      {
        question: 'Kya baar-baar urine infection sirf paani kam peene se hota hai?',
        answer:
          'Dehydration ek common factor hai, par hidden stones, incomplete bladder emptying, diabetes, ya vaginal flora changes bhi recurrent UTI kar sakte hain. Self-medication se resistance badhti hai — urine culture ke saath check karwana best hai.',
      },
      {
        question: 'Cystoscopy test kitna lamba hota hai aur admission zaroori hai kya?',
        answer:
          'Diagnostic cystoscopy aam taur par day-care OPD procedure hai jo local anaesthetic gel ke saath sirf kuch minutes me complete ho jata hai.',
      },
    ],
  },
];