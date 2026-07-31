import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { LeaveStatus } from '../../types';
import { CalendarCheck, CheckCircle2, XCircle, Clock, Search, Check, X } from 'lucide-react';

export const LeaveManagementPage: React.FC = () => {
  const { leaves, updateLeaveStatus } = useApp();
  const [statusFilter, setStatusFilter] = useState<LeaveStatus | 'All'>('Pending');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredLeaves = leaves.filter((l) => {
    const matchesStatus = statusFilter === 'All' || l.status === statusFilter;
    const matchesSearch =
      l.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.leaveType.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.reason.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const pendingCount = leaves.filter((l) => l.status === 'Pending').length;
  const approvedCount = leaves.filter((l) => l.status === 'Approved').length;
  const rejectedCount = leaves.filter((l) => l.status === 'Rejected').length;

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-white flex items-center gap-2">
            <CalendarCheck className="w-6 h-6 text-indigo-400" />
            <span>Leave Management</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Review time-off requests, inspect leave duration & reasons, approve or reject applications.
          </p>
        </div>

        {/* Tab Filter Badges */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-900 border border-slate-800 shrink-0">
          <button
            onClick={() => setStatusFilter('Pending')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
              statusFilter === 'Pending'
                ? 'bg-amber-500 text-slate-950 shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>Pending ({pendingCount})</span>
          </button>

          <button
            onClick={() => setStatusFilter('Approved')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
              statusFilter === 'Approved'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Approved ({approvedCount})</span>
          </button>

          <button
            onClick={() => setStatusFilter('Rejected')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
              statusFilter === 'Rejected'
                ? 'bg-rose-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <XCircle className="w-3.5 h-3.5" />
            <span>Rejected ({rejectedCount})</span>
          </button>

          <button
            onClick={() => setStatusFilter('All')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              statusFilter === 'All'
                ? 'bg-slate-700 text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            All ({leaves.length})
          </button>
        </div>
      </div>

      {/* Leave Requests Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredLeaves.length === 0 ? (
          <div className="col-span-full py-12 text-center text-slate-500 bg-slate-900 rounded-2xl border border-slate-800">
            No leave requests found for this status tab.
          </div>
        ) : (
          filteredLeaves.map((leave) => (
            <div
              key={leave.id}
              className="bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-2xl p-5 shadow-sm transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={leave.employeeAvatar}
                      alt={leave.employeeName}
                      className="w-10 h-10 rounded-full object-cover ring-1 ring-slate-700"
                    />
                    <div>
                      <h4 className="font-bold text-slate-100 text-sm">{leave.employeeName}</h4>
                      <p className="text-[10px] text-slate-400">{leave.department}</p>
                    </div>
                  </div>

                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                    leave.status === 'Approved'
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                      : leave.status === 'Rejected'
                      ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                      : 'bg-amber-500/10 text-amber-300 border border-amber-500/20'
                  }`}>
                    {leave.status}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-slate-800/50 border border-slate-700/50 space-y-2 text-xs mb-3">
                  <div className="flex justify-between items-center font-semibold">
                    <span className="text-indigo-400">{leave.leaveType}</span>
                    <span className="text-slate-300 font-bold">{leave.daysCount} Days</span>
                  </div>

                  <div className="text-[11px] text-slate-400 font-mono">
                    {leave.startDate} → {leave.endDate}
                  </div>

                  <p className="text-slate-300 text-xs italic bg-slate-900/60 p-2 rounded-lg border border-slate-800">
                    "{leave.reason}"
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex items-center justify-between text-xs text-slate-500 border-t border-slate-800/80">
                <span className="text-[10px]">Applied: {leave.appliedDate}</span>

                {leave.status === 'Pending' ? (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateLeaveStatus(leave.id, 'Approved')}
                      className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold flex items-center gap-1 transition-colors"
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>Approve</span>
                    </button>

                    <button
                      onClick={() => updateLeaveStatus(leave.id, 'Rejected')}
                      className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-bold flex items-center gap-1 transition-colors"
                    >
                      <X className="w-3.5 h-3.5" />
                      <span>Reject</span>
                    </button>
                  </div>
                ) : (
                  <span className="text-[11px] font-medium text-slate-400">Status Locked</span>
                )}
              </div>

            </div>
          ))
        )}
      </div>

    </div>
  );
};
