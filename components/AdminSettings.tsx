
import React, { useState } from 'react';
import { Lead, User, Pod, AssignmentRule } from '../types';

interface AdminSettingsProps {
  leads: Lead[];
  users: User[];
  pods: Pod[];
  rules: AssignmentRule[];
  onAssign: (leadId: string, userId: string) => void;
  onCreatePod: (pod: Pod) => void;
  onUpdatePod: (pod: Pod) => void;
  onCreateRule: (rule: AssignmentRule) => void;
  onDeleteRule: (ruleId: string) => void;
}

const AdminSettings: React.FC<AdminSettingsProps> = ({ 
  leads, users, pods, rules, 
  onAssign, onCreatePod, onUpdatePod, onCreateRule, onDeleteRule 
}) => {
  const [activeTab, setActiveTab] = useState<'leads' | 'pods' | 'rules'>('leads');
  const [isPodModalOpen, setIsPodModalOpen] = useState(false);
  const [isRuleModalOpen, setIsRuleModalOpen] = useState(false);

  const assignableUsers = users.filter(user => user.role !== 'admin');
  const totalValue = leads.reduce((sum, l) => sum + l.value, 0);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Admin Control Center</h1>
          <p className="text-slate-500">Regional routing, team pods, and global assignments.</p>
        </div>
        <div className="flex gap-2">
           {activeTab === 'pods' && (
             <button 
              onClick={() => setIsPodModalOpen(true)}
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-100"
             >
               <i className="fa-solid fa-plus"></i> New Pod
             </button>
           )}
           {activeTab === 'rules' && (
             <button 
              onClick={() => setIsRuleModalOpen(true)}
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-100"
             >
               <i className="fa-solid fa-plus"></i> New Rule
             </button>
           )}
          <button className="bg-white border border-slate-200 text-slate-600 px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 hover:bg-slate-50">
            <i className="fa-solid fa-cloud-arrow-down"></i> Sync
          </button>
        </div>
      </div>

      <div className="flex border-b border-slate-200">
        <TabButton active={activeTab === 'leads'} label="Lead Assignment" onClick={() => setActiveTab('leads')} />
        <TabButton active={activeTab === 'pods'} label="Pods & Teams" onClick={() => setActiveTab('pods')} />
        <TabButton active={activeTab === 'rules'} label="Regional Rules" onClick={() => setActiveTab('rules')} />
      </div>

      {activeTab === 'leads' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                <h3 className="font-bold text-lg text-slate-900">Active Routing Portal</h3>
                <span className="text-[10px] bg-indigo-50 text-indigo-600 font-bold py-1 px-2 rounded-md">SYSTEM MAPPING</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="text-slate-400 text-xs font-bold uppercase tracking-wider bg-slate-50">
                      <th className="px-6 py-4">Ref ID</th>
                      <th className="px-6 py-4">Region</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4 text-right">Owner</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {leads.map(lead => {
                      const currentAssigned = users.find(u => u.id === lead.assignedUserId);
                      return (
                        <tr key={lead.id} className="hover:bg-slate-50 transition-colors">
                          <td className="px-6 py-4 font-semibold text-indigo-600">{lead.name}</td>
                          <td className="px-6 py-4 text-slate-500 text-xs font-bold">{lead.regionCode || 'UNSET'}</td>
                          <td className="px-6 py-4">
                             <span className="text-[10px] font-bold py-0.5 px-2 bg-slate-100 text-slate-600 rounded">{lead.status}</span>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <select 
                              onChange={(e) => onAssign(lead.id, e.target.value)}
                              className="bg-white border border-slate-300 rounded px-2 py-1.5 text-xs font-semibold focus:ring-2 focus:ring-indigo-500/20 outline-none"
                              value={lead.assignedUserId || ""}
                            >
                              <option value="">Unassigned</option>
                              {assignableUsers.map(u => (
                                <option key={u.id} value={u.id}>{u.name}</option>
                              ))}
                            </select>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          <div className="space-y-6">
            <SummaryCard title="Pipeline Value" value={`$${(totalValue / 1000000).toFixed(2)}M`} />
            <SummaryCard title="Unassigned Leads" value={leads.filter(l => !l.assignedUserId).length.toString()} color="rose" />
            <div className="bg-slate-900 rounded-xl p-6 text-white">
              <h3 className="font-bold mb-2">Routing Intelligence</h3>
              <p className="text-slate-400 text-xs leading-relaxed">System-wide automation is managing 82% of current mappings based on Regional Rules.</p>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'pods' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pods.map(pod => (
            <div key={pod.id} className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm hover:border-indigo-300 transition-all group">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{pod.name}</h3>
                  <p className="text-xs text-slate-500 font-medium">{pod.region}</p>
                </div>
                <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600">
                  <i className="fa-solid fa-people-group"></i>
                </div>
              </div>
              <div className="space-y-3">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Members ({pod.userIds.length})</p>
                <div className="flex flex-wrap gap-2">
                  {pod.userIds.map(uid => {
                    const user = users.find(u => u.id === uid);
                    return user ? (
                      <div key={uid} className="flex items-center gap-1.5 bg-slate-50 border border-slate-100 rounded-full px-2 py-1">
                        <img src={user.avatar} className="w-4 h-4 rounded-full" alt="" />
                        <span className="text-[10px] font-bold text-slate-700">{user.name}</span>
                      </div>
                    ) : null;
                  })}
                </div>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100 flex justify-between items-center">
                 <button className="text-[10px] font-bold text-slate-400 hover:text-indigo-600">Edit Pod</button>
                 <span className="text-[10px] font-black text-emerald-500 uppercase">Active</span>
              </div>
            </div>
          ))}
          <button 
            onClick={() => setIsPodModalOpen(true)}
            className="border-2 border-dashed border-slate-200 rounded-xl flex flex-col items-center justify-center p-6 hover:border-indigo-400 hover:bg-indigo-50 group transition-all"
          >
            <div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-white group-hover:text-indigo-600 transition-all mb-3">
              <i className="fa-solid fa-plus text-xl"></i>
            </div>
            <p className="font-bold text-slate-400 group-hover:text-indigo-600">Create New Pod</p>
          </button>
        </div>
      )}

      {activeTab === 'rules' && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100">
            <h3 className="font-bold text-lg text-slate-900">Regional Mapping Rules</h3>
            <p className="text-sm text-slate-500">Define logic to route incoming leads from specific codes to pods.</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-slate-400 text-xs font-bold uppercase tracking-wider bg-slate-50">
                  <th className="px-6 py-4">Region Code</th>
                  <th className="px-6 py-4">Target Pod</th>
                  <th className="px-6 py-4">Strategy</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {rules.map(rule => {
                  const pod = pods.find(p => p.id === rule.podId);
                  return (
                    <tr key={rule.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 font-mono font-bold text-slate-900">{rule.regionCode}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                           <div className="w-2 h-2 rounded-full bg-indigo-500"></div>
                           <span className="font-semibold text-slate-700">{pod?.name || 'Unknown Pod'}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-[10px] font-bold px-2 py-1 bg-emerald-50 text-emerald-600 rounded">Round Robin</span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button 
                          onClick={() => onDeleteRule(rule.id)}
                          className="text-slate-300 hover:text-rose-500 transition-colors p-2"
                        >
                          <i className="fa-solid fa-trash-can text-sm"></i>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
      
      {/* Mock Modals */}
      {isPodModalOpen && <MockModal title="Create New Pod" onClose={() => setIsPodModalOpen(false)} />}
      {isRuleModalOpen && <MockModal title="Define Regional Rule" onClose={() => setIsRuleModalOpen(false)} />}
    </div>
  );
};

const TabButton: React.FC<{ active: boolean, label: string, onClick: () => void }> = ({ active, label, onClick }) => (
  <button 
    onClick={onClick}
    className={`px-6 py-4 text-sm font-bold border-b-2 transition-all ${
      active ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-400 hover:text-slate-600'
    }`}
  >
    {label}
  </button>
);

const SummaryCard: React.FC<{ title: string, value: string, color?: string }> = ({ title, value, color = "indigo" }) => (
  <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
    <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-1">{title}</p>
    <h4 className={`text-2xl font-bold text-${color}-600 tracking-tight`}>{value}</h4>
  </div>
);

const MockModal: React.FC<{ title: string, onClose: () => void }> = ({ title, onClose }) => (
  <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
    <div className="bg-white rounded-2xl w-full max-w-md p-8 shadow-2xl animate-in zoom-in-95 duration-200">
       <h3 className="text-xl font-bold text-slate-900 mb-6">{title}</h3>
       <div className="space-y-4">
          <div>
            <label className="text-xs font-bold text-slate-400 uppercase mb-1 block">Input Label</label>
            <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-sm" placeholder="Type here..." />
          </div>
          <div>
            <label className="text-xs font-bold text-slate-400 uppercase mb-1 block">Selection</label>
            <select className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-sm">
              <option>Option 1</option>
              <option>Option 2</option>
            </select>
          </div>
       </div>
       <div className="flex gap-3 mt-8">
          <button onClick={onClose} className="flex-1 py-3 border border-slate-200 rounded-xl text-sm font-bold text-slate-500 hover:bg-slate-50">Cancel</button>
          <button onClick={onClose} className="flex-1 py-3 bg-indigo-600 text-white rounded-xl text-sm font-bold hover:bg-indigo-700 shadow-lg shadow-indigo-100">Confirm</button>
       </div>
    </div>
  </div>
);

export default AdminSettings;
