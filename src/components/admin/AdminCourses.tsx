import React, { useState } from 'react';
import { 
  BookOpen, 
  Plus, 
  Search, 
  Edit3, 
  Trash2, 
  Star, 
  Check, 
  X, 
  Layers, 
  HelpCircle, 
  Sparkles,
  AlertTriangle,
  ArrowRight,
  Clock,
  GraduationCap
} from 'lucide-react';
import { Course } from '../../types';
import { useCms } from '../../context/CmsContext';

interface AdminCoursesProps {
  onShowToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

export const AdminCourses: React.FC<AdminCoursesProps> = ({ onShowToast }) => {
  const { courses, addCourse, updateCourse, deleteCourse } = useCms();
  const [searchQuery, setSearchQuery] = useState('');
  
  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCourseSlug, setEditingCourseSlug] = useState<string | null>(null);
  const [deleteConfirmSlug, setDeleteConfirmSlug] = useState<string | null>(null);

  // Form State
  const [formData, setFormData] = useState<Omit<Course, 'id'>>({
    slug: '',
    title: '',
    subtitle: '',
    category: 'foundation',
    targetAudience: 'all',
    level: 'Beginner',
    duration: '2 to 3 Months',
    lessonsCount: '24 Modules',
    popular: false,
    featuredOrder: 1,
    iconName: 'BookOpen',
    shortDescription: '',
    fullOverview: '',
    whoIsThisFor: ['Children and beginners starting their journey'],
    whatYouWillLearn: ['Arabic alphabet recognition', 'Tajweed rules and pronunciation'],
    learningOutcomes: ['Confident and fluent Quran recitation'],
    classFormat: {
      duration: '30 or 45 Minutes per class',
      schedule: '2, 3, or 5 days per week (Flexible)',
      mode: '1-on-1 Live Interactive Video/Audio',
      teacherRatio: '1 Teacher to 1 Student',
      languages: ['English', 'Urdu', 'Arabic']
    },
    syllabus: [
      {
        module: 'Module 1',
        title: 'Foundations & Alphabet Articulation',
        topics: ['Letters Alif to Yaa', 'Phonetic sounds and Makharij']
      }
    ],
    faqs: [
      {
        question: 'Are classes 1-on-1?',
        answer: 'Yes, every class is conducted individually with a certified scholar.'
      }
    ]
  });

  const [whoIsThisForInput, setWhoIsThisForInput] = useState('');
  const [whatYouWillLearnInput, setWhatYouWillLearnInput] = useState('');
  const [learningOutcomesInput, setLearningOutcomesInput] = useState('');

