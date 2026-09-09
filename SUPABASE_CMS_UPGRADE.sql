-- Al Hadi Quran Academy - CMS Upgrade
-- Run once in Supabase SQL Editor on your EXISTING project.
-- This does not create a new Supabase project and does not delete existing data.

CREATE TABLE IF NOT EXISTS public.cms_settings (
  id TEXT PRIMARY KEY,
  data JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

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
  editorMode TEXT DEFAULT 'visual',
  code JSONB DEFAULT '{}'::jsonb,
  seo JSONB DEFAULT '{}'::jsonb,
  "updatedAt" TEXT,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);


-- If site_pages already existed before this version, add the new editor fields safely.
ALTER TABLE public.site_pages
  ADD COLUMN IF NOT EXISTS "editorMode" TEXT DEFAULT 'visual';
ALTER TABLE public.site_pages
  ADD COLUMN IF NOT EXISTS code JSONB DEFAULT '{}'::jsonb;
ALTER TABLE public.site_pages
  ADD COLUMN IF NOT EXISTS seo JSONB DEFAULT '{}'::jsonb;

ALTER TABLE public.cms_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_pages ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow public read access to cms settings" ON public.cms_settings;
DROP POLICY IF EXISTS "Allow all access to cms settings" ON public.cms_settings;
DROP POLICY IF EXISTS "Allow public read access to site pages" ON public.site_pages;
DROP POLICY IF EXISTS "Allow all access to site pages" ON public.site_pages;

CREATE POLICY "Allow public read access to cms settings" ON public.cms_settings FOR SELECT USING (true);
CREATE POLICY "Allow all access to cms settings" ON public.cms_settings FOR ALL USING (true);
CREATE POLICY "Allow public read access to site pages" ON public.site_pages FOR SELECT USING (published = true);
CREATE POLICY "Allow all access to site pages" ON public.site_pages FOR ALL USING (true);
