import React, { useState } from 'react';
import { useCms } from '../context/CmsContext';
import { AdminLogin } from '../components/admin/AdminLogin';
import { AdminLayout, AdminTab } from '../components/admin/AdminLayout';
import { AdminOverview } from '../components/admin/AdminOverview';
import { AdminTeachers } from '../components/admin/AdminTeachers';
import { AdminCourses } from '../components/admin/AdminCourses';
import { AdminPages } from '../components/admin/AdminPages';
import { AdminTestimonials } from '../components/admin/AdminTestimonials';
import { AdminAnnouncements } from '../components/admin/AdminAnnouncements';
import { AdminHomeContent } from '../components/admin/AdminHomeContent';
import { AdminContact } from '../components/admin/AdminContact';
import { AdminBookings } from '../components/admin/AdminBookings';
import { AdminSettings } from '../components/admin/AdminSettings';
import { AdminHeaderNav } from '../components/admin/AdminHeaderNav';
import { AdminPageText } from '../components/admin/AdminPageText';
import { AdminResources } from '../components/admin/AdminResources';
import { AdminKidsZone } from '../components/admin/AdminKidsZone';

interface AdminPageProps {
  onNavigate: (path: string) => void;
}

export const AdminPage: React.FC<AdminPageProps> = ({ onNavigate }) => {
  const { adminUser } = useCms();
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [toast, setToast] = useState<{ type: 'success' | 'error' | 'info'; message: string } | null>(null);

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    setToast({ type, message });
    setTimeout(() => {
      setToast(null);
    }, 3500);
  };

  // If unauthenticated, show secure login portal
  if (!adminUser) {
    return <AdminLogin onNavigatePublic={onNavigate} />;
  }

  // Render Admin Dashboard
  return (
    <AdminLayout
      activeTab={activeTab}
      onSelectTab={setActiveTab}
      onNavigatePublic={onNavigate}
      toastMessage={toast}
      onClearToast={() => setToast(null)}
    >
      {activeTab === 'overview' && (
        <AdminOverview onSelectTab={setActiveTab} onShowToast={showToast} />
      )}
      {activeTab === 'teachers' && (
        <AdminTeachers onShowToast={showToast} />
      )}
      {activeTab === 'courses' && (
        <AdminCourses onShowToast={showToast} />
      )}
      {activeTab === 'pages' && (
        <AdminPages onShowToast={showToast} />
      )}
      {activeTab === 'headernav' && (
        <AdminHeaderNav onShowToast={showToast} />
      )}
      {activeTab === 'pagetext' && (
        <AdminPageText onShowToast={showToast} />
      )}
      {activeTab === 'resources' && (
        <AdminResources onShowToast={showToast} />
      )}
      {activeTab === 'kidszone' && (
        <AdminKidsZone onShowToast={showToast} />
      )}
      {activeTab === 'testimonials' && (
        <AdminTestimonials onShowToast={showToast} />
      )}
      {activeTab === 'announcements' && (
        <AdminAnnouncements onShowToast={showToast} />
      )}
      {activeTab === 'homepage' && (
        <AdminHomeContent onShowToast={showToast} />
      )}
      {activeTab === 'contact' && (
        <AdminContact onShowToast={showToast} />
      )}
      {activeTab === 'bookings' && (
        <AdminBookings onShowToast={showToast} />
      )}
      {activeTab === 'settings' && (
        <AdminSettings onShowToast={showToast} />
      )}
    </AdminLayout>
  );
};
