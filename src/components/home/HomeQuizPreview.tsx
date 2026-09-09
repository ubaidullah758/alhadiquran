import React from 'react';
import { QUIZ_CATEGORIES_DATA } from '../../data/quizData';
import { HelpCircle, CheckCircle, Award, ArrowRight, Play } from 'lucide-react';

interface HomeQuizPreviewProps {
  onNavigate: (path: string) => void;
  onStartQuiz: (categoryId: string) => void;
}

export const HomeQuizPreview: React.FC<HomeQuizPreviewProps> = ({
  onNavigate,
  onStartQuiz
}) => {
  return (
    <section className="py-16 sm:py-20 bg-gradient-to-b from-[#E7F6EE] via-[#E1EFFB] to-[#E9F6F1] border-b border-emerald-200/80 relative overflow-hidden">
      {/* Colorful ambient backdrop lights */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-200/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-blue-200/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-4">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/95 border border-emerald-300 text-[#086A47] text-xs font-extrabold uppercase tracking-wider mb-3 shadow-xs">
              <span>Interactive Assessment</span>
            </div>
            <h2 className="font-serif-heading text-3xl sm:text-4xl font-extrabold text-[#0E2145] tracking-tight">
              Test Your Islamic Knowledge
            </h2>
            <p className="mt-2 text-slate-700 text-sm sm:text-base font-medium">
              Take interactive, randomized multiple-choice quizzes across 7 core Islamic categories. Get instant scoring, explanations, and completion feedback!
            </p>
          </div>

          <button
            onClick={() => onNavigate('/quiz/')}
            className="inline-flex items-center gap-2 text-sm font-bold text-[#086A47] hover:text-[#065035] group shrink-0 bg-white/90 px-4 py-2 rounded-xl border border-emerald-300 shadow-xs cursor-pointer"
          >
            <span>View All 7 Quizzes</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-[#0A9A63]" />
          </button>
        </div>

        {/* 4 Selected Quizzes Grid Preview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {QUIZ_CATEGORIES_DATA.slice(0, 4).map((quiz) => (
            <div
              key={quiz.id}
              className="bg-white/95 hover:bg-white rounded-3xl p-6 border border-emerald-200/80 hover:border-emerald-400 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider px-3 py-1 bg-emerald-100 text-[#086A47] rounded-full border border-emerald-200">
                    {quiz.difficulty}
                  </span>
                  <span className="text-[11px] text-slate-500 font-bold">
                    {quiz.questions.length} Questions
                  </span>
                </div>

                <h3 className="font-serif-heading text-lg font-bold text-[#0E2145] mb-2">
                  {quiz.title}
                </h3>

                <p className="text-slate-700 text-xs leading-relaxed line-clamp-2 mb-4 font-medium">
                  {quiz.description}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <button
                  onClick={() => onStartQuiz(quiz.id)}
                  className="w-full py-2.5 px-3 bg-[#0A9A63] hover:bg-[#086A47] text-white text-xs font-bold rounded-xl transition-colors flex items-center justify-center gap-2 shadow-xs cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Start Quiz</span>
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );

};
