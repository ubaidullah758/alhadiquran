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
  const getNavLabel = (id: string, defaultLabel: string) => {
    const item = getNavItem(id);
    return item?.label || defaultLabel;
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
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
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
    window.scrollTo({ top: 0, behavior: 'smooth' });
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
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between">
            
            {/* Contact Details & Worldwide Academy Indicator */}
            <div className="flex items-center gap-4 sm:gap-6 text-emerald-50">
              <a 
                href={`tel:${(headerNavSettings?.phoneDisplay || contactSettings?.primaryPhone || '+923324875992').replace(/\s+/g, '')}`}
                className="flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-amber-300" />
                <span className="font-semibold">{headerNavSettings?.phoneDisplay || contactSettings?.displayPhone || '+92 332 4875992'}</span>
              </a>

              <div className="hidden md:flex items-center gap-1.5 text-emerald-100/80">
                <MapPin className="w-3.5 h-3.5 text-emerald-300" />
                <span>Worldwide Virtual Classes (UK, USA, CA, UAE, AU)</span>
              </div>
            </div>

            {/* Quick Actions: WhatsApp, Prayer Times Modal Trigger & Admin Direct Access */}
            <div className="flex items-center gap-2.5 sm:gap-4">
              {/* Direct WhatsApp Quick Chat */}
              <a
                href={contactSettings?.whatsappDirectUrl || 'https://wa.me/923324875992'}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-700/80 hover:bg-emerald-700 text-white font-semibold text-[11px] transition-colors"
              >
                <MessageCircle className="w-3 h-3 text-emerald-200" />
                <span className="hidden xs:inline">WhatsApp</span>
              </a>

              {/* Today Prayer Time (Prominent Button from Screenshot 2) */}
              <button
                onClick={() => setPrayerModalOpen(true)}
                className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-[11px] transition-colors cursor-pointer shadow-2xs"
              >
                <Clock className="w-3 h-3" />
                <span>Today Prayer Time</span>
              </button>

              {/* Direct Admin Access */}
              <button
                onClick={() => handleLinkClick('/admin/')}
                className="p-1 rounded-md text-emerald-200 hover:text-white hover:bg-emerald-700/50 transition-colors cursor-pointer"
                title="Admin Portal"
                aria-label="Admin Portal"
              >
                <Shield className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>
        </div>
      )}

      {/* 2. Top Notification / Announcement Banner (Managed by Admin CMS) */}
      {showAnnouncement && (
        <div className={`px-4 py-2 text-xs font-semibold text-white flex items-center justify-between transition-colors z-40 relative ${
          announcement.type === 'alert'
            ? 'bg-rose-700'
            : announcement.type === 'promo'
            ? 'bg-amber-600'
            : announcement.type === 'event'
            ? 'bg-purple-700'
            : 'bg-[#0E2145]'
        }`}>
          <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 flex-1 text-center">
            <Megaphone className="w-3.5 h-3.5 shrink-0 animate-bounce" />
            <span className="font-extrabold uppercase px-1.5 py-0.5 bg-white/20 rounded text-[10px]">{announcement.badge}</span>
            <span>{announcement.text}</span>
            {announcement.linkUrl && (
              <button
                onClick={() => handleLinkClick(announcement.linkUrl || '/')}
                className="underline font-bold hover:text-emerald-200 ml-1.5 cursor-pointer inline-flex items-center"
              >
                {announcement.linkText || 'Learn More →'}
              </button>
            )}
          </div>
          <button
            onClick={() => setBannerDismissed(true)}
            className="p-1 hover:bg-white/20 rounded-md transition-colors cursor-pointer shrink-0"
            aria-label="Dismiss banner"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* 3. Main Navigation Header (Exact clean structure from Screenshot 1) */}
      <header className={`sticky top-0 z-40 w-full transition-all duration-200 ${
        isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-emerald-100 py-2.5' : 'bg-white border-b border-emerald-100/80 py-3.5'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Academy Brand Logo */}
          <button
            onClick={() => handleLinkClick('/')}
            className="focus:outline-hidden text-left"
            aria-label="Al Hadi Quran Academy Home"
          >
            <AlHadiLogo size={isScrolled ? 'sm' : 'md'} />
          </button>

          {/* Desktop Navigation Bar - Dynamically Controlled by Header & Navigation Manager */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2 text-[13.5px] font-medium text-slate-700">
            
            {/* 1. Home */}
            <button
              onClick={() => handleLinkClick('/')}
              className={`px-3 py-2 rounded-lg transition-colors cursor-pointer ${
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
                  className={`flex items-center gap-1 px-3 py-2 rounded-lg transition-colors cursor-pointer ${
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
                            <p className="text-xs font-semibold text-slate-800 group-hover:text-[#0A9A63]">
                              {course.title}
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
                          <div><p className="text-xs font-semibold text-slate-800 group-hover:text-[#0A9A63]">{page.navLabel || page.title}</p><p className="text-[11px] text-slate-500 line-clamp-1">Custom page</p></div>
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
                className={`px-3 py-2 rounded-lg transition-colors cursor-pointer ${
                  isCurrent('/teachers') ? 'text-[#0A9A63] font-bold bg-emerald-50' : 'hover:text-[#0A9A63] hover:bg-slate-50'
                }`}
              >
                {getNavLabel('teachers', 'Teachers')}
              </button>
            )}

            {/* 4. Kids */}
            {isNavEnabled('kids-zone') && (customKidsPages.length ? (
              <div className="relative">
                <button onClick={() => setKidsDropdownOpen(!kidsDropdownOpen)} className={`flex items-center gap-1 px-3 py-2 rounded-lg transition-colors cursor-pointer ${isCurrent('/kids-zone') ? 'text-[#0A9A63] font-bold bg-emerald-50' : 'hover:text-[#0A9A63] hover:bg-slate-50'}`}>
                  <span>{getNavLabel('kids-zone', 'Kids')}</span><ChevronDown className="w-3.5 h-3.5 text-slate-400"/>
                </button>
                {kidsDropdownOpen && <div className="absolute top-full left-0 mt-1.5 w-64 bg-white rounded-2xl shadow-xl border border-emerald-100 p-2.5 z-50">
                  <button onClick={() => handleLinkClick('/kids-zone/')} className="w-full text-left px-3 py-2 text-xs font-bold text-[#086A47] rounded-lg hover:bg-emerald-50">Kids Zone →</button>
                  {customKidsPages.map(page => <button key={page.id} onClick={() => handleLinkClick(`/${page.slug}/`)} className="w-full text-left px-3 py-2 text-xs text-slate-700 hover:bg-slate-50 rounded-lg">{page.navLabel || page.title}</button>)}
                </div>}
              </div>
            ) : (
              <button onClick={() => handleLinkClick('/kids-zone/')} className={`px-3 py-2 rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer ${isCurrent('/kids-zone') ? 'text-[#0A9A63] font-bold bg-emerald-50' : 'hover:text-[#0A9A63] hover:bg-slate-50'}`}><span>{getNavLabel('kids-zone', 'Kids')}</span><span className="text-[10px] font-bold px-1.5 py-0.2 bg-amber-100 text-amber-800 rounded-full border border-amber-200">Fun</span></button>
            ))}

            {/* 5. Fee Structure */}
            {isNavEnabled('fee') && (
              <button
                onClick={() => handleLinkClick('/fees/')}
                className={`px-3 py-2 rounded-lg transition-colors cursor-pointer ${
                  isCurrent('/fees') ? 'text-[#0A9A63] font-bold bg-emerald-50' : 'hover:text-[#0A9A63] hover:bg-slate-50'
                }`}
              >
                {getNavLabel('fee', 'Fee Structure')}
              </button>
            )}

            {/* 6. Resources */}
            {isNavEnabled('resources') && (
              <div className="relative" ref={resourcesRef}>
                <button
                  onClick={() => {
                    setResourcesDropdownOpen(!resourcesDropdownOpen);
                    setCoursesDropdownOpen(false);
                  }}
                  onMouseEnter={() => setResourcesDropdownOpen(true)}
                  className={`flex items-center gap-1 px-3 py-2 rounded-lg transition-colors cursor-pointer ${
                    isCurrent('/resources') || isCurrent('/worksheets') || isCurrent('/quiz') ? 'text-[#0A9A63] font-bold bg-emerald-50' : 'hover:text-[#0A9A63] hover:bg-slate-50'
                  }`}
                  aria-expanded={resourcesDropdownOpen}
                >
                  <span>{getNavLabel('resources', 'Resources')}</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${resourcesDropdownOpen ? 'rotate-180 text-[#0A9A63]' : 'text-slate-400'}`} />
                </button>

                {resourcesDropdownOpen && (
                  <div
                    onMouseLeave={() => setResourcesDropdownOpen(false)}
                    className="absolute top-full left-0 mt-1.5 w-64 bg-white rounded-2xl shadow-xl border border-emerald-100 p-2.5 animate-fadeIn z-50 space-y-0.5"
                  >
                    <button
                      onClick={() => handleLinkClick('/resources/')}
                      className="w-full text-left px-3 py-2 text-xs font-bold text-[#086A47] hover:bg-emerald-50 rounded-lg flex items-center justify-between border-b border-slate-100 pb-2 mb-1"
                    >
                      <span>Complete Islamic Library</span>
                      <span>→</span>
                    </button>
                    <button onClick={() => handleLinkClick('/resources/duas/')} className="w-full text-left px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 rounded-lg flex items-center gap-2">
                      <Bookmark className="w-3.5 h-3.5 text-[#0A9A63]" /> Daily Masnoon Duas
                    </button>
                    <button onClick={() => handleLinkClick('/resources/hadith/')} className="w-full text-left px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 rounded-lg flex items-center gap-2">
                      <BookOpen className="w-3.5 h-3.5 text-[#176BC4]" /> 40 Hadith Collection
                    </button>
                    <button onClick={() => handleLinkClick('/resources/salah/')} className="w-full text-left px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 rounded-lg flex items-center gap-2">
                      <Activity className="w-3.5 h-3.5 text-[#0A9A63]" /> Salah & Wudu Guide
                    </button>
                    <button onClick={() => handleLinkClick('/resources/seerah/')} className="w-full text-left px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 rounded-lg flex items-center gap-2">
                      <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" /> Seerah of Prophet (ﷺ)
                    </button>
                    <button onClick={() => handleLinkClick('/resources/ramadan/')} className="w-full text-left px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 rounded-lg flex items-center gap-2">
                      <Moon className="w-3.5 h-3.5 text-indigo-600" /> Ramadan & Fasting Guide
                    </button>
                    <button onClick={() => handleLinkClick('/worksheets/')} className="w-full text-left px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 rounded-lg flex items-center gap-2 border-t border-slate-100 pt-1.5">
                      <FileText className="w-3.5 h-3.5 text-emerald-600" /> Downloadable Worksheets
                    </button>
                    <button onClick={() => handleLinkClick('/quiz/')} className="w-full text-left px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 rounded-lg flex items-center gap-2">
                      <HelpCircle className="w-3.5 h-3.5 text-amber-500" /> Interactive Islamic Quiz
                    </button>
                    {customResourcePages.map((page) => (
                      <button key={page.id} onClick={() => handleLinkClick(`/${page.slug}/`)} className="w-full text-left px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 rounded-lg flex items-center gap-2 border-t border-slate-100"><FileText className="w-3.5 h-3.5 text-emerald-600" /> {page.navLabel || page.title}</button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* CMS-created top-level pages */}
            {customTopPages.map((page) => (
              <button key={page.id} onClick={() => handleLinkClick(`/${page.slug}/`)} className={`px-3 py-2 rounded-lg transition-colors cursor-pointer ${isCurrent(`/${page.slug}`) ? 'text-[#0A9A63] font-bold bg-emerald-50' : 'hover:text-[#0A9A63] hover:bg-slate-50'}`}>
                {page.navLabel || page.title}
              </button>
            ))}

            {/* 7. About */}
            {isNavEnabled('about') && (
              <button
                onClick={() => handleLinkClick('/about/')}
                className={`px-3 py-2 rounded-lg transition-colors cursor-pointer ${
                  isCurrent('/about') ? 'text-[#0A9A63] font-bold bg-emerald-50' : 'hover:text-[#0A9A63] hover:bg-slate-50'
                }`}
              >
                {getNavLabel('about', 'About')}
              </button>
            )}

            {/* 8. Contact */}
            {isNavEnabled('contact') && (
              <button
                onClick={() => handleLinkClick('/contact/')}
                className={`px-3 py-2 rounded-lg transition-colors cursor-pointer ${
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
              onClick={handleCtaClick}
              className="inline-flex items-center justify-center px-5 py-2.5 bg-[#0A9A63] hover:bg-[#086A47] text-white text-xs sm:text-sm font-bold rounded-full shadow-sm hover:shadow-md transition-all duration-200 border border-emerald-500/30 cursor-pointer"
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
          <div className="lg:hidden fixed inset-x-0 top-[108px] bottom-0 bg-white z-50 overflow-y-auto border-t border-slate-100 p-4 space-y-2 animate-fadeIn">
            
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
              className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium ${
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
                  className="w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium text-slate-800 flex items-center justify-between"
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
                        className="w-full text-left py-1.5 text-xs text-slate-700 hover:text-[#0A9A63] flex items-center gap-2"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                        <span className="truncate">{c.title}</span>
                      </button>
                    ))}
                    {customCoursePages.map(page => <button key={page.id} onClick={() => handleLinkClick(`/${page.slug}/`)} className="w-full text-left py-1.5 text-xs text-slate-700 hover:text-[#0A9A63]">{page.navLabel || page.title}</button>)}
                  </div>
                )}
              </div>
            )}

            {/* 3. Teachers */}
            {isNavEnabled('teachers') && (
              <button
                onClick={() => handleLinkClick('/teachers/')}
                className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium ${
                  isCurrent('/teachers') ? 'text-[#0A9A63] font-bold bg-emerald-50' : 'text-slate-800'
                }`}
              >
                {getNavLabel('teachers', 'Teachers')}
              </button>
            )}

            {/* 4. Kids */}
            {isNavEnabled('kids-zone') && (customKidsPages.length ? (
              <div>
                <button onClick={() => setMobileKidsOpen(!mobileKidsOpen)} className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium flex items-center justify-between ${isCurrent('/kids-zone') ? 'text-[#0A9A63] font-bold bg-emerald-50' : 'text-slate-800'}`}><span>{getNavLabel('kids-zone', 'Kids')}</span><ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${mobileKidsOpen ? 'rotate-180' : ''}`}/></button>
                {mobileKidsOpen && <div className="pl-4 pr-2 py-1 space-y-1 bg-slate-50 rounded-xl my-1 border border-slate-100"><button onClick={() => handleLinkClick('/kids-zone/')} className="w-full text-left py-1.5 text-xs font-bold text-[#086A47]">Kids Zone →</button>{customKidsPages.map(page => <button key={page.id} onClick={() => handleLinkClick(`/${page.slug}/`)} className="w-full text-left py-1.5 text-xs text-slate-700">{page.navLabel || page.title}</button>)}</div>}
              </div>
            ) : (
              <button onClick={() => handleLinkClick('/kids-zone/')} className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium flex items-center justify-between ${isCurrent('/kids-zone') ? 'text-[#0A9A63] font-bold bg-emerald-50' : 'text-slate-800'}`}><span>{getNavLabel('kids-zone', 'Kids')}</span><span className="text-[10px] font-bold px-2 py-0.5 bg-amber-100 text-amber-800 rounded-full">Fun Games & Duas</span></button>
            ))}

            {/* 5. Fee Structure */}
            {isNavEnabled('fee') && (
              <button
                onClick={() => handleLinkClick('/fees/')}
                className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium ${
                  isCurrent('/fees') ? 'text-[#0A9A63] font-bold bg-emerald-50' : 'text-slate-800'
                }`}
              >
                {getNavLabel('fee', 'Fee Structure')}
              </button>
            )}

            {/* 6. Resources Accordion */}
            {isNavEnabled('resources') && (
              <div>
                <button
                  onClick={() => setMobileResourcesOpen(!mobileResourcesOpen)}
                  className="w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium text-slate-800 flex items-center justify-between"
                >
                  <span>{getNavLabel('resources', 'Resources')}</span>
                  <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${mobileResourcesOpen ? 'rotate-180' : ''}`} />
                </button>

                {mobileResourcesOpen && (
                  <div className="pl-4 pr-2 py-1 space-y-1 bg-slate-50 rounded-xl my-1 border border-slate-100">
                    <button onClick={() => handleLinkClick('/resources/')} className="w-full text-left py-1.5 text-xs font-bold text-[#086A47]">
                      Complete Resource Library →
                    </button>
                    <button onClick={() => handleLinkClick('/resources/duas/')} className="w-full text-left py-1.5 text-xs text-slate-700">Daily Duas</button>
                    <button onClick={() => handleLinkClick('/resources/hadith/')} className="w-full text-left py-1.5 text-xs text-slate-700">40 Hadith</button>
                    <button onClick={() => handleLinkClick('/resources/salah/')} className="w-full text-left py-1.5 text-xs text-slate-700">Salah Guide</button>
                    <button onClick={() => handleLinkClick('/resources/ramadan/')} className="w-full text-left py-1.5 text-xs text-slate-700">Ramadan Guide</button>
                    <button onClick={() => handleLinkClick('/worksheets/')} className="w-full text-left py-1.5 text-xs text-slate-700">Worksheets</button>
                    <button onClick={() => handleLinkClick('/quiz/')} className="w-full text-left py-1.5 text-xs text-slate-700">Interactive Quiz</button>
                    {customResourcePages.map((page) => <button key={page.id} onClick={() => handleLinkClick(`/${page.slug}/`)} className="w-full text-left py-1.5 text-xs text-slate-700">{page.navLabel || page.title}</button>)}
                  </div>
                )}
              </div>
            )}

            {/* CMS-created top-level pages */}
            {customTopPages.map((page) => <button key={page.id} onClick={() => handleLinkClick(`/${page.slug}/`)} className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium ${isCurrent(`/${page.slug}`) ? 'text-[#0A9A63] font-bold bg-emerald-50' : 'text-slate-800'}`}>{page.navLabel || page.title}</button>)}

            {/* 7. About */}
            {isNavEnabled('about') && (
              <button
                onClick={() => handleLinkClick('/about/')}
                className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium ${
                  isCurrent('/about') ? 'text-[#0A9A63] font-bold bg-emerald-50' : 'text-slate-800'
                }`}
              >
                {getNavLabel('about', 'About')}
              </button>
            )}

            {/* 8. Contact */}
            {isNavEnabled('contact') && (
              <button
                onClick={() => handleLinkClick('/contact/')}
                className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium ${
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

              <button
                onClick={() => handleLinkClick('/admin/')}
                className="w-full py-2 text-center text-xs font-medium text-slate-500 hover:text-[#0A9A63] flex items-center justify-center gap-1.5"
              >
                <Shield className="w-3.5 h-3.5" />
                <span>Admin Login Portal</span>
              </button>
            </div>

          </div>
        )}
      </header>

      {/* Prayer Times Modal */}
      <PrayerTimesModal 
        isOpen={prayerModalOpen} 
        onClose={() => setPrayerModalOpen(false)} 
      />
    </>
  );
};
