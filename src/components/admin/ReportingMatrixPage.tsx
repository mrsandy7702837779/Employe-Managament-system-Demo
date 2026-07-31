import React from 'react';
import { useApp } from '../../context/AppContext';
import { GitFork, User, ShieldCheck, ChevronDown, Layers } from 'lucide-react';

export const ReportingMatrixPage: React.FC = () => {
  const { employees } = useApp();

  // Organizational Hierarchy Levels
  const executive = {
    name: 'Sarah Jenkins',
    title: 'Chief Executive Officer (CEO)',
    department: 'Executive Board',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=250'
  };

  const vps = [
    {
      name: 'Sophia Chen',
      title: 'Head of People Operations',
      dept: 'Human Resources',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
      reports: ['Chloe Bennett', 'HR Specialists']
    },
    {
      name: 'Alexander Rivera',
      title: 'Senior Principal & Engineering Director',
      dept: 'Engineering',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250',
      reports: ['Marcus Vance (Staff UI)', 'Hannah Abbott (DevOps)', 'Benjamin Hayes (Backend)', 'Gabriel Morales (Mobile)', 'Daniel Kim']
    },
    {
      name: 'Michael Brown',
      title: 'VP of Global Sales',
      dept: 'Sales',
      avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=250',
      reports: ['Jessica Taylor', 'Jonathan Myers']
    },
    {
      name: 'Victoria Sterling',
      title: 'Chief Financial Officer (CFO)',
      dept: 'Finance',
      avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=250',
      reports: ['David Miller (Controller)', 'Financial Analysts']
    },
  ];

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black text-white flex items-center gap-2">
          <GitFork className="w-6 h-6 text-indigo-400" />
          <span>Organizational Reporting Matrix</span>
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Visual executive reporting hierarchy, department leaders, team leads & direct reports.
        </p>
      </div>

      {/* Visual Hierarchy Tree */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-sm flex flex-col items-center overflow-x-auto space-y-8">
        
        {/* CEO Level 1 */}
        <div className="flex flex-col items-center">
          <div className="bg-gradient-to-r from-indigo-900 via-indigo-950 to-indigo-900 border-2 border-indigo-500/60 rounded-2xl p-4 shadow-xl flex items-center gap-3 text-white max-w-xs w-full">
            <img
              src={executive.avatar}
              alt={executive.name}
              className="w-12 h-12 rounded-xl object-cover ring-2 ring-indigo-400"
            />
            <div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-500/30 text-indigo-200">
                Level 1 Executive
              </span>
              <h3 className="font-extrabold text-sm text-white mt-0.5">{executive.name}</h3>
              <p className="text-[11px] text-indigo-300 font-semibold">{executive.title}</p>
            </div>
          </div>

          <div className="w-0.5 h-8 bg-indigo-500/50" />
        </div>

        {/* VP / Department Leaders Level 2 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-6xl">
          {vps.map((vp) => (
            <div key={vp.name} className="flex flex-col items-center">
              
              <div className="bg-slate-800 border border-slate-700 rounded-2xl p-4 shadow-lg w-full space-y-3">
                <div className="flex items-center gap-3">
                  <img
                    src={vp.avatar}
                    alt={vp.name}
                    className="w-10 h-10 rounded-xl object-cover ring-1 ring-slate-600"
                  />
                  <div>
                    <h4 className="font-bold text-slate-100 text-xs">{vp.name}</h4>
                    <p className="text-[10px] text-indigo-400 font-semibold">{vp.title}</p>
                  </div>
                </div>

                <div className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-[11px] space-y-1">
                  <span className="text-slate-500 text-[10px] font-bold uppercase">Direct Reports:</span>
                  <div className="space-y-1">
                    {vp.reports.map((rep, idx) => (
                      <div key={idx} className="flex items-center gap-1.5 text-slate-300 font-medium">
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                        <span>{rep}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>

    </div>
  );
};
