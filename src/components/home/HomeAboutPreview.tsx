import React from 'react';
import { useCms } from '../../context/CmsContext';
import { ShieldCheck, Heart, Users, Sparkles, ArrowRight } from 'lucide-react';

interface HomeAboutPreviewProps {
  onNavigate: (path: string) => void;
  onOpenTrial: () => void;
}

export const HomeAboutPreview: React.FC<HomeAboutPreviewProps> = ({ onNavigate, onOpenTrial }) => {
  const { siteSettings, pageTextSettings } = useCms();

  const missionText = siteSettings?.aboutMission || 'To connect Muslim hearts across the world with the Divine Words of Allah through qualified, compassionate scholars and personalized modern pedagogy.';
  const studentsCount = siteSettings?.stats?.studentsCount || '1,000+';
  const satisfactionRate = siteSettings?.stats?.satisfactionRate || '99.4%';

  return (
    <section className="py-16 sm:py-20 bg-gradient-to-b from-[#E7F6ED] via-[#DCF2E4] to-[#E5F5EB] border-b border-emerald-200/90 relative overflow-hidden">
      {/* Ambient glowing orbs */}
      <div className="absolute inset-0 bg-islamic-pattern opacity-30 pointer-events-none" />
      <div className="absolute top-0 left-10 w-96 h-96 bg-emerald-400/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-emerald-300/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Visual Pillars (5 Cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white/95 backdrop-blur-xs p-7 rounded-3xl border border-emerald-200 shadow-md space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-[#086A47] flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-[#D4AF37]" />
              </div>
              <h3 className="text-2xl font-extrabold text-[#0E2145] font-sans">
                Our Sacred Mission
              </h3>
              <p className="text-slate-700 text-xs sm:text-sm leading-relaxed font-normal">
                {missionText}
              </p>
              <div className="pt-2 grid grid-cols-2 gap-3 text-xs font-bold text-slate-800">
                <div className="p-3 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl border border-emerald-200">
                  <span className="text-[#086A47] text-lg font-extrabold block">{studentsCount}</span>
                  <span>Active Students</span>
                </div>
                <div className="p-3 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border border-blue-200">
                  <span className="text-[#176BC4] text-lg font-extrabold block">{satisfactionRate}</span>
                  <span>Satisfaction Rate</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Story & Key Points (7 Cols) */}
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/95 border border-emerald-300 text-[#086A47] text-xs font-extrabold uppercase tracking-wider shadow-xs">
              <span>{pageTextSettings?.about?.badge || 'About Al Hadi Quran Academy'}</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0E2145] tracking-tight leading-tight font-sans">
              An International Academy Rooted in Traditional Scholarship & Sincerity
            </h2>

            <p className="text-slate-700 text-sm sm:text-base leading-relaxed font-medium">
              Founded in Islamabad, Pakistan, Al Hadi Quran Academy was established to bridge the gap for diaspora families and international Muslims seeking authentic, high-caliber Quranic education without compromise.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="w-5 h-5 text-[#0A9A63] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-[#0E2145]">Dars-e-Nizami Scholars</h4>
                  <p className="text-xs text-slate-600 font-medium">Graduates of certified Islamic seminaries with verified Ijazah.</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Heart className="w-5 h-5 text-[#0A9A63] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-[#0E2145]">Gentle & Patient Pedagogy</h4>
                  <p className="text-xs text-slate-600 font-medium">Zero scolding, continuous encouragement, and positive reinforcement.</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Users className="w-5 h-5 text-[#0A9A63] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-[#0E2145]">Dedicated Sister Faculty</h4>
                  <p className="text-xs text-slate-600 font-medium">Private, comfortable 1-on-1 sessions for adult sisters and girls.</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Sparkles className="w-5 h-5 text-[#0A9A63] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-[#0E2145]">Global Timezone Support</h4>
                  <p className="text-xs text-slate-600 font-medium">Seamless coordination across UK, US, Canada, Europe, and Middle East.</p>
                </div>
              </div>
            </div>

            <div className="pt-3 flex flex-wrap items-center gap-4">
              <button
                onClick={() => onNavigate('/about/')}
                className="inline-flex items-center gap-2 text-sm font-bold text-[#086A47] hover:text-[#065035] group bg-white/90 px-4 py-2 rounded-xl border border-emerald-300 shadow-xs cursor-pointer"
              >
                <span>Read Full Academy Story & Methodology</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-[#0A9A63]" />
              </button>
            </div>

          </div>

        </div>
      </div>
    </section>
  );

};
