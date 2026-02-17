
import React, { useState, useMemo } from 'react';
import { User, AppView, Lead, Pod, AssignmentRule, Task, CRMEvent } from './types';
import { MOCK_USERS, MOCK_LEADS, MOCK_PODS, MOCK_RULES, MOCK_TASKS, MOCK_EVENTS } from './constants';
import Sidebar from './components/Sidebar';
import TopNav from './components/TopNav';
import Dashboard from './components/Dashboard';
import LeadTable from './components/LeadTable';
import NewLeadsTable from './components/NewLeadsTable';
import LeadDetail from './components/LeadDetail';
import KanbanBoard from './components/KanbanBoard';
import AdminSettings from './components/AdminSettings';
import Login from './components/Login';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState<AppView>('dashboard');
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(null);

  const [leads, setLeads] = useState<Lead[]>(MOCK_LEADS);
  const [pods, setPods] = useState<Pod[]>(MOCK_PODS);
  const [rules, setRules] = useState<AssignmentRule[]>(MOCK_RULES);
  const [tasks, setTasks] = useState<Task[]>(MOCK_TASKS);
  const [events, setEvents] = useState<CRMEvent[]>(MOCK_EVENTS);

  const userLeads = useMemo(() => {
    if (!currentUser) return [];
    if (currentUser.role === 'admin') return []; 
    return leads.filter(l => l.assignedUserId === currentUser.id);
  }, [currentUser, leads]);

  const unassignedLeads = useMemo(() => {
    return leads.filter(l => (!l.assignedUserId || l.assignedUserId === '') && !l.isRejected);
  }, [leads]);

  const rejectedLeads = useMemo(() => {
    return leads.filter(l => l.isRejected);
  }, [leads]);

  const userTasks = useMemo(() => {
    if (!currentUser) return [];
    return tasks.filter(t => t.assignedUserId === currentUser.id && t.status === 'Pending');
  }, [currentUser, tasks]);

  const userEvents = useMemo(() => {
    if (!currentUser) return [];
    return events.filter(e => e.assignedUserId === currentUser.id);
  }, [currentUser, events]);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    setCurrentView(user.role === 'admin' ? 'admin' : 'dashboard');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentView('dashboard');
    setSelectedLeadId(null);
  };

  const handleViewLead = (id: string) => {
    if (currentUser?.role === 'admin') return; 
    setSelectedLeadId(id);
    setCurrentView('lead-detail');
  };

  const handleAcceptLead = (leadId: string) => {
    if (!currentUser) return;
    setLeads(prev => prev.map(l => 
      l.id === leadId ? { ...l, assignedUserId: currentUser.id, isRejected: false } : l
    ));
    setCurrentView('leads');
  };

  const handleRejectLead = (leadId: string) => {
    setLeads(prev => prev.map(l => 
      l.id === leadId ? { ...l, isRejected: true, assignedUserId: '' } : l
    ));
  };

  const handleRestoreLead = (leadId: string) => {
    setLeads(prev => prev.map(l => 
      l.id === leadId ? { ...l, isRejected: false } : l
    ));
  };

  const updateLeadStatus = (leadId: string, newStatus: any) => {
    setLeads(prev => prev.map(l => l.id === leadId ? { ...l, status: newStatus } : l));
  };

  const assignLeadToUser = (leadId: string, userId: string) => {
    setLeads(prev => prev.map(l => l.id === leadId ? { ...l, assignedUserId: userId, isRejected: false } : l));
  };

  const addTask = (task: Task) => {
    setTasks(prev => [task, ...prev]);
  };

  const addEvent = (event: CRMEvent) => {
    setEvents(prev => [event, ...prev]);
  };

  const completeTask = (taskId: string) => {
    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, status: 'Completed' as const } : t));
  };

  if (!currentUser) {
    return <Login onLogin={handleLogin} />;
  }

  const renderView = () => {
    const isAdmin = currentUser.role === 'admin';

    switch (currentView) {
      case 'dashboard':
        return (
          <Dashboard 
            leads={isAdmin ? leads : userLeads} 
            tasks={userTasks}
            currentUser={currentUser} 
            onViewLead={handleViewLead}
            onCompleteTask={completeTask}
            onAddTask={addTask}
          />
        );
      case 'leads':
        return isAdmin ? 
          <div className="p-8 text-slate-500 italic">Individual lead records are restricted for Admin roles. Please use the Assignment portal.</div> : 
          <LeadTable leads={userLeads} onViewLead={handleViewLead} />;
      case 'new-leads':
        return isAdmin ?
          <div className="p-8 text-slate-500 italic">Admins manage unassigned leads through the Admin Portal.</div> :
          <NewLeadsTable 
            availableLeads={unassignedLeads} 
            rejectedLeads={rejectedLeads}
            onAccept={handleAcceptLead} 
            onReject={handleRejectLead}
            onRestore={handleRestoreLead}
          />;
      case 'kanban':
        return isAdmin ? 
          <div className="p-8 text-slate-500 italic">Pipeline visualization is restricted for sales users only.</div> : 
          <KanbanBoard leads={userLeads} onUpdateStatus={updateLeadStatus} onViewLead={handleViewLead} />;
      case 'admin':
        return isAdmin ? 
          <AdminSettings 
            leads={leads} 
            users={MOCK_USERS} 
            pods={pods}
            rules={rules}
            onAssign={assignLeadToUser}
            onCreatePod={() => {}}
            onUpdatePod={() => {}}
            onCreateRule={() => {}}
            onDeleteRule={() => {}}
          /> : 
          <div className="p-8 text-red-500 font-bold text-center mt-20">Unauthorized: Admin Access Required</div>;
      case 'lead-detail':
        const lead = leads.find(l => l.id === selectedLeadId);
        if (isAdmin || (lead && lead.assignedUserId !== currentUser.id)) {
           return <div className="p-8 text-red-500 font-bold text-center mt-20">Access Denied: You do not have permission to view individual lead details.</div>;
        }
        const leadEvents = events.filter(e => e.leadId === selectedLeadId);
        return lead ? (
          <LeadDetail 
            lead={lead} 
            events={leadEvents}
            onAddEvent={addEvent}
            onBack={() => setCurrentView('leads')} 
          />
        ) : <div>Lead not found</div>;
      default:
        return <Dashboard leads={isAdmin ? leads : userLeads} tasks={userTasks} currentUser={currentUser} onViewLead={handleViewLead} onCompleteTask={completeTask} onAddTask={addTask} />;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      <Sidebar activeView={currentView} onViewChange={setCurrentView} user={currentUser} />
      
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <TopNav user={currentUser} onLogout={handleLogout} />
        
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto h-full">
            {renderView()}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
