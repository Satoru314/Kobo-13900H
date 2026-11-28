import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { call } from './client';
import { keys } from './keys';
import type { AISetting, AIView } from '../types';

export function useAI() {
  return useQuery({ queryKey: keys.ai, queryFn: () => call<AIView>('GET', '/ai') });
}

export type AISettingInput = Pick<AISetting, 'dev_ai' | 'review_ai' | 'separate_review'>;

export function useSaveAISetting() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (setting: AISettingInput) => call<AISetting>('PUT', '/ai/setting', setting),
    onSuccess: (setting) => qc.setQueryData<AIView>(keys.ai, (view) => (view ? { ...view, setting } : view)),
  });
}
