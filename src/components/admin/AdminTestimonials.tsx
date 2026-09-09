import React, { useState } from 'react';
import { 
  MessageSquare, 
  Plus, 
  Search, 
  Edit3, 
  Trash2, 
  Star, 
  Check, 
  X, 
  Globe, 
  ShieldCheck,
  AlertTriangle
} from 'lucide-react';
import { Testimonial } from '../../types';
import { useCms } from '../../context/CmsContext';

interface AdminTestimonialsProps {
  onShowToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

export const AdminTestimonials: React.FC<AdminTestimonialsProps> = ({ onShowToast }) => {
  const { testimonials, addTestimonial, updateTestimonial, deleteTestimonial } = useCms();
  const [searchQuery, setSearchQuery] = useState('');
  
  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTestimonialId, setEditingTestimonialId] = useState<string | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  // Form State
  const [formData, setFormData] = useState<Omit<Testimonial, 'id'>>({
    name: '',
    country: 'London, United Kingdom',
    flag: '🇬🇧',
    role: 'Parent',
    courseEnrolled: 'Noorani Qaida & Tajweed for Kids',
    review: '',
    rating: 5,
    verified: true,
    date: 'February 2026'
  });

  const filteredTestimonials = testimonials.filter(t => 
    t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.review.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleOpenAddModal = () => {
    setEditingTestimonialId(null);
    setFormData({
      name: '',
      country: 'Manchester, UK',
      flag: '🇬🇧',
      role: 'Parent',
      courseEnrolled: 'Quran Reading & Tajweed',
      review: '',
      rating: 5,
      verified: true,
      date: 'Current 2026'
    });
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (t: Testimonial) => {
    setEditingTestimonialId(t.id);
    setFormData({
      name: t.name,
      country: t.country,
      flag: t.flag,
      role: t.role,
      courseEnrolled: t.courseEnrolled || t.course || '',
      review: t.review,
      rating: t.rating || 5,
      verified: t.verified,
      date: t.date || '2026'
    });
    setIsModalOpen(true);
  };

  const handleSaveTestimonial = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.review.trim()) {
      onShowToast('Please provide both reviewer name and review text', 'error');
      return;
    }

    if (editingTestimonialId) {
      await updateTestimonial(editingTestimonialId, formData);
      onShowToast(`Updated testimonial from ${formData.name}`, 'success');
    } else {
      await addTestimonial(formData);
      onShowToast(`Added verified review from ${formData.name}`, 'success');
    }

    setIsModalOpen(false);
  };

