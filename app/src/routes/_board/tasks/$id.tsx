import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { Detail } from '../../../components/detail/Detail';
import { useTaskDetail } from '../../../hooks/useTaskDetail';

// /tasks/:id lays the detail panel over the board. The id is a task number, so
// it is parsed here and the panel receives it already numeric.
function TaskDetailPage() {
  const { id } = Route.useParams();
  const navigate = useNavigate();
  const close = () => navigate({ to: '/' });
  const d = useTaskDetail(id, close);
  return <Detail id={id} close={close} d={d} />;
}

export const Route = createFileRoute('/_board/tasks/$id')({
  parseParams: ({ id }) => ({ id: Number(id) }),
  stringifyParams: ({ id }) => ({ id: String(id) }),
  component: TaskDetailPage,
});
