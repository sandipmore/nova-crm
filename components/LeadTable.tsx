
import React from 'react';
import { Lead } from '../types';

interface LeadTableProps {
  leads: Lead[];
  onViewLead: (id: string) => void;
}

const LeadTable: React.FC<LeadTableProps> = ({ leads, onViewLead }) => {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Leads</h1>
          <p className="text-slate-500">Manage and track your sales opportunities.</p>
        </div>
        <div className="flex gap-2">
          <button className="bg-white border border-slate-200 text-slate-600 px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 hover:bg-slate-50 transition-colors">
            <i className="fa-solid fa-download"></i> Export
          </button>
          <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 hover:bg-indigo-700 transition-shadow shadow-lg shadow-indigo-200">
            <i className="fa-solid fa-plus"></i> New Lead
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex flex-wrap gap-3">
          <div className="relative">
            <select className="appearance-none bg-white border border-slate-300 rounded-md py-1.5 pl-3 pr-8 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500">
              <option>All Leads</option>
              <option>Open Leads</option>
              <option>Recently Viewed</option>
            </select>
            <i className="fa-solid fa-chevron-down absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-[10px] pointer-events-none"></i>
          </div>
          <button className="bg-white border border-slate-300 rounded-md px-3 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors">
            Filter
          </button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-slate-500 text-xs font-semibold uppercase tracking-wider border-b border-slate-100 bg-slate-50/50">
                <th className="px-6 py-4">Name</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Company</th>
                <th className="px-6 py-4">Value</th>
                <th className="px-6 py-4">Last Activity</th>
                <th className="px-6 py-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {leads.map(lead => (
                <tr key={lead.id} className="hover:bg-indigo-50/30 transition-colors group">
                  <td className="px-6 py-4">
                    <button 
                      onClick={() => onViewLead(lead.id)}
                      className="text-indigo-600 font-semibold hover:underline text-left block"
                    >
                      {lead.name}
                    </button>
                    <span className="text-xs text-slate-400">{lead.title}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                      lead.status === 'Closed Won' ? 'bg-emerald-100 text-emerald-700' :
                      lead.status === 'Closed Lost' ? 'bg-rose-100 text-rose-700' :
                      'bg-slate-100 text-slate-700'
                    }`}>
                      {lead.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-600 text-sm">
                    {lead.company}
                  </td>
                  <td className="px-6 py-4 font-medium text-slate-900 text-sm">
                    ${lead.value.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-slate-500 text-sm">
                    {lead.lastActivity}
                  </td>
                  <td className="px-6 py-4 text-center">
                    <button className="p-2 text-slate-400 hover:text-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity">
                      <i className="fa-solid fa-ellipsis-vertical"></i>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-sm text-slate-500">
          <span>Showing {leads.length} leads</span>
          <div className="flex gap-2">
            <button className="px-3 py-1 border border-slate-200 rounded hover:bg-white disabled:opacity-50" disabled>Previous</button>
            <button className="px-3 py-1 border border-slate-200 rounded hover:bg-white disabled:opacity-50" disabled>Next</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeadTable;
