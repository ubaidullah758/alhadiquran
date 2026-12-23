import React, { useState } from 'react';
import { ArrowRight, CheckCircle, Volume2, VolumeX, Sparkles, Heart, Star, ShieldCheck, Play, Pause, Award } from 'lucide-react';
import { useCms } from '../../context/CmsContext';

interface HomeHeroProps {
  onOpenTrial: () => void;
  onNavigate: (path: string) => void;
}

export const HomeHero: React.FC<HomeHeroProps> = ({ onOpenTrial, onNavigate }) => {
  const { siteSettings } = useCms();
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  // Permanent production hero image. Kept as a bundled public asset so Vercel always serves the selected image.
  const heroImageSrc = siteSettings?.heroImageUrl || '/hero-pic.png';

  const heroBadge = siteSettings?.heroBadge || 'Verified Islamic Faculty & Tajweed Scholars';
  const heroTitle = siteSettings?.heroHeading || 'Learn the Holy Quran Online with Certified Tutors';
  const heroSubtitle = siteSettings?.heroSubheading || 'Personalized 1-on-1 live classes for kids, sisters, and adults. Master Noorani Qaida, correct Tajweed articulation, and Hifz from the comfort of your home.';
  const heroCtaText = 'BOOK 3-DAY FREE TRIAL';

  // Gentle audio recitation preview using browser speech / audio synthesis
  const toggleAudioSample = () => {
    if (isPlayingAudio) {
      window.speechSynthesis?.cancel();
      setIsPlayingAudio(false);
    } else {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance('بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ . الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ');
        utterance.lang = 'ar-SA';
        utterance.rate = 0.85;
        utterance.onend = () => setIsPlayingAudio(false);
        utterance.onerror = () => setIsPlayingAudio(false);
        window.speechSynthesis.speak(utterance);
        setIsPlayingAudio(true);
      } else {
        setIsPlayingAudio(true);
        setTimeout(() => setIsPlayingAudio(false), 3000);
      }
    }
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#E7F6ED] via-[#DCF3E6] to-[#E9F7F0] pt-8 pb-14 lg:pt-14 lg:pb-18 border-b border-emerald-200/90">
      
      {/* Decorative Islamic Geometric Pattern & Gradient Mesh */}
      <div className="absolute inset-0 bg-islamic-pattern opacity-30 pointer-events-none" />
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-emerald-400/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-emerald-300/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Hero Grid: 60/40 Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Heading, Value Props & CTAs (7 Cols) */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Modern Badge */}
            <div className="inline-flex flex-wrap justify-center items-center gap-x-2 gap-y-0.5 px-3 sm:px-4 py-1.5 rounded-2xl sm:rounded-full bg-white/95 border border-emerald-300 text-[#086A47] text-[10px] sm:text-xs font-bold uppercase tracking-wide sm:tracking-wider shadow-xs backdrop-blur-xs">
              <span className="flex h-2.5 w-2.5 rounded-full bg-[#0A9A63] animate-pulse" />
              <span>VERIFIED ISLAMIC FACULTY & TAJWEED SCHOLARS</span>
              <span className="hidden sm:inline text-slate-300">•</span>
              <span className="text-[#D4AF37] font-bold flex items-center gap-0.5">
                QUALITY QURAN EDUCATION
              </span>
            </div>

            {/* Hero Heading */}
            <h1 className="font-sans text-[34px] sm:text-5xl lg:text-6xl leading-[1.12] text-[#0E2145] font-extrabold tracking-tight">
              Learn the Holy Quran <br />
              Online with{' '}
              <br className="hidden sm:inline" />
              <span className="text-[#0A9A63] relative inline-block">
                Certified Tutors
                <svg className="absolute -bottom-2 left-0 w-full h-3 text-[#D4AF37]/60" viewBox="0 0 200 12" fill="none" preserveAspectRatio="none">
                  <path d="M2 9 C 50 2, 150 2, 198 9" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
                </svg>
              </span>
            </h1>

            {/* Supporting Text */}
            <p className="text-slate-700 text-base sm:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0 font-medium">
              Personalized 1-on-1 live classes for kids, sisters, and adults. Master Noorani Qaida, correct Tajweed articulation, and Hifz from the comfort of your home.
            </p>

            {/* Checklist */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3 pt-1 text-xs sm:text-sm font-semibold text-slate-800 text-left max-w-lg mx-auto lg:mx-0">
              <div className="flex items-center gap-1.5 sm:gap-2 bg-white/70 px-2.5 sm:px-3 py-2 min-h-[44px] rounded-lg border border-emerald-100 shadow-2xs">
                <CheckCircle className="w-4 h-4 text-[#0A9A63] shrink-0" />
                <span>1-on-1 Live Classes</span>
              </div>
              <div className="flex items-center gap-1.5 sm:gap-2 bg-white/70 px-2.5 sm:px-3 py-2 min-h-[44px] rounded-lg border border-emerald-100 shadow-2xs">
                <CheckCircle className="w-4 h-4 text-[#0A9A63] shrink-0" />
                <span>Female Tutors for Sisters</span>
              </div>
              <div className="flex items-center gap-1.5 sm:gap-2 bg-white/70 px-2.5 sm:px-3 py-2 min-h-[44px] rounded-lg border border-emerald-100 shadow-2xs">
                <CheckCircle className="w-4 h-4 text-[#0A9A63] shrink-0" />
                <span>Flexible Timings (24/7)</span>
              </div>
              <div className="flex items-center gap-1.5 sm:gap-2 bg-white/70 px-2.5 sm:px-3 py-2 min-h-[44px] rounded-lg border border-emerald-100 shadow-2xs">
                <CheckCircle className="w-4 h-4 text-[#0A9A63] shrink-0" />
                <span>Kids Tajweed Track</span>
              </div>
              <div className="flex items-center gap-1.5 sm:gap-2 bg-white/70 px-2.5 sm:px-3 py-2 min-h-[44px] rounded-lg border border-emerald-100 shadow-2xs">
                <CheckCircle className="w-4 h-4 text-[#0A9A63] shrink-0" />
                <span>Noorani Qaida to Hifz</span>
              </div>
              <div className="flex items-center gap-1.5 sm:gap-2 bg-white/70 px-2.5 sm:px-3 py-2 min-h-[44px] rounded-lg border border-emerald-100 shadow-2xs">
                <CheckCircle className="w-4 h-4 text-[#0A9A63] shrink-0" />
                <span>UK, USA & Global Timezones</span>
              </div>
            </div>

            {/* Sleek CTA Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button
                onClick={onOpenTrial}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-5 sm:px-8 py-3.5 min-h-[52px] whitespace-nowrap bg-[#0A9A63] hover:bg-[#086A47] text-white font-bold text-sm sm:text-base rounded-xl shadow-lg shadow-emerald-900/15 hover:shadow-xl hover:shadow-emerald-900/25 transition-all duration-200 ring-2 ring-[#0A9A63]/30 cursor-pointer"
              >
                <span>{heroCtaText}</span>
                <span className="hidden sm:inline text-xs opacity-90 font-normal italic">(No Payment Needed)</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              
              <button
                onClick={() => onNavigate('/admission/')}
                className="w-auto inline-flex items-center justify-center gap-1.5 px-5 py-2.5 min-h-[40px] bg-[#0E2145] hover:bg-[#176BC4] text-white font-bold text-xs sm:text-sm rounded-lg transition-all duration-200 shadow-md cursor-pointer"
              >
                <span>APPLY FOR ADMISSION</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Social Proof */}
            <div className="pt-1 flex items-center justify-center lg:justify-start gap-3 text-xs text-left text-slate-700">
              <div className="flex space-x-1 sm:-space-x-2 shrink-0">
                <div className="inline-block h-8 w-8 shrink-0 rounded-full ring-2 ring-white bg-[#13284E] text-white font-bold text-[8px] sm:text-[9px] flex items-center justify-center shadow-xs">UK</div>
                <div className="inline-block h-8 w-8 shrink-0 rounded-full ring-2 ring-white bg-[#0A9A63] text-white font-bold text-[8px] sm:text-[9px] flex items-center justify-center shadow-xs">USA</div>
                <div className="inline-block h-8 w-8 shrink-0 rounded-full ring-2 ring-white bg-[#176BC4] text-white font-bold text-[8px] sm:text-[9px] flex items-center justify-center shadow-xs">UAE</div>
                <div className="inline-block h-8 w-8 shrink-0 rounded-full ring-2 ring-white bg-[#D4AF37] text-white font-bold text-[8px] sm:text-[9px] flex items-center justify-center shadow-xs">CA</div>
              </div>
              <p>
                <strong className="text-[#0E2145] font-bold">1,000+ Active Students</strong> across 25+ countries
              </p>
            </div>

          </div>

          {/* Right Column: Attractive Student Reading Quran Feature Card (5 Cols) */}
          <div className="lg:col-span-5">
            <div className="relative bg-white rounded-3xl p-6 sm:p-7 shadow-xl shadow-emerald-900/10 border-2 border-emerald-200/90 transition-all hover:shadow-2xl">
              
              {/* Top Accent Ribbon */}
              <div className="flex items-center justify-between mb-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-[#086A47] text-xs font-bold uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5 text-[#0A9A63]" />
                  <span>Interactive 1-on-1 Class</span>
                </span>
                <span className="text-xs font-bold text-slate-500 flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 text-[#D4AF37] fill-current" />
                  Kids & Youth Track
                </span>
              </div>

              {/* Photo of Islamic kids studying Holy Quran in class */}
              <div className="relative h-64 sm:h-72 rounded-2xl overflow-hidden mb-5 bg-gradient-to-br from-emerald-100 to-blue-50 border border-emerald-100 group shadow-inner">
                <img
                  src={heroImageSrc}
                  alt="Muslim children happily studying the Holy Quran online on a laptop"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    const target = e.currentTarget;
                    if (target.src.indexOf('/hero-home.png') === -1) {
                      target.src = '/hero-home.png';
                    }
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E2145]/90 via-[#0E2145]/25 to-transparent" />
                
                {/* Live Tajweed Session Status Tag */}
                <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-xs px-3 py-1 rounded-full border border-emerald-300 shadow-md flex items-center gap-2 z-10">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[11px] font-bold text-[#0E2145]">Live Tajweed Session</span>
                </div>

                {/* Bottom Overlay Text */}
                <div className="absolute bottom-3 left-4 right-4 text-white">
                  <p className="font-arabic text-xl sm:text-2xl text-emerald-200 text-right leading-none mb-1 select-none">
                    وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا
                  </p>
                  <p className="text-xs text-white/90 font-medium">
                    "And recite the Quran with measured, rhythmic recitation." (73:4)
                  </p>
                </div>
              </div>

              {/* Heartfelt Intro Body */}
              <div className="space-y-3">
                <h3 className="text-xl font-bold text-[#0E2145] leading-snug font-sans">
                  Nurturing Young Hearts with Quran
                </h3>
                
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  Our patient, loving tutors make Arabic alphabet, Makharij pronunciation, and Surah memorization a joyful, engaging daily habit for children.
                </p>

                {/* Interactive Audio Tajweed Snippet Button */}
                <div className="p-3.5 bg-gradient-to-r from-[#F0F9F5] to-[#EEF6FC] rounded-2xl border border-emerald-200 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={toggleAudioSample}
                      className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all shadow-xs ${
                        isPlayingAudio
                          ? 'bg-[#0A9A63] text-white scale-105'
                          : 'bg-white text-[#0A9A63] hover:bg-emerald-50 border border-emerald-200'
                      }`}
                      aria-label="Play sample Quran recitation"
                    >
                      {isPlayingAudio ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
                    </button>
                    <div>
                      <p className="text-xs font-bold text-[#0E2145]">
                        {isPlayingAudio ? 'Reciting Surah Al-Fatiha...' : 'Hear Student Recitation'}
                      </p>
                      <p className="text-[11px] text-slate-500">Correct Tajweed & rhythm preview</p>
                    </div>
                  </div>

                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100/80 px-2.5 py-1 rounded-md">
                    Tajweed Sample
                  </span>
                </div>

                {/* Quick Trial Booking Action */}
                <div className="pt-2 flex items-center gap-2">
                  <button
                    onClick={onOpenTrial}
                    className="flex-1 py-3 bg-[#0A9A63] hover:bg-[#086A47] text-white text-xs sm:text-sm font-bold rounded-xl shadow-md shadow-emerald-900/10 transition-all flex items-center justify-center gap-2"
                  >
                    <span>Book Child's Free Trial</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => onNavigate('/kids/')}
                    className="py-3 px-4 bg-slate-100 hover:bg-emerald-50 text-[#0E2145] text-xs font-bold rounded-xl border border-slate-200 transition-colors"
                  >
                    Kids Zone
                  </button>
                </div>

              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};



