import { useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { keys } from './keys';

// useServerEvents listens to kobo's change notices (GET /api/events) and refetches what
// they touch. Each notice carries only a task id; the data comes from the REST hooks.
export function useServerEvents() {
  const qc = useQueryClient();
  useEffect(() => {
    const source = new EventSource('/api/events');
    // A (re)connect may have missed changes, so everything is fetched again.
    source.onopen = () => qc.invalidateQueries();
    source.onmessage = (m) => {
      const { task_id } = JSON.parse(m.data) as { task_id: number };
      qc.invalidateQueries({ queryKey: keys.tasks });
      qc.invalidateQueries({ queryKey: keys.queueState });
      qc.invalidateQueries({ queryKey: keys.task(task_id) });
    };
    return () => source.close();
  }, [qc]);
}
