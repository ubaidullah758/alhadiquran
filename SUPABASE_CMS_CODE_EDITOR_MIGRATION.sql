-- Al Hadi Quran Academy - Full Code Page Editor + Advanced SEO migration
-- Run this once in the EXISTING Supabase project after the CMS upgrade.
-- It only adds new columns to site_pages; it does not delete or replace existing page data.

ALTER TABLE public.site_pages
  ADD COLUMN IF NOT EXISTS "editorMode" TEXT DEFAULT 'visual';

ALTER TABLE public.site_pages
  ADD COLUMN IF NOT EXISTS code JSONB DEFAULT '{}'::jsonb;

ALTER TABLE public.site_pages
  ADD COLUMN IF NOT EXISTS seo JSONB DEFAULT '{}'::jsonb;

UPDATE public.site_pages
SET "editorMode" = COALESCE("editorMode", 'visual'),
    code = COALESCE(code, '{}'::jsonb),
    seo = COALESCE(seo, '{}'::jsonb);


-- Cloud CMS persistence fix
-- Resources were previously browser-only. Create their cloud table and policies.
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
ALTER TABLE public.resources ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Allow public read access to resources" ON public.resources;
DROP POLICY IF EXISTS "Allow all access to resources" ON public.resources;
CREATE POLICY "Allow public read access to resources" ON public.resources FOR SELECT USING (true);
CREATE POLICY "Allow all access to resources" ON public.resources FOR ALL USING (true);

-- Make branding a first-class cloud setting as well as preserving the older nested field.
ALTER TABLE public.site_settings ADD COLUMN IF NOT EXISTS branding JSONB DEFAULT '{}'::jsonb;

-- Verify the new cloud CMS tables after running this migration:
-- SELECT * FROM public.cms_settings ORDER BY updated_at DESC;
-- SELECT id, title, published FROM public.site_pages ORDER BY updated_at DESC;
-- SELECT id, title FROM public.resources ORDER BY updated_at DESC;
