import { useSetPaused, useQueueState } from '../api/queue';
import { useTasks } from '../api/tasks';

// useQueueControl is the header's view of kobo: whether the queue is paused, a way
// to flip it, and the error of the last thing that failed to load or send.
export function useQueueControl() {
  const tasks = useTasks();
  const state = useQueueState();
  const setPaused = useSetPaused();
  const paused = state.data?.paused;
  return {
    paused,
    busy: setPaused.isPending,
    toggle: () => setPaused.mutate(!paused),
    error: (setPaused.error ?? state.error ?? tasks.error)?.message ?? '',
  };
}
