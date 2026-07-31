import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  Clock,
  CalendarCheck,
  DollarSign,
  Megaphone,
  Cake,
  TrendingUp,
  User,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Calendar
} from 'lucide-react';

export const EmployeeDashboard: React.FC = () => {
  const {
    currentEmployee,
    attendance,
    toggleCheckIn,
    leaves,
    announcements,
    calendarEvents,
    setEmployeeTab
  } = useApp();

  // Find attendance for today
  const todayRecord = attendance.find((a) => a.employeeId === currentEmployee.id);
  const isCheckedIn = todayRecord && todayRecord.checkIn !== '-' && todayRecord.checkOut === '-';

  // My leaves
  const myLeaves = leaves.filter((l) => l.employeeId === currentEmployee.id);

  return (
    <div className="space-y-6">
      
      {/* Welcome Hero Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-emerald-950 to-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <img
              src={currentEmployee.avatar}
              alt={currentEmployee.name}
              className="w-16 h-16 rounded-2xl object-cover ring-2 ring-emerald-500 shadow-lg shrink-0"
            />
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2.5 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-semibold">
                  Employee Portal
                </span>
                <span className="text-slate-400 text-xs">{currentEmployee.id}</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-white">
                Welcome back, {currentEmployee.name} 👋
              </h1>
              <p className="text-xs text-slate-300 mt-0.5">
                {currentEmployee.designation} • {currentEmployee.department} Department
              </p>
            </div>
          </div>

          {/* Today's Check In / Check Out Live Widget */}
          <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-700/80 shrink-0 text-center space-y-2">
            <div className="text-[11px] text-slate-400 font-semibold flex items-center justify-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-emerald-400" />
              <span>Today's Shift: 09:00 AM - 06:00 PM</span>
            </div>

            <div className="flex items-center justify-center gap-3">
              <button
                onClick={() => toggleCheckIn(currentEmployee.id)}
                className={`px-6 py-2.5 rounded-xl font-extrabold text-xs shadow-md transition-all flex items-center gap-2 ${
                  isCheckedIn
                    ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-amber-500/20'
                    : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-600/20'
                }`}
              >
                <Clock className="w-4 h-4" />
                <span>{isCheckedIn ? 'Check Out Now' : 'Check In Now'}</span>
              </button>
            </div>

            <p className="text-[10px] text-slate-400">
              Check-In: <strong className="text-emerald-400">{todayRecord?.checkIn || '-'}</strong> | Check-Out:{' '}
              <strong className="text-amber-300">{todayRecord?.checkOut || '-'}</strong>
            </p>
          </div>
        </div>
      </div>

      {/* Leave Balances Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-400">Casual Leave Balance</span>
            <span className="p-2 rounded-xl bg-sky-500/10 text-sky-400 border border-sky-500/20">
              <CalendarCheck className="w-4 h-4" />
            </span>
          </div>
          <div className="flex items-baseline justify-between mt-2">
            <span className="text-3xl font-black text-white">8 <span className="text-xs text-slate-500 font-normal">/ 12 days</span></span>
            <span className="text-xs font-bold text-sky-400">Available</span>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-400">Sick Leave Balance</span>
            <span className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <CalendarCheck className="w-4 h-4" />
            </span>
          </div>
          <div className="flex items-baseline justify-between mt-2">
            <span className="text-3xl font-black text-white">5 <span className="text-xs text-slate-500 font-normal">/ 10 days</span></span>
            <span className="text-xs font-bold text-emerald-400">Available</span>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-400">Annual Paid Leave</span>
            <span className="p-2 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20">
              <CalendarCheck className="w-4 h-4" />
            </span>
          </div>
          <div className="flex items-baseline justify-between mt-2">
            <span className="text-3xl font-black text-white">14 <span className="text-xs text-slate-500 font-normal">/ 15 days</span></span>
            <span className="text-xs font-bold text-purple-400">Available</span>
          </div>
        </div>

      </div>

      {/* Quick Actions & Announcements Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Quick Actions Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
          <h3 className="font-bold text-white text-base flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-emerald-400" />
            <span>Quick Self-Service Actions</span>
          </h3>

          <div className="space-y-2">
            <button
              onClick={() => setEmployeeTab('leave')}
              className="w-full p-3 rounded-xl bg-slate-800/80 hover:bg-emerald-600/20 border border-slate-700 hover:border-emerald-500/40 text-left transition-all flex items-center justify-between group"
            >
              <div className="flex items-center gap-3 text-xs font-bold text-slate-200 group-hover:text-emerald-300">
                <CalendarCheck className="w-4 h-4 text-emerald-400" />
                <span>Apply for Leave</span>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-500 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => setEmployeeTab('payslips')}
              className="w-full p-3 rounded-xl bg-slate-800/80 hover:bg-emerald-600/20 border border-slate-700 hover:border-emerald-500/40 text-left transition-all flex items-center justify-between group"
            >
              <div className="flex items-center gap-3 text-xs font-bold text-slate-200 group-hover:text-emerald-300">
                <DollarSign className="w-4 h-4 text-emerald-400" />
                <span>View & Download Payslips</span>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-500 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => setEmployeeTab('profile')}
              className="w-full p-3 rounded-xl bg-slate-800/80 hover:bg-emerald-600/20 border border-slate-700 hover:border-emerald-500/40 text-left transition-all flex items-center justify-between group"
            >
              <div className="flex items-center gap-3 text-xs font-bold text-slate-200 group-hover:text-emerald-300">
                <User className="w-4 h-4 text-emerald-400" />
                <span>Update Contact Info & Skills</span>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-500 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Company Announcements */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-white text-base flex items-center gap-2">
                <Megaphone className="w-5 h-5 text-sky-400" />
                <span>Company Announcements</span>
              </h3>
              <button
                onClick={() => setEmployeeTab('announcements')}
                className="text-xs font-bold text-sky-400 hover:underline"
              >
                View All
              </button>
            </div>

            <div className="space-y-3">
              {announcements.slice(0, 2).map((ann) => (
                <div key={ann.id} className="p-4 rounded-xl bg-slate-800/50 border border-slate-700/50 text-xs">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-bold text-slate-100">{ann.title}</h4>
                    <span className="text-[10px] text-slate-400">{ann.date}</span>
                  </div>
                  <p className="text-slate-300 line-clamp-2 leading-relaxed">{ann.content}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
