import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { call } from './client';
import { keys } from './keys';
import type { Candidate, Project } from '../types';

export function useProjects() {
  return useQuery({ queryKey: keys.projects, queryFn: () => call<Project[]>('GET', '/projects') });
}

// useCandidates lists the directories under ~/programF, only while enabled.
export function useCandidates(enabled: boolean) {
  return useQuery({ queryKey: keys.candidates, queryFn: () => call<Candidate[]>('GET', '/projects/candidates'), enabled });
}

export function useAddProject() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (dir: string) => call<Project>('POST', '/projects', { dir }),
    // The candidates key sits under the projects key, so both are refetched.
    // Waiting for it keeps the mutation pending until the new project is listed.
    onSuccess: () => qc.invalidateQueries({ queryKey: keys.projects }),
  });
}
