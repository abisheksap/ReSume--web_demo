import { useSession } from '../store';
import { format } from 'date-fns';

export default function TimelineBar() {
  const { filteredSessions, selectedSession, setSelectedSession } = useSession();

  if (filteredSessions.length === 0) return null;

  // Group sessions by day
  const groups: Record<string, typeof filteredSessions> = {};
  filteredSessions.forEach(s => {
    const day = format(s.timestamp, 'yyyy-MM-dd');
    if (!groups[day]) groups[day] = [];
    groups[day].push(s);
  });

  const days = Object.keys(groups).sort().reverse();

  return (
    <div className="bg-gray-900/80 backdrop-blur-xl border-b border-gray-800 px-6 py-2">
      <div className="flex items-center gap-1 overflow-x-auto scrollbar-thin">
        <span className="text-[10px] text-gray-600 mr-2 flex-shrink-0 uppercase tracking-wider font-medium">Timeline</span>
        {days.map((day) => (
          <div key={day} className="flex items-center gap-1 flex-shrink-0">
            <span className="text-[10px] text-gray-600 mx-1">{format(new Date(day), 'MMM d')}</span>
            {groups[day].map((session) => (
              <button
                key={session.id}
                onClick={() => setSelectedSession(session)}
                className={`w-3 h-3 rounded-full transition-all hover:scale-150 ${
                  selectedSession?.id === session.id
                    ? 'bg-blue-500 ring-2 ring-blue-500/30'
                    : session.isFavorite
                      ? 'bg-amber-400'
                      : session.isAutoSave
                        ? 'bg-emerald-500/70'
                        : 'bg-gray-600 hover:bg-gray-400'
                }`}
                title={`${session.name} - ${format(session.timestamp, 'h:mm a')}`}
              />
            ))}
          </div>
        ))}
        <div className="flex items-center gap-3 ml-auto flex-shrink-0 pl-4">
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-amber-400" />
            <span className="text-[9px] text-gray-600">Favorite</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-emerald-500" />
            <span className="text-[9px] text-gray-600">Auto</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-gray-600" />
            <span className="text-[9px] text-gray-600">Manual</span>
          </div>
        </div>
      </div>
    </div>
  );
}
