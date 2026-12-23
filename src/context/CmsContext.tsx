import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { 
  Teacher, 
  Course, 
  Testimonial, 
  AnnouncementItem, 
  SiteSettings, 
  ContactSettings, 
  TrialBookingRecord,
  TrialBookingPayload,
  AdminUser,
  HeaderNavSettings,
  PageTextSettings,
  KidsZoneSettings,
  IslamicResource,
  CustomPage
} from '../types';
import { TEACHERS_DATA } from '../data/teachersData';
import { COURSES_DATA } from '../data/coursesData';
import { TESTIMONIALS_DATA } from '../data/testimonialsData';
import { ISLAMIC_RESOURCES_DATA } from '../data/resourcesData';
import {
  getLocalCollection,
  setLocalCollection,
  getStoredAdminUser
} from '../services/localStore';

// Firebase SDK is heavy and only needed for admin writes/login, so it is
// loaded on demand instead of in the main bundle every visitor downloads.
const saveDocumentToFirestore = async (collectionName: string, docId: string, data: any): Promise<void> => {
  const m = await import('../services/firebase');
  return m.saveDocumentToFirestore(collectionName, docId, data);
};
const deleteDocumentFromFirestore = async (collectionName: string, docId: string): Promise<void> => {
  const m = await import('../services/firebase');
  return m.deleteDocumentFromFirestore(collectionName, docId);
};
const loginAdminUser = async (email: string, pass: string) => {
  const m = await import('../services/firebase');
  return m.loginAdminUser(email, pass);
};
const logoutAdminUser = async (): Promise<void> => {
  const m = await import('../services/firebase');
  return m.logoutAdminUser();
};
import {
  fetchSupabaseTable,
  fetchSupabaseSetting,
  upsertSupabaseRecord,
  deleteSupabaseRecord,
  isSupabaseAvailable,
  SUPABASE_SQL_SCHEMA
} from '../services/supabase';

// Initial Defaults
const DEFAULT_ANNOUNCEMENT: AnnouncementItem = {
  id: 'announcement-primary',
  enabled: true,
  badge: 'NEW ADMISSIONS OPEN 2026',
  text: 'Al Hadi Quran Academy is welcoming new students worldwide. Get 3 Days of Free 1-on-1 Trial Classes!',
  highlightText: 'Book Free Trial',
  linkText: 'Book Free Trial',
  linkUrl: '/courses/',
  type: 'promo',
  updatedAt: new Date().toISOString()
};

const DEFAULT_SITE_SETTINGS: SiteSettings = {
  branding: { siteTitle: 'Al Hadi Quran Academy', metaDescription: 'Online Quran classes with certified tutors and scholars for kids, adults and sisters worldwide.' },
  academyName: 'Al Hadi Quran Academy',
  tagline: 'Premier Online Quran & Islamic Studies Academy',
  heroBadge: '✨ Premier Global Online Quran Academy',
  heroHeading: 'Learn the Holy Quran Online with Certified Tutors',
  heroSubheading: 'Authentic 1-on-1 Quran, Tajweed, Hifz, and Islamic Studies for children, adults, and sisters worldwide with flexible schedules and certified male and female scholars.',
  heroImageUrl: '/hero-pic.png?v=official-hadi-2026',
  stats: {
    studentsCount: '1,000+',
    countriesCount: '25+',
    satisfactionRate: '99%',
    certifiedTeachersCount: '50+',
    hifzGraduates: '120+'
  },
  dailyAyah: {
    arabic: 'وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا',
    translation: 'And recite the Quran with measured recitation.',
    surahRef: 'Surah Al-Muzzammil (73:4)'
  },
  aboutVision: 'To be the most trusted and empathetic online Quranic sanctuary globally, instilling authentic Tajweed, deep spiritual connection, and noble Islamic character across every generation.',
  aboutMission: 'Connecting Muslim families with certified Alim/Alimah and Qari scholars worldwide through structured, personalized, and interactive digital classrooms.'
};

const DEFAULT_CONTACT_SETTINGS: ContactSettings = {
  primaryPhone: '+92 332 4875992',
  displayPhone: '+92 332 4875992',
  whatsappNumber: '923324875992',
  whatsappDirectUrl: 'https://wa.me/923324875992',
  primaryEmail: 'alhadiquran.com@gmail.com',
  admissionsEmail: 'admissions@alhadiquran.com',
  officeAddress: 'F-6/4 Blue Area Islamabad',
  officeHours: '24 Hours / 7 Days a Week (Worldwide Timezones Covered)',
  socialLinks: {
    facebook: 'https://facebook.com/alhadiquranacademy',
    instagram: 'https://instagram.com/alhadiquranacademy',
    youtube: 'https://youtube.com/@alhadiquranacademy'
  }
};

