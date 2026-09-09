import React, { useState } from 'react';
import { 
  FileText, 
  Sparkles, 
  Save, 
  BookOpen, 
  Users, 
  DollarSign, 
  Layers, 
  Smile, 
  Info, 
  PhoneCall,
  CheckCircle2
} from 'lucide-react';
import { useCms } from '../../context/CmsContext';
import { PageTextSettings } from '../../types';

interface AdminPageTextProps {
  onShowToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

export const AdminPageText: React.FC<AdminPageTextProps> = ({ onShowToast }) => {
  const { pageTextSettings, updatePageTextSettings } = useCms();
  const [formData, setFormData] = useState<PageTextSettings>({ ...pageTextSettings });
  const [activeSection, setActiveSection] = useState<'courses' | 'teachers' | 'fee' | 'resources' | 'kids' | 'about' | 'contact'>('courses');

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    await updatePageTextSettings(formData);
    onShowToast('Page headings & text updated successfully!', 'success');
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-white/95 rounded-2xl p-6 border border-emerald-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-[#086A47]" />
            <h1 className="text-xl font-extrabold text-[#0E2145]">Page Text & Headings Editor</h1>
          </div>
          <p className="text-xs text-slate-600 mt-1 font-medium">
            Full control over page headers, eyebrow badges, main H1 titles, and introductory text across all main pages.
          </p>
        </div>
      </div>

      {/* Navigation Sub-tabs */}
      <div className="flex flex-wrap items-center gap-2 p-1.5 bg-white rounded-2xl border border-slate-200 shadow-2xs">
        <button
          type="button"
          onClick={() => setActiveSection('courses')}
          className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
            activeSection === 'courses'
              ? 'bg-[#0A9A63] text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span>Courses Page</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveSection('teachers')}
          className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
            activeSection === 'teachers'
              ? 'bg-[#0A9A63] text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Users className="w-3.5 h-3.5" />
          <span>Faculty & Teachers</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveSection('fee')}
          className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
            activeSection === 'fee'
              ? 'bg-[#0A9A63] text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <DollarSign className="w-3.5 h-3.5" />
          <span>Fee Structure</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveSection('resources')}
          className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
            activeSection === 'resources'
              ? 'bg-[#0A9A63] text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>Resources & Duas</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveSection('kids')}
          className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
            activeSection === 'kids'
              ? 'bg-[#0A9A63] text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Smile className="w-3.5 h-3.5" />
          <span>Kids Zone</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveSection('about')}
          className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
            activeSection === 'about'
              ? 'bg-[#0A9A63] text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Info className="w-3.5 h-3.5" />
          <span>About Us</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveSection('contact')}
          className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
            activeSection === 'contact'
              ? 'bg-[#0A9A63] text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <PhoneCall className="w-3.5 h-3.5" />
          <span>Contact Page</span>
        </button>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        
        {/* Courses Section */}
        {activeSection === 'courses' && (
          <div className="bg-white/95 rounded-2xl p-6 border border-emerald-200/80 shadow-xs space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
              <BookOpen className="w-4 h-4 text-[#086A47]" />
              <h2 className="text-sm font-bold text-[#0E2145]">Courses Page Header & Intros</h2>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Badge Pill Text
              </label>
              <input
                type="text"
                value={formData.courses.badge}
                onChange={(e) => setFormData({
                  ...formData,
                  courses: { ...formData.courses, badge: e.target.value }
                })}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-hidden focus:bg-white focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Main Page Heading (H1) *
              </label>
              <input
                type="text"
                required
                value={formData.courses.title}
                onChange={(e) => setFormData({
                  ...formData,
                  courses: { ...formData.courses, title: e.target.value }
                })}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-hidden focus:bg-white focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Introductory Subtitle *
              </label>
              <textarea
                rows={3}
                value={formData.courses.subtitle}
                onChange={(e) => setFormData({
                  ...formData,
                  courses: { ...formData.courses, subtitle: e.target.value }
                })}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 outline-hidden focus:bg-white focus:ring-2 focus:ring-emerald-500 leading-relaxed"
              />
            </div>
          </div>
        )}

        {/* Teachers Section */}
        {activeSection === 'teachers' && (
          <div className="bg-white/95 rounded-2xl p-6 border border-emerald-200/80 shadow-xs space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
              <Users className="w-4 h-4 text-[#086A47]" />
              <h2 className="text-sm font-bold text-[#0E2145]">Faculty & Teachers Page Header</h2>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Badge Pill Text
              </label>
              <input
                type="text"
                value={formData.teachers.badge}
                onChange={(e) => setFormData({
                  ...formData,
                  teachers: { ...formData.teachers, badge: e.target.value }
                })}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-hidden focus:bg-white focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Main Page Heading (H1) *
              </label>
              <input
                type="text"
                required
                value={formData.teachers.title}
                onChange={(e) => setFormData({
                  ...formData,
                  teachers: { ...formData.teachers, title: e.target.value }
                })}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-hidden focus:bg-white focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Introductory Subtitle *
              </label>
              <textarea
                rows={3}
                value={formData.teachers.subtitle}
                onChange={(e) => setFormData({
                  ...formData,
                  teachers: { ...formData.teachers, subtitle: e.target.value }
                })}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 outline-hidden focus:bg-white focus:ring-2 focus:ring-emerald-500 leading-relaxed"
              />
            </div>
          </div>
        )}

        {/* Fee Structure Section */}
        {activeSection === 'fee' && (
          <div className="bg-white/95 rounded-2xl p-6 border border-emerald-200/80 shadow-xs space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
              <DollarSign className="w-4 h-4 text-[#086A47]" />
              <h2 className="text-sm font-bold text-[#0E2145]">Fee Structure Page Text</h2>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Badge Pill Text
              </label>
              <input
                type="text"
                value={formData.fee.badge}
                onChange={(e) => setFormData({
                  ...formData,
                  fee: { ...formData.fee, badge: e.target.value }
                })}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-hidden focus:bg-white focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Main Page Heading (H1) *
              </label>
              <input
                type="text"
                required
                value={formData.fee.title}
                onChange={(e) => setFormData({
                  ...formData,
                  fee: { ...formData.fee, title: e.target.value }
                })}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-hidden focus:bg-white focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Introductory Subtitle *
              </label>
              <textarea
                rows={3}
                value={formData.fee.subtitle}
                onChange={(e) => setFormData({
                  ...formData,
                  fee: { ...formData.fee, subtitle: e.target.value }
                })}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 outline-hidden focus:bg-white focus:ring-2 focus:ring-emerald-500 leading-relaxed"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Satisfaction Guarantee Banner Text
              </label>
              <input
                type="text"
                value={formData.fee.guaranteeText}
                onChange={(e) => setFormData({
                  ...formData,
                  fee: { ...formData.fee, guaranteeText: e.target.value }
                })}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-hidden focus:bg-white focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>
        )}

        {/* Resources Section */}
        {activeSection === 'resources' && (
          <div className="bg-white/95 rounded-2xl p-6 border border-emerald-200/80 shadow-xs space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
              <Layers className="w-4 h-4 text-[#086A47]" />
              <h2 className="text-sm font-bold text-[#0E2145]">Resources & Library Page Text</h2>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Badge Pill Text
              </label>
              <input
                type="text"
                value={formData.resources.badge}
                onChange={(e) => setFormData({
                  ...formData,
                  resources: { ...formData.resources, badge: e.target.value }
                })}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-hidden focus:bg-white focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Main Page Heading (H1) *
              </label>
              <input
                type="text"
                required
                value={formData.resources.title}
                onChange={(e) => setFormData({
                  ...formData,
                  resources: { ...formData.resources, title: e.target.value }
                })}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-hidden focus:bg-white focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Introductory Subtitle *
              </label>
              <textarea
                rows={3}
                value={formData.resources.subtitle}
                onChange={(e) => setFormData({
                  ...formData,
                  resources: { ...formData.resources, subtitle: e.target.value }
                })}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 outline-hidden focus:bg-white focus:ring-2 focus:ring-emerald-500 leading-relaxed"
              />
            </div>
          </div>
        )}

        {/* Kids Zone Section */}
        {activeSection === 'kids' && (
          <div className="bg-white/95 rounded-2xl p-6 border border-emerald-200/80 shadow-xs space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
              <Smile className="w-4 h-4 text-[#086A47]" />
              <h2 className="text-sm font-bold text-[#0E2145]">Kids Zone Header & Text</h2>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Badge Pill Text
              </label>
              <input
                type="text"
                value={formData.kidsZone.badge}
                onChange={(e) => setFormData({
                  ...formData,
                  kidsZone: { ...formData.kidsZone, badge: e.target.value }
                })}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-hidden focus:bg-white focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Main Page Heading (H1) *
              </label>
              <input
                type="text"
                required
                value={formData.kidsZone.title}
                onChange={(e) => setFormData({
                  ...formData,
                  kidsZone: { ...formData.kidsZone, title: e.target.value }
                })}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-hidden focus:bg-white focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Introductory Subtitle *
              </label>
              <textarea
                rows={3}
                value={formData.kidsZone.subtitle}
                onChange={(e) => setFormData({
                  ...formData,
                  kidsZone: { ...formData.kidsZone, subtitle: e.target.value }
                })}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 outline-hidden focus:bg-white focus:ring-2 focus:ring-emerald-500 leading-relaxed"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Special Callout Note
              </label>
              <input
                type="text"
                value={formData.kidsZone.callout}
                onChange={(e) => setFormData({
                  ...formData,
                  kidsZone: { ...formData.kidsZone, callout: e.target.value }
                })}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-hidden focus:bg-white focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>
        )}

        {/* About Section */}
        {activeSection === 'about' && (
          <div className="bg-white/95 rounded-2xl p-6 border border-emerald-200/80 shadow-xs space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
              <Info className="w-4 h-4 text-[#086A47]" />
              <h2 className="text-sm font-bold text-[#0E2145]">About Us Page Text</h2>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Badge Pill Text
              </label>
              <input
                type="text"
                value={formData.about.badge}
                onChange={(e) => setFormData({
                  ...formData,
                  about: { ...formData.about, badge: e.target.value }
                })}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-hidden focus:bg-white focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Main Page Heading (H1) *
              </label>
              <input
                type="text"
                required
                value={formData.about.title}
                onChange={(e) => setFormData({
                  ...formData,
                  about: { ...formData.about, title: e.target.value }
                })}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-hidden focus:bg-white focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Introductory Subtitle *
              </label>
              <textarea
                rows={3}
                value={formData.about.subtitle}
                onChange={(e) => setFormData({
                  ...formData,
                  about: { ...formData.about, subtitle: e.target.value }
                })}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 outline-hidden focus:bg-white focus:ring-2 focus:ring-emerald-500 leading-relaxed"
              />
            </div>
          </div>
        )}

        {/* Contact Section */}
        {activeSection === 'contact' && (
          <div className="bg-white/95 rounded-2xl p-6 border border-emerald-200/80 shadow-xs space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
              <PhoneCall className="w-4 h-4 text-[#086A47]" />
              <h2 className="text-sm font-bold text-[#0E2145]">Contact Page Text</h2>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Badge Pill Text
              </label>
              <input
                type="text"
                value={formData.contact.badge}
                onChange={(e) => setFormData({
                  ...formData,
                  contact: { ...formData.contact, badge: e.target.value }
                })}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-hidden focus:bg-white focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Main Page Heading (H1) *
              </label>
              <input
                type="text"
                required
                value={formData.contact.title}
                onChange={(e) => setFormData({
                  ...formData,
                  contact: { ...formData.contact, title: e.target.value }
                })}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-hidden focus:bg-white focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Introductory Subtitle *
              </label>
              <textarea
                rows={3}
                value={formData.contact.subtitle}
                onChange={(e) => setFormData({
                  ...formData,
                  contact: { ...formData.contact, subtitle: e.target.value }
                })}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 outline-hidden focus:bg-white focus:ring-2 focus:ring-emerald-500 leading-relaxed"
              />
            </div>
          </div>
        )}

        {/* Save Bar */}
        <div className="sticky bottom-6 bg-[#0E2145] text-white p-4 rounded-2xl shadow-xl flex items-center justify-between z-30">
          <div className="flex items-center gap-2 text-xs text-emerald-200 font-medium">
            <Sparkles className="w-4 h-4 text-emerald-400" />
            <span>Updated text updates the public website immediately upon clicking Save.</span>
          </div>

          <button
            type="submit"
            className="px-6 py-2.5 bg-[#0A9A63] hover:bg-[#086A47] text-white text-xs font-bold rounded-xl shadow-md transition-all flex items-center gap-2 cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>Save Page Text Changes</span>
          </button>
        </div>

      </form>

    </div>
  );
};
