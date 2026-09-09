import React, { useState } from 'react';
import { 
  Users, 
  Plus, 
  Search, 
  Edit3, 
  Trash2, 
  Check, 
  X, 
  GraduationCap, 
  Award, 
  Languages, 
  Image as ImageIcon,
  AlertTriangle,
  Eye,
  Upload,
  Camera
} from 'lucide-react';
import { Teacher } from '../../types';
import { useCms } from '../../context/CmsContext';

interface AdminTeachersProps {
  onShowToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

export const AdminTeachers: React.FC<AdminTeachersProps> = ({ onShowToast }) => {
  const { teachers, addTeacher, updateTeacher, deleteTeacher } = useCms();
  const [searchQuery, setSearchQuery] = useState('');
  
  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTeacherId, setEditingTeacherId] = useState<string | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  // Form state
  const [formData, setFormData] = useState<Omit<Teacher, 'id'>>({
    name: '',
    role: '',
    photoUrl: 'https://images.unsplash.com/photo-1584999734482-0311abc18212?auto=format&fit=crop&w=800&q=85',
    experience: '',
    languages: ['English', 'Urdu', 'Arabic'],
    specialization: ['Foundational Noorani Qaida', 'Advanced Tajweed & Makharij'],
    shortBio: '',
    fullBio: '',
    education: ['Dars-e-Nizami (Alimiyyah Degree)', 'Certified Qari & Tajweed Specialist'],
    highlights: ['10+ Years Teaching Experience', 'Expert in 1-on-1 Student Guidance']
  });

  const [languagesInput, setLanguagesInput] = useState('English, Urdu, Arabic');
  const [specializationsInput, setSpecializationsInput] = useState('Foundational Noorani Qaida, Advanced Tajweed');
  const [educationInput, setEducationInput] = useState('Dars-e-Nizami Degree, Certified Qari');
  const [highlightsInput, setHighlightsInput] = useState('10+ Years Teaching Experience, Expert in 1-on-1 Student Guidance');

