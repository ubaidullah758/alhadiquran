import React, { useState } from 'react';
import { 
  Megaphone, 
  Sparkles, 
  Check, 
  Eye, 
  ExternalLink, 
  AlertCircle, 
  ToggleLeft, 
  ToggleRight 
} from 'lucide-react';
import { AnnouncementItem } from '../../types';
import { useCms } from '../../context/CmsContext';

interface AdminAnnouncementsProps {
  onShowToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

export const AdminAnnouncements: React.FC<AdminAnnouncementsProps> = ({ onShowToast }) => {
  const { announcement, updateAnnouncement } = useCms();
  const [formData, setFormData] = useState<AnnouncementItem>({ ...announcement });

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateAnnouncement(formData);
    onShowToast('Announcement settings updated and live on public site!', 'success');
  };

  const getThemeClass = (type: AnnouncementItem['type']) => {
    switch (type) {
      case 'promo': return 'from-[#0E2145] via-[#086A47] to-[#0A9A63] text-white';
      case 'alert': return 'from-amber-900 via-amber-800 to-amber-700 text-white';
      case 'info': return 'from-[#13284E] via-[#1A3A6D] to-[#254B8C] text-white';
      default: return 'from-[#0E2145] to-[#0A9A63] text-white';
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-white/95 rounded-2xl p-6 border border-emerald-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Megaphone className="w-5 h-5 text-[#086A47]" />
            <h1 className="text-xl font-extrabold text-[#0E2145]">Public Announcement Banner</h1>
          </div>
          <p className="text-xs text-slate-600 mt-1 font-medium">
            Broadcast promotional offers, new admissions, holiday timings, or emergency updates at the top of every page.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            const nextState = !formData.enabled;
            setFormData({ ...formData, enabled: nextState });
            updateAnnouncement({ enabled: nextState });
            onShowToast(nextState ? 'Banner activated' : 'Banner disabled', 'info');
          }}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer inline-flex items-center gap-2 ${
            formData.enabled
              ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs'
              : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
          }`}
        >
          {formData.enabled ? <ToggleRight className="w-4 h-4" /> : <ToggleLeft className="w-4 h-4" />}
          <span>{formData.enabled ? 'Banner is Visible (Live)' : 'Banner is Hidden'}</span>
        </button>
      </div>

      {/* Live Preview Box */}
      <div className="bg-white/95 rounded-2xl p-6 border border-emerald-200/80 shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
            <Eye className="w-4 h-4 text-[#086A47]" />
            <span>Live Header Preview</span>
          </span>
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${formData.enabled ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-500'}`}>
            {formData.enabled ? 'Active on Public Site' : 'Hidden'}
          </span>
        </div>

        <div className={`p-3.5 rounded-xl bg-gradient-to-r ${getThemeClass(formData.type)} shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3 text-xs`}>
          <div className="flex flex-wrap items-center gap-2 justify-center sm:justify-start text-center sm:text-left">
            <span className="px-2 py-0.5 rounded-md bg-amber-400 text-slate-950 font-extrabold text-[10px] uppercase tracking-wider">
              {formData.badge || 'NOTICE'}
            </span>
            <span className="font-medium text-slate-100">
              {formData.text || 'Your announcement message goes here...'}
            </span>
          </div>

          {formData.highlightText && (
            <div className="inline-flex items-center gap-1 text-emerald-200 font-bold underline cursor-pointer text-xs shrink-0">
              <span>{formData.highlightText}</span>
              <ExternalLink className="w-3 h-3" />
            </div>
          )}
        </div>
      </div>

      {/* Edit Form */}
      <form onSubmit={handleSave} className="bg-white/95 rounded-2xl p-6 border border-emerald-200/80 shadow-xs space-y-4">
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">
              Badge Label (e.g. ADMISSIONS OPEN / RAMADAN TIMINGS)
            </label>
            <input
              type="text"
              value={formData.badge}
              onChange={(e) => setFormData({ ...formData, badge: e.target.value })}
              placeholder="e.g. SPECIAL OFFER"
              className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-hidden focus:bg-white focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">
              Banner Color Theme
            </label>
            <select
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value as any })}
              className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-hidden"
            >
              <option value="promo">Emerald & Navy (Promotional)</option>
              <option value="info">Navy Blue (Informational)</option>
              <option value="alert">Warm Amber / Gold (High Priority Alert)</option>
            </select>
          </div>
        </div>

        <div>
          <label className="text-xs font-bold text-slate-700 block mb-1">
            Announcement Message *
          </label>
          <textarea
            rows={2}
            required
            value={formData.text}
            onChange={(e) => setFormData({ ...formData, text: e.target.value })}
            placeholder="Al Hadi Quran Academy is welcoming new students worldwide. 3-Day Free Trial available!"
            className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-hidden focus:bg-white focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">
              Call-to-Action Link Text
            </label>
            <input
              type="text"
              value={formData.highlightText || ''}
              onChange={(e) => setFormData({ ...formData, highlightText: e.target.value })}
              placeholder="e.g. Book Free Trial / View Classes"
              className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-hidden"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">
              Destination URL Path
            </label>
            <input
              type="text"
              value={formData.linkUrl || ''}
              onChange={(e) => setFormData({ ...formData, linkUrl: e.target.value })}
              placeholder="/courses/ or /contact/ or https://wa.me/..."
              className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-hidden"
            />
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 flex items-center justify-end">
          <button
            type="submit"
            className="px-6 py-2.5 bg-[#0A9A63] hover:bg-[#086A47] text-white text-xs font-bold rounded-xl shadow-xs cursor-pointer transition-colors"
          >
            Save Announcement Changes
          </button>
        </div>

      </form>

    </div>
  );
};
