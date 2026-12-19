export type ServiceId =
  | 'balayage'
  | 'keratin'
  | 'makeup'
  | 'blowdry'
  | 'manipedi';

export interface AtelierService {
  id: ServiceId;
  number: string;
  title: string;
  shortTitle: string;
  category: string;
  priceRange: string;
  duration: string;
  summary: string;
  details: string;
  inclusions: string[];
  image: string;
  imageAlt: string;
  imagePosition?: string;
  consultationOptions: string[];
}

export interface PricingTier {
  id: string;
  serviceId: ServiceId;
  tierLabel: string;
  title: string;
  priceRange: string;
  subtitle: string;
  items: { name: string; price: string }[];
  note: string;
  featured?: boolean;
}

export interface ClientTestimonial {
  id: string;
  author: string;
  credentials: string;
  serviceTag: string;
  priceRange: string;
  rating: number;
  quote: string;
  highlight: string;
}

export const ATELIER_INFO = {
  brandName: 'Highlooks by Uzma Khawaja',
  wordmark: 'HIGHLOOKS',
  founder: 'Uzma Khawaja',
  addressLine1: '400 Rd 27, Sector F, DHA Phase 1',
  addressLine2: 'Islamabad, Pakistan',
  clinicNote: 'Located inside Headlines Hair & Beauty Clinic',
  phoneDisplay: '+92 308 0031860',
  whatsappDigits: '923080031860',
  hours: 'Open daily until 8:00 PM',
  hoursShort: 'Daily · Until 8:00 PM',
  rating: '4.4',
  reviewCount: '300+',
  heroImage: '/src/assets/images/hero_atelier_portrait_1796039814744.jpg',
  interiorImage: '/src/assets/images/founder_salon_interior_1796039814941.jpg',
} as const;

