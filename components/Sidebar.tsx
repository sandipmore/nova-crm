
import React from 'react';
import { AppView, User } from '../types';

interface SidebarProps {
  activeView: AppView;
  onViewChange: (view: AppView) => void;
  user: User;
}

const Sidebar: React.FC<SidebarProps> = ({ activeView, onViewChange, user }) => {
  const isAdmin = user.role === 'admin';
  
  // Define items and filter based on role
  const menuItems: { id: AppView; label: string; icon: string; hiddenFor?: 'admin' | 'user' }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: 'fa-chart-pie' },
    { id: 'leads', label: 'My Leads', icon: 'fa-address-card', hiddenFor: 'admin' },
    { id: 'kanban', label: 'Pipeline', icon: 'fa-columns', hiddenFor: 'admin' },
    { id: 'admin', label: 'Admin Portal', icon: 'fa-gears', hiddenFor: 'user' },
  ];

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col hidden md:flex h-full">
      <div className="p-6 flex items-center gap-3">
        <i className="fa-solid fa-rocket text-indigo-400 text-2xl"></i>
        <span className="font-bold text-xl text-white tracking-tight">NovaCRM</span>
      </div>

      <nav className="flex-1 px-4 mt-4 space-y-1">
        {menuItems.map(item => {
          if (item.hiddenFor === user.role) return null;
          
          const isActive = activeView === item.id || (activeView === 'lead-detail' && item.id === 'leads');
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors font-medium ${
                isActive 
                  ? 'bg-indigo-600 text-white' 
                  : 'hover:bg-slate-800 hover:text-white'
              }`}
            >
              <i className={`fa-solid ${item.icon} w-5`}></i>
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <div className="bg-slate-800 rounded-lg p-3 flex items-center gap-3">
          <img src={user.avatar} className="w-10 h-10 rounded-full border-2 border-indigo-500" alt={user.name} />
          <div className="overflow-hidden">
            <p className="text-white text-sm font-semibold truncate">{user.name}</p>
            <p className="text-slate-400 text-xs truncate capitalize">{user.role}</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
