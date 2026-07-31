import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Settings, Save, Building2, Bell, Shield, User } from 'lucide-react';

export const SettingsPage: React.FC = () => {
  const { settings, updateSettings, showToast } = useApp();

  const [companyName, setCompanyName] = useState(settings.companyName);
  const [emailNotifications, setEmailNotifications] = useState(settings.emailNotifications);
  const [slackIntegrations, setSlackIntegrations] = useState(settings.slackIntegrations);
  const [autoApproveLeaves, setAutoApproveLeaves] = useState(settings.autoApproveLeaves);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings({
      companyName,
      emailNotifications,
      slackIntegrations,
      autoApproveLeaves
    });
  };

  return (
    <div className="space-y-6 max-w-4xl">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black text-white flex items-center gap-2">
          <Settings className="w-6 h-6 text-indigo-400" />
          <span>System & HR Settings</span>
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Configure organization branding, default working hours, automated notifications & admin preferences.
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6 text-xs">
        
        {/* Company Identity */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
          <h3 className="font-bold text-white text-sm flex items-center gap-2 pb-2 border-b border-slate-800">
            <Building2 className="w-4 h-4 text-indigo-400" />
            <span>Company Branding</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-slate-400 font-semibold mb-1">Company Name</label>
              <input
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white font-bold"
              />
            </div>

            <div>
              <label className="block text-slate-400 font-semibold mb-1">Headquarters Location</label>
              <input
                type="text"
                defaultValue="Austin, TX, USA"
                className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white"
              />
            </div>
          </div>
        </div>

        {/* Notifications & Automation */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
          <h3 className="font-bold text-white text-sm flex items-center gap-2 pb-2 border-b border-slate-800">
            <Bell className="w-4 h-4 text-amber-400" />
            <span>Notification & Workflow Automation</span>
          </h3>

          <div className="space-y-3">
            <label className="flex items-center justify-between p-3 rounded-xl bg-slate-800/40 border border-slate-700/50 cursor-pointer">
              <div>
                <p className="font-bold text-slate-200">Email Alerts on Leave Applications</p>
                <p className="text-[10px] text-slate-400">Notify HR managers when employees submit leave requests.</p>
              </div>
              <input
                type="checkbox"
                checked={emailNotifications}
                onChange={(e) => setEmailNotifications(e.target.checked)}
                className="w-4 h-4 rounded text-indigo-600 border-slate-700 bg-slate-800"
              />
            </label>

            <label className="flex items-center justify-between p-3 rounded-xl bg-slate-800/40 border border-slate-700/50 cursor-pointer">
              <div>
                <p className="font-bold text-slate-200">Slack & Teams Instant Webhooks</p>
                <p className="text-[10px] text-slate-400">Broad-cast company announcements to Slack channel.</p>
              </div>
              <input
                type="checkbox"
                checked={slackIntegrations}
                onChange={(e) => setSlackIntegrations(e.target.checked)}
                className="w-4 h-4 rounded text-indigo-600 border-slate-700 bg-slate-800"
              />
            </label>

            <label className="flex items-center justify-between p-3 rounded-xl bg-slate-800/40 border border-slate-700/50 cursor-pointer">
              <div>
                <p className="font-bold text-slate-200">Auto-Approve 1-Day Casual Leaves</p>
                <p className="text-[10px] text-slate-400">Bypass manual review for single-day casual leave requests.</p>
              </div>
              <input
                type="checkbox"
                checked={autoApproveLeaves}
                onChange={(e) => setAutoApproveLeaves(e.target.checked)}
                className="w-4 h-4 rounded text-indigo-600 border-slate-700 bg-slate-800"
              />
            </label>
          </div>
        </div>

        {/* Admin Profile */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
          <h3 className="font-bold text-white text-sm flex items-center gap-2 pb-2 border-b border-slate-800">
            <User className="w-4 h-4 text-emerald-400" />
            <span>Admin Administrator Profile</span>
          </h3>

          <div className="flex items-center gap-4">
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250"
              alt="Admin"
              className="w-12 h-12 rounded-xl object-cover ring-2 ring-indigo-500"
            />
            <div>
              <p className="font-bold text-slate-100 text-sm">Sophia Chen</p>
              <p className="text-slate-400 text-xs">Head of HR & Admin Administrator • admin@prontomoto.com</p>
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-md shadow-indigo-600/30 flex items-center gap-2 transition-all"
          >
            <Save className="w-4 h-4" />
            <span>Save Settings</span>
          </button>
        </div>

      </form>

    </div>
  );
};
