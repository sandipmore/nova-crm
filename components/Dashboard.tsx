
import React, { useState } from 'react';
import { Lead, User, Task } from '../types';

interface DashboardProps {
  leads: Lead[];
  tasks: Task[];
  currentUser: User;
  onViewLead: (id: string) => void;
  onCompleteTask: (taskId: string) => void;
  onAddTask: (task: Task) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ leads, tasks, currentUser, onViewLead, onCompleteTask, onAddTask }) => {
  const isAdmin = currentUser.role === 'admin';
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');

  const stats = [
    { 
      label: isAdmin ? 'Managed Opportunities' : 'My Active Leads', 
      value: leads.length, 
      icon: 'fa-user-group', 
      color: 'indigo' 
    },
    { 
      label: 'Global Pipeline Val', 
      value: `$${(leads.reduce((sum, l) => sum + l.value, 0) / 1000).toFixed(0)}k`, 
      icon: 'fa-dollar-sign', 
      color: 'emerald' 
    },
    { label: 'Pending Tasks', value: tasks.length, icon: 'fa-list-check', color: 'amber' },
    { label: 'Avg. Turnaround', value: '4.2h', icon: 'fa-clock', color: 'rose' },
  ];

  const handleAddTaskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    const task: Task = {
      id: Math.random().toString(36).substr(2, 9),
      assignedUserId: currentUser.id,
      title: newTaskTitle,
      dueDate: new Date().toISOString().split('T')[0],
      type: 'Follow-up',
      status: 'Pending'
    };
    onAddTask(task);
    setNewTaskTitle('');
    setShowTaskModal(false);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">System Status: {currentUser.name}</h1>
        <p className="text-slate-500">
          {isAdmin 
            ? "Enterprise overview and regional performance metrics. Manage routing rules in the Admin Portal." 
            : "Here is what is happening with your pipeline today."}
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <div className={`w-12 h-12 rounded-lg bg-${stat.color}-50 flex items-center justify-center mb-4 text-${stat.color}-600`}>
              <i className={`fa-solid ${stat.icon} text-xl`}></i>
            </div>
            <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest">{stat.label}</p>
            <h3 className="text-3xl font-bold text-slate-900 mt-1">{stat.value}</h3>
          </div>
        ))}
      </div>

      {!isAdmin ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <h3 className="font-bold text-lg text-slate-900">Recent Leads</h3>
              <button className="text-indigo-600 text-sm font-semibold hover:underline">View All</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-slate-400 text-xs font-semibold uppercase tracking-wider bg-slate-50">
                    <th className="px-6 py-3">Lead Name</th>
                    <th className="px-6 py-3">Company</th>
                    <th className="px-6 py-3">Status</th>
                    <th className="px-6 py-3 text-right">Value</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {leads.slice(0, 5).map(lead => (
                    <tr key={lead.id} className="hover:bg-slate-50 transition-colors cursor-pointer" onClick={() => onViewLead(lead.id)}>
                      <td className="px-6 py-4">
                        <div className="font-semibold text-slate-900">{lead.name}</div>
                        <div className="text-xs text-slate-500">{lead.title}</div>
                      </td>
                      <td className="px-6 py-4 text-slate-600">{lead.company}</td>
                      <td className="px-6 py-4">
                        <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-indigo-50 text-indigo-700">
                          {lead.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right font-medium text-slate-900">
                        ${lead.value.toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-lg text-slate-900">Upcoming Tasks</h3>
              <button 
                onClick={() => setShowTaskModal(true)}
                className="p-1.5 bg-indigo-50 text-indigo-600 rounded-lg hover:bg-indigo-100 transition-colors"
              >
                <i className="fa-solid fa-plus"></i>
              </button>
            </div>
            <div className="space-y-4 flex-1 overflow-y-auto">
              {tasks.length > 0 ? tasks.map((task) => (
                <div key={task.id} className="group flex gap-4 p-3 rounded-lg hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
                  <button 
                    onClick={() => onCompleteTask(task.id)}
                    className="w-10 h-10 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0 group-hover:bg-indigo-50 group-hover:border-indigo-100 group-hover:text-indigo-600 transition-all"
                  >
                    <i className={`fa-solid ${task.type === 'Call' ? 'fa-phone' : task.type === 'Email' ? 'fa-envelope' : task.type === 'Meeting' ? 'fa-users' : 'fa-check'} text-sm`}></i>
                  </button>
                  <div className="flex-1">
                    <h4 className="font-semibold text-sm text-slate-900">{task.title}</h4>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-xs text-slate-400 font-medium">Due: {task.dueDate}</span>
                    </div>
                  </div>
                </div>
              )) : (
                <div className="text-center py-10">
                  <i className="fa-solid fa-circle-check text-slate-200 text-3xl mb-3"></i>
                  <p className="text-xs text-slate-400 font-medium">All caught up!</p>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
           <div className="bg-slate-900 rounded-xl p-8 text-white shadow-xl shadow-slate-100 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold mb-4">Regional Distribution</h3>
                <p className="text-slate-400 mb-8">North America accounts for 72% of current opportunities. European engagement is trending up (+14%).</p>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold">3</div>
                    <div className="text-[10px] uppercase font-bold text-slate-500">Pods</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">12</div>
                    <div className="text-[10px] uppercase font-bold text-slate-500">Rules</div>
                  </div>
                </div>
              </div>
           </div>
           
           <div className="bg-white border border-slate-200 rounded-xl p-8 flex flex-col justify-center text-center">
              <i className="fa-solid fa-shield-halved text-indigo-100 text-4xl mb-4"></i>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Privacy & Compliance</h3>
              <p className="text-slate-500 text-sm max-w-sm mx-auto">
                Admin mode masks PII (Personally Identifiable Information) in accordance with GDPR and SOC2 requirements. Access individual records only via the authorized lead owner account.
              </p>
           </div>
        </div>
      )}

      {showTaskModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md p-8 shadow-2xl animate-in zoom-in-95 duration-200">
            <h3 className="text-xl font-bold text-slate-900 mb-6">Create Quick Task</h3>
            <form onSubmit={handleAddTaskSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase mb-1 block">Task Description</label>
                <input 
                  autoFocus
                  type="text" 
                  value={newTaskTitle}
                  onChange={(e) => setNewTaskTitle(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20" 
                  placeholder="e.g. Follow up on proposal" 
                />
              </div>
              <div className="flex gap-3 mt-8">
                <button type="button" onClick={() => setShowTaskModal(false)} className="flex-1 py-3 border border-slate-200 rounded-xl text-sm font-bold text-slate-500 hover:bg-slate-50">Cancel</button>
                <button type="submit" className="flex-1 py-3 bg-indigo-600 text-white rounded-xl text-sm font-bold hover:bg-indigo-700 shadow-lg shadow-indigo-100">Create Task</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
