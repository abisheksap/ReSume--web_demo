import { useSession } from '../store';
import { Search, LayoutGrid, List, ArrowDownAZ, Calendar, Layers, Power, RefreshCcw } from 'lucide-react';

export default function Toolbar() {
  const { viewMode, setViewMode, sortBy, setSortBy, searchQuery, setSearchQuery } = useSession();

  return (
    <div className="bg-gray-900/80 backdrop-blur-xl border-b border-gray-800 px-6 py-3">
      <div className="flex items-center justify-between gap-4">
        {/* Search */}
        <div className="flex-1 max-w-md relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            type="text"
            placeholder="Search sessions, apps, tabs, tags..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-sm text-gray-200 placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/50 transition-colors"
          />
        </div>

        <div className="flex items-center gap-2">
          {/* Sort Options */}
          <div className="flex items-center bg-gray-800 rounded-lg border border-gray-700 p-0.5">
            <button
              onClick={() => setSortBy('date')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${sortBy === 'date' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-gray-200'}`}
              title="Sort by date"
            >
              <Calendar size={13} />
              Date
            </button>
            <button
              onClick={() => setSortBy('name')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${sortBy === 'name' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-gray-200'}`}
              title="Sort by name"
            >
              <ArrowDownAZ size={13} />
              Name
            </button>
            <button
              onClick={() => setSortBy('apps')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${sortBy === 'apps' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-gray-200'}`}
              title="Sort by app count"
            >
              <Layers size={13} />
              Apps
            </button>
          </div>

          {/* View Toggle */}
          <div className="flex items-center bg-gray-800 rounded-lg border border-gray-700 p-0.5">
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded-md transition-colors ${viewMode === 'list' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-gray-200'}`}
              title="List view"
            >
              <List size={16} />
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-md transition-colors ${viewMode === 'grid' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-gray-200'}`}
              title="Grid view"
            >
              <LayoutGrid size={16} />
            </button>
          </div>

          {/* Quick Actions */}
          <div className="flex items-center gap-1 ml-2">
            <button
              className="flex items-center gap-1.5 px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-xs text-gray-400 hover:text-gray-200 hover:border-gray-600 transition-colors"
              title="Simulate auto-save"
            >
              <RefreshCcw size={13} />
              Auto-Save
            </button>
            <button
              className="flex items-center gap-1.5 px-3 py-2 bg-red-900/30 border border-red-800/50 rounded-lg text-xs text-red-400 hover:bg-red-900/50 hover:text-red-300 transition-colors"
              title="Save & Shutdown"
            >
              <Power size={13} />
              Save & Shutdown
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
