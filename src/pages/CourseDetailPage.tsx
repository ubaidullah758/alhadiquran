import React, { useState } from 'react';
import { Course } from '../types';
import { COURSES_DATA } from '../data/coursesData';
import { useCms } from '../context/CmsContext';
import { ArrowLeft, CheckCircle2, MessageSquare, BookOpen, Clock, Calendar, Users, Globe, ChevronDown, Sparkles, Shield, ArrowRight } from 'lucide-react';

interface CourseDetailPageProps {
  courseSlug: string;
  onNavigate: (path: string) => void;
  onOpenTrial: (courseSlug: string) => void;
}

export const CourseDetailPage: React.FC<CourseDetailPageProps> = ({
  courseSlug,
  onNavigate,
  onOpenTrial
}) => {
  const { courses, contactSettings } = useCms();
  const allCourses = (courses && courses.length > 0) ? courses : COURSES_DATA;
  const course = allCourses.find((c) => c.slug === courseSlug || c.id === courseSlug) || allCourses[0];
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const whatsappNum = contactSettings?.whatsappNumber?.replace(/\D/g, '') || '923324875992';

  const createWhatsAppInquiry = () => {
    const text = encodeURIComponent(
      `Assalamu Alaikum Al Hadi Quran Academy,\n\nI would like to inquire about enrolling in the *${course.title}*.\nCould you please share tutor availability and fee structure details? JazakAllah Khair!`
    );
    return `https://wa.me/${whatsappNum}?text=${text}`;
  };

  return (
    <div className="py-10 sm:py-16 bg-[#F8FBFF] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back Link & Breadcrumb */}
        <div className="mb-8 flex items-center gap-2 text-xs sm:text-sm text-slate-500">
          <button
            onClick={() => onNavigate('/courses/')}
            className="hover:text-[#0A9A63] inline-flex items-center gap-1.5 font-medium transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Courses</span>
          </button>
          <span>/</span>
          <span className="text-slate-800 font-semibold">{course.title}</span>
        </div>

        {/* Hero Banner Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/90 shadow-xs mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Content (8 Cols) */}
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 bg-emerald-50 text-[#086A47] rounded-full border border-emerald-100">
                  {course.level} Level
                </span>
                <span className="text-xs font-semibold px-3 py-1 bg-slate-100 text-slate-700 rounded-full">
                  {course.duration}
                </span>
                <span className="text-xs font-semibold px-3 py-1 bg-blue-50 text-blue-700 rounded-full">
                  1-on-1 Dedicated Class
                </span>
              </div>

              <h1 className="font-serif-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#13284E] tracking-tight">
                {course.title}
              </h1>

              <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                {course.subtitle}
              </p>

              <div className="pt-3 flex flex-wrap items-center gap-4">
                <button
                  onClick={() => onOpenTrial(course.slug)}
                  className="px-8 py-3.5 bg-[#0A9A63] hover:bg-[#086A47] text-white font-semibold text-sm sm:text-base rounded-full shadow-md hover:shadow-lg transition-all"
                >
                  Book Free Trial Class
                </button>

                <a
                  href={createWhatsAppInquiry()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-slate-50 hover:bg-slate-100 text-[#13284E] border border-slate-300 font-semibold text-sm rounded-full transition-all"
                >
                  <MessageSquare className="w-4 h-4 text-[#0A9A63]" />
                  <span>WhatsApp Inquiry</span>
                </a>
              </div>
            </div>

            {/* Right Summary Box (4 Cols) */}
            <div className="lg:col-span-4 bg-[#F8FBFF] p-6 rounded-2xl border border-slate-200/80 space-y-4">
              <h3 className="font-serif-heading text-lg font-bold text-[#13284E] border-b border-slate-200/60 pb-3">
                Class Specifications
              </h3>
              
              <div className="space-y-3 text-xs sm:text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#0A9A63]" /> Duration:
                  </span>
                  <span className="font-semibold text-slate-800">{course.classFormat.duration}</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-slate-500 flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-[#0A9A63]" /> Schedule:
                  </span>
                  <span className="font-semibold text-slate-800">{course.classFormat.schedule}</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-slate-500 flex items-center gap-2">
                    <Users className="w-4 h-4 text-[#0A9A63]" /> Ratio:
                  </span>
                  <span className="font-semibold text-slate-800">{course.classFormat.teacherRatio}</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-slate-500 flex items-center gap-2">
                    <Globe className="w-4 h-4 text-[#0A9A63]" /> Languages:
                  </span>
                  <span className="font-semibold text-slate-800">{course.classFormat.languages.join(', ')}</span>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-200/60">
                <button
                  onClick={() => onNavigate('/fees/')}
                  className="w-full text-center text-xs font-semibold text-[#0A9A63] hover:underline"
                >
                  View Tuition Fee Details →
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* Content Breakdown: 2 Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          
          {/* Main Column (8 Cols) */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Overview Section */}
            <div className="bg-white rounded-2xl p-7 border border-slate-200/90 shadow-2xs space-y-4">
              <h2 className="font-serif-heading text-2xl font-bold text-[#13284E]">
                Course Overview
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                {course.fullOverview}
              </p>
            </div>

            {/* Who Is This For */}
            <div className="bg-white rounded-2xl p-7 border border-slate-200/90 shadow-2xs space-y-4">
              <h2 className="font-serif-heading text-2xl font-bold text-[#13284E]">
                Who Is This Course For?
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {course.whoIsThisFor.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-[#F8FBFF] border border-slate-100 text-xs sm:text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-[#0A9A63] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* What You Will Learn */}
            <div className="bg-white rounded-2xl p-7 border border-slate-200/90 shadow-2xs space-y-4">
              <h2 className="font-serif-heading text-2xl font-bold text-[#13284E]">
                What You Will Learn
              </h2>
              <ul className="space-y-3">
                {course.whatYouWillLearn.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-slate-700">
                    <span className="w-5 h-5 rounded-full bg-emerald-100 text-[#086A47] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Syllabus Modules Accordion */}
            <div className="bg-white rounded-2xl p-7 border border-slate-200/90 shadow-2xs space-y-4">
              <h2 className="font-serif-heading text-2xl font-bold text-[#13284E]">
                Structured Course Syllabus
              </h2>
              <div className="space-y-3">
                {course.syllabus.map((mod, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-[#F8FBFF] border border-slate-200/70">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 bg-emerald-100 text-[#086A47] rounded-sm">
                        {mod.module}
                      </span>
                      <h4 className="font-serif-heading text-base font-bold text-[#13284E]">
                        {mod.title}
                      </h4>
                    </div>
                    <ul className="pl-6 list-disc space-y-1 text-xs text-slate-600">
                      {mod.topics.map((top, tIdx) => (
                        <li key={tIdx}>{top}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* FAQs Accordion */}
            {course.faqs && course.faqs.length > 0 && (
              <div className="bg-white rounded-2xl p-7 border border-slate-200/90 shadow-2xs space-y-4">
                <h2 className="font-serif-heading text-2xl font-bold text-[#13284E]">
                  Frequently Asked Questions
                </h2>
                <div className="space-y-2.5">
                  {course.faqs.map((faq, idx) => {
                    const isOpen = openFaqIndex === idx;
                    return (
                      <div key={idx} className="border border-slate-200 rounded-xl overflow-hidden">
                        <button
                          onClick={() => toggleFaq(idx)}
                          className="w-full text-left p-4 bg-[#F8FBFF] hover:bg-slate-100 flex items-center justify-between font-semibold text-xs sm:text-sm text-slate-800 transition-colors"
                        >
                          <span>{faq.question}</span>
                          <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${isOpen ? 'rotate-180 text-[#0A9A63]' : ''}`} />
                        </button>
                        {isOpen && (
                          <div className="p-4 bg-white text-xs sm:text-sm text-slate-600 border-t border-slate-100 leading-relaxed">
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

          </div>

          {/* Sidebar Column: Sticky Enrollment Box (4 Cols) */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Free Trial Booking Card */}
            <div className="bg-gradient-to-br from-[#13284E] to-[#0A9A63] text-white p-7 rounded-3xl shadow-lg space-y-5">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                100% Free Trial
              </span>
              <h3 className="font-serif-heading text-2xl font-bold">
                Start with a Free 30-Min Trial Class
              </h3>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                Experience our 1-on-1 teaching firsthand. Meet your tutor and get an evaluation before deciding.
              </p>

              <button
                onClick={() => onOpenTrial(course.slug)}
                className="w-full py-3.5 bg-white hover:bg-slate-100 text-[#086A47] font-bold text-sm rounded-xl shadow-md transition-all text-center block"
              >
                Book Your Trial Today
              </button>

              <a
                href={createWhatsAppInquiry()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 bg-white/10 hover:bg-white/20 text-white font-semibold text-xs rounded-xl border border-white/20 transition-all flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4 text-emerald-300" />
                <span>Chat on WhatsApp</span>
              </a>

              <div className="pt-2 text-[11px] text-emerald-200/90 text-center">
                ✓ No credit card required • Female teachers on request
              </div>
            </div>

            {/* Learning Outcomes Checklist Card */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-2xs space-y-3.5">
              <h4 className="font-serif-heading text-lg font-bold text-[#13284E]">
                Key Learning Outcomes
              </h4>
              <div className="space-y-2.5">
                {course.learningOutcomes.map((outcome, oIdx) => (
                  <div key={oIdx} className="flex items-start gap-2 text-xs text-slate-600">
                    <CheckCircle2 className="w-4 h-4 text-[#0A9A63] shrink-0 mt-0.5" />
                    <span>{outcome}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Other Courses Links */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-2xs space-y-3">
              <h4 className="font-serif-heading text-base font-bold text-[#13284E]">
                Explore Other Courses
              </h4>
              <div className="space-y-1.5">
                {allCourses.filter(c => c.slug !== course.slug).slice(0, 4).map((other) => (
                  <button
                    key={other.slug}
                    onClick={() => {
                      onNavigate(`/courses/${other.slug}/`);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="w-full text-left p-2 rounded-lg hover:bg-slate-50 text-xs font-medium text-slate-700 flex items-center justify-between group"
                  >
                    <span className="group-hover:text-[#0A9A63]">{other.title}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#0A9A63] group-hover:translate-x-0.5 transition-transform" />
                  </button>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