const DEFAULT_HEADER_NAV: HeaderNavSettings = {
  topBarEnabled: true,
  announcementEnabled: true,
  ctaButtonText: 'Book Free Trial',
  ctaButtonUrl: '/courses/',
  phoneDisplay: '+92 332 4875992',
  emailDisplay: 'alhadiquran.com@gmail.com',
  navItems: [
    { id: 'courses', label: 'Courses', path: '/courses/', enabled: true },
    { id: 'teachers', label: 'Teachers', path: '/teachers/', enabled: true },
    { id: 'kids-zone', label: 'Kids', path: '/kids-zone/', enabled: true },
    { id: 'fee', label: 'Fees', path: '/fees/', enabled: true },
    { id: 'resources', label: 'Resources', path: '/resources/', enabled: true },
    { id: 'about', label: 'About', path: '/about/', enabled: true },
    { id: 'contact', label: 'Contact', path: '/contact/', enabled: true }
  ]
};

const DEFAULT_PAGE_TEXT: PageTextSettings = {
  courses: {
    badge: 'Curriculum & Programs',
    title: 'Certified Online Quran & Islamic Courses',
    subtitle: 'From foundational Noorani Qaida for young beginners to advanced Tajweed and complete Tahfeez-ul-Quran.'
  },
  teachers: {
    badge: 'Certified Faculty',
    title: 'Meet Our Certified Islamic Scholars & Qaris',
    subtitle: 'Handpicked, background-verified Alim, Alimah, and Ijazah-holding Qaris dedicated to your family spiritual progress.'
  },
  fee: {
    badge: 'Transparent & Accessible',
    title: 'Flexible & Affordable Monthly Fee Plans',
    subtitle: '100% money-back satisfaction guarantee, sibling discounts, and no registration or hidden fees.',
    guaranteeText: '3 Days Free 1-on-1 Trial • Cancel Anytime • Full Refund If Not Satisfied'
  },
  resources: {
    badge: 'Authentic Islamic Library',
    title: 'Free Quranic, Hadith & Student Learning Resources',
    subtitle: 'Explore daily duas, step-by-step prayer guides, authentic Hadith, and interactive children worksheets.'
  },
  kidsZone: {
    badge: 'Exciting & Educational',
    title: 'Welcome to the Al Hadi Kids Learning Sanctuary',
    subtitle: 'Interactive games, quizzes, flip-card worksheets, and cheerful daily du’a tutorials built just for children.',
    callout: 'Solve worksheets and quizzes to collect celebratory stars and printable achievement badges!'
  },
  about: {
    badge: 'About Al Hadi Quran Academy',
    title: 'A Modern Sanctuary for Sacred Islamic Learning',
    subtitle: 'Founded to deliver authentic, structured, and warm Quranic education to families across 25+ countries worldwide.'
  },
  contact: {
    badge: '24/7 Global Admissions',
    title: 'Get in Touch with Our Admissions Desk',
    subtitle: 'Have questions about classes, schedules, or teacher matching? Reach us on WhatsApp or submit a request.'
  },
  testimonials: {
    badge: 'Verified Student Reviews',
    title: 'What Our Students & Parents Say',
    subtitle: 'Read heartfelt testimonials from Muslim families around the world who entrust their Quranic education to Al Hadi Quran Academy.'
  }
};

const DEFAULT_KIDS_ZONE: KidsZoneSettings = {
  heroBadge: 'Fun Islamic Learning',
  heroHeading: 'Al Hadi Kids Zone & Activity Club',
  heroSubheading: 'Interactive games, quizzes, 3D flip-card worksheets, and celebratory star rewards!',
  featuredGamesCount: '8',
  activeQuizzesCount: '7',
  enableAudioEffects: true,
  starRewardGoal: 10
};

const DEFAULT_TRIAL_BOOKINGS: TrialBookingRecord[] = [
  {
    id: 'booking-101',
    studentName: 'Zayd Mahmood (Age 8)',
    guardianName: 'Tariq Mahmood',
    email: 'tariq.m@example.co.uk',
    whatsapp: '+44 7911 123456',
    studentAge: '8',
    courseInterested: 'noorani-qaida',
    preferredDays: '3 Days / Week (Mon, Wed, Fri)',
    timezone: 'GMT (London)',
    preferredTime: '5:30 PM UK Time',
    learningGoal: 'Start from Noorani Qaida alphabet with gentle teacher',
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    status: 'contacted',
    adminNotes: 'Assigned trial session with Qazi Sufian. Parent notified on WhatsApp.'
  },
  {
    id: 'booking-102',
    studentName: 'Fatima Al-Zahra',
    guardianName: 'Self (Adult Sister)',
    email: 'fatima.sister@example.com',
    whatsapp: '+1 214 555 0199',
    studentAge: '28',
    courseInterested: 'quran-for-sisters',
    preferredDays: '2 Days / Week (Weekends)',
    timezone: 'CST (Texas, USA)',
    preferredTime: 'Morning 10:00 AM CST',
    learningGoal: 'Tajweed correction and Surah Al-Baqarah fluency',
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    status: 'new',
    adminNotes: 'Requested female scholar (Alimah). Send WhatsApp introductory schedule.'
  }
];