  const filteredCourses = courses.filter(c => 
    c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.shortDescription.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleOpenAddModal = () => {
    setEditingCourseSlug(null);
    setFormData({
      slug: '',
      title: '',
      subtitle: '',
      category: 'foundation',
      targetAudience: 'all',
      level: 'Beginner',
      duration: '2 to 3 Months',
      lessonsCount: '24 Modules',
      popular: false,
      featuredOrder: courses.length + 1,
      iconName: 'BookOpen',
      shortDescription: '',
      fullOverview: '',
      whoIsThisFor: ['Beginners of all ages', 'Students seeking 1-on-1 Tajweed guidance'],
      whatYouWillLearn: ['Correct letter pronunciation', 'Tajweed rules and fluency'],
      learningOutcomes: ['Recite Holy Quran with proper Makharij'],
      classFormat: {
        duration: '30 or 45 Minutes per class',
        schedule: '2, 3, or 5 days/week (Flexible)',
        mode: '1-on-1 Live Interactive Session',
        teacherRatio: '1 Teacher to 1 Student',
        languages: ['English', 'Urdu', 'Arabic']
      },
      syllabus: [
        {
          module: 'Module 1',
          title: 'Core Fundamentals',
          topics: ['Letter sounds', 'Vowels and joining rules']
        }
      ],
      faqs: [
        {
          question: 'How do I start a free trial?',
          answer: 'Simply click Book Free Trial and choose your preferred schedule.'
        }
      ]
    });
    setWhoIsThisForInput('Beginners of all ages\nStudents seeking 1-on-1 Tajweed guidance');
    setWhatYouWillLearnInput('Correct letter pronunciation\nTajweed rules and fluency');
    setLearningOutcomesInput('Recite Holy Quran with proper Makharij');
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (course: Course) => {
    setEditingCourseSlug(course.slug);
    setFormData({
      slug: course.slug,
      title: course.title,
      subtitle: course.subtitle,
      category: course.category,
      targetAudience: course.targetAudience,
      level: course.level,
      duration: course.duration,
      lessonsCount: course.lessonsCount,
      popular: !!course.popular,
      featuredOrder: course.featuredOrder || 1,
      iconName: course.iconName || 'BookOpen',
      shortDescription: course.shortDescription,
      fullOverview: course.fullOverview,
      whoIsThisFor: course.whoIsThisFor,
      whatYouWillLearn: course.whatYouWillLearn,
      learningOutcomes: course.learningOutcomes,
      classFormat: course.classFormat,
      syllabus: course.syllabus || [],
      faqs: course.faqs || []
    });
    setWhoIsThisForInput((course.whoIsThisFor || []).join('\n'));
    setWhatYouWillLearnInput((course.whatYouWillLearn || []).join('\n'));
    setLearningOutcomesInput((course.learningOutcomes || []).join('\n'));
    setIsModalOpen(true);
  };

  const handleSaveCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      onShowToast('Please provide course title', 'error');
      return;
    }

    const generatedSlug = formData.slug.trim() 
      ? formData.slug.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-') 
      : formData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');

    const parsedWho = whoIsThisForInput.split('\n').map(s => s.trim()).filter(Boolean);
    const parsedLearn = whatYouWillLearnInput.split('\n').map(s => s.trim()).filter(Boolean);
    const parsedOutcomes = learningOutcomesInput.split('\n').map(s => s.trim()).filter(Boolean);

    const payload: Omit<Course, 'id'> = {
      ...formData,
      slug: generatedSlug,
      whoIsThisFor: parsedWho.length ? parsedWho : ['Students of all ages'],
      whatYouWillLearn: parsedLearn.length ? parsedLearn : ['Quranic tajweed and recitation'],
      learningOutcomes: parsedOutcomes.length ? parsedOutcomes : ['Fluent recitation with proper rules']
    };

    if (editingCourseSlug) {
      await updateCourse(editingCourseSlug, payload);
      onShowToast(`Updated course: ${payload.title}`, 'success');
    } else {
      await addCourse(payload);
      onShowToast(`Added new course to catalog: ${payload.title}`, 'success');
    }

    setIsModalOpen(false);
  };

  const handleDeleteCourse = async (slug: string) => {
    await deleteCourse(slug);
    setDeleteConfirmSlug(null);
    onShowToast('Course removed from public catalog', 'info');
  };

  // Syllabus Helpers
  const handleAddSyllabusModule = () => {
    setFormData(prev => ({
      ...prev,
      syllabus: [
        ...prev.syllabus,
        {
          module: `Module ${prev.syllabus.length + 1}`,
          title: 'New Syllabus Module',
          topics: ['Key topic 1', 'Key topic 2']
        }
      ]
    }));
  };

  const handleUpdateSyllabusModule = (index: number, field: 'module' | 'title' | 'topicsStr', value: string) => {
    setFormData(prev => {
      const copy = [...prev.syllabus];
      if (field === 'topicsStr') {
        copy[index].topics = value.split(',').map(t => t.trim()).filter(Boolean);
      } else {
        copy[index][field] = value;
      }
      return { ...prev, syllabus: copy };
    });
  };

  const handleRemoveSyllabusModule = (index: number) => {
    setFormData(prev => ({
      ...prev,
      syllabus: prev.syllabus.filter((_, i) => i !== index)
    }));
  };

