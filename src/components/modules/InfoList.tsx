import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Copy, Check, Server, Cpu, HardDrive, MemoryStick, Network, Clock, Database, Code, Globe, Shield, Zap, Settings } from 'lucide-react';
import type { InfoListModule } from '@/types';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  server: Server,
  cpu: Cpu,
  hardDrive: HardDrive,
  memory: MemoryStick,
  network: Network,
  clock: Clock,
  database: Database,
  code: Code,
  globe: Globe,
  shield: Shield,
  zap: Zap,
  settings: Settings,
  linux: Code,
};

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
      onClick={handleCopy}
    >
      {copied ? (
        <Check className="h-3 w-3 text-emerald-500" />
      ) : (
        <Copy className="h-3 w-3" />
      )}
    </Button>
  );
}

export function InfoList({ module }: { module: InfoListModule }) {
  const { title, items } = module;

  return (
    <Card className="overflow-hidden">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {items.map((item, index) => {
            const IconComponent = item.icon ? iconMap[item.icon] || Server : null;
            
            return (
              <div 
                key={index} 
                className="group flex items-center justify-between py-2 px-3 rounded-md hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  {IconComponent && (
                    <IconComponent className="h-4 w-4 text-muted-foreground" />
                  )}
                  <span className="text-sm text-muted-foreground">{item.label}</span>
                </div>
                
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium">{item.value}</span>
                  {item.copyable && <CopyButton text={item.value} />}
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
