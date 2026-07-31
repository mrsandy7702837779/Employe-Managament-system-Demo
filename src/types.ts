export type Department = 
  | 'Engineering'
  | 'Human Resources'
  | 'Sales'
  | 'Finance'
  | 'Marketing'
  | 'Customer Support'
  | 'Operations';

export type EmploymentStatus = 'Active' | 'On Leave' | 'Probation' | 'Remote' | 'Archived';

export interface EmergencyContact {
  name: string;
  relation: string;
  phone: string;
}

export interface DocumentItem {
  id: string;
  name: string;
  type: string;
  uploadDate: string;
  size: string;
}

export interface Employee {
  id: string; // e.g. PMS-1001
  name: string;
  email: string;
  phone: string;
  avatar: string;
  department: Department;
  designation: string;
  status: EmploymentStatus;
  joiningDate: string;
  salary: number;
  manager: string;
  location: string;
  address: string;
  emergencyContact: EmergencyContact;
  skills: string[];
  projects: string[];
  documents: DocumentItem[];
  birthDate: string; // YYYY-MM-DD
  anniversaryDate: string; // YYYY-MM-DD
  education?: string;
  experienceYears?: number;
  certifications?: string[];
}

export interface AttendanceRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  employeeAvatar: string;
  department: Department;
  date: string; // YYYY-MM-DD
  checkIn: string; // HH:MM AM/PM
  checkOut: string; // HH:MM AM/PM
  workingHours: number;
  status: 'Present' | 'Late' | 'Absent' | 'On Leave' | 'Half Day';
}

export type LeaveType = 'Casual Leave' | 'Sick Leave' | 'Annual Leave' | 'Maternity/Paternity' | 'Unpaid Leave';
export type LeaveStatus = 'Pending' | 'Approved' | 'Rejected';

export interface LeaveRequest {
  id: string;
  employeeId: string;
  employeeName: string;
  employeeAvatar: string;
  department: Department;
  leaveType: LeaveType;
  startDate: string;
  endDate: string;
  daysCount: number;
  reason: string;
  status: LeaveStatus;
  appliedDate: string;
}

export interface PayrollRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  employeeAvatar: string;
  department: Department;
  designation: string;
  month: string; // e.g., "July 2026"
  basicSalary: number;
  allowances: number;
  deductions: number;
  netSalary: number;
  status: 'Paid' | 'Processing' | 'Pending';
  paymentDate: string;
}

export type AssetType = 'Laptop' | 'Monitor' | 'Keyboard' | 'Mouse' | 'Phone' | 'Headset' | 'Other';
export type AssetStatus = 'Assigned' | 'In Repair' | 'Available' | 'Retired';

export interface CompanyAsset {
  id: string;
  name: string;
  category: AssetType;
  serialNumber: string;
  assignedToId?: string;
  assignedToName?: string;
  assignedToAvatar?: string;
  status: AssetStatus;
  issueDate?: string;
  condition: 'New' | 'Excellent' | 'Good' | 'Fair';
}

export interface CompanyAnnouncement {
  id: string;
  title: string;
  content: string;
  category: 'Important' | 'General' | 'HR' | 'Event' | 'Policy';
  author: string;
  date: string;
  pinned: boolean;
  targetAudience: string;
}

export interface CalendarEventItem {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  type: 'Birthday' | 'Anniversary' | 'Holiday' | 'Event' | 'Leave';
  description?: string;
  employeeName?: string;
}

export interface HRTemplate {
  id: string;
  title: string;
  category: string;
  description: string;
  lastUpdated: string;
  fileSize: string;
  content: string;
}

export interface ArchivedEmployee extends Employee {
  archivedDate: string;
  reasonForExit: string;
  exitClearanceStatus: 'Completed' | 'Pending' | 'In Progress';
}

export interface SystemSettings {
  companyName: string;
  companyLogoText: string;
  theme: 'light' | 'dark' | 'system';
  emailNotifications: boolean;
  slackIntegrations: boolean;
  autoApproveLeaves: boolean;
  workingHoursStart: string;
  workingHoursEnd: string;
}

export type ViewPortal = 'landing' | 'portal-select' | 'admin' | 'employee' | 'face-auth';

export type AdminTab = 
  | 'dashboard'
  | 'employees'
  | 'attendance'
  | 'leave'
  | 'payroll'
  | 'assets'
  | 'announcements'
  | 'calendar'
  | 'reporting'
  | 'templates'
  | 'archived'
  | 'settings';

export type EmployeeTab = 
  | 'dashboard'
  | 'profile'
  | 'attendance'
  | 'leave'
  | 'payslips'
  | 'announcements'
  | 'assets'
  | 'settings';
