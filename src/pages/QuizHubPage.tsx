import React, { useState } from 'react';
import { QUIZ_CATEGORIES_DATA } from '../data/quizData';
import { QuizCategory, QuizQuestion } from '../types';
import { ArrowLeft, Play, CheckCircle2, XCircle, RotateCcw, Award, Star, Clock, Trophy, Sparkles, BookOpen, ChevronRight } from 'lucide-react';
import confetti from 'canvas-confetti';

interface QuizHubPageProps {
  initialCategoryId?: string;
  onNavigate: (path: string) => void;
  onOpenTrial: () => void;
}

export const QuizHubPage: React.FC<QuizHubPageProps> = ({
  initialCategoryId,
  onNavigate,
  onOpenTrial
}) => {
  const [activeCategory, setActiveCategory] = useState<QuizCategory | null>(
    initialCategoryId ? QUIZ_CATEGORIES_DATA.find(c => c.id === initialCategoryId) || null : null
  );

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [userAnswers, setUserAnswers] = useState<{ [qId: string]: number }>({});
  const [isQuizCompleted, setIsQuizCompleted] = useState(false);

  const startQuiz = (category: QuizCategory) => {
    setActiveCategory(category);
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setIsAnswerSubmitted(false);
    setScore(0);
    setUserAnswers({});
    setIsQuizCompleted(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectOption = (idx: number) => {
    if (isAnswerSubmitted) return;
    setSelectedOption(idx);
  };

  const handleSubmitAnswer = () => {
    if (selectedOption === null || !activeCategory) return;
    
    const currentQ = activeCategory.questions[currentQuestionIndex];
    const isCorrect = selectedOption === currentQ.correctIndex;
    
    setIsAnswerSubmitted(true);
    setUserAnswers(prev => ({ ...prev, [currentQ.id]: selectedOption }));

    if (isCorrect) {
      setScore(prev => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (!activeCategory) return;

    if (currentQuestionIndex < activeCategory.questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswerSubmitted(false);
    } else {
      setIsQuizCompleted(true);
      try {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (e) {}
    }
  };

  return (
    <div className="py-12 sm:py-16 bg-gradient-to-b from-[#E7F6EE] via-[#E2F0FC] to-[#ECF7F2] min-h-screen relative overflow-hidden">
      {/* Decorative Glows */}
      <div className="absolute top-10 left-10 w-96 h-96 bg-emerald-300/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-300/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* If Active Quiz is Running */}
        {activeCategory && !isQuizCompleted && (
          <div className="space-y-6">
            
            {/* Top Navigation */}
            <div className="flex items-center justify-between">
              <button
                onClick={() => setActiveCategory(null)}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0E2145] hover:text-[#0A9A63] bg-white/80 backdrop-blur-xs px-3.5 py-1.5 rounded-full border border-emerald-200 shadow-2xs transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Exit to All Quizzes</span>
              </button>

              <div className="flex items-center gap-3">
                <span className="text-xs font-bold px-3.5 py-1.5 bg-emerald-100/90 text-[#086A47] rounded-full border border-emerald-300 shadow-2xs">
                  Question {currentQuestionIndex + 1} of {activeCategory.questions.length}
                </span>
                <span className="text-xs font-extrabold text-[#0E2145] bg-white/80 px-3 py-1.5 rounded-full border border-slate-200 shadow-2xs">
                  Score: {score}
                </span>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-white/70 h-2.5 rounded-full overflow-hidden border border-emerald-200/80 p-0.5">
              <div
                className="bg-gradient-to-r from-emerald-500 to-[#086A47] h-full rounded-full transition-all duration-300"
                style={{ width: `${((currentQuestionIndex + 1) / activeCategory.questions.length) * 100}%` }}
              />
            </div>

            {/* Question Card */}
            {(() => {
              const currentQ = activeCategory.questions[currentQuestionIndex];
              return (
                <div className="bg-white/95 backdrop-blur-xs rounded-3xl p-6 sm:p-10 border border-emerald-200/90 shadow-md space-y-6">
                  
                  <div className="space-y-2">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-[#086A47] bg-emerald-100/80 px-3 py-1 rounded-md border border-emerald-200">
                      {activeCategory.title}
                    </span>
                    <h2 className="font-serif-heading text-xl sm:text-2xl font-extrabold text-[#0E2145] leading-snug pt-2">
                      {currentQ.question}
                    </h2>
                  </div>

                  {/* Options List */}
                  <div className="space-y-3">
                    {currentQ.options.map((opt, oIdx) => {
                      const isSelected = selectedOption === oIdx;
                      const isCorrect = currentQ.correctIndex === oIdx;

                      let btnStyle = 'bg-white border-slate-200 text-slate-800 hover:bg-emerald-50/50 hover:border-emerald-200';
                      if (isSelected && !isAnswerSubmitted) {
                        btnStyle = 'bg-emerald-50 border-[#0A9A63] text-[#0E2145] font-semibold ring-2 ring-emerald-300';
                      } else if (isAnswerSubmitted) {
                        if (isCorrect) {
                          btnStyle = 'bg-emerald-100/90 border-emerald-500 text-emerald-950 font-bold ring-2 ring-emerald-400';
                        } else if (isSelected && !isCorrect) {
                          btnStyle = 'bg-rose-50 border-rose-400 text-rose-950 font-semibold ring-1 ring-rose-300';
                        }
                      }

                      return (
                        <button
                          key={oIdx}
                          disabled={isAnswerSubmitted}
                          onClick={() => handleSelectOption(oIdx)}
                          className={`w-full text-left p-4 rounded-2xl border transition-all text-xs sm:text-sm flex items-center justify-between cursor-pointer ${btnStyle}`}
                        >
                          <div className="flex items-center gap-3">
                            <span className={`w-7 h-7 rounded-full border text-xs font-bold flex items-center justify-center shrink-0 ${
                              isAnswerSubmitted && isCorrect
                                ? 'bg-emerald-600 border-emerald-600 text-white'
                                : isAnswerSubmitted && isSelected && !isCorrect
                                ? 'bg-rose-500 border-rose-500 text-white'
                                : isSelected
                                ? 'bg-[#0A9A63] border-[#0A9A63] text-white'
                                : 'bg-slate-100 border-slate-300 text-slate-700'
                            }`}>
                              {String.fromCharCode(65 + oIdx)}
                            </span>
                            <span className="font-medium text-slate-900">{opt}</span>
                          </div>

                          {isAnswerSubmitted && isCorrect && (
                            <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-800 bg-emerald-200/80 px-2.5 py-1 rounded-full border border-emerald-300">
                              <CheckCircle2 className="w-4 h-4 text-[#086A47]" />
                              <span>Correct!</span>
                            </div>
                          )}
                          {isAnswerSubmitted && isSelected && !isCorrect && (
                            <div className="flex items-center gap-1.5 text-xs font-bold text-rose-800 bg-rose-200/80 px-2.5 py-1 rounded-full border border-rose-300">
                              <XCircle className="w-4 h-4 text-rose-600" />
                              <span>Incorrect</span>
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Explanation after submission */}
                  {isAnswerSubmitted && (
                    <div className="p-4 rounded-2xl bg-emerald-100/70 border border-emerald-300 text-xs sm:text-sm text-slate-900 space-y-1 shadow-2xs">
                      <p className="font-extrabold text-[#086A47] flex items-center gap-1.5">
                        <Sparkles className="w-4 h-4 text-[#D4AF37]" /> Authentic Reference & Explanation:
                      </p>
                      <p className="leading-relaxed font-normal text-slate-800">{currentQ.explanation}</p>
                    </div>
                  )}

                  {/* Footer Action Buttons */}
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
                    {!isAnswerSubmitted ? (
                      <button
                        disabled={selectedOption === null}
                        onClick={handleSubmitAnswer}
                        className="px-7 py-3 bg-[#0A9A63] hover:bg-[#086A47] text-white text-xs sm:text-sm font-bold rounded-xl disabled:opacity-40 transition-colors shadow-sm cursor-pointer"
                      >
                        Submit Answer
                      </button>
                    ) : (
                      <button
                        onClick={handleNextQuestion}
                        className="px-7 py-3 bg-[#0E2145] hover:bg-slate-800 text-white text-xs sm:text-sm font-bold rounded-xl transition-colors flex items-center gap-2 shadow-sm cursor-pointer"
                      >
                        <span>{currentQuestionIndex < activeCategory.questions.length - 1 ? 'Next Question' : 'View Results'}</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                </div>
              );
            })()}

          </div>
        )}

        {/* If Quiz is Completed */}
        {activeCategory && isQuizCompleted && (
          <div className="bg-white/95 backdrop-blur-xs rounded-3xl p-8 sm:p-12 border border-emerald-200/90 shadow-xl text-center space-y-6 max-w-2xl mx-auto">
            
            <div className="w-20 h-20 rounded-full bg-emerald-100 border-2 border-emerald-300 flex items-center justify-center mx-auto text-[#086A47] shadow-inner">
              <Trophy className="w-10 h-10 text-[#D4AF37]" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#086A47] bg-emerald-100/90 px-3 py-1 rounded-full border border-emerald-200">
                Quiz Completed
              </span>
              <h2 className="font-serif-heading text-3xl font-extrabold text-[#0E2145] pt-1">
                MashaAllah, Excellent Effort!
              </h2>
              <p className="text-slate-700 text-sm font-medium">
                You completed the <strong>{activeCategory.title}</strong>
              </p>
            </div>

            {/* Score Ring / Stats */}
            <div className="p-6 rounded-2xl bg-gradient-to-r from-[#F0F9F5] to-[#EEF6FC] border border-emerald-200 flex items-center justify-around">
              <div>
                <span className="text-xs text-slate-600 font-bold block">Score</span>
                <span className="text-3xl font-extrabold text-[#086A47]">{score} / {activeCategory.questions.length}</span>
              </div>
              <div className="h-10 w-px bg-slate-300" />
              <div>
                <span className="text-xs text-slate-600 font-bold block">Accuracy</span>
                <span className="text-3xl font-extrabold text-[#0E2145]">{Math.round((score / activeCategory.questions.length) * 100)}%</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                onClick={() => startQuiz(activeCategory)}
                className="w-full sm:w-auto px-6 py-3 bg-[#0A9A63] hover:bg-[#086A47] text-white text-xs sm:text-sm font-bold rounded-xl shadow-md transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Retake Quiz</span>
              </button>

              <button
                onClick={() => setActiveCategory(null)}
                className="w-full sm:w-auto px-6 py-3 bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 text-xs sm:text-sm font-bold rounded-xl transition-colors shadow-2xs cursor-pointer"
              >
                Try Another Category
              </button>
            </div>

            <div className="pt-4 border-t border-slate-100">
              <button
                onClick={onOpenTrial}
                className="text-xs font-bold text-[#086A47] hover:underline cursor-pointer"
              >
                Want to master Quran & Islamic Studies 1-on-1 with a scholar? Book a Free Trial →
              </button>
            </div>

          </div>
        )}

        {/* If Quiz Hub Directory (Category Cards) */}
        {!activeCategory && (
          <div className="space-y-12">
            
            {/* Page Header */}
            <div className="text-center max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/90 border border-emerald-300 text-[#086A47] text-xs font-extrabold uppercase tracking-wider mb-3 shadow-xs">
                <span>Interactive Assessment Hub</span>
              </div>
              <h1 className="font-serif-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0E2145] tracking-tight">
                Al Hadi Islamic Quiz Hub
              </h1>
              <p className="mt-3 text-slate-700 text-sm sm:text-base font-medium leading-relaxed">
                Test and strengthen your Islamic knowledge across 7 comprehensive categories. Get instant feedback with authentic references.
              </p>
            </div>

            {/* 7 Quiz Categories Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {QUIZ_CATEGORIES_DATA.map((quiz) => (
                <div
                  key={quiz.id}
                  className="bg-white/95 backdrop-blur-xs rounded-3xl p-7 border border-emerald-200/90 hover:border-emerald-400 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 bg-emerald-100 text-[#086A47] rounded-full border border-emerald-200">
                        {quiz.difficulty}
                      </span>
                      <span className="text-xs text-slate-500 font-bold">
                        {quiz.questions.length} Questions
                      </span>
                    </div>

                    <h3 className="font-serif-heading text-xl font-bold text-[#0E2145] mb-2">
                      {quiz.title}
                    </h3>

                    <p className="text-slate-700 text-xs sm:text-sm leading-relaxed line-clamp-3 mb-6">
                      {quiz.description}
                    </p>
                  </div>

                  <button
                    onClick={() => startQuiz(quiz)}
                    className="w-full py-3 bg-[#0A9A63] hover:bg-[#086A47] text-white text-xs sm:text-sm font-bold rounded-xl shadow-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Start {quiz.title}</span>
                  </button>
                </div>
              ))}
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
