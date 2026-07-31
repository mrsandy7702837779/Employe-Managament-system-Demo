import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Clock, Search, Filter, CheckCircle2, AlertCircle, XCircle, Calendar } from 'lucide-react';

export const AttendancePage: React.FC = () => {
  const { attendance, employees } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDept, setSelectedDept] = useState('All');

  const filteredAttendance = attendance.filter((rec) => {
    const matchesSearch =
      rec.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      rec.employeeId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDept = selectedDept === 'All' || rec.department === selectedDept;
    return matchesSearch && matchesDept;
  });

  // Calculate stats
  const totalRecords = filteredAttendance.length;
  const presentCount = filteredAttendance.filter((a) => a.status === 'Present').length;
  const lateCount = filteredAttendance.filter((a) => a.status === 'Late').length;
  const absentCount = filteredAttendance.filter((a) => a.status === 'Absent').length;
  const leaveCount = filteredAttendance.filter((a) => a.status === 'On Leave').length;
  const overallPct = totalRecords > 0 ? Math.round(((presentCount + lateCount) / totalRecords) * 100) : 100;

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-white flex items-center gap-2">
            <Clock className="w-6 h-6 text-indigo-400" />
            <span>Attendance & Time Tracking</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Realtime daily check-in logs, check-out timestamps, working hours, punctuality & overall attendance %.
          </p>
        </div>

        <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs font-bold text-slate-200">
          <Calendar className="w-4 h-4 text-indigo-400" />
          <span>July 31, 2026 (Today)</span>
        </div>
      </div>

      {/* Summary Stat Badges */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-center">
          <span className="text-[10px] font-bold text-slate-400 uppercase">Total Logged</span>
          <p className="text-2xl font-black text-white mt-0.5">{totalRecords}</p>
        </div>

        <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/20 text-center">
          <span className="text-[10px] font-bold text-emerald-300 uppercase">Present</span>
          <p className="text-2xl font-black text-emerald-400 mt-0.5">{presentCount}</p>
        </div>

        <div className="p-4 rounded-xl bg-amber-950/40 border border-amber-500/20 text-center">
          <span className="text-[10px] font-bold text-amber-300 uppercase">Late</span>
          <p className="text-2xl font-black text-amber-400 mt-0.5">{lateCount}</p>
        </div>

        <div className="p-4 rounded-xl bg-purple-950/40 border border-purple-500/20 text-center">
          <span className="text-[10px] font-bold text-purple-300 uppercase">On Leave</span>
          <p className="text-2xl font-black text-purple-400 mt-0.5">{leaveCount}</p>
        </div>

        <div className="p-4 rounded-xl bg-rose-950/40 border border-rose-500/20 text-center col-span-2 sm:col-span-1">
          <span className="text-[10px] font-bold text-rose-300 uppercase">Attendance Rate</span>
          <p className="text-2xl font-black text-rose-400 mt-0.5">{overallPct}%</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-sm flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search employee name or ID..."
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-800/80 border border-slate-700/80 text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
          />
        </div>

        <select
          value={selectedDept}
          onChange={(e) => setSelectedDept(e.target.value)}
          className="px-3 py-2 rounded-xl bg-slate-800/80 border border-slate-700/80 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
        >
          <option value="All">All Departments</option>
          <option value="Engineering">Engineering</option>
          <option value="Human Resources">Human Resources</option>
          <option value="Sales">Sales</option>
          <option value="Finance">Finance</option>
          <option value="Marketing">Marketing</option>
          <option value="Customer Support">Customer Support</option>
          <option value="Operations">Operations</option>
        </select>
      </div>

      {/* Attendance Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-950/80 border-b border-slate-800 text-slate-400 font-bold uppercase tracking-wider">
                <th className="py-3.5 px-4">Employee</th>
                <th className="py-3.5 px-4">Department</th>
                <th className="py-3.5 px-4">Date</th>
                <th className="py-3.5 px-4">Check-In</th>
                <th className="py-3.5 px-4">Check-Out</th>
                <th className="py-3.5 px-4">Working Hours</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Attendance %</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-medium text-slate-200">
              {filteredAttendance.map((rec) => {
                const attPct = rec.status === 'Present' ? '100%' : rec.status === 'Late' ? '90%' : rec.status === 'On Leave' ? 'Leave' : '0%';

                return (
                  <tr key={rec.id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={rec.employeeAvatar}
                          alt={rec.employeeName}
                          className="w-8 h-8 rounded-full object-cover ring-1 ring-slate-700"
                        />
                        <div>
                          <p className="font-bold text-slate-100">{rec.employeeName}</p>
                          <p className="text-[10px] text-slate-400">{rec.employeeId}</p>
                        </div>
                      </div>
                    </td>

                    <td className="py-3 px-4 text-slate-300">{rec.department}</td>
                    <td className="py-3 px-4 text-slate-400 font-mono">{rec.date}</td>

                    <td className="py-3 px-4 font-mono font-bold text-slate-200">
                      {rec.checkIn}
                    </td>

                    <td className="py-3 px-4 font-mono font-bold text-slate-200">
                      {rec.checkOut}
                    </td>

                    <td className="py-3 px-4 font-semibold text-slate-300">
                      {rec.workingHours > 0 ? `${rec.workingHours} hrs` : '-'}
                    </td>

                    <td className="py-3 px-4">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                        rec.status === 'Present'
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                          : rec.status === 'Late'
                          ? 'bg-amber-500/10 text-amber-300 border border-amber-500/20'
                          : rec.status === 'On Leave'
                          ? 'bg-purple-500/10 text-purple-300 border border-purple-500/20'
                          : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                      }`}>
                        {rec.status}
                      </span>
                    </td>

                    <td className="py-3 px-4 text-right font-bold text-indigo-400">
                      {attPct}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
