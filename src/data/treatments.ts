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
      'Evidence-based kidney stone treatment in Jodhpur by MCh Urologist Dr. Pritesh Jain (RMC 28860 & 18675). URSL, PCNL, Mini-PCNL, RIRS evaluation, DJ stent care & diet prevention.',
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
        question: 'क्या हर किडनी स्टोन (गुर्दे की पथरी) में सर्जरी ज़रूरी होती है?',
        answer:
          'नहीं। छोटे स्टोन (आमतौर पर 5 मिमी से कम) यदि संक्रमण या किडनी में सूजन न पैदा कर रहे हों, तो पर्याप्त पानी और दवाइयों से अपने आप निकल सकते हैं। स्कैन देखकर ही सही निर्णय लिया जाता है।',
      },
      {
        question: 'URSL और PCNL सर्जरी में क्या फ़र्क़ है?',
        answer:
          'URSL प्राकृतिक पेशाब के रास्ते (यूरेटर) से बिना चीरे के की जाती है, आमतौर पर यूरेटर के स्टोन के लिए। PCNL बड़े किडनी स्टोन के लिए होती है जिसमें पीठ या बग़ल में एक छोटे कीहोल (सूराख) से स्टोन निकाला जाता है।',
      },
      {
        question: 'DJ स्टेंट निकलवाने में कितना दर्द होता है?',
        answer:
          'लोकल एनेस्थेटिक जेल लगाने के बाद DJ स्टेंट रिमूवल OPD में केवल कुछ मिनट की प्रक्रिया होती है। हल्की असुविधा हो सकती है, लेकिन तेज़ दर्द नहीं होता और आप उसी दिन घर जा सकते हैं।',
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
      'Specialist prostate enlargement (BPH), TURP/TUIP, chronic prostatitis, nocturia & urinary flow evaluation in Jodhpur by Dr. Pritesh Jain (MCh Urology, RMC 28860 & 18675).',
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
        question: 'रात में बार-बार पेशाब आने का मतलब क्या सिर्फ़ प्रोस्टेट बढ़ना होता है?',
        answer:
          'ज़रूरी नहीं। BPH के अलावा अनियंत्रित शुगर (डायबिटीज़), शाम को ज़्यादा पानी या कैफ़ीन लेना, ब्लैडर की ओवरएक्टिविटी या नींद से जुड़े कारण भी हो सकते हैं। सही जाँच से असली कारण स्पष्ट होता है।',
      },
      {
        question: 'TURP (प्रोस्टेट) सर्जरी कब सुझाई जाती है?',
        answer:
          'जब दवाइयों से पेशाब का बहाव बेहतर न हो, बार-बार पेशाब रुक जाए (रिटेंशन), बार-बार संक्रमण हो, ब्लैडर में स्टोन बन जाएँ या किडनी पर दबाव पड़ रहा हो।',
      },
      {
        question: 'क्या बढ़ी हुई PSA रिपोर्ट का मतलब हमेशा कैंसर होता है?',
        answer:
          'नहीं। प्रोस्टेट संक्रमण (प्रोस्टेटाइटिस), हाल ही में कैथेटर लगने या सामान्य वृद्धि (BPH) से भी PSA बढ़ सकता है। रिपोर्ट को क्लिनिकल जाँच और ज़रूरत पड़ने पर MRI के साथ परखा जाता है।',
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
      'Specialised urethral stricture diagnosis (RGU/MCU), BMG urethroplasty, VIU, pyeloplasty & reconstructive urology care in Jodhpur by Dr. Pritesh Jain.',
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
        question: 'क्या बार-बार डाइलेशन से यूरेथ्रल स्ट्रक्चर हमेशा के लिए ठीक हो सकता है?',
        answer:
          'आमतौर पर नहीं। डाइलेशन अक्सर केवल अस्थायी राहत देता है और बार-बार करने से स्कार टिश्यू और गहरा हो सकता है। चुनिंदा छोटे स्ट्रक्चर में VIU, और बार-बार होने वाले या लंबे स्ट्रक्चर में यूरेथ्रोप्लास्टी बेहतर स्थायी परिणाम देती है।',
      },
      {
        question: 'BMG यूरेथ्रोप्लास्टी में मुँह के अंदर का टिश्यू क्यों इस्तेमाल होता है?',
        answer:
          'बकल म्यूकोसा (गाल के अंदर की मुलायम परत) नमी सहन करने वाली और मज़बूत होती है, जो पेशाब के रास्ते में अच्छी तरह जुड़कर ठीक हो जाती है। मुँह के अंदर का हिस्सा कुछ दिनों में सामान्य रूप से भर जाता है।',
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
    'Minimally invasive laparoscopic urology & diagnostic evaluation for kidney, bladder, prostate & testicular tumours in Jodhpur by Dr. Pritesh Jain (MCh, AIIMS Alumni).',
    tags: 'TURBT · Kidney/Bladder Tumours · Laparoscopy',
    symptomTeaser: 'Painless blood in urine, incidental kidney mass on scan, or ureteric obstruction?',
    lead: 'Structured, evidence-led evaluation for kidney, bladder, prostate, and testicular conditions — prioritising timely diagnosis and minimally invasive pathways.',
    overview: [
      'Painless blood in the urine (haematuria) or an unexpected kidney mass on routine ultrasound deserves prompt, calm specialist review rather than panic or delay.',
      'Drawing on extensive OPD and operative exposure at IPGMER Kolkata and AIIMS — including laparoscopic procedures and participation in AIIMS–Vattikuti robotic surgery academic forums — Dr. Pritesh Jain provides thorough staging, clear counselling, and tailored surgical or multidisciplinary oncology pathways.',
    ],
    whenToConsult: [
      'Visible or microscopic blood in urine without pain',
      'Ultrasound/CT showing a kidney cyst, solid mass, or bladder growth',
      'Testicular lump, painless swelling, or persistent heaviness',
      'Follow-up surveillance after previous bladder tumour resection (TURBT)',
      'Need for a second opinion on renal, bladder, or prostate pathology',
    ],
    procedures: [
      {
        name: 'Diagnostic Cystoscopy & Bladder Biopsy',
        detail: 'Direct visual evaluation of the bladder lining for haematuria workup and early lesion detection.',
      },
      {
        name: 'TURBT (Transurethral Resection of Bladder Tumour)',
        detail: 'Endoscopic removal and histological staging of bladder growths.',
      },
      {
        name: 'Laparoscopic Kidney & Ureteric Surgery',
        detail: 'Keyhole surgical evaluation for simple/radical nephrectomy, pyeloplasty, and ureteric reconstruction.',
      },
      {
        name: 'Renal, Testicular & Adrenal Mass Evaluation',
        detail: 'Protocol-driven imaging, tumour markers, orchidectomy guidance, and staged oncology coordination.',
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
        question: 'बिना दर्द के पेशाब में खून आना कितना गंभीर हो सकता है?',
        answer:
          'दर्द-रहित हेमेचुरिया (पेशाब में खून) को कभी नज़रअंदाज़ नहीं करना चाहिए। कई बार इसका कारण संक्रमण या स्टोन होता है, लेकिन शुरुआती ब्लैडर या किडनी ट्यूमर का भी यह पहला संकेत हो सकता है — समय पर अल्ट्रासाउंड और सिस्टोस्कोपी ज़रूरी है।',
      },
      {
        question: 'क्या रोबोटिक सर्जरी हर यूरोलॉजी मरीज़ के लिए ज़रूरी है?',
        answer:
          'नहीं। कई प्रक्रियाएँ दूरबीन (एंडोस्कोपिक) या लैप्रोस्कोपिक तरीके से भी उतनी ही सुरक्षित और प्रभावी होती हैं। रोबोट-असिस्टेड सर्जरी केवल चुनिंदा जटिल मामलों में अतिरिक्त लाभ देती है।',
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
        detail: 'Semen analysis interpretation, hormonal profiling, and ultrasound review alongside IVF/gynaecology specialists.',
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
        question: 'क्या वैरिकोसील (Varicocele) में हर बार ऑपरेशन ज़रूरी होता है?',
        answer:
          'नहीं। यदि वैरिकोसील छोटा है, दर्द नहीं है और सीमेन रिपोर्ट सामान्य है तो केवल निगरानी पर्याप्त होती है। ऑपरेशन की सलाह तब दी जाती है जब लगातार दर्द हो या फ़र्टिलिटी रिपोर्ट प्रभावित हो रही हो।',
      },
      {
        question: 'क्या दंपती (कपल) की फ़र्टिलिटी जाँच एक ही जगह संभव है?',
        answer:
          'हाँ। डॉ. प्रीतेश जैन (यूरोलॉजी) और डॉ. प्रेक्षा जैन (ऑब्स्टेट्रिक्स, गाइनेकोलॉजी एवं IVF) प्रेक्षा हॉस्पिटल परिसर में एक साथ उपलब्ध हैं, जिससे दोनों पार्टनर की जाँच आसानी से समन्वित हो जाती है।',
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
      'Compassionate female urology care in Jodhpur: recurrent UTIs, urinary leakage, urogenital fistula, cystoscopy, paediatric concerns & transplant follow-up.',
    tags: 'UTI · Leakage · Fistula · Cystoscopy · Paediatric',
    symptomTeaser: 'Recurring urine infections, leakage while coughing/laughing, or post-surgical urinary doubts?',
    lead: 'Discreet, judgement-free urological evaluation for women, children, and complex diagnostic needs — backed by published research in obs-gynae urologic care.',
    overview: [
      'Women frequently live with recurring UTIs, urge symptoms, or stress urinary leakage for years thinking they are minor or unavoidable. Accurate evaluation identifies simple reversible causes early.',
      'Dr. Pritesh Jain has published multiple peer-reviewed papers on urological complications following obstetric and gynaecological surgery, uretero-vaginal fistula, and rare congenital anomalies — offering seasoned judgement for both routine and complex cases.',
    ],
    whenToConsult: [
      'Two or more urinary tract infections within six months',
      'Urine leakage on coughing, sneezing, or sudden urge (incontinence)',
      'Continuous watery leakage following pelvic or gynaecological surgery',
      'Paediatric daytime/nighttime wetting or recurrent childhood UTIs',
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
        detail: 'Specialised assessment and surgical management for complex post-obstetric or post-surgical fistulae.',
      },
      {
        name: 'Diagnostic Cystoscopy & Percutaneous Nephrostomy',
        detail: 'High-precision diagnostic visualisation and urgent drainage care when kidneys are obstructed.',
      },
      {
        name: 'Paediatric Urology Consultations',
        detail: 'Careful evaluation of congenital urinary tract anomalies, PUV history, hydronephrosis, and UTIs.',
      },
      {
        name: 'Post-Transplant Urological Follow-Up Guidance',
        detail: 'Experienced consultation drawn from IPGMER renal transplant clinic exposure and published transplant review.',
      },
    ],
    approachNote:
      'For women preferring combined gynaecological evaluation, coordinated consultation with Dr. Preksha Jain (MS ObGy) is available right on the same premises.',
    faqs: [
      {
        question: 'क्या बार-बार यूरिन इन्फ़ेक्शन सिर्फ़ पानी कम पीने से होता है?',
        answer:
          'डिहाइड्रेशन एक आम कारण है, लेकिन छिपे हुए स्टोन, ब्लैडर का पूरी तरह खाली न होना, डायबिटीज़ या हार्मोनल बदलाव भी बार-बार UTI कर सकते हैं। बिना जाँच के दवा लेने से रेज़िस्टेंस बढ़ता है — यूरिन कल्चर करवाना सबसे सुरक्षित है।',
      },
      {
        question: 'सिस्टोस्कोपी (Cystoscopy) जाँच कितनी देर की होती है और क्या भर्ती होना ज़रूरी है?',
        answer:
          'डायग्नोस्टिक सिस्टोस्कोपी आमतौर पर डे-केयर OPD प्रक्रिया है, जो लोकल एनेस्थेटिक जेल के साथ केवल कुछ मिनटों में पूरी हो जाती है।',
      },
    ],
  },
];