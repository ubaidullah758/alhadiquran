import React, { useState } from 'react';
import { 
  Smile, 
  Gamepad2, 
  FileText, 
  Sparkles, 
  Star, 
  Volume2, 
  VolumeX, 
  Save, 
  ExternalLink,
  CheckCircle2,
  Trophy
} from 'lucide-react';
import { useCms } from '../../context/CmsContext';
import { KidsZoneSettings } from '../../types';

interface AdminKidsZoneProps {
  onShowToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

export const AdminKidsZone: React.FC<AdminKidsZoneProps> = ({ onShowToast }) => {
  const { kidsZoneSettings, updateKidsZoneSettings } = useCms();
  const [formData, setFormData] = useState<KidsZoneSettings>({ ...kidsZoneSettings });

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateKidsZoneSettings(formData);
    onShowToast('Kids Zone settings saved successfully!', 'success');
  };

  return (
    <div className="space-y-6">
      
      {/* Top Header */}
      <div className="bg-white/95 rounded-2xl p-6 border border-emerald-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Smile className="w-5 h-5 text-[#086A47]" />
            <h1 className="text-xl font-extrabold text-[#0E2145]">Kids Zone & Activities Manager</h1>
          </div>
          <p className="text-xs text-slate-600 mt-1 font-medium">
            Configure learning gamification, audio sound effects, star reward milestones, and interactive module highlights.
          </p>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        
        {/* Header & Hero Content */}
        <div className="bg-white/95 rounded-2xl p-6 border border-emerald-200/80 shadow-xs space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
            <Sparkles className="w-4 h-4 text-[#086A47]" />
            <h2 className="text-sm font-bold text-[#0E2145]">Kids Zone Hero Presentation</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Badge Eyebrow Text
              </label>
              <input
                type="text"
                value={formData.heroBadge}
                onChange={(e) => setFormData({ ...formData, heroBadge: e.target.value })}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-hidden focus:bg-white focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Main Kids Heading *
              </label>
              <input
                type="text"
                required
                value={formData.heroHeading}
                onChange={(e) => setFormData({ ...formData, heroHeading: e.target.value })}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-hidden focus:bg-white focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">
              Hero Description Text *
            </label>
            <textarea
              rows={2}
              required
              value={formData.heroSubheading}
              onChange={(e) => setFormData({ ...formData, heroSubheading: e.target.value })}
              className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 outline-hidden focus:bg-white focus:ring-2 focus:ring-emerald-500 leading-relaxed"
            />
          </div>
        </div>

        {/* Gamification & Audio Settings */}
        <div className="bg-white/95 rounded-2xl p-6 border border-emerald-200/80 shadow-xs space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
            <Trophy className="w-4 h-4 text-[#086A47]" />
            <h2 className="text-sm font-bold text-[#0E2145]">Gamification & Star Rewards</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-slate-800">Celebration Audio Effects</p>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Play cheerful chimes when kids flip cards or solve worksheet items
                </p>
              </div>

              <button
                type="button"
                onClick={() => setFormData({ ...formData, enableAudioEffects: !formData.enableAudioEffects })}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
                  formData.enableAudioEffects
                    ? 'bg-emerald-100 text-[#086A47]'
                    : 'bg-slate-200 text-slate-600'
                }`}
              >
                {formData.enableAudioEffects ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                <span>{formData.enableAudioEffects ? 'Audio Enabled' : 'Muted'}</span>
              </button>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Celebration Star Goal (Cards/Worksheets needed for Trophy)
              </label>
              <input
                type="number"
                min={1}
                max={50}
                value={formData.starRewardGoal}
                onChange={(e) => setFormData({ ...formData, starRewardGoal: parseInt(e.target.value, 10) || 10 })}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-hidden focus:bg-white focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>
        </div>

        {/* Live Modules Overview */}
        <div className="bg-white/95 rounded-2xl p-6 border border-emerald-200/80 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100">
            <h2 className="text-sm font-bold text-[#0E2145]">Active Kids Learning Modules</h2>
            <span className="text-[11px] text-emerald-700 bg-emerald-100 font-bold px-2 py-0.5 rounded-full">
              Live in Browser
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-3.5 rounded-xl border border-slate-200 bg-emerald-50/50">
              <div className="flex items-center gap-2 mb-1">
                <Gamepad2 className="w-4 h-4 text-[#086A47]" />
                <span className="text-xs font-bold text-[#0E2145]">8 Islamic Games</span>
              </div>
              <p className="text-[11px] text-slate-600">
                Salah Match, 5 Pillars, Arabic Alphabet, Good Deeds, Wudu Steps.
              </p>
            </div>

            <div className="p-3.5 rounded-xl border border-slate-200 bg-blue-50/50">
              <div className="flex items-center gap-2 mb-1">
                <FileText className="w-4 h-4 text-blue-600" />
                <span className="text-xs font-bold text-[#0E2145]">3D Flip Worksheets</span>
              </div>
              <p className="text-[11px] text-slate-600">
                Arabic tracing, letters, numbers, daily Duas, and Salah flashcards with stars.
              </p>
            </div>

            <div className="p-3.5 rounded-xl border border-slate-200 bg-amber-50/50">
              <div className="flex items-center gap-2 mb-1">
                <Star className="w-4 h-4 text-amber-500" />
                <span className="text-xs font-bold text-[#0E2145]">Kids Islamic Quizzes</span>
              </div>
              <p className="text-[11px] text-slate-600">
                7 child-friendly multiple choice challenges with immediate grading.
              </p>
            </div>
          </div>
        </div>

        {/* Save Bar */}
        <div className="sticky bottom-6 bg-[#0E2145] text-white p-4 rounded-2xl shadow-xl flex items-center justify-between z-30">
          <div className="flex items-center gap-2 text-xs text-emerald-200 font-medium">
            <Sparkles className="w-4 h-4 text-emerald-400" />
            <span>Changes take effect immediately on /kids-zone/ upon saving.</span>
          </div>

          <button
            type="submit"
            className="px-6 py-2.5 bg-[#0A9A63] hover:bg-[#086A47] text-white text-xs font-bold rounded-xl shadow-md transition-all flex items-center gap-2 cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>Save Kids Zone Settings</span>
          </button>
        </div>

      </form>

    </div>
  );
};
