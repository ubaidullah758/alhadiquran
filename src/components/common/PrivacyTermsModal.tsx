import React from 'react';
import { X, ShieldCheck, FileText } from 'lucide-react';

interface PrivacyTermsModalProps {
  type: 'privacy' | 'terms' | null;
  onClose: () => void;
}

export const PrivacyTermsModal: React.FC<PrivacyTermsModalProps> = ({ type, onClose }) => {
  if (!type) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 max-h-[85vh] overflow-y-auto border border-slate-200 shadow-2xl relative">
        
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700"
        >
          <X className="w-5 h-5" />
        </button>

        {type === 'privacy' ? (
          <div className="space-y-4 text-slate-700">
            <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
              <ShieldCheck className="w-6 h-6 text-[#0A9A63]" />
              <h3 className="font-serif-heading text-2xl font-bold text-[#13284E]">
                Privacy Policy
              </h3>
            </div>

            <p className="text-xs text-slate-500">Last updated: January 2026</p>

            <div className="space-y-3 text-xs sm:text-sm leading-relaxed">
              <h4 className="font-bold text-[#13284E]">1. Commitment to Student Privacy</h4>
              <p>
                Al Hadi Quran Academy (https://alhadiquran.com) respects and protects the personal privacy of all students and parents. We do not sell, rent, or distribute personal information (names, emails, phone numbers, or learning records) to any third parties.
              </p>

              <h4 className="font-bold text-[#13284E]">2. Information We Collect</h4>
              <p>
                We only collect basic student details provided voluntarily through our trial booking and contact forms to coordinate 1-on-1 virtual class schedules and student assessments.
              </p>

              <h4 className="font-bold text-[#13284E]">3. Classroom Privacy & Safety</h4>
              <p>
                All 1-on-1 online sessions are conducted in safe, authenticated digital meeting environments. Sisters and young girls can request dedicated certified female instructors with full privacy accommodations.
              </p>

              <h4 className="font-bold text-[#13284E]">4. Contact Us</h4>
              <p>
                For privacy inquiries or data requests, please email us at <strong>info@alhadiquran.com</strong> or WhatsApp <strong>0332 4875992</strong>.
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-4 text-slate-700">
            <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
              <FileText className="w-6 h-6 text-[#0A9A63]" />
              <h3 className="font-serif-heading text-2xl font-bold text-[#13284E]">
                Terms & Conditions
              </h3>
            </div>

            <p className="text-xs text-slate-500">Last updated: January 2026</p>

            <div className="space-y-3 text-xs sm:text-sm leading-relaxed">
              <h4 className="font-bold text-[#13284E]">1. Educational Service Agreement</h4>
              <p>
                Al Hadi Quran Academy provides live 1-on-1 online Quranic and Islamic instruction. Classes are delivered via modern video platforms based on mutually agreed scheduling.
              </p>

              <h4 className="font-bold text-[#13284E]">2. Free Trial & Attendance</h4>
              <p>
                Every new student is entitled to a free 30-minute introductory trial session with no financial obligation. Students are encouraged to arrive on time for scheduled live sessions.
              </p>

              <h4 className="font-bold text-[#13284E]">3. Rescheduling & Makeup Policy</h4>
              <p>
                If a student cannot attend a session due to illness or emergency, prior notice given to the tutor allows for a rescheduled makeup class.
              </p>

              <h4 className="font-bold text-[#13284E]">4. No Long-Term Contracts</h4>
              <p>
                Tuition fees are billed on a month-to-month basis with no long-term lock-in. Families can pause or cancel at the end of any billing cycle.
              </p>
            </div>
          </div>
        )}

        <div className="pt-6 border-t border-slate-200 mt-6 text-right">
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-[#0A9A63] text-white font-semibold text-xs rounded-xl hover:bg-[#086A47] transition-colors"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};
