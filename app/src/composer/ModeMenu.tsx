import { useState } from 'react';
import type { Mode } from '../api/types';
import { CHECK_PATH } from '../shared/icons';
import { MODE_NAMES } from '../shared/modes';

// ModeMenu chooses how soon the task runs. schedule is the dev AI's off-peak
// window, shown next to 夜間.
export function ModeMenu({ mode, choose, schedule }: { mode: Mode; choose: (m: Mode) => void; schedule: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative ml-auto">
      <button type="button" aria-label="実行の優先度" aria-expanded={open} onClick={() => setOpen(!open)} className="flex h-8 cursor-pointer items-center gap-1 border-0 bg-transparent py-0 pr-1.5 pl-2.5 text-[13px] font-semibold text-sub hover:bg-hover">
        {MODE_NAMES[mode]}
        <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path className="stroke-sub" d="M3 4.5L6 7.5l3-3" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" fill="none" /></svg>
      </button>
      {open && (
        <ul role="menu" className="absolute right-0 bottom-[calc(100%+6px)] m-0 w-max min-w-[168px] list-none border border-line bg-white p-1 shadow-[0_4px_16px_rgba(15,15,15,0.08)]">
          {(Object.keys(MODE_NAMES) as Mode[]).map((m) => (
            <li key={m}>
              <button type="button" role="menuitemradio" aria-checked={m === mode} onClick={() => { choose(m); setOpen(false); }} className="flex w-full cursor-pointer items-center gap-2 border-0 bg-transparent px-2 py-1.75 text-left text-[13px] font-semibold whitespace-nowrap text-ink hover:bg-hover">
                {MODE_NAMES[m]}
                {m === 'off_peak' && schedule && <span className="ml-2 text-[11px] font-medium whitespace-nowrap text-faint">{schedule}</span>}
                <span className="ml-auto flex w-3.5 justify-center">
                  {m === mode && <svg className="fill-ink" width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path d={CHECK_PATH} /></svg>}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
