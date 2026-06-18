import { SessionProvider } from './store';
import Sidebar from './components/Sidebar';
import Toolbar from './components/Toolbar';
import TimelineBar from './components/TimelineBar';
import SessionList from './components/SessionList';
import SessionDetail from './components/SessionDetail';
import SaveModal from './components/SaveModal';
import WelcomeBanner from './components/WelcomeBanner';
import { DeleteConfirmModal, RestoreConfirmModal } from './components/ConfirmModals';

function AppContent() {
  return (
    <div className="h-screen w-screen flex overflow-hidden bg-[#0f0f14]">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <Toolbar />
        <TimelineBar />
        <div className="flex-1 flex min-h-0">
          <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
            <WelcomeBanner />
            <SessionList />
          </div>
          <SessionDetail />
        </div>
      </div>

      {/* Modals */}
      <SaveModal />
      <DeleteConfirmModal />
      <RestoreConfirmModal />
    </div>
  );
}

export default function App() {
  return (
    <SessionProvider>
      <AppContent />
    </SessionProvider>
  );
}
