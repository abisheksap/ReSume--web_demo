export interface ChromeTab {
  id: string;
  title: string;
  url: string;
  favicon?: string;
  pinned?: boolean;
}

export interface ChromeWindow {
  id: string;
  tabs: ChromeTab[];
  isIncognito?: boolean;
}

export interface OpenApp {
  id: string;
  name: string;
  icon: string; // emoji or icon name
  windowTitle?: string;
  filePath?: string;
  category: 'browser' | 'editor' | 'communication' | 'media' | 'productivity' | 'development' | 'system' | 'other';
}

export interface DesktopSession {
  id: string;
  name: string;
  timestamp: number;
  apps: OpenApp[];
  chromeWindows: ChromeWindow[];
  notes?: string;
  tags: string[];
  isFavorite: boolean;
  isAutoSave: boolean;
}

export type ViewMode = 'grid' | 'list';
export type SortBy = 'date' | 'name' | 'apps';
export type FilterCategory = 'all' | 'favorites' | 'auto' | 'manual';
