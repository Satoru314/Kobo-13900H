// The keys the query cache holds server data under. Hooks read with them and
// events.ts refetches with them, so both always name the same data.
export const keys = {
  tasks: ['tasks'] as const,
  // A task's events sit under its key, so refetching the task refetches them too.
  task: (id: number) => ['task', id] as const,
  taskEvents: (id: number) => ['task', id, 'events'] as const,
  queueState: ['queue', 'state'] as const,
  projects: ['projects'] as const,
  candidates: ['projects', 'candidates'] as const,
  ai: ['ai'] as const,
};
