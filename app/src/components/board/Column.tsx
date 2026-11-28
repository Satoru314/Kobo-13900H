import type { Status, TaskSummary } from '../../types';
import { Card } from './Card';
import { CARD, HDR, type BoardLayout } from '../../lib/layout';

// A running task sits on top of its box with a visor and this label beside it.
const VISOR: Partial<Record<Status, string>> = { developing: '開発中', fixing: '修正中', reviewing: 'レビュー' };

export function Column({ name, layout, tasks, open }: { name: string; layout: BoardLayout; tasks: TaskSummary[]; open: (id: number) => void }) {
  // the last card draws its bottom edge unless the box is full and its own border closes it
  const full = 2 + HDR + tasks.length * CARD >= layout.boxH;
  const edge = (i: number) => !(i === tasks.length - 1 && full);
  const visor = tasks.length > 0 ? VISOR[tasks[0].status] : undefined;
  const rest = visor ? tasks.slice(1) : tasks;
  return (
    <section className="relative box-border flex flex-col border border-line bg-white" style={{ height: layout.boxH }}>
      <div className="box-border flex flex-[0_0_auto] items-center gap-2 border-b border-line px-3" style={{ height: HDR }}>
        <span className="text-[16px] font-semibold text-ink">{name}</span>
        <span className="text-[14px] font-medium text-faint">{tasks.length}</span>
      </div>
      {visor && (
        <>
          <Card task={tasks[0]} edge={edge(0)} open={open} visor />
          <span className="absolute right-[calc(100%+6px)] z-1 -translate-y-1/2 bg-page text-[12px] leading-none font-bold tracking-[0.06em] whitespace-nowrap text-blue [writing-mode:vertical-rl]" style={{ top: layout.labelTop }}>{visor}</span>
        </>
      )}
      <div className="flex min-h-0 flex-[1_1_0] flex-col overflow-y-auto [scrollbar-width:none]">
        {rest.map((t, i) => <Card key={t.id} task={t} edge={edge(i + (visor ? 1 : 0))} open={open} />)}
      </div>
    </section>
  );
}
