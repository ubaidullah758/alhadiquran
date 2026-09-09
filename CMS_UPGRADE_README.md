# Al Hadi Quran Academy CMS Upgrade

This upgrade adds a reusable Page Builder and CMS-managed favicon.

## One-time Supabase step
Run `SUPABASE_CMS_UPGRADE.sql` in the SQL Editor of the **existing** Supabase project. It creates only `cms_settings` and `site_pages`; it does not delete existing tables or data.

## New Admin features
- Pages & Page Builder: create published pages and nested URL paths such as `courses/quran-for-kids`.
- Choose whether a page appears in navigation and choose Courses, Kids, or Resources as its parent menu.
- Sections: Text, Image + Text, Cards, FAQ, CTA, Custom HTML.
- SEO title and meta description per page.
- Website Branding: upload a favicon directly from Admin Panel. The favicon is stored inside the existing `site_settings.stats` JSONB field, so no new Storage bucket is required.
- Header Navigation, Page Text, and Kids Zone settings are also synced through `cms_settings` so they are available across devices once the migration is run.

## Important
Deploy this upgraded code once to install the new CMS capability. After that, page content, navigation visibility, and favicon changes can be made from the Admin Panel without a new Vercel deployment.
