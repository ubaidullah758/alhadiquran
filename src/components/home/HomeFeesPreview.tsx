import React, { useState } from 'react';
import { FEE_PLANS_DATA, SCHEDULE_PRICING_TIERS, CURRENCY_OPTIONS } from '../../data/feesData';
import { Check, MessageSquare, ArrowRight, Shield, Sparkles, Users, Clock } from 'lucide-react';

interface HomeFeesPreviewProps {
  onNavigate: (path: string) => void;
  onOpenTrial: () => void;
}

export const HomeFeesPreview: React.FC<HomeFeesPreviewProps> = ({
  onNavigate,
  onOpenTrial
}) => {
  const [selectedCurrency, setSelectedCurrency] = useState('USD');
  const currencyObj = CURRENCY_OPTIONS.find((c) => c.code === selectedCurrency) || CURRENCY_OPTIONS[0];

  return (
    <section className="py-16 sm:py-20 bg-gradient-to-b from-[#E7F6ED] via-[#DCF2E4] to-[#E5F5EB] border-b border-emerald-200/90 relative overflow-hidden">
      <div className="absolute inset-0 bg-islamic-pattern opacity-30 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/95 border border-emerald-300 text-[#086A47] text-xs font-bold uppercase tracking-wider mb-3 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#0A9A63]" />
            <span>Transparent & Flexible Tuition</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0E2145] tracking-tight font-sans">
            Clear, Affordable 1-on-1 Fee Structure
          </h2>
          <p className="mt-3 text-slate-700 text-sm sm:text-base leading-relaxed font-medium">
            No registration fees • No long-term contracts • Pay monthly with easy local payment methods.
          </p>

          {/* Currency Switcher Pill Bar */}
          <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-1.5 p-1.5 bg-white/95 rounded-2xl border border-emerald-200 shadow-sm">
            <span className="text-xs font-bold text-slate-500 px-2">Currency:</span>
            {CURRENCY_OPTIONS.map((cur) => (
              <button
                key={cur.code}
                onClick={() => setSelectedCurrency(cur.code)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                  selectedCurrency === cur.code
                    ? 'bg-[#0A9A63] text-white shadow-xs'
                    : 'text-slate-700 hover:bg-emerald-50'
                }`}
              >
                <span>{cur.flag}</span>
                <span>{cur.code}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Schedule Tiers Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12 items-stretch">
          {SCHEDULE_PRICING_TIERS.slice(0, 4).map((tier) => {
            const price = tier.prices[selectedCurrency] || tier.prices.USD;
            return (
              <div
                key={tier.id}
                className={`relative bg-white rounded-3xl p-6 flex flex-col justify-between transition-all duration-300 ${
                  tier.popular
                    ? 'border-2 border-[#0A9A63] shadow-xl shadow-emerald-900/10 ring-4 ring-emerald-100'
                    : 'border border-emerald-100 shadow-sm hover:shadow-md'
                }`}
              >
                {tier.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#0A9A63] text-white text-[11px] font-bold uppercase tracking-wider px-3.5 py-0.5 rounded-full shadow-xs">
                    MOST POPULAR
                  </div>
                )}

                <div>
                  <h3 className="font-serif-heading text-xl font-bold text-[#0E2145] mb-1">
                    {tier.name}
                  </h3>
                  <p className="text-[11px] text-slate-500 font-semibold mb-4">
                    {tier.classesPerMonth} Classes/Month • {tier.durationMinutes} Mins Each
                  </p>

                  {/* Price Box */}
                  <div className="py-3 px-4 rounded-2xl bg-gradient-to-r from-[#F0F8F5] to-[#EEF6FC] border border-emerald-200/80 mb-5">
                    <div className="flex items-baseline gap-1">
                      <span className="text-2xl sm:text-3xl font-extrabold text-[#0E2145]">
                        {currencyObj.symbol}{price.toLocaleString()}
                      </span>
                      <span className="text-xs font-semibold text-slate-500">/ month</span>
                    </div>
                    <span className="text-[11px] text-[#086A47] font-semibold block mt-0.5">
                      ≈ {currencyObj.symbol}{(price / tier.classesPerMonth).toFixed(1)} per live class
                    </span>
                  </div>

                  {/* Feature Checklist */}
                  <div className="space-y-2.5 mb-6 text-xs text-slate-600">
                    {tier.features.slice(0, 4).map((f, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[#0A9A63] shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-2 pt-4 border-t border-slate-100">
                  <button
                    onClick={onOpenTrial}
                    className={`w-full py-2.5 rounded-xl font-bold text-xs transition-all shadow-xs cursor-pointer ${
                      tier.popular
                        ? 'bg-[#0A9A63] hover:bg-[#086A47] text-white shadow-emerald-900/10'
                        : 'bg-[#13284E] hover:bg-slate-800 text-white'
                    }`}
                  >
                    Select & Book Free Trial
                  </button>
                  <a
                    href={`https://wa.me/923324875992?text=Assalamu%20Alaikum%2C%20I%20am%20interested%20in%20the%20${encodeURIComponent(tier.name)}%20plan%20(${tier.classesPerMonth}%20classes%2Fmo).`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2 text-slate-600 hover:text-[#086A47] text-[11px] font-semibold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>WhatsApp Inquiry</span>
                  </a>
                </div>

              </div>
            );
          })}
        </div>

        {/* Multi-Student & Trust Guarantees */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-emerald-200 shadow-sm grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-[#0A9A63] flex items-center justify-center shrink-0">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-[#0E2145]">10% to 15% Sibling Discount</h4>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">Save on family tuition when enrolling 2 or more children together.</p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-blue-100 text-[#176BC4] flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-[#0E2145]">Makeup Class Policy</h4>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">Never miss a lesson! Reschedule classes anytime with prior notice.</p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-[#0E2145]">100% Satisfaction Guarantee</h4>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">Switch teachers anytime or cancel without penalty. No lock-in contracts.</p>
            </div>
          </div>
        </div>

        {/* View Full Fees Page CTA */}
        <div className="text-center">
          <button
            onClick={() => onNavigate('/fees/')}
            className="inline-flex items-center gap-2 text-sm font-bold text-[#086A47] hover:text-[#064e3b] bg-white px-6 py-3 rounded-xl border border-emerald-300 shadow-xs hover:shadow-md transition-all group cursor-pointer"
          >
            <span>View Full Schedule, Weekend Options & Payment FAQ</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

      </div>
    </section>
  );
};