export const ATELIER_SERVICES: AtelierService[] = [
  {
    id: 'balayage',
    number: '01.',
    title: 'Signature Balayage & Hair Color',
    shortTitle: 'Balayage & Hair Color',
    category: 'Bespoke Color Architecture',
    priceRange: 'Rs 20,000+',
    duration: '3.5 to 5 hrs',
    summary:
      'Hand-painted dimensional color and custom shade formulations tailored personally by Uzma Khawaja.',
    details:
      'Every transformation begins with a one-on-one shade analysis evaluating skin undertone, natural base depth, and strand health. Whether you envision soft honey-caramel ribbons, seamless espresso melts, or vibrant full-head tonal radiance, each bowl is custom-blended for even, luminous grow-out.',
    inclusions: [
      'Personal shade consultation with Uzma Khawaja',
      'Bond-protecting lightening & custom gloss toner',
      'Deep restructuring mask & signature wave finish',
    ],
    image: '/src/assets/images/service_balayage_color_1796039816540.jpg',
    imageAlt:
      'Dimensional hand-painted caramel and champagne balayage waves styled under warm studio light',
    consultationOptions: [
      'Let Uzma Recommend My Shade',
      'Honey Caramel Balayage',
      'Espresso & Warm Bronze Melt',
      'Soft Champagne Ash Ribbons',
      'Vibrant Custom Full Color',
    ],
  },
  {
    id: 'keratin',
    number: '02.',
    title: 'Keratin Treatments',
    shortTitle: 'Keratin Treatments',
    category: 'Silk Restoration & Frizz Control',
    priceRange: 'Rs 14,000 to 26,000',
    duration: '2.5 to 3.5 hrs',
    summary:
      'Mirror-smooth, weightless keratin infusions engineered to eliminate frizz while preserving natural movement.',
    details:
      'Designed specifically for Islamabad’s changing humidity and color-treated hair, our salon-grade keratin smoothing seals the cuticle with restorative proteins. Hair emerges glossy, effortlessly manageable, and dramatically quicker to style for months.',
    inclusions: [
      'Clarifying scalp prep & porosity assessment',
      'Precision keratin infusion calibrated to hair texture',
      'Thermal seal & aftercare longevity blueprint',
    ],
    image: '/src/assets/images/service_keratin_gloss_1796039817257.jpg',
    imageAlt:
      'Ultra-sleek liquid-shine dark espresso hair showing smooth frizz-free keratin finish',
    consultationOptions: [
      'Let Uzma Assess Hair Texture',
      'Full Frizz-Control Keratin',
      'Color-Safe Express Gloss Keratin',
      'Deep Protein & Shine Reconstruction',
    ],
  },
  {
    id: 'makeup',
    number: '03.',
    title: 'Party Makeup',
    shortTitle: 'Party Makeup',
    category: 'Editorial & Evening Glamour',
    priceRange: 'Rs 8,000 to 15,000',
    duration: '1.5 to 2 hrs',
    summary:
      'Luminous, skin-first evening makeup crafted to photograph effortlessly from twilight dinners to formal galas.',
    details:
      'We avoid heavy, mask-like coverage in favor of sculpted satin complexions, refined smoky bronze or softly defined eyes, and long-wear precision tailored to your outfit palette and lighting, finished with poised editorial hair styling.',
    inclusions: [
      'Hydrating skin prep & bespoke shade matching',
      'Long-wear luxury eye, complexion & lip artistry',
      'Optional lash customization & dupatta / hair setting',
    ],
    image: '/src/assets/images/service_party_makeup_1796039818017.jpg',
    imageAlt:
      'High-fashion evening party makeup portrait with bronzed smoky eyes and luminous satin complexion',
    consultationOptions: [
      'Soft Sculpted Glam',
      'Smoky Bronze Evening Look',
      'Dewy Minimalist Editorial',
      'Formal Reception Glamour',
    ],
  },
  {
    id: 'blowdry',
    number: '04.',
    title: 'Signature Blowdry',
    shortTitle: 'Signature Blowdry',
    category: 'Runway Volume & Polish',
    priceRange: 'Rs 2,500 to 4,500',
    duration: '45 to 60 mins',
    summary:
      'High-bounce editorial blowouts with silk tension, lasting hold, and refined shine for any occasion.',
    details:
      'From effortless Parisian bends and glass-sleek finishes to bouncy voluminous waves, our stylists pair restorative wash-house care with controlled heat styling so your hair holds graceful shape well beyond your evening.',
    inclusions: [
      'Relaxing wash & lightweight thermal serum',
      'Round-brush sculpted volume or sleek glass finish',
      'Weightless humidity-shield gloss mist',
    ],
    image: '/src/assets/images/hero_atelier_portrait_1796039814744.jpg',
    imageAlt:
      'Voluminous editorial blowdry waves catching warm directional light',
    imagePosition: 'object-top',
    consultationOptions: [
      'Voluminous Bouncy Waves',
      'Sleek Glass-Shine Finish',
      'Soft Face-Framing Bends',
      'Wash & Express Refresh',
    ],
  },
  {
    id: 'manipedi',
    number: '05.',
    title: 'Luxury Manicure & Pedicure',
    shortTitle: 'Manicure & Pedicure',
    category: 'Restorative Hand & Foot Ritual',
    priceRange: 'Rs 4,000 to 6,000',
    duration: '75 to 90 mins',
    summary:
      'Unrushed, meticulously hygienic nail care delivered in our calm, attentive DHA Phase 1 sanctuary.',
    details:
      'Celebrated by our clients for its deeply relaxing pace and spotless standards, each session combines warm aromatic soaking, gentle exfoliation, precise cuticle grooming, hydrating massage, and high-gloss or sheer-nude polish perfection.',
    inclusions: [
      'Sanitized instruments & tranquil lounge seating',
      'Exfoliating scrub, cuticle refinement & hydrating mask',
      'Soothing tension-relief massage & flawless polish',
    ],
    image: '/src/assets/images/service_mani_pedi_1796039818073.jpg',
    imageAlt:
      'Manicured hands with sheer pearl-nude gloss nails resting beside brushed gold bowl on dark basalt stone',
    consultationOptions: [
      'Complete Luxury Mani-Pedi Combo',
      'Signature Spa Pedicure Only',
      'Classic Gloss Manicure Only',
      'Sheer Pearl / Neutral Polish Finish',
    ],
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'essential-rituals',
    serviceId: 'manipedi',
    tierLabel: 'Tier I · Daily Refinement',
    title: 'Essential Rituals',
    priceRange: 'Rs 2,500 to 6,000',
    subtitle: 'Effortless weekly polish, wash-house care, and restorative nail therapy.',
    items: [
      { name: 'Signature Blowdry & Finish', price: 'Rs 2,500 to 4,500' },
      { name: 'Luxury Manicure & Pedicure', price: 'Rs 4,000 to 6,000' },
      { name: 'Deep Gloss & Nourish Add-On', price: 'Rs 2,500+' },
    ],
    note: 'Ideal for calm weekday resets and pre-event grooming.',
  },
  {
    id: 'glamour-restoration',
    serviceId: 'makeup',
    tierLabel: 'Tier II · Occasion & Silk Care',
    title: 'Glamour & Restoration',
    priceRange: 'Rs 8,000 to 26,000',
    subtitle: 'Camera-ready evening makeup artistry and long-lasting keratin smoothing.',
    items: [
      { name: 'Editorial Party Makeup', price: 'Rs 8,000 to 15,000' },
      { name: 'Keratin Smoothing Treatment', price: 'Rs 14,000 to 26,000' },
      { name: 'Makeup + Signature Blowdry', price: 'Rs 10,500 to 18,500' },
    ],
    note: 'Pricing calibrated by hair length, density, and styling intricacy.',
  },
  {
    id: 'signature-transformations',
    serviceId: 'balayage',
    tierLabel: 'Tier III · Bespoke Color Atelier',
    title: 'Signature Transformations',
    priceRange: 'Rs 20,000+',
    subtitle: 'Personal shade consultation and hand-painted color artistry with Uzma Khawaja.',
    items: [
      { name: 'Custom Hair Color Transformation', price: 'Rs 20,000+' },
      { name: 'Signature Hand-Painted Balayage', price: 'Rs 24,000+' },
      { name: 'Color Correction & Bond Rebuild', price: 'Upon Consultation' },
    ],
    note: 'Includes one-on-one shade design, bond care, and signature finish.',
    featured: true,
  },
];

