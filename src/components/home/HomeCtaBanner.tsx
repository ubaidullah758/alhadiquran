import React from 'react';
import { ArrowRight, MessageSquare, Sparkles, CheckCircle2 } from 'lucide-react';

interface HomeCtaBannerProps {
  onOpenTrial: () => void;
}

export const HomeCtaBanner: React.FC<HomeCtaBannerProps> = ({ onOpenTrial }) => {
  return (
    <section className="relative py-16 sm:py-20 bg-gradient-to-br from-[#13284E] via-[#086A47] to-[#0A9A63] text-white overflow-hidden">
      
      {/* Decorative subtle stars / pattern */}
      <div className="absolute inset-0 opacity-10 bg-islamic-pattern pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-emerald-300 text-xs font-semibold uppercase tracking-wider backdrop-blur-xs border border-white/15">
          <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span>Experience the Difference</span>
        </div>

        {/* Approved CTA Heading */}
        <h2 className="font-serif-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
          Book a Free Trial Class
        </h2>

        {/* Approved CTA Supporting Text */}
        <p className="text-slate-200 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
          Start your Quran learning journey with a personalized trial class. Experience 1-on-1 certified mentorship with zero financial commitment.
        </p>

        {/* Value Points */}
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 pt-2 text-xs sm:text-sm font-medium text-emerald-100">
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-300" /> 100% Free 30-Min Session
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-300" /> No Credit Card Required
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-300" /> Male & Female Scholars
          </span>
        </div>

        {/* Action Buttons */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={onOpenTrial}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-white hover:bg-slate-100 text-[#086A47] font-bold text-sm sm:text-base rounded-full shadow-lg hover:shadow-xl transition-all"
          >
            <span>Book Free Trial</span>
            <ArrowRight className="w-4 h-4 text-[#0A9A63]" />
          </button>

          <a
            href="https://wa.me/923324875992?text=Assalamu%20Alaikum%2C%20I%20would%20like%20to%20book%20a%20free%20trial%20class%20with%20Al%20Hadi%20Quran%20Academy."
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-[#0A9A63]/50 hover:bg-[#0A9A63] text-white font-semibold text-sm sm:text-base rounded-full border border-white/30 backdrop-blur-xs transition-all"
          >
            <MessageSquare className="w-4 h-4 text-emerald-300" />
            <span>WhatsApp Us (0332 4875992)</span>
          </a>
        </div>

      </div>
    </section>
  );
};
