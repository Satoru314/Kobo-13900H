import { createFileRoute } from '@tanstack/react-router';
import { Settings } from '../components/settings/Settings';
import { useAISettings } from '../hooks/useAISettings';

// /settings is the settings page, in the same frame as the board.
function SettingsPage() {
  const s = useAISettings();
  return (
    <main className="isolate min-h-0 flex-[1_1_0] pt-5 pr-[max(16px,2.5vw)] pb-4 pl-[calc(max(16px,2.5vw)+20px)] overflow-auto">
      <Settings s={s} />
    </main>
  );
}

export const Route = createFileRoute('/settings')({
  component: SettingsPage,
});
