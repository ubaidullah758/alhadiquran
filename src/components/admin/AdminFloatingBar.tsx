import React, { useState } from 'react';
import { useCms } from '../../context/CmsContext';
import { 
  ShieldCheck, 
  Edit3, 
  Settings, 
  LogOut, 
  X, 
  CheckCircle2, 
  ChevronUp, 
  ChevronDown, 
  Home, 
  BookOpen, 
  Users, 
  PhoneCall, 
  FileText, 
  Smile, 
  Layers, 
  ExternalLink,
  Save,
  MessageSquare,
  Sparkles
} from 'lucide-react';
import { AdminTab } from './AdminLayout';
import { AdminHomeContent } from './AdminHomeContent';
import { AdminTeachers } from './AdminTeachers';
import { AdminCourses } from './AdminCourses';
import { AdminPageText } from './AdminPageText';
import { AdminContact } from './AdminContact';
import { AdminHeaderNav } from './AdminHeaderNav';
import { AdminResources } from './AdminResources';
import { AdminKidsZone } from './AdminKidsZone';
import { AdminTestimonials } from './AdminTestimonials';
import { AdminAnnouncements } from './AdminAnnouncements';

interface AdminFloatingBarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export const AdminFloatingBar: React.FC<AdminFloatingBarProps> = ({ currentPath, onNavigate }) => {
  const { adminUser, logout } = useCms();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isBarMinimized, setIsBarMinimized] = useState(false);
  const [activeTab, setActiveTab] = useState<AdminTab>('homepage');
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  // If not logged in as admin, do not render
  if (!adminUser) return null;

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  // Determine the default admin tab for the current public route
  const getContextualTab = (): AdminTab => {
    const p = currentPath.toLowerCase();
    if (p.includes('/courses')) return 'courses';
    if (p.includes('/teachers')) return 'teachers';
    if (p.includes('/fees') || p.includes('/fee')) return 'pagetext';
    if (p.includes('/about')) return 'pagetext';
    if (p.includes('/contact')) return 'contact';
    if (p.includes('/kids-zone') || p.includes('/kids')) return 'kidszone';
    if (p.includes('/resources')) return 'resources';
    if (p.includes('/testimonials')) return 'testimonials';
    return 'homepage';
  };

  const handleOpenEditor = (tab?: AdminTab) => {
    setActiveTab(tab || getContextualTab());
    setIsDrawerOpen(true);
  };

  const getPageTitleLabel = (): string => {
    const p = currentPath.toLowerCase();
    if (p.includes('/courses')) return 'Courses Page';
    if (p.includes('/teachers')) return 'Teachers Faculty';
    if (p.includes('/fees') || p.includes('/fee')) return 'Fee Structure';
    if (p.includes('/about')) return 'About Page';
    if (p.includes('/contact')) return 'Contact & Address';
    if (p.includes('/kids-zone') || p.includes('/kids')) return 'Kids Zone';
    if (p.includes('/resources')) return 'Islamic Resources';
    if (p.includes('/testimonials')) return 'Testimonials';
    return 'Homepage';
  };

  return (
    <>
      {/* Toast Notification for Quick Edits */}
      {toast && (
        <div className="fixed top-5 right-5 z-[9999] bg-[#0E2145] text-white px-5 py-3 rounded-2xl shadow-2xl border border-emerald-400/50 flex items-center gap-3 animate-in fade-in slide-in-from-top-4 duration-300">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="text-sm font-semibold">{toast.message}</span>
        </div>
      )}

      {/* Floating Bottom Admin Bar */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[9000] w-auto max-w-[96vw]">
        {isBarMinimized ? (
          <button
            onClick={() => setIsBarMinimized(false)}
            className="flex items-center gap-2 px-4 py-2.5 bg-[#0E2145]/95 hover:bg-[#0E2145] text-white rounded-full shadow-2xl border border-emerald-400/50 backdrop-blur-md transition-all text-xs font-bold cursor-pointer hover:scale-105"
            title="Open Admin Quick-Edit Bar"
          >
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Admin Active</span>
            <ChevronUp className="w-3.5 h-3.5 text-emerald-300" />
          </button>
        ) : (
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 px-4 py-2.5 bg-[#0E2145]/95 backdrop-blur-md text-white rounded-2xl sm:rounded-full shadow-2xl border border-emerald-400/50">
            {/* Admin Badge */}
            <div className="flex items-center gap-2 pr-2 border-r border-slate-700/80">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <div className="flex flex-col text-left">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-300">
                  Admin Logged In
                </span>
                <span className="text-[10px] text-slate-300 hidden sm:inline truncate max-w-[150px]">
                  {adminUser.email}
                </span>
              </div>
            </div>

            {/* Contextual Quick Edit Button */}
            <button
              onClick={() => handleOpenEditor()}
              className="flex items-center gap-1.5 px-3.5 py-1.5 bg-[#0A9A63] hover:bg-[#086A47] text-white rounded-xl text-xs font-bold shadow-sm transition-all cursor-pointer hover:scale-102"
              title={`Quick edit content for ${getPageTitleLabel()}`}
            >
              <Edit3 className="w-3.5 h-3.5 text-amber-300" />
              <span>Edit {getPageTitleLabel()}</span>
            </button>

            {/* Quick Contact & Address */}
            <button
              onClick={() => handleOpenEditor('contact')}
              className="hidden md:flex items-center gap-1.5 px-3 py-1.5 bg-white/10 hover:bg-white/20 text-slate-200 hover:text-white rounded-xl text-xs font-semibold transition-all cursor-pointer"
              title="Edit Campus Address, WhatsApp & Phone"
            >
              <PhoneCall className="w-3.5 h-3.5 text-emerald-400" />
              <span>Contact & Address</span>
            </button>

            {/* Jump to Full Admin Dashboard */}
            <button
              onClick={() => onNavigate('/admin')}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-[#D4AF37] hover:bg-[#c49f2e] text-slate-950 rounded-xl text-xs font-bold transition-all cursor-pointer hover:scale-102"
              title="Open full admin portal with all tabs"
            >
              <Settings className="w-3.5 h-3.5" />
              <span>Admin Portal</span>
            </button>

            {/* Logout Button */}
            <button
              onClick={logout}
              className="p-1.5 text-slate-400 hover:text-rose-400 transition-colors cursor-pointer"
              title="Logout from Admin Mode"
            >
              <LogOut className="w-4 h-4" />
            </button>

            {/* Minimize Bar */}
            <button
              onClick={() => setIsBarMinimized(true)}
              className="p-1.5 text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
              title="Minimize bar"
            >
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* In-Page Quick Editor Slide-Over Drawer */}
      {isDrawerOpen && (
        <div className="fixed inset-0 z-[9500] flex justify-end">
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity"
            onClick={() => setIsDrawerOpen(false)}
          />

          {/* Drawer Container */}
          <div className="relative w-full max-w-3xl bg-[#F0F5F2] h-full shadow-2xl flex flex-col z-10 overflow-hidden animate-in slide-in-from-right duration-300 border-l border-emerald-300/40">
            
            {/* Drawer Header */}
            <div className="bg-[#0E2145] text-white px-6 py-4 flex items-center justify-between border-b border-emerald-400/30">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-400">
                  <Edit3 className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-white flex items-center gap-2">
                    <span>Live Page Editor</span>
                    <span className="text-xs font-normal text-emerald-300 bg-emerald-950/60 px-2 py-0.5 rounded-full border border-emerald-500/30">
                      Changes apply across whole website
                    </span>
                  </h2>
                  <p className="text-xs text-slate-300">
                    Edit content directly. Saved changes update live on all pages and tabs immediately.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    setIsDrawerOpen(false);
                    onNavigate('/admin');
                  }}
                  className="px-3 py-1.5 bg-white/10 hover:bg-white/20 text-xs font-medium rounded-lg text-slate-200 flex items-center gap-1.5 transition-colors"
                >
                  <ExternalLink className="w-3 h-3" />
                  <span>Full Dashboard</span>
                </button>
                <button
                  onClick={() => setIsDrawerOpen(false)}
                  className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Quick Tab Selector Strip */}
            <div className="bg-white border-b border-slate-200 px-4 py-2 flex items-center gap-2 overflow-x-auto scrollbar-none text-xs">
              {[
                { id: 'homepage' as AdminTab, label: 'Homepage Hero & Ayah', icon: Home },
                { id: 'contact' as AdminTab, label: 'Address & Contact', icon: PhoneCall },
                { id: 'pagetext' as AdminTab, label: 'Page Titles & Text', icon: FileText },
                { id: 'courses' as AdminTab, label: 'Course Catalog', icon: BookOpen },
                { id: 'teachers' as AdminTab, label: 'Teachers Faculty', icon: Users },
                { id: 'headernav' as AdminTab, label: 'Navigation Menu', icon: Settings },
                { id: 'kidszone' as AdminTab, label: 'Kids Zone', icon: Smile },
                { id: 'resources' as AdminTab, label: 'Islamic Resources', icon: Layers },
                { id: 'testimonials' as AdminTab, label: 'Testimonials', icon: MessageSquare },
                { id: 'announcements' as AdminTab, label: 'Banner', icon: Sparkles }
              ].map(tab => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold whitespace-nowrap transition-all cursor-pointer ${
                      isActive 
                        ? 'bg-[#0A9A63] text-white shadow-xs' 
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Drawer Body - Render Active Admin Form */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {activeTab === 'homepage' && (
                <AdminHomeContent onShowToast={showToast} />
              )}
              {activeTab === 'contact' && (
                <AdminContact onShowToast={showToast} />
              )}
              {activeTab === 'pagetext' && (
                <AdminPageText onShowToast={showToast} />
              )}
              {activeTab === 'courses' && (
                <AdminCourses onShowToast={showToast} />
              )}
              {activeTab === 'teachers' && (
                <AdminTeachers onShowToast={showToast} />
              )}
              {activeTab === 'headernav' && (
                <AdminHeaderNav onShowToast={showToast} />
              )}
              {activeTab === 'kidszone' && (
                <AdminKidsZone onShowToast={showToast} />
              )}
              {activeTab === 'resources' && (
                <AdminResources onShowToast={showToast} />
              )}
              {activeTab === 'testimonials' && (
                <AdminTestimonials onShowToast={showToast} />
              )}
              {activeTab === 'announcements' && (
                <AdminAnnouncements onShowToast={showToast} />
              )}
            </div>

            {/* Drawer Footer */}
            <div className="bg-white px-6 py-3 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
              <span className="flex items-center gap-1.5 text-[#086A47] font-semibold">
                <CheckCircle2 className="w-4 h-4 text-[#0A9A63]" />
                All changes sync automatically across all pages
              </span>
              <button
                onClick={() => setIsDrawerOpen(false)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-xl transition-colors cursor-pointer"
              >
                Close Editor
              </button>
            </div>

          </div>
        </div>
      )}
    </>
  );
};
