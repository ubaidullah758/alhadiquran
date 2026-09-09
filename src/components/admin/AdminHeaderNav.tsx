import React, { useState } from 'react';
import { 
  Compass, 
  Phone, 
  Mail, 
  Megaphone, 
  ExternalLink, 
  Save, 
  Eye, 
  Check, 
  Sparkles,
  ToggleLeft,
  ToggleRight,
  Menu,
  Layers
} from 'lucide-react';
import { useCms } from '../../context/CmsContext';
import { HeaderNavSettings, AnnouncementItem } from '../../types';

interface AdminHeaderNavProps {
  onShowToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

export const AdminHeaderNav: React.FC<AdminHeaderNavProps> = ({ onShowToast }) => {
  const { 
    headerNavSettings, 
    updateHeaderNavSettings, 
    announcement, 
    updateAnnouncement,
    contactSettings,
    updateContactSettings
  } = useCms();

  const [navFormData, setNavFormData] = useState<HeaderNavSettings>({ ...headerNavSettings });
  const [announceData, setAnnounceData] = useState<AnnouncementItem>({ ...announcement });

  const handleToggleNavItem = (id: string) => {
    setNavFormData(prev => ({
      ...prev,
      navItems: prev.navItems.map(item => 
        item.id === id ? { ...item, enabled: !item.enabled } : item
      )
    }));
  };

  const handleNavItemLabelChange = (id: string, newLabel: string) => {
    setNavFormData(prev => ({
      ...prev,
      navItems: prev.navItems.map(item => 
        item.id === id ? { ...item, label: newLabel } : item
      )
    }));
  };

  const handleSaveAll = async (e: React.FormEvent) => {
    e.preventDefault();
    await Promise.all([
      updateHeaderNavSettings(navFormData),
      updateAnnouncement(announceData),
      updateContactSettings({
        displayPhone: navFormData.phoneDisplay,
        primaryPhone: navFormData.phoneDisplay,
        primaryEmail: navFormData.emailDisplay
      })
    ]);
    onShowToast('Header and navigation settings saved successfully!', 'success');
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-white/95 rounded-2xl p-6 border border-emerald-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Compass className="w-5 h-5 text-[#086A47]" />
            <h1 className="text-xl font-extrabold text-[#0E2145]">Headers & Navigation Controls</h1>
          </div>
          <p className="text-xs text-slate-600 mt-1 font-medium">
            Manage top utility contact bar, global announcement banner, navigation links, and primary header call-to-action button.
          </p>
        </div>
      </div>

      <form onSubmit={handleSaveAll} className="space-y-6">
        
        {/* Top Utility Contact Bar */}
        <div className="bg-white/95 rounded-2xl p-6 border border-emerald-200/80 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#086A47]" />
              <h2 className="text-sm font-bold text-[#0E2145]">Top Utility Bar & Contact Display</h2>
            </div>
            
            <button
              type="button"
              onClick={() => setNavFormData(prev => ({ ...prev, topBarEnabled: !prev.topBarEnabled }))}
              className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer"
            >
              <span>{navFormData.topBarEnabled ? 'Bar Visible' : 'Bar Hidden'}</span>
              {navFormData.topBarEnabled ? (
                <ToggleRight className="w-6 h-6 text-[#0A9A63]" />
              ) : (
                <ToggleLeft className="w-6 h-6 text-slate-400" />
              )}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Header Display Phone Number *
              </label>
              <input
                type="text"
                value={navFormData.phoneDisplay}
                onChange={(e) => setNavFormData({ ...navFormData, phoneDisplay: e.target.value })}
                placeholder="+92 332 4875992"
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-hidden focus:bg-white focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Header Display Email *
              </label>
              <input
                type="email"
                value={navFormData.emailDisplay}
                onChange={(e) => setNavFormData({ ...navFormData, emailDisplay: e.target.value })}
                placeholder="alhadiquran.com@gmail.com"
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-hidden focus:bg-white focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>
        </div>

        {/* Global Announcement Banner */}
        <div className="bg-white/95 rounded-2xl p-6 border border-emerald-200/80 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <Megaphone className="w-4 h-4 text-[#086A47]" />
              <h2 className="text-sm font-bold text-[#0E2145]">Global Announcement Banner</h2>
            </div>
            
            <button
              type="button"
              onClick={() => setAnnounceData(prev => ({ ...prev, enabled: !prev.enabled }))}
              className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer"
            >
              <span>{announceData.enabled ? 'Announcement Active' : 'Announcement Disabled'}</span>
              {announceData.enabled ? (
                <ToggleRight className="w-6 h-6 text-[#0A9A63]" />
              ) : (
                <ToggleLeft className="w-6 h-6 text-slate-400" />
              )}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Badge Text
              </label>
              <input
                type="text"
                value={announceData.badge}
                onChange={(e) => setAnnounceData({ ...announceData, badge: e.target.value })}
                placeholder="NEW ADMISSIONS OPEN"
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-hidden focus:bg-white focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Announcement Message Text *
              </label>
              <input
                type="text"
                value={announceData.text}
                onChange={(e) => setAnnounceData({ ...announceData, text: e.target.value })}
                placeholder="Special Ramadan & New Student Discount: 3 Days Free 1-on-1 Trial!"
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-hidden focus:bg-white focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Announcement Button Text
              </label>
              <input
                type="text"
                value={announceData.linkText || ''}
                onChange={(e) => setAnnounceData({ ...announceData, linkText: e.target.value })}
                placeholder="Book Free Trial"
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-hidden focus:bg-white focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Announcement Link Target URL
              </label>
              <input
                type="text"
                value={announceData.linkUrl || ''}
                onChange={(e) => setAnnounceData({ ...announceData, linkUrl: e.target.value })}
                placeholder="/courses/"
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-hidden focus:bg-white focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>
        </div>

        {/* Primary Header CTA Button */}
        <div className="bg-white/95 rounded-2xl p-6 border border-emerald-200/80 shadow-xs space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
            <Sparkles className="w-4 h-4 text-[#086A47]" />
            <h2 className="text-sm font-bold text-[#0E2145]">Header Action Button (CTA)</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Button Label *
              </label>
              <input
                type="text"
                value={navFormData.ctaButtonText}
                onChange={(e) => setNavFormData({ ...navFormData, ctaButtonText: e.target.value })}
                placeholder="Book Free Trial"
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-hidden focus:bg-white focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Button Destination Route / URL
              </label>
              <input
                type="text"
                value={navFormData.ctaButtonUrl}
                onChange={(e) => setNavFormData({ ...navFormData, ctaButtonUrl: e.target.value })}
                placeholder="/courses/ or open_trial_modal"
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-hidden focus:bg-white focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>
        </div>

        {/* Navigation Menu Items */}
        <div className="bg-white/95 rounded-2xl p-6 border border-emerald-200/80 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <Menu className="w-4 h-4 text-[#086A47]" />
              <h2 className="text-sm font-bold text-[#0E2145]">Main Navigation Menu Links</h2>
            </div>
            <span className="text-[11px] text-slate-500 font-medium">
              Toggle visibility and edit display labels
            </span>
          </div>

          <div className="space-y-3">
            {navFormData.navItems.map((item) => (
              <div 
                key={item.id}
                className="flex items-center justify-between gap-4 p-3.5 rounded-xl border border-slate-200 bg-slate-50/70"
              >
                <div className="flex items-center gap-3 flex-1">
                  <span className="text-xs font-mono text-slate-400 w-24 shrink-0">
                    {item.path}
                  </span>
                  <input
                    type="text"
                    value={item.label}
                    onChange={(e) => handleNavItemLabelChange(item.id, e.target.value)}
                    className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-800 outline-hidden focus:ring-2 focus:ring-emerald-500 flex-1 max-w-xs"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => handleToggleNavItem(item.id)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    item.enabled
                      ? 'bg-emerald-100 text-[#086A47] hover:bg-emerald-200'
                      : 'bg-slate-200 text-slate-600 hover:bg-slate-300'
                  }`}
                >
                  {item.enabled ? 'Enabled in Menu' : 'Hidden from Menu'}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Save Action Bar */}
        <div className="sticky bottom-6 bg-[#0E2145] text-white p-4 rounded-2xl shadow-xl flex items-center justify-between z-30">
          <div className="flex items-center gap-2 text-xs text-emerald-200 font-medium">
            <Sparkles className="w-4 h-4 text-emerald-400" />
            <span>Changes take effect immediately across all visitors and pages upon saving.</span>
          </div>

          <button
            type="submit"
            className="px-6 py-2.5 bg-[#0A9A63] hover:bg-[#086A47] text-white text-xs font-bold rounded-xl shadow-md transition-all flex items-center gap-2 cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>Save Header & Navigation Settings</span>
          </button>
        </div>

      </form>

    </div>
  );
};
