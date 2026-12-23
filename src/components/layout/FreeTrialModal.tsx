import React, { useState } from 'react';
import { X, CheckCircle2, MessageSquare, Send, Calendar, Clock, BookOpen, User, Phone, Mail } from 'lucide-react';
import { AlHadiLogo } from '../common/AlHadiLogo';
import { useCms } from '../../context/CmsContext';

interface FreeTrialModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedCourse?: string;
}

export const FreeTrialModal: React.FC<FreeTrialModalProps> = ({
  isOpen,
  onClose,
  preselectedCourse = 'noorani-qaida'
}) => {
  const { courses, contactSettings, addTrialBooking } = useCms();
  const [studentName, setStudentName] = useState('');
  const [guardianName, setGuardianName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [studentAge, setStudentAge] = useState('');
  const [selectedCourse, setSelectedCourse] = useState(preselectedCourse);
  const [preferredDays, setPreferredDays] = useState('3 Days / Week (Flexible)');
  const [preferredTime, setPreferredTime] = useState('Evening (After School/Work)');
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Save to CMS so admin can see and track it in real-time
    addTrialBooking({
      studentName,
      guardianName: guardianName || undefined,
      email,
      whatsapp,
      studentAge: studentAge || 'Not specified',
      courseInterested: selectedCourse,
      preferredDays,
      preferredTime,
      message: message || undefined
    });

    setIsSubmitted(true);
  };

  const createWhatsAppLink = () => {
    const courseTitle = courses.find(c => c.slug === selectedCourse)?.title || 'Online Quran Course';
    const cleanPhone = (contactSettings?.whatsappNumber || '923324875992').replace(/[^0-9]/g, '');
    const text = encodeURIComponent(
      `Assalamu Alaikum Al Hadi Quran Academy,\n\nI would like to book a FREE TRIAL CLASS for:\n- Student Name: ${studentName || 'New Student'}\n- Age: ${studentAge || 'N/A'}\n- Course: ${courseTitle}\n- Schedule: ${preferredDays}\n- Preferred Time: ${preferredTime}\n- Parent/Guardian: ${guardianName || 'N/A'}\n- Email: ${email || 'N/A'}\n\nPlease let me know available trial slots. JazakAllah Khair!`
    );
    return `https://wa.me/${cleanPhone}?text=${text}`;
  };



  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-100 my-8">
        
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-[#13284E] to-[#0A9A63] p-5 sm:p-6 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 sm:top-5 sm:right-5 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3">
            <AlHadiLogo variant="white" size="sm" showTagline={false} />
            <div>
              <span className="text-emerald-300 text-xs font-semibold uppercase tracking-wider">Zero Commitment</span>
              <h3 className="font-serif-heading text-xl sm:text-2xl font-bold text-white">
                Book a Free Trial Class
              </h3>
            </div>
          </div>
          <p className="text-slate-200 text-sm mt-2 max-w-lg">
            Experience our 1-on-1 personalized teaching methodology with a certified Islamic scholar. No payment required.
          </p>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-8">
          {isSubmitted ? (
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 bg-emerald-100 text-[#0A9A63] rounded-full flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h4 className="font-serif-heading text-2xl font-bold text-[#13284E]">
                Trial Request Received!
              </h4>
              <p className="text-slate-600 max-w-md mx-auto text-sm leading-relaxed">
                JazakAllah Khair! Our academic coordinator is assigning a certified tutor according to your timezone. We will message your WhatsApp number <span className="font-semibold text-slate-800">{whatsapp || 'provided'}</span> within a few hours.
              </p>
              
              <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
                <a
                  href={createWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#0A9A63] hover:bg-[#086A47] text-white rounded-xl font-medium text-sm transition-all shadow-md"
                >
                  <MessageSquare className="w-4 h-4" />
                  Connect on WhatsApp Now
                </a>
                <button
                  onClick={() => {
                    setIsSubmitted(false);
                    onClose();
                  }}
                  className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-medium text-sm transition-colors"
                >
                  Close Window
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Student Name */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                    Student Full Name *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                    <input
                      type="text"
                      required
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                      placeholder="e.g. Ibrahim Khan"
                      className="w-full pl-10 pr-3.5 py-3 min-h-[48px] bg-slate-50 border border-slate-200 rounded-xl text-base sm:text-sm focus:bg-white focus:ring-2 focus:ring-[#0A9A63] focus:border-transparent outline-hidden transition-all"
                    />
                  </div>
                </div>

                {/* Student Age */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                    Student Age *
                  </label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                    <input
                      type="text"
                      required
                      value={studentAge}
                      onChange={(e) => setStudentAge(e.target.value)}
                      placeholder="e.g. 7 years (or Adult)"
                      className="w-full pl-10 pr-3.5 py-3 min-h-[48px] bg-slate-50 border border-slate-200 rounded-xl text-base sm:text-sm focus:bg-white focus:ring-2 focus:ring-[#0A9A63] focus:border-transparent outline-hidden transition-all"
                    />
                  </div>
                </div>

                {/* WhatsApp Number */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                    WhatsApp Number (with Country Code) *
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                    <input
                      type="tel"
                      required
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                      placeholder="e.g. +44 7911 123456 or 0332 4875992"
                      className="w-full pl-10 pr-3.5 py-3 min-h-[48px] bg-slate-50 border border-slate-200 rounded-xl text-base sm:text-sm focus:bg-white focus:ring-2 focus:ring-[#0A9A63] focus:border-transparent outline-hidden transition-all"
                    />
                  </div>
                </div>

                {/* Email Address */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                    Email Address *
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full pl-10 pr-3.5 py-3 min-h-[48px] bg-slate-50 border border-slate-200 rounded-xl text-base sm:text-sm focus:bg-white focus:ring-2 focus:ring-[#0A9A63] focus:border-transparent outline-hidden transition-all"
                    />
                  </div>
                </div>

                {/* Course Selection */}
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                    Course Interested In *
                  </label>
                  <div className="relative">
                    <BookOpen className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                    <select
                      value={selectedCourse}
                      onChange={(e) => setSelectedCourse(e.target.value)}
                      className="w-full pl-10 pr-3.5 py-3 min-h-[48px] bg-slate-50 border border-slate-200 rounded-xl text-base sm:text-sm focus:bg-white focus:ring-2 focus:ring-[#0A9A63] focus:border-transparent outline-hidden transition-all"
                    >
                      {courses.map((course) => (
                        <option key={course.slug} value={course.slug}>
                          {course.title} ({course.level})
                        </option>
                      ))}

                    </select>
                  </div>
                </div>

                {/* Preferred Schedule */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                    Weekly Schedule
                  </label>
                  <select
                    value={preferredDays}
                    onChange={(e) => setPreferredDays(e.target.value)}
                    className="w-full px-3.5 py-3 min-h-[48px] bg-slate-50 border border-slate-200 rounded-xl text-base sm:text-sm focus:bg-white focus:ring-2 focus:ring-[#0A9A63] focus:border-transparent outline-hidden transition-all"
                  >
                    <option value="2 Days / Week (Weekend or Weekday)">2 Days / Week</option>
                    <option value="3 Days / Week (Flexible)">3 Days / Week (Recommended)</option>
                    <option value="4 Days / Week">4 Days / Week</option>
                    <option value="5 Days / Week (Daily Regular)">5 Days / Week (Daily)</option>
                  </select>
                </div>

                {/* Preferred Time Slot */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                    Preferred Time Slot
                  </label>
                  <div className="relative">
                    <Clock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                    <select
                      value={preferredTime}
                      onChange={(e) => setPreferredTime(e.target.value)}
                      className="w-full pl-10 pr-3.5 py-3 min-h-[48px] bg-slate-50 border border-slate-200 rounded-xl text-base sm:text-sm focus:bg-white focus:ring-2 focus:ring-[#0A9A63] focus:border-transparent outline-hidden transition-all"
                    >
                      <option value="Morning (Before School/Work)">Morning (Before School/Work)</option>
                      <option value="Afternoon">Afternoon</option>
                      <option value="Evening (After School/Work)">Evening (After School/Work)</option>
                      <option value="Night / Late Evening">Night / Late Evening</option>
                      <option value="Weekends Only">Weekends Only</option>
                    </select>
                  </div>
                </div>

                {/* Additional Notes */}
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                    Notes or Specific Requirements (e.g. Female teacher needed)
                  </label>
                  <textarea
                    rows={2}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about the student's current reading level or any special preferences..."
                    className="w-full px-3.5 py-3 min-h-[48px] bg-slate-50 border border-slate-200 rounded-xl text-base sm:text-sm focus:bg-white focus:ring-2 focus:ring-[#0A9A63] focus:border-transparent outline-hidden transition-all"
                  />
                </div>
              </div>

              {/* Submit Buttons */}
              <div className="pt-3 flex flex-col sm:flex-row gap-3">
                <button
                  type="submit"
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-6 bg-[#0A9A63] hover:bg-[#086A47] text-white font-semibold rounded-xl text-sm shadow-md hover:shadow-lg transition-all"
                >
                  <Send className="w-4 h-4" />
                  Submit Free Trial Request
                </button>
                <a
                  href={createWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 py-3 px-6 bg-[#13284E] hover:bg-slate-800 text-white font-semibold rounded-xl text-sm transition-all"
                >
                  <MessageSquare className="w-4 h-4 text-emerald-400" />
                  Book via WhatsApp
                </a>
              </div>

              <p className="text-center text-[11px] text-slate-500 pt-1">
                🔒 100% Free Trial Class • No credit card required • Female teachers available
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
