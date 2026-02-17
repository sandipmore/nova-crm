
export enum LeadStatus {
  NEW = 'New',
  CONTACTED = 'Contacted',
  QUALIFIED = 'Qualified',
  PROPOSAL = 'Proposal',
  CLOSED_WON = 'Closed Won',
  CLOSED_LOST = 'Closed Lost'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user';
  avatar: string;
}

export interface Task {
  id: string;
  leadId?: string;
  assignedUserId: string;
  title: string;
  dueDate: string;
  type: 'Call' | 'Email' | 'Meeting' | 'Follow-up';
  status: 'Pending' | 'Completed';
}

export interface CRMEvent {
  id: string;
  leadId: string;
  assignedUserId: string;
  title: string;
  startDateTime: string;
  endDateTime: string;
}

export interface Lead {
  id: string;
  name: string;
  company: string;
  title: string;
  email: string;
  phone: string;
  status: LeadStatus;
  value: number;
  assignedUserId: string;
  lastActivity: string;
  regionCode?: string;
  isRejected?: boolean;
}

export interface Pod {
  id: string;
  name: string;
  region: string;
  userIds: string[];
}

export interface AssignmentRule {
  id: string;
  regionCode: string;
  podId: string;
}

export interface Account {
  id: string;
  name: string;
  industry: string;
  website: string;
  assignedUserId: string;
}

export type AppView = 'dashboard' | 'leads' | 'new-leads' | 'accounts' | 'kanban' | 'admin' | 'lead-detail';
