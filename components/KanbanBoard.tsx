
import React from 'react';
import { Lead, LeadStatus } from '../types';

interface KanbanBoardProps {
  leads: Lead[];
  onUpdateStatus: (leadId: string, status: LeadStatus) => void;
  onViewLead: (id: string) => void;
}

const KanbanBoard: React.FC<KanbanBoardProps> = ({ leads, onUpdateStatus, onViewLead }) => {
  const columns: { status: LeadStatus, color: string }[] = [
    { status: LeadStatus.NEW, color: 'bg-blue-500' },
    { status: LeadStatus.CONTACTED, color: 'bg-indigo-500' },
    { status: LeadStatus.QUALIFIED, color: 'bg-purple-500' },
    { status: LeadStatus.PROPOSAL, color: 'bg-amber-500' },
    { status: LeadStatus.CLOSED_WON, color: 'bg-emerald-500' },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500 h-full flex flex-col">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Sales Pipeline</h1>
        <p className="text-slate-500">Visual management of your active leads across the funnel.</p>
      </div>

      <div className="flex-1 overflow-x-auto pb-6">
        <div className="flex gap-4 min-w-[1200px] h-full">
          {columns.map(col => {
            const columnLeads = leads.filter(l => l.status === col.status);
            const totalValue = columnLeads.reduce((sum, l) => sum + l.value, 0);

            return (
              <div key={col.status} className="w-72 flex flex-col h-full rounded-xl bg-slate-100/50 p-2">
                <div className="p-3 mb-2">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-bold text-slate-900 flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${col.color}`}></span>
                      {col.status}
                    </h3>
                    <span className="text-xs font-bold text-slate-400 bg-white px-2 py-0.5 rounded-full border border-slate-200">
                      {columnLeads.length}
                    </span>
                  </div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    ${(totalValue / 1000).toFixed(1)}k Total
                  </p>
                </div>

                <div className="flex-1 space-y-3 overflow-y-auto pr-1 custom-scrollbar">
                  {columnLeads.map(lead => (
                    <div 
                      key={lead.id} 
                      onClick={() => onViewLead(lead.id)}
                      className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm hover:shadow-md hover:border-indigo-300 transition-all cursor-pointer group"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-bold text-sm text-slate-900 leading-tight group-hover:text-indigo-600">
                          {lead.name}
                        </h4>
                        <div className="text-[10px] font-bold text-slate-400 bg-slate-50 px-1.5 py-0.5 rounded border border-slate-100">
                          ${(lead.value / 1000).toFixed(0)}k
                        </div>
                      </div>
                      <p className="text-xs text-slate-500 mt-1 truncate">{lead.company}</p>
                      
                      <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-50">
                        <div className="flex -space-x-1.5">
                          <div className="w-5 h-5 rounded-full bg-indigo-100 border border-white flex items-center justify-center text-[10px] font-bold text-indigo-600">
                            AT
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5 text-slate-400">
                          <i className="fa-solid fa-clock text-[10px]"></i>
                          <span className="text-[10px] font-medium">2d</span>
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  {columnLeads.length === 0 && (
                    <div className="border-2 border-dashed border-slate-200 rounded-lg p-6 text-center">
                      <p className="text-xs text-slate-400 font-medium">No leads here</p>
                    </div>
                  )}
                </div>

                <button className="mt-3 w-full py-2 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-500 hover:text-indigo-600 hover:border-indigo-200 hover:bg-indigo-50 transition-all flex items-center justify-center gap-2">
                  <i className="fa-solid fa-plus"></i> Add Lead
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default KanbanBoard;
