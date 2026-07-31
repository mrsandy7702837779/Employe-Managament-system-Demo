import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  ShieldCheck,
  UserCheck,
  ScanFace,
  ArrowRight,
  Users,
  CalendarCheck,
  DollarSign,
  Briefcase,
  FileText,
  Clock,
  Sparkles
} from 'lucide-react';

export const PortalSelector: React.FC = () => {
  const { setViewPortal } = useApp();

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-slate-50 text-slate-900 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      
      {/* Background radial effects */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-indigo-100/50 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-emerald-100/50 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto w-full relative z-10">
        
        {/* Header Title */}
        <div className="text-center space-y-3 mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-semibold text-slate-700 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-sky-600" />
            <span>Instant Demo Access • No Login Credentials Needed</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 font-heading">
            Choose Portal
          </h2>
          <p className="text-slate-600 text-sm sm:text-base max-w-xl mx-auto">
            Select an entry portal to explore the features, layouts, and simulated workflows of ProntoMoto Services.
          </p>
        </div>

        {/* Portal Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          
          {/* Card 1: Admin Portal */}
          <button
            onClick={() => setViewPortal('admin')}
            className="group relative bg-white border border-slate-200 hover:border-indigo-300 rounded-2xl p-8 text-left transition-all duration-300 shadow-sm hover:shadow-lg hover:-translate-y-1 flex flex-col justify-between cursor-pointer"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-14 h-14 rounded-2xl bg-indigo-50 border border-indigo-100 text-indigo-700 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <ShieldCheck className="w-7 h-7" />
                </div>
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                  HR Management
                </span>
              </div>

              <h3 className="text-2xl font-bold text-slate-900 group-hover:text-indigo-600 transition-colors mb-2 font-heading">
                Admin Portal
              </h3>
              
              <p className="text-sm text-slate-600 leading-relaxed mb-6">
                Full-featured HR & Management Command Center. Manage 40 employees, leave approvals, monthly attendance logs, payroll payslips, hardware assets, calendar & reporting matrix.
              </p>

              <div className="grid grid-cols-2 gap-2 text-xs text-slate-700 font-medium mb-8">
                <div className="flex items-center gap-1.5 p-2.5 rounded-lg bg-slate-50 border border-slate-100">
                  <Users className="w-3.5 h-3.5 text-indigo-600" />
                  <span>40 Employees</span>
                </div>
                <div className="flex items-center gap-1.5 p-2.5 rounded-lg bg-slate-50 border border-slate-100">
                  <CalendarCheck className="w-3.5 h-3.5 text-indigo-600" />
                  <span>Leave Approvals</span>
                </div>
                <div className="flex items-center gap-1.5 p-2.5 rounded-lg bg-slate-50 border border-slate-100">
                  <DollarSign className="w-3.5 h-3.5 text-indigo-600" />
                  <span>Payroll & Payslips</span>
                </div>
                <div className="flex items-center gap-1.5 p-2.5 rounded-lg bg-slate-50 border border-slate-100">
                  <Briefcase className="w-3.5 h-3.5 text-indigo-600" />
                  <span>Asset Registry</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-100 text-indigo-600 font-bold text-sm">
              <span>Open Admin Dashboard</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </div>
          </button>

          {/* Card 2: Employee Portal */}
          <button
            onClick={() => setViewPortal('employee')}
            className="group relative bg-white border border-slate-200 hover:border-emerald-300 rounded-2xl p-8 text-left transition-all duration-300 shadow-sm hover:shadow-lg hover:-translate-y-1 flex flex-col justify-between cursor-pointer"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-100 text-emerald-700 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <UserCheck className="w-7 h-7" />
                </div>
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                  Self-Service
                </span>
              </div>

              <h3 className="text-2xl font-bold text-slate-900 group-hover:text-emerald-600 transition-colors mb-2 font-heading">
                Employee Portal
              </h3>

              <p className="text-sm text-slate-600 leading-relaxed mb-6">
                Self-Service Dashboard for team members. Perform live daily attendance check-in/out, apply for leave, view & download monthly payslips, inspect assigned assets & edit profile details.
              </p>

              <div className="grid grid-cols-2 gap-2 text-xs text-slate-700 font-medium mb-8">
                <div className="flex items-center gap-1.5 p-2.5 rounded-lg bg-slate-50 border border-slate-100">
                  <Clock className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Live Attendance Timer</span>
                </div>
                <div className="flex items-center gap-1.5 p-2.5 rounded-lg bg-slate-50 border border-slate-100">
                  <CalendarCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Apply Leaves</span>
                </div>
                <div className="flex items-center gap-1.5 p-2.5 rounded-lg bg-slate-50 border border-slate-100">
                  <FileText className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Download Payslips</span>
                </div>
                <div className="flex items-center gap-1.5 p-2.5 rounded-lg bg-slate-50 border border-slate-100">
                  <Briefcase className="w-3.5 h-3.5 text-emerald-600" />
                  <span>My Hardware Assets</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-100 text-emerald-600 font-bold text-sm">
              <span>Open Employee Dashboard</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </div>
          </button>

        </div>

        {/* Third Banner option: Face Recognition Demo */}
        <div className="mt-8 max-w-4xl mx-auto">
          <button
            onClick={() => setViewPortal('face-auth')}
            className="w-full bg-white border border-purple-200 hover:border-purple-300 rounded-xl p-5 text-left transition-all duration-300 flex items-center justify-between group shadow-xs hover:shadow-md cursor-pointer"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-700 border border-purple-200 flex items-center justify-center shrink-0">
                <ScanFace className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="font-bold text-slate-900 text-base group-hover:text-purple-600 transition-colors font-heading">
                    Face Authentication Demo
                  </h4>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-purple-50 text-purple-700 border border-purple-200">
                    Interactive Feature
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">
                  Test the biometrics face verification simulation with animated webcam frame and vector landmark scan.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-purple-700 font-bold text-xs shrink-0 pl-4">
              <span className="hidden sm:inline">Launch Face Scan</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </button>
        </div>

      </div>
    </div>
  );
};
