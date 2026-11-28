import { createFileRoute, Outlet, useNavigate } from '@tanstack/react-router';
import { Board } from '../components/board/Board';
import { Composer } from '../components/composer/Composer';
import { useTasks } from '../api/tasks';
import { useBoardLayout } from '../hooks/useBoardLayout';
import { useComposer } from '../hooks/useComposer';

// The board's frame, which the URL does not name: <main> holds the board, the
// composer sits under it, and the outlet holds the detail panel (/tasks/:id)
// laid over the board.
function BoardFrame() {
  const tasks = useTasks().data ?? [];
  const board = useBoardLayout();
  const c = useComposer();
  const navigate = useNavigate();
  return (
    <>
      <main className="isolate min-h-0 flex-[1_1_0] pt-5 pr-[max(16px,2.5vw)] pb-4 pl-[calc(max(16px,2.5vw)+20px)] overflow-clip">
        <Board measure={board.ref} layout={board.layout} tasks={tasks} open={(id) => navigate({ to: '/tasks/$id', params: { id } })} />
      </main>
      <Composer c={c} />
      <Outlet />
    </>
  );
}

export const Route = createFileRoute('/_board')({
  component: BoardFrame,
});
