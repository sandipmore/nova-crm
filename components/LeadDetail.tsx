
import React, { useState } from 'react';
import { Lead, CRMEvent } from '../types';

interface LeadDetailProps {
  lead: Lead;
  events: CRMEvent[];
  onAddEvent: (event: CRMEvent) => void;
  onBack: () => void;
}

const LeadDetail: React.FC<LeadDetailProps> = ({ lead, events, onAddEvent, onBack }) => {
  const [activeTab, setActiveTab] = useState<'details' | 'activity' | 'notes'>('details');
  const [showEventModal, setShowEventModal] = useState(false);
  const [newEventTitle, setNewEventTitle] = useState('');

  const handleAddEventSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEventTitle.trim()) return;
    const event: CRMEvent = {
      id: Math.random().toString(36).substr(2, 9),
      leadId: lead.id,
      assignedUserId: lead.assignedUserId,
      title: newEventTitle,
      startDateTime: new Date().toISOString(),
      endDateTime: new Date().toISOString()
    };
    onAddEvent(event);
    setNewEventTitle('');
    setShowEventModal(false);
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-right-10 duration-500">
      <nav className="flex items-center gap-2 text-sm text-slate-500 mb-2">
        <button onClick={onBack} className="hover:text-indigo-600 flex items-center gap-1">
          <i className="fa-solid fa-arrow-left text-[10px]"></i> Leads
        </button>
        <span>/</span>
        <span className="text-slate-900 font-medium">{lead.name}</span>
      </nav>

      <div className="bg-white border border-slate-200 rounded-xl shadow-sm">
        <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 bg-indigo-600 rounded-xl flex items-center justify-center text-white shrink-0">
              <i className="fa-solid fa-address-card text-2xl"></i>
            </div>
            <div>
              <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">Lead</div>
              <h1 className="text-2xl font-bold text-slate-900">{lead.name}</h1>
              <div className="flex items-center gap-3 mt-1 text-slate-600">
                <span className="font-medium">{lead.company}</span>
                <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                <span className="text-sm">{lead.title}</span>
              </div>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-3">
            <button className="bg-white border border-slate-300 text-slate-700 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-slate-50">Edit</button>
            <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-indigo-700 shadow-md shadow-indigo-100">Convert</button>
          </div>
        </div>

        <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center gap-1 overflow-x-auto no-scrollbar">
          {['New', 'Contacted', 'Qualified', 'Proposal', 'Closed Won'].map((step, idx) => {
            const isCompleted = idx < 3; 
            const isCurrent = idx === 3;
            return (
              <div key={step} className="flex-1 min-w-[120px] flex items-center group cursor-pointer">
                <div className={`h-8 flex-1 flex items-center justify-center text-xs font-bold rounded-l-md transition-colors ${
                  isCompleted ? 'bg-indigo-600 text-white' : 
                  isCurrent ? 'bg-indigo-100 text-indigo-700' : 'bg-slate-200 text-slate-500'
                }`}>
                  {isCompleted && <i className="fa-solid fa-check mr-2"></i>}
                  {step}
                </div>
                <div className={`w-4 h-8 transition-colors ${
                  isCompleted ? 'bg-indigo-600' : 
                  isCurrent ? 'bg-indigo-100' : 'bg-slate-200'
                }`} style={{clipPath: 'polygon(0% 0%, 100% 50%, 0% 100%)'}}></div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 bg-white">
          <div>
            <div className="text-xs text-slate-400 font-medium">Value</div>
            <div className="font-semibold text-slate-900">${lead.value.toLocaleString()}</div>
          </div>
          <div>
            <div className="text-xs text-slate-400 font-medium">Phone</div>
            <div className="font-semibold text-slate-900">{lead.phone}</div>
          </div>
          <div>
            <div className="text-xs text-slate-400 font-medium">Email</div>
            <div className="font-semibold text-indigo-600 hover:underline cursor-pointer truncate">{lead.email}</div>
          </div>
          <div>
            <div className="text-xs text-slate-400 font-medium">Owner</div>
            <div className="flex items-center gap-2 mt-0.5">
              <div className="w-5 h-5 rounded-full bg-slate-200"></div>
              <span className="font-semibold text-slate-900">Alex Thompson</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl shadow-sm">
            <div className="flex border-b border-slate-100">
              <button 
                onClick={() => setActiveTab('details')}
                className={`px-6 py-4 text-sm font-bold transition-colors border-b-2 ${activeTab === 'details' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
              >
                Details
              </button>
              <button 
                onClick={() => setActiveTab('activity')}
                className={`px-6 py-4 text-sm font-bold transition-colors border-b-2 ${activeTab === 'activity' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
              >
                Activity
              </button>
              <button 
                onClick={() => setActiveTab('notes')}
                className={`px-6 py-4 text-sm font-bold transition-colors border-b-2 ${activeTab === 'notes' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
              >
                Notes
              </button>
            </div>

            <div className="p-6">
              {activeTab === 'details' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-12">
                  <div className="space-y-4">
                    <h3 className="text-sm font-bold text-slate-900 pb-2 border-b border-slate-100">Lead Information</h3>
                    <DetailItem label="Lead Owner" value="Alex Thompson" />
                    <DetailItem label="Name" value={lead.name} />
                    <DetailItem label="Title" value={lead.title} />
                    <DetailItem label="Company" value={lead.company} />
                    <DetailItem label="Industry" value="Software & Tech" />
                  </div>
                  <div className="space-y-4">
                    <h3 className="text-sm font-bold text-slate-900 pb-2 border-b border-slate-100">Address Information</h3>
                    <DetailItem label="Email" value={lead.email} isEmail />
                    <DetailItem label="Phone" value={lead.phone} />
                    <DetailItem label="Website" value="www.technova.com" />
                    <DetailItem label="Source" value="LinkedIn" />
                  </div>
                </div>
              )}
              {activeTab === 'activity' && (
                <div className="space-y-6">
                  <ActivityItem icon="fa-phone" color="indigo" title="Called Lead" date="Today, 10:24 AM" desc="Spoke with John about the new integration requirements. He seems very interested." />
                  <ActivityItem icon="fa-envelope" color="emerald" title="Email Sent: Product Demo" date="Yesterday, 4:15 PM" desc="Sent the updated slide deck and pricing sheets." />
                  <ActivityItem icon="fa-users" color="amber" title="Discovery Meeting" date="Oct 24, 2023" desc="Initial discovery call with the sales team." />
                </div>
              )}
              {activeTab === 'notes' && (
                <div className="space-y-4">
                  <textarea 
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-4 text-sm min-h-[150px] focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                    placeholder="Add a private note about this lead..."
                  ></textarea>
                  <button className="bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-slate-800">Save Note</button>
                </div>
              )}
            </div>
          </div>

          <div className="bg-gradient-to-br from-indigo-50 to-blue-50 border border-indigo-100 rounded-xl p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4">
              <i className="fa-solid fa-sparkles text-indigo-200 text-4xl"></i>
            </div>
            <div className="relative">
              <div className="flex items-center gap-2 mb-3">
                <i className="fa-solid fa-wand-magic-sparkles text-indigo-600"></i>
                <h3 className="font-bold text-indigo-900">Gemini Sales Intelligence</h3>
              </div>
              <p className="text-sm text-indigo-800/80 leading-relaxed mb-4">
                Based on {lead.name.split(' ')[0]}'s recent activity, high conversion likelihood if follow-up is within 24 hours.
              </p>
              <div className="flex gap-2">
                <button className="bg-white/80 hover:bg-white text-indigo-700 text-xs font-bold py-1.5 px-3 rounded-md shadow-sm transition-colors border border-indigo-100">
                  Draft Follow-up Email
                </button>
                <button className="bg-white/80 hover:bg-white text-indigo-700 text-xs font-bold py-1.5 px-3 rounded-md shadow-sm transition-colors border border-indigo-100">
                  Suggest Meeting Agenda
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6">
            <h3 className="font-bold text-slate-900 mb-4 flex items-center justify-between">
              Upcoming Events
              <button 
                onClick={() => setShowEventModal(true)}
                className="text-slate-400 cursor-pointer hover:text-indigo-600 transition-colors"
              >
                <i className="fa-solid fa-calendar-plus"></i>
              </button>
            </h3>
            <div className="space-y-4">
              {events.length > 0 ? events.map((event) => {
                const date = new Date(event.startDateTime);
                const day = date.getDate();
                const month = date.toLocaleString('default', { month: 'short' });
                const time = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                return (
                  <div key={event.id} className="flex gap-3 items-center group">
                    <div className="bg-indigo-50 text-indigo-600 w-10 h-10 rounded-lg flex flex-col items-center justify-center shrink-0 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                      <span className="text-[10px] font-bold uppercase leading-none">{month}</span>
                      <span className="text-lg font-bold leading-none">{day}</span>
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-sm font-bold text-slate-900 truncate">{event.title}</h4>
                      <p className="text-xs text-slate-500">{time}</p>
                    </div>
                  </div>
                );
              }) : (
                <p className="text-xs text-slate-400 italic">No scheduled events</p>
              )}
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6">
            <h3 className="font-bold text-slate-900 mb-4">Files</h3>
            <div className="space-y-3">
              <FileItem name="Requirements.pdf" size="2.4 MB" icon="fa-file-pdf" color="rose" />
              <FileItem name="Pricing_Quote_V2.xlsx" size="1.1 MB" icon="fa-file-excel" color="emerald" />
              <button className="w-full mt-2 py-2 border-2 border-dashed border-slate-200 rounded-lg text-xs font-bold text-slate-400 hover:border-indigo-400 hover:text-indigo-600 transition-all">
                Upload Files
              </button>
            </div>
          </div>
        </div>
      </div>

      {showEventModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md p-8 shadow-2xl animate-in zoom-in-95 duration-200">
            <h3 className="text-xl font-bold text-slate-900 mb-6">Schedule Event</h3>
            <form onSubmit={handleAddEventSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase mb-1 block">Event Title</label>
                <input 
                  autoFocus
                  type="text" 
                  value={newEventTitle}
                  onChange={(e) => setNewEventTitle(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20" 
                  placeholder="e.g. Technical Discovery" 
                />
              </div>
              <div className="flex gap-3 mt-8">
                <button type="button" onClick={() => setShowEventModal(false)} className="flex-1 py-3 border border-slate-200 rounded-xl text-sm font-bold text-slate-500 hover:bg-slate-50">Cancel</button>
                <button type="submit" className="flex-1 py-3 bg-indigo-600 text-white rounded-xl text-sm font-bold hover:bg-indigo-700 shadow-lg shadow-indigo-100">Schedule</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

const DetailItem: React.FC<{ label: string, value: string, isEmail?: boolean }> = ({ label, value, isEmail }) => (
  <div className="group border-b border-transparent hover:border-slate-100 transition-colors pb-1">
    <div className="text-xs text-slate-400 font-medium">{label}</div>
    <div className={`text-sm font-semibold mt-0.5 ${isEmail ? 'text-indigo-600 hover:underline cursor-pointer' : 'text-slate-900'}`}>
      {value || '-'}
    </div>
  </div>
);

const ActivityItem: React.FC<{ icon: string, color: string, title: string, date: string, desc: string }> = ({ icon, color, title, date, desc }) => (
  <div className="flex gap-4">
    <div className={`w-10 h-10 rounded-full bg-${color}-50 flex items-center justify-center shrink-0`}>
      <i className={`fa-solid ${icon} text-${color}-600 text-sm`}></i>
    </div>
    <div className="flex-1">
      <div className="flex items-center justify-between">
        <h4 className="font-bold text-sm text-slate-900">{title}</h4>
        <span className="text-xs text-slate-400">{date}</span>
      </div>
      <p className="text-sm text-slate-500 mt-1 leading-relaxed">{desc}</p>
    </div>
  </div>
);

const FileItem: React.FC<{ name: string, size: string, icon: string, color: string }> = ({ name, size, icon, color }) => (
  <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50 cursor-pointer transition-colors">
    <i className={`fa-solid ${icon} text-${color}-500 text-lg`}></i>
    <div className="flex-1 min-w-0">
      <div className="text-xs font-bold text-slate-900 truncate">{name}</div>
      <div className="text-[10px] text-slate-400">{size}</div>
    </div>
  </div>
);

export default LeadDetail;
