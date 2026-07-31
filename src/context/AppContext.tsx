import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Employee,
  AttendanceRecord,
  LeaveRequest,
  PayrollRecord,
  CompanyAsset,
  CompanyAnnouncement,
  CalendarEventItem,
  HRTemplate,
  ArchivedEmployee,
  SystemSettings,
  ViewPortal,
  AdminTab,
  EmployeeTab
} from '../types';
import {
  INITIAL_EMPLOYEES,
  INITIAL_ATTENDANCE,
  INITIAL_LEAVES,
  INITIAL_PAYROLL,
  INITIAL_ASSETS,
  INITIAL_ANNOUNCEMENTS,
  INITIAL_CALENDAR_EVENTS,
  INITIAL_TEMPLATES,
  INITIAL_ARCHIVED,
  INITIAL_SETTINGS
} from '../data/mockData';

export interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'info' | 'warning' | 'error';
}

interface AppContextType {
  viewPortal: ViewPortal;
  setViewPortal: (portal: ViewPortal) => void;
  adminTab: AdminTab;
  setAdminTab: (tab: AdminTab) => void;
  employeeTab: EmployeeTab;
  setEmployeeTab: (tab: EmployeeTab) => void;
  currentEmployeeId: string;
  setCurrentEmployeeId: (id: string) => void;
  currentEmployee: Employee;

  // Datasets
  employees: Employee[];
  attendance: AttendanceRecord[];
  leaves: LeaveRequest[];
  payroll: PayrollRecord[];
  assets: CompanyAsset[];
  announcements: CompanyAnnouncement[];
  calendarEvents: CalendarEventItem[];
  templates: HRTemplate[];
  archivedEmployees: ArchivedEmployee[];
  settings: SystemSettings;

  // Toast
  toasts: ToastMessage[];
  showToast: (message: string, type?: ToastMessage['type']) => void;

  // Actions
  addEmployee: (newEmp: Omit<Employee, 'id'>) => void;
  updateEmployee: (emp: Employee) => void;
  archiveEmployee: (employeeId: string, reason: string) => void;
  restoreEmployee: (archivedId: string) => void;
  updateLeaveStatus: (leaveId: string, status: 'Approved' | 'Rejected') => void;
  applyLeave: (leave: Omit<LeaveRequest, 'id' | 'status' | 'appliedDate'>) => void;
  toggleCheckIn: (employeeId: string) => void;
  addAnnouncement: (announcement: Omit<CompanyAnnouncement, 'id' | 'date'>) => void;
  assignAsset: (assetId: string, employeeId: string) => void;
  updateSettings: (newSettings: Partial<SystemSettings>) => void;
  resetAllData: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [viewPortal, setViewPortal] = useState<ViewPortal>('landing');
  const [adminTab, setAdminTab] = useState<AdminTab>('dashboard');
  const [employeeTab, setEmployeeTab] = useState<EmployeeTab>('dashboard');
  const [currentEmployeeId, setCurrentEmployeeId] = useState<string>('PMS-1001');

  const [employees, setEmployees] = useState<Employee[]>(INITIAL_EMPLOYEES);
  const [attendance, setAttendance] = useState<AttendanceRecord[]>(INITIAL_ATTENDANCE);
  const [leaves, setLeaves] = useState<LeaveRequest[]>(INITIAL_LEAVES);
  const [payroll, setPayroll] = useState<PayrollRecord[]>(INITIAL_PAYROLL);
  const [assets, setAssets] = useState<CompanyAsset[]>(INITIAL_ASSETS);
  const [announcements, setAnnouncements] = useState<CompanyAnnouncement[]>(INITIAL_ANNOUNCEMENTS);
  const [calendarEvents, setCalendarEvents] = useState<CalendarEventItem[]>(INITIAL_CALENDAR_EVENTS);
  const [templates] = useState<HRTemplate[]>(INITIAL_TEMPLATES);
  const [archivedEmployees, setArchivedEmployees] = useState<ArchivedEmployee[]>(INITIAL_ARCHIVED);
  const [settings, setSettings] = useState<SystemSettings>(INITIAL_SETTINGS);

  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const showToast = (message: string, type: ToastMessage['type'] = 'info') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const currentEmployee = employees.find((e) => e.id === currentEmployeeId) || employees[0];

  const addEmployee = (newEmpData: Omit<Employee, 'id'>) => {
    const nextIdNum = 1000 + employees.length + archivedEmployees.length + 1;
    const newId = `PMS-${nextIdNum}`;
    const newEmp: Employee = { ...newEmpData, id: newId };
    setEmployees((prev) => [newEmp, ...prev]);
    showToast(`Employee ${newEmp.name} (${newId}) added successfully!`, 'success');
  };

  const updateEmployee = (updatedEmp: Employee) => {
    setEmployees((prev) => prev.map((e) => (e.id === updatedEmp.id ? updatedEmp : e)));
    showToast(`Profile updated for ${updatedEmp.name}`, 'success');
  };

  const archiveEmployee = (employeeId: string, reason: string) => {
    const target = employees.find((e) => e.id === employeeId);
    if (!target) return;

    const archivedItem: ArchivedEmployee = {
      ...target,
      status: 'Archived',
      archivedDate: new Date().toISOString().split('T')[0],
      reasonForExit: reason || 'Contract ended / Resigned',
      exitClearanceStatus: 'Completed'
    };

    setEmployees((prev) => prev.filter((e) => e.id !== employeeId));
    setArchivedEmployees((prev) => [archivedItem, ...prev]);
    showToast(`Archived record for ${target.name}`, 'warning');
  };

