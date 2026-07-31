import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { CompanyAsset } from '../../types';
import { Laptop, Monitor, Smartphone, Keyboard, Mouse, Search, UserCheck, Plus, CheckCircle2 } from 'lucide-react';

export const AssetsPage: React.FC = () => {
  const { assets, employees, assignAsset } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');

  const [assigningAsset, setAssigningAsset] = useState<CompanyAsset | null>(null);
  const [selectedEmpId, setSelectedEmpId] = useState('');

  const filteredAssets = assets.filter((a) => {
    const matchesSearch =
      a.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.serialNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (a.assignedToName && a.assignedToName.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCat = categoryFilter === 'All' || a.category === categoryFilter;
    return matchesSearch && matchesCat;
  });

  const getIcon = (cat: string) => {
    switch (cat) {
      case 'Laptop': return Laptop;
      case 'Monitor': return Monitor;
      case 'Phone': return Smartphone;
      case 'Keyboard': return Keyboard;
      case 'Mouse': return Mouse;
      default: return Laptop;
    }
  };

  const handleConfirmAssign = () => {
    if (!assigningAsset) return;
    assignAsset(assigningAsset.id, selectedEmpId);
    setAssigningAsset(null);
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-white flex items-center gap-2">
            <Laptop className="w-6 h-6 text-indigo-400" />
            <span>Company Asset Registry</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Track laptops, monitors, smartphones, input devices, serial numbers, allocation history & condition.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300 font-semibold">
            Total Assets: <strong className="text-white">{assets.length}</strong>
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-sm flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search asset name, serial number, assigned employee..."
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-800/80 border border-slate-700/80 text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
          />
        </div>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="px-3 py-2 rounded-xl bg-slate-800/80 border border-slate-700/80 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
        >
          <option value="All">All Categories</option>
          <option value="Laptop">Laptops</option>
          <option value="Monitor">Monitors</option>
          <option value="Keyboard">Keyboards</option>
          <option value="Mouse">Mice</option>
          <option value="Phone">Phones</option>
        </select>
      </div>

      {/* Assets Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredAssets.map((asset) => {
          const IconComp = getIcon(asset.category);

          return (
            <div
              key={asset.id}
              className="bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-2xl p-5 shadow-sm transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-slate-500 uppercase">{asset.id}</span>
                      <h4 className="font-bold text-slate-100 text-xs">{asset.category}</h4>
                    </div>
                  </div>

                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                    asset.status === 'Assigned'
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                      : asset.status === 'Available'
                      ? 'bg-sky-500/10 text-sky-300 border border-sky-500/20'
                      : 'bg-amber-500/10 text-amber-300 border border-amber-500/20'
                  }`}>
                    {asset.status}
                  </span>
                </div>

                <h3 className="font-bold text-slate-100 text-sm mb-2">{asset.name}</h3>

                <div className="p-3 rounded-xl bg-slate-800/40 border border-slate-700/50 space-y-1.5 text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Serial No:</span>
                    <span className="font-mono font-semibold text-slate-200">{asset.serialNumber}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Condition:</span>
                    <span className="font-semibold text-emerald-400">{asset.condition}</span>
                  </div>
                  {asset.issueDate && (
                    <div className="flex justify-between">
                      <span className="text-slate-500">Issue Date:</span>
                      <span className="text-slate-300">{asset.issueDate}</span>
                    </div>
                  )}
                </div>

                {asset.assignedToName && (
                  <div className="mt-3 p-2.5 rounded-xl bg-indigo-950/40 border border-indigo-500/20 flex items-center gap-2.5 text-xs">
                    <img
                      src={asset.assignedToAvatar}
                      alt={asset.assignedToName}
                      className="w-7 h-7 rounded-full object-cover ring-1 ring-indigo-500/50"
                    />
                    <div>
                      <p className="text-[10px] text-indigo-300 font-semibold">Assigned Holder</p>
                      <p className="font-bold text-slate-100">{asset.assignedToName}</p>
                    </div>
                  </div>
                )}
              </div>

              <div className="pt-4 mt-2 border-t border-slate-800 flex justify-end">
                <button
                  onClick={() => {
                    setAssigningAsset(asset);
                    setSelectedEmpId(asset.assignedToId || '');
                  }}
                  className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-indigo-600 text-slate-200 hover:text-white text-xs font-semibold transition-colors flex items-center gap-1.5"
                >
                  <UserCheck className="w-3.5 h-3.5" />
                  <span>Reassign Asset</span>
                </button>
              </div>

            </div>
          );
        })}
      </div>

      {/* Reassign Asset Modal */}
      {assigningAsset && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 text-slate-100 shadow-2xl space-y-4">
            <h3 className="font-bold text-lg text-white">Reassign Asset</h3>
            <p className="text-xs text-slate-400">{assigningAsset.name} ({assigningAsset.serialNumber})</p>

            <div>
              <label className="block text-slate-400 text-xs font-semibold mb-1">Select Employee Holder</label>
              <select
                value={selectedEmpId}
                onChange={(e) => setSelectedEmpId(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs text-white"
              >
                <option value="">Unassign (Return to Inventory)</option>
                {employees.map((emp) => (
                  <option key={emp.id} value={emp.id}>
                    {emp.name} ({emp.id}) - {emp.department}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setAssigningAsset(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmAssign}
                className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold"
              >
                Save Assignment
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
