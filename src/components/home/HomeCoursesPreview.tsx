import React from 'react';
import { useCms } from '../../context/CmsContext';
import { ArrowRight, BookOpen, Sparkles, Award, GraduationCap, Languages, BookMarked } from 'lucide-react';

interface HomeCoursesPreviewProps {
  onNavigate: (path: string) => void;
  onOpenTrial: (courseSlug?: string) => void;
}

export const HomeCoursesPreview: React.FC<HomeCoursesPreviewProps> = ({
  onNavigate,
  onOpenTrial
}) => {
  const { courses } = useCms();
  // 6 selected popular courses for homepage preview
  const popularCourses = courses.filter(c => c.popular).slice(0, 6);


  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'BookOpen': return <BookOpen className="w-6 h-6 text-[#0A9A63]" />;
      case 'BookMarked': return <BookMarked className="w-6 h-6 text-[#0A9A63]" />;
      case 'Sparkles': return <Sparkles className="w-6 h-6 text-[#176BC4]" />;
      case 'Award': return <Award className="w-6 h-6 text-[#D4AF37]" />;
      case 'GraduationCap': return <GraduationCap className="w-6 h-6 text-[#0A9A63]" />;
      case 'Languages': return <Languages className="w-6 h-6 text-[#176BC4]" />;
      default: return <BookOpen className="w-6 h-6 text-[#0A9A63]" />;
    }
  };

  return (
    <section className="py-16 sm:py-20 bg-gradient-to-b from-[#E7F6ED] via-[#DCF2E4] to-[#E5F5EB] border-b border-emerald-200/90 relative overflow-hidden">
      {/* Subtle Islamic pattern and soft ambient backdrop */}
      <div className="absolute inset-0 bg-islamic-pattern opacity-30 pointer-events-none" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-400/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-300/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header with View All Link */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-4">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/95 border border-emerald-300 text-[#086A47] text-xs font-extrabold uppercase tracking-wider mb-3 shadow-xs">
              <span>Structured Curriculum</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0E2145] tracking-tight font-sans">
              Popular Quran & Islamic Courses
            </h2>
            <p className="mt-2 text-slate-700 text-sm sm:text-base font-medium">
              Explore our core courses taught 1-on-1 by certified tutors, customized for children and adults at every skill level.
            </p>
          </div>

          <button
            onClick={() => onNavigate('/courses/')}
            className="inline-flex items-center gap-2 text-sm font-bold text-[#086A47] hover:text-[#065035] group shrink-0 bg-white/90 px-4 py-2 rounded-xl border border-emerald-300 shadow-xs cursor-pointer"
          >
            <span>View All Courses (9)</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-[#0A9A63]" />
          </button>
        </div>

        {/* 6 Popular Course Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {popularCourses.map((course) => (
            <div
              key={course.slug}
              className="group bg-white hover:bg-white/95 rounded-3xl p-6 sm:p-7 border-2 border-emerald-200/80 hover:border-[#0A9A63] shadow-[0_8px_30px_rgba(10,154,99,0.06)] hover:shadow-[0_16px_36px_rgba(10,154,99,0.14)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center group-hover:scale-105 transition-transform shadow-xs">
                    {getIcon(course.iconName)}
                  </div>
                  <span className="text-[11px] font-bold px-3 py-1 bg-emerald-50 text-[#086A47] rounded-full border border-emerald-200">
                    {course.level}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[#0E2145] group-hover:text-[#0A9A63] transition-colors mb-2 font-sans">
                  {course.title}
                </h3>

                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed line-clamp-3 mb-4 font-normal">
                  {course.shortDescription}
                </p>
              </div>

              <div className="pt-4 border-t border-emerald-100 flex items-center justify-between">
                <button
                  onClick={() => onNavigate(`/courses/${course.slug}/`)}
                  className="text-xs sm:text-sm font-bold text-[#086A47] hover:text-[#065035] inline-flex items-center gap-1.5 group/btn cursor-pointer"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                </button>

                <button
                  onClick={() => onOpenTrial(course.slug)}
                  className="px-4 py-2 bg-[#0A9A63] hover:bg-[#086A47] text-white text-xs font-bold rounded-xl transition-all shadow-xs hover:shadow-md cursor-pointer"
                >
                  Free Trial
                </button>
              </div>
            </div>
          ))}
        </div>


        {/* Bottom CTA Banner */}
        <div className="mt-12 text-center">
          <button
            onClick={() => onNavigate('/courses/')}
            className="inline-flex items-center gap-2 px-6 py-3 bg-white hover:bg-slate-50 text-[#0E2145] border border-emerald-300 rounded-full text-sm font-bold shadow-xs hover:shadow-sm transition-all cursor-pointer"
          >
            <span>Explore All 9 Complete Courses & Syllabi</span>
            <ArrowRight className="w-4 h-4 text-[#0A9A63]" />
          </button>
        </div>

      </div>
    </section>
  );
};
