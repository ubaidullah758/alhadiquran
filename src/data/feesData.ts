import { FeePlan, PricingTier } from '../types';

export const CURRENCY_OPTIONS = [
  { code: 'USD', symbol: '$', name: 'US Dollar', flag: '🇺🇸', rate: 1 },
  { code: 'GBP', symbol: '£', name: 'British Pound', flag: '🇬🇧', rate: 0.79 },
  { code: 'CAD', symbol: 'CA$', name: 'Canadian Dollar', flag: '🇨🇦', rate: 1.36 },
  { code: 'AUD', symbol: 'AU$', name: 'Australian Dollar', flag: '🇦🇺', rate: 1.52 },
  { code: 'EUR', symbol: '€', name: 'Euro', flag: '🇪🇺', rate: 0.92 },
  { code: 'AED', symbol: 'AED', name: 'UAE Dirham', flag: '🇦🇪', rate: 3.67 },
  { code: 'SAR', symbol: 'SAR', name: 'Saudi Riyal', flag: '🇸🇦', rate: 3.75 },
  { code: 'PKR', symbol: 'PKR', name: 'Pakistani Rupee', flag: '🇵🇰', rate: 278 }
];

export const SCHEDULE_PRICING_TIERS: PricingTier[] = [
  {
    id: 'tier-2days',
    name: '2 Days / Week',
    daysPerWeek: '2 Days Weekly (8 Classes / Month)',
    classesPerMonth: 8,
    durationMinutes: 30,
    popular: false,
    prices: {
      USD: 30,
      GBP: 24,
      CAD: 40,
      AUD: 45,
      EUR: 28,
      AED: 110,
      SAR: 115,
      PKR: 8500
    },
    description: 'Perfect for beginners, light study load, or foundational Noorani Qaida students.',
    features: [
      '8 One-on-One 30-min live classes / month',
      'Certified Tajweed Teacher',
      'Free Digital Noorani Qaida & Books',
      'Rescheduling & Makeup Class Support',
      'Monthly Progress Report'
    ]
  },
  {
    id: 'tier-3days',
    name: '3 Days / Week',
    daysPerWeek: '3 Days Weekly (12 Classes / Month)',
    classesPerMonth: 12,
    durationMinutes: 30,
    popular: true,
    prices: {
      USD: 40,
      GBP: 32,
      CAD: 54,
      AUD: 60,
      EUR: 37,
      AED: 145,
      SAR: 150,
      PKR: 11000
    },
    description: 'Our most popular plan. Balanced pace for steady Quran fluency and Tajweed mastery.',
    features: [
      '12 One-on-One 30-min live classes / month',
      'Dedicated Male or Female Scholar',
      'Full Tajweed & Makharij Articulation',
      'Salah & Daily Masnoon Duas Included',
      'Weekly Audio Recitation Feedback',
      'Free Class Rescheduling'
    ]
  },
  {
    id: 'tier-4days',
    name: '4 Days / Week',
    daysPerWeek: '4 Days Weekly (16 Classes / Month)',
    classesPerMonth: 16,
    durationMinutes: 30,
    popular: false,
    prices: {
      USD: 50,
      GBP: 40,
      CAD: 68,
      AUD: 75,
      EUR: 46,
      AED: 185,
      SAR: 190,
      PKR: 14000
    },
    description: 'Accelerated track for rapid Quran reading, active revision, and character building.',
    features: [
      '16 One-on-One 30-min live classes / month',
      'Senior Certified Quran Faculty',
      'Deep Tajweed & Tarteel Focus',
      'Selected Surah Memorization',
      'Direct WhatsApp Parent Updates',
      'Course Completion Certificate'
    ]
  },
  {
    id: 'tier-5days',
    name: '5 Days / Week',
    daysPerWeek: '5 Days Weekly (20 Classes / Month)',
    classesPerMonth: 20,
    durationMinutes: 30,
    popular: false,
    prices: {
      USD: 60,
      GBP: 48,
      CAD: 82,
      AUD: 90,
      EUR: 55,
      AED: 220,
      SAR: 225,
      PKR: 16800
    },
    description: 'Intensive daily Quran Reading with Tajweed and Hifz-ul-Quran memorization track.',
    features: [
      '20 One-on-One 30-min live classes / month',
      'Hafiz/Hafiza Mentor with verified Ijazah',
      'Daily 3-part Hifz Formula (Sabaq, Sabqi, Manzil)',
      'Islamic Studies & Seerah Lessons',
      'Quarterly Sanad Evaluation',
      'Highest Priority Scheduling'
    ]
  },
  {
    id: 'tier-weekend',
    name: 'Weekend Special',
    daysPerWeek: 'Sat & Sun (8 Classes / Month - 45 Mins)',
    classesPerMonth: 8,
    durationMinutes: 45,
    popular: false,
    prices: {
      USD: 35,
      GBP: 28,
      CAD: 48,
      AUD: 52,
      EUR: 32,
      AED: 130,
      SAR: 135,
      PKR: 9800
    },
    description: 'Extended 45-minute sessions tailored for busy school-going kids on weekends.',
    features: [
      '8 Extended 45-min live classes on Sat & Sun',
      'Ideal for busy weekday school schedules',
      'Interactive visual whiteboard learning',
      'Islamic Quiz & Character Stories',
      'Parent Progress Summaries'
    ]
  }
];

