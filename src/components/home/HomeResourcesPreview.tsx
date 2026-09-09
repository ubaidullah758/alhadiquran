import React from 'react';
import { ISLAMIC_RESOURCES_DATA } from '../../data/resourcesData';
import { BookOpen, Bookmark, Activity, Sparkles, Moon, ArrowRight, HeartHandshake } from 'lucide-react';

interface HomeResourcesPreviewProps {
  onNavigate: (path: string) => void;
}

export const HomeResourcesPreview: React.FC<HomeResourcesPreviewProps> = ({ onNavigate }) => {
  const resourceCategories = [
    { title: 'Daily Masnoon Duas', desc: 'Authentic supplications with Arabic, translation & transliteration', icon: Bookmark, link: '/resources/duas/', color: 'emerald' },
    { title: '40 Hadith Collection', desc: 'Core Prophetic traditions on character, intention & faith', icon: BookOpen, link: '/resources/hadith/', color: 'blue' },
    { title: 'Step-by-Step Salah', desc: 'Illustrated guide to purification (Wudu) and 5 daily prayers', icon: Activity, link: '/resources/salah/', color: 'gold' },
    { title: 'Seerah of the Prophet (ﷺ)', desc: 'Timeline and inspiring lessons from the life of Rasulullah', icon: Sparkles, link: '/resources/seerah/', color: 'purple' },
    { title: 'Ramadan & Fasting Guide', desc: 'Fasting rules, Laylatul Qadr supplications & Taraweeh', icon: Moon, link: '/resources/ramadan/', color: 'indigo' },
    { title: 'Islamic Manners & Akhlaq', desc: 'Golden etiquette for family, school, and daily interactions', icon: HeartHandshake, link: '/resources/manners/', color: 'rose' }
  ];

  return (
    <section className="py-16 sm:py-20 bg-gradient-to-b from-[#E7F6ED] via-[#DCF2E4] to-[#E5F5EB] border-b border-emerald-200/90 relative overflow-hidden">
      {/* Decorative ambient backdrop lights */}
      <div className="absolute inset-0 bg-islamic-pattern opacity-30 pointer-events-none" />
      <div className="absolute top-0 left-1/3 w-96 h-96 bg-emerald-400/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-emerald-300/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-4">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/95 border border-emerald-300 text-[#086A47] text-xs font-extrabold uppercase tracking-wider mb-3 shadow-xs">
              <span>Authentic Islamic Knowledge</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0E2145] tracking-tight font-sans">
              Free Islamic Resources & Study Guides
            </h2>
            <p className="mt-2 text-slate-700 text-sm sm:text-base font-medium">
              Deepen your understanding with our curated collection of authentic Duas, Hadith, Salah guides, and inspiring Seerah articles.
            </p>
          </div>

          <button
            onClick={() => onNavigate('/resources/')}
            className="inline-flex items-center gap-2 text-sm font-bold text-[#086A47] hover:text-[#065035] group shrink-0 bg-white/90 px-4 py-2 rounded-xl border border-emerald-300 shadow-xs cursor-pointer"
          >
            <span>Explore All Resources</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-[#0A9A63]" />
          </button>
        </div>

        {/* 6 Category Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {resourceCategories.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                onClick={() => onNavigate(item.link)}
                className="cursor-pointer group bg-white/95 hover:bg-white rounded-3xl p-6 sm:p-7 border border-emerald-200/80 hover:border-emerald-400 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-100 to-teal-50 group-hover:bg-emerald-200 text-[#086A47] flex items-center justify-center mb-4 transition-colors shadow-2xs">
                    <Icon className="w-6 h-6" />
                  </div>

                  <h3 className="text-xl font-bold text-[#0E2145] group-hover:text-[#0A9A63] transition-colors mb-2 font-sans">
                    {item.title}
                  </h3>

                  <p className="text-slate-700 text-xs sm:text-sm leading-relaxed font-medium">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#086A47]">
                  <span>Open Resource</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Sample Resource Feature Preview (Ayat al Kursi / Dua) */}
        <div className="mt-12 bg-white/95 backdrop-blur-xs rounded-3xl p-6 sm:p-8 border border-emerald-200 shadow-md flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#086A47] bg-emerald-100 px-3 py-1 rounded-md border border-emerald-200">Featured Supplication</span>
            <h4 className="font-serif-heading text-lg sm:text-xl font-bold text-[#0E2145]">
              Sayyid al-Istighfar (The Master of Forgiveness)
            </h4>
            <p className="text-xs sm:text-sm text-slate-700 max-w-2xl font-arabic text-right md:text-left leading-relaxed font-medium">
              اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ...
            </p>
          </div>

          <button
            onClick={() => onNavigate('/resources/duas/')}
            className="px-6 py-3 bg-[#0A9A63] hover:bg-[#086A47] text-white text-xs sm:text-sm font-bold rounded-xl shadow-xs shrink-0 transition-colors cursor-pointer"
          >
            Read Full Dua & Meaning →
          </button>
        </div>

      </div>
    </section>
  );
};
