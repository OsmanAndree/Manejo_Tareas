export interface Document {
  id: string;
  name: string;
  type: 'file' | 'folder';
  mimeType?: string;
  size?: number;
  url?: string;
  parentId?: string;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  tags: string[];
  description?: string;
  isPublic: boolean;
  downloadCount: number;
  lastAccessed?: string;
}

export interface DocumentFolder {
  id: string;
  name: string;
  parentId?: string;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  description?: string;
  color: string;
  icon: string;
  documentCount: number;
}

export interface DocumentFilter {
  type?: 'all' | 'files' | 'folders';
  mimeType?: string;
  tags?: string[];
  createdBy?: string;
  dateRange?: {
    start: string;
    end: string;
  };
  sizeRange?: {
    min: number;
    max: number;
  };
}

export type ViewMode = 'grid' | 'list';
export type SortBy = 'name' | 'createdAt' | 'updatedAt' | 'size' | 'type';
export type SortOrder = 'asc' | 'desc';
