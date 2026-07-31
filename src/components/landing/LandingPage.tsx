import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  ShieldAlert,
  ArrowRight,
  Building2,
  ShieldCheck,
  UserCheck,
  ScanFace,
  Lock,
  Layers,
  Sparkles,
  CheckCircle2,
  FileCode2,
  Users
} from 'lucide-react';

export const LandingPage: React.FC = () => {
  const { setViewPortal } = useApp();

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-slate-50 text-slate-900 flex flex-col justify-between relative overflow-hidden">
      
      {/* Background Subtle Soft Ambient Accents */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-sky-100/60 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-indigo-100/50 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 lg:py-16 relative z-10 my-auto">
        
        {/* Top Floating Badge */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-sky-200 text-sky-800 text-xs font-semibold tracking-wide shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-sky-600" />
            <span>Freelance Project Case Study & Architecture Preview</span>
          </div>
        </div>

        {/* Hero Section */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.15] font-heading">
            ProntoMoto Services <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-sky-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Employee Management System
            </span>
          </h1>

          <p className="text-base sm:text-lg font-bold text-slate-500 tracking-wider uppercase font-heading">
            Portfolio Demonstration
          </p>
        </div>

        {/* Disclaimer Notice Box */}
        <div className="mt-8 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm relative">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl bg-amber-50 text-amber-700 border border-amber-200 shrink-0">
              <ShieldAlert className="w-6 h-6 text-amber-600" />
            </div>
            
            <div className="space-y-3 text-slate-600 text-sm sm:text-base leading-relaxed">
              <p className="font-semibold text-slate-900 text-base">
                This website is a demonstration version created to showcase the design, architecture, and functionality of an Employee Management System developed as a freelance project.
              </p>
              
              <p className="text-slate-600">
                The original production system is privately maintained by the client and contains confidential employee information.
              </p>
              
              <p className="text-slate-600">
                For privacy and security reasons, public access to the production application is not available.
              </p>
              
              <p className="text-slate-500 text-xs sm:text-sm pt-2 border-t border-slate-100">
                This demo contains only fictional sample data and is intended solely for portfolio and recruitment purposes.
              </p>
            </div>
          </div>

          {/* Action CTA Button */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 border-t border-slate-100">
            <button
              onClick={() => setViewPortal('select')}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-500 hover:to-indigo-500 text-white font-bold text-base shadow-sm shadow-sky-600/20 flex items-center justify-center gap-3 transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
            >
              <span>Continue to Portal Selector</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Quick Direct Jump Cards */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          <button
            onClick={() => setViewPortal('admin')}
            className="p-5 rounded-xl bg-white border border-slate-200 hover:border-indigo-300 hover:shadow-md text-left transition-all group cursor-pointer"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="p-2.5 rounded-lg bg-indigo-50 text-indigo-700 border border-indigo-100">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-600 group-hover:translate-x-1 transition-all" />
            </div>
            <h3 className="font-bold text-slate-900 group-hover:text-indigo-600 transition-colors font-heading text-lg">
              Admin HR Portal
            </h3>
            <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
              Explore 40 employees, leave approvals, payroll, assets, reporting matrix & templates.
            </p>
          </button>

          <button
            onClick={() => setViewPortal('employee')}
            className="p-5 rounded-xl bg-white border border-slate-200 hover:border-emerald-300 hover:shadow-md text-left transition-all group cursor-pointer"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="p-2.5 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-100">
                <UserCheck className="w-5 h-5" />
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 group-hover:translate-x-1 transition-all" />
            </div>
            <h3 className="font-bold text-slate-900 group-hover:text-emerald-600 transition-colors font-heading text-lg">
              Employee Portal
            </h3>
            <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
              Self-service dashboard, live attendance check-in, leave requests, payslips & assets.
            </p>
          </button>

          <button
            onClick={() => setViewPortal('face-auth')}
            className="p-5 rounded-xl bg-white border border-slate-200 hover:border-purple-300 hover:shadow-md text-left transition-all group cursor-pointer"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="p-2.5 rounded-lg bg-purple-50 text-purple-700 border border-purple-100">
                <ScanFace className="w-5 h-5" />
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-purple-600 group-hover:translate-x-1 transition-all" />
            </div>
            <h3 className="font-bold text-slate-900 group-hover:text-purple-600 transition-colors font-heading text-lg">
              Face Recognition Demo
            </h3>
            <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
              Interactive biometric face login simulator with animated laser reticle scan.
            </p>
          </button>
        </div>

      </div>

      {/* Footer info */}
      <footer className="py-5 text-center text-xs text-slate-500 border-t border-slate-200 bg-white">
        <p className="font-medium">ProntoMoto Services EMS • Portfolio Demonstration • Confidential Client Case Study</p>
      </footer>
    </div>
  );
};
