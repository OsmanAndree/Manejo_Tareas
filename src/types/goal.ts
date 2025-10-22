export interface Goal {
  id: string;
  title: string;
  description?: string;
  category: 'personal' | 'work' | 'health' | 'learning' | 'financial' | 'other';
  priority: 'low' | 'medium' | 'high';
  status: 'not_started' | 'in_progress' | 'completed' | 'paused' | 'cancelled';
  progress: number; // 0-100
  targetDate: string;
  createdAt: string;
  updatedAt: string;
  tasks: string[]; // IDs of related tasks
  milestones: Milestone[];
  tags: string[];
}

export interface Milestone {
  id: string;
  title: string;
  description?: string;
  targetDate: string;
  completed: boolean;
  completedAt?: string;
  progress: number; // 0-100
}

export interface GoalCategory {
  id: string;
  name: string;
  color: string;
  emoji: string;
  description: string;
}
