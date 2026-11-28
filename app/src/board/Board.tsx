import { useTasks } from '../api/tasks';
import { Column } from './Column';
import { COLUMNS, order } from './order';
import { useBoardLayout } from './useBoardLayout';

// Board fills the space it is given with the six boxes and the arrows between them.
export function Board({ open }: { open: (id: number) => void }) {
  const tasks = useTasks().data ?? [];
  const { ref, layout } = useBoardLayout();
  return (
    <div ref={ref} className="h-full">
      {layout && (
        <div className="relative flex items-start" style={{ width: layout.width }}>
          {COLUMNS.map((boxes, i) => (
            <div key={i} className="contents">
              {i > 0 && <div style={{ flex: `0 0 ${layout.gutter}px` }} />}
              <div className="flex min-w-0 flex-col" style={{ flex: `0 0 ${layout.col}px`, gap: layout.gap }}>
                {boxes.map((box) => <Column key={box.name} name={box.name} layout={layout} tasks={box.statuses.flatMap((s) => order(tasks, s))} open={open} />)}
              </div>
            </div>
          ))}
          <svg className="pointer-events-none absolute top-0 left-0 fill-arrow" aria-hidden="true" width={layout.width} height={layout.height} viewBox={`0 0 ${layout.width} ${layout.height}`}>
            {layout.arrows.map((d) => <path key={d} d={d} />)}
          </svg>
        </div>
      )}
    </div>
  );
}
