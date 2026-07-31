import React from 'react';
import { Employee } from '../../types';
import {
  X,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Briefcase,
  DollarSign,
  User,
  ShieldAlert,
  FileText,
  Award,
  Layers,
  Building2,
  Download
} from 'lucide-react';

interface DrawerProps {
  employee: Employee | null;
  onClose: () => void;
  onArchive?: (employeeId: string) => void;
}

export const EmployeeProfileDrawer: React.FC<DrawerProps> = ({ employee, onClose, onArchive }) => {
  if (!employee) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-950/80 backdrop-blur-sm flex justify-end animate-fade-in">
      <div className="w-full max-w-2xl bg-slate-900 border-l border-slate-800 text-slate-100 h-full flex flex-col shadow-2xl overflow-y-auto">
        
        {/* Drawer Header */}
        <div className="p-6 border-b border-slate-800 flex items-center justify-between sticky top-0 bg-slate-900/95 backdrop-blur z-20">
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              {employee.id}
            </span>
            <h2 className="text-lg font-bold text-white">Employee Profile Details</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Body Content */}
        <div className="p-6 space-y-6">
          
          {/* Main Hero Card */}
          <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-800/80 to-slate-900 border border-slate-700/80 flex flex-col sm:flex-row items-center sm:items-start gap-5 relative">
            <img
              src={employee.avatar}
              alt={employee.name}
              className="w-24 h-24 rounded-2xl object-cover ring-2 ring-indigo-500/50 shadow-xl shrink-0"
            />
            
            <div className="text-center sm:text-left space-y-1 flex-1">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                <h3 className="text-xl font-black text-white">{employee.name}</h3>
                <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                  employee.status === 'Active'
                    ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                    : employee.status === 'On Leave'
                    ? 'bg-amber-500/10 text-amber-300 border border-amber-500/20'
                    : 'bg-sky-500/10 text-sky-300 border border-sky-500/20'
                }`}>
                  {employee.status}
                </span>
              </div>
              
              <p className="text-indigo-400 font-semibold text-sm">{employee.designation}</p>
              <p className="text-slate-400 text-xs flex items-center justify-center sm:justify-start gap-1">
                <Building2 className="w-3.5 h-3.5 text-slate-500" />
                <span>{employee.department} Department</span>
              </p>
              <p className="text-slate-400 text-xs flex items-center justify-center sm:justify-start gap-1 pt-1">
                <MapPin className="w-3.5 h-3.5 text-slate-500" />
                <span>{employee.location}</span>
              </p>
            </div>
          </div>

          {/* Personal Details */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
              <User className="w-4 h-4 text-indigo-400" />
              <span>Personal & Contact Details</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-800/40 border border-slate-700/50 space-y-1">
                <span className="text-slate-500 font-medium">Email Address</span>
                <p className="font-semibold text-slate-200 flex items-center gap-1.5 truncate">
                  <Mail className="w-3.5 h-3.5 text-indigo-400" />
                  <span>{employee.email}</span>
                </p>
              </div>

              <div className="p-3 rounded-xl bg-slate-800/40 border border-slate-700/50 space-y-1">
                <span className="text-slate-500 font-medium">Phone Number</span>
                <p className="font-semibold text-slate-200 flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-indigo-400" />
                  <span>{employee.phone}</span>
                </p>
              </div>

              <div className="p-3 rounded-xl bg-slate-800/40 border border-slate-700/50 space-y-1">
                <span className="text-slate-500 font-medium">Reporting Manager</span>
                <p className="font-semibold text-slate-200 flex items-center gap-1.5">
                  <Briefcase className="w-3.5 h-3.5 text-indigo-400" />
                  <span>{employee.manager}</span>
                </p>
              </div>

              <div className="p-3 rounded-xl bg-slate-800/40 border border-slate-700/50 space-y-1">
                <span className="text-slate-500 font-medium">Joining Date</span>
                <p className="font-semibold text-slate-200 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                  <span>{employee.joiningDate}</span>
                </p>
              </div>

              <div className="p-3 rounded-xl bg-slate-800/40 border border-slate-700/50 space-y-1">
                <span className="text-slate-500 font-medium">Annual Salary (Demo)</span>
                <p className="font-bold text-emerald-400 flex items-center gap-1.5">
                  <DollarSign className="w-3.5 h-3.5 text-emerald-400" />
                  <span>${employee.salary.toLocaleString()} / year</span>
                </p>
              </div>

              <div className="p-3 rounded-xl bg-slate-800/40 border border-slate-700/50 space-y-1">
                <span className="text-slate-500 font-medium">Birth Date</span>
                <p className="font-semibold text-slate-200">
                  {employee.birthDate}
                </p>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-800/40 border border-slate-700/50 text-xs space-y-1">
              <span className="text-slate-500 font-medium">Residential Address</span>
              <p className="font-medium text-slate-200">{employee.address}</p>
            </div>
          </div>

          {/* Emergency Contact */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-amber-400" />
              <span>Emergency Contact</span>
            </h4>

            <div className="p-4 rounded-xl bg-amber-500/5 border border-amber-500/20 text-xs space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-bold text-slate-200">{employee.emergencyContact.name}</span>
                <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 font-semibold text-[10px]">
                  {employee.emergencyContact.relation}
                </span>
              </div>
              <p className="text-amber-200 font-semibold flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5" />
                <span>{employee.emergencyContact.phone}</span>
              </p>
            </div>
          </div>

          {/* Skills Badges */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
              <Award className="w-4 h-4 text-sky-400" />
              <span>Skills & Competencies</span>
            </h4>

            <div className="flex flex-wrap gap-2">
              {employee.skills.map((skill, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 rounded-lg bg-sky-500/10 text-sky-300 border border-sky-500/20 text-xs font-semibold"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Projects */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
              <Layers className="w-4 h-4 text-purple-400" />
              <span>Assigned Projects</span>
            </h4>

            <div className="space-y-2 text-xs">
              {employee.projects.map((proj, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-slate-800/40 border border-slate-700/50 flex items-center justify-between"
                >
                  <span className="font-semibold text-slate-200">{proj}</span>
                  <span className="text-[10px] text-emerald-400 font-bold">Active</span>
                </div>
              ))}
            </div>
          </div>

          {/* Documents */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
              <FileText className="w-4 h-4 text-emerald-400" />
              <span>HR Documents</span>
            </h4>

            <div className="space-y-2 text-xs">
              {employee.documents.length === 0 ? (
                <p className="text-slate-500 italic">No custom documents uploaded yet.</p>
              ) : (
                employee.documents.map((doc) => (
                  <div
                    key={doc.id}
                    className="p-3 rounded-xl bg-slate-800/40 border border-slate-700/50 flex items-center justify-between"
                  >
                    <div className="flex items-center gap-2">
                      <FileText className="w-4 h-4 text-indigo-400" />
                      <div>
                        <p className="font-semibold text-slate-200">{doc.name}</p>
                        <p className="text-[10px] text-slate-500">{doc.size} • {doc.uploadDate}</p>
                      </div>
                    </div>

                    <button
                      onClick={() => alert(`Simulating download of ${doc.name}`)}
                      className="p-1.5 rounded-lg bg-slate-700 hover:bg-indigo-600 text-slate-200 transition-colors"
                      title="Download Document"
                    >
                      <Download className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>

        {/* Footer actions */}
        <div className="p-6 border-t border-slate-800 bg-slate-900/95 sticky bottom-0 flex justify-between items-center gap-4">
          {onArchive && (
            <button
              onClick={() => {
                if (confirm(`Are you sure you want to archive ${employee.name}?`)) {
                  onArchive(employee.id);
                  onClose();
                }
              }}
              className="px-4 py-2 rounded-xl bg-rose-500/10 text-rose-400 border border-rose-500/20 hover:bg-rose-500 hover:text-white text-xs font-bold transition-all"
            >
              Archive Employee
            </button>
          )}

          <button
            onClick={onClose}
            className="ml-auto px-6 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-colors"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};
