import React from 'react';
import { useApp } from '../../context/AppContext';
import { Megaphone, Pin, Calendar, User } from 'lucide-react';

export const EmployeeAnnouncementsPage: React.FC = () => {
  const { announcements } = useApp();

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black text-white flex items-center gap-2">
          <Megaphone className="w-6 h-6 text-sky-400" />
          <span>Company Announcements</span>
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Stay informed about official updates, holiday schedules, retreats & policy notices.
        </p>
      </div>

      {/* List */}
      <div className="space-y-4">
        {announcements.map((ann) => (
          <div
            key={ann.id}
            className={`bg-slate-900 border rounded-2xl p-6 shadow-sm relative ${
              ann.pinned ? 'border-sky-500/40 bg-slate-900/90' : 'border-slate-800'
            }`}
          >
            <div className="flex items-start justify-between gap-4 mb-3">
              <div className="flex items-center gap-2">
                {ann.pinned && (
                  <span className="p-1 rounded-md bg-sky-500/20 text-sky-400 border border-sky-500/30" title="Pinned Announcement">
                    <Pin className="w-3.5 h-3.5 fill-current" />
                  </span>
                )}
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-sky-500/10 text-sky-300 border border-sky-500/20">
                  {ann.category}
                </span>
              </div>

              <span className="text-xs text-slate-400 flex items-center gap-1 font-mono">
                <Calendar className="w-3.5 h-3.5" />
                <span>{ann.date}</span>
              </span>
            </div>

            <h3 className="text-lg font-bold text-white mb-2">{ann.title}</h3>
            <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-line">{ann.content}</p>

            <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
              <span className="flex items-center gap-1 font-semibold">
                <User className="w-3.5 h-3.5 text-emerald-400" />
                <span>Published by {ann.author}</span>
              </span>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