interface CmsContextType {
  // State
  teachers: Teacher[];
  courses: Course[];
  testimonials: Testimonial[];
  announcement: AnnouncementItem;
  siteSettings: SiteSettings;
  contactSettings: ContactSettings;
  headerNavSettings: HeaderNavSettings;
  pageTextSettings: PageTextSettings;
  kidsZoneSettings: KidsZoneSettings;
  resources: IslamicResource[];
  customPages: CustomPage[];
  trialBookings: TrialBookingRecord[];
  adminUser: AdminUser | null;
  isLoading: boolean;
  
  // Auth
  login: (email: string, pass: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
  
  // Teachers CRUD
  addTeacher: (teacher: Omit<Teacher, 'id'>) => Promise<Teacher>;
  updateTeacher: (id: string, teacher: Partial<Teacher>) => Promise<void>;
  deleteTeacher: (id: string) => Promise<void>;
  
  // Courses CRUD
  addCourse: (course: Omit<Course, 'id'>) => Promise<Course>;
  updateCourse: (id: string, course: Partial<Course>) => Promise<void>;
  deleteCourse: (id: string) => Promise<void>;
  
  // Testimonials CRUD
  addTestimonial: (test: Omit<Testimonial, 'id'>) => Promise<Testimonial>;
  updateTestimonial: (id: string, test: Partial<Testimonial>) => Promise<void>;
  deleteTestimonial: (id: string) => Promise<void>;
  
  // Announcements
  updateAnnouncement: (announcement: Partial<AnnouncementItem>) => Promise<void>;
  
  // Site Settings
  updateSiteSettings: (settings: Partial<SiteSettings>) => Promise<void>;
  
  // Contact Settings
  updateContactSettings: (settings: Partial<ContactSettings>) => Promise<void>;

  // Header & Navigation Settings
  updateHeaderNavSettings: (settings: Partial<HeaderNavSettings>) => Promise<void>;

  // Page Text Settings
  updatePageTextSettings: (settings: Partial<PageTextSettings>) => Promise<void>;

  // Kids Zone Settings
  updateKidsZoneSettings: (settings: Partial<KidsZoneSettings>) => Promise<void>;

  // Resources CRUD
  addResource: (resource: Omit<IslamicResource, 'id'>) => Promise<IslamicResource>;
  updateResource: (id: string, resource: Partial<IslamicResource>) => Promise<void>;
  deleteResource: (id: string) => Promise<void>;

  // Custom Pages / Page Builder
  addCustomPage: (page: Omit<CustomPage, 'id' | 'updatedAt'>) => Promise<CustomPage>;
  updateCustomPage: (id: string, page: Partial<CustomPage>) => Promise<void>;
  deleteCustomPage: (id: string) => Promise<void>;
  
  // Bookings
  addTrialBooking: (booking: TrialBookingPayload) => Promise<TrialBookingRecord>;
  updateBookingStatus: (id: string, status: TrialBookingRecord['status'], notes?: string) => Promise<void>;
  deleteTrialBooking: (id: string) => Promise<void>;
  
  // Global Actions
  resetToFactoryDefaults: () => void;
  exportBackupJson: () => string;
  importBackupJson: (jsonString: string) => boolean;
  syncAllToSupabase: () => Promise<{ success: boolean; count: number; message: string }>;
}

const CmsContext = createContext<CmsContextType | null>(null);

export const CmsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [teachers, setTeachers] = useState<Teacher[]>(() => {
    const loaded = getLocalCollection('teachers', TEACHERS_DATA);
    const sanitized = loaded.map(t => {
      const match = TEACHERS_DATA.find(d => d.id === t.id);
      if (match) {
        const isUnsplash = !t.photoUrl || t.photoUrl.includes('unsplash.com') || t.photoUrl.includes('photo-');
        return {
          ...match,
          ...t,
          photoUrl: isUnsplash ? match.photoUrl : t.photoUrl
        };
      }
      return t;
    });
    // Ensure all default faculty profiles are present
    for (const defT of TEACHERS_DATA) {
      if (!sanitized.some(s => s.id === defT.id)) {
        sanitized.push(defT);
      }
    }
    return sanitized;
  });

  const [courses, setCourses] = useState<Course[]>(() => 
    getLocalCollection('courses', COURSES_DATA)
  );

  const [testimonials, setTestimonials] = useState<Testimonial[]>(() => 
    getLocalCollection('testimonials', TESTIMONIALS_DATA)
  );

  const [announcement, setAnnouncement] = useState<AnnouncementItem>(() => 
    getLocalCollection('announcement', DEFAULT_ANNOUNCEMENT)
  );

  const [siteSettings, setSiteSettings] = useState<SiteSettings>(() => {
    const loaded = getLocalCollection('site_settings', DEFAULT_SITE_SETTINGS);
    if (!loaded.heroImageUrl) {
      loaded.heroImageUrl = '/hero-pic.png';
    }
    return loaded;
  });

  const [contactSettings, setContactSettings] = useState<ContactSettings>(() => {
    const loaded = getLocalCollection('contact_settings', DEFAULT_CONTACT_SETTINGS);
    if (!loaded.officeAddress) {
      loaded.officeAddress = 'F-6/4 Blue Area Islamabad';
    }
    return loaded;
  });

