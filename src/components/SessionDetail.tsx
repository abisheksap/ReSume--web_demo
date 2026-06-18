import { useState } from 'react';
import { format, formatDistanceToNow } from 'date-fns';
import { useSession } from '../store';
import {
  X, Star, RotateCcw, Trash2, Globe, AppWindow,
  ExternalLink, Pin, Clock, Tag, FileText,
  ChevronDown, ChevronRight, Edit3, Check, Zap, Copy
} from 'lucide-react';

export default function SessionDetail() {
  const {
    selectedSession, setSelectedSession, toggleFavorite,
    updateSessionName, updateSessionNotes,
    setShowDeleteConfirm, setShowRestoreConfirm
  } = useSession();

  const [editingName, setEditingName] = useState(false);
  const [nameValue, setNameValue] = useState('');
  const [expandedWindows, setExpandedWindows] = useState<Record<string, boolean>>({});
  const [activeTab, setActiveTab] = useState<'apps' | 'tabs' | 'notes'>('apps');
  const [notesValue, setNotesValue] = useState('');
  const [editingNotes, setEditingNotes] = useState(false);
  const [showRestoreSuccess, setShowRestoreSuccess] = useState(false);

  if (!selectedSession) {
    return (
      <div className="w-96 bg-gray-900 border-l border-gray-800 flex flex-col items-center justify-center p-8 flex-shrink-0">
        <div className="w-16 h-16 rounded-2xl bg-gray-800 flex items-center justify-center mb-4">
          <AppWindow size={28} className="text-gray-600" />
        </div>
        <h3 className="text-sm font-medium text-gray-400 mb-1">No Session Selected</h3>
        <p className="text-xs text-gray-600 text-center">Click on a session to view its details, apps, and Chrome tabs</p>
      </div>
    );
  }

  const session = selectedSession;
  const totalTabs = session.chromeWindows.reduce((sum, w) => sum + w.tabs.length, 0);

  const toggleWindow = (id: string) => {
    setExpandedWindows(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSaveName = () => {
    if (nameValue.trim()) {
      updateSessionName(session.id, nameValue.trim());
    }
    setEditingName(false);
  };

  const handleSaveNotes = () => {
    updateSessionNotes(session.id, notesValue);
    setEditingNotes(false);
  };

  const handleRestore = () => {
    setShowRestoreConfirm(session.id);
    setShowRestoreSuccess(true);
    setTimeout(() => setShowRestoreSuccess(false), 3000);
  };

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      browser: 'bg-blue-500/20 text-blue-400',
      editor: 'bg-green-500/20 text-green-400',
      communication: 'bg-purple-500/20 text-purple-400',
      media: 'bg-pink-500/20 text-pink-400',
      productivity: 'bg-amber-500/20 text-amber-400',
      development: 'bg-cyan-500/20 text-cyan-400',
      system: 'bg-gray-500/20 text-gray-400',
      other: 'bg-gray-500/20 text-gray-400',
    };
    return colors[category] || colors.other;
  };

  return (
    <div className="w-96 bg-gray-900 border-l border-gray-800 flex flex-col flex-shrink-0 overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-gray-800">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            {session.isAutoSave && (
              <span className="flex items-center gap-1 px-2 py-0.5 bg-amber-500/10 border border-amber-500/30 rounded-full text-[10px] text-amber-400">
                <Zap size={9} /> Auto-saved
              </span>
            )}
          </div>
          <button
            onClick={() => setSelectedSession(null)}
            className="p-1 rounded-lg hover:bg-gray-800 text-gray-500 hover:text-gray-300 transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        {/* Session Name */}
        <div className="mb-2">
          {editingName ? (
            <div className="flex items-center gap-2">
              <input
                autoFocus
                value={nameValue}
                onChange={(e) => setNameValue(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSaveName()}
                className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-3 py-1.5 text-sm text-white focus:outline-none focus:border-blue-500"
              />
              <button onClick={handleSaveName} className="p-1.5 rounded-lg bg-blue-600 text-white">
                <Check size={14} />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2 group">
              <h2 className="text-lg font-bold text-white">{session.name}</h2>
              <button
                onClick={() => { setEditingName(true); setNameValue(session.name); }}
                className="p-1 rounded opacity-0 group-hover:opacity-100 hover:bg-gray-800 text-gray-500 transition-all"
              >
                <Edit3 size={12} />
              </button>
            </div>
          )}
        </div>

        {/* Timestamp */}
        <div className="flex items-center gap-2 text-xs text-gray-500 mb-3">
          <Clock size={12} />
          <span>{format(session.timestamp, 'EEEE, MMM d, yyyy • h:mm:ss a')}</span>
        </div>
        <div className="text-[11px] text-gray-600">{formatDistanceToNow(session.timestamp, { addSuffix: true })}</div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-2 mt-3">
          <div className="bg-gray-800/50 rounded-lg p-2 text-center">
            <div className="text-base font-bold text-white">{session.apps.length}</div>
            <div className="text-[10px] text-gray-500">Applications</div>
          </div>
          <div className="bg-gray-800/50 rounded-lg p-2 text-center">
            <div className="text-base font-bold text-purple-400">{totalTabs}</div>
            <div className="text-[10px] text-gray-500">Chrome Tabs</div>
          </div>
          <div className="bg-gray-800/50 rounded-lg p-2 text-center">
            <div className="text-base font-bold text-blue-400">{session.chromeWindows.length}</div>
            <div className="text-[10px] text-gray-500">Windows</div>
          </div>
        </div>

        {/* Tags */}
        {session.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-3">
            {session.tags.map((tag) => (
              <span key={tag} className="inline-flex items-center gap-1 px-2.5 py-1 bg-gray-800 rounded-full text-xs text-gray-400 border border-gray-700">
                <Tag size={10} /> {tag}
              </span>
            ))}
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex items-center gap-2 mt-4">
          <button
            onClick={handleRestore}
            className="flex-1 flex items-center justify-center gap-2 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-sm font-medium transition-colors"
          >
            <RotateCcw size={14} />
            {showRestoreSuccess ? 'Restoring...' : 'Restore Session'}
          </button>
          <button
            onClick={() => toggleFavorite(session.id)}
            className={`p-2 rounded-lg border transition-colors ${session.isFavorite ? 'bg-amber-500/10 border-amber-500/30 text-amber-400' : 'bg-gray-800 border-gray-700 text-gray-500 hover:text-amber-400'}`}
          >
            <Star size={16} fill={session.isFavorite ? 'currentColor' : 'none'} />
          </button>
          <button
            onClick={() => setShowDeleteConfirm(session.id)}
            className="p-2 rounded-lg bg-gray-800 border border-gray-700 text-gray-500 hover:text-red-400 hover:border-red-500/30 transition-colors"
          >
            <Trash2 size={16} />
          </button>
        </div>

        {showRestoreSuccess && (
          <div className="mt-2 p-2 bg-emerald-500/10 border border-emerald-500/30 rounded-lg text-xs text-emerald-400 text-center">
            ✅ Session restore initiated! Opening {session.apps.length} apps and {totalTabs} Chrome tabs...
          </div>
        )}
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-800">
        {(['apps', 'tabs', 'notes'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-2.5 text-xs font-medium capitalize transition-colors ${
              activeTab === tab
                ? 'text-blue-400 border-b-2 border-blue-400'
                : 'text-gray-500 hover:text-gray-300'
            }`}
          >
            {tab === 'apps' ? `Apps (${session.apps.length})` : tab === 'tabs' ? `Tabs (${totalTabs})` : 'Notes'}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="flex-1 overflow-y-auto">
        {activeTab === 'apps' && (
          <div className="p-3 space-y-1.5">
            {session.apps.map((app) => (
              <div key={app.id} className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-gray-800/50 transition-colors group">
                <div className="w-9 h-9 rounded-lg bg-gray-800 flex items-center justify-center text-lg flex-shrink-0">
                  {app.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-white">{app.name}</span>
                    <span className={`px-1.5 py-0.5 rounded text-[9px] font-medium ${getCategoryColor(app.category)}`}>
                      {app.category}
                    </span>
                  </div>
                  {app.windowTitle && (
                    <p className="text-[11px] text-gray-500 truncate">{app.windowTitle}</p>
                  )}
                  {app.filePath && (
                    <p className="text-[10px] text-gray-600 truncate font-mono">{app.filePath}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'tabs' && (
          <div className="p-3 space-y-2">
            {session.chromeWindows.map((window, idx) => (
              <div key={window.id} className="border border-gray-800 rounded-lg overflow-hidden">
                <button
                  onClick={() => toggleWindow(window.id)}
                  className="w-full flex items-center gap-2 px-3 py-2.5 bg-gray-800/50 hover:bg-gray-800 transition-colors"
                >
                  {expandedWindows[window.id] !== false ? (
                    <ChevronDown size={14} className="text-gray-500" />
                  ) : (
                    <ChevronRight size={14} className="text-gray-500" />
                  )}
                  <Globe size={14} className="text-blue-400" />
                  <span className="text-xs font-medium text-gray-300">Chrome Window {idx + 1}</span>
                  <span className="ml-auto text-[10px] text-gray-500 bg-gray-700/50 px-2 py-0.5 rounded-full">
                    {window.tabs.length} tabs
                  </span>
                </button>

                {expandedWindows[window.id] !== false && (
                  <div className="divide-y divide-gray-800/50">
                    {window.tabs.map((tab) => (
                      <div key={tab.id} className="flex items-center gap-2.5 px-3 py-2 hover:bg-gray-800/30 transition-colors group">
                        {tab.pinned && <Pin size={10} className="text-blue-400 flex-shrink-0" />}
                        <div className="w-4 h-4 rounded bg-gray-700 flex items-center justify-center flex-shrink-0">
                          <Globe size={10} className="text-gray-500" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs text-gray-300 truncate">{tab.title}</p>
                          <p className="text-[10px] text-gray-600 truncate">{tab.url}</p>
                        </div>
                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button className="p-1 rounded hover:bg-gray-700 text-gray-500 hover:text-gray-300" title="Copy URL">
                            <Copy size={10} />
                          </button>
                          <button className="p-1 rounded hover:bg-gray-700 text-gray-500 hover:text-gray-300" title="Open URL">
                            <ExternalLink size={10} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {activeTab === 'notes' && (
          <div className="p-4">
            {editingNotes ? (
              <div className="space-y-2">
                <textarea
                  autoFocus
                  value={notesValue}
                  onChange={(e) => setNotesValue(e.target.value)}
                  placeholder="Add notes about this session..."
                  className="w-full h-40 bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-300 placeholder-gray-600 focus:outline-none focus:border-blue-500 resize-none"
                />
                <div className="flex gap-2">
                  <button onClick={handleSaveNotes} className="px-3 py-1.5 bg-blue-600 text-white rounded-lg text-xs">Save</button>
                  <button onClick={() => setEditingNotes(false)} className="px-3 py-1.5 bg-gray-800 text-gray-400 rounded-lg text-xs">Cancel</button>
                </div>
              </div>
            ) : (
              <div>
                {session.notes ? (
                  <div className="bg-gray-800/50 rounded-lg p-3 mb-3">
                    <div className="flex items-center gap-2 mb-2">
                      <FileText size={12} className="text-gray-500" />
                      <span className="text-xs text-gray-500 font-medium">Session Notes</span>
                    </div>
                    <p className="text-sm text-gray-300 whitespace-pre-wrap">{session.notes}</p>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <FileText size={24} className="text-gray-700 mx-auto mb-2" />
                    <p className="text-xs text-gray-600">No notes for this session</p>
                  </div>
                )}
                <button
                  onClick={() => { setEditingNotes(true); setNotesValue(session.notes || ''); }}
                  className="w-full py-2 bg-gray-800 border border-gray-700 rounded-lg text-xs text-gray-400 hover:text-gray-200 hover:border-gray-600 transition-colors"
                >
                  <Edit3 size={12} className="inline mr-1" />
                  {session.notes ? 'Edit Notes' : 'Add Notes'}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
