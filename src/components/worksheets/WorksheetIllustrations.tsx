import React from 'react';

interface IllustrationProps {
  category: string;
  className?: string;
}

export const WorksheetIllustration: React.FC<IllustrationProps> = ({ category, className = 'w-full h-32' }) => {
  switch (category) {
    case 'arabic-alphabet':
      return (
        <div className={`relative overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-400 via-teal-500 to-emerald-600 flex items-center justify-between px-6 py-4 text-white shadow-inner ${className}`}>
          {/* Background shapes & stars */}
          <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-white/10 blur-md pointer-events-none" />
          <div className="absolute bottom-1 left-8 w-16 h-16 rounded-full bg-emerald-300/20 pointer-events-none" />
          
          <div className="relative z-10 space-y-1">
            <span className="text-[10px] font-extrabold uppercase tracking-wider bg-white/20 px-2.5 py-0.5 rounded-full backdrop-blur-xs">
              🦁 Kids Phonics & Tracing
            </span>
            <p className="font-bold text-sm text-emerald-50">Arabic Alphabet Studio</p>
            <p className="text-[11px] text-white/90">Letter strokes with friendly animals</p>
          </div>

          {/* Letter blocks illustration */}
          <div className="relative z-10 flex items-center gap-2">
            <div className="w-11 h-11 rounded-xl bg-white/25 backdrop-blur-xs border border-white/40 flex items-center justify-center font-arabic text-2xl font-bold shadow-md transform -rotate-6">
              ا
            </div>
            <div className="w-12 h-12 rounded-xl bg-amber-400 text-amber-950 flex items-center justify-center font-arabic text-2xl font-bold shadow-lg transform rotate-3">
              ب
            </div>
            <div className="w-11 h-11 rounded-xl bg-white/30 backdrop-blur-xs border border-white/40 flex items-center justify-center font-arabic text-2xl font-bold shadow-md transform rotate-12">
              ت
            </div>
          </div>
        </div>
      );

    case 'noorani-qaida':
      return (
        <div className={`relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-400 via-sky-500 to-indigo-600 flex items-center justify-between px-6 py-4 text-white shadow-inner ${className}`}>
          <div className="absolute -bottom-8 -right-8 w-28 h-28 rounded-full bg-white/15 blur-lg pointer-events-none" />
          
          <div className="relative z-10 space-y-1">
            <span className="text-[10px] font-extrabold uppercase tracking-wider bg-white/20 px-2.5 py-0.5 rounded-full backdrop-blur-xs">
              📖 Harakat & Vowels
            </span>
            <p className="font-bold text-sm text-sky-50">Noorani Qaida Practice</p>
            <p className="text-[11px] text-white/90">Fatha, Kasra, Damma puzzles</p>
          </div>

          <div className="relative z-10 flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-amber-400 text-amber-950 flex items-center justify-center font-arabic text-xl font-bold shadow-md animate-pulse">
              َ
            </div>
            <div className="w-11 h-11 rounded-xl bg-white text-[#0E2145] flex items-center justify-center font-arabic text-xl font-bold shadow-xl">
              دَرَسَ
            </div>
            <div className="w-10 h-10 rounded-full bg-rose-400 text-white flex items-center justify-center font-arabic text-xl font-bold shadow-md">
              ِ
            </div>
          </div>
        </div>
      );

    case 'salah':
      return (
        <div className={`relative overflow-hidden rounded-2xl bg-gradient-to-br from-teal-500 via-emerald-600 to-cyan-700 flex items-center justify-between px-6 py-4 text-white shadow-inner ${className}`}>
          <div className="absolute top-2 right-12 w-20 h-20 rounded-full bg-teal-300/20 blur-md pointer-events-none" />
          
          <div className="relative z-10 space-y-1">
            <span className="text-[10px] font-extrabold uppercase tracking-wider bg-white/20 px-2.5 py-0.5 rounded-full backdrop-blur-xs">
              🤲 Wudu & Daily Prayer
            </span>
            <p className="font-bold text-sm text-teal-50">Step-by-Step Salah Guide</p>
            <p className="text-[11px] text-white/90">Visual postures with recitation</p>
          </div>

          <div className="relative z-10 flex items-center gap-2">
            <div className="px-3 py-2 rounded-xl bg-white/20 backdrop-blur-xs border border-white/30 text-center shadow-md">
              <span className="text-xs block">💧 7 Steps</span>
              <span className="text-[10px] font-bold text-teal-100">Wudu Chart</span>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-amber-400 text-amber-950 flex flex-col items-center justify-center font-arabic text-base font-bold shadow-lg">
              <span>ركوع</span>
              <span className="text-[9px] font-sans font-bold -mt-1">Sujood</span>
            </div>
          </div>
        </div>
      );

    case 'duas':
      return (
        <div className={`relative overflow-hidden rounded-2xl bg-gradient-to-br from-rose-400 via-pink-500 to-rose-600 flex items-center justify-between px-6 py-4 text-white shadow-inner ${className}`}>
          <div className="absolute -top-4 -right-4 w-24 h-24 rounded-full bg-white/20 blur-md pointer-events-none" />
          
          <div className="relative z-10 space-y-1">
            <span className="text-[10px] font-extrabold uppercase tracking-wider bg-white/20 px-2.5 py-0.5 rounded-full backdrop-blur-xs">
              🌙 Daily Sunnah Duas
            </span>
            <p className="font-bold text-sm text-rose-50">Morning & Bedtime Pack</p>
            <p className="text-[11px] text-white/90">Gentle prayers for young hearts</p>
          </div>

          <div className="relative z-10 flex items-center gap-2">
            <div className="w-12 h-12 rounded-2xl bg-white text-rose-600 flex items-center justify-center text-xl shadow-lg">
              🤲
            </div>
            <div className="px-2.5 py-1.5 rounded-xl bg-white/25 border border-white/40 text-center text-xs font-bold">
              <span className="block font-arabic text-sm">بِسْمِ اللَّهِ</span>
              <span className="text-[9px] text-rose-100">Bismillah</span>
            </div>
          </div>
        </div>
      );

    case 'pillars':
      return (
        <div className={`relative overflow-hidden rounded-2xl bg-gradient-to-br from-amber-500 via-orange-500 to-amber-600 flex items-center justify-between px-6 py-4 text-white shadow-inner ${className}`}>
          <div className="absolute top-0 right-0 w-24 h-24 rounded-full bg-white/15 blur-lg pointer-events-none" />
          
          <div className="relative z-10 space-y-1">
            <span className="text-[10px] font-extrabold uppercase tracking-wider bg-white/20 px-2.5 py-0.5 rounded-full backdrop-blur-xs">
              🕌 5 Golden Pillars
            </span>
            <p className="font-bold text-sm text-amber-50">Foundations of Islam Tree</p>
            <p className="text-[11px] text-white/90">Cut, paste & interactive puzzles</p>
          </div>

          <div className="relative z-10 flex items-center gap-1.5">
            {['Faith', 'Salah', 'Zakat', 'Sawm', 'Hajj'].map((p, i) => (
              <div key={i} className="w-6 h-12 rounded-md bg-white/30 border border-white/40 flex flex-col items-center justify-end pb-1 shadow-xs">
                <span className="text-[8px] font-bold">{i + 1}</span>
              </div>
            ))}
          </div>
        </div>
      );

    case 'ramadan':
      return (
        <div className={`relative overflow-hidden rounded-2xl bg-gradient-to-br from-purple-500 via-indigo-600 to-purple-700 flex items-center justify-between px-6 py-4 text-white shadow-inner ${className}`}>
          <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-amber-400/20 blur-md pointer-events-none" />
          
          <div className="relative z-10 space-y-1">
            <span className="text-[10px] font-extrabold uppercase tracking-wider bg-white/20 px-2.5 py-0.5 rounded-full backdrop-blur-xs">
              🏮 Ramadan Fanous Tracker
            </span>
            <p className="font-bold text-sm text-purple-100">30-Day Good Deeds Map</p>
            <p className="text-[11px] text-white/90">Color lanterns & track daily fasts</p>
          </div>

          <div className="relative z-10 flex items-center gap-2">
            <div className="w-12 h-12 rounded-2xl bg-amber-400 text-purple-950 flex flex-col items-center justify-center text-lg shadow-lg">
              🏮
              <span className="text-[8px] font-black -mt-1">30 DAYS</span>
            </div>
            <div className="text-center font-arabic text-xl font-bold text-amber-200">
              رمضان
            </div>
          </div>
        </div>
      );

    case 'tajweed':
      return (
        <div className={`relative overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-600 via-teal-700 to-[#0E2145] flex items-center justify-between px-6 py-4 text-white shadow-inner ${className}`}>
          <div className="absolute top-0 right-10 w-20 h-20 rounded-full bg-emerald-400/20 blur-md pointer-events-none" />
          
          <div className="relative z-10 space-y-1">
            <span className="text-[10px] font-extrabold uppercase tracking-wider bg-white/20 px-2.5 py-0.5 rounded-full backdrop-blur-xs">
              🎙️ Tajweed Masterclass
            </span>
            <p className="font-bold text-sm text-emerald-100">Noon Sakinah Rules</p>
            <p className="text-[11px] text-white/90">Izhar, Idgham, Iqlab, Ikhfa</p>
          </div>

          <div className="relative z-10 flex items-center gap-2">
            <div className="w-12 h-12 rounded-2xl bg-white text-[#086A47] flex items-center justify-center font-arabic text-2xl font-bold shadow-lg">
              نْ
            </div>
            <div className="px-2 py-1 rounded-lg bg-emerald-500/40 border border-emerald-300/40 text-[10px] font-bold">
              4 Rules
            </div>
          </div>
        </div>
      );

    case 'manners':
      return (
        <div className={`relative overflow-hidden rounded-2xl bg-gradient-to-br from-sky-400 via-cyan-500 to-teal-600 flex items-center justify-between px-6 py-4 text-white shadow-inner ${className}`}>
          <div className="absolute -top-4 -right-4 w-20 h-20 rounded-full bg-white/20 blur-md pointer-events-none" />
          
          <div className="relative z-10 space-y-1">
            <span className="text-[10px] font-extrabold uppercase tracking-wider bg-white/20 px-2.5 py-0.5 rounded-full backdrop-blur-xs">
              💚 Sunnah Manners & Akhlaq
            </span>
            <p className="font-bold text-sm text-sky-50">Kindness & Sharing Cards</p>
            <p className="text-[11px] text-white/90">Real-life Islamic scenarios</p>
          </div>

          <div className="relative z-10 flex items-center gap-2">
            <div className="w-11 h-11 rounded-2xl bg-white text-emerald-600 flex items-center justify-center text-xl shadow-lg">
              😊
            </div>
            <div className="w-9 h-9 rounded-xl bg-amber-400 text-amber-950 flex items-center justify-center text-base shadow-md">
              🤝
            </div>
          </div>
        </div>
      );

    case 'quran':
      return (
        <div className={`relative overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-500 via-green-600 to-teal-800 flex items-center justify-between px-6 py-4 text-white shadow-inner ${className}`}>
          <div className="absolute top-2 right-4 w-20 h-20 rounded-full bg-amber-300/20 blur-md pointer-events-none" />
          
          <div className="relative z-10 space-y-1">
            <span className="text-[10px] font-extrabold uppercase tracking-wider bg-white/20 px-2.5 py-0.5 rounded-full backdrop-blur-xs">
              ✨ Asma-ul-Husna
            </span>
            <p className="font-bold text-sm text-emerald-50">99 Names of Allah</p>
            <p className="text-[11px] text-white/90">Calligraphy tracing & reflections</p>
          </div>

          <div className="relative z-10 flex items-center gap-2">
            <div className="w-12 h-12 rounded-2xl bg-amber-400 text-amber-950 flex items-center justify-center font-arabic text-xl font-bold shadow-lg">
              الله
            </div>
            <div className="font-arabic text-base text-emerald-100">
              الرَّحْمَٰن
            </div>
          </div>
        </div>
      );

    case 'seerah':
    default:
      return (
        <div className={`relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-500 via-blue-600 to-indigo-800 flex items-center justify-between px-6 py-4 text-white shadow-inner ${className}`}>
          <div className="absolute -bottom-6 -right-6 w-24 h-24 rounded-full bg-white/15 blur-md pointer-events-none" />
          
          <div className="relative z-10 space-y-1">
            <span className="text-[10px] font-extrabold uppercase tracking-wider bg-white/20 px-2.5 py-0.5 rounded-full backdrop-blur-xs">
              📜 Blessed Seerah Timeline
            </span>
            <p className="font-bold text-sm text-indigo-50">Life of Prophet Muhammad (ﷺ)</p>
            <p className="text-[11px] text-white/90">Makkah to Madinah milestones</p>
          </div>

          <div className="relative z-10 flex items-center gap-2">
            <div className="w-12 h-12 rounded-2xl bg-white text-indigo-800 flex items-center justify-center text-xl shadow-lg">
              🌴
            </div>
            <div className="px-2.5 py-1.5 rounded-xl bg-white/25 border border-white/40 text-[11px] font-bold">
              Hijrah
            </div>
          </div>
        </div>
      );
  }
};
