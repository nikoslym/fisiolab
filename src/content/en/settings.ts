import type {
  Footer,
  Navigation,
  ReviewSummary,
  SiteSettings,
  TrustBar,
} from "@/content/types";

/**
 * Site-wide English settings.
 * Contact/hours from backup. EOPYY wording per Brief 1 §10.
 * Trust-bar Greek copy is not translated (Decision 6); only explicitly
 * approved EN phrases are included.
 */
export const siteSettings: SiteSettings = {
  siteName: "FisioLab",
  contact: {
    address: "Ch. Daskalaki 5, Rethymno, 74132",
    mapsUrl: "https://share.google/hwpbuA1C3mie7B1i1",
    phone: "+302831025854",
    email: "spanoudakis@fisiolab.eu",
  },
  openingHours: [
    { days: "Monday-Thursday", hours: "09.00-21.00" },
    { days: "Friday", hours: "09.00-13.00" },
  ],
  eopyyAffiliated: true,
  googleReviewsCount: 144,
  primaryCta: {
    label: "Book an Assessment",
    href: "/contact",
  },
};

export const navigation: Navigation = {
  items: [
    { label: "Home", href: "/" },
    { label: "Therapies", href: "/therapeies" },
    { label: "Clinical Pilates", href: "/clinical-pilates" },
    { label: "About us", href: "/about-us" },
    { label: "Contact", href: "/contact" },
  ],
};

/** Brief 1 §15 English footer. */
export const footer: Footer = {
  copyright: "© 2026 FisioLab. All Rights Reserved.",
  legalLinks: [{ label: "Privacy Policy", href: "/privacy-policy" }],
};

/**
 * Only items with approved English wording / numeric fact from briefs.
 * Full Greek trust bar is not translated at launch (Decision 6).
 */
export const trustBar: TrustBar = {
  items: ["144+ Google Reviews", "Contracted with EOPYY"],
};

