import React from 'react';
import { Gamepad2, FileText, Sparkles, Heart, Smile, Moon, BookOpen, ArrowRight, Star, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { ISLAMIC_GAMES_DATA } from '../data/gamesData';

interface KidsZonePageProps {
  onNavigate: (path: string) => void;
  onPlayGame: (gameId: string) => void;
  onOpenTrial: () => void;
}

export const KidsZonePage: React.FC<KidsZonePageProps> = ({
  onNavigate,
  onPlayGame,
  onOpenTrial
}) => {
  const { kidsZoneSettings, pageTextSettings } = useCms();
  const categories = [
    {
      title: 'Interactive Islamic Games',
      desc: 'Play 8 lightweight, interactive educational games right in your browser. Learn Salah, Duas, 5 Pillars, and Arabic basics through fun challenges.',
      icon: Gamepad2,
      color: 'bg-emerald-500',
      badge: '8 Playable Games',
      actionText: 'Play Games Now',
      onClick: () => onNavigate('/kids-zone/games/')
    },
    {
      title: 'Downloadable Worksheets',
      desc: 'Printable Quranic tracing, Arabic alphabet handwriting, Salah charts, Islamic coloring pages, and Ramadan activity packs.',
      icon: FileText,
      color: 'bg-blue-500',
      badge: '10+ Activity Packs',
      actionText: 'Browse Worksheets',
      onClick: () => onNavigate('/worksheets/')
    },
    {
      title: 'Interactive Islamic Quizzes',
      desc: 'Exciting multiple-choice challenges designed specifically for kids. Instant scoring, explanations, and celebration stars.',
      icon: Sparkles,
      color: 'bg-amber-500',
      badge: '7 Categories',
      actionText: 'Take Kids Quiz',
      onClick: () => onNavigate('/quiz/')
    },
    {
      title: 'Daily Duas with Illustrations',
      desc: 'Essential morning, bedtime, eating, traveling, and parents Duas with clear Arabic script, easy transliteration, and English meanings.',
      icon: Heart,
      color: 'bg-rose-500',
      badge: 'Daily Masnoon Duas',
      actionText: 'Learn Daily Duas',
      onClick: () => onNavigate('/resources/duas/')
    },
    {
      title: 'Step-by-Step Salah Guide',
      desc: 'Child-friendly guide showing step-by-step Wudu (ablution), prayer postures (Ruku, Sujood), and what to recite in each step.',
      icon: Smile,
      color: 'bg-indigo-500',
      badge: 'Prayer Tutorial',
      actionText: 'View Salah Guide',
      onClick: () => onNavigate('/resources/salah/')
    },
    {
      title: 'Prophet Stories for Young Minds',
      desc: 'Inspiring, authentic stories of Prophet Adam, Nuh, Ibrahim, Musa, Isa, and Muhammad (ﷺ) with moral lessons on honesty and courage.',
      icon: BookOpen,
      color: 'bg-teal-500',
      badge: 'Moral Lessons',
      actionText: 'Read Stories',
      onClick: () => onNavigate('/resources/seerah/')
    }
  ];

  return (
    <div className="py-12 sm:py-16 bg-gradient-to-b from-[#E7F6EE] via-[#DEEFFB] to-[#E9F6F1] min-h-screen relative overflow-hidden">
      {/* Decorative Glow Orbs */}
      <div className="absolute top-10 left-10 w-96 h-96 bg-emerald-300/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-300/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Banner Hero */}
        <div className="relative rounded-3xl bg-gradient-to-r from-[#0E2145] via-[#086A47] to-[#0A9A63] text-white p-8 sm:p-10 lg:p-12 shadow-2xl mb-14 overflow-hidden border border-emerald-300/30">
          
          <div className="absolute -right-8 -bottom-8 opacity-10 font-arabic text-9xl select-none pointer-events-none">
            أهلاً
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/15 text-emerald-200 text-xs font-bold uppercase tracking-wider backdrop-blur-xs border border-white/20">
                <Star className="w-3.5 h-3.5 fill-current text-amber-300" />
                <span>{kidsZoneSettings?.heroBadge || pageTextSettings?.kidsZone?.badge || 'Dedicated Kids Islamic Learning Hub'}</span>
              </div>

              <h1 className="font-serif-heading text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight text-white">
                {kidsZoneSettings?.heroHeading || pageTextSettings?.kidsZone?.title || 'Al Hadi Kids Zone'}
              </h1>

              <p className="text-emerald-50 text-sm sm:text-base leading-relaxed font-medium">
                {kidsZoneSettings?.heroSubheading || pageTextSettings?.kidsZone?.subtitle || 'Welcome to our joyful learning center for young Muslims! Designed to make learning the Holy Quran, Tajweed, Duas, and Sunnah fun, engaging, and spiritually meaningful.'}
              </p>

              <div className="pt-3 flex flex-wrap items-center gap-4">
                <button
                  onClick={() => onNavigate('/kids-zone/games/')}
                  className="px-7 py-3.5 bg-[#D4AF37] hover:bg-[#c59e2b] text-slate-950 font-bold text-sm rounded-xl shadow-lg transition-all inline-flex items-center gap-2 cursor-pointer"
                >
                  <Gamepad2 className="w-4 h-4" />
                  <span>Play Kids Games</span>
                </button>

                <button
                  onClick={() => onNavigate('/courses/quran-for-kids/')}
                  className="px-6 py-3.5 bg-white/15 hover:bg-white/25 text-white font-bold text-sm rounded-xl border border-white/30 backdrop-blur-xs transition-all inline-flex items-center gap-2 cursor-pointer shadow-xs"
                >
                  <span>View Kids 1-on-1 Classes</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Kids Zone Worksheets & Learning Activities Header Image */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-2 border-white/25 group">
                <img
                  src="/images/kids-worksheets.jpg"
                  alt="Children Quran and Islamic worksheets, educational activities and learning"
                  className="w-full h-56 sm:h-64 object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E2145]/85 via-[#0E2145]/20 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-emerald-100 font-semibold bg-[#0E2145]/80 backdrop-blur-xs px-3.5 py-2 rounded-xl border border-white/15">
                  <span className="flex items-center gap-1.5">
                    <Star className="w-3.5 h-3.5 text-amber-300 fill-current" />
                    <span>Worksheets & Activities</span>
                  </span>
                  <span className="text-amber-300 font-bold">{pageTextSettings?.kidsZone?.callout || 'Fun & Interactive'}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 6 Category Hub Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {categories.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-3xl p-7 sm:p-8 border border-slate-200/90 hover:border-emerald-300 shadow-2xs hover:shadow-md transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className={`w-12 h-12 rounded-2xl ${cat.color} text-white flex items-center justify-center shadow-xs`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-semibold px-3 py-1 bg-slate-100 text-slate-700 rounded-full">
                      {cat.badge}
                    </span>
                  </div>

                  <h3 className="font-serif-heading text-xl sm:text-2xl font-bold text-[#13284E] mb-2.5">
                    {cat.title}
                  </h3>

                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-6">
                    {cat.desc}
                  </p>
                </div>

                <button
                  onClick={cat.onClick}
                  className="w-full py-3 bg-slate-50 hover:bg-emerald-50 text-slate-800 hover:text-[#086A47] font-semibold text-xs sm:text-sm rounded-xl border border-slate-200 transition-colors flex items-center justify-center gap-2"
                >
                  <span>{cat.actionText}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Quick Games Showcase */}
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-2xs mb-14">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#0A9A63]">Quick Play</span>
              <h2 className="font-serif-heading text-2xl font-bold text-[#13284E]">
                Featured Interactive Games
              </h2>
            </div>
            <button
              onClick={() => onNavigate('/kids-zone/games/')}
              className="text-xs sm:text-sm font-semibold text-[#0A9A63] hover:underline inline-flex items-center gap-1 cursor-pointer"
            >
              <span>See All {ISLAMIC_GAMES_DATA.length} Games & Decks</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ISLAMIC_GAMES_DATA.slice(0, 8).map((game) => (
              <div
                key={game.id}
                className="p-5 rounded-2xl bg-[#F8FBFF] border border-slate-200 hover:border-emerald-300 transition-all flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 bg-emerald-100 text-[#086A47] rounded-sm">
                    {game.category}
                  </span>
                  <h4 className="font-serif-heading text-base font-bold text-[#13284E] mt-2 mb-1">
                    {game.title}
                  </h4>
                  <p className="text-xs text-slate-600 line-clamp-2 mb-4">
                    {game.description}
                  </p>
                </div>

                <button
                  onClick={() => onPlayGame(game.id)}
                  className="w-full py-2 bg-[#0A9A63] hover:bg-[#086A47] text-white text-xs font-semibold rounded-lg transition-colors flex items-center justify-center gap-1.5"
                >
                  <Gamepad2 className="w-3.5 h-3.5" />
                  <span>Play Game</span>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* 1-on-1 Class Trial for Kids Box */}
        <div className="rounded-3xl bg-[#13284E] text-white p-8 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 max-w-xl">
            <h3 className="font-serif-heading text-2xl font-bold">
              Want 1-on-1 Personalized Quran Mentorship for Your Child?
            </h3>
            <p className="text-slate-300 text-xs sm:text-sm">
              Our patient teachers use visual aids, reward points, and interactive storytelling to keep young learners eager and excited.
            </p>
          </div>

          <button
            onClick={onOpenTrial}
            className="px-7 py-3.5 bg-[#0A9A63] hover:bg-[#086A47] text-white font-semibold text-xs sm:text-sm rounded-full shrink-0 shadow-md transition-all"
          >
            Book Free Child Trial
          </button>
        </div>

      </div>
    </div>
  );
};
