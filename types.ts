export interface ProjectData {
  name?: string;
  status?: string;
  description?: string;
  sector?: string;
  budget?: string;
}

export interface ContactData {
  company: string;
  name: string;
  role: string;
  initials: string;
}

export interface TaskData {
  title: string;
  dueDay: string;
}

export interface BriefAnalysisResult {
  project?: ProjectData;
  contact?: ContactData;
  tasks?: TaskData[];
}

export interface KanbanTask {
  id: number;
  title: string;
  status: 'Todo' | 'In Progress' | 'Review' | 'Done';
  priority: 'Low' | 'Medium' | 'High';
  tag?: string;
  assignee?: string;
  dueDate?: string;
}

export interface Deal {
  id: number;
  company: string;
  value: string;
  probability: string;
  stage: 'Qualified' | 'Proposal' | 'Negotiation';
  contact: string;
  role: string;
  email: string;
  industry: string;
  lastContact: string;
}

export interface UserProfile {
  id: number;
  full_name: string;
  email: string;
  executive_role: string;
  department: string;
}

export interface Milestone {
  id: number;
  name: string;
  date: string;
  completed: boolean;
}

export interface Project {
  id: number;
  name: string;
  client: string;
  type: 'Internal' | 'Client' | 'Partnership';
  status: 'Not Started' | 'In Progress' | 'On Hold' | 'Completed';
  priority: 'Low' | 'Medium' | 'High';
  progress: number;
  budget: {
    total: number;
    spent: number;
    currency: string;
  };
  startDate: string;
  dueDate: string;
  team: string[]; 
  description: string;
  milestones: Milestone[];
}

// --- GRAPH & ERP TYPES ---

export enum NodeType {
  COMPANY = 'Company',
  CONTINENT = 'Continent',
  COUNTRY = 'Country',
  CITY = 'City',
  PARTNER = 'Partner',
  PROJECT = 'Project',
  MODULE = 'Module'
}

// Raw Data from "Backend" (ERP)
export interface ERPEntity {
  id: string;
  type: NodeType; // In SQL this might be a string 'project', 'company'
  name: string;
  description?: string;
  parent_id?: string | null;
  status?: 'Active' | 'Pending' | 'Crisis' | 'Archived';
  metadata?: any; // JSON column in DB
}

// Transformed Node for UI (D3/Canvas)
export interface GraphNode {
  id: string;
  type: NodeType;
  label: string;
  description?: string;
  details?: any;
  parentId?: string;
  // Visual props calculated by Adapter
  icon?: any;
  color?: string;
  ringColor?: string;
  isPulsing?: boolean; // Critical Business Logic
  size?: 'sm' | 'md' | 'lg';
}

export enum Tab {
  GALACTIC_HUB = 'galactic_hub',
  DASHBOARD = 'dashboard',
  BRIEF = 'brief',
  CRM = 'crm',
  STRATEGY = 'strategy',
  PROJECTS = 'projects',
  REPORTS = 'reports',
  GAMIFICATION = 'gamification',
  HR = 'hr',
  BUSINESS_MGMT = 'business_mgmt',
  BRAND_MEDIA = 'brand_media',
  INFRASTRUCTURE = 'infrastructure',
  DIGITAL_PLATFORMS = 'digital_platforms',
  EXPANSION = 'expansion',
  VR_INTERFACE = 'vr_interface',
  SYNERGY_HUB = 'synergy_hub',
  OPS_MANUAL = 'ops_manual',
  DOCUMENTATION = 'documentation',
  WORKFLOW = 'workflow',
  ADMIN = 'admin'
}