import type { FormEvent } from 'react';
import type { Candidate, Mode, Project } from '../../types';
import { Spinner } from '../Spinner';
import { ModeMenu } from './ModeMenu';
import { ProjectPicker } from './ProjectPicker';

const FIELD = 'border-0 bg-transparent p-0 focus:outline-none placeholder:text-disabled';

// The form's data and actions, filled in by the useComposer hook: what is typed,
// the chosen project and mode, the project picker, and sending.
export interface ComposerModel {
  projects: Project[];
  project: string;
  chooseProject: (dir: string) => void;
  mode: Mode;
  chooseMode: (mode: Mode) => void;
  schedule: string;
  title: string;
  setTitle: (title: string) => void;
  description: string;
  setDescription: (description: string) => void;
  candidates: Candidate[] | undefined;
  openPicker: () => void;
  closePicker: () => void;
  addProject: (dir: string) => void;
  adding: string;
  busy: boolean;
  submit: (event: FormEvent) => void;
  error: string;
}

// Composer is the form under the board that issues a task.
export function Composer({ c }: { c: ComposerModel }) {
  return (
    <div className="box-border flex shrink-0 justify-center px-4 pt-0 pb-5">
      <div className="relative w-[min(760px,100%)]">
        {c.candidates && <ProjectPicker candidates={c.candidates} busy={c.busy} adding={c.adding} add={c.addProject} close={c.closePicker} />}
        <form onSubmit={c.submit} className="flex flex-col gap-1 border border-line bg-white pt-3 pr-3 pb-2.5 pl-4 shadow-[0_4px_16px_rgba(15,15,15,0.06)]">
          <input aria-label="タイトル" placeholder="タイトル" value={c.title} onChange={(e) => c.setTitle(e.target.value)} className={`h-7 text-[15px] font-semibold text-ink ${FIELD}`} />
          <div aria-hidden="true" className="mt-1 -mr-3 mb-1.5 -ml-4 h-px bg-divider" />
          <textarea aria-label="内容" placeholder="内容" rows={2} value={c.description} onChange={(e) => c.setDescription(e.target.value)} className={`resize-none text-[14px] leading-[1.6] text-text ${FIELD}`} />
          {c.error && <span className="text-[12px] font-semibold text-red">{c.error}</span>}
          <div className="mt-0.5 flex items-center gap-1.5">
            <select aria-label="プロジェクト" value={c.project} onChange={(e) => (e.target.value ? c.chooseProject(e.target.value) : c.openPicker())} className="-ml-1.5 h-8 cursor-pointer border-0 bg-transparent px-1.5 py-0 text-[13px] font-semibold text-sub hover:bg-hover">
              {c.projects.map((p) => <option key={p.id} value={p.dir}>{p.dir}</option>)}
              <option value="">追加…</option>
            </select>
            <ModeMenu mode={c.mode} choose={c.chooseMode} schedule={c.schedule} />
            <button type="submit" aria-label="発行" disabled={c.busy} className="flex h-8.5 w-8.5 cursor-pointer items-center justify-center border-0 bg-ink hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link">
              {c.busy && !c.adding
                ? <Spinner tone="stroke-white" />
                : <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path className="stroke-white" d="M8 13V3M3.5 7.5L8 3l4.5 4.5" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" /></svg>}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
