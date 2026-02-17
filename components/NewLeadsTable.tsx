
import React, { useState } from 'react';
import { Lead } from '../types';

interface NewLeadsTableProps {
  availableLeads: Lead[];
  rejectedLeads: Lead[];
  onAccept: (id: string) => void;
  onReject: (id: string) => void;
  onRestore: (id: string) => void;
}

const NewLeadsTable: React.FC<NewLeadsTableProps> = ({ 
  availableLeads, 
  rejectedLeads, 
  onAccept, 
  onReject,
  onRestore
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'available' | 'rejected'>('available');
  
  const currentLeads = activeSubTab === 'available' ? availableLeads : rejectedLeads;

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">New Leads</h1>
          <p className="text-slate-500 text-sm">Manage fresh opportunities or review those previously set aside.</p>
        </div>
        <div className="bg-white p-1 rounded-xl border border-slate-200 flex shadow-sm">
          <button 
            onClick={() => setActiveSubTab('available')}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeSubTab === 'available' 
                ? 'bg-indigo-600 text-white shadow-md' 
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            Available ({availableLeads.length})
          </button>
          <button 
            onClick={() => setActiveSubTab('rejected')}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeSubTab === 'rejected' 
                ? 'bg-slate-800 text-white shadow-md' 
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            Rejected ({rejectedLeads.length})
          </button>
        </div>
      </div>

      {currentLeads.length > 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden transition-all duration-300">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-slate-400 text-[11px] font-bold uppercase tracking-wider border-b border-slate-100 bg-slate-50/50">
                  <th className="px-6 py-5">Lead Information</th>
                  <th className="px-6 py-5">Company</th>
                  <th className="px-6 py-5">Territory</th>
                  <th className="px-6 py-5 text-right">Value</th>
                  <th className="px-6 py-5 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {currentLeads.map(lead => (
                  <tr key={lead.id} className="hover:bg-slate-50/80 transition-all group">
                    <td className="px-6 py-5">
                      <div className="font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{lead.name}</div>
                      <div className="text-xs text-slate-500 mt-0.5">{lead.title}</div>
                    </td>
                    <td className="px-6 py-5">
                      <div className="text-sm font-semibold text-slate-700">{lead.company}</div>
                      <div className="text-[10px] font-bold text-slate-400 uppercase mt-0.5">Opportunity</div>
                    </td>
                    <td className="px-6 py-5">
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-600 border border-slate-200 uppercase tracking-tighter">
                        {lead.regionCode || 'GLOBAL'}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-right">
                      <div className="font-bold text-slate-900">${lead.value.toLocaleString()}</div>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-center justify-center gap-2">
                        {activeSubTab === 'available' ? (
                          <>
                            <button 
                              onClick={() => onAccept(lead.id)}
                              className="inline-flex items-center gap-2 bg-indigo-600 text-white px-4 py-1.5 rounded-lg text-[11px] font-bold hover:bg-indigo-700 active:scale-95 transition-all shadow-lg shadow-indigo-100 border border-indigo-500"
                            >
                              Accept
                            </button>
                            <button 
                              onClick={() => onReject(lead.id)}
                              className="inline-flex items-center gap-2 bg-white text-slate-600 px-4 py-1.5 rounded-lg text-[11px] font-bold hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200 active:scale-95 transition-all border border-slate-200"
                            >
                              Reject
                            </button>
                          </>
                        ) : (
                          <button 
                            onClick={() => onRestore(lead.id)}
                            className="inline-flex items-center gap-2 bg-slate-800 text-white px-4 py-1.5 rounded-lg text-[11px] font-bold hover:bg-slate-900 active:scale-95 transition-all shadow-md"
                          >
                            <i className="fa-solid fa-rotate-left"></i>
                            Restore to Pool
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-3xl p-24 text-center shadow-sm">
          <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-8 border border-slate-100 shadow-inner">
            <i className={`fa-solid ${activeSubTab === 'available' ? 'fa-clipboard-check' : 'fa-trash-can'} text-slate-200 text-5xl`}></i>
          </div>
          <h3 className="text-2xl font-bold text-slate-900 mb-3 tracking-tight">
            {activeSubTab === 'available' ? 'Queue is Empty' : 'No Rejected Leads'}
          </h3>
          <p className="text-slate-500 max-w-sm mx-auto leading-relaxed">
            {activeSubTab === 'available' 
              ? 'All incoming leads have been accepted or reviewed. Great job keeping the queue clear.' 
              : 'You haven\'t rejected any leads yet. Rejection helps clear the noise from your primary list.'}
          </p>
        </div>
      )}

      <div className="bg-gradient-to-r from-slate-900 to-indigo-950 rounded-2xl p-8 text-white flex flex-col md:flex-row items-center gap-8 shadow-xl">
        <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center text-indigo-400 shrink-0 backdrop-blur-sm border border-white/10">
          <i className="fa-solid fa-shield-check text-2xl"></i>
        </div>
        <div className="flex-1 text-center md:text-left">
          <h4 className="font-bold text-lg mb-2">Queue Governance</h4>
          <p className="text-slate-400 text-sm leading-relaxed max-w-2xl">
            Accepting a lead assigns you as owner. Rejecting a lead moves it to your archive, allowing you to focus on high-priority prospects. You can restore rejected leads at any time.
          </p>
        </div>
        <div className="shrink-0 flex flex-col items-end">
           <div className="flex items-center gap-4">
              <div className="text-center">
                <div className="text-xl font-bold">{availableLeads.length}</div>
                <div className="text-[10px] text-indigo-400 font-bold uppercase tracking-widest">Open</div>
              </div>
              <div className="w-px h-8 bg-white/10"></div>
              <div className="text-center">
                <div className="text-xl font-bold text-slate-500">{rejectedLeads.length}</div>
                <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Rejected</div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default NewLeadsTable;
