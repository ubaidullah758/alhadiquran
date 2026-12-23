import { createClient, SupabaseClient } from '@supabase/supabase-js';

const env = (import.meta as unknown as { env?: Record<string, string> }).env || {};

// User's provided Supabase credentials with environment fallback
export const SUPABASE_URL = env.VITE_SUPABASE_URL || 'https://atrktyvbzyosqddrndqf.supabase.co';
export const SUPABASE_ANON_KEY = env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_E0pPCzKYYzkL-Ju7kc54sw_D6Zb5QLd';

// Admission submissions go to the 'Alhadi academy project' where the
// admissions table + admission-receipts bucket were set up. This is pinned
// on purpose: the Vercel env vars point the CMS client at a different
// Supabase project, which has no admissions table/bucket.
export const ADMISSION_SUPABASE_URL = 'https://atrktyvbzyosqddrndqf.supabase.co';
export const ADMISSION_SUPABASE_ANON_KEY = 'sb_publishable_E0pPCzKYYzkL-Ju7kc54sw_D6Zb5QLd';

let supabaseClient: SupabaseClient | null = null;
let isSupabaseAvailable = false;

try {
  if (SUPABASE_URL && SUPABASE_ANON_KEY) {
    supabaseClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
      },
    });
    isSupabaseAvailable = true;
  }
} catch (err) {
  console.warn('[Supabase] Initialization error, falling back to local storage:', err);
}

export { supabaseClient, isSupabaseAvailable };

/**
 * Test connectivity with Supabase
 */
export const testSupabaseConnection = async (): Promise<{ connected: boolean; message: string; error?: any }> => {
  if (!supabaseClient) {
    return { connected: false, message: 'Supabase client is not initialized' };
  }
  try {
    // Try to query site_settings or any table
    const { data, error } = await supabaseClient
      .from('site_settings')
      .select('id')
      .limit(1);

    if (error) {
      // If table doesn't exist yet, connection is still valid, tables just need to be created
      if (error.code === '42P01' || error.message?.includes('does not exist')) {
        return { 
          connected: true, 
          message: 'Connected to Supabase project! (SQL tables need to be created using the schema script)',
          error 
        };
      }
      return { connected: false, message: error.message, error };
    }
    return { connected: true, message: 'Connected and synchronized with Supabase database!' };
  } catch (err: any) {
    return { connected: false, message: err.message || 'Failed to reach Supabase', error: err };
  }
};

/**
 * Fetch table records from Supabase with graceful fallback
 */
export const fetchSupabaseTable = async <T>(tableName: string, fallbackData: T): Promise<T> => {
  if (!supabaseClient) return fallbackData;

  try {
    const { data, error } = await supabaseClient.from(tableName).select('*');
    if (error) {
      console.warn(`[Supabase] Note on table "${tableName}": ${error.message}`);
      return fallbackData;
    }
    if (data && data.length > 0) {
      return data as unknown as T;
    }
  } catch (err) {
    console.warn(`[Supabase] Error fetching ${tableName}:`, err);
  }
  return fallbackData;
};

/**
 * Fetch single row setting from Supabase
 */
export const fetchSupabaseSetting = async <T>(tableName: string, rowId: string, fallbackData: T): Promise<T> => {
  if (!supabaseClient) return fallbackData;

  try {
    const { data, error } = await supabaseClient
      .from(tableName)
      .select('*')
      .eq('id', rowId)
      .single();

    if (error) {
      return fallbackData;
    }
    if (data) {
      return data as unknown as T;
    }
  } catch (err) {
    // ignore
  }
  return fallbackData;
};

/**
 * Upsert a single document/row into Supabase
 */
export const upsertSupabaseRecord = async (tableName: string, record: any): Promise<boolean> => {
  if (!supabaseClient) return false;

  try {
    const payload = { ...record, updated_at: new Date().toISOString() };
    const { error } = await supabaseClient.from(tableName).upsert(payload);
    if (error) {
      console.warn(`[Supabase] Upsert warning for "${tableName}":`, error.message);
      return false;
    }
    return true;
  } catch (err) {
    console.warn(`[Supabase] Upsert failed for "${tableName}":`, err);
    return false;
  }
};

