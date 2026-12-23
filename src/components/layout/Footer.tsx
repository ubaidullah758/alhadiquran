import React from 'react';
import { Mail, Phone, MapPin, MessageSquare, Globe, Heart, Shield, CheckCircle2, Lock } from 'lucide-react';
import { AlHadiLogo } from '../common/AlHadiLogo';
import { useCms } from '../../context/CmsContext';

interface FooterProps {
  onNavigate: (path: string) => void;
  onOpenPrivacyTerms?: (type: 'privacy' | 'terms') => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenPrivacyTerms }) => {
  const { contactSettings } = useCms();

  const handleNav = (path: string) => {
    onNavigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };


  return (
    <footer className="bg-[#13284E] text-slate-300 pt-16 pb-12 border-t-4 border-[#0A9A63]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main 4 Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-8 lg:gap-8 pb-12 border-b border-slate-700/60">
          
          {/* Column 1: Academy Brand & Mission (4 Cols) */}
          <div className="lg:col-span-4 space-y-4">
            <AlHadiLogo variant="white" size="lg" />
            <p className="text-slate-300 text-sm leading-relaxed max-w-sm pt-2">
              Al Hadi Quran Academy is a premier international online institute offering 1-on-1 certified Quran, Tajweed, Hifz, and Islamic studies with certified scholars for children and adults worldwide.
            </p>

            {/* Trust Badges */}
            <div className="flex flex-wrap items-center gap-2 pt-2 text-xs text-emerald-300 font-medium">
              <span className="inline-flex items-center gap-1 bg-white/5 px-2.5 py-1 rounded-md border border-white/10">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#0A9A63]" /> 1-on-1 Live Classes
              </span>
              <span className="inline-flex items-center gap-1 bg-white/5 px-2.5 py-1 rounded-md border border-white/10">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#0A9A63]" /> Certified Scholars
              </span>
              <span className="inline-flex items-center gap-1 bg-white/5 px-2.5 py-1 rounded-md border border-white/10">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#0A9A63]" /> Sisters Tutors
              </span>
            </div>

            {/* Social / Direct Connect */}
            <div className="pt-2 flex items-center gap-3">
              <a
                href="https://wa.me/923324875992"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-emerald-600/30 hover:bg-emerald-600 text-emerald-300 hover:text-white flex items-center justify-center transition-colors"
                aria-label="WhatsApp"
              >
                <MessageSquare className="w-4 h-4" />
              </a>
              <a
                href="mailto:info@alhadiquran.com"
                className="w-10 h-10 rounded-lg bg-blue-600/30 hover:bg-blue-600 text-blue-300 hover:text-white flex items-center justify-center transition-colors"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href="https://alhadiquran.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-slate-700/60 hover:bg-slate-600 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
                aria-label="Website"
              >
                <Globe className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links (2.5 Cols) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-serif-heading text-base font-bold text-white tracking-wide border-b border-emerald-500/30 pb-2 inline-block">
              Quick Links
            </h4>
            <ul className="space-y-0.5 sm:space-y-2.5 text-sm">
              <li>
                <button onClick={() => handleNav('/')} className="hover:text-emerald-400 transition-colors py-2 min-h-[40px] text-left">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/about/')} className="hover:text-emerald-400 transition-colors py-2 min-h-[40px] text-left">
                  About Us
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/courses/')} className="hover:text-emerald-400 transition-colors py-2 min-h-[40px] text-left">
                  Courses Catalog
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/teachers/')} className="hover:text-emerald-400 transition-colors py-2 min-h-[40px] text-left">
                  Our Teachers
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/fees/')} className="hover:text-emerald-400 transition-colors py-2 min-h-[40px] text-left">
                  Fees
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/testimonials/')} className="hover:text-emerald-400 transition-colors py-2 min-h-[40px] text-left">
                  Student Reviews
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/contact/')} className="hover:text-emerald-400 transition-colors py-2 min-h-[40px] text-left">
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Learning & Kids (2.5 Cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-serif-heading text-base font-bold text-white tracking-wide border-b border-emerald-500/30 pb-2 inline-block">
              Interactive Learning
            </h4>
            <ul className="space-y-0.5 sm:space-y-2.5 text-sm">
              <li>
                <button onClick={() => handleNav('/kids-zone/')} className="hover:text-emerald-400 transition-colors flex items-center gap-1.5 py-2 min-h-[40px] text-left">
                  <span>Kids Learning Zone</span>
                  <span className="text-[10px] bg-amber-400/20 text-amber-300 px-1.5 py-0.2 rounded-sm">Hot</span>
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/kids-zone/games/')} className="hover:text-emerald-400 transition-colors py-2 min-h-[40px] text-left">
                  Islamic Games for Kids
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/quiz/')} className="hover:text-emerald-400 transition-colors py-2 min-h-[40px] text-left">
                  Interactive Islamic Quizzes
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/worksheets/')} className="hover:text-emerald-400 transition-colors py-2 min-h-[40px] text-left">
                  Downloadable Worksheets
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/resources/duas/')} className="hover:text-emerald-400 transition-colors py-2 min-h-[40px] text-left">
                  Daily Masnoon Duas
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/resources/hadith/')} className="hover:text-emerald-400 transition-colors py-2 min-h-[40px] text-left">
                  40 Hadith Collection
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/resources/salah/')} className="hover:text-emerald-400 transition-colors py-2 min-h-[40px] text-left">
                  Step-by-Step Salah Guide
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Academy Location (3 Cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-serif-heading text-base font-bold text-white tracking-wide border-b border-emerald-500/30 pb-2 inline-block">
              Academy Contact
            </h4>
            
            <div className="space-y-3.5 text-sm">
              {/* WhatsApp */}
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5 border border-emerald-500/20">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 uppercase font-semibold">WhatsApp (24/7)</p>
                  <a
                    href={contactSettings?.whatsappDirectUrl || 'https://wa.me/923324875992'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-emerald-400 font-medium transition-colors inline-block py-1.5"
                  >
                    {contactSettings?.displayPhone || '+92 332 4875992'}
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-500/10 text-blue-400 flex items-center justify-center shrink-0 mt-0.5 border border-blue-500/20">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 uppercase font-semibold">Official Email</p>
                  <a
                    href={`mailto:${contactSettings?.primaryEmail || 'info@alhadiquran.com'}`}
                    className="text-white hover:text-emerald-400 font-medium transition-colors break-all inline-block py-1.5"
                  >
                    {contactSettings?.primaryEmail || 'info@alhadiquran.com'}
                  </a>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center shrink-0 mt-0.5 border border-amber-500/20">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 uppercase font-semibold">Academy Campus</p>
                  <p className="text-slate-200 text-xs leading-relaxed">
                    {contactSettings?.officeAddress || 'F-6/4 Blue Area Islamabad'}
                  </p>
                </div>
              </div>

              {/* Website link */}
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-purple-500/10 text-purple-400 flex items-center justify-center shrink-0 mt-0.5 border border-purple-500/20">
                  <Globe className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 uppercase font-semibold">Office Hours</p>
                  <p className="text-slate-200 text-xs leading-relaxed">
                    {contactSettings?.officeHours || '24 Hours / 7 Days a Week (Worldwide)'}
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright, Legal & Admin Link */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© 2026 Al Hadi Quran Academy. All Rights Reserved.</p>
          
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <button
              onClick={() => onOpenPrivacyTerms ? onOpenPrivacyTerms('privacy') : handleNav('/about/')}
              className="hover:text-slate-200 transition-colors cursor-pointer py-2 min-h-[40px]"
            >
              Privacy Policy
            </button>
            <span className="text-slate-600">•</span>
            <button
              onClick={() => onOpenPrivacyTerms ? onOpenPrivacyTerms('terms') : handleNav('/about/')}
              className="hover:text-slate-200 transition-colors cursor-pointer py-2 min-h-[40px]"
            >
              Terms & Conditions
            </button>
            <span className="text-slate-600">•</span>
            <button
              onClick={() => handleNav('/admin')}
              className="hover:text-emerald-400 text-slate-400 font-medium transition-colors inline-flex items-center gap-1 cursor-pointer"
              title="Academy Owner Admin Dashboard"
            >
              <Lock className="w-3 h-3 text-emerald-500" />
              <span>Admin Portal</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