  return (
    <div className="space-y-6">
      
      {/* Top Header */}
      <div className="bg-white/95 rounded-2xl p-6 border border-emerald-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-[#086A47]" />
            <h1 className="text-xl font-extrabold text-[#0E2145]">Course Catalog Management</h1>
          </div>
          <p className="text-xs text-slate-600 mt-1 font-medium">
            Manage your comprehensive online Quran courses, syllabus modules, learning outcomes, and popularity badges.
          </p>
        </div>

        <button
          onClick={handleOpenAddModal}
          className="px-4 py-2.5 bg-[#0A9A63] hover:bg-[#086A47] text-white text-xs sm:text-sm font-bold rounded-xl shadow-xs transition-all inline-flex items-center gap-2 cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Course</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="bg-white/95 rounded-2xl p-4 border border-emerald-200/80 shadow-xs flex items-center gap-3">
        <Search className="w-4 h-4 text-slate-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search courses by title, category, or description..."
          className="w-full text-xs sm:text-sm outline-hidden text-slate-800 placeholder:text-slate-400 font-medium"
        />
        {searchQuery && (
          <button onClick={() => setSearchQuery('')} className="text-xs text-slate-400 hover:text-slate-600">
            Clear
          </button>
        )}
      </div>

      {/* Courses List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCourses.map((course) => (
          <div
            key={course.slug}
            className="bg-white/95 rounded-2xl border border-emerald-200/80 shadow-xs hover:shadow-md transition-all p-5 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-2 mb-3">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-[#086A47] text-[11px] font-bold border border-emerald-200">
                    {course.level}
                  </span>
                  {course.popular && (
                    <span className="px-2 py-0.5 rounded-md bg-amber-400 text-slate-950 text-[10px] font-extrabold uppercase flex items-center gap-1">
                      <Star className="w-3 h-3 fill-current" />
                      <span>Popular</span>
                    </span>
                  )}
                </div>

                <span className="text-xs text-slate-500 font-medium capitalize">
                  {course.category}
                </span>
              </div>

              <h3 className="text-base font-bold text-[#0E2145] mb-1">
                {course.title}
              </h3>
              <p className="text-xs text-[#086A47] font-semibold mb-2">
                {course.subtitle}
              </p>

              <p className="text-xs text-slate-600 line-clamp-3 mb-4 leading-relaxed font-normal">
                {course.shortDescription}
              </p>

              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-[11px] text-slate-600 space-y-1 mb-4">
                <div className="flex justify-between">
                  <span>Duration:</span>
                  <span className="font-bold text-slate-800">{course.duration}</span>
                </div>
                <div className="flex justify-between">
                  <span>Modules:</span>
                  <span className="font-bold text-slate-800">{course.lessonsCount}</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
              <button
                onClick={() => handleOpenEditModal(course)}
                className="flex-1 py-2 px-3 rounded-xl bg-slate-50 hover:bg-emerald-50 text-slate-700 hover:text-[#086A47] text-xs font-bold transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer border border-slate-200"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>Edit Course</span>
              </button>

              <button
                onClick={() => setDeleteConfirmSlug(course.slug)}
                className="p-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 transition-colors cursor-pointer title border border-rose-200"
                title="Delete Course"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Delete Confirmation Modal */}
      {deleteConfirmSlug && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4 border border-rose-200">
            <div className="flex items-center gap-3 text-rose-600">
              <AlertTriangle className="w-6 h-6" />
              <h3 className="text-lg font-bold text-slate-900">Delete Course from Catalog?</h3>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
              Are you sure you want to remove this course from the public academy catalog? This action can be restored later from settings.
            </p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setDeleteConfirmSlug(null)}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDeleteCourse(deleteConfirmSlug)}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold cursor-pointer shadow-xs"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add / Edit Course Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-3xl w-full p-6 sm:p-8 shadow-2xl border border-emerald-200 my-8 max-h-[90vh] overflow-y-auto">
            
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-[#086A47]" />
                <h2 className="text-lg font-extrabold text-[#0E2145]">
                  {editingCourseSlug ? 'Edit Course Details' : 'Add New Course'}
                </h2>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 rounded-xl bg-slate-100 text-slate-500 hover:text-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveCourse} className="space-y-4">
              
