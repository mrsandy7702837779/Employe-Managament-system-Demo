import React from 'react';
import { useApp } from '../../context/AppContext';
import { EmployeeTab } from '../../types';
import {
  LayoutDashboard,
  User,
  Clock,
  CalendarCheck,
  DollarSign,
  Megaphone,
  Laptop,
  Settings,
  UserCheck
} from 'lucide-react';

interface SidebarItem {
  id: EmployeeTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

export const EmployeeSidebar: React.FC = () => {
  const { employeeTab, setEmployeeTab, currentEmployee } = useApp();

  const sidebarItems: SidebarItem[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'profile', label: 'My Profile', icon: User },
    { id: 'attendance', label: 'Attendance', icon: Clock },
    { id: 'leave', label: 'Leave', icon: CalendarCheck },
    { id: 'payslips', label: 'Payslips', icon: DollarSign },
    { id: 'announcements', label: 'Announcements', icon: Megaphone },
    { id: 'assets', label: 'Assets', icon: Laptop },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside className="w-64 bg-white border-r border-slate-200 text-slate-700 flex flex-col shrink-0 min-h-[calc(100vh-4rem)] shadow-xs">
      
      {/* Current Active Employee Card */}
      <div className="p-4 border-b border-slate-100 flex items-center gap-3">
        <img
          src={currentEmployee.avatar}
          alt={currentEmployee.name}
          className="w-10 h-10 rounded-xl object-cover ring-2 ring-emerald-500/30 shrink-0"
        />
        <div className="overflow-hidden">
          <h2 className="text-xs font-bold text-slate-900 truncate font-heading">
            {currentEmployee.name}
          </h2>
          <p className="text-[10px] text-emerald-700 font-semibold truncate">
            {currentEmployee.designation}
          </p>
          <p className="text-[10px] text-slate-400 font-mono">
            {currentEmployee.id}
          </p>
        </div>
      </div>

      {/* Navigation List */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {sidebarItems.map((item) => {
          const Icon = item.icon;
          const isActive = employeeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setEmployeeTab(item.id)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 group cursor-pointer ${
                isActive
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-4 h-4 transition-colors ${isActive ? 'text-white' : 'text-slate-500 group-hover:text-emerald-600'}`} />
                <span>{item.label}</span>
              </div>
            </button>
          );
        })}
      </nav>

      {/* Footer Info */}
      <div className="p-4 border-t border-slate-100 text-[11px] text-slate-500">
        <p className="font-semibold text-slate-700">Self-Service Portal</p>
        <p className="text-[10px] text-slate-400">ProntoMoto Employee Hub</p>
      </div>

    </aside>
  );
};
