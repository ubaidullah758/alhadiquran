# Al Hadi CMS Cloud Persistence Fix

This version fixes CMS changes that previously remained only in the browser.

## What is now cloud-controlled
- Homepage/site settings
- Header/navigation settings
- Page headings/text
- Kids Zone settings
- Teachers, courses and testimonials
- Announcements and contact settings
- Islamic Resources (new Supabase table)
- Custom pages / HTML-CSS-JavaScript editor
- Website favicon/web icon
- Website logo URL/file, global site title, global meta description and social image

## One-time Supabase step
In the EXISTING Al Hadi Supabase project, open SQL Editor and run:

`SUPABASE_CMS_CODE_EDITOR_MIGRATION.sql`

Do this after the earlier CMS upgrade SQL has been applied. The migration is safe to re-run because it uses IF NOT EXISTS / DROP POLICY before recreating the resource policies.

## Deployment
Deploy this project to the EXISTING Vercel project `alhadiquran` so the current custom domain remains attached.

After deployment, future CMS changes are saved to Supabase and do not require another Vercel deployment.

## SEO
The Page Builder includes:
- SEO title and meta description
- Canonical URL
- index/follow controls
- Open Graph and social card fields
- JSON-LD schema editor
- sitemap controls
- dynamic `/sitemap.xml`
- `/robots.txt`
- SEO validation and search preview

SEO tools improve technical readiness; they cannot guarantee Google or AI-search rankings. Content quality, crawlability, links, authority and user value still matter.
