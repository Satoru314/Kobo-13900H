import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { call } from './client';
import { keys } from './keys';
import type { Mode, Task, TaskDetail, TaskEvent, TaskSummary } from '../types';

export function useTasks() {
  return useQuery({ queryKey: keys.tasks, queryFn: () => call<TaskSummary[]>('GET', '/tasks') });
}

export function useTask(id: number) {
  return useQuery({ queryKey: keys.task(id), queryFn: () => call<TaskDetail>('GET', `/tasks/${id}`) });
}

export function useTaskEvents(id: number) {
  return useQuery({ queryKey: keys.taskEvents(id), queryFn: () => call<TaskEvent[]>('GET', `/tasks/${id}/events`) });
}

export interface NewTask {
  project: string;
  title: string;
  description: string;
  mode: Mode;
}

export function useCreateTask() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (task: NewTask) => call<Task>('POST', '/tasks', task),
    onSuccess: () => qc.invalidateQueries({ queryKey: keys.tasks }),
  });
}

export function useRetryTask() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => call<Task>('POST', `/tasks/${id}/retry`),
    onSuccess: (_, id) => Promise.all([
      qc.invalidateQueries({ queryKey: keys.tasks }),
      qc.invalidateQueries({ queryKey: keys.task(id) }),
    ]),
  });
}

export function useCancelTask() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => call<Task>('POST', `/tasks/${id}/cancel`),
    onSuccess: (_, id) => Promise.all([
      qc.invalidateQueries({ queryKey: keys.tasks }),
      qc.invalidateQueries({ queryKey: keys.task(id) }),
    ]),
  });
}
