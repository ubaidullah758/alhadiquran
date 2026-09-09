import React, { useState } from 'react';
import { 
  PhoneCall, 
  Mail, 
  MapPin, 
  Clock, 
  Share2, 
  Send, 
  Save, 
  CheckCircle2,
  Globe
} from 'lucide-react';
import { ContactSettings } from '../../types';
import { useCms } from '../../context/CmsContext';

interface AdminContactProps {
  onShowToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

export const AdminContact: React.FC<AdminContactProps> = ({ onShowToast }) => {
  const { contactSettings, updateContactSettings } = useCms();
  const [formData, setFormData] = useState<ContactSettings>({ ...contactSettings });

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Auto sync wa.me URL if number changed
    const cleanWhatsApp = formData.whatsappNumber.replace(/[^0-9]/g, '');
    const updatedWithUrl = {
      ...formData,
      whatsappDirectUrl: `https://wa.me/${cleanWhatsApp}`
    };

    await updateContactSettings(updatedWithUrl);
    setFormData(updatedWithUrl);
    onShowToast('Contact and communication info updated across the website!', 'success');
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-white/95 rounded-2xl p-6 border border-emerald-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <PhoneCall className="w-5 h-5 text-[#086A47]" />
            <h1 className="text-xl font-extrabold text-[#0E2145]">Contact & Academy Details</h1>
          </div>
          <p className="text-xs text-slate-600 mt-1 font-medium">
            Manage your official WhatsApp inquiry number, admissions email, physical campus address, and social links.
          </p>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        
        {/* Phone & WhatsApp */}
        <div className="bg-white/95 rounded-2xl p-6 border border-emerald-200/80 shadow-xs space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
            <Send className="w-4 h-4 text-[#086A47]" />
            <h2 className="text-sm font-bold text-[#0E2145]">WhatsApp & Direct Calling</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                WhatsApp Number (Digits with Country Code) *
              </label>
              <input
                type="text"
                required
                value={formData.whatsappNumber}
                onChange={(e) => setFormData({ ...formData, whatsappNumber: e.target.value })}
                placeholder="e.g. 923324875992"
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-hidden focus:bg-white focus:ring-2 focus:ring-emerald-500"
              />
              <span className="text-[11px] text-slate-500 mt-1 block">
                Direct WhatsApp link is generated automatically: https://wa.me/{formData.whatsappNumber.replace(/[^0-9]/g, '')}
              </span>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Display Phone Number (Formatted for reading)
              </label>
              <input
                type="text"
                value={formData.displayPhone}
                onChange={(e) => setFormData({ ...formData, displayPhone: e.target.value })}
                placeholder="e.g. +92 332 4875992"
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-hidden"
              />
            </div>
          </div>
        </div>

        {/* Email Addresses */}
        <div className="bg-white/95 rounded-2xl p-6 border border-emerald-200/80 shadow-xs space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
            <Mail className="w-4 h-4 text-[#086A47]" />
            <h2 className="text-sm font-bold text-[#0E2145]">Email Communication</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Primary Support Email *
              </label>
              <input
                type="email"
                required
                value={formData.primaryEmail}
                onChange={(e) => setFormData({ ...formData, primaryEmail: e.target.value })}
                placeholder="alhadiquran.com@gmail.com"
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-hidden focus:bg-white focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Admissions Department Email
              </label>
              <input
                type="email"
                value={formData.admissionsEmail}
                onChange={(e) => setFormData({ ...formData, admissionsEmail: e.target.value })}
                placeholder="admissions@alhadiquran.com"
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-hidden"
              />
            </div>
          </div>
        </div>

        {/* Physical Office & Timings */}
        <div className="bg-white/95 rounded-2xl p-6 border border-emerald-200/80 shadow-xs space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
            <MapPin className="w-4 h-4 text-[#086A47]" />
            <h2 className="text-sm font-bold text-[#0E2145]">Location & Office Timings</h2>
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">
              Academy Office Address
            </label>
            <input
              type="text"
              value={formData.officeAddress}
              onChange={(e) => setFormData({ ...formData, officeAddress: e.target.value })}
              placeholder="F-6/4 Blue Area Islamabad"
              className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-hidden"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">
              Support / Office Hours
            </label>
            <input
              type="text"
              value={formData.officeHours}
              onChange={(e) => setFormData({ ...formData, officeHours: e.target.value })}
              placeholder="24 Hours / 7 Days a Week (Worldwide Timezones Covered)"
              className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-hidden"
            />
          </div>
        </div>

        {/* Social Links */}
        <div className="bg-white/95 rounded-2xl p-6 border border-emerald-200/80 shadow-xs space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
            <Share2 className="w-4 h-4 text-[#086A47]" />
            <h2 className="text-sm font-bold text-[#0E2145]">Official Social Media Links</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Facebook Page URL
              </label>
              <input
                type="text"
                value={formData.socialLinks.facebook || ''}
                onChange={(e) => setFormData({
                  ...formData,
                  socialLinks: { ...formData.socialLinks, facebook: e.target.value }
                })}
                placeholder="https://facebook.com/..."
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-hidden"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Instagram Profile URL
              </label>
              <input
                type="text"
                value={formData.socialLinks.instagram || ''}
                onChange={(e) => setFormData({
                  ...formData,
                  socialLinks: { ...formData.socialLinks, instagram: e.target.value }
                })}
                placeholder="https://instagram.com/..."
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-hidden"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                YouTube Channel URL
              </label>
              <input
                type="text"
                value={formData.socialLinks.youtube || ''}
                onChange={(e) => setFormData({
                  ...formData,
                  socialLinks: { ...formData.socialLinks, youtube: e.target.value }
                })}
                placeholder="https://youtube.com/..."
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-hidden"
              />
            </div>
          </div>
        </div>

        {/* Submit */}
        <div className="flex justify-end">
          <button
            type="submit"
            className="px-6 py-2.5 bg-[#0A9A63] hover:bg-[#086A47] text-white text-xs font-bold rounded-xl shadow-xs cursor-pointer inline-flex items-center gap-2 transition-colors"
          >
            <Save className="w-4 h-4" />
            <span>Save Contact Settings</span>
          </button>
        </div>

      </form>

    </div>
  );
};
