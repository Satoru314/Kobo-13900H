import type { Candidate } from '../api/types';
import { Spinner } from '../shared/Spinner';

const PROBLEMS: Record<NonNullable<Candidate['problem']>, string> = { not_git: 'git ではない', not_github: 'GitHub ではない' };

// ProjectPicker lists the directories under ~/programF above the form: addable ones
// first, then the ones that cannot be added, then the registered ones.
export function ProjectPicker({ candidates, busy, adding, add, close }: {
  candidates: Candidate[];
  busy: boolean;
  adding: string;
  add: (dir: string) => void;
  close: () => void;
}) {
  const sorted = candidates.map((c) => ({ ...c, rank: c.registered ? 2 : c.problem ? 1 : 0 }))
    .sort((a, b) => a.rank - b.rank || a.dir.localeCompare(b.dir, 'en', { sensitivity: 'base' }));
  return (
    <div className="absolute right-0 bottom-[calc(100%+8px)] left-0 flex flex-col overflow-hidden border border-line bg-white shadow-[0_4px_16px_rgba(15,15,15,0.08)]">
      <div className="flex items-center gap-2 border-b border-line px-2.5 py-1.75">
        <span className="font-mono text-[12px] font-semibold text-sub">~/programF/</span>
        <button type="button" onClick={close} className="ml-auto h-6 cursor-pointer border-0 bg-transparent px-2 py-0 text-[12px] font-semibold text-dim hover:bg-hover">閉じる</button>
      </div>
      <ul className="m-0 flex max-h-[min(240px,40dvh)] list-none flex-col overflow-y-auto p-1">
        {sorted.map((c) => {
          const disabled = c.registered || !!c.problem;
          return (
            <li key={c.dir}>
              <button type="button" disabled={disabled || busy} onClick={() => add(c.dir)} className={`flex w-full items-center gap-2 border-0 bg-transparent px-2 py-1.5 text-left hover:bg-hover ${disabled ? 'cursor-default' : 'cursor-pointer'}`}>
                <span className={`font-mono text-[13px] font-medium ${disabled ? 'text-disabled' : 'text-ink'}`}>{c.dir}/</span>
                <span className={`ml-auto text-[11px] font-medium ${c.problem ? 'text-orange' : 'text-faint'}`}>
                  {c.registered ? '登録済み' : c.problem ? PROBLEMS[c.problem] : ''}
                  {adding === c.dir && <Spinner tone="stroke-ink" />}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
