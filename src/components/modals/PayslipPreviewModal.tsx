import React from 'react';
import { PayrollRecord } from '../../types';
import { X, Printer, Download, Building2, CheckCircle2 } from 'lucide-react';

interface PayslipModalProps {
  payroll: PayrollRecord | null;
  onClose: () => void;
}

export const PayslipPreviewModal: React.FC<PayslipModalProps> = ({ payroll, onClose }) => {
  if (!payroll) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    alert(`Simulating PDF payslip download for ${payroll.employeeName} (${payroll.month})`);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-xl w-full text-slate-100 shadow-2xl p-6 relative print:p-0 print:border-none print:bg-white print:text-black">
        
        {/* Header (Hidden when printing) */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800 print:hidden">
          <div className="flex items-center gap-2">
            <Building2 className="w-5 h-5 text-indigo-400" />
            <h3 className="font-bold text-white text-base">Official Salary Slip Preview</h3>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Printable Payslip Card Body */}
        <div id="printable-payslip" className="mt-4 p-6 bg-slate-950 border border-slate-800 rounded-2xl space-y-6 print:bg-white print:text-black print:border-none">
          
          {/* Company Branding */}
          <div className="flex items-center justify-between border-b border-slate-800 print:border-gray-200 pb-4">
            <div>
              <h2 className="text-xl font-black text-white print:text-black">ProntoMoto Services LLC</h2>
              <p className="text-xs text-slate-400 print:text-gray-600">402 Sunset Blvd, Austin, TX 78701</p>
            </div>
            <div className="text-right">
              <span className="text-xs font-bold text-indigo-400 uppercase tracking-widest block">PAYSLIP</span>
              <span className="text-sm font-extrabold text-slate-200 print:text-black">{payroll.month}</span>
            </div>
          </div>

          {/* Employee Info Grid */}
          <div className="grid grid-cols-2 gap-4 text-xs">
            <div>
              <span className="text-slate-500 print:text-gray-500 font-semibold">Employee Name:</span>
              <p className="font-bold text-slate-100 print:text-black text-sm">{payroll.employeeName}</p>
            </div>
            <div>
              <span className="text-slate-500 print:text-gray-500 font-semibold">Employee ID:</span>
              <p className="font-mono font-bold text-indigo-400 print:text-black">{payroll.employeeId}</p>
            </div>
            <div>
              <span className="text-slate-500 print:text-gray-500 font-semibold">Department:</span>
              <p className="font-semibold text-slate-200 print:text-black">{payroll.department}</p>
            </div>
            <div>
              <span className="text-slate-500 print:text-gray-500 font-semibold">Designation:</span>
              <p className="font-semibold text-slate-200 print:text-black">{payroll.designation}</p>
            </div>
          </div>

          {/* Breakdown Table */}
          <div className="border border-slate-800 print:border-gray-200 rounded-xl overflow-hidden text-xs">
            <div className="bg-slate-900 print:bg-gray-100 p-2.5 font-bold text-slate-300 print:text-black border-b border-slate-800 print:border-gray-200 grid grid-cols-2">
              <span>Earnings & Deductions</span>
              <span className="text-right">Amount ($)</span>
            </div>

            <div className="p-3 space-y-2 divide-y divide-slate-800/60 print:divide-gray-200">
              <div className="flex justify-between pt-1">
                <span className="text-slate-400 print:text-gray-700">Basic Monthly Salary</span>
                <span className="font-mono font-semibold text-slate-200 print:text-black">${payroll.basicSalary.toLocaleString()}</span>
              </div>

              <div className="flex justify-between pt-1">
                <span className="text-slate-400 print:text-gray-700">Housing & Transport Allowances</span>
                <span className="font-mono font-semibold text-emerald-400 print:text-emerald-700">+${payroll.allowances.toLocaleString()}</span>
              </div>

              <div className="flex justify-between pt-1">
                <span className="text-slate-400 print:text-gray-700">Tax Withholding & Insurance Deductions</span>
                <span className="font-mono font-semibold text-rose-400 print:text-rose-700">-${payroll.deductions.toLocaleString()}</span>
              </div>
            </div>

            <div className="bg-indigo-950/60 print:bg-indigo-50 p-3 font-bold text-slate-100 print:text-black border-t border-slate-800 print:border-gray-200 flex justify-between text-sm">
              <span>NET PAYABLE SALARY:</span>
              <span className="font-mono text-emerald-400 print:text-emerald-800 text-base font-black">
                ${payroll.netSalary.toLocaleString()}
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] text-slate-500 print:text-gray-500 pt-2 border-t border-slate-800/80 print:border-gray-200">
            <div className="flex items-center gap-1 text-emerald-400">
              <CheckCircle2 className="w-4 h-4" />
              <span>Status: Direct Deposit Paid ({payroll.paymentDate})</span>
            </div>
            <span>System Generated Document</span>
          </div>

        </div>

        {/* Action Controls */}
        <div className="mt-6 flex items-center justify-end gap-3 print:hidden">
          <button
            onClick={handlePrint}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-2"
          >
            <Printer className="w-4 h-4" />
            <span>Print Payslip</span>
          </button>

          <button
            onClick={handleDownload}
            className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-md shadow-indigo-600/20 flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            <span>Download PDF</span>
          </button>
        </div>

      </div>
    </div>
  );
};
