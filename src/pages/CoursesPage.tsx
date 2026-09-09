import React, { useState } from 'react';
import { useCms } from '../context/CmsContext';
import { Course } from '../types';
import { Search, Filter, BookOpen, Sparkles, Award, GraduationCap, Languages, Smile, UserCheck, HeartHandshake, ArrowRight, CheckCircle2, Clock } from 'lucide-react';

interface CoursesPageProps {
  onNavigate: (path: string) => void;
  onOpenTrial: (courseSlug?: string) => void;
}

export const CoursesPage: React.FC<CoursesPageProps> = ({
  onNavigate,
  onOpenTrial
}) => {
  const { courses, pageTextSettings } = useCms();
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'kids' | 'adults' | 'sisters' | 'tajweed' | 'memorization'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCourses = courses.filter((course) => {
    // Audience / Category filter
    if (selectedFilter === 'kids' && course.targetAudience !== 'kids' && course.slug !== 'noorani-qaida' && course.slug !== 'quran-for-kids') return false;
    if (selectedFilter === 'adults' && course.targetAudience !== 'adults' && course.slug !== 'quran-for-adults' && course.slug !== 'arabic-language') return false;
    if (selectedFilter === 'sisters' && course.slug !== 'quran-for-sisters') return false;
    if (selectedFilter === 'tajweed' && course.category !== 'tajweed' && course.slug !== 'tajweed') return false;
    if (selectedFilter === 'memorization' && course.category !== 'memorization' && course.slug !== 'hifz-ul-quran') return false;

    // Search query filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        course.title.toLowerCase().includes(q) ||
        course.subtitle.toLowerCase().includes(q) ||
        course.shortDescription.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const getCourseIcon = (iconName: string) => {
    switch (iconName) {
      case 'BookOpen': return <BookOpen className="w-6 h-6 text-[#0A9A63]" />;
      case 'Sparkles': return <Sparkles className="w-6 h-6 text-[#176BC4]" />;
      case 'Award': return <Award className="w-6 h-6 text-[#D4AF37]" />;
      case 'GraduationCap': return <GraduationCap className="w-6 h-6 text-[#0A9A63]" />;
      case 'Languages': return <Languages className="w-6 h-6 text-[#176BC4]" />;
      case 'Smile': return <Smile className="w-6 h-6 text-amber-500" />;
      case 'UserCheck': return <UserCheck className="w-6 h-6 text-emerald-600" />;
      case 'HeartHandshake': return <HeartHandshake className="w-6 h-6 text-pink-600" />;
      default: return <BookOpen className="w-6 h-6 text-[#0A9A63]" />;
    }
  };

  return (
    <div className="py-12 sm:py-16 bg-gradient-to-b from-[#E7F6EE] via-[#E0EFFB] to-[#EAF5F0] min-h-screen relative overflow-hidden">
      {/* Decorative Glows */}
      <div className="absolute top-10 left-10 w-96 h-96 bg-emerald-300/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-300/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/95 border border-emerald-300 text-[#086A47] text-xs font-extrabold uppercase tracking-wider mb-3 shadow-xs">
            <span>{pageTextSettings?.courses?.badge || 'Authentic Curriculum'}</span>
          </div>
          <h1 className="font-serif-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0E2145] tracking-tight">
            {pageTextSettings?.courses?.title || 'Complete Online Quran Courses'}
          </h1>
          <p className="mt-3 text-slate-700 text-sm sm:text-base font-medium leading-relaxed">
            {pageTextSettings?.courses?.subtitle || 'All courses are taught 1-on-1 by certified Islamic scholars with individualized pacing, flexible schedules, and comprehensive learning milestones.'}
          </p>
        </div>

        {/* Filter Tabs & Search Bar */}
        <div className="bg-white/95 backdrop-blur-xs rounded-2xl p-4 sm:p-5 border border-emerald-200 shadow-sm mb-10 flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 w-full md:w-auto">
            {[
              { id: 'all', label: `All Courses (${courses.length})` },
              { id: 'kids', label: 'For Kids' },
              { id: 'adults', label: 'For Adults' },
              { id: 'sisters', label: 'For Sisters' },
              { id: 'tajweed', label: 'Tajweed' },
              { id: 'memorization', label: 'Hifz' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedFilter(tab.id as any)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  selectedFilter === tab.id
                    ? 'bg-[#0A9A63] text-white shadow-xs'
                    : 'bg-slate-100 hover:bg-emerald-50 text-slate-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search course title or topic..."
              className="w-full pl-9.5 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:bg-white focus:ring-2 focus:ring-[#0A9A63] focus:border-transparent outline-hidden transition-all text-slate-800"
            />
          </div>
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCourses.map((course) => (
            <div
              key={course.slug}
              className="bg-white/95 hover:bg-white rounded-2xl p-7 border border-emerald-200/80 hover:border-emerald-400 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Top Badge & Level */}
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-100 to-teal-50 border border-emerald-200 flex items-center justify-center shadow-2xs">
                    {getCourseIcon(course.iconName)}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold px-3 py-1 bg-emerald-50 text-[#086A47] rounded-full border border-emerald-200">
                      {course.level}
                    </span>
                    {course.popular && (
                      <span className="text-[10px] font-extrabold px-2.5 py-1 bg-emerald-600 text-white rounded-md uppercase tracking-wider shadow-2xs">
                        Popular
                      </span>
                    )}
                  </div>
                </div>

                {/* Course Title */}
                <h3 className="font-serif-heading text-xl font-bold text-[#0E2145] mb-2">
                  {course.title}
                </h3>

                <p className="text-slate-700 text-xs sm:text-sm leading-relaxed mb-5 line-clamp-3 font-normal">
                  {course.shortDescription}
                </p>

                {/* Quick Info Tags */}
                <div className="space-y-2 mb-6 text-xs text-slate-600 border-t border-slate-100 pt-4 font-medium">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Duration:</span>
                    <span className="font-bold text-[#0E2145]">{course.duration}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Format:</span>
                    <span className="font-bold text-[#0E2145]">1-on-1 Live Class</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Syllabus:</span>
                    <span className="font-bold text-[#0E2145]">{course.lessonsCount}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <button
                  onClick={() => onNavigate(`/courses/${course.slug}/`)}
                  className="text-xs sm:text-sm font-bold text-[#086A47] hover:text-[#065035] inline-flex items-center gap-1.5 group/btn cursor-pointer"
                >
                  <span>View Details</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                </button>

                <button
                  onClick={() => onOpenTrial(course.slug)}
                  className="px-4 py-2 bg-[#0A9A63] hover:bg-[#086A47] text-white text-xs font-bold rounded-xl transition-colors shadow-2xs cursor-pointer"
                >
                  Book Trial
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredCourses.length === 0 && (
          <div className="bg-white/95 backdrop-blur-xs rounded-2xl p-12 text-center max-w-md mx-auto border border-emerald-200 shadow-sm">
            <p className="text-slate-700 text-sm font-medium">No courses matched your search query. Try clearing filters.</p>
            <button
              onClick={() => { setSelectedFilter('all'); setSearchQuery(''); }}
              className="mt-4 px-4 py-2 bg-[#0A9A63] text-white rounded-xl text-xs font-bold cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