              {/* Course Title & URL Slug */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Course Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="e.g. Noorani Qaida Course"
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-hidden focus:bg-white focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    URL Slug (e.g. noorani-qaida)
                  </label>
                  <input
                    type="text"
                    value={formData.slug}
                    onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                    placeholder="auto-generated from title if blank"
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-hidden focus:bg-white focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              {/* Subtitle */}
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Subtitle / One-line summary
                </label>
                <input
                  type="text"
                  value={formData.subtitle}
                  onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
                  placeholder="e.g. The essential foundation for Arabic letters and correct pronunciation"
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-hidden focus:bg-white focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              {/* Category, Level & Target Audience */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Category
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-hidden"
                  >
                    <option value="foundation">Foundation (Qaida)</option>
                    <option value="reading">Quran Reading (Nazra)</option>
                    <option value="tajweed">Tajweed & Makharij</option>
                    <option value="memorization">Memorization (Hifz)</option>
                    <option value="islamic-studies">Islamic Studies</option>
                    <option value="specialized">Specialized / Sisters</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Level
                  </label>
                  <select
                    value={formData.level}
                    onChange={(e) => setFormData({ ...formData, level: e.target.value as any })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-hidden"
                  >
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                    <option value="All Levels">All Levels</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Audience
                  </label>
                  <select
                    value={formData.targetAudience}
                    onChange={(e) => setFormData({ ...formData, targetAudience: e.target.value as any })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-hidden"
                  >
                    <option value="all">All Students</option>
                    <option value="kids">Kids & Beginners</option>
                    <option value="adults">Adult Learners</option>
                    <option value="sisters">Sisters Only</option>
                  </select>
                </div>
              </div>

              {/* Duration, Lessons & Popular Toggle */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Estimated Duration
                  </label>
                  <input
                    type="text"
                    value={formData.duration}
                    onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                    placeholder="e.g. 2 to 3 Months"
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-hidden"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Syllabus / Modules Count
                  </label>
                  <input
                    type="text"
                    value={formData.lessonsCount}
                    onChange={(e) => setFormData({ ...formData, lessonsCount: e.target.value })}
                    placeholder="e.g. 24 Modules"
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-hidden"
                  />
                </div>

                <div className="flex items-center pt-5">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.popular}
                      onChange={(e) => setFormData({ ...formData, popular: e.target.checked })}
                      className="w-4 h-4 rounded-md text-[#0A9A63] focus:ring-emerald-500"
                    />
                    <span className="text-xs font-bold text-slate-800">
                      Mark as "Popular" Course
                    </span>
                  </label>
                </div>
              </div>

              {/* Short & Full Descriptions */}
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Short Description (Card snippet)
                </label>
                <textarea
                  rows={2}
                  value={formData.shortDescription}
                  onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })}
                  placeholder="Master the Arabic alphabet, letter joints, vowels with proper articulation..."
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-hidden"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Full Detailed Overview
                </label>
                <textarea
                  rows={3}
                  value={formData.fullOverview}
                  onChange={(e) => setFormData({ ...formData, fullOverview: e.target.value })}
                  placeholder="Comprehensive course overview for the single course page..."
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-hidden"
                />
              </div>

              {/* Multi-line Lists: Who is this for, What you will learn, Outcomes */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Who Is This For (1 per line)
                  </label>
                  <textarea
                    rows={3}
                    value={whoIsThisForInput}
                    onChange={(e) => setWhoIsThisForInput(e.target.value)}
                    className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-hidden font-mono"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    What You Will Learn (1 per line)
                  </label>
                  <textarea
                    rows={3}
                    value={whatYouWillLearnInput}
                    onChange={(e) => setWhatYouWillLearnInput(e.target.value)}
                    className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-hidden font-mono"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Learning Outcomes (1 per line)
                  </label>
                  <textarea
                    rows={3}
                    value={learningOutcomesInput}
                    onChange={(e) => setLearningOutcomesInput(e.target.value)}
                    className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-hidden font-mono"
                  />
                </div>
              </div>

              {/* Syllabus Builder */}
              <div className="p-4 rounded-2xl bg-emerald-50/50 border border-emerald-200 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Layers className="w-4 h-4 text-[#086A47]" />
                    <span className="text-xs font-bold text-[#0E2145]">
                      Syllabus Modules ({formData.syllabus.length})
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleAddSyllabusModule}
                    className="px-2.5 py-1 bg-white hover:bg-emerald-100 text-[#086A47] text-xs font-bold rounded-lg border border-emerald-300 shadow-2xs inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3 h-3" />
                    <span>Add Module</span>
                  </button>
                </div>

                <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                  {formData.syllabus.map((mod, idx) => (
                    <div key={idx} className="p-3 bg-white rounded-xl border border-slate-200 space-y-2 text-xs">
                      <div className="flex items-center justify-between gap-2">
                        <input
                          type="text"
                          value={mod.module}
                          onChange={(e) => handleUpdateSyllabusModule(idx, 'module', e.target.value)}
                          placeholder="e.g. Module 1"
                          className="w-28 px-2 py-1 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold text-slate-800"
                        />
                        <input
                          type="text"
                          value={mod.title}
                          onChange={(e) => handleUpdateSyllabusModule(idx, 'title', e.target.value)}
                          placeholder="Module Title"
                          className="flex-1 px-2 py-1 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-800"
                        />
                        <button
                          type="button"
                          onClick={() => handleRemoveSyllabusModule(idx)}
                          className="text-rose-500 hover:text-rose-700 p-1"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <input
                        type="text"
                        value={mod.topics.join(', ')}
                        onChange={(e) => handleUpdateSyllabusModule(idx, 'topicsStr', e.target.value)}
                        placeholder="Topics (comma separated)"
                        className="w-full px-2 py-1 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-700"
                      />
                    </div>
                  ))}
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
                  {editingCourseSlug ? 'Save Course Changes' : 'Create Course'}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
};
