import type {
  Footer,
  Navigation,
  ReviewSummary,
  SiteSettings,
  TrustBar,
} from "@/content/types";

/**
 * Site-wide Greek settings.
 * Contact/hours from backup home dump. CTAs/nav per approved decisions + Brief 1.
 */
export const siteSettings: SiteSettings = {
  siteName: "FisioLab",
  contact: {
    address: "Χ. Δασκαλάκη 5, Ρέθυμνο, 74132",
    mapsUrl: "https://share.google/hwpbuA1C3mie7B1i1",
    phone: "+302831025854",
    email: "spanoudakis@fisiolab.eu",
  },
  openingHours: [
    { days: "Δευτέρα-Πέμπτη", hours: "09.00-21.00" },
    { days: "Παρασκευή", hours: "09.00-13.00" },
  ],
  eopyyAffiliated: true,
  googleReviewsCount: 144,
  primaryCta: {
    label: "Κλείστε αξιολόγηση",
    href: "/epikoinonia",
  },
};

/** Brief 1 §17 proposed menu structure. */
export const navigation: Navigation = {
  items: [
    { label: "Αρχική", href: "/" },
    { label: "Θεραπείες", href: "/therapeies" },
    { label: "Clinical Pilates", href: "/clinical-pilates" },
    { label: "Σχετικά με εμάς", href: "/about-us" },
    { label: "Επικοινωνία", href: "/epikoinonia" },
  ],
};

/** Brief 1 §15 footer. */
export const footer: Footer = {
  copyright: "© 2026 FisioLab. All Rights Reserved.",
  legalLinks: [{ label: "Πολιτική Απορρήτου", href: "/privacy-policy" }],
};

/** Brief 1 §4 trust bar (hardcoded value per Decision 7). */
export const trustBar: TrustBar = {
  items: [
    "144+ Google Reviews",
    "Επιστημονική αξιολόγηση",
    "Προηγμένος εξοπλισμός",
    "Στο κέντρο του Ρεθύμνου",
    "Συμβεβλημένο με ΕΟΠΥΥ",
  ],
};

/** Real Google Business Profile reviews (selected from current GBP). */
export const reviewSummary: ReviewSummary = {
  reviews: [
    {
      author: "Καλλιόπη Πελεκανάκη",
      text: "Άριστοι Επαγγελματίες τόσο ο κ. Νίκος όσο και η Βικτώρια! Από τις πρώτες συνεδρίες, υιοθετήθηκε μια ανθρώπινη προσέγγιση, που προσιδίαζε στις ανάγκες μου, δίνοντας έμφαση τόσο στη βελτίωση της λειτουργικότητας μου όσο και στην κατανόηση του προβλήματος που αντιμετώπιζα. Ο χώρος είναι άρτια διαμορφωμένος, καλύπτοντας ένα ευρύ φάσμα θεραπειών. Σας ευχαριστώ!",
    },
    {
      author: "DIMITRIOS GIORANIDIS",
      text: "Απο την πρώτη κιόλας συνεδρία η αξιολόγηση ήταν λεπτομερής και το πρόγραμμα αποκατάστασης ήταν αποτελεσματικό. Ο χώρος είναι σύγχρονος, άριστα οργανωμενος και πεντακάθαρος, δημιουργώντας ένα ευχάριστο και ασφαλές περιβάλλον! Συνιστώ ανεπιφύλακτα το FisioLab σε όποιον αναζητά σύγχρονες και άμεσα αποτελεσματικες θεραπείες!",
    },
    {
      author: "ELENH VOULOUMPASAKH",
      text: "Από την πρώτη στιγμή ένιωσα ότι βρίσκομαι στα σωστά χέρια. Επαγγελματισμός, γνώση, εξατομικευμένη προσέγγιση και πραγματικό ενδιαφέρον για τον ασθενή. Ξεχώρισα ιδιαίτερα το Clinical Pilates, το οποίο γίνεται με σωστή καθοδήγηση και προσαρμόζεται στις ανάγκες και στις δυνατότητες του κάθε ατόμου.",
    },
    {
      author: "Manousos Vardakis",
      text: "Επισκέφθηκα το fisiolab για αποκατάσταση μετά από σπάσιμο στο καρπό. Φοβερός χώρος, πεντακάθαρος με υπερσύγχρονο εξοπλισμό! Η αποκατάσταση ήταν ταχύτατη, κάθε συνεδρία έφευγα αισθητά πολύ καλύτερα! Εξαιρετικοί επαγγελματίες — αν χρειαστεί θα τους επισκεφθώ σίγουρα!",
    },
  ],
  externalLink: {
    label: "Δείτε τις αξιολογήσεις στο Google",
    // Google Business Profile reviews (customer-facing listing).
    href: "https://business.google.com/v/_/0823933079565434208/6224/_#reviews",
  },
};
