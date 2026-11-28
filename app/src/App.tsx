import { useState } from 'react';
import { useServerEvents } from './api/events';
import { Board } from './board/Board';
import { Composer } from './composer/Composer';
import { Detail } from './detail/Detail';
import { Header } from './header/Header';
import { Settings } from './settings/Settings';

// App switches between the board and the settings, and opens a task's detail.
export function App() {
  useServerEvents();
  const [view, setView] = useState<'board' | 'settings'>('board');
  const [selected, setSelected] = useState<number | null>(null);
  const settings = view === 'settings';
  return (
    <div className="box-border flex h-dvh flex-col overflow-hidden bg-page font-sans text-text">
      <Header settings={settings} toggleSettings={() => setView(settings ? 'board' : 'settings')} />
      <main className={`isolate min-h-0 flex-[1_1_0] pt-5 pr-[max(16px,2.5vw)] pb-4 pl-[calc(max(16px,2.5vw)+20px)] ${settings ? 'overflow-auto' : 'overflow-clip'}`}>
        {settings ? <Settings /> : <Board open={setSelected} />}
      </main>
      {!settings && <Composer />}
      {selected !== null && <Detail id={selected} close={() => setSelected(null)} />}
    </div>
  );
}
