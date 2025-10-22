export interface Task {
  id: string;
  name: string;
  description?: string;
  status: 'pending' | 'in_progress' | 'complete' | 'blocked';
  priority: 'low' | 'medium' | 'high';
  assignee: {
    name: string;
    avatar?: string;
    initials: string;
    email?: string;
  };
  dueDate: string;
  project: string;
  tags: string[];
  comments: number;
  attachments: number;
  createdAt: string;
  updatedAt: string;
  estimatedHours?: number;
  actualHours?: number;
}

export interface Project {
  id: string;
  name: string;
  description?: string;
  color: string;
  emoji: string;
  taskCount: number;
  createdAt: string;
}

export interface FilterOptions {
  status?: Task['status'][];
  priority?: Task['priority'][];
  assignee?: string[];
  project?: string[];
  dueDate?: 'today' | 'this_week' | 'this_month' | 'overdue';
  search?: string;
}

export interface SortOptions {
  field: 'name' | 'status' | 'priority' | 'dueDate' | 'createdAt' | 'assignee';
  direction: 'asc' | 'desc';
}
