import React from 'react';
import { useApp } from '../../context/AppContext';
import { UserX, RotateCcw, CheckCircle2 } from 'lucide-react';

export const ArchivedEmployeesPage: React.FC = () => {
  const { archivedEmployees, restoreEmployee } = useApp();

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black text-white flex items-center gap-2">
          <UserX className="w-6 h-6 text-rose-400" />
          <span>Archived Employees</span>
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Historical record of former employees, exit dates, clearance status & one-click restoration to active registry.
        </p>
      </div>

      {/* Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-950/80 border-b border-slate-800 text-slate-400 font-bold uppercase tracking-wider">
                <th className="py-3.5 px-4">Employee</th>
                <th className="py-3.5 px-4">Department</th>
                <th className="py-3.5 px-4">Archived Date</th>
                <th className="py-3.5 px-4">Reason for Exit</th>
                <th className="py-3.5 px-4">Clearance Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-medium text-slate-200">
              {archivedEmployees.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-slate-500">
                    No archived employees currently.
                  </td>
                </tr>
              ) : (
                archivedEmployees.map((emp) => (
                  <tr key={emp.id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={emp.avatar}
                          alt={emp.name}
                          className="w-8 h-8 rounded-full object-cover ring-1 ring-slate-700 grayscale opacity-80"
                        />
                        <div>
                          <p className="font-bold text-slate-100">{emp.name}</p>
                          <p className="text-[10px] text-slate-400">{emp.id} • {emp.designation}</p>
                        </div>
                      </div>
                    </td>

                    <td className="py-3 px-4 text-slate-300">{emp.department}</td>
                    <td className="py-3 px-4 text-slate-400 font-mono">{emp.archivedDate}</td>
                    <td className="py-3 px-4 text-slate-300 italic">{emp.reasonForExit}</td>

                    <td className="py-3 px-4">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>{emp.exitClearanceStatus}</span>
                      </span>
                    </td>

                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => restoreEmployee(emp.id)}
                        className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center gap-1.5 ml-auto transition-colors"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Restore Employee</span>
                      </button>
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
