import { useState, useEffect, useCallback, useRef } from 'react';
import type { DashboardConfig } from '@/types';

const defaultConfig: DashboardConfig = {
  title: 'AI 信息展示面板',
  description: '系统监控仪表板',
  theme: 'auto',
  layout: {
    columns: 12,
    gap: '1rem',
  },
  modules: [],
};

/**
 * Fetch dashboard config without flashing the whole page.
 * - `loading` is ONLY for the very first load (controls skeleton page).
 * - `refreshing` is for subsequent refreshes (controls the small spinner).
 */
export function useConfig(configUrl: string = '/api/dashboard') {
  const [config, setConfig] = useState<DashboardConfig>(defaultConfig);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const hasLoadedOnceRef = useRef(false);

  const fetchConfig = useCallback(async () => {
    const firstLoad = !hasLoadedOnceRef.current;

    try {
      if (firstLoad) setLoading(true);
      else setRefreshing(true);

      setError(null);

      // cache-bust to avoid any intermediary caching on LAN
      const url = `${configUrl}${configUrl.includes('?') ? '&' : '?'}t=${Date.now()}`;
      const response = await fetch(url, { cache: 'no-store' });

      if (!response.ok) {
        throw new Error(`Failed to load config: ${response.status}`);
      }

      const data = await response.json();
      setConfig({ ...defaultConfig, ...data });
      hasLoadedOnceRef.current = true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
      console.error('Failed to load dashboard config:', err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [configUrl]);

  useEffect(() => {
    fetchConfig();
  }, [fetchConfig]);

  const refreshConfig = useCallback(() => {
    return fetchConfig();
  }, [fetchConfig]);

  return { config, loading, refreshing, error, refreshConfig };
}
