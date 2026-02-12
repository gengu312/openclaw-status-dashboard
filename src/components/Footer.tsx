import { Cpu, Heart } from 'lucide-react';

interface FooterProps {
  lastUpdated?: string;
}

export function Footer({ lastUpdated }: FooterProps) {
  return (
    <footer className="border-t border-border bg-card/50 mt-8">
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Cpu className="h-4 w-4" />
            <span>AI 信息展示面板</span>
          </div>
          
          {lastUpdated && (
            <div className="text-xs">
              最后更新: {lastUpdated}
            </div>
          )}
          
          <div className="flex items-center gap-1">
            <span>使用</span>
            <Heart className="h-3 w-3 text-red-500 fill-red-500" />
            <span>构建</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
