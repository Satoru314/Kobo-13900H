import { createFileRoute } from '@tanstack/react-router';

// / is the board with nothing laid over it: the frame above already drew it.
export const Route = createFileRoute('/_board/')({
  component: () => null,
});
