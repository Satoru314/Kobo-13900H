import { GEAR_PATH } from '../lib/icons';
import { Spinner } from './Spinner';

const PRIMARY = 'border-0 bg-ink text-white hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link';
const GHOST = 'border border-line bg-white text-ink hover:bg-hover';

// The header's view of kobo (filled in by the useQueueControl hook): whether
// the queue is paused, a way to flip it, and the last load-or-send error.
export interface QueueControl {
  paused: boolean | undefined;
  busy: boolean;
  toggle: () => void;
  error: string;
}

export function Header({ settings, toggleSettings, queue }: { settings: boolean; toggleSettings: () => void; queue: QueueControl }) {
  const { paused, busy, toggle, error } = queue;
  const back = settings ? 'ボードに戻る' : '設定';
  return (
    <header className="flex shrink-0 items-center gap-4 border-b border-divider bg-page px-[max(16px,2.5vw)] pt-4.5 pb-3.5">
      <div className="flex flex-col leading-none">
        <span className="font-inter text-[24px] font-extrabold tracking-[-0.02em] text-ink">Kobo</span>
        <span className="mt-0.75 font-inter text-[10px] font-bold tracking-[0.1em] text-muted">13900H</span>
      </div>
      {error && <span className="text-[13px] font-semibold text-red">{error}</span>}
      <div className="ml-auto flex items-center gap-2.5">
        {paused !== undefined && (
          <>
            {paused && <span className="text-[13px] font-bold text-red">停止中</span>}
            <button type="button" disabled={busy} onClick={toggle} className={`flex h-8 cursor-pointer items-center gap-1.5 px-3.5 py-0 text-[13px] font-semibold ${paused ? PRIMARY : GHOST}`}>
              {busy && <Spinner tone={paused ? 'stroke-white' : 'stroke-ink'} />}
              {paused ? '再開' : 'AI を一時停止'}
            </button>
          </>
        )}
        <button type="button" aria-label={back} title={back} onClick={toggleSettings} className="flex h-8 w-8 cursor-pointer items-center justify-center border border-line bg-white p-0 hover:bg-hover">
          {settings
            ? <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path className="stroke-ink" d="M10 3L5 8l5 5" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" fill="none" /></svg>
            : <svg className="fill-ink" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d={GEAR_PATH} /></svg>}
        </button>
      </div>
    </header>
  );
}
