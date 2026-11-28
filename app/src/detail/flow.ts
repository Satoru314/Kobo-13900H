import type { Status, TaskEvent } from '../api/types';
import { ROUND_RESULTS } from './rounds';

const STATUS_TEXT: Partial<Record<Status, string>> = {
  developing: '開発を開始', reviewing: 'レビューを開始', fixing: '修正を開始', done: 'done', unresolved: 'unresolved', cancelled: '取り消し',
};

export interface FlowLine {
  id: number;
  time: string;
  text: string;
  dot: 'bg-red' | 'bg-dot';
}

// flow turns the events into the lines of 実行フロー. Events that only repeat another line are left out.
export function flow(events: TaskEvent[]): FlowLine[] {
  const today = new Date().toDateString();
  const out: FlowLine[] = [];
  for (const e of events) {
    const p = e.payload ?? {};
    let text = '';
    let dot: FlowLine['dot'] = 'bg-dot';
    switch (e.type) {
      case 'task_created': text = 'タスク発行'; break;
      case 'status_changed': {
        const to = p.to as Status;
        if (to === 'finished') text = `終了（${String(p.reason ?? '')}）`;
        else if (to === 'error') { text = 'error'; dot = 'bg-red'; }
        else text = STATUS_TEXT[to] ?? '';
        break;
      }
      case 'pr_created': text = `PR #${p.number} を作成`; break;
      case 'ci_result':
        if (p.state === 'success') text = 'CI 成功';
        if (p.state === 'failure') { text = 'CI 失敗'; dot = 'bg-red'; }
        break;
      case 'review_result': {
        const r = ROUND_RESULTS[p.result as keyof typeof ROUND_RESULTS];
        text = `${p.round_no}周目：${r.label}`;
        if (p.result === 'ci_failed') dot = 'bg-red';
        break;
      }
      case 'system_error': text = `システムエラー：${String(p.message ?? '')}`; dot = 'bg-red'; break;
      case 'blocked': text = 'AI が「進められない」と報告'; dot = 'bg-red'; break;
      case 'retried': text = '再実行'; break;
    }
    if (!text) continue;
    const d = new Date(e.created_at);
    const hm = d.toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit' });
    out.push({ id: e.id, time: d.toDateString() === today ? hm : `${d.getMonth() + 1}/${d.getDate()}`, text, dot });
  }
  return out;
}
