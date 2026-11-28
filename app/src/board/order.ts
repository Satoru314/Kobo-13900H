import type { Mode, Status, TaskSummary } from '../api/types';

// The boxes of the board, by column. A box lists its statuses in take order: the
// running one first, then the waiting ones.
export const COLUMNS: { name: string; statuses: Status[] }[][] = [
  [{ name: 'develop', statuses: ['developing', 'develop'] }, { name: 'fix', statuses: ['fixing', 'fix'] }],
  [{ name: 'ci', statuses: ['ci'] }, { name: 'review', statuses: ['reviewing', 'review'] }],
  [{ name: 'done', statuses: ['done', 'unresolved'] }, { name: 'error', statuses: ['error'] }],
];

const MODE_RANK: Record<Mode, number> = { priority: 0, immediate: 1, off_peak: 2 };

const time = (t: string | null) => (t ? Date.parse(t) : 0);

// order lists the tasks in one status: waiting ones in the order the queue takes
// them, finished ones newest first.
export function order(tasks: TaskSummary[], status: Status): TaskSummary[] {
  const of = tasks.filter((t) => t.status === status);
  if (status === 'develop') {
    return of.sort((a, b) => MODE_RANK[a.mode] - MODE_RANK[b.mode] || time(a.enqueued_at) - time(b.enqueued_at) || a.id - b.id);
  }
  if (status === 'review' || status === 'fix') return of.sort((a, b) => time(a.enqueued_at) - time(b.enqueued_at) || a.id - b.id);
  if (status === 'ci') return of.sort((a, b) => a.id - b.id);
  return of.sort((a, b) => time(b.updated_at) - time(a.updated_at));
}
