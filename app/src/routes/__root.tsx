import { createRootRoute, Outlet, useNavigate, useRouterState } from '@tanstack/react-router';
import { Header } from '../components/Header';
import { useServerEvents } from '../api/events';
import { useQueueControl } from '../hooks/useQueueControl';

// The frame every page shares: the whole-screen div, the header, and kobo's
// change notices. The page itself comes from the outlet, by URL.
function Root() {
  useServerEvents();
  const queue = useQueueControl();
  const settings = useRouterState({ select: (s) => s.location.pathname === '/settings' });
  const navigate = useNavigate();
  return (
    <div className="box-border flex h-dvh flex-col overflow-hidden bg-page font-sans text-text">
      <Header settings={settings} toggleSettings={() => navigate({ to: settings ? '/' : '/settings' })} queue={queue} />
      <Outlet />
    </div>
  );
}

export const Route = createRootRoute({ component: Root });
