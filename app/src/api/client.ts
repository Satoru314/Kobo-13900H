// call sends one request to kobo's REST API (path is under /api) and returns the
// JSON body, or throws the error kobo sent back. A response that is not JSON
// (kobo answers every API path with JSON) is reported by its status alone.
export async function call<T>(method: string, path: string, body?: unknown): Promise<T> {
  const res = await fetch(`/api${path}`, {
    method,
    headers: body === undefined ? undefined : { 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const failure = `${method} /api${path}: ${res.status}`;
  if (!res.headers.get('Content-Type')?.startsWith('application/json')) throw new Error(failure);
  const data = await res.json();
  if (!res.ok) throw new Error(data.error ?? failure);
  return data as T;
}
