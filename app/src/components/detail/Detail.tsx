import type { ReactNode } from 'react';
import type { Status, TaskDetail } from '../../types';
import { MODE_NAMES } from '../../lib/modes';
import { ROUND_RESULTS } from '../../lib/rounds';
import type { FlowLine } from '../../lib/flow';

const STATUS_COLOR: Partial<Record<Status, string>> = { error: 'text-error', unresolved: 'text-orange' };

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-2">
      <h3 className="m-0 border-b border-divider pb-1.5 text-[13px] font-bold text-sub">{title}</h3>
      {children}
    </section>
  );
}

// What the panel shows and does, filled in by the useTaskDetail hook.
export interface TaskDetailModel {
  detail: TaskDetail | undefined;
  devAI: string;
  reviewAI: string;
  flow: FlowLine[];
  error: string;
  busy: boolean;
  retry: () => void;
  cancel: () => void;
}

// Detail is the panel that slides in from the right when a card is opened.
export function Detail({ id, close, d }: { id: number; close: () => void; d: TaskDetailModel }) {
  const detail = d.detail;
  const t = detail?.task;
  return (
    <div className="fixed inset-0 flex justify-end bg-[rgba(15,15,15,0.18)]">
      <button aria-label="閉じる" onClick={close} className="grow cursor-default border-0 bg-transparent" />
      <aside className="box-border flex h-full w-[min(560px,100%)] flex-col gap-4.5 overflow-y-auto bg-white px-7 pt-4.5 pb-10 shadow-[-8px_0_24px_rgba(15,15,15,0.10)]">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[12px] font-semibold text-muted">#{id}</span>
          <button aria-label="閉じる" onClick={close} className="flex h-8 w-8 cursor-pointer items-center justify-center border-0 bg-transparent hover:bg-hover">
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path className="stroke-sub" d="M3 3l8 8M11 3l-8 8" strokeWidth="1.6" strokeLinecap="round" fill="none" /></svg>
          </button>
        </div>
        {d.error && <span className="text-[13px] font-semibold text-red">{d.error}</span>}
        {detail && t && (
          <>
            <h2 className="m-0 text-[24px] leading-[1.4] font-bold text-ink">{t.title}</h2>
            <dl className="m-0 grid grid-cols-[96px_minmax(0,1fr)] gap-y-2.5 border-t border-b border-divider py-3.5 text-[14px]">
              <dt className="text-muted">status</dt>
              <dd className={`m-0 font-mono text-[13px] font-semibold ${STATUS_COLOR[t.status] ?? 'text-ink'}`}>{t.status}</dd>
              <dt className="text-muted">プロジェクト</dt>
              <dd className="m-0 font-medium">{detail.project.dir}</dd>
              <dt className="text-muted">実行</dt>
              <dd className="m-0 font-medium">{MODE_NAMES[t.mode]}</dd>
              <dt className="text-muted">開発AI</dt>
              <dd className="m-0 font-medium">{d.devAI}</dd>
              <dt className="text-muted">レビューAI</dt>
              <dd className="m-0 font-medium">{d.reviewAI}</dd>
              <dt className="text-muted">PR</dt>
              <dd className="m-0 font-medium">
                {detail.pull_request
                  ? <a href={detail.pull_request.url} target="_blank" rel="noopener" className="text-link hover:text-link-hover">#{detail.pull_request.number}</a>
                  : <span className="text-faint">まだありません</span>}
              </dd>
            </dl>
            {(t.status === 'error' || t.status === 'develop') && (
              <div className="flex gap-2">
                {t.status === 'error' && (
                  <button type="button" onClick={d.retry} disabled={d.busy} className="h-8 cursor-pointer border-0 bg-ink px-3.5 py-0 text-[13px] font-semibold text-white hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link">再実行</button>
                )}
                {t.status === 'develop' && (
                  <button type="button" onClick={d.cancel} disabled={d.busy} className="h-8 cursor-pointer border border-line bg-white px-3.5 py-0 text-[13px] font-semibold text-ink hover:bg-hover">取り消し</button>
                )}
              </div>
            )}
            {detail.last_error && (
              <Section title="停止理由">
                <p className="m-0 text-[14px] leading-[1.7] whitespace-pre-line text-text">{detail.last_error}</p>
              </Section>
            )}
            <Section title="内容">
              <p className="m-0 text-[14px] leading-[1.75] whitespace-pre-line text-text">{t.description}</p>
            </Section>
            {detail.review_rounds.length > 0 && (
              <Section title="レビュー">
                {detail.review_rounds.map((r) => (
                  <div key={r.round_no} className="flex gap-2.5 text-[14px] leading-[1.6]">
                    <span className="w-11 shrink-0 font-medium text-muted">{r.round_no}周目</span>
                    <span className={`shrink-0 font-bold ${ROUND_RESULTS[r.result].text}`}>{ROUND_RESULTS[r.result].label}</span>
                    <span className="whitespace-pre-line text-text">{r.comments}</span>
                  </div>
                ))}
              </Section>
            )}
            <Section title="実行フロー">
              <ol className="m-0 flex list-none flex-col p-0">
                {d.flow.map((e) => (
                  <li key={e.id} className="grid grid-cols-[48px_14px_minmax(0,1fr)] gap-2 py-0.75 text-[13px] leading-[1.6]">
                    <span className="text-muted tabular-nums">{e.time}</span>
                    <span className="flex justify-center pt-1.75"><span className={`h-1.5 w-1.5 rounded-full ${e.dot}`} /></span>
                    <span className="text-text">{e.text}</span>
                  </li>
                ))}
              </ol>
            </Section>
          </>
        )}
      </aside>
    </div>
  );
}
