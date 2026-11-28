import { useState, useEffect } from 'react';

export function usePersistedState<T>(key: string, initialValue: T): [T, React.Dispatch<React.SetStateAction<T>>] {
  const [state, setState] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw !== null) return JSON.parse(raw) as T;
    } catch {
      // ignore corrupted storage
    }
    return initialValue;
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch {
      // ignore quota errors
    }
  }, [key, state]);

  return [state, setState];
}

export function getTodayKey(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function exportAllTanuData(): string {
  const dump: Record<string, unknown> = {};
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (k && k.startsWith('tanuhealth_')) {
      try {
        dump[k] = JSON.parse(localStorage.getItem(k) || 'null');
      } catch {
        dump[k] = localStorage.getItem(k);
      }
    }
  }
  return JSON.stringify(dump, null, 2);
}

export function importAllTanuData(jsonStr: string): boolean {
  try {
    const parsed = JSON.parse(jsonStr) as Record<string, unknown>;
    Object.entries(parsed).forEach(([k, v]) => {
      if (k.startsWith('tanuhealth_')) {
        localStorage.setItem(k, JSON.stringify(v));
      }
    });
    return true;
  } catch {
    return false;
  }
}
