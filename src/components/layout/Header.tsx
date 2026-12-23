import React, { useState, useEffect, useRef } from 'react';
import { 
  ChevronDown, 
  Menu, 
  X, 
  Phone, 
  BookOpen, 
  Sparkles, 
  GraduationCap, 
  Award, 
  Smile, 
  UserCheck, 
  HeartHandshake, 
  Languages, 
  Bookmark, 
  Heart, 
  FileText, 
  Gamepad2, 
  Moon, 
  Activity, 
  Megaphone,
  Clock,
  MapPin,
  Shield,
  MessageCircle,
  HelpCircle,
  Users
} from 'lucide-react';
import { AlHadiLogo } from '../common/AlHadiLogo';
import { PrayerTimesModal } from '../common/PrayerTimesModal';
import { useCms } from '../../context/CmsContext';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  onOpenTrial: (courseSlug?: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPath,
  onNavigate,
  onOpenTrial
}) => {
  const { courses, announcement, contactSettings, headerNavSettings, customPages } = useCms();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [coursesDropdownOpen, setCoursesDropdownOpen] = useState(false);
  const [resourcesDropdownOpen, setResourcesDropdownOpen] = useState(false);
  const [mobileCoursesOpen, setMobileCoursesOpen] = useState(false);
  const [mobileKidsOpen, setMobileKidsOpen] = useState(false);
  const [mobileResourcesOpen, setMobileResourcesOpen] = useState(false);
  const [kidsDropdownOpen, setKidsDropdownOpen] = useState(false);
  const [moreDropdownOpen, setMoreDropdownOpen] = useState(false);
  const [mobileMoreOpen, setMobileMoreOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [bannerDismissed, setBannerDismissed] = useState(false);
  const [prayerModalOpen, setPrayerModalOpen] = useState(false);

  const showAnnouncement = announcement && announcement.enabled && !bannerDismissed && (headerNavSettings?.announcementEnabled !== false);
  const showTopBar = headerNavSettings?.topBarEnabled !== false;
  const publishedNavPages = customPages.filter(p => p.published && p.showInNavigation);
  const customCoursePages = publishedNavPages.filter(p => p.parentNavId === 'courses');
  const customKidsPages = publishedNavPages.filter(p => p.parentNavId === 'kids-zone');
  const customResourcePages = publishedNavPages.filter(p => p.parentNavId === 'resources');
  const customTopPages = publishedNavPages.filter(p => !p.parentNavId || !['courses','kids-zone','resources','teachers','about','contact'].includes(p.parentNavId));

  // Nav item helper
  const getNavItem = (id: string) => headerNavSettings?.navItems?.find(item => item.id === id);
  const isNavEnabled = (id: string) => {
    const item = getNavItem(id);
    return item ? item.enabled : true;
  };
  // Display-shortening map: long CMS/course/page names wrap into 3 lines in
  // the nav and look bad, so known long labels are shown short. CMS
  // enable/disable still works exactly as before.
  const SHORT_LABELS: Record<string, string> = {
    'fee structure': 'Fees',
    'arabic alphabet adventure': 'Arabic Alphabet',
    'our teachers': 'Teachers',
    'meet our teachers': 'Teachers',
    'contact us': 'Contact',
    'about us': 'About',
    'islamic resources': 'Resources',
    'quran courses': 'Courses',
    'our courses': 'Courses',
    'kids zone': 'Kids Zone',
    'noorani qaida course': 'Noorani Qaida',
    'tajweed-ul-quran course': 'Tajweed-ul-Quran',
    'hifz-ul-quran (memorization)': 'Hifz-ul-Quran',
  };
  const shortLabel = (label: string) => SHORT_LABELS[label.trim().toLowerCase()] || label;

  const getNavLabel = (id: string, defaultLabel: string) => {
    const item = getNavItem(id);
    return shortLabel(item?.label || defaultLabel);
  };

  const handleCtaClick = () => {
    const url = headerNavSettings?.ctaButtonUrl;
    if (url && url !== 'open_trial_modal' && !url.includes('modal')) {
      handleLinkClick(url);
    } else {
      onOpenTrial();
    }
  };

  const coursesRef = useRef<HTMLDivElement>(null);
  const resourcesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const next = window.scrollY > 220;
        setIsScrolled(prev => (prev === next ? prev : next));
      });
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (coursesRef.current && !coursesRef.current.contains(event.target as Node)) {
        setCoursesDropdownOpen(false);
      }
      if (resourcesRef.current && !resourcesRef.current.contains(event.target as Node)) {
        setResourcesDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLinkClick = (path: string) => {
    onNavigate(path);
    setMobileMenuOpen(false);
    setCoursesDropdownOpen(false);
    setResourcesDropdownOpen(false);
    setKidsDropdownOpen(false);
    setMoreDropdownOpen(false);
    window.scrollTo(0, 0);
  };

  const isCurrent = (path: string) => {
    if (path === '/' && currentPath === '/') return true;
    if (path !== '/' && currentPath.startsWith(path)) return true;
    return false;
  };

  const getCourseIcon = (iconName: string) => {
    switch (iconName) {
      case 'BookOpen': return <BookOpen className="w-4 h-4 text-[#0A9A63]" />;
      case 'Sparkles': return <Sparkles className="w-4 h-4 text-[#176BC4]" />;
      case 'Award': return <Award className="w-4 h-4 text-[#D4AF37]" />;
      case 'GraduationCap': return <GraduationCap className="w-4 h-4 text-[#0A9A63]" />;
      case 'Languages': return <Languages className="w-4 h-4 text-[#176BC4]" />;
      case 'Smile': return <Smile className="w-4 h-4 text-amber-500" />;
      case 'UserCheck': return <UserCheck className="w-4 h-4 text-emerald-600" />;
      case 'HeartHandshake': return <HeartHandshake className="w-4 h-4 text-pink-600" />;
      default: return <BookOpen className="w-4 h-4 text-[#0A9A63]" />;
    }
  };

  return (
    <>
      {/* 1. Top Utility Bar (Inspired by Professional Islamic Academy Layout - Screenshot 2) */}
      {showTopBar && (
        <div className="bg-[#086A47] text-white text-xs font-medium border-b border-emerald-800/40 relative z-50">
          <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-1.5 sm:py-2 flex items-center justify-between gap-2">
            
            {/* Contact Details & Worldwide Academy Indicator */}
            <div className="flex items-center gap-4 sm:gap-6 text-emerald-50">
              <a 
                href={`tel:${(headerNavSettings?.phoneDisplay || contactSettings?.primaryPhone || '+923324875992').replace(/\s+/g, '')}`}
                className="flex items-center gap-1.5 min-h-[32px] hover:text-white transition-colors whitespace-nowrap"
              >
                <Phone className="w-3.5 h-3.5 text-amber-300" />
                <span className="font-semibold">{headerNavSettings?.phoneDisplay || contactSettings?.displayPhone || '+92 332 4875992'}</span>
              </a>

              <div className="hidden md:flex items-center gap-1.5 text-emerald-100/80">
                <MapPin className="w-3.5 h-3.5 text-emerald-300" />
                <span className="whitespace-nowrap">Worldwide Classes (UK, USA, CA, UAE, AU)</span>
              </div>
            </div>

            {/* Quick Actions: WhatsApp, Prayer Times Modal Trigger & Admin Direct Access */}
            <div className="flex items-center gap-2.5 sm:gap-4">
              {/* Direct WhatsApp Quick Chat */}
              <a
                href={contactSettings?.whatsappDirectUrl || 'https://wa.me/923324875992'}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 px-2.5 py-1.5 min-h-[32px] rounded-full bg-emerald-700/80 hover:bg-emerald-700 text-white font-semibold text-[11px] transition-colors"
              >
                <MessageCircle className="w-3 h-3 text-emerald-200" />
                <span className="hidden xs:inline">WhatsApp</span>
              </a>

              {/* Today Prayer Time (Prominent Button from Screenshot 2) */}
              <button
                onClick={() => setPrayerModalOpen(true)}
                className="flex items-center gap-1 px-2.5 py-1.5 min-h-[32px] rounded-full bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-[11px] transition-colors cursor-pointer shadow-2xs"
              >
                <Clock className="w-3 h-3" />
                <span className="whitespace-nowrap">Prayer Time</span>
              </button>

            </div>

          </div>
        </div>
      )}

      {/* 2. Top Notification / Announcement Banner (Managed by Admin CMS) */}
      {showAnnouncement && (
        <div className={`px-3 sm:px-4 py-2 text-xs font-semibold text-white flex items-center justify-between transition-colors z-40 relative ${
          announcement.type === 'alert'
            ? 'bg-rose-700'
            : announcement.type === 'promo'
            ? 'bg-amber-600'
            : announcement.type === 'event'
            ? 'bg-purple-700'
            : 'bg-[#0E2145]'
        }`}>
          <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 flex-1 min-w-0 text-center sm:text-left">
            <Megaphone className="hidden sm:block w-3.5 h-3.5 shrink-0 animate-bounce" />
            <span className="hidden sm:inline-block font-extrabold uppercase px-1.5 py-0.5 bg-white/20 rounded text-[10px] whitespace-nowrap">{announcement.badge}</span>
            <span>{announcement.text}</span>
            {announcement.linkUrl && (
              <button
                onClick={() => handleLinkClick(announcement.linkUrl || '/')}
                className="underline font-bold hover:text-emerald-200 ml-1.5 cursor-pointer inline-flex items-center whitespace-nowrap shrink-0 min-h-[32px]"
              >
                {announcement.linkText || 'Learn More →'}
              </button>
            )}
          </div>
          <button
            onClick={() => setBannerDismissed(true)}
            className="p-2 -m-1 hover:bg-white/20 rounded-md transition-colors cursor-pointer shrink-0"
            aria-label="Dismiss banner"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* 3. Main Navigation Header (Exact clean structure from Screenshot 1) */}
      <header className="relative z-40 w-full bg-white border-b border-emerald-100/80 py-3.5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Academy Brand Logo */}
          <button
            onClick={() => handleLinkClick('/')}
            className="focus:outline-hidden text-left"
            aria-label="Al Hadi Quran Academy Home"
          >
            <AlHadiLogo size="md" />
          </button>

          {/* Desktop Navigation Bar - Dynamically Controlled by Header & Navigation Manager */}
          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1.5 text-[13px] font-medium text-slate-700">
            
            {/* 1. Home */}
            <button
              onClick={() => handleLinkClick('/')}
              className={`px-2.5 py-2 rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                isCurrent('/') && currentPath === '/' ? 'text-[#0A9A63] font-bold bg-emerald-50' : 'hover:text-[#0A9A63] hover:bg-slate-50'
              }`}
            >
              Home
            </button>

            {/* 2. Courses (with Dropdown) */}
            {isNavEnabled('courses') && (
              <div className="relative" ref={coursesRef}>
                <button
                  onClick={() => {
                    setCoursesDropdownOpen(!coursesDropdownOpen);
                    setResourcesDropdownOpen(false);
                  }}
                  onMouseEnter={() => setCoursesDropdownOpen(true)}
                  className={`flex items-center gap-1 px-2.5 py-2 rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                    isCurrent('/courses') ? 'text-[#0A9A63] font-bold bg-emerald-50' : 'hover:text-[#0A9A63] hover:bg-slate-50'
                  }`}
                  aria-expanded={coursesDropdownOpen}
                >
                  <span>{getNavLabel('courses', 'Courses')}</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${coursesDropdownOpen ? 'rotate-180 text-[#0A9A63]' : 'text-slate-400'}`} />
                </button>

                {coursesDropdownOpen && (
                  <div
                    onMouseLeave={() => setCoursesDropdownOpen(false)}
                    className="absolute top-full left-0 mt-1.5 w-84 bg-white rounded-2xl shadow-xl border border-emerald-100 p-2.5 grid gap-1 animate-fadeIn z-50"
                  >
                    <div className="px-3 py-2 border-b border-slate-100 flex items-center justify-between">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Our Quran Courses</span>
                      <button
                        onClick={() => handleLinkClick('/courses/')}
                        className="text-xs font-semibold text-[#0A9A63] hover:underline cursor-pointer"
                      >
                        View All ({courses.length}) →
                      </button>
                    </div>
                    <div className="max-h-96 overflow-y-auto space-y-0.5 py-1">
                      {courses.map((course) => (
                        <button
                          key={course.slug}
                          onClick={() => handleLinkClick(`/courses/${course.slug}/`)}
                          className="w-full text-left flex items-start gap-3 p-2 rounded-xl hover:bg-emerald-50/70 transition-colors group cursor-pointer"
                        >
                          <div className="w-7 h-7 rounded-lg bg-emerald-50 group-hover:bg-white flex items-center justify-center shrink-0 mt-0.5 shadow-2xs border border-emerald-100">
                            {getCourseIcon(course.iconName)}
                          </div>
                          <div>
                            <p className="text-xs font-semibold text-slate-800 group-hover:text-[#0A9A63] whitespace-nowrap overflow-hidden text-ellipsis">
                              {shortLabel(course.title)}
                            </p>
                            <p className="text-[11px] text-slate-500 line-clamp-1">
                              {course.subtitle}
                            </p>
                          </div>
                        </button>
                      ))}
                      {customCoursePages.map((page) => (
                        <button key={page.id} onClick={() => handleLinkClick(`/${page.slug}/`)} className="w-full text-left flex items-start gap-3 p-2 rounded-xl hover:bg-emerald-50/70 transition-colors group cursor-pointer border-t border-slate-100">
                          <div className="w-7 h-7 rounded-lg bg-emerald-50 flex items-center justify-center shrink-0 mt-0.5"><FileText className="w-4 h-4 text-[#0A9A63]"/></div>
                          <div><p className="text-xs font-semibold text-slate-800 group-hover:text-[#0A9A63] whitespace-nowrap overflow-hidden text-ellipsis">{shortLabel(page.navLabel || page.title)}</p><p className="text-[11px] text-slate-500 line-clamp-1">Custom page</p></div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* 3. Teachers */}
            {isNavEnabled('teachers') && (
              <button
                onClick={() => handleLinkClick('/teachers/')}
                className={`px-2.5 py-2 rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                  isCurrent('/teachers') ? 'text-[#0A9A63] font-bold bg-emerald-50' : 'hover:text-[#0A9A63] hover:bg-slate-50'
                }`}
              >
                {getNavLabel('teachers', 'Teachers')}
              </button>
            )}

            {/* 5. Fee Structure */}
            {isNavEnabled('fee') && (
              <button
                onClick={() => handleLinkClick('/fees/')}
                className={`px-2.5 py-2 rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                  isCurrent('/fees') ? 'text-[#0A9A63] font-bold bg-emerald-50' : 'hover:text-[#0A9A63] hover:bg-slate-50'
                }`}
              >
                {getNavLabel('fee', 'Fees')}
              </button>
            )}

            {/* More: Kids, Resources, About + CMS pages grouped to keep nav short */}
            <div className="relative">
              <button
                onClick={() => { setMoreDropdownOpen(!moreDropdownOpen); setCoursesDropdownOpen(false); }}
                onMouseEnter={() => setMoreDropdownOpen(true)}
                className={`flex items-center gap-1 px-2.5 py-2 rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                  isCurrent('/kids-zone') || isCurrent('/resources') || isCurrent('/worksheets') || isCurrent('/quiz') || isCurrent('/about') ? 'text-[#0A9A63] font-bold bg-emerald-50' : 'hover:text-[#0A9A63] hover:bg-slate-50'
                }`}
                aria-expanded={moreDropdownOpen}
              >
                <span>More</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${moreDropdownOpen ? 'rotate-180 text-[#0A9A63]' : 'text-slate-400'}`} />
              </button>
              {moreDropdownOpen && (
                <div onMouseLeave={() => setMoreDropdownOpen(false)} className="absolute top-full right-0 mt-1.5 w-64 bg-white rounded-2xl shadow-xl border border-emerald-100 p-2.5 animate-fadeIn z-50 space-y-0.5">
                  {isNavEnabled('kids-zone') && <button onClick={() => handleLinkClick('/kids-zone/')} className="w-full text-left px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 rounded-lg flex items-center gap-2 whitespace-nowrap overflow-hidden text-ellipsis"><Smile className="w-3.5 h-3.5 text-amber-500" /> {getNavLabel('kids-zone', 'Kids Zone')}</button>}
                  {customKidsPages.map(page => <button key={page.id} onClick={() => handleLinkClick(`/${page.slug}/`)} className="w-full text-left px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 rounded-lg flex items-center gap-2 whitespace-nowrap overflow-hidden text-ellipsis"><FileText className="w-3.5 h-3.5 text-emerald-600" /> {shortLabel(page.navLabel || page.title)}</button>)}
                  {isNavEnabled('resources') && <>
                    <button onClick={() => handleLinkClick('/resources/')} className="w-full text-left px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 rounded-lg flex items-center gap-2 whitespace-nowrap overflow-hidden text-ellipsis"><BookOpen className="w-3.5 h-3.5 text-[#176BC4]" /> {getNavLabel('resources', 'Resources')}</button>
                    <button onClick={() => handleLinkClick('/worksheets/')} className="w-full text-left px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 rounded-lg flex items-center gap-2 whitespace-nowrap overflow-hidden text-ellipsis"><FileText className="w-3.5 h-3.5 text-emerald-600" /> Worksheets</button>
                    <button onClick={() => handleLinkClick('/quiz/')} className="w-full text-left px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 rounded-lg flex items-center gap-2 whitespace-nowrap overflow-hidden text-ellipsis"><HelpCircle className="w-3.5 h-3.5 text-amber-500" /> Islamic Quiz</button>
                  </>}
                  {customResourcePages.map(page => <button key={page.id} onClick={() => handleLinkClick(`/${page.slug}/`)} className="w-full text-left px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 rounded-lg flex items-center gap-2 whitespace-nowrap overflow-hidden text-ellipsis"><FileText className="w-3.5 h-3.5 text-emerald-600" /> {shortLabel(page.navLabel || page.title)}</button>)}
                  {isNavEnabled('about') && <button onClick={() => handleLinkClick('/about/')} className="w-full text-left px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 rounded-lg flex items-center gap-2 whitespace-nowrap overflow-hidden text-ellipsis"><Users className="w-3.5 h-3.5 text-[#0A9A63]" /> {getNavLabel('about', 'About')}</button>}
                  {customTopPages.map(page => <button key={page.id} onClick={() => handleLinkClick(`/${page.slug}/`)} className="w-full text-left px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 rounded-lg flex items-center gap-2 whitespace-nowrap overflow-hidden text-ellipsis"><FileText className="w-3.5 h-3.5 text-emerald-600" /> {shortLabel(page.navLabel || page.title)}</button>)}
                </div>
              )}
            </div>

            {/* 8. Contact */}
            {isNavEnabled('contact') && (
              <button
                onClick={() => handleLinkClick('/contact/')}
                className={`px-2.5 py-2 rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                  isCurrent('/contact') ? 'text-[#0A9A63] font-bold bg-emerald-50' : 'hover:text-[#0A9A63] hover:bg-slate-50'
                }`}
              >
                {getNavLabel('contact', 'Contact')}
              </button>
            )}

          </nav>

          {/* Action Buttons: Free Trial CTA */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => handleLinkClick('/admission/')}
              className={`inline-flex items-center justify-center h-10 px-3.5 sm:px-4 text-white text-xs font-bold rounded-full shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer ${isCurrent('/admission') ? 'bg-[#086A47]' : 'bg-[#0E2145] hover:bg-[#176BC4]'}`}
            >
              Admission
            </button>
            <button
              onClick={handleCtaClick}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 bg-[#0A9A63] hover:bg-[#086A47] text-white text-xs sm:text-sm font-bold rounded-full shadow-sm hover:shadow-md transition-all duration-200 border border-emerald-500/30 cursor-pointer"
            >
              {headerNavSettings?.ctaButtonText || 'Free Trial'}
            </button>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-slate-700 hover:text-[#0A9A63] hover:bg-slate-100 focus:outline-hidden transition-colors cursor-pointer"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>

        {/* Mobile Drawer Menu */}
        {mobileMenuOpen && (
          <div className={`lg:hidden fixed inset-x-0 ${isScrolled ? 'top-[52px]' : 'top-[108px]'} bottom-0 bg-white z-50 overflow-y-auto border-t border-slate-100 p-4 space-y-2 animate-fadeIn`}>
            
            <div className="p-3 bg-emerald-50 rounded-xl flex items-center justify-between mb-3 border border-emerald-100">
              <div>
                <p className="text-xs font-semibold text-[#086A47]">Direct WhatsApp</p>
                <p className="text-sm font-bold text-[#0E2145]">{contactSettings?.displayPhone || '+92 332 4875992'}</p>
              </div>
              <a
                href={contactSettings?.whatsappDirectUrl || 'https://wa.me/923324875992'}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 bg-[#0A9A63] text-white text-xs font-bold rounded-lg shadow-2xs"
              >
                Chat Now
              </a>
            </div>

            {/* 1. Home */}
            <button
              onClick={() => handleLinkClick('/')}
              className={`w-full text-left px-3 py-2.5 rounded-xl text-[13.5px] font-medium whitespace-nowrap overflow-hidden text-ellipsis ${
                isCurrent('/') && currentPath === '/' ? 'text-[#0A9A63] font-bold bg-emerald-50' : 'text-slate-800'
              }`}
            >
              Home
            </button>

            {/* 2. Courses Accordion */}
            {isNavEnabled('courses') && (
              <div>
                <button
                  onClick={() => setMobileCoursesOpen(!mobileCoursesOpen)}
                  className="w-full text-left px-3 py-2.5 rounded-xl text-[13.5px] font-medium whitespace-nowrap overflow-hidden text-ellipsis text-slate-800 flex items-center justify-between"
                >
                  <span>{getNavLabel('courses', 'Courses')}</span>
                  <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${mobileCoursesOpen ? 'rotate-180' : ''}`} />
                </button>

                {mobileCoursesOpen && (
                  <div className="pl-4 pr-2 py-1 space-y-1 bg-slate-50 rounded-xl my-1 border border-slate-100">
                    <button
                      onClick={() => handleLinkClick('/courses/')}
                      className="w-full text-left py-2 text-xs font-bold text-[#0A9A63] border-b border-slate-200 mb-1"
                    >
                      View All Courses ({courses.length}) →
                    </button>
                    {courses.map((c) => (
                      <button
                        key={c.slug}
                        onClick={() => handleLinkClick(`/courses/${c.slug}/`)}
                        className="w-full text-left py-1.5 text-xs text-slate-700 hover:text-[#0A9A63] whitespace-nowrap overflow-hidden text-ellipsis flex items-center gap-2"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                        <span className="truncate">{shortLabel(c.title)}</span>
                      </button>
                    ))}
                    {customCoursePages.map(page => <button key={page.id} onClick={() => handleLinkClick(`/${page.slug}/`)} className="w-full text-left py-1.5 text-xs text-slate-700 hover:text-[#0A9A63] whitespace-nowrap overflow-hidden text-ellipsis">{shortLabel(page.navLabel || page.title)}</button>)}
                  </div>
                )}
              </div>
            )}

            {/* 3. Teachers */}
            {isNavEnabled('teachers') && (
              <button
                onClick={() => handleLinkClick('/teachers/')}
                className={`w-full text-left px-3 py-2.5 rounded-xl text-[13.5px] font-medium whitespace-nowrap overflow-hidden text-ellipsis ${
                  isCurrent('/teachers') ? 'text-[#0A9A63] font-bold bg-emerald-50' : 'text-slate-800'
                }`}
              >
                {getNavLabel('teachers', 'Teachers')}
              </button>
            )}

            {/* 5. Fee Structure */}
            {isNavEnabled('fee') && (
              <button
                onClick={() => handleLinkClick('/fees/')}
                className={`w-full text-left px-3 py-2.5 rounded-xl text-[13.5px] font-medium whitespace-nowrap overflow-hidden text-ellipsis ${
                  isCurrent('/fees') ? 'text-[#0A9A63] font-bold bg-emerald-50' : 'text-slate-800'
                }`}
              >
                {getNavLabel('fee', 'Fees')}
              </button>
            )}

            {/* Admission */}
            <button
              onClick={() => handleLinkClick('/admission/')}
              className={`w-full text-left px-3 py-2 min-h-[40px] rounded-lg text-[13px] font-bold ${isCurrent('/admission') ? 'bg-[#086A47] text-white' : 'bg-[#0E2145] text-white'}`}
            >
              Admission Form
            </button>

            {/* More: Kids, Resources, About + CMS pages grouped */}
            <div>
              <button onClick={() => setMobileMoreOpen(!mobileMoreOpen)} className="w-full text-left px-3 py-2.5 rounded-xl text-[13.5px] font-medium whitespace-nowrap overflow-hidden text-ellipsis text-slate-800 flex items-center justify-between">
                <span>More</span>
                <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${mobileMoreOpen ? 'rotate-180' : ''}`} />
              </button>
              {mobileMoreOpen && (
                <div className="pl-4 pr-2 py-1 space-y-1 bg-slate-50 rounded-xl my-1 border border-slate-100">
                  {isNavEnabled('kids-zone') && <button onClick={() => handleLinkClick('/kids-zone/')} className="w-full text-left py-1.5 text-xs text-slate-700 whitespace-nowrap overflow-hidden text-ellipsis">{getNavLabel('kids-zone', 'Kids Zone')}</button>}
                  {customKidsPages.map(page => <button key={page.id} onClick={() => handleLinkClick(`/${page.slug}/`)} className="w-full text-left py-1.5 text-xs text-slate-700 whitespace-nowrap overflow-hidden text-ellipsis">{shortLabel(page.navLabel || page.title)}</button>)}
                  {isNavEnabled('resources') && <>
                    <button onClick={() => handleLinkClick('/resources/')} className="w-full text-left py-1.5 text-xs text-slate-700 whitespace-nowrap overflow-hidden text-ellipsis">{getNavLabel('resources', 'Resources')}</button>
                    <button onClick={() => handleLinkClick('/worksheets/')} className="w-full text-left py-1.5 text-xs text-slate-700 whitespace-nowrap overflow-hidden text-ellipsis">Worksheets</button>
                    <button onClick={() => handleLinkClick('/quiz/')} className="w-full text-left py-1.5 text-xs text-slate-700 whitespace-nowrap overflow-hidden text-ellipsis">Islamic Quiz</button>
                  </>}
                  {customResourcePages.map(page => <button key={page.id} onClick={() => handleLinkClick(`/${page.slug}/`)} className="w-full text-left py-1.5 text-xs text-slate-700 whitespace-nowrap overflow-hidden text-ellipsis">{shortLabel(page.navLabel || page.title)}</button>)}
                  {isNavEnabled('about') && <button onClick={() => handleLinkClick('/about/')} className="w-full text-left py-1.5 text-xs text-slate-700 whitespace-nowrap overflow-hidden text-ellipsis">{getNavLabel('about', 'About')}</button>}
                  {customTopPages.map(page => <button key={page.id} onClick={() => handleLinkClick(`/${page.slug}/`)} className="w-full text-left py-1.5 text-xs text-slate-700 whitespace-nowrap overflow-hidden text-ellipsis">{shortLabel(page.navLabel || page.title)}</button>)}
                </div>
              )}
            </div>

            {/* 8. Contact */}
            {isNavEnabled('contact') && (
              <button
                onClick={() => handleLinkClick('/contact/')}
                className={`w-full text-left px-3 py-2.5 rounded-xl text-[13.5px] font-medium whitespace-nowrap overflow-hidden text-ellipsis ${
                  isCurrent('/contact') ? 'text-[#0A9A63] font-bold bg-emerald-50' : 'text-slate-800'
                }`}
              >
                {getNavLabel('contact', 'Contact')}
              </button>
            )}

            <div className="pt-4 border-t border-slate-100 space-y-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setPrayerModalOpen(true);
                }}
                className="w-full py-2.5 bg-amber-100 text-amber-900 text-xs font-bold rounded-xl flex items-center justify-center gap-2 cursor-pointer border border-amber-200"
              >
                <Clock className="w-4 h-4 text-amber-700" />
                <span>Today's Prayer Times</span>
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleCtaClick();
                }}
                className="w-full py-3 bg-[#0A9A63] text-white text-sm font-bold rounded-xl text-center shadow-sm cursor-pointer"
              >
                {headerNavSettings?.ctaButtonText || 'Book Free Trial Class'}
              </button>

            </div>

          </div>
        )}
      </header>

      {/* Prayer Times Modal */}
      {/* Slim sticky bar: nav only, no logo — appears after scrolling past full header */}
      <div
        aria-hidden={!isScrolled}
        className={`fixed inset-x-0 top-0 z-[55] bg-white/95 shadow-md border-b border-emerald-100 transition-transform duration-300 ${isScrolled ? 'translate-y-0' : '-translate-y-full pointer-events-none'}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[52px] flex items-center justify-between gap-2">
          <nav className="hidden lg:flex items-center gap-0.5 text-[13px] font-medium text-slate-700">
            <button onClick={() => handleLinkClick('/')} className="px-2.5 py-1.5 rounded-lg whitespace-nowrap hover:text-[#0A9A63] hover:bg-slate-50 cursor-pointer">Home</button>
            {isNavEnabled('courses') && <button onClick={() => handleLinkClick('/courses/')} className="px-2.5 py-1.5 rounded-lg whitespace-nowrap hover:text-[#0A9A63] hover:bg-slate-50 cursor-pointer">{getNavLabel('courses', 'Courses')}</button>}
            {isNavEnabled('teachers') && <button onClick={() => handleLinkClick('/teachers/')} className="px-2.5 py-1.5 rounded-lg whitespace-nowrap hover:text-[#0A9A63] hover:bg-slate-50 cursor-pointer">{getNavLabel('teachers', 'Teachers')}</button>}
            {isNavEnabled('fee') && <button onClick={() => handleLinkClick('/fees/')} className="px-2.5 py-1.5 rounded-lg whitespace-nowrap hover:text-[#0A9A63] hover:bg-slate-50 cursor-pointer">{getNavLabel('fee', 'Fees')}</button>}
            {isNavEnabled('contact') && <button onClick={() => handleLinkClick('/contact/')} className="px-2.5 py-1.5 rounded-lg whitespace-nowrap hover:text-[#0A9A63] hover:bg-slate-50 cursor-pointer">{getNavLabel('contact', 'Contact')}</button>}
          </nav>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl text-slate-700 hover:text-[#0A9A63] hover:bg-slate-100 transition-colors cursor-pointer"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
          <div className="flex items-center gap-2">
            <button
              onClick={() => handleLinkClick('/admission/')}
              className={`inline-flex items-center justify-center h-10 px-3.5 text-white text-xs font-bold rounded-full shadow-sm transition-all duration-200 cursor-pointer ${isCurrent('/admission') ? 'bg-[#086A47]' : 'bg-[#0E2145] hover:bg-[#176BC4]'}`}
            >
              Admission
            </button>
            <button
              onClick={handleCtaClick}
              className="inline-flex items-center justify-center h-10 px-3.5 bg-[#0A9A63] hover:bg-[#086A47] text-white text-xs font-bold rounded-full shadow-sm transition-all duration-200 cursor-pointer"
            >
              {headerNavSettings?.ctaButtonText || 'Free Trial'}
            </button>
          </div>
        </div>
      </div>
      <PrayerTimesModal 
        isOpen={prayerModalOpen} 
        onClose={() => setPrayerModalOpen(false)} 
      />
    </>
  );
};
