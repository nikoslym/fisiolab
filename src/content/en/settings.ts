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
      author: "Kalliopi Pelekanaki",
      text: "Excellent professionals — both Mr. Nikos and Victoria! From the first sessions they took a human approach tailored to my needs, focusing on improving my function and understanding the problem I was facing. The space is thoughtfully designed and covers a wide range of treatments. Thank you!",
    },
    {
      author: "DIMITRIOS GIORANIDIS",
      text: "From the very first session the assessment was detailed and the rehab plan was effective. The space is modern, excellently organised and spotless, creating a pleasant and safe environment! I wholeheartedly recommend FisioLab to anyone looking for modern, fast-acting treatments!",
    },
    {
      author: "ELENH VOULOUMPASAKH",
      text: "From the first moment I felt I was in the right hands. Professionalism, knowledge, a personalised approach and genuine care for the patient. I especially valued Clinical Pilates, which is guided carefully and adapted to each person's needs and abilities.",
    },
    {
      author: "Manousos Vardakis",
      text: "I visited Fisiolab for rehab after a broken wrist. Fantastic space — spotless with state-of-the-art equipment! Recovery was rapid; after every session I left feeling noticeably better. Outstanding professionals — if I ever need them again, I'll definitely be back!",
    },
  ],
  externalLink: {
    label: "See reviews on Google",
    // Google Business Profile reviews (customer-facing listing).
    href: "https://business.google.com/v/_/0823933079565434208/6224/_#reviews",
  },
};
