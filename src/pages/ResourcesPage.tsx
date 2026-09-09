import React, { useState, useEffect } from 'react';
import { ISLAMIC_RESOURCES_DATA } from '../data/resourcesData';
import { IslamicResource } from '../types';
import { useCms } from '../context/CmsContext';
import { 
  BookOpen, 
  Sparkles, 
  Search, 
  ArrowRight, 
  Copy, 
  Check, 
  Volume2, 
  VolumeX, 
  Star, 
  RotateCw, 
  RotateCcw,
  Bookmark,
  Activity,
  Moon,
  Heart,
  FileText,
  HelpCircle,
  Award,
  Smile
} from 'lucide-react';

interface ResourcesPageProps {
  initialSubCategory?: string;
  onNavigate: (path: string) => void;
  onOpenTrial: () => void;
}

export const ResourcesPage: React.FC<ResourcesPageProps> = ({
  initialSubCategory = 'all',
  onNavigate,
  onOpenTrial
}) => {
  const { resources: cmsResources, pageTextSettings } = useCms();
  const [selectedCat, setSelectedCat] = useState<string>(initialSubCategory || 'all');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [playingId, setPlayingId] = useState<string | null>(null);
  
  // Flip Card state tracking
  const [flippedCards, setFlippedCards] = useState<Record<string, boolean>>({});
  const [allFlipped, setAllFlipped] = useState(false);

  // Sync initial subcategory from header dropdown
  useEffect(() => {
    if (initialSubCategory) {
      setSelectedCat(initialSubCategory);
    }
  }, [initialSubCategory]);

  const resourcesList = (cmsResources && cmsResources.length > 0) ? cmsResources : ISLAMIC_RESOURCES_DATA;

  const categories = [
    { id: 'all', label: 'All Resources', icon: 'BookOpen' },
    { id: 'duas', label: 'Daily Masnoon Duas', icon: 'Bookmark' },
    { id: 'hadith', label: '40 Hadith Collection', icon: 'BookOpen' },
    { id: 'salah', label: 'Salah & Wudu Guide', icon: 'Activity' },
    { id: 'seerah', label: 'Seerah of Prophet (ﷺ)', icon: 'Sparkles' },
    { id: 'ramadan', label: 'Ramadan & Fasting Guide', icon: 'Moon' },
    { id: 'manners', label: 'Islamic Manners (آداب)', icon: 'Smile' },
    { id: 'quran', label: 'Quran Protection Surahs', icon: 'Star' }
  ];

  const getCategoryCount = (catId: string) => {
    if (catId === 'all') return resourcesList.length;
    return resourcesList.filter(item => item.category === catId).length;
  };

  const filteredResources = resourcesList.filter((item) => {
    if (selectedCat !== 'all' && item.category !== selectedCat) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        item.title.toLowerCase().includes(q) ||
        (item.subtitle && item.subtitle.toLowerCase().includes(q)) ||
        (item.translation && item.translation.toLowerCase().includes(q)) ||
        (item.transliteration && item.transliteration.toLowerCase().includes(q)) ||
        (item.arabicText && item.arabicText.includes(searchQuery)) ||
        (item.tags && item.tags.some(t => t.toLowerCase().includes(q)))
      );
    }
    return true;
  });

  const toggleCardFlip = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setFlippedCards(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const handleToggleAllCards = () => {
    const nextState = !allFlipped;
    setAllFlipped(nextState);
    const newFlipped: Record<string, boolean> = {};
    filteredResources.forEach(item => {
      newFlipped[item.id] = nextState;
    });
    setFlippedCards(newFlipped);
  };

  const copyToClipboard = (item: IslamicResource, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const text = `${item.title}\n\n${item.arabicText || item.arabic || ''}\n\nTransliteration: ${item.transliteration || ''}\n\nTranslation: ${item.translation || item.meaning || ''}\n\nReference: ${item.reference || 'Islamic Resource - Al Hadi Quran Academy'}`;
    navigator.clipboard.writeText(text);
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSpeakAudio = (item: IslamicResource, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (!('speechSynthesis' in window)) return;
    
    if (playingId === item.id) {
      window.speechSynthesis.cancel();
      setPlayingId(null);
      return;
    }

    window.speechSynthesis.cancel();
    const textToSpeak = item.arabicText || item.transliteration || item.translation || item.title;
    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    
    if (item.arabicText) {
      utterance.lang = 'ar-SA';
    } else {
      utterance.lang = 'en-US';
    }
    utterance.rate = 0.85;

    utterance.onend = () => setPlayingId(null);
    utterance.onerror = () => setPlayingId(null);

    setPlayingId(item.id);
    window.speechSynthesis.speak(utterance);
  };

  const getCategoryTheme = (category: string) => {
    switch (category) {
      case 'duas':
        return { badgeBg: 'bg-emerald-100 text-emerald-800 border-emerald-200', tag: '🤲 Daily Dua' };
      case 'hadith':
        return { badgeBg: 'bg-blue-100 text-blue-800 border-blue-200', tag: '📜 40 Hadith Gem' };
      case 'salah':
        return { badgeBg: 'bg-teal-100 text-teal-800 border-teal-200', tag: '🕌 Salah & Wudu' };
      case 'seerah':
        return { badgeBg: 'bg-amber-100 text-amber-900 border-amber-200', tag: '🌟 Seerah Story' };
      case 'ramadan':
        return { badgeBg: 'bg-indigo-100 text-indigo-900 border-indigo-200', tag: '🌙 Ramadan Guide' };
      case 'manners':
        return { badgeBg: 'bg-purple-100 text-purple-900 border-purple-200', tag: '🌸 Good Manners' };
      default:
        return { badgeBg: 'bg-emerald-100 text-[#086A47] border-emerald-200', tag: '✨ Islamic Resource' };
    }
  };

  return (
    <div className="py-10 sm:py-14 bg-gradient-to-b from-[#E7F6EE] via-[#DEEFFB] to-[#E9F6F1] min-h-screen relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute inset-0 bg-islamic-pattern opacity-20 pointer-events-none" />
      <div className="absolute top-10 right-10 w-96 h-96 bg-emerald-300/25 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-blue-300/25 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Hero Banner */}
        <div className="relative rounded-3xl bg-gradient-to-r from-[#0E2145] via-[#086A47] to-[#0A9A63] text-white p-7 sm:p-10 shadow-2xl mb-8 overflow-hidden border border-emerald-300/30">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 space-y-3.5">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 border border-white/25 text-emerald-100 text-xs font-extrabold uppercase tracking-wider shadow-xs backdrop-blur-xs">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span>{pageTextSettings?.resources?.badge || 'Kid-Friendly Flip-Card Islamic Library'}</span>
              </div>
              <h1 className="font-serif-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
                {pageTextSettings?.resources?.title || 'Islamic Learning Resources for Kids & Families'}
              </h1>
              <p className="text-emerald-50 text-sm sm:text-base font-medium leading-relaxed max-w-2xl">
                {pageTextSettings?.resources?.subtitle || 'Interactive flip cards designed to make Daily Duas, 40 Hadith, Salah steps, Ramadan guides, and Sunnah manners attractive, cheerful, and super easy to understand for children!'}
              </p>

              {/* Sub-folder Quick Links Pills from Screenshot 2 */}
              <div className="flex flex-wrap gap-2 pt-2">
                <button
                  onClick={() => onNavigate('/worksheets/')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-amber-400 text-slate-950 text-xs font-extrabold hover:bg-amber-300 transition-colors shadow-xs cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Downloadable Worksheets →</span>
                </button>
                <button
                  onClick={() => onNavigate('/quiz/')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/20 hover:bg-white/30 text-white text-xs font-bold border border-white/25 transition-colors cursor-pointer"
                >
                  <HelpCircle className="w-3.5 h-3.5 text-amber-300" />
                  <span>Interactive Islamic Quiz →</span>
                </button>
              </div>
            </div>

            {/* Visual Card Banner Image */}
            <div className="lg:col-span-4 relative">
              <div className="relative rounded-2xl overflow-hidden shadow-xl border-2 border-white/20 group">
                <img
                  src="/hero-pic.png"
                  alt="Islamic Learning Resources and Quran study books"
                  className="w-full h-44 sm:h-48 object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E2145]/85 via-transparent to-transparent" />
                <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-xs text-white font-semibold bg-[#0E2145]/70 backdrop-blur-xs px-3 py-1.5 rounded-lg border border-white/10">
                  <span>Interactive Study Cards</span>
                  <span className="text-amber-300 font-bold">Kids Mode 🌟</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Categories Bar (Direct matches for Resources Sub-Menu) */}
        <div className="bg-white/95 backdrop-blur-xs rounded-2xl p-4 sm:p-5 border border-emerald-200 shadow-sm mb-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            {categories.map((cat) => {
              const count = getCategoryCount(cat.id);
              const isActive = selectedCat === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    setSelectedCat(cat.id);
                    if (cat.id !== 'all') {
                      onNavigate(`/resources/${cat.id}/`);
                    } else {
                      onNavigate('/resources/');
                    }
                  }}
                  className={`px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-[#0A9A63] text-white shadow-xs'
                      : 'bg-slate-100 hover:bg-emerald-50 text-slate-700'
                  }`}
                >
                  <span>{cat.label}</span>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-extrabold ${
                    isActive ? 'bg-white/25 text-white' : 'bg-slate-200 text-slate-600'
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search Input & Flip All Toggle */}
          <div className="flex items-center gap-2 w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Duas, Hadith, Salah..."
                className="w-full pl-9.5 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:bg-white focus:ring-2 focus:ring-[#0A9A63] outline-hidden text-slate-800"
              />
            </div>

            <button
              onClick={handleToggleAllCards}
              className="px-3.5 py-2 bg-emerald-50 hover:bg-emerald-100 text-[#086A47] border border-emerald-200 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shrink-0 shadow-2xs"
              title="Flip all cards between Arabic and English Meaning"
            >
              <RotateCw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{allFlipped ? 'Flip All to Arabic' : 'Flip All to Meaning'}</span>
              <span className="sm:hidden">{allFlipped ? 'Arabic' : 'Meaning'}</span>
            </button>
          </div>
        </div>

        {/* Kids Guidance Bar */}
        <div className="mb-6 px-4 py-2.5 bg-amber-50 border border-amber-200 rounded-xl flex items-center justify-between text-xs text-amber-900 font-medium">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-600 shrink-0" />
            <span>
              <strong>Tip for Kids:</strong> Tap any card or click <strong>"Tap to Flip Card 🔄"</strong> to reveal its simple English meaning, good deed tip, and secret lesson!
            </span>
          </div>
          <span className="text-[11px] font-bold text-amber-800 hidden md:block">
            Showing {filteredResources.length} Cards
          </span>
        </div>

        {/* 3D Interactive Flip Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-16">
          {filteredResources.map((item) => {
            const isFlipped = !!flippedCards[item.id];
            const theme = getCategoryTheme(item.category);

            return (
              <div 
                key={item.id} 
                className="relative w-full h-[470px] sm:h-[450px]"
                style={{ perspective: '1000px' }}
              >
                <div 
                  className="w-full h-full relative transition-transform duration-500 rounded-3xl"
                  style={{ 
                    transformStyle: 'preserve-3d', 
                    transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)' 
                  }}
                >
                  {/* ========================================= */}
                  {/* FRONT SIDE: Arabic, Transliteration, Audio */}
                  {/* ========================================= */}
                  <div 
                    className="absolute inset-0 w-full h-full bg-white rounded-3xl p-6 sm:p-7 border-2 border-emerald-100 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between select-none"
                    style={{ 
                      backfaceVisibility: 'hidden', 
                      WebkitBackfaceVisibility: 'hidden' 
                    }}
                  >
                    <div className="space-y-3.5 overflow-hidden">
                      {/* Top Action Bar */}
                      <div className="flex items-center justify-between">
                        <span className={`text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full border ${theme.badgeBg} flex items-center gap-1.5`}>
                          <span>{theme.tag}</span>
                        </span>

                        <div className="flex items-center gap-1.5">
                          {/* Listen Pronunciation */}
                          <button
                            type="button"
                            onClick={(e) => handleSpeakAudio(item, e)}
                            className={`p-2 rounded-xl transition-colors cursor-pointer ${
                              playingId === item.id
                                ? 'bg-[#0A9A63] text-white animate-pulse'
                                : 'text-slate-400 hover:text-emerald-700 hover:bg-emerald-50'
                            }`}
                            title={playingId === item.id ? 'Stop audio' : 'Listen to Arabic recitation'}
                          >
                            {playingId === item.id ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                          </button>

                          {/* Copy Text */}
                          <button
                            type="button"
                            onClick={(e) => copyToClipboard(item, e)}
                            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                            title="Copy to clipboard"
                          >
                            {copiedId === item.id ? (
                              <span className="inline-flex items-center gap-1 text-xs text-[#0A9A63] font-bold">
                                <Check className="w-4 h-4" /> Copied
                              </span>
                            ) : (
                              <Copy className="w-4 h-4" />
                            )}
                          </button>
                        </div>
                      </div>

                      {/* Card Title & Subtitle */}
                      <div>
                        <h3 className="font-serif-heading text-lg sm:text-xl font-extrabold text-[#0E2145] leading-snug">
                          {item.title}
                        </h3>
                        {item.subtitle && (
                          <p className="text-xs text-slate-500 font-medium line-clamp-1 mt-0.5">
                            {item.subtitle}
                          </p>
                        )}
                      </div>

                      {/* Arabic Text Display */}
                      {(item.arabicText || item.arabic) && (
                        <div className="p-4 sm:p-5 bg-gradient-to-br from-[#F8FCFA] to-[#EEF6FC] rounded-2xl border border-emerald-200/90 font-arabic text-xl sm:text-2xl text-right text-[#0E2145] leading-relaxed shadow-2xs max-h-36 overflow-y-auto">
                          {item.arabicText || item.arabic}
                        </div>
                      )}

                      {/* Transliteration for Kids */}
                      {item.transliteration && (
                        <div className="p-3 bg-emerald-50/70 rounded-xl border border-emerald-100">
                          <p className="text-[10px] font-extrabold text-[#086A47] uppercase tracking-wider mb-0.5">
                            Pronunciation / Transliteration:
                          </p>
                          <p className="text-xs font-semibold text-emerald-950 italic line-clamp-2">
                            {item.transliteration}
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Bottom Flip Trigger Action */}
                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-[11px] font-medium text-slate-400 truncate max-w-[140px] sm:max-w-[180px]">
                        Ref: {item.reference || 'Authentic Sunnah'}
                      </span>
                      
                      <button
                        type="button"
                        onClick={(e) => toggleCardFlip(item.id, e)}
                        className="px-4 py-2 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 text-xs font-extrabold rounded-xl shadow-xs transition-all flex items-center gap-1.5 cursor-pointer group"
                      >
                        <RotateCw className="w-3.5 h-3.5 group-hover:rotate-180 transition-transform duration-500 text-slate-900" />
                        <span>Flip for Meaning & Lesson 🌟</span>
                      </button>
                    </div>
                  </div>

                  {/* ========================================= */}
                  {/* BACK SIDE: Kid Meaning, Virtue & Good Deed */}
                  {/* ========================================= */}
                  <div 
                    className="absolute inset-0 w-full h-full bg-gradient-to-br from-[#F8FCFA] via-white to-[#EEF6FC] rounded-3xl p-6 sm:p-7 border-2 border-emerald-200 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between select-none"
                    style={{ 
                      backfaceVisibility: 'hidden', 
                      WebkitBackfaceVisibility: 'hidden',
                      transform: 'rotateY(180deg)'
                    }}
                  >
                    <div className="space-y-3 overflow-hidden">
                      {/* Top Header on Back */}
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-200 flex items-center gap-1">
                          <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                          <span>Kid's Lesson & Meaning</span>
                        </span>

                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={(e) => handleSpeakAudio(item, e)}
                            className="p-2 text-slate-400 hover:text-emerald-700 rounded-xl cursor-pointer"
                            title="Listen audio"
                          >
                            <Volume2 className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={(e) => copyToClipboard(item, e)}
                            className="p-2 text-slate-400 hover:text-slate-700 rounded-xl cursor-pointer"
                            title="Copy translation"
                          >
                            <Copy className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {/* English Meaning Section */}
                      {(item.translation || item.meaning) && (
                        <div className="p-3.5 bg-white rounded-2xl border border-emerald-100 shadow-2xs">
                          <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#086A47] block mb-1">
                            Easy Translation for Children:
                          </span>
                          <p className="text-xs sm:text-sm font-semibold text-slate-800 leading-relaxed">
                            "{item.translation || item.meaning}"
                          </p>
                        </div>
                      )}

                      {/* Kids Wisdom & Virtue Box */}
                      {item.virtueOrContext && (
                        <div className="p-3.5 bg-amber-50/80 rounded-2xl border border-amber-200 text-xs text-amber-950 leading-relaxed">
                          <span className="font-extrabold text-amber-900 flex items-center gap-1.5 mb-1 text-[11px]">
                            <Sparkles className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                            <span>Why Kids Practice This:</span>
                          </span>
                          <p className="text-xs font-medium text-amber-900/90 leading-relaxed line-clamp-3">
                            {item.virtueOrContext}
                          </p>
                        </div>
                      )}

                      {/* Sunnah Good Deed Challenge */}
                      <div className="p-3 bg-emerald-50/90 rounded-2xl border border-emerald-200 text-xs text-emerald-950">
                        <span className="font-extrabold text-[#086A47] flex items-center gap-1.5 mb-0.5 text-[11px]">
                          <Award className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span>Today's Good Deed Challenge:</span>
                        </span>
                        <p className="text-xs font-medium text-emerald-900 leading-relaxed">
                          Recite this 3 times today and teach it to a friend or family member for double reward!
                        </p>
                      </div>
                    </div>

                    {/* Bottom Flip Back Button */}
                    <div className="pt-3 border-t border-slate-200/80 flex items-center justify-between">
                      <span className="text-[11px] font-medium text-slate-500 truncate max-w-[130px] sm:max-w-[180px]">
                        Ref: {item.reference || 'Sahih Hadith'}
                      </span>

                      <button
                        type="button"
                        onClick={(e) => toggleCardFlip(item.id, e)}
                        className="px-4 py-2 bg-[#086A47] hover:bg-[#0A9A63] text-white text-xs font-extrabold rounded-xl shadow-xs transition-all flex items-center gap-1.5 cursor-pointer group"
                      >
                        <RotateCcw className="w-3.5 h-3.5 group-hover:-rotate-180 transition-transform duration-500" />
                        <span>Flip Back to Arabic ↩️</span>
                      </button>
                    </div>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

        {/* Free Trial CTA Banner */}
        <div className="rounded-3xl bg-gradient-to-br from-[#0E2145] via-[#086A47] to-[#0A9A63] text-white p-8 sm:p-10 shadow-xl text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-6 relative overflow-hidden border border-emerald-300/30">
          <div className="space-y-2 max-w-xl relative z-10">
            <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider px-3 py-1 bg-white/15 rounded-full text-emerald-200 border border-white/20">
              Personalized 1-on-1 Live Quran Classes
            </span>
            <h3 className="font-serif-heading text-2xl sm:text-3xl font-bold">
              Practice These Duas & Quran Lessons with Certified Tutors
            </h3>
            <p className="text-slate-200 text-xs sm:text-sm leading-relaxed">
              Join hundreds of happy families worldwide. Learn Noorani Qaida, Tajweed rules, Daily Duas, and Islamic Studies with gentle, certified male and female scholars.
            </p>
          </div>

          <button
            onClick={onOpenTrial}
            className="px-8 py-3.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs sm:text-sm rounded-full shrink-0 shadow-lg transition-all cursor-pointer relative z-10"
          >
            Book 3-Day Free Trial
          </button>
        </div>

      </div>
    </div>
  );
};
