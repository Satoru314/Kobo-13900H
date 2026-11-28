import type { Mode } from '../api/types';

// The project and mode last chosen in this browser, so the next task starts with them.
// Storage can be unavailable (private windows); it is a convenience only.

export function storedProject(): string {
  try {
    return localStorage.getItem('kobo.project') ?? '';
  } catch {
    return '';
  }
}

export function storedMode(): Mode {
  let m: string | null = null;
  try {
    m = localStorage.getItem('kobo.mode');
  } catch {
    // unavailable storage leaves the default
  }
  return m === 'priority' || m === 'immediate' || m === 'off_peak' ? m : 'immediate';
}

export function store(key: 'kobo.project' | 'kobo.mode', value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // unavailable storage keeps nothing
  }
}
