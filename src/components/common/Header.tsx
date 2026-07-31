import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  Building2,
  ShieldCheck,
  UserCheck,
  ScanFace,
  RotateCcw,
  Sparkles,
  ChevronDown,
  LayoutGrid,
  Info
} from 'lucide-react';

export const Header: React.FC = () => {
  const {
    viewPortal,
    setViewPortal,
    currentEmployeeId,
    setCurrentEmployeeId,
    employees,
    currentEmployee,
    resetAllData
  } = useApp();

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 text-slate-900 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          
          {/* Logo & Portfolio Disclaimer Badge */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setViewPortal('landing')}
              className="flex items-center gap-2.5 text-left group focus:outline-none"
            >
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-sky-600 to-indigo-600 flex items-center justify-center text-white font-bold shadow-xs shadow-sky-500/20 group-hover:scale-105 transition-transform">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-base tracking-tight text-slate-900 group-hover:text-sky-600 transition-colors font-heading">
                    ProntoMoto
                  </span>
                  <span className="text-xs px-2 py-0.5 rounded-full font-semibold bg-sky-50 text-sky-700 border border-sky-200">
                    Services
                  </span>
                </div>
                <p className="text-[10px] text-slate-500 font-medium tracking-wide uppercase">
                  Employee Management System
                </p>
              </div>
            </button>

            <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-50 text-amber-800 border border-amber-200 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>Portfolio Demo Version</span>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center gap-1 sm:gap-1.5">
            
            <button
              onClick={() => setViewPortal('landing')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                viewPortal === 'landing'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Info className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Landing</span>
            </button>

            <button
              onClick={() => setViewPortal('select')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                viewPortal === 'select'
                  ? 'bg-sky-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Select Portal</span>
            </button>

            <button
              onClick={() => setViewPortal('admin')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                viewPortal === 'admin'
                  ? 'bg-indigo-600 text-white shadow-xs ring-1 ring-indigo-500/30'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5 text-indigo-500" />
              <span>Admin Portal</span>
            </button>

            <button
              onClick={() => setViewPortal('employee')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                viewPortal === 'employee'
                  ? 'bg-emerald-600 text-white shadow-xs ring-1 ring-emerald-500/30'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <UserCheck className="w-3.5 h-3.5 text-emerald-500" />
              <span>Employee Portal</span>
            </button>

            <button
              onClick={() => setViewPortal('face-auth')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                viewPortal === 'face-auth'
                  ? 'bg-purple-600 text-white shadow-xs ring-1 ring-purple-500/30'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <ScanFace className="w-3.5 h-3.5 text-purple-500" />
              <span className="hidden md:inline">Face Auth Demo</span>
            </button>
          </div>

          {/* Right actions: Employee Switcher (when in Employee view) & Reset */}
          <div className="flex items-center gap-2">
            {viewPortal === 'employee' && (
              <div className="relative group">
                <div className="flex items-center gap-2 px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200 text-xs">
                  <img
                    src={currentEmployee.avatar}
                    alt={currentEmployee.name}
                    className="w-6 h-6 rounded-full object-cover ring-1 ring-emerald-500"
                  />
                  <div className="hidden sm:block text-left">
                    <p className="font-semibold text-slate-800 truncate max-w-[100px] leading-tight">
                      {currentEmployee.name}
                    </p>
                    <p className="text-[10px] text-slate-500 truncate max-w-[100px]">
                      {currentEmployee.id}
                    </p>
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
                </div>

                <select
                  value={currentEmployeeId}
                  onChange={(e) => setCurrentEmployeeId(e.target.value)}
                  className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                  title="Switch Active Employee Persona"
                >
                  {employees.map((emp) => (
                    <option key={emp.id} value={emp.id} className="bg-white text-slate-900">
                      {emp.name} ({emp.id}) - {emp.designation}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <button
              onClick={resetAllData}
              title="Reset Demo Data"
              className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>
    </header>
  );
};
