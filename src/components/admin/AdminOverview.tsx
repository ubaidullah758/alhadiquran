import React from 'react';
import { 
  Users, 
  BookOpen, 
  MessageSquare, 
  Megaphone, 
  ClipboardList, 
  Plus, 
  ArrowRight, 
  CheckCircle2, 
  Sparkles, 
  TrendingUp,
  Clock,
  Send,
  ShieldCheck,
  Globe
} from 'lucide-react';
import { useCms } from '../../context/CmsContext';
import { AdminTab } from './AdminLayout';

interface AdminOverviewProps {
  onSelectTab: (tab: AdminTab) => void;
  onShowToast: (msg: string) => void;
}

export const AdminOverview: React.FC<AdminOverviewProps> = ({
  onSelectTab,
  onShowToast
}) => {
  const { 
    teachers, 
    courses, 
    testimonials, 
    announcement, 
    trialBookings, 
    siteSettings,
    updateAnnouncement
  } = useCms();

  const newBookings = trialBookings.filter(b => b.status === 'new');
  const popularCourses = courses.filter(c => c.popular);

  const stats = [
    {
      label: 'Certified Faculty',
      value: teachers.length,
      subtext: 'Scholars & Tajweed Tutors',
      icon: Users,
      color: 'from-emerald-500 to-teal-600',
      tab: 'teachers' as AdminTab
    },
    {
      label: 'Active Courses',
      value: courses.length,
      subtext: `${popularCourses.length} Marked Popular`,
      icon: BookOpen,
      color: 'from-blue-500 to-indigo-600',
      tab: 'courses' as AdminTab
    },
    {
      label: 'Student Reviews',
      value: testimonials.length,
      subtext: '4.9/5.0 Global Rating',
      icon: MessageSquare,
      color: 'from-amber-500 to-orange-600',
      tab: 'testimonials' as AdminTab
    },
    {
      label: 'Trial Inquiries',
      value: trialBookings.length,
      subtext: `${newBookings.length} Awaiting Response`,
      icon: ClipboardList,
      color: 'from-purple-500 to-pink-600',
      tab: 'bookings' as AdminTab
    }
  ];

  return (
    <div className="space-y-6">
      
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-[#0E2145] via-[#086A47] to-[#0A9A63] text-white p-6 sm:p-8 rounded-3xl shadow-md relative overflow-hidden">
        <div className="relative z-10 max-w-2xl space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-emerald-200 text-xs font-bold uppercase tracking-wider backdrop-blur-xs border border-white/20">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Al Hadi Academy CMS</span>
          </div>
          <h1 className="font-serif-heading text-2xl sm:text-3xl font-extrabold tracking-tight">
            Assalamu Alaikum, Administrator
          </h1>
          <p className="text-emerald-50 text-xs sm:text-sm leading-relaxed font-medium">
            Welcome to the Al Hadi Quran Academy centralized content management dashboard. Control public courses, scholars, announcements, student reviews, and incoming trial inquiries with instant live sync.
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div
              key={idx}
              onClick={() => onSelectTab(stat.tab)}
              className="bg-white/95 hover:bg-white rounded-2xl p-5 border border-emerald-200/80 hover:border-emerald-400 shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between group"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  {stat.label}
                </span>
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} text-white flex items-center justify-center shadow-2xs group-hover:scale-105 transition-transform`}>
                  <Icon className="w-5 h-5" />
                </div>
              </div>

              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-[#0E2145]">
                  {stat.value}
                </div>
                <div className="text-xs font-medium text-slate-600 mt-1 flex items-center justify-between">
                  <span>{stat.subtext}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#086A47] group-hover:translate-x-1 transition-all" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Announcement Banner Control */}
      <div className="bg-white/95 rounded-2xl p-6 border border-emerald-200/80 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2">
              <Megaphone className="w-4 h-4 text-[#086A47]" />
              <h2 className="text-base font-bold text-[#0E2145]">Public Announcement Banner</h2>
            </div>
            <p className="text-xs text-slate-600 mt-0.5 font-medium">
              Controls the top alert banner displayed across the entire public academy website.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                updateAnnouncement({ enabled: !announcement.enabled });
                onShowToast(announcement.enabled ? 'Top announcement disabled' : 'Top announcement activated');
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                announcement.enabled
                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-2xs'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              {announcement.enabled ? '● Active on Website' : '○ Disabled'}
            </button>

            <button
              onClick={() => onSelectTab('announcements')}
              className="text-xs font-bold text-[#086A47] hover:underline cursor-pointer"
            >
              Edit Announcement →
            </button>
          </div>
        </div>

        <div className="mt-4 p-3.5 rounded-xl bg-[#0E2145] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded-md bg-amber-400 text-slate-950 font-extrabold text-[10px] uppercase">
              {announcement.badge}
            </span>
            <span className="text-slate-200 truncate">{announcement.text}</span>
          </div>
          {announcement.highlightText && (
            <span className="text-emerald-300 font-bold underline shrink-0">
              {announcement.highlightText}
            </span>
          )}
        </div>
      </div>

      {/* Two Column Grid: Recent Inquiries & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left: Pending Inquiries */}
        <div className="lg:col-span-2 bg-white/95 rounded-2xl p-6 border border-emerald-200/80 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ClipboardList className="w-4 h-4 text-[#086A47]" />
              <h2 className="text-base font-bold text-[#0E2145]">Recent Trial Inquiries</h2>
            </div>

            <button
              onClick={() => onSelectTab('bookings')}
              className="text-xs font-bold text-[#086A47] hover:underline cursor-pointer"
            >
              View All ({trialBookings.length}) →
            </button>
          </div>

          <div className="divide-y divide-slate-100">
            {trialBookings.slice(0, 3).map((booking) => (
              <div key={booking.id} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-[#0E2145]">{booking.studentName}</span>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                      booking.status === 'new' 
                        ? 'bg-amber-100 text-amber-900 border border-amber-300' 
                        : booking.status === 'contacted'
                        ? 'bg-blue-100 text-blue-900'
                        : 'bg-emerald-100 text-emerald-900'
                    }`}>
                      {booking.status}
                    </span>
                  </div>
                  <div className="text-xs text-slate-600 mt-0.5">
                    Course: <span className="font-semibold text-slate-800">{booking.courseInterested}</span> • WhatsApp: <span className="font-semibold text-slate-800">{booking.whatsapp}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={`https://wa.me/${booking.whatsapp.replace(/[^0-9]/g, '')}`}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1 shadow-2xs"
                  >
                    <Send className="w-3 h-3" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Quick Action Shortcuts */}
        <div className="bg-white/95 rounded-2xl p-6 border border-emerald-200/80 shadow-xs space-y-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#086A47]" />
            <h2 className="text-base font-bold text-[#0E2145]">Quick Shortcuts</h2>
          </div>

          <div className="space-y-2">
            <button
              onClick={() => onSelectTab('teachers')}
              className="w-full p-3 rounded-xl bg-slate-50 hover:bg-emerald-50 text-slate-700 hover:text-[#086A47] text-xs font-bold flex items-center justify-between transition-colors cursor-pointer border border-slate-200"
            >
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-emerald-600" />
                <span>Add / Edit Teachers</span>
              </div>
              <Plus className="w-4 h-4" />
            </button>

            <button
              onClick={() => onSelectTab('courses')}
              className="w-full p-3 rounded-xl bg-slate-50 hover:bg-emerald-50 text-slate-700 hover:text-[#086A47] text-xs font-bold flex items-center justify-between transition-colors cursor-pointer border border-slate-200"
            >
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-blue-600" />
                <span>Add / Edit Course Modules</span>
              </div>
              <Plus className="w-4 h-4" />
            </button>

            <button
              onClick={() => onSelectTab('testimonials')}
              className="w-full p-3 rounded-xl bg-slate-50 hover:bg-emerald-50 text-slate-700 hover:text-[#086A47] text-xs font-bold flex items-center justify-between transition-colors cursor-pointer border border-slate-200"
            >
              <div className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-amber-600" />
                <span>Add Verified Review</span>
              </div>
              <Plus className="w-4 h-4" />
            </button>

            <button
              onClick={() => onSelectTab('contact')}
              className="w-full p-3 rounded-xl bg-slate-50 hover:bg-emerald-50 text-slate-700 hover:text-[#086A47] text-xs font-bold flex items-center justify-between transition-colors cursor-pointer border border-slate-200"
            >
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-purple-600" />
                <span>Update Contact & Phone</span>
              </div>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>

    </div>
  );
};
