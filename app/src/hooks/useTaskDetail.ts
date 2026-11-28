import { useCancelTask, useRetryTask, useTask, useTaskEvents } from '../api/tasks';
import type { TaskDetail } from '../types';
import { flow } from '../lib/flow';

function aiText(detail: TaskDetail | undefined, role: 'dev' | 'review'): string {
  const s = detail?.sessions?.find((x) => x.role === role);
  if (!s) return '開始前';
  return `${s.ai_label || s.ai}${s.model ? ` / ${s.model}` : ''}`;
}

// useTaskDetail is the detail panel of one task: what it shows, and retry and
// cancel, which close the panel once they succeed.
export function useTaskDetail(id: number, close: () => void) {
  const detail = useTask(id);
  const events = useTaskEvents(id);
  const retry = useRetryTask();
  const cancel = useCancelTask();
  return {
    detail: detail.data,
    devAI: aiText(detail.data, 'dev'),
    reviewAI: aiText(detail.data, 'review'),
    flow: flow(events.data ?? []),
    error: (retry.error ?? cancel.error ?? detail.error ?? events.error)?.message ?? '',
    busy: retry.isPending || cancel.isPending,
    retry: () => retry.mutate(id, { onSuccess: close }),
    cancel: () => cancel.mutate(id, { onSuccess: close }),
  };
}