/**
 * Delete a row from Supabase
 */
export const deleteSupabaseRecord = async (tableName: string, recordId: string): Promise<boolean> => {
  if (!supabaseClient) return false;

  try {
    const { error } = await supabaseClient.from(tableName).delete().eq('id', recordId);
    if (error) {
      console.warn(`[Supabase] Delete warning for "${tableName}" (${recordId}):`, error.message);
      return false;
    }
    return true;
  } catch (err) {
    console.warn(`[Supabase] Delete failed for "${tableName}":`, err);
    return false;
  }
};

/**
 * Auto-generated SQL Script for the user to run in Supabase SQL Editor
 */
export const SUPABASE_SQL_SCHEMA = `-- Al Hadi Quran Academy - Complete Supabase Database Schema
-- Copy and run this in Supabase -> SQL Editor -> New query -> Run

-- 1. COURSES TABLE
CREATE TABLE IF NOT EXISTS public.courses (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  "arabicTitle" TEXT,
  slug TEXT,
  "shortDescription" TEXT,
  "fullDescription" TEXT,
  icon TEXT,
  badge TEXT,
  category TEXT,
  "targetAudience" TEXT,
  "durationMonths" TEXT,
  "classesPerWeek" TEXT,
  "lessonDurationMins" INTEGER,
  level TEXT,
  curriculum JSONB,
  prerequisites JSONB,
  features JSONB,
  pricing JSONB,
  popular BOOLEAN DEFAULT false,
  "order" INTEGER DEFAULT 0,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. TEACHERS TABLE
CREATE TABLE IF NOT EXISTS public.teachers (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  "arabicTitle" TEXT,
  gender TEXT,
  role TEXT,
  specializations JSONB,
  "experienceYears" INTEGER,
  rating NUMERIC DEFAULT 5.0,
  "reviewsCount" INTEGER DEFAULT 0,
  "studentsTaught" INTEGER DEFAULT 0,
  languages JSONB,
  image TEXT,
  bio TEXT,
  credentials JSONB,
  "availableSlots" JSONB,
  featured BOOLEAN DEFAULT false,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. TESTIMONIALS TABLE
CREATE TABLE IF NOT EXISTS public.testimonials (
  id TEXT PRIMARY KEY,
  "studentName" TEXT NOT NULL,
  "guardianName" TEXT,
  location TEXT,
  "countryFlag" TEXT,
  "courseName" TEXT,
  rating INTEGER DEFAULT 5,
  review TEXT NOT NULL,
  "studentAge" TEXT,
  "avatarUrl" TEXT,
  verified BOOLEAN DEFAULT true,
  featured BOOLEAN DEFAULT false,
  date TEXT,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. ANNOUNCEMENTS TABLE
CREATE TABLE IF NOT EXISTS public.announcements (
  id TEXT PRIMARY KEY DEFAULT 'primary',
  enabled BOOLEAN DEFAULT true,
  badge TEXT,
  text TEXT,
  "highlightText" TEXT,
  "linkText" TEXT,
  "linkUrl" TEXT,
  type TEXT DEFAULT 'promo',
  "updatedAt" TEXT,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. SITE SETTINGS TABLE
CREATE TABLE IF NOT EXISTS public.site_settings (
  id TEXT PRIMARY KEY DEFAULT 'site',
  "academyName" TEXT,
  tagline TEXT,
  "heroBadge" TEXT,
  "heroHeading" TEXT,
  "heroSubheading" TEXT,
  stats JSONB,
  "dailyAyah" JSONB,
  "aboutVision" TEXT,
  "aboutMission" TEXT,
  branding JSONB DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. CONTACT SETTINGS TABLE
CREATE TABLE IF NOT EXISTS public.contact_settings (
  id TEXT PRIMARY KEY DEFAULT 'contact',
  "primaryPhone" TEXT,
  "displayPhone" TEXT,
  "whatsappNumber" TEXT,
  "whatsappDirectUrl" TEXT,
  "primaryEmail" TEXT,
  "admissionsEmail" TEXT,
  "officeAddress" TEXT,
  "officeHours" TEXT,
  "socialLinks" JSONB,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. ISLAMIC RESOURCES TABLE
CREATE TABLE IF NOT EXISTS public.resources (
  id TEXT PRIMARY KEY,
  category TEXT NOT NULL,
  title TEXT NOT NULL,
  subtitle TEXT,
  arabic TEXT,
  "arabicText" TEXT,
  transliteration TEXT,
  translation TEXT,
  meaning TEXT,
  content TEXT,
  reference TEXT,
  "virtueOrContext" TEXT,
  benefit TEXT,
  occasion TEXT,
  "audioUrl" TEXT,
  "audioText" TEXT,
  tags JSONB,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. TRIAL BOOKINGS & INQUIRIES TABLE
CREATE TABLE IF NOT EXISTS public.trial_bookings (
  id TEXT PRIMARY KEY,
  "studentName" TEXT NOT NULL,
  "guardianName" TEXT,
  email TEXT,
  whatsapp TEXT,
  "studentAge" TEXT,
  "courseInterested" TEXT,
  "preferredDays" TEXT,
  timezone TEXT,
  "preferredTime" TEXT,
  "learningGoal" TEXT,
  "adminNotes" TEXT,
  status TEXT DEFAULT 'new',
  "createdAt" TEXT,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. GENERIC CMS SETTINGS
CREATE TABLE IF NOT EXISTS public.cms_settings (
  id TEXT PRIMARY KEY,
  data JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 9. CMS PAGE BUILDER
CREATE TABLE IF NOT EXISTS public.site_pages (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  "navLabel" TEXT,
  "parentNavId" TEXT,
  "showInNavigation" BOOLEAN DEFAULT false,
  published BOOLEAN DEFAULT false,
  "seoTitle" TEXT,
  "metaDescription" TEXT,
  "heroBadge" TEXT,
  "heroHeading" TEXT,
  "heroSubheading" TEXT,
  "heroImageUrl" TEXT,
  sections JSONB DEFAULT '[]'::jsonb,
  "editorMode" TEXT DEFAULT 'visual',
  code JSONB DEFAULT '{}'::jsonb,
  seo JSONB DEFAULT '{}'::jsonb,
  "updatedAt" TEXT,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 10. Enable Row Level Security (RLS) and grant public read/write for frontend & admin
ALTER TABLE public.courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.teachers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.announcements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.resources ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.trial_bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_pages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cms_settings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access to courses" ON public.courses FOR SELECT USING (true);
CREATE POLICY "Allow all access to courses" ON public.courses FOR ALL USING (true);

CREATE POLICY "Allow public read access to teachers" ON public.teachers FOR SELECT USING (true);
CREATE POLICY "Allow all access to teachers" ON public.teachers FOR ALL USING (true);

CREATE POLICY "Allow public read access to testimonials" ON public.testimonials FOR SELECT USING (true);
CREATE POLICY "Allow all access to testimonials" ON public.testimonials FOR ALL USING (true);

CREATE POLICY "Allow public read access to announcements" ON public.announcements FOR SELECT USING (true);
CREATE POLICY "Allow all access to announcements" ON public.announcements FOR ALL USING (true);

CREATE POLICY "Allow public read access to site_settings" ON public.site_settings FOR SELECT USING (true);
CREATE POLICY "Allow all access to site_settings" ON public.site_settings FOR ALL USING (true);

CREATE POLICY "Allow public read access to contact_settings" ON public.contact_settings FOR SELECT USING (true);
CREATE POLICY "Allow all access to contact_settings" ON public.contact_settings FOR ALL USING (true);

CREATE POLICY "Allow public read access to resources" ON public.resources FOR SELECT USING (true);
CREATE POLICY "Allow all access to resources" ON public.resources FOR ALL USING (true);

CREATE POLICY "Allow public insert and read for trial bookings" ON public.trial_bookings FOR ALL USING (true);
CREATE POLICY "Allow public read access to site pages" ON public.site_pages FOR SELECT USING (published = true);
CREATE POLICY "Allow public read access to cms settings" ON public.cms_settings FOR SELECT USING (true);
CREATE POLICY "Allow all access to cms settings" ON public.cms_settings FOR ALL USING (true);
CREATE POLICY "Allow all access to site pages" ON public.site_pages FOR ALL USING (true);
`;