/** English rendering of selected Google Business Profile reviews. */
export const reviewSummary: ReviewSummary = {
  reviews: [
    {
      author: "Θεοπιστη Καπαρου",
      text: "State-of-the-art treatments, a rich exercise program and immediate results! I highly recommend it!",
    },
    {
      author: "Katerina SweetsArt",
      text: "Impeccable service, friendly environment and immediate results! I highly recommend FisioLab!!!",
    },
    {
      author: "Gianna Kokkinaki",
      text: "If you are looking for a physiotherapist who truly cares about people, you have found him! ⭐ I had been struggling with my back for a long time, but thanks to his proper guidance, knowledge and personal interest, I saw a big difference. A professional in every sense of the word, but above all a person! I thank him for everything and I recommend him with my eyes closed! 👏⭐⭐⭐⭐⭐",
    },
    {
      author: "Aisa Lushi",
      text: "Excellent place and high-level professionals! The physiotherapist explained all the exercises to me in detail. I highly recommend it!",
    },
    {
      author: "Καλλιόπη Πελεκανάκη",
      text: "Excellent professionals, both Mr. Nikos and Victoria! From the first sessions, a human approach was adopted, tailored to my needs, emphasizing both improving my functionality and understanding the problem I was facing. Thus, each session was designed based on my endurance and pain, without any additional pressure, thus allowing my body to gradually recover from the injury and return to the same…",
    },
    {
      author: "Dim Vi",
      text: "Pleasant and fully equipped space, with modern treatments! I saw immediate results with my problem and I highly recommend FisioLab!",
    },
    {
      author: "MAG",
      text: "I needed physiotherapy sessions during my holiday in Rethymno and I'm delighted to have found FisioLab. The clinic is modern, clean, and very professional, with state-of-the-art equipment and a welcoming atmosphere. The physiotherapist took the time to properly assess my condition and explained everything clearly before starting treatment. If you're looking for a professional physiotherapy center…",
    },
    {
      author: "Γιουλι Μπακα",
      text: "They are amazing at their job! Professional and most importantly effective with the treatments. Thank you for everything.",
    },
    {
      author: "Kostas Tachtatzis",
      text: "Very nice experience. Large, comfortable and fully equipped space.",
    },
    {
      author: "Xristina Stamoulh",
      text: "Very pleasant and decent clinic, the physiotherapists are very kind and attentive to their profession, something that you don't easily find in our time, a big thumbs up to them...",
    },
    {
      author: "maria_koromila",
      text: "I went to FisioLab with back pain. My treatment program included state-of-the-art machines and I had immediate results! I highly recommend it!",
    },
    {
      author: "Αθηνα Σφακακη",
      text: "I had a problem with my back, after 10 sessions I no longer have pain. I was very pleased and Mr. Spanoudakis and the girl Victoria helped me a lot, a big thank you.",
    },
    {
      author: "renato abntioy",
      text: "Very good and successful treatment that I had.",
    },
    {
      author: "ELENH VOULOUMPASAKH",
      text: "From the first moment I felt that I was in the right hands. Professionalism, knowledge, personalized approach and real interest in the patient. I particularly liked Clinical Pilates, which is done with proper guidance and is adapted to the needs and capabilities of each person. It is an excellent way to work your body properly, improve your posture and functionality and gain better control and…",
    },
    {
      author: "A Χατζαντωνακης",
      text: "I came for a problem with my ankle and tendon. Excellent place, modern in everything. Very good attitude and professional. I saw very good results in my problem. Mr. Nikos is excellent and very good at his job. Also Victoria is very good with impeccable professional attitude and knowledge. I recommend them for whatever you need.",
    },
    {
      author: "Roula Pateraki",
      text: "Their warm smile and the love they have for what they do warms my heart and makes me look forward to my next treatment. Thank you from the bottom of my heart Niko and Victoria, only you could turn pain into smiles.",
    },
    {
      author: "Ελένη Γαρτζολάκη",
      text: "Sincere effort, perseverance and efficiency are the words that express my experience from your place. I thank you from the bottom of my heart.",
    },
    {
      author: "DIMITRIOS GIORANIDIS",
      text: "From the very first session, the assessment was detailed and the rehabilitation program was effective. The space is modern, well-organized and spotlessly clean, creating a pleasant and safe environment! I highly recommend FisioLab to anyone looking for modern and immediately effective treatments!",
    },
    {
      author: "Manousos Vardakis",
      text: "I visited fisiolab for rehabilitation after a broken wrist. Awesome place, spotlessly clean with state-of-the-art equipment! The rehabilitation was very fast, I left each session feeling noticeably better! The atmosphere is pleasant and friendly and especially Victoria is excellent at her job, she was genuinely interested and did everything in her power for my rapid recovery! Excellent…",
    },
    {
      author: "Maria kobi",
      text: "I started clinical pilates at FisioLab due to sciatica and lower back pain, and I am very happy with my experience. From the first appointment, a proper assessment was made and the program was adapted to my needs, without feeling like I was doing a simple pilates class. The exercises were done with constant guidance and absolute safety, which was very important to me because I was afraid of many…",
    },
    {
      author: "Χριστόφορος Μουρτζανός",
      text: "Excellent experience! From the very first visit I felt that I was in a truly professional and friendly environment. The physiotherapists are highly trained, take the time to explain the treatment and adapt the program to the needs of each patient. The staff is kind, consistent and always willing to help, while the space is spotlessly clean and fully equipped. I highly recommend it!",
    },
    {
      author: "Stavroula Giaritzidou",
      text: "Excellent experience! I visited the physiotherapy center for a back problem. I did physiotherapy and a few clinical pilates sessions and saw a big difference. Mr. Spanoudakis and Victoria are excellent professionals, kind and supportive. I highly recommend it!",
    },
    {
      author: "Ευαγγελία Νικάκη",
      text: "Fisiolab provides state-of-the-art treatments as well as a rich exercise program! I had pain and stiffness for quite some time and when I started, I saw immediate results! I highly recommend it!!!",
    },
    {
      author: "katerina paulidou",
      text: "Excellent, humane treatment from the medical staff with complete recovery of my chronic neck problem!!!",
    },
    {
      author: "Chiara Fiorletta",
      text: "Professional, competent and approachable. I felt comfortable throughout the entire treatment process.",
    },
    {
      author: "Κατερίνα Μικροπουλου",
      text: "Excellent and friendly staff, always willing to help. Very good service and professionalism!!",
    },
    {
      author: "Κατερινα Τσουπακη",
      text: "Thank you very much for the treatment to Mr. Spanoudakis and his wonderful assistant Victoria Maridaki....",
    },
    {
      author: "Giwrgos Kazantis",
      text: "Impeccable service and a very friendly atmosphere. I highly recommend it!",
    }
  ],
  externalLink: {
    label: "See reviews on Google",
    // Google Business Profile reviews (customer-facing listing).
    href: "https://business.google.com/v/_/0823933079565434208/6224/_#reviews",
  },
};
