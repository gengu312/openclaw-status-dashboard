import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import type { StatusModule, ServiceStatus } from '@/types';

const statusConfig: Record<ServiceStatus, { color: string; label: string; pulse: boolean }> = {
  online: { color: 'bg-emerald-500', label: '在线', pulse: true },
  offline: { color: 'bg-red-500', label: '离线', pulse: false },
  warning: { color: 'bg-amber-500', label: '警告', pulse: true },
  maintenance: { color: 'bg-gray-500', label: '维护', pulse: false },
};

function StatusDot({ status }: { status: ServiceStatus }) {
  const config = statusConfig[status];
  
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <div className="relative flex items-center justify-center">
            <div className={`w-2.5 h-2.5 rounded-full ${config.color}`} />
            {config.pulse && (
              <div 
                className={`absolute inset-0 rounded-full ${config.color} opacity-30 animate-ping`}
                style={{ animationDuration: '2s' }}
              />
            )}
          </div>
        </TooltipTrigger>
        <TooltipContent>
          <p>{config.label}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}

export function StatusIndicator({ module }: { module: StatusModule }) {
  const { title, services } = module;

  return (
    <Card className="overflow-hidden">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {services.map((service, index) => (
            <div 
              key={index}
              className="flex items-center gap-3 p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
            >
              <StatusDot status={service.status} />
              
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium truncate">{service.name}</div>
                {service.description && (
                  <div className="text-xs text-muted-foreground truncate">
                    {service.description}
                  </div>
                )}
              </div>
              
              <div className="text-xs px-2 py-1 rounded-full bg-muted">
                {statusConfig[service.status].label}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
