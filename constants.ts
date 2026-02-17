
import { Lead, LeadStatus, User, Account, Pod, AssignmentRule, Task, CRMEvent } from './types';

export const MOCK_USERS: User[] = [
  { id: 'u1', name: 'Alex Thompson', email: 'alex@novacrm.io', role: 'admin', avatar: 'https://picsum.photos/seed/alex/100' },
  { id: 'u2', name: 'Sarah Miller', email: 'sarah@novacrm.io', role: 'user', avatar: 'https://picsum.photos/seed/sarah/100' },
  { id: 'u3', name: 'Jordan Lee', email: 'jordan@novacrm.io', role: 'user', avatar: 'https://picsum.photos/seed/jordan/100' },
];

export const MOCK_LEADS: Lead[] = [
  { id: 'l1', name: 'OPP-1001', company: 'TechNova', title: 'CTO', email: 'hidden@technova.com', phone: '***-***-****', status: LeadStatus.NEW, value: 50000, assignedUserId: 'u2', lastActivity: '2023-10-25', regionCode: 'US-WEST' },
  { id: 'l2', name: 'OPP-1002', company: 'Global Solutions', title: 'VP Sales', email: 'hidden@globalsol.com', phone: '***-***-****', status: LeadStatus.CONTACTED, value: 120000, assignedUserId: 'u2', lastActivity: '2023-10-24', regionCode: 'US-EAST' },
  { id: 'l3', name: 'OPP-1003', company: 'Pearson Hardman', title: 'Partner', email: 'hidden@pearson.com', phone: '***-***-****', status: LeadStatus.QUALIFIED, value: 75000, assignedUserId: 'u3', lastActivity: '2023-10-23', regionCode: 'EU-CENTRAL' },
  { id: 'l4', name: 'OPP-1004', company: 'Specter Litt', title: 'Senior Associate', email: 'hidden@specter.com', phone: '***-***-****', status: LeadStatus.PROPOSAL, value: 45000, assignedUserId: 'u3', lastActivity: '2023-10-22', regionCode: 'US-WEST' },
  { id: 'l5', name: 'OPP-1005', company: 'Specter Litt', title: 'Managing Partner', email: 'hidden@specter.com', phone: '***-***-****', status: LeadStatus.CLOSED_WON, value: 300000, assignedUserId: 'u2', lastActivity: '2023-10-21', regionCode: 'US-EAST' },
  // Unassigned Leads for the "New Leads" view
  { id: 'l6', name: 'OPP-2001', company: 'Hooli Inc', title: 'Lead Architect', email: 'hidden@hooli.com', phone: '***-***-****', status: LeadStatus.NEW, value: 85000, assignedUserId: '', lastActivity: '2023-10-26', regionCode: 'US-WEST' },
  { id: 'l7', name: 'OPP-2002', company: 'Pied Piper', title: 'CEO', email: 'hidden@piedpiper.com', phone: '***-***-****', status: LeadStatus.NEW, value: 150000, assignedUserId: '', lastActivity: '2023-10-26', regionCode: 'US-WEST' },
  { id: 'l8', name: 'OPP-2003', company: 'Cyberdyne Systems', title: 'Director of AI', email: 'hidden@cyberdyne.com', phone: '***-***-****', status: LeadStatus.NEW, value: 250000, assignedUserId: '', lastActivity: '2023-10-26', regionCode: 'EU-CENTRAL' },
  { id: 'l9', name: 'OPP-2004', company: 'Stark Industries', title: 'Procurement Head', email: 'hidden@stark.com', phone: '***-***-****', status: LeadStatus.NEW, value: 500000, assignedUserId: '', lastActivity: '2023-10-26', regionCode: 'US-EAST' },
];

export const MOCK_TASKS: Task[] = [
  { id: 't1', leadId: 'l1', assignedUserId: 'u2', title: 'Follow up with TechNova', dueDate: '2023-10-30', type: 'Call', status: 'Pending' },
  { id: 't2', leadId: 'l2', assignedUserId: 'u2', title: 'Draft contract for Global Solutions', dueDate: '2023-10-29', type: 'Email', status: 'Pending' },
  { id: 't3', leadId: 'l3', assignedUserId: 'u3', title: 'Pearson Hardman Discovery Call', dueDate: '2023-10-28', type: 'Meeting', status: 'Pending' },
];

export const MOCK_EVENTS: CRMEvent[] = [
  { id: 'e1', leadId: 'l1', assignedUserId: 'u2', title: 'TechNova Demo', startDateTime: '2023-10-31T10:00:00', endDateTime: '2023-10-31T11:00:00' },
  { id: 'e2', leadId: 'l5', assignedUserId: 'u2', title: 'Closing Celebration Dinner', startDateTime: '2023-11-05T19:00:00', endDateTime: '2023-11-05T21:00:00' },
];

export const MOCK_PODS: Pod[] = [
  { id: 'p1', name: 'Alpha Squad', region: 'North America', userIds: ['u2'] },
  { id: 'p2', name: 'Euro Link', region: 'Europe', userIds: ['u3'] },
];

export const MOCK_RULES: AssignmentRule[] = [
  { id: 'r1', regionCode: 'US-WEST', podId: 'p1' },
  { id: 'r2', regionCode: 'US-EAST', podId: 'p1' },
  { id: 'r3', regionCode: 'EU-CENTRAL', podId: 'p2' },
];

export const MOCK_ACCOUNTS: Account[] = [
  { id: 'a1', name: 'TechNova', industry: 'Software', website: 'https://technova.com', assignedUserId: 'u2' },
  { id: 'a2', name: 'Global Solutions', industry: 'Consulting', website: 'https://globalsol.com', assignedUserId: 'u2' },
  { id: 'a3', name: 'Pearson Hardman', industry: 'Legal', website: 'https://pearson.com', assignedUserId: 'u3' },
];
