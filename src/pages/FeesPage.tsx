import React, { useState } from 'react';
import { FEE_PLANS_DATA, SCHEDULE_PRICING_TIERS, CURRENCY_OPTIONS } from '../data/feesData';
import { useCms } from '../context/CmsContext';
import { Check, MessageSquare, Shield, HelpCircle, ChevronDown, Sparkles, Users, Clock, CreditCard, ArrowRight } from 'lucide-react';

interface FeesPageProps {
  onNavigate: (path: string) => void;
  onOpenTrial: () => void;
}

export const FeesPage: React.FC<FeesPageProps> = ({ onNavigate, onOpenTrial }) => {
  const { pageTextSettings } = useCms();
  const [selectedCurrency, setSelectedCurrency] = useState('USD');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const currencyObj = CURRENCY_OPTIONS.find((c) => c.code === selectedCurrency) || CURRENCY_OPTIONS[0];

  const feeFaqs = [
    {
      question: 'How do I pay tuition fees?',
      answer: 'Tuition fees are billed monthly via convenient online payment methods: Bank Transfer, Credit/Debit Card (Stripe), PayPal, Remitly, Wise, or local currency wire transfer depending on your country.'
    },
    {
      question: 'Is there any registration fee or long-term contract?',
      answer: 'No! There are zero registration fees and zero long-term commitments. You pay on a month-to-month basis and can pause, reschedule, or cancel at any time.'
    },
    {
      question: 'Do you offer sibling or family discounts?',
      answer: 'Yes! We offer a 10% to 15% family discount when 2 or more children or family members enroll together.'
    },
    {
      question: 'What happens if we miss a class due to illness or travel?',
      answer: 'We provide makeup classes! Simply notify your tutor or support coordinator in advance on WhatsApp, and your session will be rescheduled at your convenience.'
    },
    {
      question: 'Can we change our teacher if needed?',
      answer: 'Yes, 100% satisfaction is guaranteed. If you or your child wish to switch tutors or require a female scholar, we facilitate seamless tutor replacement at no extra cost.'
    }
  ];

  return (
    <div className="py-12 sm:py-16 bg-gradient-to-b from-[#EBF5F0] via-[#E7F2FC] to-[#EEF7F4] min-h-screen relative overflow-hidden">
      {/* Decorative Glow Orbs */}
      <div className="absolute top-10 right-10 w-96 h-96 bg-emerald-300/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-blue-300/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/95 border border-emerald-300 text-[#086A47] text-xs font-bold uppercase tracking-wider mb-3 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#0A9A63]" />
            <span>{pageTextSettings?.fee?.badge || 'Affordable & Transparent Tuition'}</span>
          </div>
          <h1 className="font-serif-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0E2145] tracking-tight">
            {pageTextSettings?.fee?.title || 'Online Quran Fee Structure'}
          </h1>
          <p className="mt-3 text-slate-700 text-sm sm:text-base leading-relaxed font-medium">
            {pageTextSettings?.fee?.subtitle || 'High quality 1-on-1 certified Quran education designed to be affordable for every family worldwide. Start with a 3-Day Free Trial!'}
          </p>

          {/* Currency Switcher Pill Bar */}
          <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-1.5 p-1.5 bg-white/95 rounded-2xl border border-emerald-200 shadow-sm">
            <span className="w-full sm:w-auto text-center text-xs font-bold text-slate-500 px-2">Select Currency:</span>
            {CURRENCY_OPTIONS.map((cur) => (
              <button
                key={cur.code}
                onClick={() => setSelectedCurrency(cur.code)}
                className={`px-3 py-2.5 min-h-[40px] rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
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

        {/* Section 1: Schedule-Based Pricing Tiers */}
        <div className="mb-14">
          <div className="text-center mb-8">
            <h2 className="font-serif-heading text-2xl sm:text-3xl font-bold text-[#0E2145]">
              Flexible Weekly Class Plans
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Choose how many days per week your student learns. 30 to 45-minute live one-on-one sessions.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 items-stretch">
            {SCHEDULE_PRICING_TIERS.map((tier) => {
              const price = tier.prices[selectedCurrency] || tier.prices.USD;
              return (
                <div
                  key={tier.id}
                  className={`relative bg-white rounded-3xl p-5 sm:p-6 flex flex-col justify-between transition-all duration-300 ${
                    tier.popular
                      ? 'border-2 border-[#0A9A63] shadow-xl ring-4 ring-emerald-100'
                      : 'border border-emerald-200/80 shadow-sm hover:shadow-md'
                  }`}
                >
                  {tier.popular && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#0A9A63] text-white text-[10px] font-bold uppercase tracking-wider px-3 py-0.5 rounded-full shadow-xs">
                      MOST POPULAR
                    </div>
                  )}

                  <div>
                    <h3 className="font-serif-heading text-lg font-bold text-[#0E2145] mb-1">
                      {tier.name}
                    </h3>
                    <p className="text-[11px] text-slate-500 font-semibold mb-3">
                      {tier.classesPerMonth} Classes/Month • {tier.durationMinutes} Mins
                    </p>

                    {/* Price Box */}
                    <div className="py-3 px-3.5 rounded-2xl bg-gradient-to-r from-[#F0F8F5] to-[#EEF6FC] border border-emerald-200/80 mb-4">
                      <div className="flex items-baseline gap-1">
                        <span className="text-2xl font-extrabold text-[#0E2145]">
                          {currencyObj.symbol}{price.toLocaleString()}
                        </span>
                        <span className="text-[11px] font-semibold text-slate-500">/mo</span>
                      </div>
                      <span className="text-[10px] text-[#086A47] font-bold block mt-0.5">
                        ≈ {currencyObj.symbol}{(price / tier.classesPerMonth).toFixed(1)} / class
                      </span>
                    </div>

                    <p className="text-[13px] sm:text-xs text-slate-600 mb-4 leading-relaxed">
                      {tier.description}
                    </p>

                    {/* Feature Checklist */}
                    <div className="space-y-2 mb-5 text-xs sm:text-[11px] text-slate-600">
                      {tier.features.map((f, i) => (
                        <div key={i} className="flex items-start gap-1.5">
                          <Check className="w-3.5 h-3.5 text-[#0A9A63] shrink-0 mt-0.5" />
                          <span>{f}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 space-y-2">
                    <button
                      onClick={onOpenTrial}
                      className={`w-full py-3 min-h-[44px] rounded-xl font-bold text-[13px] sm:text-xs transition-all shadow-xs cursor-pointer ${
                        tier.popular
                          ? 'bg-[#0A9A63] hover:bg-[#086A47] text-white shadow-emerald-900/10'
                          : 'bg-[#13284E] hover:bg-slate-800 text-white'
                      }`}
                    >
                      Book 3-Day Trial
                    </button>
                    <a
                      href={`https://wa.me/923324875992?text=Assalamu%20Alaikum%2C%20I%20want%20to%20enroll%20in%20the%20${encodeURIComponent(tier.name)}%20(${tier.classesPerMonth}%20classes%2Fmo)%20fee%20plan.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2.5 min-h-[40px] text-slate-600 hover:text-[#086A47] text-xs sm:text-[11px] font-semibold flex items-center justify-center gap-1 transition-colors"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>WhatsApp Info</span>
                    </a>
                  </div>

                </div>
              );
            })}
          </div>
        </div>

        {/* Section 2: Course Level Plans Overview */}
        <div className="mb-14">
          <div className="text-center mb-8">
            <h2 className="font-serif-heading text-2xl sm:text-3xl font-bold text-[#0E2145]">
              Course Track Details & Inclusions
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Every course comes with certified scholars, progress tracking, and free digital materials.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            {FEE_PLANS_DATA.map((plan) => (
              <div
                key={plan.id}
                className={`relative bg-white rounded-3xl p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 ${
                  plan.popular
                    ? 'border-2 border-[#0A9A63] shadow-xl ring-4 ring-emerald-100'
                    : 'border border-emerald-200/80 shadow-sm hover:shadow-md'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#0A9A63] text-white text-[11px] font-bold uppercase tracking-wider px-4 py-1 rounded-full shadow-xs">
                    MOST POPULAR
                  </div>
                )}

                <div>
                  <span className="text-xs font-bold text-[#086A47] uppercase tracking-wider">
                    {plan.recommendedFor}
                  </span>

                  <h3 className="font-serif-heading text-2xl font-bold text-[#0E2145] mt-1 mb-2">
                    {plan.title}
                  </h3>

                  <p className="text-slate-600 text-xs sm:text-sm mb-5 leading-relaxed">
                    {plan.subtitle}
                  </p>

                  {/* Price Display */}
                  <div className="py-4 px-5 rounded-2xl bg-[#F0F8F5] border border-emerald-200/80 mb-6">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-1">
                      Monthly Tuition Starting
                    </span>
                    <div className="text-xl sm:text-2xl font-serif-heading font-extrabold text-[#0E2145]">
                      {plan.monthlyPriceStarting ? (
                        <>
                          {currencyObj.symbol}
                          {(plan.monthlyPriceStarting[selectedCurrency] || plan.monthlyPriceStarting.USD).toLocaleString()}{' '}
                          <span className="text-xs font-semibold text-slate-500">/ month</span>
                        </>
                      ) : (
                        plan.pricingNote
                      )}
                    </div>
                    <span className="text-[11px] text-slate-600 block mt-1 font-medium">
                      {plan.daysPerWeek} • {plan.durationPerClass}
                    </span>
                  </div>

                  {/* Feature List */}
                  <div className="space-y-3 mb-6">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-700">What's included:</p>
                    {plan.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600">
                        <Check className="w-4 h-4 text-[#0A9A63] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-6 border-t border-slate-100 space-y-2.5">
                  <button
                    onClick={onOpenTrial}
                    className={`w-full py-3 rounded-xl font-bold text-xs sm:text-sm transition-all shadow-xs cursor-pointer ${
                      plan.popular
                        ? 'bg-[#0A9A63] hover:bg-[#086A47] text-white shadow-emerald-900/10'
                        : 'bg-[#13284E] hover:bg-slate-800 text-white'
                    }`}
                  >
                    Book Free Trial
                  </button>

                  <a
                    href={`https://wa.me/923324875992?text=Assalamu%20Alaikum%2C%20I%20would%20like%20to%20request%20fee%20details%20for%20the%20${encodeURIComponent(plan.title)}.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 bg-slate-50 hover:bg-emerald-50 text-slate-700 hover:text-[#086A47] rounded-xl font-semibold text-xs transition-colors flex items-center justify-center gap-2"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    Request Fee Details
                  </a>
                </div>

              </div>
            ))}
          </div>
        </div>

        {/* Multi-Student & Family Discounts Banner */}
        <div className="bg-white rounded-3xl p-5 sm:p-8 border border-emerald-200 shadow-sm mb-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-[#0A9A63] flex items-center justify-center shrink-0">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif-heading text-base font-bold text-[#0E2145]">Family & Sibling Discount</h4>
              <p className="text-xs text-slate-600 mt-1">Enroll 2 or more children and receive an automatic 10% to 15% discount on total family tuition.</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-100 text-[#176BC4] flex items-center justify-center shrink-0">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif-heading text-base font-bold text-[#0E2145]">Makeup Class Guarantee</h4>
              <p className="text-xs text-slate-600 mt-1">Easily reschedule missed classes when given prior notice so your learning never falls behind.</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif-heading text-base font-bold text-[#0E2145]">100% Satisfaction Guarantee</h4>
              <p className="text-xs text-slate-600 mt-1">{pageTextSettings?.fee?.guaranteeText || 'If you are not satisfied with your tutor within the first week, we replace the tutor or refund your tuition.'}</p>
            </div>
          </div>
        </div>

        {/* Payment Methods Info Box */}
        <div className="bg-white rounded-3xl p-7 border border-emerald-200 shadow-sm mb-16 text-center max-w-3xl mx-auto">
          <div className="flex items-center justify-center gap-2 text-[#086A47] font-bold text-sm mb-2">
            <CreditCard className="w-4 h-4" />
            <span>Accepted Payment Methods</span>
          </div>
          <p className="text-xs text-slate-600 mb-4">
            Secure, encrypted monthly payments via Visa/MasterCard, PayPal, Wise, Remitly, Bank Transfer, or local wire transfer.
          </p>
          <div className="flex flex-wrap justify-center gap-2 text-xs font-semibold text-slate-700">
            <span className="bg-slate-100 px-3 py-1 rounded-lg border border-slate-200">💳 Credit / Debit Cards</span>
            <span className="bg-slate-100 px-3 py-1 rounded-lg border border-slate-200">🅿️ PayPal</span>
            <span className="bg-slate-100 px-3 py-1 rounded-lg border border-slate-200">🌐 Wise & Remitly</span>
            <span className="bg-slate-100 px-3 py-1 rounded-lg border border-slate-200">🏦 Direct Bank Wire</span>
            <span className="bg-slate-100 px-3 py-1 rounded-lg border border-slate-200">📱 EasyPaisa / JazzCash</span>
          </div>
        </div>

        {/* FAQs Accordion */}
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-emerald-200 shadow-sm max-w-4xl mx-auto space-y-6">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0A9A63]">Common Questions</span>
            <h3 className="font-serif-heading text-2xl sm:text-3xl font-bold text-[#0E2145] mt-1">
              Tuition & Billing FAQs
            </h3>
          </div>

          <div className="space-y-3">
            {feeFaqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={idx} className="border border-slate-200 rounded-2xl overflow-hidden">
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full text-left p-5 bg-[#F8FBFF] hover:bg-slate-100 flex items-center justify-between font-semibold text-xs sm:text-sm text-slate-800 transition-colors"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${isOpen ? 'rotate-180 text-[#0A9A63]' : ''}`} />
                  </button>
                  {isOpen && (
                    <div className="p-5 bg-white text-xs sm:text-sm text-slate-600 border-t border-slate-100 leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
};
