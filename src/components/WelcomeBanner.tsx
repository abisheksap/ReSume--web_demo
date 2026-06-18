import { useState } from 'react';
import { useSession } from '../store';
import { X, Monitor, Globe2, Save, RotateCcw, Zap, Power } from 'lucide-react';

export default function WelcomeBanner() {
  const [dismissed, setDismissed] = useState(() => {
    return localStorage.getItem('sessionsnap_welcome_dismissed') === 'true';
  });
  const { setShowSaveModal } = useSession();

  if (dismissed) return null;

  const handleDismiss = () => {
    setDismissed(true);
    localStorage.setItem('sessionsnap_welcome_dismissed', 'true');
  };

  return (
    <div className="mx-6 mt-6 mb-2 bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-blue-600/10 border border-blue-500/20 rounded-2xl p-5 relative overflow-hidden animate-fadeIn">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-purple-500/5 rounded-full translate-y-1/2 -translate-x-1/2" />

      <button
        onClick={handleDismiss}
        className="absolute top-3 right-3 p-1 rounded-lg hover:bg-gray-800 text-gray-500 hover:text-gray-300 transition-colors z-10"
      >
        <X size={14} />
      </button>

      <div className="relative">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
            <Monitor size={18} className="text-white" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white">Welcome to SessionSnap</h2>
            <p className="text-xs text-gray-400">Your Desktop Session Manager for Windows</p>
          </div>
        </div>

        <p className="text-sm text-gray-400 mb-4 max-w-2xl">
          Save snapshots of everything open on your desktop — all running applications, every Chrome tab, and window positions.
          Restore any session with one click when you boot back up.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
          <div className="flex items-center gap-2 bg-gray-800/30 rounded-lg p-2.5">
            <Save size={16} className="text-blue-400 flex-shrink-0" />
            <div>
              <div className="text-xs font-medium text-white">Save Sessions</div>
              <div className="text-[10px] text-gray-500">Before shutdown</div>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-gray-800/30 rounded-lg p-2.5">
            <Globe2 size={16} className="text-emerald-400 flex-shrink-0" />
            <div>
              <div className="text-xs font-medium text-white">Chrome Tabs</div>
              <div className="text-[10px] text-gray-500">All windows & tabs</div>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-gray-800/30 rounded-lg p-2.5">
            <RotateCcw size={16} className="text-purple-400 flex-shrink-0" />
            <div>
              <div className="text-xs font-medium text-white">Restore</div>
              <div className="text-[10px] text-gray-500">One-click restore</div>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-gray-800/30 rounded-lg p-2.5">
            <Zap size={16} className="text-amber-400 flex-shrink-0" />
            <div>
              <div className="text-xs font-medium text-white">Auto-Save</div>
              <div className="text-[10px] text-gray-500">Scheduled saves</div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => { setShowSaveModal(true); handleDismiss(); }}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white rounded-lg text-sm font-medium transition-all"
          >
            <Save size={14} />
            Save Your First Session
          </button>
          <button
            onClick={handleDismiss}
            className="flex items-center gap-2 px-4 py-2 text-sm text-gray-400 hover:text-gray-200 transition-colors"
          >
            <Power size={14} />
            Explore Demo Data
          </button>
        </div>
      </div>
    </div>
  );
}
