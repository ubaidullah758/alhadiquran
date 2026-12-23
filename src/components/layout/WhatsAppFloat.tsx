import React, { useState } from 'react';
import { MessageSquare, X, PhoneCall } from 'lucide-react';
import { useCms } from '../../context/CmsContext';

export const WhatsAppFloat: React.FC = () => {
  const { contactSettings } = useCms();
  const [isOpen, setIsOpen] = useState(false);

  const phone = contactSettings?.whatsappNumber || '923324875992';
  const cleanPhone = phone.replace(/[^0-9]/g, '') || '923324875992';


  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end no-print">
      {/* Expanded Quick Message Bubble */}
      {isOpen && (
        <div className="mb-3 w-[calc(100vw-2rem)] max-w-72 bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden animate-fadeIn">
          <div className="bg-gradient-to-r from-[#0A9A63] to-[#086A47] p-3.5 text-white flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-300 animate-pulse" />
              <span className="font-semibold text-xs tracking-wide">Al Hadi Academy Help</span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white/80 hover:text-white"
              aria-label="Close message bubble"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          
          <div className="p-4 space-y-3">
            <div className="bg-slate-50 p-2.5 rounded-xl text-xs text-slate-600 leading-relaxed border border-slate-100">
              Assalamu Alaikum! Have questions about courses, fees, or teachers? Chat directly with our academic advisor.
            </div>
            <a
              href={`https://wa.me/${cleanPhone}?text=Assalamu%20Alaikum%2C%20I%20would%20like%20to%20inquire%20about%20Al%20Hadi%20Quran%20Academy%20classes.`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-3 min-h-[44px] bg-[#0A9A63] hover:bg-[#086A47] text-white text-xs font-semibold rounded-xl shadow-sm transition-all"
            >
              <MessageSquare className="w-4 h-4" />
              Chat on WhatsApp ({phone})
            </a>
          </div>
        </div>
      )}

      {/* Main Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group flex items-center gap-2.5 bg-[#0A9A63] hover:bg-[#086A47] text-white p-3.5 sm:py-2.5 sm:px-5 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 border border-emerald-400/30 cursor-pointer"
        aria-label="Contact on WhatsApp"
      >
        <div className="relative">
          <MessageSquare className="w-5 h-5 fill-white/20" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-300 rounded-full border-2 border-[#0A9A63]" />
        </div>
        <div className="text-left hidden sm:block">
          <p className="text-[9px] uppercase tracking-wider font-extrabold text-emerald-100 leading-none">
            WHATSAPP SUPPORT
          </p>
          <p className="text-xs sm:text-sm font-extrabold text-white tracking-wide leading-tight mt-0.5">
            0332 4875992
          </p>
        </div>
      </button>
    </div>
  );
};

