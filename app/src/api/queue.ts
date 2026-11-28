import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { call } from './client';
import { keys } from './keys';

export interface QueueState {
  paused: boolean;
}

export function useQueueState() {
  return useQuery({ queryKey: keys.queueState, queryFn: () => call<QueueState>('GET', '/queue/state') });
}

// useSetPaused pauses or resumes the queue; kobo answers with the new state.
export function useSetPaused() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (paused: boolean) => call<QueueState>('POST', paused ? '/queue/pause' : '/queue/resume'),
    onSuccess: (state) => qc.setQueryData(keys.queueState, state),
  });
}
