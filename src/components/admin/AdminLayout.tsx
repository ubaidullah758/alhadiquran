import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  BookOpen, 
  MessageSquare, 
  Megaphone, 
  Home, 
  PhoneCall, 
  ClipboardList, 
  Settings, 
  LogOut, 
  ExternalLink, 
  Menu, 
  X, 
  ShieldCheck, 
  Sparkles,
  Bell,
  CheckCircle2,
  AlertCircle,
  Compass,
  FileText,
  Layers,
  Smile,
  FilePlus2
} from 'lucide-react';
import { AlHadiLogo } from '../common/AlHadiLogo';
import { useCms } from '../../context/CmsContext';

export type AdminTab = 
  | 'overview' 
  | 'teachers' 
  | 'courses' 
  | 'pages'
  | 'headernav'
  | 'pagetext'
  | 'resources'
  | 'kidszone'
  | 'testimonials' 
  | 'announcements' 
  | 'homepage' 
  | 'contact' 
  | 'bookings' 
  | 'settings';

interface AdminLayoutProps {
  activeTab: AdminTab;
  onSelectTab: (tab: AdminTab) => void;
  onNavigatePublic: (path: string) => void;
  children: React.ReactNode;
  toastMessage?: { type: 'success' | 'error' | 'info'; message: string } | null;
  onClearToast?: () => void;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({
  activeTab,
  onSelectTab,
  onNavigatePublic,
  children,
  toastMessage,
  onClearToast
}) => {
  const { adminUser, logout, trialBookings, announcement } = useCms();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const pendingBookingsCount = trialBookings.filter(b => b.status === 'new').length;

  const navItems = [
    { id: 'overview' as AdminTab, label: 'Overview & Stats', icon: LayoutDashboard },
    { id: 'teachers' as AdminTab, label: 'Faculty & Teachers', icon: Users },
    { id: 'courses' as AdminTab, label: 'Course Catalog', icon: BookOpen },
    { id: 'pages' as AdminTab, label: 'Pages & Page Builder', icon: FilePlus2 },
    { id: 'headernav' as AdminTab, label: 'Header & Navigation', icon: Compass },
    { id: 'pagetext' as AdminTab, label: 'Page Text & Headings', icon: FileText },
    { id: 'resources' as AdminTab, label: 'Islamic Resources & Duas', icon: Layers },
    { id: 'kidszone' as AdminTab, label: 'Kids Zone Activities', icon: Smile },
    { id: 'testimonials' as AdminTab, label: 'Student Testimonials', icon: MessageSquare },
    { 
      id: 'announcements' as AdminTab, 
      label: 'Announcements Banner', 
      icon: Megaphone,
      badge: announcement.enabled ? 'Active' : undefined,
      badgeColor: 'bg-emerald-100 text-emerald-800'
    },
    { id: 'homepage' as AdminTab, label: 'Homepage Content', icon: Home },
    { id: 'contact' as AdminTab, label: 'Contact & Academy Info', icon: PhoneCall },
    { 
      id: 'bookings' as AdminTab, 
      label: 'Trial Inquiries', 
      icon: ClipboardList,
      badge: pendingBookingsCount > 0 ? `${pendingBookingsCount} New` : undefined,
      badgeColor: 'bg-amber-100 text-amber-900 animate-pulse'
    },
    { id: 'settings' as AdminTab, label: 'Settings & Backups', icon: Settings },
  ];

  const handleTabClick = (tab: AdminTab) => {
    onSelectTab(tab);
    setMobileSidebarOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#F0F5F2] text-slate-800 flex flex-col font-sans">
      
      {/* Toast Notification Container */}
      {toastMessage && (
        <div className="fixed top-5 right-5 z-50 animate-bounce">
          <div className={`flex items-center gap-3 px-5 py-3.5 rounded-2xl shadow-xl border text-sm font-semibold ${
            toastMessage.type === 'success' 
              ? 'bg-emerald-900 text-white border-emerald-700' 
              : toastMessage.type === 'error'
              ? 'bg-rose-900 text-white border-rose-700'
              : 'bg-slate-900 text-white border-slate-700'
          }`}>
            {toastMessage.type === 'success' ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-300" />
            ) : (
              <AlertCircle className="w-5 h-5 text-rose-300" />
            )}
            <span>{toastMessage.message}</span>
            {onClearToast && (
              <button 
                onClick={onClearToast}
                className="ml-2 text-white/70 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Top Navbar */}
      <header className="bg-[#0E2145] text-white border-b border-emerald-900/50 sticky top-0 z-40 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          {/* Brand & Mobile Hamburger */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
              className="lg:hidden p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              aria-label="Toggle menu"
            >
              {mobileSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <div className="flex items-center gap-2 cursor-pointer" onClick={() => onSelectTab('overview')}>
              <AlHadiLogo variant="white" size="sm" showTagline={false} />
              <span className="hidden sm:inline-flex px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 text-[11px] font-extrabold uppercase tracking-wider">
                Admin CMS
              </span>
            </div>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5 sm:gap-4">
            
            {/* View Live Public Site */}
            <button
              onClick={() => onNavigatePublic('/')}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-all border border-white/15 cursor-pointer shadow-xs"
            >
              <span>View Public Website</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>

            {/* Admin User Info & Logout */}
            <div className="flex items-center gap-2 sm:gap-3 pl-2 sm:pl-3 border-l border-white/20">
              <div className="hidden md:flex flex-col items-end">
                <span className="text-xs font-bold text-white">
                  {adminUser?.displayName || 'Academy Owner'}
                </span>
                <span className="text-[10px] text-emerald-300 font-medium truncate max-w-[160px]">
                  {adminUser?.email || 'alhadiquran.com@gmail.com'}
                </span>
              </div>

              <button
                onClick={logout}
                className="p-2 rounded-xl bg-rose-500/20 hover:bg-rose-600 text-rose-200 hover:text-white transition-colors cursor-pointer title"
                title="Sign Out of Admin"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Main Container */}
      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 flex gap-6">
        
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-64 shrink-0">
          <div className="bg-white/95 rounded-2xl border border-emerald-200/80 shadow-xs p-4 sticky top-24 space-y-1.5">
            
            <div className="px-3 py-2 mb-2 flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-slate-600 border-b border-slate-100">
              <ShieldCheck className="w-4 h-4 text-[#0A9A63]" />
              <span>Control Panel</span>
            </div>

            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleTabClick(item.id)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#086A47] text-white shadow-xs'
                      : 'text-slate-700 hover:bg-emerald-50 hover:text-[#086A47]'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-500'}`} />
                    <span>{item.label}</span>
                  </div>

                  {item.badge && (
                    <span className={`px-2 py-0.5 text-[10px] font-extrabold rounded-full ${item.badgeColor || 'bg-slate-100 text-slate-800'}`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}

            <div className="pt-4 mt-4 border-t border-slate-100">
              <div className="p-3 rounded-xl bg-emerald-50/80 border border-emerald-200 text-slate-700 text-xs space-y-1">
                <div className="font-extrabold text-[#086A47] flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Real-Time Sync</span>
                </div>
                <p className="text-[11px] leading-relaxed text-slate-600">
                  Edits made here update the public academy website immediately.
                </p>
              </div>
            </div>

          </div>
        </aside>

        {/* Mobile Sidebar Drawer */}
        {mobileSidebarOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <div 
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs"
              onClick={() => setMobileSidebarOpen(false)}
            />
            <div className="relative w-72 max-w-[85vw] bg-white h-full shadow-2xl p-5 overflow-y-auto flex flex-col justify-between z-10 animate-slideRight">
              <div className="space-y-2">
                <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                  <AlHadiLogo variant="dark" size="sm" showTagline={false} />
                  <button 
                    onClick={() => setMobileSidebarOpen(false)}
                    className="p-2 rounded-xl bg-slate-100 text-slate-600"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="space-y-1 pt-2">
                  {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeTab === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => handleTabClick(item.id)}
                        className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-bold transition-all ${
                          isActive
                            ? 'bg-[#086A47] text-white shadow-xs'
                            : 'text-slate-700 hover:bg-emerald-50 hover:text-[#086A47]'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <Icon className="w-4 h-4" />
                          <span>{item.label}</span>
                        </div>
                        {item.badge && (
                          <span className={`px-2 py-0.5 text-[10px] font-extrabold rounded-full ${item.badgeColor}`}>
                            {item.badge}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <button
                  onClick={logout}
                  className="w-full py-2.5 px-4 bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-xs rounded-xl flex items-center justify-center gap-2"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Dynamic Content View */}
        <main className="flex-1 min-w-0">
          {children}
        </main>

      </div>

    </div>
  );
};
