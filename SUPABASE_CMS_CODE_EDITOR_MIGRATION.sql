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
