import React from 'react';
import { useApp } from '../../context/AppContext';
import { Clock, CheckCircle2, Calendar, TrendingUp } from 'lucide-react';

export const EmployeeAttendancePage: React.FC = () => {
  const { currentEmployee, attendance, toggleCheckIn } = useApp();

  const myAttendance = attendance.filter((a) => a.employeeId === currentEmployee.id);
  const todayRec = myAttendance.find((a) => a.date === '2026-07-31');
  const isCheckedIn = todayRec && todayRec.checkIn !== '-' && todayRec.checkOut === '-';

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-white flex items-center gap-2">
            <Clock className="w-6 h-6 text-emerald-400" />
            <span>My Attendance & Shift Logging</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Perform daily check-in / check-out, inspect working hours duration & review attendance history.
          </p>
        </div>

        {/* Live Check-in Button */}
        <button
          onClick={() => toggleCheckIn(currentEmployee.id)}
          className={`px-6 py-3 rounded-2xl font-black text-xs shadow-lg transition-all flex items-center gap-2 ${
            isCheckedIn
              ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-amber-500/20'
              : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-600/20'
          }`}
        >
          <Clock className="w-4 h-4" />
          <span>{isCheckedIn ? 'Check Out' : 'Check In'}</span>
        </button>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-sm">
          <span className="text-[10px] font-bold text-slate-400 uppercase">Today's Check In</span>
          <p className="text-2xl font-black text-emerald-400 mt-1 font-mono">{todayRec?.checkIn || '-'}</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-sm">
          <span className="text-[10px] font-bold text-slate-400 uppercase">Today's Check Out</span>
          <p className="text-2xl font-black text-amber-300 mt-1 font-mono">{todayRec?.checkOut || '-'}</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-sm">
          <span className="text-[10px] font-bold text-slate-400 uppercase">Working Hours</span>
          <p className="text-2xl font-black text-white mt-1">{todayRec?.workingHours || 0} hrs</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-sm">
          <span className="text-[10px] font-bold text-slate-400 uppercase">Punctuality Score</span>
          <p className="text-2xl font-black text-emerald-400 mt-1">100%</p>
        </div>
      </div>

      {/* Attendance History Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-800">
          <h3 className="font-bold text-white text-sm">Attendance History Log</h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-950/80 border-b border-slate-800 text-slate-400 font-bold uppercase tracking-wider">
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Check-In</th>
                <th className="py-3 px-4">Check-Out</th>
                <th className="py-3 px-4">Hours</th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-medium text-slate-200">
              {myAttendance.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-slate-500">
                    No attendance records logged yet for this month.
                  </td>
                </tr>
              ) : (
                myAttendance.map((rec) => (
                  <tr key={rec.id} className="hover:bg-slate-800/40">
                    <td className="py-3 px-4 font-mono text-slate-300">{rec.date}</td>
                    <td className="py-3 px-4 font-mono font-bold text-slate-200">{rec.checkIn}</td>
                    <td className="py-3 px-4 font-mono font-bold text-slate-200">{rec.checkOut}</td>
                    <td className="py-3 px-4 font-bold text-slate-300">{rec.workingHours} hrs</td>
                    <td className="py-3 px-4">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                        {rec.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
