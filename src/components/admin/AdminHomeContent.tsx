import React, { useState } from 'react';
import { 
  Home, 
  Sparkles, 
  BookOpen, 
  BarChart3, 
  Award, 
  Globe, 
  Check, 
  Save,
  Upload,
  Camera,
  Image as ImageIcon
} from 'lucide-react';
import { SiteSettings } from '../../types';
import { useCms } from '../../context/CmsContext';

interface AdminHomeContentProps {
  onShowToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

export const AdminHomeContent: React.FC<AdminHomeContentProps> = ({ onShowToast }) => {
  const { siteSettings, updateSiteSettings } = useCms();
  const [formData, setFormData] = useState<SiteSettings>({ ...siteSettings });

  const handleHeroFileUpload = (file?: File) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (e) => {
      const dataUrl = e.target?.result as string;
      if (dataUrl) {
        setFormData(prev => ({ ...prev, heroImageUrl: dataUrl }));
        localStorage.setItem('alhadi_custom_hero_image', dataUrl);
        try {
          await fetch('/api/upload-hero', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ image: dataUrl })
          });
        } catch {
          // ignore
        }
        onShowToast('Hero photo loaded and cached successfully!', 'success');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateSiteSettings(formData);
    if (formData.heroImageUrl) {
      localStorage.setItem('alhadi_custom_hero_image', formData.heroImageUrl);
    }
    onShowToast('Homepage content & statistics updated successfully!', 'success');
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-white/95 rounded-2xl p-6 border border-emerald-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Home className="w-5 h-5 text-[#086A47]" />
            <h1 className="text-xl font-extrabold text-[#0E2145]">Homepage Content & Statistics</h1>
          </div>
          <p className="text-xs text-slate-600 mt-1 font-medium">
            Customize hero headline, statistics numbers, the featured Quranic Ayah of the day, and mission vision.
          </p>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        
        {/* Hero Section Content */}
        <div className="bg-white/95 rounded-2xl p-6 border border-emerald-200/80 shadow-xs space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
            <Sparkles className="w-4 h-4 text-[#086A47]" />
            <h2 className="text-sm font-bold text-[#0E2145]">Hero Section Copy</h2>
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">
              Hero Top Badge Text
            </label>
            <input
              type="text"
              value={formData.heroBadge}
              onChange={(e) => setFormData({ ...formData, heroBadge: e.target.value })}
              placeholder="✨ Premier Online Quran Academy"
              className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-hidden"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">
              Main Hero Heading (H1) *
            </label>
            <input
              type="text"
              required
              value={formData.heroHeading}
              onChange={(e) => setFormData({ ...formData, heroHeading: e.target.value })}
              placeholder="Learn the Holy Quran Online with Certified Tutors"
              className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-hidden"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">
              Hero Subheading Description
            </label>
            <textarea
              rows={3}
              value={formData.heroSubheading}
              onChange={(e) => setFormData({ ...formData, heroSubheading: e.target.value })}
              placeholder="Authentic 1-on-1 Quran, Tajweed, Hifz, and Islamic Studies..."
              className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-hidden"
            />
          </div>

