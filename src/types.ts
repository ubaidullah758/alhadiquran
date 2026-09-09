export interface Course {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: 'foundation' | 'reading' | 'tajweed' | 'memorization' | 'islamic-studies' | 'specialized';
  targetAudience: 'kids' | 'adults' | 'sisters' | 'all';
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels';
  duration: string;
  lessonsCount: string;
  shortDescription: string;
  fullOverview: string;
  whoIsThisFor: string[];
  whatYouWillLearn: string[];
  learningOutcomes: string[];
  classFormat: {
    duration: string;
    schedule: string;
    mode: string;
    teacherRatio: string;
    languages: string[];
  };
  syllabus: {
    module: string;
    title: string;
    topics: string[];
  }[];
  faqs: {
    question: string;
    answer: string;
  }[];
  popular?: boolean;
  featuredOrder?: number;
  iconName: string;
}

export interface Teacher {
  id: string;
  name: string;
  role: string;
  badge?: string;
  photoUrl: string;
  specialization: string[];
  experience: string;
  languages: string[];
  shortBio: string;
  fullBio: string;
  education: string[];
  highlights: string[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface QuizCategory {
  id: string;
  slug: string;
  title: string;
  description: string;
  icon: string;
  difficulty: 'Easy' | 'Medium' | 'Advanced';
  estimatedMinutes: number;
  questions: QuizQuestion[];
}

export interface Worksheet {
  id: string;
  title: string;
  category: 'quran' | 'arabic-alphabet' | 'noorani-qaida' | 'tajweed' | 'salah' | 'duas' | 'manners' | 'ramadan' | 'seerah' | 'kids-activities' | string;
  ageGroup: string;
  topic: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  description: string;
  totalPages: number;
  pagesCount?: string;
  previewArabic?: string;
  icon?: string;
  color?: string;
  highlights?: string[];
  contentPreview?: {
    instructions: string;
    questions: {
      type: 'trace' | 'match' | 'fill-blank' | 'multiple-choice' | 'coloring-prompt';
      prompt: string;
      arabicText?: string;
      transliteration?: string;
      options?: string[];
      answer?: string;
    }[];
  };
}

export type WorksheetItem = Worksheet;

export interface IslamicResource {
  id: string;
  category: 'quran' | 'hadith' | 'duas' | 'salah' | 'seerah' | 'ramadan' | 'manners' | 'prophets' | string;
  title: string;
  subtitle?: string;
  arabic?: string;
  arabicText?: string;
  transliteration?: string;
  translation?: string;
  meaning?: string;
  content?: string;
  reference?: string;
  virtueOrContext?: string;
  benefit?: string;
  occasion?: string;
  audioUrl?: string;
  audioText?: string;
  tags?: string[];
}

export interface ResourceCategoryItem {
  category: string;
  title: string;
  description: string;
  items: IslamicResource[];
}

export interface IslamicGame {
  id: string;
  slug?: string;
  title: string;
  category: string;
  ageRange?: string;
  description: string;
  icon?: string;
  badge?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  country: string;
  flag: string;
  role: 'Parent' | 'Student' | 'Sister Student' | 'Adult Learner' | string;
  courseEnrolled?: string;
  course?: string;
  review: string;
  rating: number;
  verified: boolean;
  date?: string;
}

export interface PricingTier {
  id: string;
  name: string;
  daysPerWeek: string;
  classesPerMonth: number;
  durationMinutes: number;
  popular?: boolean;
  prices: Record<string, number>; // currency code -> monthly amount
  description: string;
  features: string[];
}

export interface FeePlan {
  id: string;
  title: string;
  subtitle: string;
  recommendedFor: string;
  popular?: boolean;
  features: string[];
  classFormat: string;
  daysPerWeek: string;
  durationPerClass: string;
  pricingNote: string;
  monthlyPriceStarting?: Record<string, number>;
}

export interface TrialBookingPayload {
  studentName: string;
  guardianName?: string;
  email: string;
  whatsapp: string;
  studentAge: string;
  courseInterested: string;
  preferredDays: string;
  timezone?: string;
  preferredTime?: string;
  learningGoal?: string;
  message?: string;
}

export interface TrialBookingRecord extends TrialBookingPayload {
  id: string;
  createdAt: string;
  status: 'new' | 'contacted' | 'scheduled' | 'enrolled' | 'archived';
  adminNotes?: string;
}

export interface AnnouncementItem {
  id: string;
  enabled: boolean;
  badge: string;
  text: string;
  highlightText?: string;
  linkText?: string;
  linkUrl?: string;
  type: 'info' | 'promo' | 'alert' | 'event';
  updatedAt?: string;
}

export interface SiteBrandingSettings {
  faviconDataUrl?: string;
  logoUrl?: string;
  siteTitle?: string;
  metaDescription?: string;
  socialImageUrl?: string;
}

export type CustomPageSectionType = 'text' | 'image-text' | 'cards' | 'faq' | 'cta' | 'html';

export interface CustomPageSection {
  id: string;
  type: CustomPageSectionType;
  heading?: string;
  text?: string;
  imageUrl?: string;
  buttonText?: string;
  buttonUrl?: string;
  items?: { title: string; text: string }[];
}

export interface CustomPageCode {
  html: string;
  css?: string;
  js?: string;
}

export interface CustomPageSeo {
  canonicalUrl?: string;
  robotsIndex?: boolean;
  robotsFollow?: boolean;
  ogTitle?: string;
  ogDescription?: string;
  ogImageUrl?: string;
  twitterCard?: 'summary' | 'summary_large_image';
  schemaJsonLd?: string;
  authorName?: string;
  breadcrumbLabel?: string;
  sitemapIncluded?: boolean;
  sitemapPriority?: number;
  changeFrequency?: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
  focusKeyword?: string;
}

export interface CustomPage {
  id: string;
  title: string;
  slug: string;
  navLabel?: string;
  parentNavId?: string;
  showInNavigation: boolean;
  published: boolean;
  editorMode?: 'visual' | 'code';
  code?: CustomPageCode;
  seo?: CustomPageSeo;
  seoTitle?: string;
  metaDescription?: string;
  heroBadge?: string;
  heroHeading?: string;
  heroSubheading?: string;
  heroImageUrl?: string;
  sections: CustomPageSection[];
  updatedAt?: string;
}

export interface SiteSettings {
  branding?: SiteBrandingSettings;
  academyName: string;
  tagline: string;
  heroBadge: string;
  heroHeading: string;
  heroSubheading: string;
  heroImageUrl?: string;
  stats: {
    studentsCount: string;
    countriesCount: string;
    satisfactionRate: string;
    certifiedTeachersCount: string;
    hifzGraduates: string;
    branding?: SiteBrandingSettings;
  };
  dailyAyah: {
    arabic: string;
    translation: string;
    surahRef: string;
  };
  aboutVision: string;
  aboutMission: string;
}

export interface ContactSettings {
  primaryPhone: string;
  displayPhone: string;
  whatsappNumber: string;
  whatsappDirectUrl: string;
  primaryEmail: string;
  admissionsEmail: string;
  officeAddress: string;
  officeHours: string;
  socialLinks: {
    facebook?: string;
    instagram?: string;
    youtube?: string;
    linkedin?: string;
    twitter?: string;
  };
}

export interface AdminUser {
  uid: string;
  email: string;
  displayName?: string;
  role: 'super_admin' | 'admin' | 'editor';
  lastLoginAt?: string;
}

export interface HeaderNavSettings {
  topBarEnabled: boolean;
  announcementEnabled: boolean;
  ctaButtonText: string;
  ctaButtonUrl: string;
  phoneDisplay: string;
  emailDisplay: string;
  navItems: {
    id: string;
    label: string;
    path: string;
    enabled: boolean;
  }[];
}

export interface PageTextSettings {
  courses: { badge: string; title: string; subtitle: string };
  teachers: { badge: string; title: string; subtitle: string };
  fee: { badge: string; title: string; subtitle: string; guaranteeText: string };
  resources: { badge: string; title: string; subtitle: string };
  kidsZone: { badge: string; title: string; subtitle: string; callout: string };
  about: { badge: string; title: string; subtitle: string };
  contact: { badge: string; title: string; subtitle: string };
  testimonials?: { badge: string; title: string; subtitle: string };
}

export interface KidsZoneSettings {
  heroBadge: string;
  heroHeading: string;
  heroSubheading: string;
  featuredGamesCount: string;
  activeQuizzesCount: string;
  enableAudioEffects: boolean;
  starRewardGoal: number;
}
