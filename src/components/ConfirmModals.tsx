import { useSession } from '../store';
import { Trash2, RotateCcw, AlertTriangle, Monitor } from 'lucide-react';
import { useState } from 'react';

export function DeleteConfirmModal() {
  const { showDeleteConfirm, setShowDeleteConfirm, deleteSession, sessions } = useSession();

  if (!showDeleteConfirm) return null;

  const session = sessions.find(s => s.id === showDeleteConfirm);
  if (!session) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowDeleteConfirm(null)} />
      <div className="relative bg-gray-900 border border-gray-700 rounded-2xl shadow-2xl w-full max-w-sm mx-4 overflow-hidden">
        <div className="p-6 text-center">
          <div className="w-14 h-14 rounded-full bg-red-500/10 flex items-center justify-center mx-auto mb-4">
            <Trash2 size={24} className="text-red-400" />
          </div>
          <h3 className="text-lg font-bold text-white mb-2">Delete Session?</h3>
          <p className="text-sm text-gray-400 mb-1">
            &ldquo;{session.name}&rdquo;
          </p>
          <p className="text-xs text-gray-600">
            This will permanently delete this session snapshot including {session.apps.length} apps and all Chrome tab data.
          </p>
        </div>
        <div className="flex border-t border-gray-800">
          <button
            onClick={() => setShowDeleteConfirm(null)}
            className="flex-1 py-3 text-sm text-gray-400 hover:bg-gray-800 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={() => deleteSession(showDeleteConfirm)}
            className="flex-1 py-3 text-sm text-red-400 hover:bg-red-500/10 border-l border-gray-800 font-medium transition-colors"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export function RestoreConfirmModal() {
  const { showRestoreConfirm, setShowRestoreConfirm, restoreSession, sessions } = useSession();
  const [restoring, setRestoring] = useState(false);
  const [restored, setRestored] = useState(false);

  if (!showRestoreConfirm) return null;

  const session = sessions.find(s => s.id === showRestoreConfirm);
  if (!session) return null;

  const totalTabs = session.chromeWindows.reduce((sum, w) => sum + w.tabs.length, 0);

  const handleRestore = () => {
    setRestoring(true);
    setTimeout(() => {
      restoreSession(showRestoreConfirm);
      setRestoring(false);
      setRestored(true);
      setTimeout(() => {
        setRestored(false);
        setShowRestoreConfirm(null);
      }, 2000);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => !restoring && setShowRestoreConfirm(null)} />
      <div className="relative bg-gray-900 border border-gray-700 rounded-2xl shadow-2xl w-full max-w-md mx-4 overflow-hidden">
        <div className="p-6">
          {restored ? (
            <div className="text-center py-4">
              <div className="w-16 h-16 rounded-full bg-emerald-500/10 flex items-center justify-center mx-auto mb-4">
                <Monitor size={28} className="text-emerald-400" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Session Restored! ✅</h3>
              <p className="text-sm text-gray-400">
                All {session.apps.length} applications and {totalTabs} Chrome tabs have been launched.
              </p>
            </div>
          ) : restoring ? (
            <div className="text-center py-4">
              <div className="w-16 h-16 rounded-full bg-blue-500/10 flex items-center justify-center mx-auto mb-4 animate-pulse">
                <RotateCcw size={28} className="text-blue-400 animate-spin" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Restoring Session...</h3>
              <p className="text-sm text-gray-400 mb-4">
                Opening applications and Chrome tabs
              </p>
              <div className="space-y-2">
                {session.apps.slice(0, 5).map((app, i) => (
                  <div key={app.id} className="flex items-center gap-2 px-3 py-1.5 bg-gray-800/50 rounded-lg animate-pulse" style={{ animationDelay: `${i * 200}ms` }}>
                    <span>{app.icon}</span>
                    <span className="text-xs text-gray-400">{app.name}</span>
                    <span className="ml-auto text-[10px] text-emerald-400">opening...</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <>
              <div className="text-center mb-6">
                <div className="w-14 h-14 rounded-full bg-emerald-500/10 flex items-center justify-center mx-auto mb-4">
                  <RotateCcw size={24} className="text-emerald-400" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Restore Session?</h3>
                <p className="text-sm text-gray-400">
                  This will open all applications and Chrome tabs from this session.
                </p>
              </div>

              <div className="bg-gray-800/50 rounded-xl p-4 mb-4">
                <h4 className="text-xs font-medium text-gray-400 mb-3 uppercase tracking-wider">Session Details</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-400">Session</span>
                    <span className="text-sm text-white font-medium">{session.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-400">Applications</span>
                    <span className="text-sm text-white">{session.apps.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-400">Chrome Tabs</span>
                    <span className="text-sm text-white">{totalTabs}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-400">Chrome Windows</span>
                    <span className="text-sm text-white">{session.chromeWindows.length}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-2 bg-amber-500/5 border border-amber-500/20 rounded-lg p-3 mb-4">
                <AlertTriangle size={14} className="text-amber-400 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-amber-400/80">
                  This will launch all listed applications. Make sure your system has enough resources to handle them.
                </p>
              </div>
            </>
          )}
        </div>

        {!restoring && !restored && (
          <div className="flex border-t border-gray-800">
            <button
              onClick={() => setShowRestoreConfirm(null)}
              className="flex-1 py-3 text-sm text-gray-400 hover:bg-gray-800 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleRestore}
              className="flex-1 py-3 text-sm text-emerald-400 hover:bg-emerald-500/10 border-l border-gray-800 font-medium transition-colors"
            >
              Restore Now
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