  const handleDeleteTestimonial = async (id: string) => {
    await deleteTestimonial(id);
    setDeleteConfirmId(null);
    onShowToast('Testimonial removed from public website', 'info');
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-white/95 rounded-2xl p-6 border border-emerald-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-[#086A47]" />
            <h1 className="text-xl font-extrabold text-[#0E2145]">Student & Parent Reviews</h1>
          </div>
          <p className="text-xs text-slate-600 mt-1 font-medium">
            Manage verified student testimonials, country flags, star ratings, and feedback displayed on the Testimonials and Home pages.
          </p>
        </div>

        <button
          onClick={handleOpenAddModal}
          className="px-4 py-2.5 bg-[#0A9A63] hover:bg-[#086A47] text-white text-xs sm:text-sm font-bold rounded-xl shadow-xs transition-all inline-flex items-center gap-2 cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Review</span>
        </button>
      </div>

      {/* Search */}
      <div className="bg-white/95 rounded-2xl p-4 border border-emerald-200/80 shadow-xs flex items-center gap-3">
        <Search className="w-4 h-4 text-slate-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search reviews by student name, country, or content..."
          className="w-full text-xs sm:text-sm outline-hidden text-slate-800 placeholder:text-slate-400 font-medium"
        />
        {searchQuery && (
          <button onClick={() => setSearchQuery('')} className="text-xs text-slate-400 hover:text-slate-600">
            Clear
          </button>
        )}
      </div>

      {/* Reviews Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTestimonials.map((t) => (
          <div
            key={t.id}
            className="bg-white/95 rounded-2xl border border-emerald-200/80 shadow-xs hover:shadow-md transition-all p-5 flex flex-col justify-between"
          >
            <div>
              {/* Top rating & verified */}
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(t.rating || 5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>

                {t.verified && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-[#086A47] text-[10px] font-bold border border-emerald-200">
                    <ShieldCheck className="w-3 h-3" />
                    <span>Verified</span>
                  </span>
                )}
              </div>

              {/* Review Text */}
              <p className="text-xs text-slate-700 italic leading-relaxed mb-4 font-normal">
                "{t.review}"
              </p>

              {/* Reviewer Details */}
              <div className="pt-3 border-t border-slate-100">
                <div className="flex items-center gap-2">
                  <span className="text-lg">{t.flag || '🌍'}</span>
                  <div>
                    <h4 className="text-xs font-bold text-[#0E2145]">{t.name}</h4>
                    <p className="text-[10px] text-slate-500 font-medium">{t.country} • {t.role}</p>
                  </div>
                </div>
                {t.courseEnrolled && (
                  <div className="mt-2 text-[10px] font-bold text-[#086A47] bg-emerald-50/60 px-2 py-0.5 rounded-md inline-block">
                    {t.courseEnrolled}
                  </div>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2 mt-4">
              <button
                onClick={() => handleOpenEditModal(t)}
                className="flex-1 py-2 px-3 rounded-xl bg-slate-50 hover:bg-emerald-50 text-slate-700 hover:text-[#086A47] text-xs font-bold transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer border border-slate-200"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>Edit</span>
              </button>

              <button
                onClick={() => setDeleteConfirmId(t.id)}
                className="p-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 transition-colors cursor-pointer title border border-rose-200"
                title="Delete Testimonial"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Delete Confirmation */}
      {deleteConfirmId && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4 border border-rose-200">
            <div className="flex items-center gap-3 text-rose-600">
              <AlertTriangle className="w-6 h-6" />
              <h3 className="text-lg font-bold text-slate-900">Delete Review?</h3>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
              Are you sure you want to remove this review from the public website?
            </p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setDeleteConfirmId(null)}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDeleteTestimonial(deleteConfirmId)}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold cursor-pointer shadow-xs"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add / Edit Testimonial Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-emerald-200 my-8">
            
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
              <div className="flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-[#086A47]" />
                <h2 className="text-lg font-extrabold text-[#0E2145]">
                  {editingTestimonialId ? 'Edit Review' : 'Add Verified Review'}
                </h2>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 rounded-xl bg-slate-100 text-slate-500 hover:text-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveTestimonial} className="space-y-4">
              
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Reviewer Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Brother Tariq Mahmood / Sister Maryam"
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-hidden focus:bg-white focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Country & City
                  </label>
                  <input
                    type="text"
                    value={formData.country}
                    onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                    placeholder="e.g. London, United Kingdom"
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-hidden"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Flag Emoji
                  </label>
                  <input
                    type="text"
                    value={formData.flag}
                    onChange={(e) => setFormData({ ...formData, flag: e.target.value })}
                    placeholder="🇬🇧 / 🇺🇸 / 🇨🇦 / 🇦🇪"
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-hidden"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Reviewer Role
                  </label>
                  <select
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value as any })}
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-hidden"
                  >
                    <option value="Parent">Parent of Kids</option>
                    <option value="Sister Student">Sister Student</option>
                    <option value="Adult Learner">Adult Learner</option>
                    <option value="Student">Student</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Rating (1 to 5 Stars)
                  </label>
                  <select
                    value={formData.rating}
                    onChange={(e) => setFormData({ ...formData, rating: Number(e.target.value) })}
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-hidden"
                  >
                    <option value={5}>⭐⭐⭐⭐⭐ 5 Stars</option>
                    <option value={4}>⭐⭐⭐⭐ 4 Stars</option>
                    <option value={3}>⭐⭐⭐ 3 Stars</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Course Enrolled In
                </label>
                <input
                  type="text"
                  value={formData.courseEnrolled}
                  onChange={(e) => setFormData({ ...formData, courseEnrolled: e.target.value })}
                  placeholder="e.g. Noorani Qaida & Tajweed for Kids"
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-hidden"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Heartfelt Review Text *
                </label>
                <textarea
                  rows={4}
                  required
                  value={formData.review}
                  onChange={(e) => setFormData({ ...formData, review: e.target.value })}
                  placeholder="The teacher is remarkably patient and gentle with our children..."
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-hidden focus:bg-white focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="verifiedCheck"
                  checked={formData.verified}
                  onChange={(e) => setFormData({ ...formData, verified: e.target.checked })}
                  className="w-4 h-4 rounded-md text-[#0A9A63]"
                />
                <label htmlFor="verifiedCheck" className="text-xs font-bold text-slate-700 cursor-pointer">
                  Show "Verified Student" Badge on Card
                </label>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl cursor-pointer"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#0A9A63] hover:bg-[#086A47] text-white text-xs font-bold rounded-xl shadow-xs cursor-pointer transition-colors"
                >
                  {editingTestimonialId ? 'Save Review Changes' : 'Publish Review'}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
};
