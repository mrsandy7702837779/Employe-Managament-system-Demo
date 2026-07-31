import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { PayrollRecord } from '../../types';
import { PayslipPreviewModal } from '../modals/PayslipPreviewModal';
import { DollarSign, Download, Eye, Search, Filter, FileText } from 'lucide-react';

export const PayrollPage: React.FC = () => {
  const { payroll } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMonth, setSelectedMonth] = useState('July 2026');
  const [selectedPayroll, setSelectedPayroll] = useState<PayrollRecord | null>(null);

  const filteredPayroll = payroll.filter((p) => {
    const matchesSearch =
      p.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.employeeId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.department.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesMonth = selectedMonth === 'All' || p.month === selectedMonth;
    return matchesSearch && matchesMonth;
  });

  const totalDisbursed = filteredPayroll.reduce((acc, curr) => acc + curr.netSalary, 0);

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-white flex items-center gap-2">
            <DollarSign className="w-6 h-6 text-emerald-400" />
            <span>Payroll Management</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Monthly salary disbursements, basic pay breakdown, allowances, tax deductions & digital payslips.
          </p>
        </div>

        <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/20 text-right">
          <span className="text-[10px] font-bold text-emerald-300 uppercase">Total Payroll Disbursed</span>
          <p className="text-xl font-black text-emerald-400">${totalDisbursed.toLocaleString()}</p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-sm flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search employee or ID..."
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-800/80 border border-slate-700/80 text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
          />
        </div>

        <select
          value={selectedMonth}
          onChange={(e) => setSelectedMonth(e.target.value)}
          className="px-3 py-2 rounded-xl bg-slate-800/80 border border-slate-700/80 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
        >
          <option value="July 2026">July 2026</option>
          <option value="June 2026">June 2026</option>
          <option value="May 2026">May 2026</option>
          <option value="All">All Months</option>
        </select>
      </div>

      {/* Payroll Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-950/80 border-b border-slate-800 text-slate-400 font-bold uppercase tracking-wider">
                <th className="py-3.5 px-4">Employee</th>
                <th className="py-3.5 px-4">Month</th>
                <th className="py-3.5 px-4">Basic Pay</th>
                <th className="py-3.5 px-4">Allowances</th>
                <th className="py-3.5 px-4">Deductions</th>
                <th className="py-3.5 px-4 font-black text-emerald-400">Net Salary</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-medium text-slate-200">
              {filteredPayroll.map((pay) => (
                <tr key={pay.id} className="hover:bg-slate-800/40 transition-colors">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={pay.employeeAvatar}
                        alt={pay.employeeName}
                        className="w-8 h-8 rounded-full object-cover ring-1 ring-slate-700"
                      />
                      <div>
                        <p className="font-bold text-slate-100">{pay.employeeName}</p>
                        <p className="text-[10px] text-slate-400">{pay.employeeId} • {pay.department}</p>
                      </div>
                    </div>
                  </td>

                  <td className="py-3 px-4 text-slate-300 font-semibold">{pay.month}</td>
                  <td className="py-3 px-4 font-mono">${pay.basicSalary.toLocaleString()}</td>
                  <td className="py-3 px-4 font-mono text-emerald-400">+${pay.allowances.toLocaleString()}</td>
                  <td className="py-3 px-4 font-mono text-rose-400">-${pay.deductions.toLocaleString()}</td>

                  <td className="py-3 px-4 font-mono font-black text-emerald-300 text-sm">
                    ${pay.netSalary.toLocaleString()}
                  </td>

                  <td className="py-3 px-4">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      {pay.status}
                    </span>
                  </td>

                  <td className="py-3 px-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={() => setSelectedPayroll(pay)}
                        className="px-2.5 py-1.5 rounded-lg bg-indigo-600/20 text-indigo-300 hover:bg-indigo-600 hover:text-white transition-all font-semibold text-[11px] flex items-center gap-1"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Payslip</span>
                      </button>

                      <button
                        onClick={() => alert(`Simulating PDF download for ${pay.employeeName}`)}
                        className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors"
                        title="Generate PDF Payslip"
                      >
                        <Download className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <PayslipPreviewModal
        payroll={selectedPayroll}
        onClose={() => setSelectedPayroll(null)}
      />

    </div>
  );
};
