import React, { useState, useEffect } from 'react';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { FreeTrialModal } from './components/layout/FreeTrialModal';
import { WhatsAppFloat } from './components/layout/WhatsAppFloat';
import { PrivacyTermsModal } from './components/common/PrivacyTermsModal';
import { AdminFloatingBar } from './components/admin/AdminFloatingBar';

// Pages
import { HomePage } from './pages/HomePage';
import { CoursesPage } from './pages/CoursesPage';
import { CourseDetailPage } from './pages/CourseDetailPage';
import { TeachersPage } from './pages/TeachersPage';
import { KidsZonePage } from './pages/KidsZonePage';
import { KidsGamesPage } from './pages/KidsGamesPage';
import { QuizHubPage } from './pages/QuizHubPage';
import { WorksheetsPage } from './pages/WorksheetsPage';
import { ResourcesPage } from './pages/ResourcesPage';
import { FeesPage } from './pages/FeesPage';
import { TestimonialsPage } from './pages/TestimonialsPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { AdmissionPage } from './pages/AdmissionPage';
import { AdminPage } from './pages/AdminPage';
import { CustomPage } from './pages/CustomPage';
import { useCms } from './context/CmsContext';

export const App: React.FC = () => {
  const { customPages, siteSettings } = useCms();
  const getResolvedPath = (): string => {
    // 1. Check hash route (e.g. #/admin or #admin)
    if (window.location.hash) {
      const hash = window.location.hash.replace(/^#/, '');
      if (hash) {
        return hash.startsWith('/') ? hash : '/' + hash;
      }
    }
    // 2. Check search params (e.g. ?page=admin or ?admin)
    const searchParams = new URLSearchParams(window.location.search);
    if (searchParams.get('page')) {
      const page = searchParams.get('page');
      return page?.startsWith('/') ? page : '/' + page;
    }
    if (searchParams.has('admin')) {
      return '/admin';
    }
    // 3. Fallback to pathname
    return window.location.pathname || '/';
  };

  const [currentPath, setCurrentPath] = useState<string>(getResolvedPath);

  // Apply CMS-managed branding and page SEO metadata without requiring a new deployment.
  useEffect(() => {
    const branding = siteSettings.branding || siteSettings.stats?.branding;
    let link = document.querySelector<HTMLLinkElement>('link[data-cms-favicon]');
    if (!link) { link = document.createElement('link'); link.rel = 'icon'; link.setAttribute('data-cms-favicon', 'true'); document.head.appendChild(link); }
    link.href = branding?.faviconDataUrl || '/favicon.svg';

    const cleanCurrentPath = (currentPath.replace(/\/$/, '') || '/');
    const page = customPages.find(p => p.published && `/${p.slug}` === cleanCurrentPath);
    const seo = page?.seo || {};
    const title = page?.seoTitle || branding?.siteTitle || siteSettings.academyName;
    if (title) document.title = title;

    const setMeta = (selector: string, attrs: Record<string, string>, content?: string) => {
      let meta = document.head.querySelector<HTMLMetaElement>(selector);
      if (!content) { meta?.remove(); return; }
      if (!meta) { meta = document.createElement('meta'); Object.entries(attrs).forEach(([k, v]) => meta!.setAttribute(k, v)); meta.setAttribute('data-cms-seo', 'true'); document.head.appendChild(meta); }
      meta.content = content;
    };

    const description = page?.metaDescription || branding?.metaDescription || siteSettings.tagline || '';
    if (!page) {
      let globalMeta = document.head.querySelector<HTMLMetaElement>('meta[data-cms-global-description]');
      if (!globalMeta) { globalMeta = document.createElement('meta'); globalMeta.name = 'description'; globalMeta.setAttribute('data-cms-global-description', 'true'); document.head.appendChild(globalMeta); }
      globalMeta.content = description;
      if (branding?.socialImageUrl) {
        let globalOg = document.head.querySelector<HTMLMetaElement>('meta[data-cms-global-og]');
        if (!globalOg) { globalOg = document.createElement('meta'); globalOg.setAttribute('property', 'og:image'); globalOg.setAttribute('data-cms-global-og', 'true'); document.head.appendChild(globalOg); }
        globalOg.content = branding.socialImageUrl;
      }
    } else {
      document.head.querySelectorAll('[data-cms-global-description],[data-cms-global-og]').forEach(el => el.remove());
    }
    if (page) setMeta('meta[name="description"]', { name: 'description' }, description);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[data-cms-seo-canonical]');
    if (page) {
      const canonicalUrl = seo.canonicalUrl?.trim() || `${window.location.origin}/${page.slug}`;
      if (!canonical) { canonical = document.createElement('link'); canonical.rel = 'canonical'; canonical.setAttribute('data-cms-seo-canonical', 'true'); document.head.appendChild(canonical); }
      canonical.href = canonicalUrl;
    } else {
      canonical?.remove();
      document.querySelectorAll('meta[data-cms-seo]').forEach(el => el.remove());
    }

    if (page) {
      const robots = `${seo.robotsIndex === false ? 'noindex' : 'index'},${seo.robotsFollow === false ? 'nofollow' : 'follow'}`;
      setMeta('meta[data-cms-seo][name="robots"]', { name: 'robots' }, robots);

      const ogTitle = seo.ogTitle || title;
      const ogDescription = seo.ogDescription || description;
      setMeta('meta[data-cms-seo][property="og:title"]', { property: 'og:title' }, ogTitle);
      setMeta('meta[data-cms-seo][property="og:description"]', { property: 'og:description' }, ogDescription);
      setMeta('meta[data-cms-seo][property="og:type"]', { property: 'og:type' }, 'website');
      setMeta('meta[data-cms-seo][property="og:url"]', { property: 'og:url' }, seo.canonicalUrl?.trim() || window.location.href);
      setMeta('meta[data-cms-seo][property="og:image"]', { property: 'og:image' }, seo.ogImageUrl || branding?.socialImageUrl || '');
      setMeta('meta[data-cms-seo][name="twitter:card"]', { name: 'twitter:card' }, seo.twitterCard || 'summary_large_image');
      setMeta('meta[data-cms-seo][name="twitter:title"]', { name: 'twitter:title' }, ogTitle);
      setMeta('meta[data-cms-seo][name="twitter:description"]', { name: 'twitter:description' }, ogDescription);
      setMeta('meta[data-cms-seo][name="twitter:image"]', { name: 'twitter:image' }, seo.ogImageUrl || branding?.socialImageUrl || '');
    }

    document.querySelectorAll('script[data-cms-schema]').forEach(el => el.remove());
    if (page) {
      try {
        const schema = seo.schemaJsonLd?.trim()
          ? JSON.parse(seo.schemaJsonLd)
          : {
              '@context': 'https://schema.org',
              '@type': 'WebPage',
              '@id': (seo.canonicalUrl?.trim() || window.location.href) + '#webpage',
              url: seo.canonicalUrl?.trim() || window.location.href,
              name: page.seoTitle || page.title,
              description: description || undefined,
              dateModified: page.updatedAt || undefined,
              author: seo.authorName ? { '@type': 'Organization', name: seo.authorName } : undefined,
              isPartOf: { '@type': 'WebSite', name: branding?.siteTitle || siteSettings.academyName, url: window.location.origin }
            };
        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.setAttribute('data-cms-schema', 'true');
        script.text = JSON.stringify(schema);
        document.head.appendChild(script);
      } catch {
        console.warn('[CMS SEO] Invalid JSON-LD skipped.');
      }
    }
  }, [customPages, siteSettings, currentPath]);

  const [isTrialOpen, setIsTrialOpen] = useState(false);
  const [trialInitialCourse, setTrialInitialCourse] = useState<string | undefined>(undefined);
  const [privacyTermsType, setPrivacyTermsType] = useState<'privacy' | 'terms' | null>(null);
  const [activeGameId, setActiveGameId] = useState<string>('flip-cards-study');

  // Sync with browser popstate and hashchange
  useEffect(() => {
    const handleLocationChange = () => {
      setCurrentPath(getResolvedPath());
    };
    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('hashchange', handleLocationChange);
    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('hashchange', handleLocationChange);
    };
  }, []);

  const navigate = (path: string) => {
    let normalized = path;
    if (!normalized.startsWith('/')) normalized = '/' + normalized;
    
    // update URL without hard reload
    window.history.pushState({}, '', normalized);
    setCurrentPath(normalized);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenTrial = (courseSlug?: string) => {
    setTrialInitialCourse(courseSlug);
    setIsTrialOpen(true);
  };

  // Route Dispatcher
  const renderRoute = () => {
    const cleanPath = currentPath.replace(/\/$/, '') || '/';

    // 1. Course Details: /courses/:slug
    if (cleanPath.startsWith('/courses/') && cleanPath !== '/courses') {
      const slug = cleanPath.replace('/courses/', '').replace(/\/$/, '');
      return (
        <CourseDetailPage
          courseSlug={slug}
          onNavigate={navigate}
          onOpenTrial={handleOpenTrial}
        />
      );
    }

    // 2. Courses Catalog: /courses
    if (cleanPath === '/courses') {
      return (
        <CoursesPage
          onNavigate={navigate}
          onOpenTrial={handleOpenTrial}
        />
      );
    }

    // 3. Teachers: /teachers
    if (cleanPath === '/teachers') {
      return (
        <TeachersPage
          onNavigate={navigate}
          onOpenTrial={() => handleOpenTrial()}
        />
      );
    }

    // 4. Kids Games: /kids-zone/games
    if (cleanPath === '/kids-zone/games') {
      return (
        <KidsGamesPage
          initialGameId={activeGameId}
          onNavigate={navigate}
        />
      );
    }

    // 5. Kids Zone: /kids-zone
    if (cleanPath === '/kids-zone') {
      return (
        <KidsZonePage
          onNavigate={navigate}
          onPlayGame={(gameId) => {
            setActiveGameId(gameId);
            navigate('/kids-zone/games/');
          }}
          onOpenTrial={() => handleOpenTrial('quran-for-kids')}
        />
      );
    }

    // 6. Quizzes: /quiz
    if (cleanPath.startsWith('/quiz')) {
      return (
        <QuizHubPage
          onNavigate={navigate}
          onOpenTrial={() => handleOpenTrial()}
        />
      );
    }

    // 7. Worksheets: /worksheets
    if (cleanPath === '/worksheets') {
      return (
        <WorksheetsPage
          onNavigate={navigate}
          onOpenTrial={() => handleOpenTrial()}
        />
      );
    }

    // 8. Resources: /resources or /resources/:sub
    if (cleanPath.startsWith('/resources')) {
      const sub = cleanPath.replace('/resources', '').replace(/^\//, '').replace(/\/$/, '');
      return (
        <ResourcesPage
          initialSubCategory={sub || 'all'}
          onNavigate={navigate}
          onOpenTrial={() => handleOpenTrial()}
        />
      );
    }

    // 9. Fee Structure: /fees
    if (cleanPath === '/fees') {
      return (
        <FeesPage
          onNavigate={navigate}
          onOpenTrial={() => handleOpenTrial()}
        />
      );
    }

    // 10. Testimonials: /testimonials
    if (cleanPath === '/testimonials') {
      return (
        <TestimonialsPage
          onNavigate={navigate}
          onOpenTrial={() => handleOpenTrial()}
        />
      );
    }

    // 11. About Us: /about
    if (cleanPath === '/about') {
      return (
        <AboutPage
          onNavigate={navigate}
          onOpenTrial={() => handleOpenTrial()}
        />
      );
    }

    // 12. Contact: /contact
    if (cleanPath === '/contact') {
      return (
        <ContactPage
          onOpenTrial={() => handleOpenTrial()}
        />
      );
    }

    // 13. Admission Form: /admission
    if (cleanPath === '/admission') {
      return <AdmissionPage />;
    }

    // 14. Admin Dashboard & Portal: /admin
    if (cleanPath.startsWith('/admin')) {
      return (
        <AdminPage
          onNavigate={navigate}
        />
      );
    }

    // 15. CMS-created pages / subpages
    const customPage = customPages.find(p => p.published && cleanPath === `/${p.slug}`);
    if (customPage) {
      return <CustomPage page={customPage} onNavigate={navigate} onOpenTrial={() => handleOpenTrial()} />;
    }

    // Default: HomePage
    return (
      <HomePage
        onNavigate={navigate}
        onOpenTrial={handleOpenTrial}
        onStartQuiz={(categoryId) => {
          navigate('/quiz/');
        }}
      />
    );
  };

  const isAdminRoute = currentPath.startsWith('/admin');

  // When inside Admin Dashboard, render full-width admin portal without consumer navigation chrome
  if (isAdminRoute) {
    return (
      <div className="min-h-screen bg-slate-100 text-slate-800 font-sans antialiased">
        {renderRoute()}
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-[#F8FBFF] text-slate-800 font-sans antialiased selection:bg-emerald-100 selection:text-emerald-900">
      
      {/* Top Header */}
      <Header
        currentPath={currentPath}
        onNavigate={navigate}
        onOpenTrial={() => handleOpenTrial()}
      />

      {/* Main Page Area */}
      <main className="flex-1">
        {renderRoute()}
      </main>

      {/* Footer */}
      <Footer
        onNavigate={navigate}
        onOpenPrivacyTerms={(type) => setPrivacyTermsType(type)}
      />

      {/* Free Trial Modal */}
      <FreeTrialModal
        isOpen={isTrialOpen}
        onClose={() => setIsTrialOpen(false)}
        initialCourse={trialInitialCourse}
      />

      {/* Privacy / Terms Modal */}
      <PrivacyTermsModal
        type={privacyTermsType}
        onClose={() => setPrivacyTermsType(null)}
      />

      {/* Floating 24/7 WhatsApp Widget */}
      <WhatsAppFloat />

      {/* Admin Quick-Edit Floating Bar across all pages after login */}
      <AdminFloatingBar
        currentPath={currentPath}
        onNavigate={navigate}
      />
    </div>
  );
};


export default App;
