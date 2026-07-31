import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { PayrollRecord } from '../../types';
import { PayslipPreviewModal } from '../modals/PayslipPreviewModal';
import { DollarSign, Download, Eye, CheckCircle2 } from 'lucide-react';

export const EmployeePayslipsPage: React.FC = () => {
  const { currentEmployee, payroll } = useApp();
  const [selectedPayroll, setSelectedPayroll] = useState<PayrollRecord | null>(null);

  const myPayroll = payroll.filter((p) => p.employeeId === currentEmployee.id);

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black text-white flex items-center gap-2">
          <DollarSign className="w-6 h-6 text-emerald-400" />
          <span>My Payslips & Compensation</span>
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          View monthly salary disbursements, basic pay, tax deductions & download official payslips.
        </p>
      </div>

      {/* Payslips Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-950/80 border-b border-slate-800 text-slate-400 font-bold uppercase tracking-wider">
                <th className="py-3.5 px-4">Pay Period</th>
                <th className="py-3.5 px-4">Payment Date</th>
                <th className="py-3.5 px-4">Basic Salary</th>
                <th className="py-3.5 px-4">Allowances</th>
                <th className="py-3.5 px-4">Deductions</th>
                <th className="py-3.5 px-4 font-black text-emerald-400">Net Pay</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-medium text-slate-200">
              {myPayroll.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-8 text-center text-slate-500">
                    No payslips generated yet.
                  </td>
                </tr>
              ) : (
                myPayroll.map((pay) => (
                  <tr key={pay.id} className="hover:bg-slate-800/40">
                    <td className="py-3 px-4 font-bold text-white">{pay.month}</td>
                    <td className="py-3 px-4 text-slate-400 font-mono">{pay.paymentDate}</td>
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
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => setSelectedPayroll(pay)}
                          className="px-3 py-1.5 rounded-lg bg-emerald-600/20 text-emerald-300 hover:bg-emerald-600 hover:text-white transition-all font-semibold text-xs flex items-center gap-1"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>View Payslip</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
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
