import React from 'react';
import { Award, UserCheck, BookOpen, Clock, CheckCircle2 } from 'lucide-react';

export const HomeWhyChoose: React.FC = () => {
  const features = [
    {
      title: 'Expert Quran Tutors',
      description: 'Qualified and experienced teachers holding traditional certifications, Islamic scholar degrees (Dars-e-Nizami), and verified Tajweed Ijazah.',
      icon: Award,
      badge: 'Certified Scholars',
      badgeColor: 'bg-emerald-100/80 text-[#086A47] border-emerald-200'
    },
    {
      title: '1-on-1 Live Classes',
      description: 'Personalized attention for every student. Our tutors focus exclusively on your child\'s unique pace, articulation (Makharij), and confidence.',
      icon: UserCheck,
      badge: 'Private Attention',
      badgeColor: 'bg-blue-100/80 text-blue-900 border-blue-200'
    },
    {
      title: 'Comprehensive Courses',
      description: 'Complete curriculum covering Noorani Qaida, Quran Reading (Nazra), Tajweed, Hifz-ul-Quran, Islamic Studies, and Daily Masnoon Duas.',
      icon: BookOpen,
      badge: 'All Ages & Levels',
      badgeColor: 'bg-amber-100/80 text-amber-950 border-amber-200'
    },
    {
      title: 'Flexible Schedule',
      description: 'Classes designed around your family routine. Choose morning, afternoon, evening, or weekend slots across global timezones (UK, USA, Gulf, etc.).',
      icon: Clock,
      badge: '24/7 Global Timing',
      badgeColor: 'bg-indigo-100/80 text-indigo-950 border-indigo-200'
    }
  ];

  return (
    <section className="py-16 sm:py-20 bg-gradient-to-b from-[#E7F6ED] via-[#D9F1E3] to-[#E3F4EB] border-b border-emerald-200/90 relative overflow-hidden">
      {/* Subtle Islamic pattern and soft ambient backdrop */}
      <div className="absolute inset-0 bg-islamic-pattern opacity-30 pointer-events-none" />
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-400/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-emerald-300/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/95 border border-emerald-300 text-[#086A47] text-xs font-extrabold uppercase tracking-wider mb-3 shadow-xs">
            <span>Why Al Hadi Academy</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0E2145] tracking-tight font-sans">
            Why Families Worldwide Choose Al Hadi
          </h2>
          <p className="mt-3 text-slate-700 text-sm sm:text-base font-medium leading-relaxed">
            We provide a nurturing, structured, and spiritually uplifting online environment where students of all ages master the Holy Quran with love and precision.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {features.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="group relative bg-white hover:bg-white/95 rounded-3xl p-6 sm:p-7 border-2 border-emerald-200/80 hover:border-[#0A9A63] shadow-[0_8px_30px_rgba(10,154,99,0.06)] hover:shadow-[0_16px_36px_rgba(10,154,99,0.14)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#0A9A63] to-[#086A47] text-white flex items-center justify-center mb-5 group-hover:scale-105 transition-transform shadow-md shadow-emerald-700/20">
                    <Icon className="w-6 h-6" />
                  </div>
                  
                  <span className={`inline-block text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border ${item.badgeColor}`}>
                    {item.badge}
                  </span>

                  <h3 className="text-lg sm:text-xl font-bold text-[#0E2145] mt-3.5 mb-2.5 font-sans">
                    {item.title}
                  </h3>

                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-normal">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-emerald-100 flex items-center gap-1.5 text-xs font-bold text-[#086A47]">
                  <CheckCircle2 className="w-4 h-4 text-[#0A9A63]" />
                  <span>Guaranteed Excellence</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
