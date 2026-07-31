import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { HRTemplate } from '../../types';
import { FileCheck2, Download, Eye, FileText, Search, X } from 'lucide-react';

export const TemplatesPage: React.FC = () => {
  const { templates } = useApp();
  const [selectedTemplate, setSelectedTemplate] = useState<HRTemplate | null>(null);

  const handleDownload = (title: string) => {
    alert(`Simulating document download for template: ${title}`);
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black text-white flex items-center gap-2">
          <FileCheck2 className="w-6 h-6 text-indigo-400" />
          <span>HR Document Templates</span>
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Standardized corporate offer letters, leave guidelines, code of conduct & travel policy documents.
        </p>
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {templates.map((tpl) => (
          <div
            key={tpl.id}
            className="bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-2xl p-6 shadow-sm transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2.5">
                  <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-slate-500">{tpl.id}</span>
                    <h4 className="font-bold text-slate-200 text-xs">{tpl.category}</h4>
                  </div>
                </div>

                <span className="text-[10px] text-slate-400 font-mono">{tpl.fileSize}</span>
              </div>

              <h3 className="font-bold text-white text-base mb-2">{tpl.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed mb-4">{tpl.description}</p>
            </div>

            <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-500">
              <span>Updated: {tpl.lastUpdated}</span>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setSelectedTemplate(tpl)}
                  className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold flex items-center gap-1.5 transition-colors"
                >
                  <Eye className="w-3.5 h-3.5 text-indigo-400" />
                  <span>View</span>
                </button>

                <button
                  onClick={() => handleDownload(tpl.title)}
                  className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold flex items-center gap-1.5 transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download</span>
                </button>
              </div>
            </div>

          </div>
        ))}
      </div>

      {/* View Template Modal */}
      {selectedTemplate && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-xl w-full p-6 text-slate-100 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="font-bold text-lg text-white">{selectedTemplate.title}</h3>
              <button onClick={() => setSelectedTemplate(null)} className="p-1 rounded-lg text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-slate-300 leading-relaxed whitespace-pre-line max-h-80 overflow-y-auto">
              {selectedTemplate.content}
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setSelectedTemplate(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-semibold"
              >
                Close
              </button>
              <button
                onClick={() => handleDownload(selectedTemplate.title)}
                className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Sample PDF</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
