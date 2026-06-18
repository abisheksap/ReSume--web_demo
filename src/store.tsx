import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { DesktopSession, FilterCategory, SortBy, ViewMode } from './types';
import { generateMockSessions, createNewSession } from './mockData';

interface SessionStore {
  sessions: DesktopSession[];
  selectedSession: DesktopSession | null;
  viewMode: ViewMode;
  sortBy: SortBy;
  filter: FilterCategory;
  searchQuery: string;
  sidebarOpen: boolean;
  showSaveModal: boolean;
  showDeleteConfirm: string | null;
  showRestoreConfirm: string | null;
  setSelectedSession: (session: DesktopSession | null) => void;
  setViewMode: (mode: ViewMode) => void;
  setSortBy: (sort: SortBy) => void;
  setFilter: (filter: FilterCategory) => void;
  setSearchQuery: (query: string) => void;
  setSidebarOpen: (open: boolean) => void;
  setShowSaveModal: (show: boolean) => void;
  setShowDeleteConfirm: (id: string | null) => void;
  setShowRestoreConfirm: (id: string | null) => void;
  saveSession: (name: string, notes?: string, tags?: string[]) => void;
  deleteSession: (id: string) => void;
  toggleFavorite: (id: string) => void;
  restoreSession: (id: string) => void;
  updateSessionName: (id: string, name: string) => void;
  updateSessionTags: (id: string, tags: string[]) => void;
  updateSessionNotes: (id: string, notes: string) => void;
  filteredSessions: DesktopSession[];
  stats: {
    totalSessions: number;
    totalApps: number;
    totalTabs: number;
    favorites: number;
  };
}

const SessionContext = createContext<SessionStore | null>(null);

const STORAGE_KEY = 'sessionsnap_sessions';

export function SessionProvider({ children }: { children: React.ReactNode }) {
  const [sessions, setSessions] = useState<DesktopSession[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch { /* ignore */ }
    return generateMockSessions();
  });

  const [selectedSession, setSelectedSession] = useState<DesktopSession | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [sortBy, setSortBy] = useState<SortBy>('date');
  const [filter, setFilter] = useState<FilterCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null);
  const [showRestoreConfirm, setShowRestoreConfirm] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions));
  }, [sessions]);

  const saveSession = useCallback((name: string, notes?: string, tags?: string[]) => {
    const session = createNewSession(name);
    if (notes) session.notes = notes;
    if (tags) session.tags = tags;
    setSessions(prev => [session, ...prev]);
  }, []);

  const deleteSession = useCallback((id: string) => {
    setSessions(prev => prev.filter(s => s.id !== id));
    setSelectedSession(prev => prev?.id === id ? null : prev);
    setShowDeleteConfirm(null);
  }, []);

  const toggleFavorite = useCallback((id: string) => {
    setSessions(prev => prev.map(s => s.id === id ? { ...s, isFavorite: !s.isFavorite } : s));
    setSelectedSession(prev => prev?.id === id ? { ...prev, isFavorite: !prev.isFavorite } : prev);
  }, []);

  const restoreSession = useCallback((_id: string) => {
    setShowRestoreConfirm(null);
    // In a real app, this would launch apps and open Chrome tabs
    // For demo, we show a success state
  }, []);

  const updateSessionName = useCallback((id: string, name: string) => {
    setSessions(prev => prev.map(s => s.id === id ? { ...s, name } : s));
    setSelectedSession(prev => prev?.id === id ? { ...prev, name } : prev);
  }, []);

  const updateSessionTags = useCallback((id: string, tags: string[]) => {
    setSessions(prev => prev.map(s => s.id === id ? { ...s, tags } : s));
    setSelectedSession(prev => prev?.id === id ? { ...prev, tags } : prev);
  }, []);

  const updateSessionNotes = useCallback((id: string, notes: string) => {
    setSessions(prev => prev.map(s => s.id === id ? { ...s, notes } : s));
    setSelectedSession(prev => prev?.id === id ? { ...prev, notes } : prev);
  }, []);

  const filteredSessions = React.useMemo(() => {
    let result = [...sessions];

    // Filter
    switch (filter) {
      case 'favorites':
        result = result.filter(s => s.isFavorite);
        break;
      case 'auto':
        result = result.filter(s => s.isAutoSave);
        break;
      case 'manual':
        result = result.filter(s => !s.isAutoSave);
        break;
    }

    // Search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(s =>
        s.name.toLowerCase().includes(q) ||
        s.apps.some(a => a.name.toLowerCase().includes(q)) ||
        s.chromeWindows.some(w => w.tabs.some(t => t.title.toLowerCase().includes(q) || t.url.toLowerCase().includes(q))) ||
        s.tags.some(t => t.toLowerCase().includes(q))
      );
    }

    // Sort
    switch (sortBy) {
      case 'date':
        result.sort((a, b) => b.timestamp - a.timestamp);
        break;
      case 'name':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'apps':
        result.sort((a, b) => (b.apps.length + b.chromeWindows.reduce((sum, w) => sum + w.tabs.length, 0)) - (a.apps.length + a.chromeWindows.reduce((sum, w) => sum + w.tabs.length, 0)));
        break;
    }

    return result;
  }, [sessions, filter, searchQuery, sortBy]);

  const stats = React.useMemo(() => ({
    totalSessions: sessions.length,
    totalApps: sessions.reduce((sum, s) => sum + s.apps.length, 0),
    totalTabs: sessions.reduce((sum, s) => sum + s.chromeWindows.reduce((wsum, w) => wsum + w.tabs.length, 0), 0),
    favorites: sessions.filter(s => s.isFavorite).length,
  }), [sessions]);

  return (
    <SessionContext.Provider value={{
      sessions, selectedSession, viewMode, sortBy, filter, searchQuery, sidebarOpen,
      showSaveModal, showDeleteConfirm, showRestoreConfirm,
      setSelectedSession, setViewMode, setSortBy, setFilter, setSearchQuery, setSidebarOpen,
      setShowSaveModal, setShowDeleteConfirm, setShowRestoreConfirm,
      saveSession, deleteSession, toggleFavorite, restoreSession,
      updateSessionName, updateSessionTags, updateSessionNotes,
      filteredSessions, stats,
    }}>
      {children}
    </SessionContext.Provider>
  );
}

export function useSession() {
  const ctx = useContext(SessionContext);
  if (!ctx) throw new Error('useSession must be used within SessionProvider');
  return ctx;
}
