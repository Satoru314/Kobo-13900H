import { Spinner } from '../shared/Spinner';
import { useQueueControl } from './useQueueControl';

const PRIMARY = 'border-0 bg-ink text-white hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link';
const GHOST = 'border border-line bg-white text-ink hover:bg-hover';

export function Header({ settings, toggleSettings }: { settings: boolean; toggleSettings: () => void }) {
  const { paused, busy, toggle, error } = useQueueControl();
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
            : <svg className="stroke-ink" width="15" height="15" viewBox="0 0 16 16" aria-hidden="true" fill="none" strokeWidth="1.4"><circle cx="8" cy="8" r="2.4" /><path d="M8 1.5v1.6M8 12.9v1.6M1.5 8h1.6M12.9 8h1.6M3.4 3.4l1.1 1.1M11.5 11.5l1.1 1.1M12.6 3.4l-1.1 1.1M4.5 11.5l-1.1 1.1" strokeLinecap="round" /></svg>}
        </button>
      </div>
    </header>
  );
}
