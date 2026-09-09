import React, { useState } from 'react';
import { TESTIMONIALS_DATA } from '../data/testimonialsData';
import { useCms } from '../context/CmsContext';
import { Star, CheckCircle, Quote, MessageSquare, ArrowRight, Heart } from 'lucide-react';

interface TestimonialsPageProps {
  onNavigate: (path: string) => void;
  onOpenTrial: () => void;
}

export const TestimonialsPage: React.FC<TestimonialsPageProps> = ({
  onNavigate,
  onOpenTrial
}) => {
  const { testimonials, pageTextSettings } = useCms();
  const [filterRole, setFilterRole] = useState<'all' | 'Parent' | 'Adult Learner' | 'Student'>('all');

  const allReviews = (testimonials && testimonials.length > 0) ? testimonials : TESTIMONIALS_DATA;

  const filteredReviews = allReviews.filter((item) => {
    if (filterRole === 'all') return true;
    return item.role.toLowerCase().includes(filterRole.toLowerCase());
  });

  return (
    <div className="py-12 sm:py-16 bg-gradient-to-b from-[#E7F6EE] via-[#DEEFFB] to-[#E9F6F1] min-h-screen relative overflow-hidden">
      {/* Decorative Glow Orbs */}
      <div className="absolute top-10 right-10 w-96 h-96 bg-emerald-300/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-blue-300/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/95 border border-emerald-300 text-[#086A47] text-xs font-extrabold uppercase tracking-wider mb-3 shadow-xs">
            <span>{pageTextSettings?.testimonials?.badge || 'Verified Student Reviews'}</span>
          </div>
          <h1 className="font-serif-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0E2145] tracking-tight">
            {pageTextSettings?.testimonials?.title || 'What Our Students & Parents Say'}
          </h1>
          <p className="mt-3 text-slate-700 text-sm sm:text-base font-medium leading-relaxed">
            {pageTextSettings?.testimonials?.subtitle || 'Read heartfelt testimonials from Muslim families around the world who entrust their Quranic education to Al Hadi Quran Academy.'}
          </p>

          {/* Aggregate Rating Banner */}
          <div className="mt-6 inline-flex items-center gap-3 px-5 py-2.5 bg-white/95 backdrop-blur-xs rounded-full border border-emerald-200 shadow-sm">
            <div className="flex items-center gap-1 text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
            <span className="text-xs sm:text-sm font-extrabold text-slate-900">
              4.9 / 5.0 Average Rating
            </span>
            <span className="text-xs text-slate-600 font-bold">• 1,000+ Enrolled Students</span>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {[
            { id: 'all', label: 'All Reviews' },
            { id: 'Parent', label: 'Parents of Kids' },
            { id: 'Adult Learner', label: 'Adult Learners' },
            { id: 'Student', label: 'Hifz & Advanced' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilterRole(tab.id as any)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                filterRole === tab.id
                  ? 'bg-[#0A9A63] text-white shadow-xs'
                  : 'bg-white/90 hover:bg-emerald-50 text-slate-700 border border-emerald-200 shadow-2xs'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {filteredReviews.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-3xl p-7 border border-slate-200/90 shadow-2xs hover:shadow-md transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>

                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-100">
                    <CheckCircle className="w-3 h-3 text-[#0A9A63]" /> Verified Student
                  </span>
                </div>

                <p className="text-slate-700 text-xs sm:text-sm leading-relaxed italic mb-6">
                  "{item.review}"
                </p>

                {(item.course || item.courseEnrolled) && (
                  <div className="mb-4">
                    <span className="text-[11px] font-semibold text-[#086A47] bg-slate-50 px-2.5 py-1 rounded-md border border-slate-200/60">
                      Enrolled: {item.course || item.courseEnrolled}
                    </span>
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#F8FBFF] text-[#13284E] font-bold text-sm flex items-center justify-center border border-slate-200">
                  {item.name.charAt(0)}
                </div>
                <div>
                  <h3 className="text-xs sm:text-sm font-bold text-[#13284E]">
                    {item.name}
                  </h3>
                  <p className="text-[11px] text-slate-500 flex items-center gap-1">
                    <span>{item.flag}</span>
                    <span>{item.country}</span>
                    <span>•</span>
                    <span className="text-[#086A47] font-medium">{item.role}</span>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Banner */}
        <div className="rounded-3xl bg-gradient-to-br from-[#13284E] via-[#086A47] to-[#0A9A63] text-white p-8 sm:p-12 shadow-xl text-center space-y-5 max-w-4xl mx-auto">
          <h2 className="font-serif-heading text-2xl sm:text-4xl font-bold">
            Ready to Begin Your Quran Journey?
          </h2>
          <p className="text-slate-200 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
            Experience our 1-on-1 personalized Quran learning for yourself or your children with a free 30-minute trial class.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={onOpenTrial}
              className="w-full sm:w-auto px-8 py-3.5 bg-white text-[#086A47] hover:bg-slate-100 font-bold text-sm rounded-full shadow-md transition-all"
            >
              Book Free Trial Class
            </button>
            <a
              href="https://wa.me/923324875992"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-7 py-3.5 bg-white/10 hover:bg-white/20 text-white font-semibold text-sm rounded-full border border-white/20 transition-all flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-4 h-4 text-emerald-300" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};
