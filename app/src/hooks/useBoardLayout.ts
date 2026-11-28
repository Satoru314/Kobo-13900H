import { useEffect, useMemo, useRef, useState } from 'react';
import { boardLayout } from '../lib/layout';

// useBoardLayout measures the element ref is put on and lays the board out to fill it.
// The layout is null until the first measurement.
export function useBoardLayout() {
  const ref = useRef<HTMLDivElement>(null);
  const [space, setSpace] = useState<{ width: number; height: number } | null>(null);
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setSpace({ width: entry.contentRect.width, height: entry.contentRect.height }));
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, []);
  const layout = useMemo(() => (space ? boardLayout(space.width, space.height) : null), [space]);
  return { ref, layout };
}
