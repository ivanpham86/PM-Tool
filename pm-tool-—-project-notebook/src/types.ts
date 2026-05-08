export type View = 'home' | 'notebook' | 'writing' | 'audio' | 'import-notebook' | 'import-writing' | 'import-audio' | 'import';

export interface Ticket {
  key: string;
  title: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  status: 'open' | 'in_progress' | 'done';
}

export type SourceType = 'jira' | 'confluence' | 'pdf' | 'audio' | 'md' | 'json' | 'csv' | 'docx' | 'txt' | 'm4a' | 'mp4' | 'wav';

export interface Source {
  id: string;
  name: string;
  title: string;
  type: SourceType;
  isActive: boolean;
  meta: string;
  chunks: number;
  date: string;
  daysAgo: number;
  summary: string;
  topics: string[];
  content: string;
  tickets?: Ticket[];
  // Writing specific
  tags?: string[];
  sections?: number;
  words?: number;
  preview?: string;
  // Audio specific
  duration?: string;
  speakers?: number;
  status: string; // 'done' | 'processing' | 'error' | 'pending'
  progress?: number;
  // Metadata fields
  assignee?: string;
  lastUpdated?: string;
  snippet?: string;
  sprint?: string;
  priority?: string;
  reporter?: string;
  labels?: string[];
  highlightedChunks?: Record<number, string>;
}

export interface Citation {
  index: number;
  sourceId: string;
}

export interface Message {
  id: string;
  role: 'user' | 'assistant' | 'ai';
  content: string;
  timestamp?: string;
  citations?: Citation[];
  isGreeting?: boolean;
}

export interface Workspace {
  id: string;
  name: string;
  color: string;
  status: string;
  size: string;
  docCount: number;
  lastActive: string;
}