  const filteredTeachers = teachers.filter(t => 
    t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.specialization.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const handleOpenAddModal = () => {
    setEditingTeacherId(null);
    setFormData({
      name: '',
      role: 'Certified Quran & Tajweed Tutor',
      photoUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=85',
      experience: '8+ Years Teaching Experience',
      languages: ['English', 'Urdu', 'Arabic'],
      specialization: ['Noorani Qaida', 'Tajweed & Makharij', 'Quran Nazra'],
      shortBio: '',
      fullBio: '',
      education: ['Dars-e-Nizami Alim Degree', 'Hafiz-ul-Quran'],
      highlights: ['Specialist in interactive child pedagogy', 'Punctual & compassionate']
    });
    setLanguagesInput('English, Urdu, Arabic');
    setSpecializationsInput('Noorani Qaida, Tajweed & Makharij, Quran Nazra');
    setEducationInput('Dars-e-Nizami Alim Degree, Hafiz-ul-Quran');
    setHighlightsInput('Specialist in interactive child pedagogy, Punctual & compassionate');
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (teacher: Teacher) => {
    setEditingTeacherId(teacher.id);
    setFormData({
      name: teacher.name,
      role: teacher.role,
      photoUrl: teacher.photoUrl,
      experience: teacher.experience,
      languages: teacher.languages,
      specialization: teacher.specialization,
      shortBio: teacher.shortBio,
      fullBio: teacher.fullBio,
      education: teacher.education,
      highlights: teacher.highlights
    });
    setLanguagesInput(teacher.languages.join(', '));
    setSpecializationsInput(teacher.specialization.join(', '));
    setEducationInput(teacher.education.join(', '));
    setHighlightsInput(teacher.highlights.join(', '));
    setIsModalOpen(true);
  };

  const handleTeacherPhotoUpload = (file?: File) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string;
      if (dataUrl) {
        setFormData(prev => ({ ...prev, photoUrl: dataUrl }));
        onShowToast('Teacher photo loaded! Click Save to apply.', 'info');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveTeacher = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      onShowToast('Please enter the teacher full name', 'error');
      return;
    }

    const parsedLanguages = languagesInput.split(',').map(s => s.trim()).filter(Boolean);
    const parsedSpecs = specializationsInput.split(',').map(s => s.trim()).filter(Boolean);
    const parsedEdu = educationInput.split(',').map(s => s.trim()).filter(Boolean);
    const parsedHighlights = highlightsInput.split(',').map(s => s.trim()).filter(Boolean);

    const payload: Omit<Teacher, 'id'> = {
      ...formData,
      languages: parsedLanguages.length ? parsedLanguages : ['English', 'Urdu'],
      specialization: parsedSpecs.length ? parsedSpecs : ['Tajweed'],
      education: parsedEdu.length ? parsedEdu : ['Certified Scholar'],
      highlights: parsedHighlights.length ? parsedHighlights : ['Experienced Tutor']
    };

    if (editingTeacherId) {
      await updateTeacher(editingTeacherId, payload);
      onShowToast(`Updated faculty profile for ${payload.name}`, 'success');
    } else {
      await addTeacher(payload);
      onShowToast(`Added new certified teacher: ${payload.name}`, 'success');
    }

    setIsModalOpen(false);
  };

  const handleDeleteTeacher = async (id: string) => {
    await deleteTeacher(id);
    setDeleteConfirmId(null);
    onShowToast('Teacher profile removed from public website', 'info');
  };

  return (
    <div className="space-y-6">
      
      {/* Header & Actions */}
      <div className="bg-white/95 rounded-2xl p-6 border border-emerald-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-[#086A47]" />
            <h1 className="text-xl font-extrabold text-[#0E2145]">Faculty & Teachers Management</h1>
          </div>
          <p className="text-xs text-slate-600 mt-1 font-medium">
            Manage your certified scholars, teacher biographies, qualifications, and photos displayed on the public Teachers page.
          </p>
        </div>

        <button
          onClick={handleOpenAddModal}
          className="px-4 py-2.5 bg-[#0A9A63] hover:bg-[#086A47] text-white text-xs sm:text-sm font-bold rounded-xl shadow-xs transition-all inline-flex items-center gap-2 cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Teacher</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="bg-white/95 rounded-2xl p-4 border border-emerald-200/80 shadow-xs flex items-center gap-3">
        <Search className="w-4 h-4 text-slate-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search teachers by name, role, or specialization..."
          className="w-full text-xs sm:text-sm outline-hidden text-slate-800 placeholder:text-slate-400 font-medium"
        />
        {searchQuery && (
          <button 
            onClick={() => setSearchQuery('')}
            className="text-xs text-slate-400 hover:text-slate-600"
          >
            Clear
          </button>
        )}
      </div>

      {/* Teachers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTeachers.map((teacher) => (
          <div
            key={teacher.id}
            className="bg-white/95 rounded-2xl border border-emerald-200/80 shadow-xs hover:shadow-md transition-all p-5 flex flex-col justify-between"
          >
            <div>
              {/* Photo & Role */}
              <div className="flex items-start gap-4 mb-4">
                <img
                  src={teacher.photoUrl}
                  alt={teacher.name}
                  className="w-16 h-16 rounded-2xl object-cover border-2 border-emerald-200 shadow-xs shrink-0"
                />
                <div className="min-w-0">
                  <h3 className="text-base font-bold text-[#0E2145] truncate">
                    {teacher.name}
                  </h3>
                  <p className="text-xs font-semibold text-[#086A47] line-clamp-1 mt-0.5">
                    {teacher.role}
                  </p>
                  <p className="text-[11px] text-slate-500 font-medium mt-1">
                    {teacher.experience}
                  </p>
                </div>
              </div>

              {/* Bio snippet */}
              <p className="text-xs text-slate-600 line-clamp-3 mb-4 leading-relaxed font-normal">
                {teacher.shortBio || teacher.fullBio}
              </p>

              {/* Specializations Pills */}
              <div className="flex flex-wrap gap-1 mb-4">
                {teacher.specialization.slice(0, 3).map((spec, i) => (
                  <span
                    key={i}
                    className="px-2 py-0.5 rounded-md bg-emerald-50 text-[#086A47] text-[10px] font-bold border border-emerald-200/60"
                  >
                    {spec}
                  </span>
                ))}
                {teacher.specialization.length > 3 && (
                  <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[10px] font-bold">
                    +{teacher.specialization.length - 3} more
                  </span>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
              <button
                onClick={() => handleOpenEditModal(teacher)}
                className="flex-1 py-2 px-3 rounded-xl bg-slate-50 hover:bg-emerald-50 text-slate-700 hover:text-[#086A47] text-xs font-bold transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer border border-slate-200"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>Edit Profile</span>
              </button>

              <button
                onClick={() => setDeleteConfirmId(teacher.id)}
                className="p-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 transition-colors cursor-pointer title border border-rose-200"
                title="Delete Teacher"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Delete Confirmation Modal */}
      {deleteConfirmId && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4 border border-rose-200">
            <div className="flex items-center gap-3 text-rose-600">
              <AlertTriangle className="w-6 h-6" />
              <h3 className="text-lg font-bold text-slate-900">Delete Faculty Member?</h3>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
              Are you sure you want to remove this teacher from the public academy website? This action can be restored later from settings if needed.
            </p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setDeleteConfirmId(null)}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDeleteTeacher(deleteConfirmId)}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold cursor-pointer shadow-xs"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add / Edit Teacher Modal Form */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-emerald-200 my-8 max-h-[90vh] overflow-y-auto">
            
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-[#086A47]" />
                <h2 className="text-lg font-extrabold text-[#0E2145]">
                  {editingTeacherId ? 'Edit Teacher Profile' : 'Add New Teacher'}
                </h2>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 rounded-xl bg-slate-100 text-slate-500 hover:text-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveTeacher} className="space-y-4">
              
              {/* Teacher Profile Photo (Admin Controlled) */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-slate-700 block">
                    Teacher Profile Picture (Editable via Admin Panel Only)
                  </label>
                  <span className="text-[10px] text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full font-bold">
                    Admin Protected
                  </span>
                </div>
                
                <div className="flex flex-col sm:flex-row items-center gap-4">
                  <div className="relative w-20 h-20 rounded-2xl overflow-hidden bg-slate-200 border-2 border-emerald-400 shrink-0 shadow-xs">
                    <img
                      src={formData.photoUrl || 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=85'}
                      alt={formData.name || 'Teacher Portrait'}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 w-full space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <label className="px-3.5 py-2 rounded-xl bg-[#0A9A63] hover:bg-[#086A47] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-2xs transition-colors">
                        <Upload className="w-3.5 h-3.5" />
                        <span>Upload Photo</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) handleTeacherPhotoUpload(f);
                          }}
                          className="hidden"
                        />
                      </label>
                      <span className="text-[11px] text-slate-500">
                        PNG, JPG or WebP.
                      </span>
                    </div>

                    <input
                      type="text"
                      value={formData.photoUrl}
                      onChange={(e) => setFormData({ ...formData, photoUrl: e.target.value })}
                      placeholder="Or enter image URL (https://...)"
                      className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-700 outline-hidden focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>
              </div>

              {/* Full Name & Role */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Ubaid Ullah / Qari Ahmad"
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-hidden focus:bg-white focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Role / Title
                  </label>
                  <input
                    type="text"
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    placeholder="e.g. Senior Islamic Scholar & Tajweed Expert"
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-hidden focus:bg-white focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              {/* Experience & Languages */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Experience
                  </label>
                  <input
                    type="text"
                    value={formData.experience}
                    onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                    placeholder="e.g. 10+ Years Teaching Experience"
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-hidden focus:bg-white focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Languages (Comma separated)
                  </label>
                  <input
                    type="text"
                    value={languagesInput}
                    onChange={(e) => setLanguagesInput(e.target.value)}
                    placeholder="English, Urdu, Arabic"
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-hidden focus:bg-white focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              {/* Specializations */}
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Specializations (Comma separated)
                </label>
                <input
                  type="text"
                  value={specializationsInput}
                  onChange={(e) => setSpecializationsInput(e.target.value)}
                  placeholder="Foundational Noorani Qaida, Advanced Tajweed, Hifz Mentorship"
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-hidden focus:bg-white focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              {/* Short Bio */}
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Short Bio (Summary shown on cards)
                </label>
                <textarea
                  rows={2}
                  value={formData.shortBio}
                  onChange={(e) => setFormData({ ...formData, shortBio: e.target.value })}
                  placeholder="A concise 2-line summary of scholar's teaching approach and experience..."
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-hidden focus:bg-white focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              {/* Full Bio */}
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Full Detailed Bio & Teaching Philosophy
                </label>
                <textarea
                  rows={4}
                  value={formData.fullBio}
                  onChange={(e) => setFormData({ ...formData, fullBio: e.target.value })}
                  placeholder="Full background, teaching methodology, student care philosophy..."
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-hidden focus:bg-white focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              {/* Education & Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Education & Degrees (Comma separated)
                  </label>
                  <input
                    type="text"
                    value={educationInput}
                    onChange={(e) => setEducationInput(e.target.value)}
                    placeholder="Dars-e-Nizami Degree, Certified Qari"
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-hidden focus:bg-white focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Key Highlights (Comma separated)
                  </label>
                  <input
                    type="text"
                    value={highlightsInput}
                    onChange={(e) => setHighlightsInput(e.target.value)}
                    placeholder="Guided 500+ students, Interactive child specialist"
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-hidden focus:bg-white focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              {/* Form Buttons */}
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
                  {editingTeacherId ? 'Save Profile Changes' : 'Create Teacher'}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
};
