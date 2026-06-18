import { format, formatDistanceToNow } from 'date-fns';
import { DesktopSession } from '../types';
import { useSession } from '../store';
import {
  Star, Trash2, RotateCcw, Clock, Globe, AppWindow,
  Tag, FileText, Zap
} from 'lucide-react';

interface Props {
  session: DesktopSession;
  isGrid?: boolean;
}

export default function SessionCard({ session, isGrid = false }: Props) {
  const {
    selectedSession, setSelectedSession, toggleFavorite,
    setShowDeleteConfirm, setShowRestoreConfirm
  } = useSession();

  const isSelected = selectedSession?.id === session.id;
  const totalTabs = session.chromeWindows.reduce((sum, w) => sum + w.tabs.length, 0);

  if (isGrid) {
    return (
      <div
        onClick={() => setSelectedSession(session)}
        className={`group cursor-pointer rounded-xl border transition-all duration-200 hover:shadow-lg hover:shadow-blue-500/5 ${
          isSelected
            ? 'bg-blue-600/10 border-blue-500/50 shadow-lg shadow-blue-500/10'
            : 'bg-gray-800/50 border-gray-700/50 hover:border-gray-600'
        }`}
      >
        <div className="p-4">
          {/* Header */}
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                {session.isAutoSave && (
                  <Zap size={12} className="text-amber-400 flex-shrink-0" />
                )}
                <h3 className="text-sm font-semibold text-white truncate">{session.name}</h3>
              </div>
              <div className="flex items-center gap-1 text-[11px] text-gray-500">
                <Clock size={10} />
                <span>{formatDistanceToNow(session.timestamp, { addSuffix: true })}</span>
              </div>
            </div>
            <button
              onClick={(e) => { e.stopPropagation(); toggleFavorite(session.id); }}
              className={`p-1 rounded transition-colors ${session.isFavorite ? 'text-amber-400' : 'text-gray-600 opacity-0 group-hover:opacity-100'} hover:text-amber-400`}
            >
              <Star size={14} fill={session.isFavorite ? 'currentColor' : 'none'} />
            </button>
          </div>

          {/* App Icons */}
          <div className="flex flex-wrap gap-1.5 mb-3">
            {session.apps.slice(0, 6).map((app) => (
              <div key={app.id} className="w-8 h-8 rounded-lg bg-gray-700/50 flex items-center justify-center text-sm" title={app.name}>
                {app.icon}
              </div>
            ))}
            {session.apps.length > 6 && (
              <div className="w-8 h-8 rounded-lg bg-gray-700/30 flex items-center justify-center text-[10px] text-gray-400 font-medium">
                +{session.apps.length - 6}
              </div>
            )}
          </div>

          {/* Stats Row */}
          <div className="flex items-center gap-3 mb-3">
            <div className="flex items-center gap-1 text-xs text-gray-400">
              <AppWindow size={11} />
              <span>{session.apps.length} apps</span>
            </div>
            <div className="flex items-center gap-1 text-xs text-gray-400">
              <Globe size={11} />
              <span>{totalTabs} tabs</span>
            </div>
            {session.notes && (
              <FileText size={11} className="text-gray-500" />
            )}
          </div>

          {/* Tags */}
          {session.tags.length > 0 && (
            <div className="flex flex-wrap gap-1 mb-3">
              {session.tags.slice(0, 3).map((tag) => (
                <span key={tag} className="inline-flex items-center gap-0.5 px-2 py-0.5 bg-gray-700/50 rounded-full text-[10px] text-gray-400">
                  <Tag size={8} /> {tag}
                </span>
              ))}
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center gap-1 pt-2 border-t border-gray-700/50 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={(e) => { e.stopPropagation(); setShowRestoreConfirm(session.id); }}
              className="flex-1 flex items-center justify-center gap-1 py-1.5 rounded-md bg-emerald-600/20 text-emerald-400 text-xs hover:bg-emerald-600/30 transition-colors"
            >
              <RotateCcw size={11} /> Restore
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); setShowDeleteConfirm(session.id); }}
              className="p-1.5 rounded-md hover:bg-red-600/20 text-gray-500 hover:text-red-400 transition-colors"
            >
              <Trash2 size={13} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // List View
  return (
    <div
      onClick={() => setSelectedSession(session)}
      className={`group cursor-pointer rounded-xl border transition-all duration-200 hover:shadow-lg hover:shadow-blue-500/5 ${
        isSelected
          ? 'bg-blue-600/10 border-blue-500/50 shadow-lg shadow-blue-500/10'
          : 'bg-gray-800/30 border-gray-700/30 hover:border-gray-600 hover:bg-gray-800/50'
      }`}
    >
      <div className="flex items-center gap-4 px-4 py-3">
        {/* Favorite */}
        <button
          onClick={(e) => { e.stopPropagation(); toggleFavorite(session.id); }}
          className={`p-1 rounded transition-colors flex-shrink-0 ${session.isFavorite ? 'text-amber-400' : 'text-gray-600 hover:text-amber-400'}`}
        >
          <Star size={16} fill={session.isFavorite ? 'currentColor' : 'none'} />
        </button>

        {/* App Icons Preview */}
        <div className="flex -space-x-1 flex-shrink-0">
          {session.apps.slice(0, 4).map((app) => (
            <div key={app.id} className="w-7 h-7 rounded-lg bg-gray-700 flex items-center justify-center text-sm border-2 border-gray-900 relative" title={app.name}>
              {app.icon}
            </div>
          ))}
          {session.apps.length > 4 && (
            <div className="w-7 h-7 rounded-lg bg-gray-700/50 flex items-center justify-center text-[10px] text-gray-400 border-2 border-gray-900">
              +{session.apps.length - 4}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            {session.isAutoSave && <Zap size={12} className="text-amber-400 flex-shrink-0" />}
            <h3 className="text-sm font-semibold text-white truncate">{session.name}</h3>
          </div>
          <div className="flex items-center gap-3 mt-0.5">
            <span className="text-xs text-gray-500">{format(session.timestamp, 'MMM d, yyyy • h:mm a')}</span>
            {session.tags.slice(0, 2).map((tag) => (
              <span key={tag} className="inline-flex items-center gap-0.5 px-1.5 py-0.5 bg-gray-700/50 rounded text-[10px] text-gray-400">
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="flex items-center gap-4 flex-shrink-0">
          <div className="text-center">
            <div className="text-sm font-bold text-white">{session.apps.length}</div>
            <div className="text-[10px] text-gray-500">Apps</div>
          </div>
          <div className="text-center">
            <div className="text-sm font-bold text-purple-400">{totalTabs}</div>
            <div className="text-[10px] text-gray-500">Tabs</div>
          </div>
          <div className="text-center">
            <div className="text-sm font-bold text-blue-400">{session.chromeWindows.length}</div>
            <div className="text-[10px] text-gray-500">Windows</div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
          <button
            onClick={(e) => { e.stopPropagation(); setShowRestoreConfirm(session.id); }}
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-600/20 text-emerald-400 text-xs hover:bg-emerald-600/30 transition-colors"
          >
            <RotateCcw size={12} /> Restore
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); setShowDeleteConfirm(session.id); }}
            className="p-1.5 rounded-lg hover:bg-red-600/20 text-gray-500 hover:text-red-400 transition-colors"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
