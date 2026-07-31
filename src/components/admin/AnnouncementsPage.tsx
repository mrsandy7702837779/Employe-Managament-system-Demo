import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Megaphone, Pin, Plus, Search, Calendar, User } from 'lucide-react';

export const AnnouncementsPage: React.FC = () => {
  const { announcements, addAnnouncement } = useApp();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState<'Important' | 'General' | 'HR' | 'Event' | 'Policy'>('Important');
  const [pinned, setPinned] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !content) return;

    addAnnouncement({
      title,
      content,
      category,
      author: 'Sophia Chen (Head of HR)',
      pinned,
      targetAudience: 'All Staff'
    });

    setTitle('');
    setContent('');
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-white flex items-center gap-2">
            <Megaphone className="w-6 h-6 text-sky-400" />
            <span>Company Announcements</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Publish organization-wide updates, policy changes, event notifications & pinned notices.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-md shadow-indigo-600/30 flex items-center justify-center gap-2 transition-all shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>New Announcement</span>
        </button>
      </div>

      {/* Announcements List */}
      <div className="space-y-4">
        {announcements.map((ann) => (
          <div
            key={ann.id}
            className={`bg-slate-900 border rounded-2xl p-6 shadow-sm transition-all relative ${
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
                <span className="text-[10px] text-slate-500 font-mono">Audience: {ann.targetAudience}</span>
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
                <User className="w-3.5 h-3.5 text-indigo-400" />
                <span>Posted by {ann.author}</span>
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-lg w-full p-6 text-slate-100 shadow-2xl space-y-4">
            <h3 className="font-bold text-lg text-white">Create Announcement</h3>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-400 font-semibold mb-1">Title *</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Annual Offsite Retreat Details"
                  className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 font-semibold mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white"
                  >
                    <option value="Important">Important</option>
                    <option value="General">General</option>
                    <option value="HR">HR</option>
                    <option value="Event">Event</option>
                    <option value="Policy">Policy</option>
                  </select>
                </div>

                <div className="flex items-end pb-2">
                  <label className="flex items-center gap-2 cursor-pointer text-slate-300 font-semibold">
                    <input
                      type="checkbox"
                      checked={pinned}
                      onChange={(e) => setPinned(e.target.checked)}
                      className="rounded bg-slate-800 border-slate-700 text-indigo-500"
                    />
                    <span>Pin to top</span>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-slate-400 font-semibold mb-1">Content *</label>
                <textarea
                  required
                  rows={4}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Write the details of the announcement here..."
                  className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-indigo-600 text-white font-bold"
                >
                  Publish Announcement
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
