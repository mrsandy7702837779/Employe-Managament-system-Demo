import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Calendar as CalendarIcon, Cake, Award, Plane, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';

export const CalendarPage: React.FC = () => {
  const { calendarEvents } = useApp();
  const [filterType, setFilterType] = useState<string>('All');

  const filteredEvents = calendarEvents.filter((e) => filterType === 'All' || e.type === filterType);

  const daysInMonth = Array.from({ length: 31 }, (_, i) => i + 1);

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-white flex items-center gap-2">
            <CalendarIcon className="w-6 h-6 text-indigo-400" />
            <span>Company Events Calendar</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Track employee birthdays, work anniversaries, official holidays & team offsites.
          </p>
        </div>

        {/* Filter badging */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-slate-900 border border-slate-800">
          {['All', 'Birthday', 'Anniversary', 'Leave', 'Holiday', 'Event'].map((type) => (
            <button
              key={type}
              onClick={() => setFilterType(type)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                filterType === type
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Calendar Grid Representation */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm">
        
        {/* Month Header */}
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-800">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <span>July / August 2026 Schedule</span>
          </h2>
          <div className="flex items-center gap-2 text-xs text-slate-400 font-medium">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block" /> Birthdays
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block" /> Anniversaries
            <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 inline-block" /> Events / Leaves
          </div>
        </div>

        {/* Calendar Grid (Days of Week) */}
        <div className="grid grid-cols-7 gap-2 mb-2 text-center text-xs font-bold text-slate-400">
          <div>Mon</div>
          <div>Tue</div>
          <div>Wed</div>
          <div>Thu</div>
          <div>Fri</div>
          <div>Sat</div>
          <div>Sun</div>
        </div>

        {/* Days cells */}
        <div className="grid grid-cols-7 gap-2">
          {daysInMonth.map((day) => {
            const dateStr = `2026-07-${day < 10 ? '0' + day : day}`;
            const dayEvents = filteredEvents.filter((e) => e.date === dateStr || (day === 31 && e.date === '2026-07-31'));

            const isToday = day === 31; // July 31

            return (
              <div
                key={day}
                className={`min-h-[90px] p-2 rounded-xl border flex flex-col justify-between text-xs transition-all ${
                  isToday
                    ? 'bg-indigo-950/40 border-indigo-500/60 ring-1 ring-indigo-500/40'
                    : 'bg-slate-800/40 border-slate-700/50 hover:bg-slate-800/80'
                }`}
              >
                <div className="flex items-center justify-between font-bold">
                  <span className={isToday ? 'text-indigo-300 font-extrabold' : 'text-slate-300'}>
                    {day}
                  </span>
                  {isToday && (
                    <span className="text-[9px] px-1.5 py-0.2 rounded bg-indigo-500 text-white font-extrabold">
                      Today
                    </span>
                  )}
                </div>

                <div className="space-y-1">
                  {dayEvents.map((evt) => (
                    <div
                      key={evt.id}
                      className={`p-1 rounded text-[10px] font-bold truncate ${
                        evt.type === 'Birthday'
                          ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                          : evt.type === 'Anniversary'
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                          : evt.type === 'Holiday'
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                          : 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                      }`}
                      title={evt.title}
                    >
                      {evt.title}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Events List View */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm">
        <h3 className="font-bold text-white text-base mb-4">Upcoming Schedule Highlights</h3>
        <div className="space-y-3">
          {filteredEvents.map((evt) => (
            <div
              key={evt.id}
              className="p-3.5 rounded-xl bg-slate-800/50 border border-slate-700/50 flex items-center justify-between text-xs"
            >
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg font-bold ${
                  evt.type === 'Birthday' ? 'bg-rose-500/20 text-rose-300' : 'bg-amber-500/20 text-amber-300'
                }`}>
                  {evt.type === 'Birthday' ? <Cake className="w-4 h-4" /> : <Award className="w-4 h-4" />}
                </div>
                <div>
                  <h4 className="font-bold text-slate-100">{evt.title}</h4>
                  <p className="text-[10px] text-slate-400">{evt.description || `Special event for ${evt.employeeName}`}</p>
                </div>
              </div>

              <span className="font-mono text-slate-400 font-semibold">{evt.date}</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
