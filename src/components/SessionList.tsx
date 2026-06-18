import { useSession } from '../store';
import SessionCard from './SessionCard';
import { Inbox, Search } from 'lucide-react';

export default function SessionList() {
  const { filteredSessions, viewMode, searchQuery, filter } = useSession();

  if (filteredSessions.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8">
        <div className="w-16 h-16 rounded-2xl bg-gray-800 flex items-center justify-center mb-4">
          {searchQuery ? <Search size={28} className="text-gray-600" /> : <Inbox size={28} className="text-gray-600" />}
        </div>
        <h3 className="text-sm font-medium text-gray-400 mb-1">
          {searchQuery ? 'No matching sessions' : 'No sessions found'}
        </h3>
        <p className="text-xs text-gray-600 text-center max-w-xs">
          {searchQuery
            ? `No sessions match "${searchQuery}". Try a different search term.`
            : filter === 'favorites'
              ? 'Star your favorite sessions to see them here.'
              : 'Save your first desktop session to get started.'
          }
        </p>
      </div>
    );
  }

  if (viewMode === 'grid') {
    return (
      <div className="flex-1 overflow-y-auto p-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredSessions.map((session) => (
            <SessionCard key={session.id} session={session} isGrid />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto p-6">
      <div className="space-y-2 max-w-4xl">
        {filteredSessions.map((session) => (
          <SessionCard key={session.id} session={session} />
        ))}
      </div>
    </div>
  );
}
