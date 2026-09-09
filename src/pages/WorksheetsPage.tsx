import React, { useState } from 'react';
import { WORKSHEETS_DATA } from '../data/worksheetsData';
import { WorksheetItem } from '../types';
import { Printer, Eye, X, CheckCircle2, FileText, Sparkles, Search, Check, Star, BookOpen, PenTool, Award, Download, Volume2, RotateCw, ArrowLeft, ArrowRight, Trophy, Heart, RefreshCw } from 'lucide-react';
import { WorksheetIllustration } from '../components/worksheets/WorksheetIllustrations';
import { playAudioEffect } from '../utils/soundEffects';

interface WorksheetsPageProps {
  onNavigate: (path: string) => void;
  onOpenTrial: () => void;
}

export const WorksheetsPage: React.FC<WorksheetsPageProps> = ({
  onNavigate,
  onOpenTrial
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [previewWorksheet, setPreviewWorksheet] = useState<WorksheetItem | null>(null);
  
  // Flip card interactive state
  const [flippedCards, setFlippedCards] = useState<Record<string, boolean>>({});
  const [activeQuestionPerCard, setActiveQuestionPerCard] = useState<Record<string, number>>({});
  const [cardAnswers, setCardAnswers] = useState<Record<string, Record<number, string>>>({});
  const [cardFeedback, setCardFeedback] = useState<Record<string, Record<number, boolean>>>({});
  
  // Kids Star Counter
  const [earnedStars, setEarnedStars] = useState<number>(() => {
    const saved = localStorage.getItem('alhadi_kids_worksheet_stars');
    return saved ? parseInt(saved, 10) : 3;
  });

  const [modalAnswers, setModalAnswers] = useState<Record<number, string>>({});
  const [modalFeedback, setModalFeedback] = useState<Record<number, boolean>>({});

  const categories = [
    { id: 'all', label: 'All Worksheets 🌟' },
    { id: 'arabic-alphabet', label: 'Arabic Letters 🦁' },
    { id: 'noorani-qaida', label: 'Noorani Qaida 📖' },
    { id: 'salah', label: 'Salah Steps 🤲' },
    { id: 'duas', label: 'Daily Duas 🌙' },
    { id: 'pillars', label: '5 Pillars 🕌' },
    { id: 'ramadan', label: 'Ramadan Tracker 🏮' },
    { id: 'tajweed', label: 'Tajweed Rules 🎙️' },
    { id: 'manners', label: 'Islamic Manners 💚' },
    { id: 'quran', label: 'Names of Allah ✨' },
    { id: 'seerah', label: 'Seerah Timeline 📜' }
  ];

  const filteredWorksheets = WORKSHEETS_DATA.filter((item) => {
    if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.ageGroup.toLowerCase().includes(q) ||
        item.topic.toLowerCase().includes(q)
      );
    }
    return true;
  });

  // Flip Card handler
  const handleToggleFlip = (cardId: string) => {
    playAudioEffect('flip');
    setFlippedCards(prev => ({
      ...prev,
      [cardId]: !prev[cardId]
    }));
  };

  // Card interactive answer selection
  const handleSelectCardAnswer = (cardId: string, qIdx: number, selectedAnswer: string, correctAnswer?: string) => {
    setCardAnswers(prev => ({
      ...prev,
      [cardId]: {
        ...(prev[cardId] || {}),
        [qIdx]: selectedAnswer
      }
    }));

    if (correctAnswer) {
      const isCorrect = selectedAnswer.trim().toLowerCase() === correctAnswer.trim().toLowerCase();
      setCardFeedback(prev => ({
        ...prev,
        [cardId]: {
          ...(prev[cardId] || {}),
          [qIdx]: isCorrect
        }
      }));

      if (isCorrect) {
        playAudioEffect('win');
        setEarnedStars(prevStars => {
          const next = prevStars + 1;
          localStorage.setItem('alhadi_kids_worksheet_stars', next.toString());
          return next;
        });
      } else {
        playAudioEffect('click');
      }
    }
  };

  // Gentle audio recitation for kids
  const handlePronounce = (text: string) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    // detect if Arabic
    if (/[\u0600-\u06FF]/.test(text)) {
      utterance.lang = 'ar-SA';
      utterance.rate = 0.8;
    } else {
      utterance.lang = 'en-US';
      utterance.rate = 0.85;
    }
    window.speechSynthesis.speak(utterance);
  };

  // Modal handlers
  const handleOpenPreview = (item: WorksheetItem) => {
    setPreviewWorksheet(item);
    setModalAnswers({});
    setModalFeedback({});
  };

  const handleModalAnswerSelect = (qIdx: number, answer: string, correctAnswer?: string) => {
    setModalAnswers(prev => ({ ...prev, [qIdx]: answer }));
    if (correctAnswer) {
      const isCorrect = answer.trim().toLowerCase() === correctAnswer.trim().toLowerCase();
      setModalFeedback(prev => ({ ...prev, [qIdx]: isCorrect }));
      if (isCorrect) playAudioEffect('ding');
    }
  };

  const handlePrint = (item: WorksheetItem) => {
    setPreviewWorksheet(item);
    setTimeout(() => {
      window.print();
    }, 400);
  };

  return (
    <div className="py-12 sm:py-16 bg-gradient-to-b from-[#E7F6EE] via-[#DEEFFB] to-[#E9F6F1] min-h-screen relative overflow-hidden">
      {/* Decorative Background Glows */}
      <div className="absolute top-10 right-10 w-96 h-96 bg-emerald-300/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-blue-300/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header with Visual Card Banner in Kids Zone Style */}
        <div className="relative rounded-3xl bg-gradient-to-r from-[#0E2145] via-[#086A47] to-[#0A9A63] text-white p-7 sm:p-10 shadow-2xl mb-8 overflow-hidden border border-emerald-300/30">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 space-y-3.5">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 border border-white/25 text-emerald-100 text-xs font-extrabold uppercase tracking-wider shadow-xs backdrop-blur-xs">
                <Sparkles className="w-4 h-4 text-amber-300 animate-spin" />
                <span>Al Hadi Kids Islamic Learning Studio</span>
              </div>
              <h1 className="font-serif-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
                Interactive Kids Quran Worksheets
              </h1>
              <p className="text-emerald-50 text-sm sm:text-base font-medium leading-relaxed max-w-2xl">
                Flip each card to solve fun interactive challenges on-screen, or click print for high-resolution coloring and handwriting sheets!
              </p>
              
              {/* Kids Reward Counter Badge */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-amber-400 text-amber-950 font-black text-xs sm:text-sm shadow-lg border border-amber-300 animate-bounce">
                  <Star className="w-4 h-4 text-amber-950 fill-current" />
                  <span>My Stars: {earnedStars} Earned! ⭐</span>
                </div>
                <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-2xl bg-white/15 text-emerald-100 text-xs font-bold border border-white/20">
                  <RotateCw className="w-3.5 h-3.5 text-amber-300" />
                  <span>3D Interactive Flip Cards</span>
                </div>
              </div>
            </div>

            {/* Worksheets Header Graphic */}
            <div className="lg:col-span-4 relative">
              <div className="relative rounded-2xl overflow-hidden shadow-xl border-2 border-white/20 group">
                <img
                  src="/images/kids-worksheets.jpg"
                  alt="Children's Islamic worksheets, coloring pages, and educational activities"
                  className="w-full h-44 sm:h-48 object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E2145]/85 via-transparent to-transparent" />
                <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-xs text-white font-semibold bg-[#0E2145]/80 backdrop-blur-xs px-3 py-1.5 rounded-xl border border-white/10">
                  <span>Interactive & Printable</span>
                  <span className="text-amber-300 font-bold">100% Free</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Filter and Search Bar */}
        <div className="bg-white/95 backdrop-blur-xs rounded-3xl p-4 sm:p-5 border border-emerald-200 shadow-sm mb-10 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-[#0A9A63] text-white shadow-md scale-105'
                    : 'bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-[#086A47]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="relative w-full max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by letter, topic, or age group..."
              className="w-full pl-9.5 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:bg-white focus:ring-2 focus:ring-[#0A9A63] outline-hidden text-slate-800 placeholder:text-slate-400"
            />
          </div>
        </div>

        {/* Interactive Flip Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {filteredWorksheets.map((item) => {
            const isFlipped = !!flippedCards[item.id];
            const questions = item.contentPreview?.questions || [];
            const currentQIdx = activeQuestionPerCard[item.id] || 0;
            const currentQuestion = questions[currentQIdx] || questions[0];
            const currentFeedback = cardFeedback[item.id]?.[currentQIdx];
            const currentSelectedAnswer = cardAnswers[item.id]?.[currentQIdx];

            return (
              <div
                key={item.id}
                className="perspective-1000 min-h-[580px] w-full"
              >
                <div
                  className={`relative w-full h-full transition-transform duration-700 transform-style-3d ${
                    isFlipped ? 'rotate-y-180' : ''
                  }`}
                >
                  {/* FRONT OF CARD */}
                  <div className="absolute inset-0 w-full h-full backface-hidden bg-white rounded-3xl p-6 sm:p-7 border-2 border-slate-200/90 hover:border-emerald-300 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden group">
                    
                    <div>
                      {/* Colorful Islamic Vector Illustration Header */}
                      <WorksheetIllustration category={item.category} className="w-full h-32 mb-4" />

                      {/* Top Badges & Age Group */}
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 bg-emerald-50 text-[#086A47] rounded-full border border-emerald-100 flex items-center gap-1 shadow-2xs">
                          <Star className="w-3 h-3 text-[#D4AF37] fill-current" />
                          {item.ageGroup}
                        </span>
                        <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-md">
                          {item.pagesCount || `${item.totalPages} Pages`}
                        </span>
                      </div>

                      {/* Card Title */}
                      <h3 className="font-serif-heading text-lg sm:text-xl font-bold text-[#0E2145] mb-2 leading-snug">
                        {item.title}
                      </h3>

                      {/* Child-friendly Description */}
                      <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-4">
                        {item.description}
                      </p>

                      {/* Learning Highlights */}
                      {item.highlights && (
                        <div className="flex flex-wrap gap-1.5 mb-4">
                          {item.highlights.map((hl, hIdx) => (
                            <span
                              key={hIdx}
                              className="text-[10px] font-bold bg-slate-50 text-slate-700 px-2.5 py-1 rounded-md border border-slate-200/80"
                            >
                              ✓ {hl}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Flip Prompt Badge */}
                      <button
                        type="button"
                        onClick={() => handleToggleFlip(item.id)}
                        className="w-full py-2.5 px-3 bg-gradient-to-r from-amber-50 to-emerald-50 hover:from-amber-100 hover:to-emerald-100 border border-amber-300/80 rounded-2xl flex items-center justify-between text-xs font-bold text-[#086A47] transition-all shadow-2xs cursor-pointer group/flip"
                      >
                        <span className="flex items-center gap-1.5">
                          <RotateCw className="w-3.5 h-3.5 text-amber-500 group-hover/flip:rotate-180 transition-transform duration-500" />
                          <span>Interactive Challenge on Back</span>
                        </span>
                        <span className="text-[11px] font-black text-amber-700 bg-amber-200/80 px-2 py-0.5 rounded-full">
                          FLIP CARD 🔄
                        </span>
                      </button>
                    </div>

                    {/* Action Buttons */}
                    <div className="pt-4 border-t border-slate-100 flex items-center gap-2.5 mt-3">
                      <button
                        type="button"
                        onClick={() => handleToggleFlip(item.id)}
                        className="flex-1 py-2.5 bg-[#0A9A63] hover:bg-[#086A47] text-white font-bold text-xs sm:text-sm rounded-xl transition-all flex items-center justify-center gap-1.5 shadow-sm cursor-pointer"
                      >
                        <RotateCw className="w-4 h-4" />
                        <span>Flip & Solve</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handlePrint(item)}
                        className="p-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl transition-colors cursor-pointer"
                        title="Print Physical Worksheet"
                      >
                        <Printer className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleOpenPreview(item)}
                        className="p-2.5 bg-emerald-50 hover:bg-emerald-100 text-[#086A47] rounded-xl transition-colors cursor-pointer"
                        title="Full Screen Preview"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </div>

                  </div>

                  {/* BACK OF CARD (INTERACTIVE SOLVER) */}
                  <div className="absolute inset-0 w-full h-full backface-hidden rotate-y-180 bg-gradient-to-br from-[#F8FDFB] via-[#F0F9F5] to-[#EBF6FC] rounded-3xl p-6 border-2 border-emerald-400 shadow-2xl flex flex-col justify-between overflow-y-auto">
                    
                    <div>
                      {/* Back Header */}
                      <div className="flex items-center justify-between pb-3 border-b border-emerald-200 mb-4">
                        <div className="flex items-center gap-2">
                          <span className="p-1.5 rounded-xl bg-amber-400 text-amber-950 font-bold text-xs shadow-xs">
                            🌟 Kids Mode
                          </span>
                          <span className="text-xs font-bold text-[#086A47]">
                            Question {currentQIdx + 1} of {questions.length}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleToggleFlip(item.id)}
                          className="px-3 py-1 bg-white hover:bg-slate-100 text-[#0E2145] text-xs font-bold rounded-xl border border-slate-200 shadow-2xs flex items-center gap-1 cursor-pointer transition-colors"
                        >
                          <RotateCw className="w-3 h-3 text-[#0A9A63]" />
                          <span>Flip Front</span>
                        </button>
                      </div>

                      {/* Interactive Question Card */}
                      {currentQuestion && (
                        <div className="space-y-4">
                          <div className="bg-white rounded-2xl p-4 border border-emerald-200/90 shadow-2xs space-y-2">
                            <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md bg-emerald-100 text-[#086A47]">
                              {currentQuestion.type}
                            </span>
                            
                            <p className="text-sm font-bold text-[#0E2145] leading-snug">
                              {currentQuestion.prompt}
                            </p>

                            {/* Arabic Focus Highlight with Audio Speaker */}
                            {currentQuestion.arabicText && (
                              <div className="py-2.5 px-3 bg-emerald-50/70 rounded-xl border border-emerald-200 flex items-center justify-between">
                                <p className="font-arabic text-2xl font-bold text-[#086A47] text-right flex-1">
                                  {currentQuestion.arabicText}
                                </p>
                                <button
                                  type="button"
                                  onClick={() => handlePronounce(currentQuestion.arabicText!)}
                                  className="ml-3 p-2 rounded-xl bg-white hover:bg-emerald-100 text-[#086A47] shadow-2xs border border-emerald-200 cursor-pointer"
                                  title="Listen pronunciation"
                                >
                                  <Volume2 className="w-4 h-4" />
                                </button>
                              </div>
                            )}

                            {currentQuestion.transliteration && (
                              <p className="text-xs text-slate-500 font-medium italic">
                                Transliteration: {currentQuestion.transliteration}
                              </p>
                            )}
                          </div>

                          {/* Options Grid */}
                          {currentQuestion.options && currentQuestion.options.length > 0 && (
                            <div className="space-y-2">
                              <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                                Select Your Answer:
                              </p>
                              <div className="grid grid-cols-1 gap-2">
                                {currentQuestion.options.map((option, optIdx) => {
                                  const isSelected = currentSelectedAnswer === option;
                                  const isCorrect = currentFeedback === true && isSelected;
                                  const isWrong = currentFeedback === false && isSelected;

                                  return (
                                    <button
                                      key={optIdx}
                                      type="button"
                                      onClick={() => handleSelectCardAnswer(item.id, currentQIdx, option, currentQuestion.answer)}
                                      className={`p-3 rounded-2xl text-xs sm:text-sm font-bold text-left transition-all border cursor-pointer flex items-center justify-between ${
                                        isCorrect
                                          ? 'bg-emerald-500 border-emerald-600 text-white shadow-md animate-bounce'
                                          : isWrong
                                          ? 'bg-amber-100 border-amber-400 text-amber-900'
                                          : isSelected
                                          ? 'bg-emerald-100 border-emerald-400 text-[#086A47]'
                                          : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-700'
                                      }`}
                                    >
                                      <span>{String.fromCharCode(65 + optIdx)}. {option}</span>
                                      {isCorrect && <Check className="w-4 h-4 text-white" />}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          )}

                          {/* Tracing Activity Guide */}
                          {currentQuestion.type === 'trace' && (
                            <div className="p-4 bg-white rounded-2xl border-2 border-dashed border-emerald-300 text-center space-y-2">
                              <p className="text-xs font-bold text-[#086A47]">
                                Trace Letter Stroke:
                              </p>
                              <div className="font-arabic text-6xl text-slate-300 select-none py-2 hover:text-[#0A9A63] transition-colors cursor-pointer"
                                onClick={() => {
                                  playAudioEffect('win');
                                  handlePronounce(currentQuestion.arabicText || 'Alif');
                                }}
                                title="Click to hear letter sound"
                              >
                                {currentQuestion.arabicText || 'ا'}
                              </div>
                              <p className="text-[11px] text-slate-500 font-medium">
                                Click letter to hear pronunciation & stroke guide!
                              </p>
                            </div>
                          )}

                          {/* Instant Feedback Notice */}
                          {currentFeedback !== undefined && (
                            <div className={`p-3 rounded-2xl text-xs font-bold text-center border ${
                              currentFeedback
                                ? 'bg-emerald-100 border-emerald-300 text-emerald-800'
                                : 'bg-amber-100 border-amber-300 text-amber-800'
                            }`}>
                              {currentFeedback ? (
                                <span>🎉 Masha'Allah! Correct answer! +1 Star ⭐</span>
                              ) : (
                                <span>Almost! Give it another try young learner! 💪</span>
                              )}
                            </div>
                          )}

                        </div>
                      )}
                    </div>

                    {/* Back Navigation Bar */}
                    <div className="pt-4 border-t border-emerald-200 mt-4 space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        {questions.length > 1 ? (
                          <>
                            <button
                              type="button"
                              disabled={currentQIdx === 0}
                              onClick={() => {
                                playAudioEffect('click');
                                setActiveQuestionPerCard(prev => ({
                                  ...prev,
                                  [item.id]: Math.max(0, currentQIdx - 1)
                                }));
                              }}
                              className="px-3 py-2 bg-white text-slate-700 text-xs font-bold rounded-xl border border-slate-200 disabled:opacity-40 cursor-pointer"
                            >
                              ⬅️ Previous
                            </button>
                            <span className="text-[11px] font-bold text-slate-500">
                              {currentQIdx + 1} / {questions.length}
                            </span>
                            <button
                              type="button"
                              disabled={currentQIdx >= questions.length - 1}
                              onClick={() => {
                                playAudioEffect('click');
                                setActiveQuestionPerCard(prev => ({
                                  ...prev,
                                  [item.id]: Math.min(questions.length - 1, currentQIdx + 1)
                                }));
                              }}
                              className="px-3 py-2 bg-[#0A9A63] text-white text-xs font-bold rounded-xl disabled:opacity-40 cursor-pointer"
                            >
                              Next ➡️
                            </button>
                          </>
                        ) : (
                          <div className="text-center text-xs font-bold text-emerald-700 w-full">
                            ✨ Practice Sheet Complete
                          </div>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handlePrint(item)}
                          className="flex-1 py-2.5 bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs rounded-xl border border-slate-200 flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <Printer className="w-3.5 h-3.5" />
                          <span>Print PDF</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleToggleFlip(item.id)}
                          className="flex-1 py-2.5 bg-[#086A47] hover:bg-[#065035] text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <RotateCw className="w-3.5 h-3.5" />
                          <span>Flip Front</span>
                        </button>
                      </div>
                    </div>

                  </div>

                </div>
              </div>
            );
          })}
        </div>

        {/* Free Trial Class Banner */}
        <div className="rounded-3xl bg-white p-8 border border-emerald-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl text-center sm:text-left">
            <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 text-[#086A47] text-xs font-bold uppercase">
              <span>Live 1-on-1 Guidance</span>
            </div>
            <h3 className="font-serif-heading text-2xl font-bold text-[#0E2145]">
              Want a Certified Teacher to Review Your Child's Worksheets?
            </h3>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              In our 1-on-1 virtual classrooms, students solve these worksheets live with teacher guidance, immediate Tajweed corrections, and personalized encouragement.
            </p>
          </div>

          <button
            onClick={onOpenTrial}
            className="px-7 py-3.5 bg-[#0A9A63] hover:bg-[#086A47] text-white font-bold text-xs sm:text-sm rounded-full shrink-0 shadow-md transition-all cursor-pointer"
          >
            Book Free Trial Class
          </button>
        </div>

      </div>

      {/* Interactive Printable Preview & Full Solver Modal */}
      {previewWorksheet && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[92vh] flex flex-col border border-slate-200 shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            
            {/* Modal Header */}
            <div className="p-6 sm:p-7 border-b border-slate-200 flex items-center justify-between bg-gradient-to-r from-emerald-50/60 to-white">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#086A47] bg-emerald-100 px-2.5 py-0.5 rounded-md">
                    {previewWorksheet.ageGroup}
                  </span>
                  <span className="text-xs text-slate-500 font-bold">
                    {previewWorksheet.topic}
                  </span>
                </div>
                <h3 className="font-serif-heading text-2xl font-bold text-[#0E2145] mt-1">
                  {previewWorksheet.title}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handlePrint(previewWorksheet)}
                  className="px-4 py-2 bg-[#0A9A63] hover:bg-[#086A47] text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-xs cursor-pointer"
                  title="Print this worksheet"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print Activity</span>
                </button>
                <button
                  onClick={() => setPreviewWorksheet(null)}
                  className="p-2 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-slate-700 cursor-pointer"
                  aria-label="Close Preview"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Modal Printable Body */}
            <div className="p-6 sm:p-8 overflow-y-auto space-y-6 flex-1 bg-[#FAFCFF]">
              
              {/* Printable Simulation Canvas Header */}
              <div className="border-2 border-emerald-200 rounded-2xl p-6 sm:p-8 bg-white shadow-2xs space-y-6 printable-card">
                
                {/* Academy Header for Print */}
                <div className="text-center space-y-1 pb-4 border-b-2 border-emerald-100">
                  <p className="font-arabic text-xl text-[#086A47] font-bold">
                    بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ
                  </p>
                  <h4 className="font-serif-heading text-2xl font-bold text-[#0E2145] tracking-tight">
                    AL HADI QURAN ACADEMY
                  </h4>
                  <p className="text-xs font-bold text-[#0A9A63] uppercase tracking-wider">
                    Official Student Worksheet Pack • {previewWorksheet.title}
                  </p>
                </div>

                {/* Student Info Bar */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-700 bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                  <div>
                    <span className="font-bold">Student Name:</span> ___________________
                  </div>
                  <div>
                    <span className="font-bold">Date:</span> ___________________
                  </div>
                  <div>
                    <span className="font-bold">Teacher Grade:</span> ⭐ ⭐ ⭐ ⭐ ⭐
                  </div>
                </div>

                {/* Instructions Box */}
                {previewWorksheet.contentPreview?.instructions && (
                  <div className="p-4 bg-emerald-50/70 rounded-xl border border-emerald-200">
                    <p className="text-xs font-bold text-[#086A47] mb-1">
                      📝 Instructions for Student:
                    </p>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                      {previewWorksheet.contentPreview.instructions}
                    </p>
                  </div>
                )}

                {/* Arabic Focus Highlight */}
                {previewWorksheet.previewArabic && (
                  <div className="py-4 text-center bg-slate-50 rounded-2xl border border-slate-200">
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">
                      Key Quranic Text / Focus Letters
                    </p>
                    <p className="font-arabic text-3xl sm:text-4xl text-[#0E2145] font-bold py-1">
                      {previewWorksheet.previewArabic}
                    </p>
                  </div>
                )}

                {/* Actual Exercises List */}
                <div className="space-y-4 pt-2">
                  <h5 className="text-sm font-extrabold text-[#0E2145] uppercase tracking-wider flex items-center gap-1.5">
                    <PenTool className="w-4 h-4 text-[#0A9A63]" />
                    <span>Exercises & Practice Questions:</span>
                  </h5>

                  {previewWorksheet.contentPreview?.questions.map((q, qIdx) => (
                    <div
                      key={qIdx}
                      className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-3"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="space-y-1">
                          <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md bg-slate-100 text-slate-700">
                            Question {qIdx + 1} • {q.type}
                          </span>
                          <p className="text-xs sm:text-sm font-bold text-[#0E2145]">
                            {q.prompt}
                          </p>
                          {q.arabicText && (
                            <p className="font-arabic text-2xl text-[#086A47] font-bold py-1">
                              {q.arabicText}
                            </p>
                          )}
                          {q.transliteration && (
                            <p className="text-xs text-slate-500 italic">
                              Phonetic: {q.transliteration}
                            </p>
                          )}
                        </div>

                        {modalFeedback[qIdx] !== undefined && (
                          <div>
                            {modalFeedback[qIdx] ? (
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-emerald-100 text-emerald-800 rounded-full text-xs font-bold">
                                <Check className="w-3.5 h-3.5 text-[#0A9A63]" /> Correct!
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-amber-100 text-amber-800 rounded-full text-xs font-bold">
                                Try again!
                              </span>
                            )}
                          </div>
                        )}
                      </div>

                      {/* Interactive Tracing Prompt */}
                      {q.type === 'trace' && (
                        <div className="p-3 bg-slate-50 rounded-xl border border-dashed border-emerald-300 text-center">
                          <p className="text-xs text-slate-600 font-semibold mb-2">
                            Interactive Tracing Guide: Use finger/mouse or print to write!
                          </p>
                          <div className="font-arabic text-5xl text-slate-300 select-none tracking-widest">
                            {q.arabicText}
                          </div>
                        </div>
                      )}

                      {/* Interactive Multiple Choice Options */}
                      {q.options && q.options.length > 0 && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                          {q.options.map((opt, oIdx) => {
                            const isSelected = modalAnswers[qIdx] === opt;
                            return (
                              <button
                                key={oIdx}
                                onClick={() => handleModalAnswerSelect(qIdx, opt, q.answer)}
                                className={`p-2.5 rounded-xl text-xs font-bold text-left transition-all border cursor-pointer ${
                                  isSelected
                                    ? 'bg-emerald-100 border-[#0A9A63] text-[#086A47]'
                                    : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700'
                                }`}
                              >
                                {String.fromCharCode(65 + oIdx)}. {opt}
                              </button>
                            );
                          })}
                        </div>
                      )}

                      {/* Interactive Fill In The Blank */}
                      {q.type === 'fill-blank' && (
                        <div className="flex items-center gap-2 pt-1">
                          <input
                            type="text"
                            placeholder="Type your answer here..."
                            value={modalAnswers[qIdx] || ''}
                            onChange={(e) => handleModalAnswerSelect(qIdx, e.target.value, q.answer)}
                            className="flex-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:ring-2 focus:ring-[#0A9A63] outline-hidden text-slate-800"
                          />
                          {q.answer && modalAnswers[qIdx] && (
                            <button
                              onClick={() => handleModalAnswerSelect(qIdx, modalAnswers[qIdx], q.answer)}
                              className="px-3.5 py-2 bg-[#0A9A63] hover:bg-[#086A47] text-white text-xs font-bold rounded-xl"
                            >
                              Check
                            </button>
                          )}
                        </div>
                      )}

                    </div>
                  ))}
                </div>

                {/* Teacher / Parent Signature Box for Print */}
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-200 text-xs text-slate-600">
                  <div className="p-3 border border-dashed border-slate-300 rounded-xl text-center">
                    ✍️ Parent / Guardian Signature: __________________
                  </div>
                  <div className="p-3 border border-dashed border-slate-300 rounded-xl text-center">
                    ⭐ Certified Tutor Feedback & Stamps
                  </div>
                </div>

                {/* Footer Notes */}
                <div className="text-center text-[10px] text-slate-400 pt-2">
                  Al Hadi Quran Academy • F-6/4 Blue Area Islamabad • Dedicated Online Quran Sanctuary
                </div>

              </div>

            </div>

            {/* Modal Bottom Controls */}
            <div className="p-4 sm:p-5 border-t border-slate-200 bg-white flex items-center justify-between">
              <button
                onClick={() => setPreviewWorksheet(null)}
                className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-colors cursor-pointer"
              >
                Close Window
              </button>

              <div className="flex items-center gap-3">
                <button
                  onClick={onOpenTrial}
                  className="hidden sm:inline-block px-4 py-2.5 bg-emerald-50 hover:bg-emerald-100 text-[#086A47] text-xs font-bold rounded-xl border border-emerald-200 cursor-pointer"
                >
                  Book 1-on-1 Lesson
                </button>
                <button
                  onClick={() => handlePrint(previewWorksheet)}
                  className="px-6 py-2.5 bg-[#0A9A63] hover:bg-[#086A47] text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-xs cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print Worksheet (PDF)</span>
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

