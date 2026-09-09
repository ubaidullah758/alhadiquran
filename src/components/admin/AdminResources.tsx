import React, { useState } from 'react';
import { 
  Layers, 
  Plus, 
  Search, 
  Edit3, 
  Trash2, 
  X, 
  Save, 
  BookOpen, 
  Heart, 
  Check, 
  Sparkles, 
  ExternalLink,
  Volume2
} from 'lucide-react';
import { useCms } from '../../context/CmsContext';
import { IslamicResource } from '../../types';

interface AdminResourcesProps {
  onShowToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

export const AdminResources: React.FC<AdminResourcesProps> = ({ onShowToast }) => {
  const { resources, addResource, updateResource, deleteResource } = useCms();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  
  const [formData, setFormData] = useState<Omit<IslamicResource, 'id'>>({
    title: '',
    category: 'dua',
    arabicText: '',
    transliteration: '',
    translation: '',
    reference: '',
    benefit: '',
    occasion: '',
    audioUrl: '',
    tags: []
  });
  const [tagsInput, setTagsInput] = useState('');

  const filteredResources = resources.filter(res => {
    const matchesSearch = 
      res.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      res.translation.toLowerCase().includes(searchQuery.toLowerCase()) ||
      res.reference.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || res.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleOpenAdd = () => {
    setEditingId(null);
    setFormData({
      title: '',
      category: 'dua',
      arabicText: '',
      transliteration: '',
      translation: '',
      reference: '',
      benefit: '',
      occasion: '',
      audioUrl: '',
      tags: ['Daily Duas']
    });
    setTagsInput('Daily Duas');
    setIsModalOpen(true);
  };

  const handleOpenEdit = (res: IslamicResource) => {
    setEditingId(res.id);
    setFormData({
      title: res.title,
      category: res.category,
      arabicText: res.arabicText,
      transliteration: res.transliteration,
      translation: res.translation,
      reference: res.reference,
      benefit: res.benefit || '',
      occasion: res.occasion || '',
      audioUrl: res.audioUrl || '',
      tags: res.tags || []
    });
    setTagsInput((res.tags || []).join(', '));
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.translation.trim()) {
      onShowToast('Please fill in at least the Title and Translation.', 'error');
      return;
    }

    const parsedTags = tagsInput.split(',').map(t => t.trim()).filter(Boolean);

    if (editingId) {
      await updateResource(editingId, { ...formData, tags: parsedTags });
      onShowToast('Resource updated successfully!', 'success');
    } else {
      await addResource({ ...formData, tags: parsedTags });
      onShowToast('New resource created successfully!', 'success');
    }

    setIsModalOpen(false);
  };

  const handleDelete = async (id: string, title: string) => {
    if (window.confirm(`Are you sure you want to delete "${title}"?`)) {
      await deleteResource(id);
      onShowToast('Resource removed successfully.', 'info');
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Top Header */}
      <div className="bg-white/95 rounded-2xl p-6 border border-emerald-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#086A47]" />
            <h1 className="text-xl font-extrabold text-[#0E2145]">Islamic Resources & Duas Manager</h1>
          </div>
          <p className="text-xs text-slate-600 mt-1 font-medium">
            Manage daily Duas, Hadith, Salah Guides, and educational resources displayed in the public resources directory.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleOpenAdd}
            className="px-4 py-2.5 bg-[#0A9A63] hover:bg-[#086A47] text-white text-xs font-bold rounded-xl shadow-xs transition-all flex items-center gap-2 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Resource</span>
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white/95 rounded-2xl p-4 border border-emerald-200/80 shadow-xs flex flex-col sm:flex-row items-center gap-3">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by title, meaning, or reference..."
            className="w-full pl-9 pr-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 outline-hidden focus:bg-white focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="w-full sm:w-48 px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 outline-hidden focus:bg-white focus:ring-2 focus:ring-emerald-500"
        >
          <option value="all">All Categories ({resources.length})</option>
          <option value="dua">Duas & Supplications</option>
          <option value="hadith">Hadith & Sunnah</option>
          <option value="salah">Salah & Prayer Guide</option>
          <option value="manners">Islamic Adab & Manners</option>
          <option value="quran">Quranic Verses</option>
        </select>
      </div>

      {/* Resources Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredResources.map((res) => (
          <div
            key={res.id}
            className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs hover:border-emerald-300 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-3 mb-2">
                <span className="px-2.5 py-0.5 rounded-md bg-emerald-50 text-[#086A47] text-[10px] font-bold uppercase tracking-wider border border-emerald-200">
                  {res.category}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleOpenEdit(res)}
                    className="p-1.5 text-slate-400 hover:text-emerald-700 hover:bg-emerald-50 rounded-lg transition-colors cursor-pointer"
                    title="Edit Resource"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(res.id, res.title)}
                    className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                    title="Delete Resource"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <h3 className="text-sm font-bold text-[#0E2145] mb-2">{res.title}</h3>

              {res.arabicText && (
                <div className="p-3 bg-emerald-50/40 rounded-xl border border-emerald-100 text-right mb-2">
                  <p className="font-arabic text-base text-slate-800 leading-loose" dir="rtl">
                    {res.arabicText}
                  </p>
                </div>
              )}

              {res.transliteration && (
                <p className="text-[11px] text-emerald-800 italic mb-1.5 font-medium">
                  {res.transliteration}
                </p>
              )}

              <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed mb-2">
                "{res.translation}"
              </p>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500 font-medium">
              <span>{res.reference}</span>
              {res.tags && res.tags.length > 0 && (
                <div className="flex items-center gap-1">
                  {res.tags.slice(0, 2).map((t, idx) => (
                    <span key={idx} className="bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded text-[10px]">
                      {t}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Edit / Add Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 shadow-2xl my-8 border border-slate-100 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
              <h3 className="text-base font-extrabold text-[#0E2145]">
                {editingId ? 'Edit Islamic Resource' : 'Add New Islamic Resource'}
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Resource Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="e.g. Dua for Waking Up"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-hidden focus:bg-white focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Category *
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 outline-hidden focus:bg-white focus:ring-2 focus:ring-emerald-500"
                  >
                    <option value="dua">Dua & Supplication</option>
                    <option value="hadith">Hadith & Prophetic Tradition</option>
                    <option value="salah">Salah Guide</option>
                    <option value="manners">Islamic Manners (Adab)</option>
                    <option value="quran">Quranic Verse</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Arabic Text (Uthmani or Indo-Pak Script)
                </label>
                <textarea
                  rows={2}
                  dir="rtl"
                  value={formData.arabicText}
                  onChange={(e) => setFormData({ ...formData, arabicText: e.target.value })}
                  placeholder="الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-arabic text-slate-800 outline-hidden focus:bg-white focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  English Transliteration
                </label>
                <input
                  type="text"
                  value={formData.transliteration}
                  onChange={(e) => setFormData({ ...formData, transliteration: e.target.value })}
                  placeholder="Al-hamdu lillahil-ladhi ahyana ba'da ma amatana wa ilayhin-nushur"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-hidden focus:bg-white focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  English Translation *
                </label>
                <textarea
                  rows={3}
                  required
                  value={formData.translation}
                  onChange={(e) => setFormData({ ...formData, translation: e.target.value })}
                  placeholder="All praise is for Allah who gave us life after having caused us to die and unto Him is the resurrection."
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-hidden focus:bg-white focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Reference Source
                  </label>
                  <input
                    type="text"
                    value={formData.reference}
                    onChange={(e) => setFormData({ ...formData, reference: e.target.value })}
                    placeholder="Sahih al-Bukhari 6312"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-hidden focus:bg-white focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Occasion / When to recite
                  </label>
                  <input
                    type="text"
                    value={formData.occasion || ''}
                    onChange={(e) => setFormData({ ...formData, occasion: e.target.value })}
                    placeholder="Upon waking up from sleep"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-hidden focus:bg-white focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Tags (comma separated)
                </label>
                <input
                  type="text"
                  value={tagsInput}
                  onChange={(e) => setTagsInput(e.target.value)}
                  placeholder="Morning, Sleep, Kids, Protection"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-hidden focus:bg-white focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#0A9A63] hover:bg-[#086A47] text-white text-xs font-bold rounded-xl shadow-xs cursor-pointer flex items-center gap-1.5"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Resource</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
