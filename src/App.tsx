import { useEffect, useState, useCallback } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ModuleRenderer } from '@/components/ModuleRenderer';
import { useTheme } from '@/hooks/useTheme';
import { useConfig } from '@/hooks/useConfig';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertCircle } from 'lucide-react';
import { format } from 'date-fns';
import { zhCN } from 'date-fns/locale';
import type { Theme } from '@/types';

function App() {
  const { config, loading, refreshing, error, refreshConfig } = useConfig();
  const { theme, setTheme } = useTheme(config.theme);
  const [lastUpdated, setLastUpdated] = useState<string>('');

  // Auto refresh
  useEffect(() => {
    if (!config.refreshInterval || config.refreshInterval <= 0) return;

    const interval = setInterval(() => {
      refreshConfig();
    }, config.refreshInterval * 1000);

    return () => clearInterval(interval);
  }, [config.refreshInterval, refreshConfig]);

  // Update last updated time
  useEffect(() => {
    // Update time whenever config changes after the initial load.
    if (!loading) {
      setLastUpdated(format(new Date(), 'yyyy-MM-dd HH:mm:ss', { locale: zhCN }));
    }
  }, [loading, config]);

  const handleThemeChange = useCallback((newTheme: Theme) => {
    setTheme(newTheme);
  }, [setTheme]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          <div className="space-y-4">
            <Skeleton className="h-12 w-full" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {[...Array(8)].map((_, i) => (
                <Skeleton key={i} className="h-32" />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Alert variant="destructive" className="max-w-md">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>加载失败</AlertTitle>
          <AlertDescription>
            {error}
            <button 
              onClick={refreshConfig}
              className="block mt-2 text-sm underline hover:no-underline"
            >
              重试
            </button>
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col theme-transition">
      <Header
        title={config.title}
        description={config.description}
        theme={theme}
        onThemeChange={handleThemeChange}
        onRefresh={refreshConfig}
        loading={refreshing}
      />

      <main className="flex-1 container mx-auto px-4 py-6">
        <div 
          className="grid grid-cols-12 gap-4"
          style={{ gap: config.layout.gap }}
        >
          {config.modules.map((module, index) => (
            <ModuleRenderer 
              key={module.id} 
              module={module} 
              index={index}
            />
          ))}
        </div>
      </main>

      <Footer lastUpdated={lastUpdated} />
    </div>
  );
}

export default App;