  const restoreEmployee = (archivedId: string) => {
    const target = archivedEmployees.find((e) => e.id === archivedId);
    if (!target) return;

    const restoredEmp: Employee = {
      ...target,
      status: 'Active'
    };

    setArchivedEmployees((prev) => prev.filter((e) => e.id !== archivedId));
    setEmployees((prev) => [restoredEmp, ...prev]);
    showToast(`Restored employee ${target.name} to active registry`, 'success');
  };

  const updateLeaveStatus = (leaveId: string, status: 'Approved' | 'Rejected') => {
    setLeaves((prev) =>
      prev.map((l) => (l.id === leaveId ? { ...l, status } : l))
    );
    showToast(`Leave request ${leaveId} set to ${status}`, status === 'Approved' ? 'success' : 'error');
  };

  const applyLeave = (leaveData: Omit<LeaveRequest, 'id' | 'status' | 'appliedDate'>) => {
    const leaveId = `LV-${Math.floor(100 + Math.random() * 900)}`;
    const newLeave: LeaveRequest = {
      ...leaveData,
      id: leaveId,
      status: 'Pending',
      appliedDate: new Date().toISOString().split('T')[0]
    };
    setLeaves((prev) => [newLeave, ...prev]);
    showToast(`Submitted leave application ${leaveId}`, 'info');
  };

  const toggleCheckIn = (empId: string) => {
    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    setAttendance((prev) => {
      const existingIndex = prev.findIndex((a) => a.employeeId === empId);
      if (existingIndex >= 0) {
        const item = prev[existingIndex];
        const isCheckedIn = item.checkIn !== '-' && item.checkOut === '-';
        if (isCheckedIn) {
          // Check out action
          const updated = { ...item, checkOut: timeStr };
          showToast(`Checked out successfully at ${timeStr}`, 'info');
          const clone = [...prev];
          clone[existingIndex] = updated;
          return clone;
        } else {
          // Re-check in action
          const updated = { ...item, checkIn: timeStr, checkOut: '-', status: 'Present' as const };
          showToast(`Checked in successfully at ${timeStr}`, 'success');
          const clone = [...prev];
          clone[existingIndex] = updated;
          return clone;
        }
      } else {
        // New record
        const emp = employees.find((e) => e.id === empId);
        if (!emp) return prev;
        const newRecord: AttendanceRecord = {
          id: `att-${empId}`,
          employeeId: empId,
          employeeName: emp.name,
          employeeAvatar: emp.avatar,
          department: emp.department,
          date: now.toISOString().split('T')[0],
          checkIn: timeStr,
          checkOut: '-',
          workingHours: 8,
          status: 'Present'
        };
        showToast(`Checked in successfully at ${timeStr}`, 'success');
        return [newRecord, ...prev];
      }
    });
  };

  const addAnnouncement = (annData: Omit<CompanyAnnouncement, 'id' | 'date'>) => {
    const newAnn: CompanyAnnouncement = {
      ...annData,
      id: `ANC-${Math.floor(10 + Math.random() * 90)}`,
      date: new Date().toISOString().split('T')[0]
    };
    setAnnouncements((prev) => [newAnn, ...prev]);
    showToast('Company announcement published', 'success');
  };

  const assignAsset = (assetId: string, employeeId: string) => {
    const emp = employees.find((e) => e.id === employeeId);
    setAssets((prev) =>
      prev.map((a) =>
        a.id === assetId
          ? {
              ...a,
              status: employeeId ? 'Assigned' : 'Available',
              assignedToId: employeeId || undefined,
              assignedToName: emp?.name,
              assignedToAvatar: emp?.avatar,
              issueDate: new Date().toISOString().split('T')[0]
            }
          : a
      )
    );
    showToast(`Asset reassigned successfully`, 'success');
  };

  const updateSettings = (newSettings: Partial<SystemSettings>) => {
    setSettings((prev) => ({ ...prev, ...newSettings }));
    showToast('Settings saved successfully', 'success');
  };

  const resetAllData = () => {
    setEmployees(INITIAL_EMPLOYEES);
    setAttendance(INITIAL_ATTENDANCE);
    setLeaves(INITIAL_LEAVES);
    setPayroll(INITIAL_PAYROLL);
    setAssets(INITIAL_ASSETS);
    setAnnouncements(INITIAL_ANNOUNCEMENTS);
    setCalendarEvents(INITIAL_CALENDAR_EVENTS);
    setArchivedEmployees(INITIAL_ARCHIVED);
    setSettings(INITIAL_SETTINGS);
    showToast('Reset data to initial state', 'info');
  };

  return (
    <AppContext.Provider
      value={{
        viewPortal,
        setViewPortal,
        adminTab,
        setAdminTab,
        employeeTab,
        setEmployeeTab,
        currentEmployeeId,
        setCurrentEmployeeId,
        currentEmployee,

        employees,
        attendance,
        leaves,
        payroll,
        assets,
        announcements,
        calendarEvents,
        templates,
        archivedEmployees,
        settings,

        toasts,
        showToast,

        addEmployee,
        updateEmployee,
        archiveEmployee,
        restoreEmployee,
        updateLeaveStatus,
        applyLeave,
        toggleCheckIn,
        addAnnouncement,
        assignAsset,
        updateSettings,
        resetAllData
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
