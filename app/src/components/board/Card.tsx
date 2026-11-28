import type { TaskSummary } from '../../types';
import { CHECK_PATH } from '../../lib/icons';
import { CARD } from '../../lib/layout';

const CI_MARKS = {
  pending: { label: 'CI 実行中', fill: 'fill-ci-pending', path: 'M8 4a4 4 0 1 1 0 8 4 4 0 0 1 0-8Z' },
  failure: { label: 'CI 失敗', fill: 'fill-red', path: 'M3.72 3.72a.75.75 0 0 1 1.06 0L8 6.94l3.22-3.22a.749.749 0 0 1 1.275.326.749.749 0 0 1-.215.734L9.06 8l3.22 3.22a.749.749 0 0 1-.326 1.275.749.749 0 0 1-.734-.215L8 9.06l-3.22 3.22a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042L6.94 8 3.72 4.78a.75.75 0 0 1 0-1.06Z' },
  success: { label: 'CI 成功', fill: 'fill-ci-success', path: CHECK_PATH },
};

const PR_PATH = 'M1.5 3.25a2.25 2.25 0 1 1 3 2.122v5.256a2.251 2.251 0 1 1-1.5 0V5.372A2.25 2.25 0 0 1 1.5 3.25Zm5.677-.177L9.573.677A.25.25 0 0 1 10 .854V2.5h1A2.5 2.5 0 0 1 13.5 5v5.628a2.251 2.251 0 1 1-1.5 0V5a1 1 0 0 0-1-1h-1v1.646a.25.25 0 0 1-.427.177L7.177 3.427a.25.25 0 0 1 0-.354ZM3.75 2.5a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Zm0 9.5a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Zm8.25.75a.75.75 0 1 0 1.5 0 .75.75 0 0 0-1.5 0Z';

// edge draws the bottom border; visor marks the task the AI is working on.
export function Card({ task, edge, open, visor }: { task: TaskSummary; edge: boolean; open: (id: number) => void; visor?: boolean }) {
  const ci = task.ci ? CI_MARKS[task.ci] : null;
  return (
    <div className={`relative box-border flex-[0_0_auto] ${edge ? 'border-b border-line' : ''}`} style={{ height: CARD }}>
      <button onClick={() => open(task.id)} className={`flex h-full w-full cursor-pointer flex-col justify-center gap-0.5 border-0 bg-white py-0 pl-3 text-left transition-[background-color] duration-120 ease-[ease] hover:bg-row-hover focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-link ${task.pr_url ? 'pr-15.5' : 'pr-3'}`}>
        <span className="max-w-full overflow-hidden text-[14px] leading-[1.5] font-semibold text-ellipsis whitespace-nowrap text-ink">{task.title}</span>
        <span className="flex gap-2 text-[12px] font-medium text-dim">
          {task.project}
          {task.status === 'unresolved' && <span className="font-semibold text-orange">unresolved</span>}
        </span>
      </button>
      {task.pr_url && (
        <span className="absolute top-1/2 right-2 flex -translate-y-1/2 items-center gap-0.5">
          {ci && (
            <span aria-label={ci.label} title={ci.label} className="flex h-4 w-4 items-center justify-center">
              <svg className={ci.fill} width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d={ci.path} /></svg>
            </span>
          )}
          <a href={task.pr_url} target="_blank" rel="noopener" aria-label="PR を開く" className="flex h-7 w-7 items-center justify-center hover:bg-hover focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-link">
            <svg className="fill-green" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d={PR_PATH} /></svg>
          </a>
        </span>
      )}
      {visor && <div aria-hidden="true" className="pointer-events-none absolute -inset-px border-3 border-visor" />}
    </div>
  );
}