          {/* Hero Featured Photo Manager */}
          <div className="pt-3 border-t border-slate-100 space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-[#0E2145] flex items-center gap-1.5">
                <ImageIcon className="w-4 h-4 text-[#0A9A63]" />
                <span>Featured Hero Photo (Kids in Class)</span>
              </label>
              {formData.heroImageUrl && formData.heroImageUrl !== '/hero-pic.png' && (
                <button
                  type="button"
                  onClick={() => {
                    setFormData(prev => ({ ...prev, heroImageUrl: '/hero-pic.png' }));
                    localStorage.removeItem('alhadi_custom_hero_image');
                    onShowToast('Reset to default hero photo', 'info');
                  }}
                  className="text-[11px] text-rose-600 font-semibold hover:underline"
                >
                  Reset Photo
                </button>
              )}
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-200">
              <div className="w-32 h-20 rounded-xl overflow-hidden bg-slate-200 border border-slate-300 shrink-0 relative group">
                <img
                  src={formData.heroImageUrl || '/hero-pic.png'}
                  alt="Hero Preview"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-1 w-full space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <label className="px-3.5 py-2 rounded-xl bg-[#0A9A63] hover:bg-[#086A47] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-2xs transition-colors">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload 'hero pic.png'</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) handleHeroFileUpload(f);
                      }}
                      className="hidden"
                    />
                  </label>
                  <span className="text-[11px] text-slate-500">
                    Supports PNG, JPG, or WebP.
                  </span>
                </div>

                <input
                  type="text"
                  value={formData.heroImageUrl || ''}
                  onChange={(e) => setFormData({ ...formData, heroImageUrl: e.target.value })}
                  placeholder="Or paste image URL (e.g. /hero-pic.png)"
                  className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-700 outline-hidden"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Statistics Numbers */}
        <div className="bg-white/95 rounded-2xl p-6 border border-emerald-200/80 shadow-xs space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
            <BarChart3 className="w-4 h-4 text-[#086A47]" />
            <h2 className="text-sm font-bold text-[#0E2145]">Academy Statistics & Metrics</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Active Students
              </label>
              <input
                type="text"
                value={formData.stats.studentsCount}
                onChange={(e) => setFormData({
                  ...formData,
                  stats: { ...formData.stats, studentsCount: e.target.value }
                })}
                placeholder="1,000+"
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 outline-hidden"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Countries Reached
              </label>
              <input
                type="text"
                value={formData.stats.countriesCount}
                onChange={(e) => setFormData({
                  ...formData,
                  stats: { ...formData.stats, countriesCount: e.target.value }
                })}
                placeholder="25+"
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 outline-hidden"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Satisfaction Rate
              </label>
              <input
                type="text"
                value={formData.stats.satisfactionRate}
                onChange={(e) => setFormData({
                  ...formData,
                  stats: { ...formData.stats, satisfactionRate: e.target.value }
                })}
                placeholder="99%"
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 outline-hidden"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Certified Teachers
              </label>
              <input
                type="text"
                value={formData.stats.certifiedTeachersCount}
                onChange={(e) => setFormData({
                  ...formData,
                  stats: { ...formData.stats, certifiedTeachersCount: e.target.value }
                })}
                placeholder="50+"
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 outline-hidden"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Hifz Graduates
              </label>
              <input
                type="text"
                value={formData.stats.hifzGraduates || '120+'}
                onChange={(e) => setFormData({
                  ...formData,
                  stats: { ...formData.stats, hifzGraduates: e.target.value }
                })}
                placeholder="120+"
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 outline-hidden"
              />
            </div>
          </div>
        </div>

        {/* Daily Quranic Ayah */}
        <div className="bg-white/95 rounded-2xl p-6 border border-emerald-200/80 shadow-xs space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
            <BookOpen className="w-4 h-4 text-[#086A47]" />
            <h2 className="text-sm font-bold text-[#0E2145]">Featured Quranic Ayah of the Day</h2>
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">
              Arabic Ayah Text (with Tashkeel)
            </label>
            <input
              type="text"
              dir="rtl"
              value={formData.dailyAyah.arabic}
              onChange={(e) => setFormData({
                ...formData,
                dailyAyah: { ...formData.dailyAyah, arabic: e.target.value }
              })}
              placeholder="وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا"
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-base font-serif text-slate-900 outline-hidden text-right"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="text-xs font-bold text-slate-700 block mb-1">
                English Translation
              </label>
              <input
                type="text"
                value={formData.dailyAyah.translation}
                onChange={(e) => setFormData({
                  ...formData,
                  dailyAyah: { ...formData.dailyAyah, translation: e.target.value }
                })}
                placeholder="And recite the Quran with measured recitation."
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-hidden"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Surah & Ayah Reference
              </label>
              <input
                type="text"
                value={formData.dailyAyah.surahRef}
                onChange={(e) => setFormData({
                  ...formData,
                  dailyAyah: { ...formData.dailyAyah, surahRef: e.target.value }
                })}
                placeholder="Surah Al-Muzzammil (73:4)"
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-hidden"
              />
            </div>
          </div>
        </div>

        {/* Vision & Mission */}
        <div className="bg-white/95 rounded-2xl p-6 border border-emerald-200/80 shadow-xs space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
            <Globe className="w-4 h-4 text-[#086A47]" />
            <h2 className="text-sm font-bold text-[#0E2145]">Academy Vision & Mission</h2>
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">
              Academy Vision
            </label>
            <textarea
              rows={2}
              value={formData.aboutVision}
              onChange={(e) => setFormData({ ...formData, aboutVision: e.target.value })}
              className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-hidden"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">
              Academy Mission
            </label>
            <textarea
              rows={2}
              value={formData.aboutMission}
              onChange={(e) => setFormData({ ...formData, aboutMission: e.target.value })}
              className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-hidden"
            />
          </div>
        </div>

        {/* Submit */}
        <div className="flex justify-end">
          <button
            type="submit"
            className="px-6 py-2.5 bg-[#0A9A63] hover:bg-[#086A47] text-white text-xs font-bold rounded-xl shadow-xs cursor-pointer inline-flex items-center gap-2 transition-colors"
          >
            <Save className="w-4 h-4" />
            <span>Save All Homepage Changes</span>
          </button>
        </div>

      </form>

    </div>
  );
};
