import type { ReviewRound } from '../api/types';

export const ROUND_RESULTS: Record<ReviewRound['result'], { label: string; text: string }> = {
  approved: { label: '承認', text: 'text-green' },
  changes_requested: { label: '指摘あり', text: 'text-ink' },
  ci_failed: { label: 'CI 失敗', text: 'text-red' },
};
