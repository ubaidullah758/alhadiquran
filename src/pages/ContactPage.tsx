import React, { useState } from 'react';
import { Mail, Phone, MapPin, MessageSquare, Clock, Globe, Send, CheckCircle2, ShieldCheck, ArrowRight } from 'lucide-react';
import { COURSES_DATA } from '../data/coursesData';
import { useCms } from '../context/CmsContext';

interface ContactPageProps {
  onOpenTrial: () => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onOpenTrial }) => {
  const { contactSettings, pageTextSettings, courses } = useCms();
  const allCourses = (courses && courses.length > 0) ? courses : COURSES_DATA;
  const campusAddress = contactSettings?.officeAddress || 'F-6/4 Blue Area Islamabad';
  const displayPhone = contactSettings?.displayPhone || '+92 332 4875992';
  const primaryEmail = contactSettings?.primaryEmail || 'alhadiquran.com@gmail.com';
  const whatsappNum = contactSettings?.whatsappNumber || '923324875992';

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    course: allCourses[0]?.slug || 'noorani-qaida',
    timeSlot: 'evening',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);

    const selectedCourseObj = allCourses.find(c => c.slug === formData.course);
    const courseTitle = selectedCourseObj ? selectedCourseObj.title : formData.course;

    const message = encodeURIComponent(
      `Assalamu Alaikum Al Hadi Academy,\n\n*New Contact Form Inquiry:*\n` +
      `• Name: ${formData.fullName}\n` +
      `• Email: ${formData.email}\n` +
      `• Phone/WhatsApp: ${formData.phone}\n` +
      `• Course of Interest: ${courseTitle}\n` +
      `• Preferred Time: ${formData.timeSlot}\n` +
      `• Message: ${formData.message || 'None'}\n\n` +
      `Please contact me regarding scheduling and fee details. JazakAllah Khair!`
    );

    // Open WhatsApp with prefilled message
    window.open(`https://wa.me/${whatsappNum}?text=${message}`, '_blank');
  };

  return (
    <div className="py-12 sm:py-16 bg-gradient-to-b from-[#E7F6EE] via-[#DEEFFB] to-[#E9F6F1] min-h-screen relative overflow-hidden">
      {/* Decorative Glow Orbs */}
      <div className="absolute top-10 right-10 w-96 h-96 bg-emerald-300/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-blue-300/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/95 border border-emerald-300 text-[#086A47] text-xs font-extrabold uppercase tracking-wider mb-3 shadow-xs">
            <span>{pageTextSettings?.contact?.badge || '24/7 Global Student Support'}</span>
          </div>
          <h1 className="font-serif-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0E2145] tracking-tight">
            {pageTextSettings?.contact?.title || 'Get in Touch with Al Hadi Academy'}
          </h1>
          <p className="mt-3 text-slate-700 text-sm sm:text-base font-medium leading-relaxed">
            {pageTextSettings?.contact?.subtitle || 'Have questions regarding courses, scheduling, sister tutors, or fee structures? Our admissions team in Islamabad is available 24/7 to assist you.'}
          </p>
        </div>

        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
          {/* WhatsApp Card */}
          <div className="bg-white rounded-3xl p-7 border border-slate-200/90 shadow-2xs space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-[#0A9A63] flex items-center justify-center">
              <MessageSquare className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#086A47]">Direct WhatsApp (24/7)</span>
              <h3 className="font-serif-heading text-xl font-bold text-[#13284E] mt-1">
                0332 4875992
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                International: +92 332 4875992
              </p>
            </div>
            <a
              href="https://wa.me/923324875992?text=Assalamu%20Alaikum%2C%20I%20would%20like%20to%20inquire%20about%20Al%20Hadi%20Quran%20Academy."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 bg-[#0A9A63] hover:bg-[#086A47] text-white text-xs font-semibold rounded-xl flex items-center justify-center gap-1.5 transition-colors shadow-2xs"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          {/* Email Card */}
          <div className="bg-white rounded-3xl p-7 border border-slate-200/90 shadow-2xs space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#176BC4] flex items-center justify-center">
              <Mail className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-700">Official Inquiries</span>
              <h3 className="font-serif-heading text-xl font-bold text-[#13284E] mt-1 break-all">
                info@alhadiquran.com
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Admissions, billing & administrative support
              </p>
            </div>
            <a
              href="mailto:info@alhadiquran.com"
              className="w-full py-2.5 bg-blue-50 hover:bg-blue-100 text-[#176BC4] text-xs font-semibold rounded-xl flex items-center justify-center gap-1.5 transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>Send an Email</span>
            </a>
          </div>

          {/* Location Card */}
          <div className="bg-white rounded-3xl p-7 border border-slate-200/90 shadow-2xs space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-amber-800">Campus & Headquarters</span>
              <h3 className="font-serif-heading text-xl font-bold text-[#13284E] mt-1">
                Islamabad, Pakistan
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                {campusAddress}
              </p>
            </div>
            <div className="pt-2 text-xs text-slate-400 font-medium">
              Serving students globally across UK, USA, Gulf & Europe
            </div>
          </div>
        </div>

        {/* Form and Office Map Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          
          {/* Contact Form (7 Cols) */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-10 border border-slate-200/90 shadow-sm space-y-6">
            <div>
              <h2 className="font-serif-heading text-2xl sm:text-3xl font-bold text-[#13284E]">
                Send an Online Inquiry
              </h2>
              <p className="text-slate-500 text-xs sm:text-sm mt-1">
                Fill out the form below. We will get back to you within 15 to 30 minutes.
              </p>
            </div>

            {isSubmitted ? (
              <div className="p-8 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-[#0A9A63] mx-auto" />
                <h3 className="font-serif-heading text-2xl font-bold text-[#086A47]">
                  JazakAllah Khair! Message Sent
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
                  Your inquiry has been submitted and connected via WhatsApp. Our admissions coordinator will reach out shortly to assist you.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="px-5 py-2 bg-[#0A9A63] text-white text-xs font-semibold rounded-xl"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Brother Ahmad"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full px-4 py-2.5 bg-[#F8FBFF] border border-slate-200 rounded-xl text-xs sm:text-sm focus:bg-white focus:ring-2 focus:ring-[#0A9A63] outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      WhatsApp / Phone *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. +44 7123 456789 or 0332..."
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-2.5 bg-[#F8FBFF] border border-slate-200 rounded-xl text-xs sm:text-sm focus:bg-white focus:ring-2 focus:ring-[#0A9A63] outline-hidden"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. ahmad@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-2.5 bg-[#F8FBFF] border border-slate-200 rounded-xl text-xs sm:text-sm focus:bg-white focus:ring-2 focus:ring-[#0A9A63] outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Course of Interest
                    </label>
                    <select
                      value={formData.course}
                      onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                      className="w-full px-4 py-2.5 bg-[#F8FBFF] border border-slate-200 rounded-xl text-xs sm:text-sm focus:bg-white focus:ring-2 focus:ring-[#0A9A63] outline-hidden"
                    >
                      {allCourses.map((c) => (
                        <option key={c.slug} value={c.slug}>
                          {c.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Preferred Time Slot
                  </label>
                  <select
                    value={formData.timeSlot}
                    onChange={(e) => setFormData({ ...formData, timeSlot: e.target.value })}
                    className="w-full px-4 py-2.5 bg-[#F8FBFF] border border-slate-200 rounded-xl text-xs sm:text-sm focus:bg-white focus:ring-2 focus:ring-[#0A9A63] outline-hidden"
                  >
                    <option value="morning">Morning (Flexible)</option>
                    <option value="afternoon">Afternoon</option>
                    <option value="evening">Evening (After School / Work)</option>
                    <option value="weekend">Weekends Only (Sat & Sun)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Message or Special Requests (Optional)
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Tell us about student age, prior Quran experience, or if you prefer a female teacher..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-2.5 bg-[#F8FBFF] border border-slate-200 rounded-xl text-xs sm:text-sm focus:bg-white focus:ring-2 focus:ring-[#0A9A63] outline-hidden"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#0A9A63] hover:bg-[#086A47] text-white font-bold text-sm rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message & Connect on WhatsApp</span>
                </button>
              </form>
            )}
          </div>

          {/* Location & Academy Details (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Address Visual Card */}
            <div className="bg-white rounded-3xl p-7 border border-slate-200/90 shadow-2xs space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0A9A63]">Islamabad Campus</span>
              <h3 className="font-serif-heading text-xl font-bold text-[#13284E]">
                Al Hadi Quran Academy
              </h3>
              
              <div className="p-4 bg-[#F8FBFF] rounded-2xl border border-slate-100 space-y-2 text-xs sm:text-sm text-slate-700">
                <p className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#0A9A63] shrink-0 mt-0.5" />
                  <span><strong>Address:</strong> {campusAddress}</span>
                </p>
                <p className="flex items-start gap-2">
                  <Phone className="w-4 h-4 text-[#0A9A63] shrink-0 mt-0.5" />
                  <span><strong>WhatsApp:</strong> {displayPhone}</span>
                </p>
                <p className="flex items-start gap-2">
                  <Mail className="w-4 h-4 text-[#0A9A63] shrink-0 mt-0.5" />
                  <span><strong>Email:</strong> {primaryEmail}</span>
                </p>
                <p className="flex items-start gap-2">
                  <Globe className="w-4 h-4 text-[#0A9A63] shrink-0 mt-0.5" />
                  <span><strong>Website:</strong> https://alhadiquran.com</span>
                </p>
              </div>
            </div>

            {/* Quick Free Trial CTA */}
            <div className="bg-gradient-to-br from-[#13284E] to-[#086A47] text-white rounded-3xl p-7 shadow-md space-y-4">
              <h3 className="font-serif-heading text-xl font-bold">
                Prefer to Test a Live Class First?
              </h3>
              <p className="text-slate-200 text-xs sm:text-sm leading-relaxed">
                Book a 30-minute free trial session with one of our certified tutors. No credit card, no registration fee.
              </p>
              <button
                onClick={onOpenTrial}
                className="w-full py-3 bg-white hover:bg-slate-100 text-[#086A47] font-bold text-xs sm:text-sm rounded-xl shadow-xs transition-all text-center"
              >
                Book Free Trial Class
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
