import React, { useState } from 'react';
import { TEACHERS_DATA, getTeacherPhoto } from '../data/teachersData';
import { Teacher } from '../types';
import { useCms } from '../context/CmsContext';
import { CheckCircle2, Award, BookOpen, GraduationCap, Globe, MessageSquare, ArrowRight, ShieldCheck, Heart, Check, User } from 'lucide-react';

interface TeachersPageProps {
  onNavigate: (path: string) => void;
  onOpenTrial: () => void;
}

export const TeachersPage: React.FC<TeachersPageProps> = ({
  onNavigate,
  onOpenTrial
}) => {
  const { teachers: cmsTeachers, pageTextSettings } = useCms();
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});

  const teachersList = (cmsTeachers && cmsTeachers.length > 0) ? cmsTeachers : TEACHERS_DATA;

  const handleImageError = (id: string) => {
    setImageErrors(prev => ({ ...prev, [id]: true }));
  };

  return (
    <div className="py-12 sm:py-16 bg-[#F4F9F6] min-h-screen relative overflow-hidden">
      {/* Decorative Islamic Star Pattern & Glow Orbs */}
      <div className="absolute inset-0 bg-islamic-pattern opacity-25 pointer-events-none" />
      <div className="absolute top-10 left-10 w-96 h-96 bg-emerald-300/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-300/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white border border-emerald-300 text-[#086A47] text-xs font-bold uppercase tracking-wider mb-3 shadow-2xs">
            <span>{pageTextSettings?.teachers?.badge || 'Verified Islamic Faculty'}</span>
          </div>
          <h1 className="font-serif-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0E2145] tracking-tight">
            {pageTextSettings?.teachers?.title || 'Our Certified Quran Scholars & Tutors'}
          </h1>
          <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
            {pageTextSettings?.teachers?.subtitle || 'Meet the certified Islamic scholars, Tajweed experts, and dedicated female instructors leading our global 1-on-1 virtual classrooms.'}
          </p>
        </div>

        {/* Teacher Profiles Grid (3 Columns) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {teachersList.map((teacher) => {
            const photoSrc = teacher.photoUrl || getTeacherPhoto(teacher.id, '/assets/' + teacher.id + '.webp');
            const hasError = imageErrors[teacher.id];

            return (
              <div
                key={teacher.id}
                className="bg-white rounded-2xl overflow-hidden border border-emerald-100 hover:border-emerald-300 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Photo & Badge */}
                  <div className="relative h-72 sm:h-80 bg-slate-100 overflow-hidden group/photo">
                    {!hasError ? (
                      <img
                        src={photoSrc}
                        alt={teacher.name}
                        onError={() => handleImageError(teacher.id)}
                        className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                        loading="eager"
                        decoding="async"
                        fetchPriority="high"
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
                      <h2 className="font-serif-heading text-lg sm:text-xl font-bold text-white flex items-center gap-1.5">
                        <span>{teacher.name}</span>
                        {teacher.id === 'ubaid-ullah' && (
                          <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-[#00A3C4] text-white shrink-0 shadow-2xs" title="Verified Educator">
                            <Check className="w-2.5 h-2.5 stroke-[3]" />
                          </span>
                        )}
                      </h2>
                    </div>
                  </div>

                  {/* Info & Qualifications */}
                  <div className="p-6 sm:p-7 space-y-4">
                    <div className="p-3 bg-emerald-50/80 rounded-xl border border-emerald-100">
                      <p className="text-xs font-bold text-[#086A47] leading-snug">
                        {teacher.role}
                      </p>
                    </div>

                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                      {teacher.fullBio}
                    </p>

                    {/* Education / Credentials */}
                    <div className="pt-2">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-2 flex items-center gap-1.5">
                        <GraduationCap className="w-4 h-4 text-[#0A9A63]" /> Education & Credentials
                      </h4>
                      <ul className="space-y-1.5 text-xs text-slate-600">
                        {teacher.education.map((edu, eIdx) => (
                          <li key={eIdx} className="flex items-start gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#0A9A63] shrink-0 mt-0.5" />
                            <span>{edu}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Specializations */}
                    <div className="pt-2">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-2 flex items-center gap-1.5">
                        <Award className="w-4 h-4 text-[#D4AF37]" /> Core Specialties
                      </h4>
                      <div className="flex flex-wrap gap-1.5">
                        {teacher.specialization.map((spec, sIdx) => (
                          <span
                            key={sIdx}
                            className="text-[11px] font-medium bg-[#F0F8F5] text-slate-700 px-2.5 py-1 rounded-md border border-emerald-100/70"
                          >
                            {spec}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="p-6 sm:p-7 pt-0 border-t border-slate-100 mt-4 flex items-center gap-3">
                  <button
                    onClick={onOpenTrial}
                    className="flex-1 py-3 bg-[#0A9A63] hover:bg-[#086A47] text-white font-semibold text-xs sm:text-sm rounded-xl transition-colors text-center shadow-xs"
                  >
                    Book Free Trial with Faculty
                  </button>

                  <a
                    href={`https://wa.me/923324875992?text=Assalamu%20Alaikum%2C%20I%20would%20like%20to%20request%20classes%20with%20teacher%20${encodeURIComponent(teacher.name)}.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-slate-50 hover:bg-emerald-50 text-slate-700 hover:text-[#086A47] rounded-xl border border-slate-200 transition-colors"
                    aria-label="WhatsApp Tutor Inquiry"
                  >
                    <MessageSquare className="w-4 h-4 text-[#0A9A63]" />
                  </a>
                </div>

              </div>
            );
          })}
        </div>

        {/* Dedicated Female Teachers Announcement */}
        <div className="bg-white rounded-3xl p-8 border border-emerald-100 shadow-2xs">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-8 space-y-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-pink-50 text-pink-700 text-xs font-semibold uppercase tracking-wider">
                <Heart className="w-3.5 h-3.5" /> Female Tutors Available
              </div>
              <h3 className="font-serif-heading text-2xl font-bold text-[#13284E]">
                Certified Female Scholars for Sisters & Young Children
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                We have qualified female scholars (Alimat & Hafizat) available 24/7 for sisters and young children who prefer 100% female-only instruction in full privacy and comfort.
              </p>
            </div>
            <div className="md:col-span-4 flex justify-start md:justify-end">
              <button
                onClick={() => onNavigate('/courses/quran-for-sisters/')}
                className="px-6 py-3 bg-[#13284E] hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold rounded-xl shadow-xs transition-colors"
              >
                Learn About Sisters Classes →
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

