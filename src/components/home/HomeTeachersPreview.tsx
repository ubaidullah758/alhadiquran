import React, { useState } from 'react';
import { getTeacherPhoto } from '../../data/teachersData';
import { useCms } from '../../context/CmsContext';
import { ArrowRight, CheckCircle, Award, BookOpen, User, ShieldCheck, Heart, Sparkles, Check } from 'lucide-react';

interface HomeTeachersPreviewProps {
  onNavigate: (path: string) => void;
  onOpenTrial: () => void;
}

export const HomeTeachersPreview: React.FC<HomeTeachersPreviewProps> = ({
  onNavigate,
  onOpenTrial
}) => {
  const { teachers } = useCms();
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});
  // Display exactly the 3 certified teachers
  const displayTeachers = teachers.slice(0, 3);

  const handleImageError = (id: string) => {
    setImageErrors(prev => ({ ...prev, [id]: true }));
  };

  return (
    <section className="py-16 sm:py-20 bg-gradient-to-b from-[#E7F6ED] via-[#DCF2E4] to-[#E5F5EB] border-b border-emerald-200/90 relative overflow-hidden">
      {/* Decorative Islamic Geometric Pattern & Glow */}
      <div className="absolute inset-0 bg-islamic-pattern opacity-30 pointer-events-none" />
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-400/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-emerald-300/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-4">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-emerald-300 text-[#086A47] text-xs font-extrabold uppercase tracking-wider mb-3 shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-[#0A9A63]" />
              <span>Verified Islamic Faculty</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0E2145] tracking-tight font-sans">
              Learn From Certified Islamic Scholars & Tutors
            </h2>
            <p className="mt-2 text-slate-600 text-sm sm:text-base font-medium">
              Our academic faculty combines traditional Islamic scholarship, authorized Tajweed Ijazah, and compassionate modern teaching methods.
            </p>
          </div>

          <button
            onClick={() => onNavigate('/teachers/')}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#086A47] hover:text-[#065035] group shrink-0 bg-white px-4 py-2.5 rounded-xl border border-emerald-200 shadow-2xs cursor-pointer hover:border-emerald-400 transition-colors"
          >
            <span>View Faculty Profiles</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-[#0A9A63]" />
          </button>
        </div>

        {/* Teachers Cards Grid: Exactly 3 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 sm:gap-8">
          {displayTeachers.map((teacher) => {
            const photoSrc = getTeacherPhoto(teacher.id, teacher.photoUrl);
            const hasError = imageErrors[teacher.id];

            return (
              <div
                key={teacher.id}
                className="bg-white rounded-2xl overflow-hidden border border-emerald-100 hover:border-emerald-300 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* Photo & Role Tag */}
                  <div className="relative h-72 sm:h-80 bg-gradient-to-br from-emerald-100 to-slate-200 overflow-hidden">
                    {!hasError ? (
                      <img
                        src={photoSrc}
                        alt={teacher.name}
                        onError={() => handleImageError(teacher.id)}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#086A47] to-[#0E2145] text-white p-4 text-center">
                        <div className="w-16 h-16 rounded-full bg-white/15 flex items-center justify-center mb-2 border border-white/20">
                          <User className="w-8 h-8 text-emerald-200" />
                        </div>
                        <span className="font-bold text-sm">{teacher.name}</span>
                        <span className="text-[11px] text-emerald-200 mt-1">Certified Quran Scholar</span>
                      </div>
                    )}
                    
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0E2145]/90 via-[#0E2145]/20 to-transparent" />
                    
                    <div className="absolute bottom-3 left-4 right-4 text-white">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 bg-[#0A9A63] text-white rounded-md inline-block mb-1 shadow-2xs">
                        {teacher.badge || teacher.experience}
                      </span>
                      <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-1.5 font-sans">
                        <span>{teacher.name}</span>
                        {teacher.id === 'ubaid-ullah' && (
                          <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-[#00A3C4] text-white shrink-0 shadow-2xs" title="Verified Educator">
                            <Check className="w-2.5 h-2.5 stroke-[3]" />
                          </span>
                        )}
                      </h3>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-5">
                    <div className="p-2.5 bg-emerald-50/80 rounded-xl border border-emerald-100 mb-2.5">
                      <p className="text-xs font-bold text-[#086A47] leading-snug line-clamp-2">
                        {teacher.role}
                      </p>
                    </div>

                    <p className="text-slate-600 text-xs leading-relaxed line-clamp-3 mb-3">
                      {teacher.shortBio}
                    </p>

                    {/* Specialization Tags */}
                    <div className="flex flex-wrap gap-1 pt-1">
                      {teacher.specialization.slice(0, 2).map((spec, sIdx) => (
                        <span
                          key={sIdx}
                          className="text-[10px] font-semibold bg-[#F0F8F4] text-slate-700 px-2 py-0.5 rounded-md border border-emerald-100"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Footer Actions */}
                <div className="px-5 pb-5 pt-2 flex items-center justify-between border-t border-slate-100">
                  <button
                    onClick={() => onNavigate('/teachers/')}
                    className="text-xs font-bold text-[#086A47] hover:text-[#065035] inline-flex items-center gap-1 group/link cursor-pointer"
                  >
                    <span>Profile</span>
                    <ArrowRight className="w-3 h-3 group-hover/link:translate-x-0.5 transition-transform" />
                  </button>

                  <button
                    onClick={onOpenTrial}
                    className="px-3.5 py-1.5 bg-[#0A9A63] hover:bg-[#086A47] text-white text-xs font-bold rounded-xl transition-colors shadow-2xs cursor-pointer"
                  >
                    Book Trial
                  </button>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

