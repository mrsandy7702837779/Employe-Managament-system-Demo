import React from 'react';
import { useApp } from '../../context/AppContext';
import { EmployeeSidebar } from './EmployeeSidebar';
import { EmployeeDashboard } from './EmployeeDashboard';
import { EmployeeProfilePage } from './EmployeeProfilePage';
import { EmployeeAttendancePage } from './EmployeeAttendancePage';
import { EmployeeLeavePage } from './EmployeeLeavePage';
import { EmployeePayslipsPage } from './EmployeePayslipsPage';
import { EmployeeAnnouncementsPage } from './EmployeeAnnouncementsPage';
import { EmployeeAssetsPage } from './EmployeeAssetsPage';
import { EmployeeSettingsPage } from './EmployeeSettingsPage';

export const EmployeeLayout: React.FC = () => {
  const { employeeTab } = useApp();

  return (
    <div className="flex min-h-[calc(100vh-4rem)] bg-slate-50 text-slate-900">
      
      {/* Employee Sidebar */}
      <EmployeeSidebar />

      {/* Main Content View */}
      <main className="flex-1 p-6 lg:p-8 overflow-y-auto max-w-7xl mx-auto w-full">
        {employeeTab === 'dashboard' && <EmployeeDashboard />}
        {employeeTab === 'profile' && <EmployeeProfilePage />}
        {employeeTab === 'attendance' && <EmployeeAttendancePage />}
        {employeeTab === 'leave' && <EmployeeLeavePage />}
        {employeeTab === 'payslips' && <EmployeePayslipsPage />}
        {employeeTab === 'announcements' && <EmployeeAnnouncementsPage />}
        {employeeTab === 'assets' && <EmployeeAssetsPage />}
        {employeeTab === 'settings' && <EmployeeSettingsPage />}
      </main>

    </div>
  );
};
