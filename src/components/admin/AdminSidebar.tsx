import React from 'react';
import { useApp } from '../../context/AppContext';
import { AdminTab } from '../../types';
import {
  LayoutDashboard,
  Users,
  CalendarCheck,
  Clock,
  DollarSign,
  Laptop,
  Megaphone,
  Calendar as CalendarIcon,
  GitFork,
  FileCheck2,
  UserX,
  Settings,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';

interface SidebarItem {
  id: AdminTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: number | string;
}

export const AdminSidebar: React.FC = () => {
  const { adminTab, setAdminTab, employees, leaves } = useApp();

  const pendingLeavesCount = leaves.filter((l) => l.status === 'Pending').length;

  const sidebarItems: SidebarItem[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'employees', label: 'Employees', icon: Users, badge: employees.length },
    { id: 'attendance', label: 'Attendance', icon: Clock },
    { id: 'leave', label: 'Leave Requests', icon: CalendarCheck, badge: pendingLeavesCount > 0 ? pendingLeavesCount : undefined },
    { id: 'payroll', label: 'Payroll', icon: DollarSign },
    { id: 'assets', label: 'Assets', icon: Laptop },
    { id: 'announcements', label: 'Announcements', icon: Megaphone },
    { id: 'calendar', label: 'Calendar', icon: CalendarIcon },
    { id: 'reporting', label: 'Reporting Matrix', icon: GitFork },
    { id: 'templates', label: 'Templates', icon: FileCheck2 },
    { id: 'archived', label: 'Archived Employees', icon: UserX },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside className="w-64 bg-white border-r border-slate-200 text-slate-700 flex flex-col shrink-0 min-h-[calc(100vh-4rem)] shadow-xs">
      
      {/* Sidebar Header Badge */}
      <div className="p-4 border-b border-slate-100 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-700 border border-indigo-200 flex items-center justify-center font-bold">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-xs font-bold text-slate-900 uppercase tracking-wider font-heading">
              Admin Portal
            </h2>
            <p className="text-[10px] text-slate-500 font-medium">HR Command Center</p>
          </div>
        </div>
      </div>

      {/* Navigation List */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {sidebarItems.map((item) => {
          const Icon = item.icon;
          const isActive = adminTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setAdminTab(item.id)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 group cursor-pointer ${
                isActive
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-4 h-4 transition-colors ${isActive ? 'text-white' : 'text-slate-500 group-hover:text-indigo-600'}`} />
                <span>{item.label}</span>
              </div>

              {item.badge !== undefined && (
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : typeof item.badge === 'number' && item.badge > 0
                      ? 'bg-amber-100 text-amber-800 border border-amber-200'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom Footer Info */}
      <div className="p-4 border-t border-slate-100 text-[11px] text-slate-500">
        <p className="font-semibold text-slate-700">ProntoMoto EMS v2.4</p>
        <p className="text-[10px] text-slate-400">Client Freelance Demo Build</p>
      </div>
    </aside>
  );
};
