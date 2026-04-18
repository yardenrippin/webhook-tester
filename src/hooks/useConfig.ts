import { useState, useCallback } from 'react';

const STORAGE_KEY = 'wh-tester-config';

export interface Config {
  baseUrl: string;
  secret: string;
}

function loadConfig(): Config {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw) as Config;
  } catch {
    // ignore
  }
  return { baseUrl: 'https://social-trading-server-production.up.railway.app', secret: '' };
}

export function useConfig() {
  const [config, setConfigState] = useState<Config>(loadConfig);

  const saveConfig = useCallback((next: Config) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    setConfigState(next);
  }, []);

  return { config, saveConfig };
}