  const [headerNavSettings, setHeaderNavSettings] = useState<HeaderNavSettings>(() => 
    getLocalCollection('header_nav', DEFAULT_HEADER_NAV)
  );

  const [pageTextSettings, setPageTextSettings] = useState<PageTextSettings>(() => 
    getLocalCollection('page_text', DEFAULT_PAGE_TEXT)
  );

  const [kidsZoneSettings, setKidsZoneSettings] = useState<KidsZoneSettings>(() => 
    getLocalCollection('kids_zone', DEFAULT_KIDS_ZONE)
  );

  const [resources, setResources] = useState<IslamicResource[]>(() => 
    getLocalCollection('resources', ISLAMIC_RESOURCES_DATA)
  );

  const [customPages, setCustomPages] = useState<CustomPage[]>(() =>
    getLocalCollection('custom_pages', [])
  );

  const [trialBookings, setTrialBookings] = useState<TrialBookingRecord[]>(() => 
    getLocalCollection('trial_bookings', DEFAULT_TRIAL_BOOKINGS)
  );

  const [adminUser, setAdminUser] = useState<AdminUser | null>(() => {
    const stored = getStoredAdminUser();
    if (stored) {
      return {
        uid: stored.uid,
        email: stored.email,
        displayName: 'Academy Admin',
        role: 'super_admin'
      };
    }
    return null;
  });

  const [isLoading, setIsLoading] = useState(false);

  // Initial fetch from Supabase (if tables exist)
  useEffect(() => {
    let isMounted = true;

    const loadFromSupabase = async () => {
      if (!isSupabaseAvailable) return;
      try {
        const [
          remoteTeachers,
          remoteCourses,
          remoteTestimonials,
          remoteAnnouncement,
          remoteSite,
          remoteContact,
          remoteCustomPages,
          remoteHeaderNav,
          remotePageText,
          remoteKidsZone,
          remoteResources,
          remoteBookings
        ] = await Promise.all([
          fetchSupabaseTable<Teacher[]>('teachers', teachers),
          fetchSupabaseTable<Course[]>('courses', courses),
          fetchSupabaseTable<Testimonial[]>('testimonials', testimonials),
          fetchSupabaseSetting<AnnouncementItem>('announcements', 'primary', announcement),
          fetchSupabaseSetting<SiteSettings>('site_settings', 'site', siteSettings),
          fetchSupabaseSetting<ContactSettings>('contact_settings', 'contact', contactSettings),
          fetchSupabaseTable<CustomPage[]>('site_pages', customPages),
          fetchSupabaseSetting<{data: HeaderNavSettings}>('cms_settings', 'header_nav', { data: headerNavSettings }),
          fetchSupabaseSetting<{data: PageTextSettings}>('cms_settings', 'page_text', { data: pageTextSettings }),
          fetchSupabaseSetting<{data: KidsZoneSettings}>('cms_settings', 'kids_zone', { data: kidsZoneSettings }),
          fetchSupabaseTable<IslamicResource[]>('resources', resources),
          adminUser ? fetchSupabaseTable<TrialBookingRecord[]>('trial_bookings', trialBookings) : Promise.resolve(trialBookings)
        ]);

        if (isMounted) {
          if (remoteTeachers && remoteTeachers.length > 0) setTeachers(remoteTeachers);
          if (remoteCourses && remoteCourses.length > 0) setCourses(remoteCourses);
          if (remoteTestimonials && remoteTestimonials.length > 0) setTestimonials(remoteTestimonials);
          if (remoteAnnouncement && remoteAnnouncement.text) setAnnouncement(remoteAnnouncement);
          if (remoteSite && remoteSite.academyName) setSiteSettings(remoteSite);
          if (remoteContact && remoteContact.primaryPhone) setContactSettings(remoteContact);
          if (remoteCustomPages && remoteCustomPages.length > 0) setCustomPages(remoteCustomPages);
          if (remoteHeaderNav?.data) setHeaderNavSettings(remoteHeaderNav.data);
          if (remotePageText?.data) setPageTextSettings(remotePageText.data);
          if (remoteKidsZone?.data) setKidsZoneSettings(remoteKidsZone.data);
          if (remoteResources && remoteResources.length > 0) setResources(remoteResources);
          if (remoteBookings && remoteBookings.length > 0) setTrialBookings(remoteBookings);
        }
      } catch (err) {
        console.warn('[CMS Supabase Load] Initial fetch note:', err);
      }
    };

    loadFromSupabase();

    return () => {
      isMounted = false;
    };
  }, []);

  // Sync to local storage whenever state updates
  useEffect(() => {
    setLocalCollection('teachers', teachers);
  }, [teachers]);

  useEffect(() => {
    setLocalCollection('courses', courses);
  }, [courses]);

  useEffect(() => {
    setLocalCollection('testimonials', testimonials);
  }, [testimonials]);

  useEffect(() => {
    setLocalCollection('announcement', announcement);
  }, [announcement]);

