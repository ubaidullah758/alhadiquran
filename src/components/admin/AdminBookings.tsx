import React, { useState } from 'react';
import { 
  ClipboardList, 
  Search, 
  Send, 
  CheckCircle2, 
  Clock, 
  Trash2, 
  Edit3, 
  Calendar, 
  User, 
  Mail, 
  Phone, 
  AlertTriangle,
  MessageSquare
} from 'lucide-react';
import { TrialBookingRecord } from '../../types';
import { useCms } from '../../context/CmsContext';

interface AdminBookingsProps {
  onShowToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

export const AdminBookings: React.FC<AdminBookingsProps> = ({ onShowToast }) => {
  const { trialBookings, updateBookingStatus, deleteTrialBooking } = useCms();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [editingNotesId, setEditingNotesId] = useState<string | null>(null);
  const [notesInput, setNotesInput] = useState('');
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const filteredBookings = trialBookings.filter(b => {
    const matchesSearch = 
      b.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (b.guardianName && b.guardianName.toLowerCase().includes(searchQuery.toLowerCase())) ||
      b.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.whatsapp.includes(searchQuery) ||
      b.courseInterested.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === 'all' || b.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleStatusChange = async (id: string, newStatus: TrialBookingRecord['status']) => {
    await updateBookingStatus(id, newStatus);
    onShowToast(`Trial status updated to "${newStatus}"`, 'success');
  };

  const handleOpenNotes = (booking: TrialBookingRecord) => {
    setEditingNotesId(booking.id);
    setNotesInput(booking.adminNotes || '');
  };

  const handleSaveNotes = async (id: string) => {
    const booking = trialBookings.find(b => b.id === id);
    if (booking) {
      await updateBookingStatus(id, booking.status, notesInput);
      setEditingNotesId(null);
      onShowToast('Admin notes saved', 'success');
    }
  };

  const handleDelete = async (id: string) => {
    await deleteTrialBooking(id);
    setDeleteConfirmId(null);
    onShowToast('Inquiry record deleted', 'info');
  };

  const newCount = trialBookings.filter(b => b.status === 'new').length;
  const contactedCount = trialBookings.filter(b => b.status === 'contacted').length;
  const scheduledCount = trialBookings.filter(b => b.status === 'scheduled').length;

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-white/95 rounded-2xl p-6 border border-emerald-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <ClipboardList className="w-5 h-5 text-[#086A47]" />
            <h1 className="text-xl font-extrabold text-[#0E2145]">Trial Class Inquiries & Admissions</h1>
          </div>
          <p className="text-xs text-slate-600 mt-1 font-medium">
            Manage incoming trial registrations, connect with parents/students on WhatsApp, and schedule 1-on-1 trial sessions.
          </p>
        </div>
      </div>

      {/* Filter Tabs & Search */}
      <div className="bg-white/95 rounded-2xl p-4 border border-emerald-200/80 shadow-xs space-y-4">
        
        {/* Status Filters */}
        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: 'all', label: `All Inquiries (${trialBookings.length})` },
            { id: 'new', label: `New (${newCount})`, badgeColor: 'bg-amber-100 text-amber-900 font-bold' },
            { id: 'contacted', label: `Contacted (${contactedCount})` },
            { id: 'scheduled', label: `Scheduled (${scheduledCount})` },
            { id: 'completed', label: 'Enrolled / Completed' },
            { id: 'cancelled', label: 'Cancelled' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setStatusFilter(tab.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                statusFilter === tab.id
                  ? 'bg-[#086A47] text-white shadow-2xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="flex items-center gap-3 pt-2 border-t border-slate-100">
          <Search className="w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by student name, guardian, email, WhatsApp, or course..."
            className="w-full text-xs sm:text-sm outline-hidden text-slate-800 placeholder:text-slate-400 font-medium"
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery('')} className="text-xs text-slate-400 hover:text-slate-600">
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Inquiries List */}
      <div className="space-y-4">
        {filteredBookings.map((b) => {
          const cleanPhone = b.whatsapp.replace(/[^0-9]/g, '');
          const waMessage = encodeURIComponent(`Assalamu Alaikum ${b.guardianName || b.studentName},\nThank you for registering for a 3-Day Free Trial at Al Hadi Quran Academy! We are excited to schedule your 1-on-1 session for ${b.courseInterested}. What time suits you best?`);

          return (
            <div
              key={b.id}
              className="bg-white/95 rounded-2xl border border-emerald-200/80 shadow-xs hover:shadow-md transition-all p-5 space-y-4"
            >
              {/* Header Row: Student Info & Status */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-bold text-[#0E2145]">{b.studentName}</h3>
                    {b.studentAge && (
                      <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-bold">
                        Age {b.studentAge}
                      </span>
                    )}
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                      b.status === 'new' 
                        ? 'bg-amber-100 text-amber-900 border border-amber-300' 
                        : b.status === 'contacted'
                        ? 'bg-blue-100 text-blue-900'
                        : b.status === 'scheduled'
                        ? 'bg-purple-100 text-purple-900'
                        : b.status === 'enrolled'
                        ? 'bg-emerald-100 text-emerald-900'
                        : 'bg-slate-100 text-slate-600'
                    }`}>
                      {b.status}
                    </span>

                  </div>

                  <p className="text-xs text-slate-500 font-medium mt-0.5">
                    Parent/Guardian: <span className="font-semibold text-slate-700">{b.guardianName || 'Self / Direct'}</span> • Received: <span className="font-semibold text-slate-700">{new Date(b.createdAt).toLocaleString()}</span>
                  </p>
                </div>

                {/* Status Dropdown & WhatsApp Action */}
                <div className="flex items-center gap-2 shrink-0">
                  <select
                    value={b.status}
                    onChange={(e) => handleStatusChange(b.id, e.target.value as any)}
                    className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 outline-hidden cursor-pointer"
                  >
                    <option value="new">Status: New</option>
                    <option value="contacted">Status: Contacted</option>
                    <option value="scheduled">Status: Scheduled</option>
                    <option value="completed">Status: Enrolled</option>
                    <option value="cancelled">Status: Cancelled</option>
                  </select>

                  <a
                    href={`https://wa.me/${cleanPhone}?text=${waMessage}`}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-2xs cursor-pointer transition-colors"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>

              {/* Grid: Course, Timezone, Schedule & Contact */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-[10px] font-bold uppercase text-slate-400 block mb-1">Course Requested</span>
                  <span className="font-bold text-[#086A47]">{b.courseInterested}</span>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-[10px] font-bold uppercase text-slate-400 block mb-1">Timezone & Time</span>
                  <span className="font-bold text-slate-800">{b.timezone || 'Not specified'}</span>
                  {b.preferredTime && <div className="text-slate-600 text-[11px]">{b.preferredTime}</div>}
                </div>

                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-[10px] font-bold uppercase text-slate-400 block mb-1">Preferred Days</span>
                  <span className="font-bold text-slate-800">{b.preferredDays || 'Flexible Schedule'}</span>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-[10px] font-bold uppercase text-slate-400 block mb-1">Contact Info</span>
                  <div className="font-bold text-slate-800 truncate">{b.whatsapp}</div>
                  <div className="text-slate-500 text-[11px] truncate">{b.email}</div>
                </div>
              </div>

              {/* Goal or Message */}
              {b.learningGoal && (
                <div className="text-xs bg-amber-50/50 border border-amber-200/60 p-3 rounded-xl text-slate-700">
                  <span className="font-bold text-amber-900 mr-1">Goal / Note:</span>
                  <span>{b.learningGoal}</span>
                </div>
              )}

              {/* Admin Notes Section */}
              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                {editingNotesId === b.id ? (
                  <div className="flex-1 flex items-center gap-2">
                    <input
                      type="text"
                      value={notesInput}
                      onChange={(e) => setNotesInput(e.target.value)}
                      placeholder="Add administrative notes (e.g. Assigned to Qari Sufian)..."
                      className="flex-1 px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-hidden"
                    />
                    <button
                      onClick={() => handleSaveNotes(b.id)}
                      className="px-3 py-1.5 bg-[#086A47] text-white text-xs font-bold rounded-xl cursor-pointer"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => setEditingNotesId(null)}
                      className="px-3 py-1.5 bg-slate-100 text-slate-700 text-xs font-bold rounded-xl cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-xs text-slate-600">
                    <MessageSquare className="w-3.5 h-3.5 text-slate-400" />
                    <span>{b.adminNotes ? <span className="font-semibold text-slate-800">{b.adminNotes}</span> : <span className="italic text-slate-400">No admin notes</span>}</span>
                    <button
                      onClick={() => handleOpenNotes(b)}
                      className="text-xs font-bold text-[#086A47] hover:underline ml-1 cursor-pointer"
                    >
                      Edit Note
                    </button>
                  </div>
                )}

                <button
                  onClick={() => setDeleteConfirmId(b.id)}
                  className="text-xs font-semibold text-rose-500 hover:text-rose-700 inline-flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Delete Record</span>
                </button>
              </div>

            </div>
          );
        })}

        {filteredBookings.length === 0 && (
          <div className="bg-white/95 rounded-2xl p-12 text-center border border-emerald-200/80 shadow-xs space-y-2">
            <ClipboardList className="w-8 h-8 text-slate-400 mx-auto" />
            <h3 className="text-base font-bold text-slate-800">No Inquiries Found</h3>
            <p className="text-xs text-slate-500 font-medium">
              No trial class requests match the selected search or status filter.
            </p>
          </div>
        )}
      </div>

      {/* Delete Confirmation */}
      {deleteConfirmId && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4 border border-rose-200">
            <div className="flex items-center gap-3 text-rose-600">
              <AlertTriangle className="w-6 h-6" />
              <h3 className="text-lg font-bold text-slate-900">Delete Inquiry Record?</h3>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
              Are you sure you want to permanently delete this student registration record?
            </p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setDeleteConfirmId(null)}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(deleteConfirmId)}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold cursor-pointer shadow-xs"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
