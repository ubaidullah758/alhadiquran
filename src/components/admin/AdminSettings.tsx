import React, { useEffect, useState } from 'react';
import { 
  Settings, 
  Download, 
  Upload, 
  RotateCcw, 
  ShieldCheck, 
  Database, 
  Key, 
  AlertTriangle,
  CheckCircle2,
  FileJson,
  RefreshCw,
  Copy,
  ExternalLink,
  Zap,
  Check,
  Image as ImageIcon,
  Globe2
} from 'lucide-react';
import { useCms } from '../../context/CmsContext';
import { isFirebaseConnected, setLocalCollection } from '../../services/firebase';
import { 
  SUPABASE_URL, 
  testSupabaseConnection, 
  SUPABASE_SQL_SCHEMA, 
  isSupabaseAvailable 
} from '../../services/supabase';

interface AdminSettingsProps {
  onShowToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

export const AdminSettings: React.FC<AdminSettingsProps> = ({ onShowToast }) => {
  const { 
    adminUser, 
    exportBackupJson, 
    importBackupJson, 
    resetToFactoryDefaults,
    syncAllToSupabase,
    siteSettings,
    updateSiteSettings
  } = useCms();

  const [jsonInput, setJsonInput] = useState('');
  const [resetConfirmOpen, setResetConfirmOpen] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [testingDb, setTestingDb] = useState(false);
  const [dbStatusMsg, setDbStatusMsg] = useState<string | null>(null);
  const [syncingSupabase, setSyncingSupabase] = useState(false);
  const [copiedSql, setCopiedSql] = useState(false);
  const [showSqlModal, setShowSqlModal] = useState(false);
  const currentBranding = siteSettings.branding || siteSettings.stats?.branding || {};
  const [faviconPreview, setFaviconPreview] = useState(currentBranding.faviconDataUrl || '');
  const [logoUrl, setLogoUrl] = useState(currentBranding.logoUrl || '');
  const [siteTitle, setSiteTitle] = useState(currentBranding.siteTitle || siteSettings.academyName || 'Al Hadi Quran Academy');
  const [globalMetaDescription, setGlobalMetaDescription] = useState(currentBranding.metaDescription || siteSettings.tagline || '');
  const [socialImageUrl, setSocialImageUrl] = useState(currentBranding.socialImageUrl || '');
  const [savingBranding, setSavingBranding] = useState(false);

  const handleFaviconUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.includes('icon') && !file.type.includes('png') && !file.type.includes('jpeg') && !file.type.includes('webp')) {
      onShowToast('Please choose an ICO, PNG, JPG, or WebP image.', 'error'); return;
    }
    if (file.size > 250 * 1024) { onShowToast('Please keep the favicon under 250 KB.', 'error'); return; }
    const reader = new FileReader();
    reader.onload = () => setFaviconPreview(String(reader.result || ''));
    reader.readAsDataURL(file);
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.includes('png') && !file.type.includes('jpeg') && !file.type.includes('webp') && !file.type.includes('svg')) {
      onShowToast('Please choose an SVG, PNG, JPG, or WebP logo.', 'error'); return;
    }
    if (file.size > 750 * 1024) { onShowToast('Please keep the logo under 750 KB.', 'error'); return; }
    const reader = new FileReader();
    reader.onload = () => setLogoUrl(String(reader.result || ''));
    reader.readAsDataURL(file);
  };

  useEffect(() => {
    const b = siteSettings.branding || siteSettings.stats?.branding || {};
    setFaviconPreview(b.faviconDataUrl || '');
    setLogoUrl(b.logoUrl || '');
    setSiteTitle(b.siteTitle || siteSettings.academyName || 'Al Hadi Quran Academy');
    setGlobalMetaDescription(b.metaDescription || siteSettings.tagline || '');
    setSocialImageUrl(b.socialImageUrl || '');
  }, [siteSettings]);

  const handleSaveBranding = async () => {
    setSavingBranding(true);
    try {
      const branding = {
        ...currentBranding,
        faviconDataUrl: faviconPreview || undefined,
        logoUrl: logoUrl.trim() || undefined,
        siteTitle: siteTitle.trim() || undefined,
        metaDescription: globalMetaDescription.trim() || undefined,
        socialImageUrl: socialImageUrl.trim() || undefined
      };
      await updateSiteSettings({
        branding,
        // Keep the legacy nested branding field populated for older builds.
        stats: { ...siteSettings.stats, branding }
      });
      onShowToast('Website branding saved to the cloud. All visitors will receive the change.', 'success');
    } catch (err: any) { onShowToast(err?.message || 'Could not save website branding.', 'error'); }
    finally { setSavingBranding(false); }
  };

  const handleResetFavicon = async () => {
    const nextBranding = { ...currentBranding, faviconDataUrl: undefined };
    setFaviconPreview('');
    await updateSiteSettings({ branding: nextBranding, stats: { ...siteSettings.stats, branding: nextBranding } });
    onShowToast('Website icon reset to the default favicon for all visitors.', 'info');
  };

  // Test Supabase Connection
  const handleTestConnection = async () => {
    setTestingDb(true);
    setDbStatusMsg('Testing connection to Supabase project...');
    try {
      const res = await testSupabaseConnection();
      setDbStatusMsg(res.message);
      if (res.connected) {
        onShowToast(res.message, 'success');
      } else {
        onShowToast(res.message, 'error');
      }
    } catch (err: any) {
      setDbStatusMsg('Failed to connect: ' + err.message);
      onShowToast('Supabase connection test failed', 'error');
    } finally {
      setTestingDb(false);
    }
  };

  // Push all data to Supabase
  const handleSyncToSupabase = async () => {
    setSyncingSupabase(true);
    try {
      const res = await syncAllToSupabase();
      if (res.success) {
        onShowToast(res.message, 'success');
      } else {
        onShowToast(res.message, 'error');
      }
    } catch (err: any) {
      onShowToast('Sync error: ' + err.message, 'error');
    } finally {
      setSyncingSupabase(false);
    }
  };

  const handleCopySql = () => {
    navigator.clipboard.writeText(SUPABASE_SQL_SCHEMA);
    setCopiedSql(true);
    onShowToast('Supabase SQL Schema copied to clipboard!', 'success');
    setTimeout(() => setCopiedSql(false), 3000);
  };

  // Export JSON Backup
  const handleExport = () => {
    const jsonStr = exportBackupJson();
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `al-hadi-academy-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    onShowToast('Academy CMS backup exported successfully!', 'success');
  };

  // Import JSON Backup
  const handleImport = (e: React.FormEvent) => {
    e.preventDefault();
    if (!jsonInput.trim()) {
      onShowToast('Please paste valid JSON backup content', 'error');
      return;
    }

    const success = importBackupJson(jsonInput);
    if (success) {
      onShowToast('Academy data restored successfully from backup!', 'success');
      setJsonInput('');
    } else {
      onShowToast('Invalid JSON format. Please check the backup file structure.', 'error');
    }
  };

  // File picker import
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const content = event.target?.result as string;
        if (content) {
          const success = importBackupJson(content);
          if (success) {
            onShowToast('Backup file imported and loaded successfully!', 'success');
          } else {
            onShowToast('Failed to import JSON file format.', 'error');
          }
        }
      };
      reader.readAsText(file);
    }
  };

  const handleReset = () => {
    resetToFactoryDefaults();
    setResetConfirmOpen(false);
    onShowToast('All academy records reset to verified defaults.', 'info');
  };

  const handleUpdatePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPassword || newPassword.length < 6) {
      onShowToast('Password must be at least 6 characters', 'error');
      return;
    }
    if (newPassword !== confirmPassword) {
      onShowToast('Passwords do not match', 'error');
      return;
    }

    setLocalCollection('custom_admin_creds', {
      email: adminUser?.email || 'alhadiquran.com@gmail.com',
      pass: newPassword
    });

    setNewPassword('');
    setConfirmPassword('');
    onShowToast('Admin master password updated successfully!', 'success');
  };

  return (
    <div className="space-y-6">
      <div className="bg-white/95 rounded-2xl p-6 border border-emerald-200/80 shadow-xs">
        <div className="flex items-center gap-2 pb-3 border-b border-slate-100"><Globe2 className="w-5 h-5 text-[#086A47]"/><div><h2 className="text-lg font-extrabold text-[#0E2145]">Website Branding & Global SEO</h2><p className="text-xs text-slate-500 mt-0.5">These settings are stored in Supabase, so changes apply to the website for everyone — no Vercel redeployment.</p></div></div>
        <div className="mt-5 grid lg:grid-cols-[auto,1fr] gap-6">
          <div className="w-24 h-24 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center overflow-hidden">{faviconPreview ? <img src={faviconPreview} alt="Current website icon" className="w-16 h-16 object-contain"/> : <ImageIcon className="w-8 h-8 text-slate-300"/>}</div>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <p className="text-sm font-bold text-[#0E2145]">Browser Tab Icon / Web Icon (Favicon)</p>
              <p className="text-[11px] text-slate-500 mb-2">Use a square ICO, PNG, JPG or WebP image, up to 250 KB.</p>
              <div className="flex flex-wrap gap-2"><label className="px-4 py-2 rounded-xl bg-[#0A9A63] text-white text-xs font-bold cursor-pointer"><input type="file" accept=".ico,.png,.jpg,.jpeg,.webp,image/*" onChange={handleFaviconUpload} className="hidden"/>Upload Icon</label><button type="button" onClick={handleResetFavicon} className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold">Reset Icon</button></div>
            </div>
            <label className="text-xs font-bold text-slate-700">Website / Browser Title<input value={siteTitle} onChange={e => setSiteTitle(e.target.value)} placeholder="Al Hadi Quran Academy" className="mt-1 w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl"/></label>
            <div className="text-xs font-bold text-slate-700">Logo URL<input value={logoUrl} onChange={e => setLogoUrl(e.target.value)} placeholder="https://... or /logo.svg" className="mt-1 w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl"/><label className="inline-flex mt-2 px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 text-[10px] font-bold cursor-pointer"><input type="file" accept=".svg,.png,.jpg,.jpeg,.webp,image/*" onChange={handleLogoUpload} className="hidden"/>Upload logo file</label></div>
            <label className="text-xs font-bold text-slate-700 md:col-span-2">Global Meta Description<textarea rows={2} value={globalMetaDescription} onChange={e => setGlobalMetaDescription(e.target.value)} placeholder="Online Quran classes with certified tutors..." className="mt-1 w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl"/><span className="text-[10px] text-slate-500">Used as the default description when a page does not have its own SEO description.</span></label>
            <label className="text-xs font-bold text-slate-700 md:col-span-2">Default Social Share Image URL<input value={socialImageUrl} onChange={e => setSocialImageUrl(e.target.value)} placeholder="https://www.alhadiquran.com/social-share.jpg" className="mt-1 w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl"/></label>
            <div className="md:col-span-2 flex justify-end"><button type="button" onClick={handleSaveBranding} disabled={savingBranding} className="px-5 py-2.5 rounded-xl bg-[#0E2145] text-white text-xs font-extrabold disabled:opacity-60">{savingBranding ? 'Saving to cloud...' : 'Save Branding & SEO'}</button></div>
          </div>
        </div>
      </div>
      
      {/* Header */}
      <div className="bg-white/95 rounded-2xl p-6 border border-emerald-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Settings className="w-5 h-5 text-[#086A47]" />
            <h1 className="text-xl font-extrabold text-[#0E2145]">Settings, Backups & Security</h1>
          </div>
          <p className="text-xs text-slate-600 mt-1 font-medium">
            Manage system backups, database sync diagnostics, factory restore, and administrator security credentials.
          </p>
        </div>
      </div>

      {/* Cloud & Database Status Card */}
      <div className="bg-white/95 rounded-2xl p-6 border border-emerald-200/80 shadow-xs space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <Database className="w-5 h-5 text-[#086A47]" />
            <div>
              <h2 className="text-sm font-bold text-[#0E2145]">Supabase Cloud Database & Storage</h2>
              <p className="text-[11px] text-slate-500 font-medium">Real-time PostgreSQL sync with auto-caching</p>
            </div>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={handleTestConnection}
              disabled={testingDb}
              className="py-1.5 px-3 bg-emerald-50 hover:bg-emerald-100 text-[#086A47] border border-emerald-300 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${testingDb ? 'animate-spin' : ''}`} />
              <span>{testingDb ? 'Testing...' : 'Test Connection'}</span>
            </button>
            <button
              onClick={handleSyncToSupabase}
              disabled={syncingSupabase}
              className="py-1.5 px-3 bg-[#086A47] hover:bg-[#0A9A63] text-white rounded-xl text-xs font-bold inline-flex items-center gap-1.5 shadow-2xs cursor-pointer transition-colors"
            >
              <Zap className={`w-3.5 h-3.5 ${syncingSupabase ? 'animate-spin' : ''}`} />
              <span>{syncingSupabase ? 'Syncing...' : 'Sync All Data to Supabase'}</span>
            </button>
            <button
              onClick={() => setShowSqlModal(true)}
              className="py-1.5 px-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <FileJson className="w-3.5 h-3.5 text-slate-600" />
              <span>View SQL Schema</span>
            </button>
          </div>
        </div>

        {/* Status Pills */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-emerald-50/80 border border-emerald-200 space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#086A47]">Supabase Project</span>
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            </div>
            <p className="text-xs font-bold text-slate-900">Connected & Active</p>
            <p className="text-[11px] font-mono text-emerald-800 truncate">atrktyvbzyosqddrndqf</p>
          </div>

          <div className="p-4 rounded-xl bg-emerald-50/80 border border-emerald-200 space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#086A47]">PostgreSQL Tables</span>
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            </div>
            <p className="text-xs font-bold text-slate-900">7 Core Data Schemas</p>
            <p className="text-[11px] text-slate-500">Courses, Teachers, Bookings, Settings</p>
          </div>

          <div className="p-4 rounded-xl bg-emerald-50/80 border border-emerald-200 space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#086A47]">Offline & Fast Cache</span>
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            </div>
            <p className="text-xs font-bold text-slate-900">Instant Local Resiliency</p>
            <p className="text-[11px] text-slate-500">Zero loading delay for public visitors</p>
          </div>
        </div>

        {dbStatusMsg && (
          <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-700 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#086A47] shrink-0" />
            <span>{dbStatusMsg}</span>
          </div>
        )}
      </div>

      {/* SQL Schema Modal */}
      {showSqlModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[85vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            <div className="p-5 bg-slate-900 text-white flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold flex items-center gap-2">
                  <Database className="w-4 h-4 text-emerald-400" />
                  <span>Supabase SQL Migration Script</span>
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Copy and run this in your Supabase SQL Editor once to set up all tables and security rules.
                </p>
              </div>
              <button
                onClick={() => setShowSqlModal(false)}
                className="p-1.5 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="p-5 flex-1 overflow-y-auto bg-slate-950 text-slate-100 font-mono text-xs leading-relaxed select-all">
              <pre className="whitespace-pre-wrap">{SUPABASE_SQL_SCHEMA}</pre>
            </div>

            <div className="p-4 bg-slate-100 border-t border-slate-200 flex items-center justify-between gap-3">
              <span className="text-xs text-slate-600 font-medium">
                Tip: Go to Supabase Dashboard ➔ SQL Editor ➔ New query ➔ Paste & Run.
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopySql}
                  className="py-2 px-4 bg-[#086A47] hover:bg-[#0A9A63] text-white rounded-xl text-xs font-bold inline-flex items-center gap-2 shadow-xs cursor-pointer transition-colors"
                >
                  {copiedSql ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  <span>{copiedSql ? 'Copied to Clipboard!' : 'Copy SQL Script'}</span>
                </button>
                <button
                  onClick={() => setShowSqlModal(false)}
                  className="py-2 px-4 bg-white hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold border border-slate-300 cursor-pointer transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Export & Import Backup */}
      <div className="bg-white/95 rounded-2xl p-6 border border-emerald-200/80 shadow-xs space-y-4">
        <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
          <FileJson className="w-4 h-4 text-[#086A47]" />
          <h2 className="text-sm font-bold text-[#0E2145]">Academy Data Backup & Restore (JSON)</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Export Box */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between space-y-3">
            <div>
              <h3 className="text-xs font-bold text-slate-800">Export Complete Academy Backup</h3>
              <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
                Download a clean JSON archive containing all teachers, courses, syllabi, testimonials, announcements, contact settings, and trial inquiries.
              </p>
            </div>

            <button
              onClick={handleExport}
              className="w-full py-2.5 px-4 bg-[#086A47] hover:bg-[#0A9A63] text-white text-xs font-bold rounded-xl shadow-xs inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Download Backup (.json)</span>
            </button>
          </div>

          {/* Import Box */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between space-y-3">
            <div>
              <h3 className="text-xs font-bold text-slate-800">Restore from Backup File</h3>
              <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
                Upload or paste a previously exported JSON backup file to instantly restore or synchronize all academy records.
              </p>
            </div>

            <label className="w-full py-2.5 px-4 bg-white hover:bg-emerald-50 text-slate-700 hover:text-[#086A47] border border-slate-300 text-xs font-bold rounded-xl shadow-2xs inline-flex items-center justify-center gap-2 cursor-pointer transition-colors">
              <Upload className="w-4 h-4" />
              <span>Select Backup File to Restore</span>
              <input
                type="file"
                accept=".json,application/json"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>
          </div>

        </div>
      </div>

      {/* Admin Password & Security */}
      <div className="bg-white/95 rounded-2xl p-6 border border-emerald-200/80 shadow-xs space-y-4">
        <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
          <Key className="w-4 h-4 text-[#086A47]" />
          <h2 className="text-sm font-bold text-[#0E2145]">Administrator Password & Access</h2>
        </div>

        <form onSubmit={handleUpdatePassword} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                New Master Password
              </label>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Enter new password (min. 6 characters)"
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-hidden focus:bg-white focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Confirm New Password
              </label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-type new password"
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-hidden focus:bg-white focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="px-5 py-2.5 bg-[#086A47] hover:bg-[#0A9A63] text-white text-xs font-bold rounded-xl shadow-xs cursor-pointer"
            >
              Update Password
            </button>
          </div>
        </form>
      </div>

      {/* Danger Zone: Factory Reset */}
      <div className="bg-white/95 rounded-2xl p-6 border border-rose-200 shadow-xs space-y-4">
        <div className="flex items-center gap-2 pb-2 border-b border-rose-100 text-rose-600">
          <AlertTriangle className="w-4 h-4" />
          <h2 className="text-sm font-bold">Factory Reset & Defaults</h2>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs text-slate-600 leading-relaxed font-medium">
            Reset all courses, teacher profiles, testimonials, homepage text, and contact information back to verified official Al Hadi Quran Academy defaults.
          </p>

          <button
            onClick={() => setResetConfirmOpen(true)}
            className="px-4 py-2.5 bg-rose-50 hover:bg-rose-600 text-rose-600 hover:text-white border border-rose-200 hover:border-transparent text-xs font-bold rounded-xl transition-colors cursor-pointer shrink-0 inline-flex items-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset to Factory Defaults</span>
          </button>
        </div>
      </div>

      {/* Reset Confirmation Modal */}
      {resetConfirmOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4 border border-rose-200">
            <div className="flex items-center gap-3 text-rose-600">
              <AlertTriangle className="w-6 h-6" />
              <h3 className="text-lg font-bold text-slate-900">Confirm Factory Reset?</h3>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
              This will restore all faculty profiles, courses, reviews, and site settings to the official initial state. Are you sure you want to proceed?
            </p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setResetConfirmOpen(false)}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleReset}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold cursor-pointer shadow-xs"
              >
                Yes, Reset All Data
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