  useEffect(() => {
    setLocalCollection('site_settings', siteSettings);
  }, [siteSettings]);

  useEffect(() => {
    setLocalCollection('contact_settings', contactSettings);
  }, [contactSettings]);

  useEffect(() => {
    setLocalCollection('header_nav', headerNavSettings);
  }, [headerNavSettings]);

  useEffect(() => {
    setLocalCollection('page_text', pageTextSettings);
  }, [pageTextSettings]);

  useEffect(() => {
    setLocalCollection('kids_zone', kidsZoneSettings);
  }, [kidsZoneSettings]);

  useEffect(() => {
    setLocalCollection('resources', resources);
  }, [resources]);

  useEffect(() => {
    setLocalCollection('custom_pages', customPages);
  }, [customPages]);

  useEffect(() => {
    setLocalCollection('trial_bookings', trialBookings);
  }, [trialBookings]);

  // Real-time synchronization across all tabs and components
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (!e.newValue) return;
      try {
        const parsed = JSON.parse(e.newValue);
        if (e.key === 'alhadi_cms_site_settings') setSiteSettings(parsed);
        if (e.key === 'alhadi_cms_contact_settings') setContactSettings(parsed);
        if (e.key === 'alhadi_cms_teachers') setTeachers(parsed);
        if (e.key === 'alhadi_cms_courses') setCourses(parsed);
        if (e.key === 'alhadi_cms_page_text') setPageTextSettings(parsed);
        if (e.key === 'alhadi_cms_header_nav') setHeaderNavSettings(parsed);
        if (e.key === 'alhadi_cms_testimonials') setTestimonials(parsed);
        if (e.key === 'alhadi_cms_announcement') setAnnouncement(parsed);
        if (e.key === 'alhadi_cms_kids_zone') setKidsZoneSettings(parsed);
        if (e.key === 'alhadi_cms_resources') setResources(parsed);
        if (e.key === 'alhadi_cms_custom_pages') setCustomPages(parsed);
      } catch (err) {
        console.error('Failed to parse storage update:', err);
      }
    };

    const handleCustomSync = (e: any) => {
      const { collectionName, data } = e.detail || {};
      if (!data) return;
      if (collectionName === 'site_settings') setSiteSettings(data);
      else if (collectionName === 'contact_settings') setContactSettings(data);
      else if (collectionName === 'teachers') setTeachers(data);
      else if (collectionName === 'courses') setCourses(data);
      else if (collectionName === 'page_text') setPageTextSettings(data);
      else if (collectionName === 'header_nav') setHeaderNavSettings(data);
      else if (collectionName === 'testimonials') setTestimonials(data);
      else if (collectionName === 'announcement') setAnnouncement(data);
      else if (collectionName === 'kids_zone') setKidsZoneSettings(data);
      else if (collectionName === 'resources') setResources(data);
      else if (collectionName === 'custom_pages') setCustomPages(data);
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('alhadi_cms_storage_update', handleCustomSync);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('alhadi_cms_storage_update', handleCustomSync);
    };
  }, []);

  const saveCloudRecord = async (tableName: string, record: any) => {
    if (!isSupabaseAvailable) {
      throw new Error('Cloud CMS is not connected to Supabase. The change was not saved globally.');
    }
    const ok = await upsertSupabaseRecord(tableName, record);
    if (!ok) throw new Error(`Supabase could not save ${tableName}. Check that the CMS SQL migration has been run.`);
  };

  const deleteCloudRecord = async (tableName: string, id: string) => {
    if (!isSupabaseAvailable) throw new Error('Cloud CMS is not connected to Supabase.');
    const ok = await deleteSupabaseRecord(tableName, id);
    if (!ok) throw new Error(`Supabase could not delete ${tableName}.`);
  };

  // Auth Operations
  const login = async (email: string, pass: string) => {
    setIsLoading(true);
    try {
      const res = await loginAdminUser(email, pass);
      if (res.success && res.user) {
        const userObj: AdminUser = {
          uid: res.user.uid,
          email: res.user.email,
          displayName: 'Ubaid Ullah (Academy Owner)',
          role: 'super_admin',
          lastLoginAt: new Date().toISOString()
        };
        setAdminUser(userObj);
        setIsLoading(false);
        return { success: true };
      }
      setIsLoading(false);
      return { success: false, error: res.error || 'Authentication failed' };
    } catch (err: any) {
      setIsLoading(false);
      return { success: false, error: err.message || 'An error occurred during login' };
    }
  };

  const logout = async () => {
    await logoutAdminUser();
    setAdminUser(null);
  };

  // Teachers CRUD
  const addTeacher = async (data: Omit<Teacher, 'id'>) => {
    const newId = `teacher-${Date.now()}`;
    const newTeacher: Teacher = { ...data, id: newId };
    const updated = [newTeacher, ...teachers];
    setTeachers(updated);
    await Promise.all([
      saveDocumentToFirestore('teachers', newId, newTeacher),
      upsertSupabaseRecord('teachers', newTeacher)
    ]);
    return newTeacher;
  };

  const updateTeacher = async (id: string, data: Partial<Teacher>) => {
    const updated = teachers.map(t => t.id === id ? { ...t, ...data } : t);
    setTeachers(updated);
    const target = updated.find(t => t.id === id);
    if (target) {
      await Promise.all([
        saveDocumentToFirestore('teachers', id, target),
        upsertSupabaseRecord('teachers', target)
      ]);
    }
  };

  const deleteTeacher = async (id: string) => {
    const updated = teachers.filter(t => t.id !== id);
    setTeachers(updated);
    await Promise.all([
      deleteDocumentFromFirestore('teachers', id),
      deleteSupabaseRecord('teachers', id)
    ]);
  };

  // Courses CRUD
  const addCourse = async (data: Omit<Course, 'id'>) => {
    const newId = data.slug || `course-${Date.now()}`;
    const newCourse: Course = { ...data, id: newId };
    const updated = [...courses, newCourse];
    setCourses(updated);
    await Promise.all([
      saveDocumentToFirestore('courses', newId, newCourse),
      upsertSupabaseRecord('courses', newCourse)
    ]);
    return newCourse;
  };

  const updateCourse = async (id: string, data: Partial<Course>) => {
    const updated = courses.map(c => c.id === id || c.slug === id ? { ...c, ...data } : c);
    setCourses(updated);
    const target = updated.find(c => c.id === id || c.slug === id);
    if (target) {
      await Promise.all([
        saveDocumentToFirestore('courses', target.id, target),
        upsertSupabaseRecord('courses', target)
      ]);
    }
  };

  const deleteCourse = async (id: string) => {
    const updated = courses.filter(c => c.id !== id && c.slug !== id);
    setCourses(updated);
    await Promise.all([
      deleteDocumentFromFirestore('courses', id),
      deleteSupabaseRecord('courses', id)
    ]);
  };

  // Testimonials CRUD
  const addTestimonial = async (data: Omit<Testimonial, 'id'>) => {
    const newId = `testimonial-${Date.now()}`;
    const newTestimonial: Testimonial = { ...data, id: newId };
    const updated = [newTestimonial, ...testimonials];
    setTestimonials(updated);
    await Promise.all([
      saveDocumentToFirestore('testimonials', newId, newTestimonial),
      upsertSupabaseRecord('testimonials', newTestimonial)
    ]);
    return newTestimonial;
  };

  const updateTestimonial = async (id: string, data: Partial<Testimonial>) => {
    const updated = testimonials.map(t => t.id === id ? { ...t, ...data } : t);
    setTestimonials(updated);
    const target = updated.find(t => t.id === id);
    if (target) {
      await Promise.all([
        saveDocumentToFirestore('testimonials', id, target),
        upsertSupabaseRecord('testimonials', target)
      ]);
    }
  };

  const deleteTestimonial = async (id: string) => {
    const updated = testimonials.filter(t => t.id !== id);
    setTestimonials(updated);
    await Promise.all([
      deleteDocumentFromFirestore('testimonials', id),
      deleteSupabaseRecord('testimonials', id)
    ]);
  };

  // Announcement
  const updateAnnouncement = async (data: Partial<AnnouncementItem>) => {
    const updated: AnnouncementItem = { 
      ...announcement, 
      ...data, 
      id: 'primary',
      updatedAt: new Date().toISOString() 
    };
    setAnnouncement(updated);
    await Promise.all([
      saveDocumentToFirestore('announcements', 'primary', updated),
      upsertSupabaseRecord('announcements', updated)
    ]);
  };

  // Site Settings
  const updateSiteSettings = async (data: Partial<SiteSettings>) => {
    const updated: SiteSettings = { ...siteSettings, ...data, id: 'site' as any };
    setSiteSettings(updated);
    await Promise.all([
      saveDocumentToFirestore('settings', 'site', updated),
      upsertSupabaseRecord('site_settings', updated)
    ]);
  };

  // Contact Settings
  const updateContactSettings = async (data: Partial<ContactSettings>) => {
    const updated: ContactSettings = { ...contactSettings, ...data, id: 'contact' as any };
    setContactSettings(updated);
    await Promise.all([
      saveDocumentToFirestore('settings', 'contact', updated),
      upsertSupabaseRecord('contact_settings', updated)
    ]);
  };

  // Header Nav Settings
  const updateHeaderNavSettings = async (data: Partial<HeaderNavSettings>) => {
    const updated: HeaderNavSettings = { ...headerNavSettings, ...data };
    setHeaderNavSettings(updated);
    setLocalCollection('header_nav', updated);
    await saveCloudRecord('cms_settings', { id: 'header_nav', data: updated });
  };

  // Page Text Settings
  const updatePageTextSettings = async (data: Partial<PageTextSettings>) => {
    const updated: PageTextSettings = { ...pageTextSettings, ...data };
    setPageTextSettings(updated);
    setLocalCollection('page_text', updated);
    await saveCloudRecord('cms_settings', { id: 'page_text', data: updated });
  };

  // Kids Zone Settings
  const updateKidsZoneSettings = async (data: Partial<KidsZoneSettings>) => {
    const updated: KidsZoneSettings = { ...kidsZoneSettings, ...data };
    setKidsZoneSettings(updated);
    setLocalCollection('kids_zone', updated);
    await saveCloudRecord('cms_settings', { id: 'kids_zone', data: updated });
  };

  // Resources CRUD
  const addResource = async (data: Omit<IslamicResource, 'id'>) => {
    const newRes: IslamicResource = {
      ...data,
      id: `res-${Date.now()}`
    };
    const updated = [newRes, ...resources];
    setResources(updated);
    setLocalCollection('resources', updated);
    await saveCloudRecord('resources', newRes);
    return newRes;
  };

  const updateResource = async (id: string, data: Partial<IslamicResource>) => {
    const updated = resources.map(r => r.id === id ? { ...r, ...data } : r);
    setResources(updated);
    setLocalCollection('resources', updated);
    const target = updated.find(r => r.id === id);
    if (target) await saveCloudRecord('resources', target);
  };

  const deleteResource = async (id: string) => {
    const updated = resources.filter(r => r.id !== id);
    setResources(updated);
    setLocalCollection('resources', updated);
    await deleteCloudRecord('resources', id);
  };

  // Custom Pages / Page Builder
  const addCustomPage = async (data: Omit<CustomPage, 'id' | 'updatedAt'>) => {
    const newPage: CustomPage = { ...data, id: `page-${Date.now()}`, updatedAt: new Date().toISOString() };
    const updated = [newPage, ...customPages];
    setCustomPages(updated);
    setLocalCollection('custom_pages', updated);
    await saveCloudRecord('site_pages', newPage);
    return newPage;
  };

  const updateCustomPage = async (id: string, data: Partial<CustomPage>) => {
    const target = customPages.find(p => p.id === id);
    if (!target) return;
    const updatedPage = { ...target, ...data, updatedAt: new Date().toISOString() };
    const updated = customPages.map(p => p.id === id ? updatedPage : p);
    setCustomPages(updated);
    setLocalCollection('custom_pages', updated);
    await saveCloudRecord('site_pages', updatedPage);
  };

  const deleteCustomPage = async (id: string) => {
    const updated = customPages.filter(p => p.id !== id);
    setCustomPages(updated);
    setLocalCollection('custom_pages', updated);
    await deleteCloudRecord('site_pages', id);
  };

  // Bookings
  const addTrialBooking = async (data: TrialBookingPayload) => {
    const newBooking: TrialBookingRecord = {
      ...data,
      id: `booking-${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: 'new'
    };
    const updated = [newBooking, ...trialBookings];
    setTrialBookings(updated);
    await Promise.all([
      saveDocumentToFirestore('trial_bookings', newBooking.id, newBooking),
      upsertSupabaseRecord('trial_bookings', newBooking)
    ]);
    return newBooking;
  };

  const updateBookingStatus = async (id: string, status: TrialBookingRecord['status'], notes?: string) => {
    const updated = trialBookings.map(b => 
      b.id === id 
        ? { ...b, status, ...(notes !== undefined ? { adminNotes: notes } : {}) } 
        : b
    );
    setTrialBookings(updated);
    const target = updated.find(b => b.id === id);
    if (target) {
      await Promise.all([
        saveDocumentToFirestore('trial_bookings', id, target),
        upsertSupabaseRecord('trial_bookings', target)
      ]);
    }
  };

  const deleteTrialBooking = async (id: string) => {
    const updated = trialBookings.filter(b => b.id !== id);
    setTrialBookings(updated);
    await Promise.all([
      deleteDocumentFromFirestore('trial_bookings', id),
      deleteSupabaseRecord('trial_bookings', id)
    ]);
  };

  // Sync All Local State to Supabase
  const syncAllToSupabase = async (): Promise<{ success: boolean; count: number; message: string }> => {
    let syncedCount = 0;
    try {
      // Courses
      for (const course of courses) {
        await saveCloudRecord('courses', course);
        syncedCount++;
      }
      // Teachers
      for (const teacher of teachers) {
        await saveCloudRecord('teachers', teacher);
        syncedCount++;
      }
      // Testimonials
      for (const testimonial of testimonials) {
        await saveCloudRecord('testimonials', testimonial);
        syncedCount++;
      }
      // Announcement
      await saveCloudRecord('announcements', { ...announcement, id: 'primary' });
      syncedCount++;
      // Site Settings
      await saveCloudRecord('site_settings', { ...siteSettings, id: 'site' });
      syncedCount++;
      // Contact Settings
      await saveCloudRecord('contact_settings', { ...contactSettings, id: 'contact' });
      syncedCount++;
      // Generic CMS settings
      await saveCloudRecord('cms_settings', { id: 'header_nav', data: headerNavSettings }); syncedCount++;
      await saveCloudRecord('cms_settings', { id: 'page_text', data: pageTextSettings }); syncedCount++;
      await saveCloudRecord('cms_settings', { id: 'kids_zone', data: kidsZoneSettings }); syncedCount++;
      // Islamic Resources
      for (const resource of resources) {
        await saveCloudRecord('resources', resource);
        syncedCount++;
      }
      // Custom Pages
      for (const page of customPages) {
        await saveCloudRecord('site_pages', page);
        syncedCount++;
      }
      // Trial Bookings
      for (const booking of trialBookings) {
        await saveCloudRecord('trial_bookings', booking);
        syncedCount++;
      }

      return {
        success: true,
        count: syncedCount,
        message: `Successfully synchronized ${syncedCount} academy items to Supabase cloud database!`
      };
    } catch (err: any) {
      return {
        success: false,
        count: syncedCount,
        message: err.message || 'Error occurred while syncing to Supabase'
      };
    }
  };

  // Factory Reset
  const resetToFactoryDefaults = () => {
    setTeachers(TEACHERS_DATA);
    setCourses(COURSES_DATA);
    setTestimonials(TESTIMONIALS_DATA);
    setAnnouncement(DEFAULT_ANNOUNCEMENT);
    setSiteSettings(DEFAULT_SITE_SETTINGS);
    setContactSettings(DEFAULT_CONTACT_SETTINGS);
    setHeaderNavSettings(DEFAULT_HEADER_NAV);
    setPageTextSettings(DEFAULT_PAGE_TEXT);
    setKidsZoneSettings(DEFAULT_KIDS_ZONE);
    setResources(ISLAMIC_RESOURCES_DATA);
    setCustomPages([]);
    setTrialBookings(DEFAULT_TRIAL_BOOKINGS);

    setLocalCollection('teachers', TEACHERS_DATA);
    setLocalCollection('courses', COURSES_DATA);
    setLocalCollection('testimonials', TESTIMONIALS_DATA);
    setLocalCollection('announcement', DEFAULT_ANNOUNCEMENT);
    setLocalCollection('site_settings', DEFAULT_SITE_SETTINGS);
    setLocalCollection('contact_settings', DEFAULT_CONTACT_SETTINGS);
    setLocalCollection('header_nav', DEFAULT_HEADER_NAV);
    setLocalCollection('page_text', DEFAULT_PAGE_TEXT);
    setLocalCollection('kids_zone', DEFAULT_KIDS_ZONE);
    setLocalCollection('resources', ISLAMIC_RESOURCES_DATA);
    setLocalCollection('custom_pages', []);
    setLocalCollection('trial_bookings', DEFAULT_TRIAL_BOOKINGS);
  };

  // Export JSON Backup
  const exportBackupJson = (): string => {
    const backupObj = {
      exportDate: new Date().toISOString(),
      version: '1.0.0',
      teachers,
      courses,
      testimonials,
      announcement,
      siteSettings,
      contactSettings,
      customPages,
      trialBookings
    };
    return JSON.stringify(backupObj, null, 2);
  };

  // Import JSON Backup
  const importBackupJson = (jsonString: string): boolean => {
    try {
      const data = JSON.parse(jsonString);
      if (data.teachers && Array.isArray(data.teachers)) setTeachers(data.teachers);
      if (data.courses && Array.isArray(data.courses)) setCourses(data.courses);
      if (data.testimonials && Array.isArray(data.testimonials)) setTestimonials(data.testimonials);
      if (data.announcement) setAnnouncement(data.announcement);
      if (data.siteSettings) setSiteSettings(data.siteSettings);
      if (data.contactSettings) setContactSettings(data.contactSettings);
      if (data.customPages && Array.isArray(data.customPages)) setCustomPages(data.customPages);
      if (data.trialBookings && Array.isArray(data.trialBookings)) setTrialBookings(data.trialBookings);
      return true;
    } catch (err) {
      console.error('[CMS Backup Import] Error importing JSON:', err);
      return false;
    }
  };

  return (
    <CmsContext.Provider value={{
      teachers,
      courses,
      testimonials,
      announcement,
      siteSettings,
      contactSettings,
      headerNavSettings,
      pageTextSettings,
      kidsZoneSettings,
      resources,
      customPages,
      trialBookings,
      adminUser,
      isLoading,
      login,
      logout,
      addTeacher,
      updateTeacher,
      deleteTeacher,
      addCourse,
      updateCourse,
      deleteCourse,
      addTestimonial,
      updateTestimonial,
      deleteTestimonial,
      updateAnnouncement,
      updateSiteSettings,
      updateContactSettings,
      updateHeaderNavSettings,
      updatePageTextSettings,
      updateKidsZoneSettings,
      addResource,
      updateResource,
      deleteResource,
      addCustomPage,
      updateCustomPage,
      deleteCustomPage,
      addTrialBooking,
      updateBookingStatus,
      deleteTrialBooking,
      resetToFactoryDefaults,
      exportBackupJson,
      importBackupJson,
      syncAllToSupabase
    }}>
      {children}
    </CmsContext.Provider>
  );
};

export const useCms = (): CmsContextType => {
  const context = useContext(CmsContext);
  if (!context) {
    throw new Error('useCms must be used within a CmsProvider');
  }
  return context;
};
