import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Briefcase,
  DollarSign,
  ShieldAlert,
  Award,
  BookOpen,
  Layers,
  Edit3,
  Check,
  X
} from 'lucide-react';

export const EmployeeProfilePage: React.FC = () => {
  const { currentEmployee, updateEmployee } = useApp();

  const [isEditing, setIsEditing] = useState(false);
  const [phone, setPhone] = useState(currentEmployee.phone);
  const [address, setAddress] = useState(currentEmployee.address);
  const [emergencyPhone, setEmergencyPhone] = useState(currentEmployee.emergencyContact.phone);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateEmployee({
      ...currentEmployee,
      phone,
      address,
      emergencyContact: {
        ...currentEmployee.emergencyContact,
        phone: emergencyPhone
      }
    });
    setIsEditing(false);
  };

  return (
    <div className="space-y-6 max-w-5xl">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-white flex items-center gap-2">
            <User className="w-6 h-6 text-emerald-400" />
            <span>My Professional Profile</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Personal details, emergency contacts, skills, education & employment history.
          </p>
        </div>

        <button
          onClick={() => setIsEditing(!isEditing)}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
            isEditing
              ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-md shadow-emerald-600/20'
          }`}
        >
          {isEditing ? <X className="w-4 h-4" /> : <Edit3 className="w-4 h-4" />}
          <span>{isEditing ? 'Cancel Edit' : 'Edit Profile'}</span>
        </button>
      </div>

      {/* Main Hero Card */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 border border-slate-700 flex flex-col sm:flex-row items-center sm:items-start gap-6 shadow-xl">
        <img
          src={currentEmployee.avatar}
          alt={currentEmployee.name}
          className="w-24 h-24 rounded-2xl object-cover ring-2 ring-emerald-500 shadow-xl shrink-0"
        />

        <div className="space-y-1 text-center sm:text-left flex-1">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            <h2 className="text-2xl font-black text-white">{currentEmployee.name}</h2>
            <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              {currentEmployee.id}
            </span>
          </div>

          <p className="text-emerald-400 font-semibold text-sm">{currentEmployee.designation}</p>
          <p className="text-slate-300 text-xs">{currentEmployee.department} Department • {currentEmployee.location}</p>
        </div>
      </div>

      {/* Editable Form or Readonly View */}
      {isEditing ? (
        <form onSubmit={handleSave} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm space-y-4 text-xs">
          <h3 className="font-bold text-white text-sm">Update Contact Details</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-slate-400 font-semibold mb-1">Phone Number</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white"
              />
            </div>

            <div>
              <label className="block text-slate-400 font-semibold mb-1">Emergency Contact Phone</label>
              <input
                type="text"
                value={emergencyPhone}
                onChange={(e) => setEmergencyPhone(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-slate-400 font-semibold mb-1">Residential Address</label>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold flex items-center gap-1.5"
            >
              <Check className="w-4 h-4" />
              <span>Save Profile Changes</span>
            </button>
          </div>
        </form>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
          
          {/* Details Card 1 */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
            <h3 className="font-bold text-white text-sm flex items-center gap-2 pb-2 border-b border-slate-800">
              <Mail className="w-4 h-4 text-emerald-400" />
              <span>Contact & Work Info</span>
            </h3>

            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-slate-400">Email Address:</span>
                <span className="font-semibold text-slate-200">{currentEmployee.email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Phone Number:</span>
                <span className="font-semibold text-slate-200">{currentEmployee.phone}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Reporting Manager:</span>
                <span className="font-semibold text-indigo-400">{currentEmployee.manager}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Joining Date:</span>
                <span className="font-semibold text-slate-200">{currentEmployee.joiningDate}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Address:</span>
                <span className="font-semibold text-slate-200">{currentEmployee.address}</span>
              </div>
            </div>
          </div>

          {/* Details Card 2: Emergency & Education */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
            <h3 className="font-bold text-white text-sm flex items-center gap-2 pb-2 border-b border-slate-800">
              <ShieldAlert className="w-4 h-4 text-amber-400" />
              <span>Emergency & Education</span>
            </h3>

            <div className="space-y-3">
              <div className="p-3 rounded-xl bg-amber-500/5 border border-amber-500/20">
                <p className="font-bold text-slate-200">{currentEmployee.emergencyContact.name}</p>
                <p className="text-[11px] text-amber-300 font-semibold">
                  {currentEmployee.emergencyContact.relation} • {currentEmployee.emergencyContact.phone}
                </p>
              </div>

              <div className="pt-2">
                <span className="text-slate-400 block mb-1">Highest Education:</span>
                <p className="font-bold text-slate-200 flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-emerald-400" />
                  <span>{currentEmployee.education || 'B.S. Computer Science'}</span>
                </p>
              </div>

              <div>
                <span className="text-slate-400 block mb-1 font-semibold">Industry Experience:</span>
                <p className="font-bold text-slate-200">{currentEmployee.experienceYears || 8} Years Professional Experience</p>
              </div>
            </div>
          </div>

        </div>
      )}

      {/* Skills Badges */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm">
        <h3 className="font-bold text-white text-sm mb-3 flex items-center gap-2">
          <Award className="w-4 h-4 text-emerald-400" />
          <span>Skills & Certified Competencies</span>
        </h3>

        <div className="flex flex-wrap gap-2">
          {currentEmployee.skills.map((skill, idx) => (
            <span
              key={idx}
              className="px-3 py-1 rounded-xl bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 text-xs font-semibold"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

    </div>
  );
};
