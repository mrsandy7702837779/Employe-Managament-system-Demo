import React from 'react';
import { useApp } from '../../context/AppContext';
import { AdminSidebar } from './AdminSidebar';
import { AdminDashboard } from './AdminDashboard';
import { EmployeesPage } from './EmployeesPage';
import { AttendancePage } from './AttendancePage';
import { LeaveManagementPage } from './LeaveManagementPage';
import { PayrollPage } from './PayrollPage';
import { AssetsPage } from './AssetsPage';
import { AnnouncementsPage } from './AnnouncementsPage';
import { CalendarPage } from './CalendarPage';
import { ReportingMatrixPage } from './ReportingMatrixPage';
import { TemplatesPage } from './TemplatesPage';
import { ArchivedEmployeesPage } from './ArchivedEmployeesPage';
import { SettingsPage } from './SettingsPage';

export const AdminLayout: React.FC = () => {
  const { adminTab } = useApp();

  return (
    <div className="flex min-h-[calc(100vh-4rem)] bg-slate-50 text-slate-900">
      
      {/* Sidebar */}
      <AdminSidebar />

      {/* Main Content View Container */}
      <main className="flex-1 p-6 lg:p-8 overflow-y-auto max-w-7xl mx-auto w-full">
        {adminTab === 'dashboard' && <AdminDashboard />}
        {adminTab === 'employees' && <EmployeesPage />}
        {adminTab === 'attendance' && <AttendancePage />}
        {adminTab === 'leave' && <LeaveManagementPage />}
        {adminTab === 'payroll' && <PayrollPage />}
        {adminTab === 'assets' && <AssetsPage />}
        {adminTab === 'announcements' && <AnnouncementsPage />}
        {adminTab === 'calendar' && <CalendarPage />}
        {adminTab === 'reporting' && <ReportingMatrixPage />}
        {adminTab === 'templates' && <TemplatesPage />}
        {adminTab === 'archived' && <ArchivedEmployeesPage />}
        {adminTab === 'settings' && <SettingsPage />}
      </main>

    </div>
  );
};
