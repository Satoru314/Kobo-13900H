import { useAI, useSaveAISetting } from '../api/ai';
import type { AISetting } from '../api/types';

// useAISettings is the settings screen: the catalog, the current choice, and the
// three changes it allows. Each change is saved at once.
export function useAISettings() {
  const ai = useAI();
  const save = useSaveAISetting();
  const view = ai.data;
  const setting = view?.setting;
  const send = (next: AISetting) => save.mutate({ dev_ai: next.dev_ai, review_ai: next.review_ai, separate_review: next.separate_review });
  return {
    models: view?.models ?? [],
    setting,
    dev: view?.models.find((m) => m.id === setting?.dev_ai),
    review: view?.models.find((m) => m.id === setting?.review_ai) ?? view?.models.find((m) => m.id === setting?.dev_ai),
    saving: save.isPending,
    error: (save.error ?? ai.error)?.message ?? '',
    changeDev: (id: string) => setting && send({ ...setting, dev_ai: id, review_ai: setting.review_ai || id }),
    changeReview: (id: string) => setting && send({ ...setting, review_ai: id }),
    toggleSplit: () => {
      if (!setting) return;
      const on = !setting.separate_review;
      send({ ...setting, separate_review: on, review_ai: on && !setting.review_ai ? setting.dev_ai : setting.review_ai });
    },
  };
}
