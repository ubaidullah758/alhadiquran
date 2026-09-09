import React from 'react';
import { useCms } from '../../context/CmsContext';
import { Star, CheckCircle, ArrowRight, Quote } from 'lucide-react';

interface HomeTestimonialsPreviewProps {
  onNavigate: (path: string) => void;
}

export const HomeTestimonialsPreview: React.FC<HomeTestimonialsPreviewProps> = ({ onNavigate }) => {
  const { testimonials } = useCms();
  const displayTestimonials = testimonials.slice(0, 3);

  return (
    <section className="py-16 sm:py-20 bg-gradient-to-b from-[#E7F6ED] via-[#DCF2E4] to-[#E5F5EB] border-b border-emerald-200/90 relative overflow-hidden">
      {/* Decorative ambient backdrop lights */}
      <div className="absolute inset-0 bg-islamic-pattern opacity-30 pointer-events-none" />
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-400/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-emerald-300/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-4">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/95 border border-emerald-300 text-[#086A47] text-xs font-extrabold uppercase tracking-wider mb-3 shadow-xs">
              <span>Parent & Student Feedback</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0E2145] tracking-tight font-sans">
              Trusted by Families Around the Globe
            </h2>
            <p className="mt-2 text-slate-700 text-sm sm:text-base font-medium">
              Read real reviews from parents, adult learners, and sister students across the UK, USA, Canada, UAE, Australia, and Pakistan.
            </p>
          </div>

          <button
            onClick={() => onNavigate('/testimonials/')}
            className="inline-flex items-center gap-2 text-sm font-bold text-[#086A47] hover:text-[#065035] group shrink-0 bg-white/90 px-4 py-2 rounded-xl border border-emerald-300 shadow-xs cursor-pointer"
          >
            <span>Read All Reviews</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-[#0A9A63]" />
          </button>
        </div>

        {/* 3 Testimonials Preview Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {displayTestimonials.map((item) => (
            <div

              key={item.id}
              className="bg-white/95 hover:bg-white rounded-3xl p-7 border border-emerald-200/80 hover:border-emerald-400 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Stars and Verification */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#086A47] bg-emerald-100 px-3 py-1 rounded-full border border-emerald-200">
                    <CheckCircle className="w-3.5 h-3.5 text-[#0A9A63]" /> Verified Student
                  </span>
                </div>

                {/* Review Text */}
                <p className="text-slate-800 text-xs sm:text-sm leading-relaxed italic mb-6 font-normal">
                  "{item.review}"
                </p>
              </div>

              {/* Author Info */}
              <div className="pt-4 border-t border-slate-100 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-emerald-100 text-[#086A47] font-extrabold text-sm flex items-center justify-center border border-emerald-300 shadow-xs">
                  {item.name.charAt(0)}
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-[#0E2145]">
                    {item.name}
                  </h4>
                  <p className="text-[11px] text-slate-600 flex items-center gap-1 font-medium">
                    <span>{item.flag}</span>
                    <span>{item.country}</span>
                    <span>•</span>
                    <span className="text-[#086A47] font-bold">{item.role}</span>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );

};
