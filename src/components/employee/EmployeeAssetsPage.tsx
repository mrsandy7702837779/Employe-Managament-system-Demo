import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Laptop, Monitor, Smartphone, Keyboard, Mouse, CheckCircle2, ShieldCheck, Plus } from 'lucide-react';

export const EmployeeAssetsPage: React.FC = () => {
  const { currentEmployee, assets, showToast } = useApp();
  const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);
  const [requestedCategory, setRequestedCategory] = useState('Monitor');
  const [notes, setNotes] = useState('');

  const myAssets = assets.filter((a) => a.assignedToId === currentEmployee.id);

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

  const handleRequestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    showToast(`Asset request for ${requestedCategory} submitted to IT Department!`, 'success');
    setIsRequestModalOpen(false);
    setNotes('');
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-white flex items-center gap-2">
            <Laptop className="w-6 h-6 text-emerald-400" />
            <span>My Assigned Equipment & Assets</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Hardware items, laptops, monitors & peripherals issued to you by IT & Operations.
          </p>
        </div>

        <button
          onClick={() => setIsRequestModalOpen(true)}
          className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md shadow-emerald-600/20 flex items-center gap-2 shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Request New Asset</span>
        </button>
      </div>

      {/* Assets List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {myAssets.length === 0 ? (
          <div className="col-span-full py-12 text-center text-slate-500 bg-slate-900 rounded-2xl border border-slate-800">
            No equipment currently assigned to your account.
          </div>
        ) : (
          myAssets.map((asset) => {
            const IconComp = getIcon(asset.category);

            return (
              <div
                key={asset.id}
                className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-sm space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-slate-500 uppercase">{asset.id}</span>
                      <h4 className="font-bold text-slate-100 text-xs">{asset.category}</h4>
                    </div>
                  </div>

                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    {asset.status}
                  </span>
                </div>

                <h3 className="font-bold text-white text-sm">{asset.name}</h3>

                <div className="p-3 rounded-xl bg-slate-800/40 border border-slate-700/50 space-y-1.5 text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Serial No:</span>
                    <span className="font-mono font-semibold text-slate-200">{asset.serialNumber}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Condition:</span>
                    <span className="font-semibold text-emerald-400">{asset.condition}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Issue Date:</span>
                    <span className="text-slate-300 font-mono">{asset.issueDate}</span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 text-[11px] text-emerald-400 pt-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>IT Security & Device Management Verified</span>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Request Modal */}
      {isRequestModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 text-slate-100 shadow-2xl space-y-4">
            <h3 className="font-bold text-lg text-white">Request Hardware Asset</h3>

            <form onSubmit={handleRequestSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-400 font-semibold mb-1">Equipment Category</label>
                <select
                  value={requestedCategory}
                  onChange={(e) => setRequestedCategory(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white"
                >
                  <option value="Monitor">Secondary 27" 4K Monitor</option>
                  <option value="Keyboard">Ergonomic Mechanical Keyboard</option>
                  <option value="Mouse">Wireless Precision Mouse</option>
                  <option value="Headset">Noise-Cancelling Headset</option>
                  <option value="Docking Station">USB-C Thunderbolt Dock</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-400 font-semibold mb-1">Business Justification / Notes</label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Explain why you require this equipment item..."
                  className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsRequestModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-emerald-600 text-white font-bold"
                >
                  Submit Request
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