export const FEE_PLANS_DATA: FeePlan[] = [
  {
    id: 'quran-reading-plan',
    title: 'Quran Reading & Qaida',
    subtitle: 'Ideal for beginners, kids, and students starting basic Arabic reading and short Surahs',
    recommendedFor: 'Young learners & foundational students',
    popular: false,
    daysPerWeek: '2 to 3 Days / Week',
    durationPerClass: '30 Minutes per session',
    classFormat: '1-on-1 Dedicated certified teacher',
    pricingNote: 'Starting from $30 / mo (£24)',
    monthlyPriceStarting: {
      USD: 30,
      GBP: 24,
      CAD: 40,
      AUD: 45,
      EUR: 28,
      AED: 110,
      SAR: 115,
      PKR: 8500
    },
    features: [
      'Personalized 1-on-1 live session with certified tutor',
      'Free high-resolution digital Noorani Qaida & books',
      'Flexible class schedule (Morning, Evening & Weekends)',
      'Quarterly progress report & parent-teacher conference',
      'Salah training & daily Masnoon Duas included',
      'Makeup classes for notified absences',
      'Dedicated female tutor available upon request'
    ]
  },
  {
    id: 'tajweed-quran-plan',
    title: 'Tajweed & Fluent Quran',
    subtitle: 'Comprehensive Tajweed rules, Makharij articulation, and melodious Tarteel recitation',
    recommendedFor: 'Most popular choice for kids and adults',
    popular: true,
    daysPerWeek: '3 to 5 Days / Week',
    durationPerClass: '30 to 45 Minutes per session',
    classFormat: '1-on-1 Intensive interactive coaching',
    pricingNote: 'Starting from $40 / mo (£32)',
    monthlyPriceStarting: {
      USD: 40,
      GBP: 32,
      CAD: 54,
      AUD: 60,
      EUR: 37,
      AED: 145,
      SAR: 150,
      PKR: 11000
    },
    features: [
      'Comprehensive Tajweed theory & practical recitation',
      'Deep focus on Makharij & Sifaat letter attributes',
      'One-on-one live correction with senior scholars',
      'Audio recitation feedback & recording review',
      'Weekly memorization of selected Surahs & Duas',
      'Certificate of Completion upon course graduation',
      'Priority scheduling and dedicated teacher assignment'
    ]
  },
  {
    id: 'hifz-islamic-studies-plan',
    title: 'Hifz-ul-Quran & Islamic Studies',
    subtitle: 'Intensive memorization track with daily revision cycles (Sabaq, Sabqi, Manzil) & character ethics',
    recommendedFor: 'Committed students & aspiring Huffaz',
    popular: false,
    daysPerWeek: '4 to 6 Days / Week',
    durationPerClass: '45 to 60 Minutes per session',
    classFormat: '1-on-1 Daily mentorship with Hafiz scholar',
    pricingNote: 'Starting from $60 / mo (£48)',
    monthlyPriceStarting: {
      USD: 60,
      GBP: 48,
      CAD: 82,
      AUD: 90,
      EUR: 55,
      AED: 220,
      SAR: 225,
      PKR: 16800
    },
    features: [
      'Rigorous 3-part daily Hifz tracking formula',
      'Dedicated Hafiz/Hafiza mentor with verified Ijazah',
      'Continuous retention tests & quarterly Manzil evaluations',
      'Fiqh, Seerah, and Islamic manners integration',
      'Direct WhatsApp teacher guidance & daily logs',
      'Official graduation ceremony & Hifz Sanad upon completion'
    ]
  }
];
