import React from 'react';
import { Gamepad2, FileText, Sparkles, Heart, Smile, Moon, BookOpen, ArrowRight } from 'lucide-react';

interface HomeKidsPreviewProps {
  onNavigate: (path: string) => void;
}

export const HomeKidsPreview: React.FC<HomeKidsPreviewProps> = ({ onNavigate }) => {
  const kidsHighlights = [
    { title: 'Interactive Islamic Games', count: '8 Fun Games', icon: Gamepad2, color: 'bg-emerald-500', link: '/kids-zone/games/' },
    { title: 'Printable Worksheets', count: '10+ Activity Packs', icon: FileText, color: 'bg-blue-500', link: '/worksheets/' },
    { title: 'Kids Islamic Quizzes', count: 'Interactive Hub', icon: Sparkles, color: 'bg-amber-500', link: '/quiz/' },
    { title: 'Daily Duas for Kids', count: 'Illustrated Cards', icon: Heart, color: 'bg-rose-500', link: '/resources/duas/' },
    { title: 'Step-by-Step Salah', count: 'Wudu & Prayer', icon: Smile, color: 'bg-indigo-500', link: '/resources/salah/' },
    { title: 'Prophet Stories', count: 'Inspiring Tales', icon: BookOpen, color: 'bg-teal-500', link: '/resources/seerah/' }
  ];

  return (
    <section className="py-16 sm:py-20 bg-[#F4F9F6] border-b border-emerald-100/90 relative overflow-hidden">
      {/* Decorative Blur Glows */}
      <div className="absolute inset-0 bg-islamic-pattern opacity-20 pointer-events-none" />
      <div className="absolute top-0 left-10 w-96 h-96 bg-emerald-300/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-blue-300/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Card Banner */}
        <div className="relative rounded-3xl bg-gradient-to-r from-[#0E2145] via-[#086A47] to-[#0A9A63] p-8 sm:p-12 text-white overflow-hidden shadow-2xl border border-emerald-300/40">
          
          {/* Decorative Islamic Background Elements */}
          <div className="absolute right-0 top-0 opacity-10 text-9xl font-arabic pointer-events-none select-none">
            أطفال
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Col (5 Cols) */}
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/15 text-emerald-200 text-xs font-bold uppercase tracking-wider backdrop-blur-xs border border-white/20">
                <span>Engaging & Safe</span>
              </div>

              <h2 className="font-serif-heading text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
                Al Hadi Kids Zone & Learning Games
              </h2>

              <p className="text-emerald-50 text-sm sm:text-base leading-relaxed font-medium">
                Make learning Islamic values and Quranic basics joyful! Explore interactive memory games, Dua matching, Salah sequencing, and colorful downloadable worksheets.
              </p>

              <div className="pt-2">
                <button
                  onClick={() => onNavigate('/kids-zone/')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#D4AF37] hover:bg-[#c59e2b] text-slate-950 font-bold text-sm rounded-xl shadow-lg transition-all group cursor-pointer"
                >
                  <span>Explore Kids Zone Hub</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

            {/* Right Col: Interactive Feature Cards (7 Cols) */}
            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-3.5">
              {kidsHighlights.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <button
                    key={idx}
                    onClick={() => onNavigate(item.link)}
                    className="bg-white/15 hover:bg-white/25 backdrop-blur-xs p-4 rounded-2xl border border-white/20 text-left transition-all hover:scale-102 group cursor-pointer shadow-xs"
                  >
                    <div className={`w-9 h-9 rounded-xl ${item.color} text-white flex items-center justify-center mb-3 shadow-xs`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-white text-xs sm:text-sm group-hover:text-emerald-200 transition-colors line-clamp-1">
                      {item.title}
                    </h3>
                    <p className="text-[11px] text-emerald-100/80 font-medium mt-0.5">
                      {item.count}
                    </p>
                  </button>
                );
              })}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
