import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  Users,
  UserCheck,
  CalendarCheck,
  Clock,
  Cake,
  Award,
  Megaphone,
  TrendingUp,
  PieChart,
  BarChart3,
  ArrowUpRight,
  ShieldAlert,
  ChevronRight,
  BellRing
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const { employees, attendance, leaves, announcements, calendarEvents, setAdminTab } = useApp();

  // Calculate live numbers
  const totalEmployees = employees.length;
  const presentToday = attendance.filter((a) => a.status === 'Present' || a.status === 'Late').length;
  const onLeave = attendance.filter((a) => a.status === 'On Leave').length;
  const pendingRequests = leaves.filter((l) => l.status === 'Pending').length;

  // Department distribution
  const deptCounts: Record<string, number> = {};
  employees.forEach((e) => {
    deptCounts[e.department] = (deptCounts[e.department] || 0) + 1;
  });

  const deptList = Object.entries(deptCounts).sort((a, b) => b[1] - a[1]);

  return (
    <div className="space-y-6">
      
      {/* Welcome Banner Header */}
      <div className="bg-gradient-to-r from-indigo-900 via-indigo-950 to-slate-900 border border-indigo-900 rounded-2xl p-6 sm:p-8 text-white shadow-sm relative overflow-hidden">
        <div className="absolute right-0 top-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-md bg-indigo-500/20 text-indigo-200 border border-indigo-400/30 text-xs font-semibold">
                HR Command Center
              </span>
              <span className="text-slate-300 text-xs">July 31, 2026</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white font-heading">
              Welcome, Admin 👋
            </h1>
            <p className="text-sm text-slate-200 mt-1 max-w-2xl">
              ProntoMoto Services overall workforce attendance stands at{' '}
              <span className="font-bold text-emerald-400">92.4%</span> today. You have{' '}
              <span className="font-bold text-amber-300">{pendingRequests} pending leave requests</span> awaiting review.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => setAdminTab('employees')}
              className="px-4 py-2.5 rounded-xl bg-white text-indigo-950 hover:bg-indigo-50 font-bold text-xs shadow-xs transition-all flex items-center gap-2 cursor-pointer"
            >
              <Users className="w-4 h-4 text-indigo-700" />
              <span>Manage Employees</span>
            </button>
            <button
              onClick={() => setAdminTab('leave')}
              className="px-4 py-2.5 rounded-xl bg-indigo-900/80 hover:bg-indigo-800 text-white border border-indigo-700/60 text-xs font-semibold transition-all flex items-center gap-2 cursor-pointer"
            >
              <CalendarCheck className="w-4 h-4 text-amber-400" />
              <span>Review Leaves ({pendingRequests})</span>
            </button>
          </div>
        </div>
      </div>

      {/* 4 Key Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Stat 1: Total Employees */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs hover:border-slate-300 transition-all">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Employees</span>
            <div className="p-2 rounded-xl bg-sky-50 text-sky-700 border border-sky-100">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-3xl font-extrabold text-slate-900 font-heading">{totalEmployees}</span>
            <span className="text-xs font-bold text-emerald-700 flex items-center gap-0.5 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
              <TrendingUp className="w-3.5 h-3.5" /> +4 this mo
            </span>
          </div>
          <p className="text-[11px] text-slate-500 mt-2 font-medium">Active full-time workforce</p>
        </div>

        {/* Stat 2: Present Today */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs hover:border-slate-300 transition-all">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Present Today</span>
            <div className="p-2 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-100">
              <UserCheck className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-3xl font-extrabold text-slate-900 font-heading">{presentToday}</span>
            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
              {Math.round((presentToday / totalEmployees) * 100)}%
            </span>
          </div>
          <p className="text-[11px] text-slate-500 mt-2 font-medium">Checked in or remote</p>
        </div>

        {/* Stat 3: On Leave */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs hover:border-slate-300 transition-all">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">On Leave</span>
            <div className="p-2 rounded-xl bg-purple-50 text-purple-700 border border-purple-100">
              <Clock className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-3xl font-extrabold text-slate-900 font-heading">{onLeave}</span>
            <span className="text-xs font-semibold text-slate-600 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
              Approved leaves
            </span>
          </div>
          <p className="text-[11px] text-slate-500 mt-2 font-medium">Scheduled off-duty</p>
        </div>

        {/* Stat 4: Pending Requests */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs hover:border-slate-300 transition-all">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Pending Requests</span>
            <div className="p-2 rounded-xl bg-amber-50 text-amber-700 border border-amber-100">
              <CalendarCheck className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-3xl font-extrabold text-slate-900 font-heading">{pendingRequests}</span>
            <span className="text-xs font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
              Action needed
            </span>
          </div>
          <p className="text-[11px] text-slate-500 mt-2 font-medium">Requires manager review</p>
        </div>

      </div>

      {/* Middle Section: Celebrations & Recent Announcements */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Today's Celebrations Box */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Cake className="w-5 h-5 text-rose-500" />
                <h3 className="font-bold text-slate-900 text-base font-heading">Today's Celebrations</h3>
              </div>
              <span className="text-xs font-semibold text-slate-500">July & August</span>
            </div>

            <div className="space-y-3">
              {/* Birthday 1 */}
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-rose-100 border border-rose-200 flex items-center justify-center shrink-0 text-rose-700 font-bold">
                    🎂
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-xs font-heading">Sophia Chen</h4>
                    <p className="text-[11px] text-slate-500">Head of People Ops • Birthday Today!</p>
                  </div>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-rose-100 text-rose-800 border border-rose-200">
                  Today 🎉
                </span>
              </div>

              {/* Work Anniversary 1 */}
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-amber-100 border border-amber-200 flex items-center justify-center shrink-0 text-amber-700 font-bold">
                    🎖️
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-xs font-heading">David Miller</h4>
                    <p className="text-[11px] text-slate-500">Financial Controller • 5 Year Anniversary</p>
                  </div>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-800 border border-amber-200">
                  Aug 1
                </span>
              </div>

              {/* Birthday 2 */}
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-purple-100 border border-purple-200 flex items-center justify-center shrink-0 text-purple-700 font-bold">
                    🎂
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-xs font-heading">Samantha Reed</h4>
                    <p className="text-[11px] text-slate-500">Customer Support • Upcoming Birthday</p>
                  </div>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-purple-100 text-purple-800 border border-purple-200">
                  Aug 5
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={() => setAdminTab('calendar')}
            className="mt-4 w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold flex items-center justify-center gap-1 transition-colors cursor-pointer"
          >
            <span>View Full Company Calendar</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Recent Announcements */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl p-6 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Megaphone className="w-5 h-5 text-sky-600" />
                <h3 className="font-bold text-slate-900 text-base font-heading">Company Announcements</h3>
              </div>
              <button
                onClick={() => setAdminTab('announcements')}
                className="text-xs font-bold text-sky-600 hover:underline flex items-center gap-1 cursor-pointer"
              >
                <span>View All</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-3">
              {announcements.slice(0, 3).map((item) => (
                <div
                  key={item.id}
                  className="p-4 rounded-xl bg-slate-50 border border-slate-100 hover:border-sky-300 transition-all"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-bold text-slate-900 truncate pr-2 font-heading">
                      {item.title}
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-sky-50 text-sky-700 border border-sky-200 shrink-0">
                      {item.category}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {item.content}
                  </p>
                  <div className="flex items-center justify-between text-[10px] text-slate-500 mt-2 font-medium">
                    <span>By {item.author}</span>
                    <span>{item.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* Analytics & Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Department Distribution */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <PieChart className="w-5 h-5 text-indigo-600" />
              <h3 className="font-bold text-slate-900 text-base font-heading">Department Distribution</h3>
            </div>
            <span className="text-xs text-slate-500 font-semibold">40 Staff</span>
          </div>

          <div className="space-y-3">
            {deptList.map(([dept, count], idx) => {
              const pct = Math.round((count / totalEmployees) * 100);
              const barColors = [
                'bg-indigo-600',
                'bg-sky-600',
                'bg-emerald-600',
                'bg-purple-600',
                'bg-amber-600',
                'bg-rose-600',
                'bg-teal-600'
              ];
              const barColor = barColors[idx % barColors.length];

              return (
                <div key={dept} className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold text-slate-700">
                    <span>{dept}</span>
                    <span className="text-slate-500 font-bold">{count} ({pct}%)</span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${barColor} rounded-full transition-all duration-500`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Monthly Attendance Trend */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl p-6 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-emerald-600" />
                <h3 className="font-bold text-slate-900 text-base font-heading">Monthly Attendance Trend (2026)</h3>
              </div>
              <div className="flex items-center gap-3 text-xs text-slate-600 font-medium">
                <span className="flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 inline-block" /> Present (avg 94%)
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block" /> Leaves
                </span>
              </div>
            </div>

            {/* Custom Bar Graph Visualization */}
            <div className="h-44 flex items-end justify-between gap-2 pt-6 pb-2 px-2 border-b border-slate-100">
              {[
                { month: 'Jan', present: 92, leave: 8 },
                { month: 'Feb', present: 95, leave: 5 },
                { month: 'Mar', present: 91, leave: 9 },
                { month: 'Apr', present: 96, leave: 4 },
                { month: 'May', present: 94, leave: 6 },
                { month: 'Jun', present: 93, leave: 7 },
                { month: 'Jul', present: 95, leave: 5 },
              ].map((item) => (
                <div key={item.month} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group">
                  <div className="w-full max-w-[32px] flex flex-col items-center h-full justify-end gap-1">
                    <div
                      className="w-full bg-amber-500 rounded-t-sm transition-all group-hover:bg-amber-600"
                      style={{ height: `${item.leave * 2}px` }}
                      title={`Leaves: ${item.leave}%`}
                    />
                    <div
                      className="w-full bg-emerald-600 rounded-t-md transition-all group-hover:bg-emerald-500"
                      style={{ height: `${item.present * 1.3}px` }}
                      title={`Present: ${item.present}%`}
                    />
                  </div>
                  <span className="text-[11px] font-semibold text-slate-500 group-hover:text-slate-900">
                    {item.month}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between pt-3 text-xs text-slate-600">
            <span>Overall average working hours: <strong className="text-slate-900">8.4 hrs/day</strong></span>
            <span>Unscheduled absences: <strong className="text-emerald-700">&lt; 1.8%</strong></span>
          </div>
        </div>

      </div>

      {/* Recent Activity Timeline */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs">
        <h3 className="font-bold text-slate-900 text-base mb-4 flex items-center gap-2 font-heading">
          <Clock className="w-5 h-5 text-indigo-600" />
          <span>Recent Activity Timeline</span>
        </h3>

        <div className="space-y-4 relative before:absolute before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
          {[
            {
              time: '10:12 AM Today',
              user: 'Daniel Kim',
              action: 'Submitted Casual Leave application for Aug 2 - Aug 3',
              tag: 'Leave Request'
            },
            {
              time: '09:02 AM Today',
              user: 'Alexander Rivera',
              action: 'Checked in for work (Remote - Austin)',
              tag: 'Attendance'
            },
            {
              time: 'Yesterday',
              user: 'Sophia Chen',
              action: 'Published new company announcement: Annual Offsite 2026',
              tag: 'Announcement'
            },
            {
              time: '2 days ago',
              user: 'Admin',
              action: 'Assigned MacBook Pro 16" to Alexander Rivera',
              tag: 'Asset'
            }
          ].map((act, i) => (
            <div key={i} className="flex items-start gap-4 pl-8 relative">
              <div className="absolute left-1.5 top-1.5 w-3 h-3 rounded-full bg-indigo-600 ring-4 ring-white" />
              <div className="flex-1 bg-slate-50 p-3.5 rounded-xl border border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <span className="font-bold text-slate-900 text-xs">{act.user}</span>{' '}
                  <span className="text-xs text-slate-600">{act.action}</span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 border border-indigo-200">
                    {act.tag}
                  </span>
                  <span className="text-[10px] text-slate-400 font-medium">{act.time}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
