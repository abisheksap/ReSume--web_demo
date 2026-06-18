import { useSession } from '../store';
import {
  Monitor, Star, Clock, Save, LayoutGrid,
  BarChart3, ChevronLeft, ChevronRight, Plus
} from 'lucide-react';
import { FilterCategory } from '../types';

const navItems: { label: string; filter: FilterCategory; icon: React.ReactNode; }[] = [
  { label: 'All Sessions', filter: 'all', icon: <Monitor size={18} /> },
  { label: 'Favorites', filter: 'favorites', icon: <Star size={18} /> },
  { label: 'Auto-Saved', filter: 'auto', icon: <Clock size={18} /> },
  { label: 'Manual Saves', filter: 'manual', icon: <Save size={18} /> },
];

export default function Sidebar() {
  const { filter, setFilter, sidebarOpen, setSidebarOpen, stats, setShowSaveModal } = useSession();

  return (
    <aside className={`${sidebarOpen ? 'w-64' : 'w-16'} bg-gray-900 border-r border-gray-800 flex flex-col transition-all duration-300 flex-shrink-0`}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-800">
        {sidebarOpen && (
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <Monitor size={16} className="text-white" />
            </div>
            <div>
              <h1 className="text-sm font-bold text-white leading-none">SessionSnap</h1>
              <span className="text-[10px] text-gray-500">Desktop Manager</span>
            </div>
          </div>
        )}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-1.5 rounded-lg hover:bg-gray-800 text-gray-400 hover:text-white transition-colors"
        >
          {sidebarOpen ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
        </button>
      </div>

      {/* Save Button */}
      <div className="p-3">
        <button
          onClick={() => setShowSaveModal(true)}
          className={`w-full flex items-center ${sidebarOpen ? 'justify-start gap-2 px-4' : 'justify-center'} py-2.5 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white rounded-lg font-medium text-sm transition-all`}
        >
          <Plus size={16} />
          {sidebarOpen && 'Save Current Session'}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-2 space-y-1">
        {navItems.map((item) => (
          <button
            key={item.filter}
            onClick={() => setFilter(item.filter)}
            className={`w-full flex items-center ${sidebarOpen ? 'justify-start gap-3 px-3' : 'justify-center'} py-2.5 rounded-lg text-sm transition-all ${
              filter === item.filter
                ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30'
                : 'text-gray-400 hover:bg-gray-800 hover:text-gray-200'
            }`}
          >
            {item.icon}
            {sidebarOpen && <span>{item.label}</span>}
          </button>
        ))}
      </nav>

      {/* Stats */}
      {sidebarOpen && (
        <div className="p-4 border-t border-gray-800">
          <div className="flex items-center gap-2 mb-3 text-gray-400">
            <BarChart3 size={14} />
            <span className="text-xs font-medium uppercase tracking-wider">Statistics</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="bg-gray-800/50 rounded-lg p-2.5 text-center">
              <div className="text-lg font-bold text-white">{stats.totalSessions}</div>
              <div className="text-[10px] text-gray-500 uppercase">Sessions</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-2.5 text-center">
              <div className="text-lg font-bold text-emerald-400">{stats.totalApps}</div>
              <div className="text-[10px] text-gray-500 uppercase">Apps</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-2.5 text-center">
              <div className="text-lg font-bold text-purple-400">{stats.totalTabs}</div>
              <div className="text-[10px] text-gray-500 uppercase">Tabs</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-2.5 text-center">
              <div className="text-lg font-bold text-amber-400">{stats.favorites}</div>
              <div className="text-[10px] text-gray-500 uppercase">Favorites</div>
            </div>
          </div>
          <div className="mt-3 flex items-center gap-1.5">
            <LayoutGrid size={12} className="text-gray-600" />
            <span className="text-[10px] text-gray-600">Windows Desktop Session Manager</span>
          </div>
        </div>
      )}
    </aside>
  );
}