export const CLIENT_TESTIMONIALS: ClientTestimonial[] = [
  {
    id: 'iram-saghir',
    author: 'Iram Saghir',
    credentials: 'Google Local Guide',
    serviceTag: 'Custom Hair Color Transformation',
    priceRange: 'Rs 20,000+ Range',
    rating: 5,
    quote:
      'Uzma herself took the time to truly understand my vision before suggesting the ideal shade. The color turned out vibrant, remarkably even, and effortlessly beautiful, worth every rupee.',
    highlight: 'Personal consultation by Uzma Khawaja with vibrant, even color depth',
  },
  {
    id: 'ifra-ijaz',
    author: 'Ifra Ijaz',
    credentials: 'Verified Salon Client',
    serviceTag: 'Luxury Manicure & Pedicure',
    priceRange: 'Rs 4,000 to 6,000 Range',
    rating: 5,
    quote:
      'Such a wonderfully relaxing experience from start to finish. The staff is genuinely attentive and professional, the ambiance feels elegant, and the entire studio is impeccably well-kept.',
    highlight: 'Attentive staff, serene ambiance, and spotless DHA Phase 1 setting',
  },
];

export const TIME_SLOTS_BEFORE_8PM = [
  { value: '11:00 AM', label: '11:00 AM', note: 'Morning Calm' },
  { value: '12:30 PM', label: '12:30 PM', note: 'Midday' },
  { value: '2:00 PM', label: '2:00 PM', note: 'Afternoon' },
  { value: '3:30 PM', label: '3:30 PM', note: 'Color & Styling' },
  { value: '5:00 PM', label: '5:00 PM', note: 'Evening Prep' },
  { value: '6:30 PM', label: '6:30 PM', note: 'Last Slot Before 8 PM' },
] as const;
