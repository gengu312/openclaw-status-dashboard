import { useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
// import { format } from 'date-fns';
// import { zhCN } from 'date-fns/locale';
import type { LogListModule, LogEntry } from '@/types';

const levelStyles: Record<string, { badge: string; icon: string }> = {
  INFO: { badge: 'log-info', icon: 'ℹ️' },
  WARN: { badge: 'log-warn', icon: '⚠️' },
  ERROR: { badge: 'log-error', icon: '❌' },
  DEBUG: { badge: 'log-debug', icon: '🐛' },
};

function LogItem({ log, showSource }: { log: LogEntry; showSource: boolean }) {
  const levelStyle = levelStyles[log.level] || levelStyles.INFO;
  
  return (
    <div className="flex items-start gap-3 py-2 px-2 rounded-md hover:bg-muted/50 transition-colors">
      <Badge variant="outline" className={`${levelStyle.badge} text-xs font-mono shrink-0`}>
        {log.level}
      </Badge>
      
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
          <span className="font-mono">{log.timestamp}</span>
          {showSource && log.source && (
            <span className="text-muted-foreground/70">[{log.source}]</span>
          )}
        </div>
        <p className="text-sm break-words">{log.message}</p>
      </div>
    </div>
  );
}

export function LogList({ module }: { module: LogListModule }) {
  const { title, logs, maxHeight = '300px', autoScroll = true, showSource = true } = module;
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (autoScroll && scrollRef.current) {
      const scrollElement = scrollRef.current;
      scrollElement.scrollTop = scrollElement.scrollHeight;
    }
  }, [logs, autoScroll]);

  return (
    <Card className="overflow-hidden">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold flex items-center justify-between">
          {title}
          <Badge variant="secondary" className="text-xs">
            {logs.length} 条
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="pr-4" style={{ height: maxHeight }}>
          <div ref={scrollRef} className="space-y-1">
            {logs.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground text-sm">
                暂无日志
              </div>
            ) : (
              logs.map((log, index) => (
                <LogItem 
                  key={`${log.timestamp}-${index}`} 
                  log={log} 
                  showSource={showSource} 
                />
              ))
            )}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
