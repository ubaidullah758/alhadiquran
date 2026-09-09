import React from 'react';
import { useCms } from '../context/CmsContext';
import { ShieldCheck, Heart, Users, Sparkles, Award, Globe, BookOpen, Clock, CheckCircle2, ArrowRight } from 'lucide-react';

interface AboutPageProps {
  onNavigate: (path: string) => void;
  onOpenTrial: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate, onOpenTrial }) => {
  const { pageTextSettings, siteSettings } = useCms();

  const missionText = siteSettings?.aboutMission || 'To deliver accessible, high-caliber, and authentic Quranic education to children and adults worldwide, eliminating geographic boundaries and empowering every household to recite the Book of Allah with precision, beauty, and understanding.';
  const visionText = siteSettings?.aboutVision || "To become the world's most trusted, caring, and spiritually uplifting online Quran institute, raising a generation of confident young Muslims grounded in Islamic character (Akhlaq), Tajweed mastery, and love for the Sunnah.";

  return (
    <div className="py-12 sm:py-16 bg-gradient-to-b from-[#EBF5F0] via-[#E7F2FC] to-[#EEF7F4] min-h-screen relative overflow-hidden">
      {/* Decorative Glow Orbs */}
      <div className="absolute top-10 right-10 w-96 h-96 bg-emerald-300/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-blue-300/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/95 border border-emerald-300 text-[#086A47] text-xs font-bold uppercase tracking-wider mb-3 shadow-xs">
            <span>{pageTextSettings?.about?.badge || 'Our Sacred Mission & Heritage'}</span>
          </div>
          <h1 className="font-serif-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0E2145] tracking-tight">
            {pageTextSettings?.about?.title || 'About Al Hadi Quran Academy'}
          </h1>
          <p className="mt-3 text-slate-700 text-sm sm:text-base leading-relaxed font-medium">
            {pageTextSettings?.about?.subtitle || 'Connecting Muslim hearts across the globe with the authentic recitation, Tajweed, and profound wisdom of the Holy Quran through certified 1-on-1 scholars.'}
          </p>
        </div>

        {/* Mission & Vision Bento Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className="bg-white/95 rounded-3xl p-8 sm:p-10 border border-emerald-200/90 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-[#0A9A63] flex items-center justify-center">
              <Sparkles className="w-6 h-6" />
            </div>
            <h2 className="font-serif-heading text-2xl font-bold text-[#0E2145]">
              Our Mission
            </h2>
            <p className="text-slate-700 text-sm sm:text-base leading-relaxed font-normal">
              {missionText}
            </p>
          </div>

          <div className="bg-white/95 rounded-3xl p-8 sm:p-10 border border-blue-200/90 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-100 text-[#176BC4] flex items-center justify-center">
              <Globe className="w-6 h-6" />
            </div>
            <h2 className="font-serif-heading text-2xl font-bold text-[#0E2145]">
              Our Vision
            </h2>
            <p className="text-slate-700 text-sm sm:text-base leading-relaxed font-normal">
              {visionText}
            </p>
          </div>
        </div>

        {/* Why We Started & The Academy Journey */}
        <div className="bg-white/95 rounded-3xl p-8 sm:p-12 border border-emerald-200 shadow-sm mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            <div className="lg:col-span-7 space-y-5">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0A9A63]">The Founding Story</span>
              <h2 className="font-serif-heading text-3xl font-bold text-[#0E2145]">
                Why We Started Al Hadi Quran Academy
              </h2>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                Headquartered in Islamabad, Pakistan, Al Hadi Quran Academy was born out of a clear realization: Muslim families living abroad in the UK, USA, Canada, Australia, and Europe frequently struggle to find qualified, certified, and English-fluent Quran tutors who can give their children the patient, individualized attention they deserve.
              </p>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                Traditional crowded group classes often leave quiet children behind or fail to fix subtle phonetic errors (Makharij). By pioneering a pure 1-on-1 virtual classroom model led by certified Dars-e-Nizami scholars and Ijazah holders, we guarantee that every single minute of instruction is dedicated exclusively to one student.
              </p>
            </div>

            <div className="lg:col-span-5 bg-gradient-to-br from-[#F0F8F5] to-[#EEF6FC] p-7 rounded-3xl border border-emerald-200/80 space-y-4">
              <h3 className="font-serif-heading text-xl font-bold text-[#0E2145]">
                The Al Hadi Standard
              </h3>
              <div className="space-y-3 text-xs sm:text-sm text-slate-700">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#0A9A63] shrink-0 mt-0.5" />
                  <span><strong>100% 1-on-1 Classes:</strong> No crowded classrooms, zero distractions.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#0A9A63] shrink-0 mt-0.5" />
                  <span><strong>Tajweed Rigor:</strong> Accurate articulation of Arabic letters from correct vocal tract origins.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#0A9A63] shrink-0 mt-0.5" />
                  <span><strong>Positive Mentorship:</strong> Gentle, encouraging scholars who foster a lifelong love for the Quran.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#0A9A63] shrink-0 mt-0.5" />
                  <span><strong>Female Scholars:</strong> Private sessions for sisters and daughters.</span>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* 6 Core Pillars of Our Pedagogy */}
        <div className="mb-16">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="font-serif-heading text-3xl font-bold text-[#0E2145]">
              Our 6 Educational Pillars
            </h2>
            <p className="text-slate-700 text-sm mt-2 font-medium">
              How our structured teaching methodology produces steady, confident learners.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'Certified Faculty', desc: 'All instructors have completed Islamic scholar degrees (Dars-e-Nizami) and hold verified Tajweed Ijazah credentials.', icon: Award },
              { title: 'Individualized Pacing', desc: 'Custom tailored lesson progression suited to your child\'s learning speed without peer pressure.', icon: Users },
              { title: 'Interactive Learning Tools', desc: 'Interactive whiteboard, visual Qaida slides, digital Quran recitation, and gamified reward systems.', icon: BookOpen },
              { title: 'Flexible 24/7 Scheduling', desc: 'Classes synchronized across international time zones (UK, USA, Europe, Gulf, and Asia).', icon: Clock },
              { title: 'Holistic Islamic Akhlaq', desc: 'Integrating daily Masnoon Duas, basic Fiqh, Salah steps, and Sunnah manners into every session.', icon: Heart },
              { title: 'Parental Progress Reports', desc: 'Regular monthly updates and parent-teacher consultations to review student milestones.', icon: ShieldCheck },
            ].map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div key={idx} className="bg-white/95 rounded-3xl p-6 sm:p-7 border border-emerald-200/90 shadow-sm space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#0A9A63] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif-heading text-lg font-bold text-[#0E2145]">
                    {pillar.title}
                  </h3>
                  <p className="text-slate-700 text-xs sm:text-sm leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Call to Action Card */}
        <div className="rounded-3xl bg-[#0E2145] text-white p-8 sm:p-12 text-center space-y-6 shadow-md">
          <h2 className="font-serif-heading text-3xl font-bold">
            Experience Our Teaching with a Free Trial
          </h2>
          <p className="text-slate-200 text-sm max-w-xl mx-auto leading-relaxed">
            Take the first step today. Meet your dedicated certified tutor and explore our 1-on-1 online learning platform with no obligations.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              onClick={onOpenTrial}
              className="px-8 py-3.5 bg-[#0A9A63] hover:bg-[#086A47] text-white font-bold text-sm rounded-full shadow-md transition-all cursor-pointer"
            >
              Book 30-Min Free Trial
            </button>
            <button
              onClick={() => onNavigate('/teachers/')}
              className="px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white font-semibold text-sm rounded-full border border-white/20 transition-all cursor-pointer"
            >
              Meet Our Scholars
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
