import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ChevronDown, ChevronUp, Calendar } from 'lucide-react';
// import { format } from 'date-fns';
// import { zhCN } from 'date-fns/locale';
import type { TextModule } from '@/types';

export function TextCard({ module }: { module: TextModule }) {
  const { title, content, timestamp, tags, markdown = false } = module;
  const [expanded, setExpanded] = useState(false);
  
  const shouldTruncate = content.length > 200;
  const displayContent = shouldTruncate && !expanded 
    ? content.slice(0, 200) + '...' 
    : content;

  const renderContent = () => {
    if (markdown) {
      // Simple markdown-like rendering
      const lines = displayContent.split('\n');
      return lines.map((line, i) => {
        // Header
        if (line.startsWith('# ')) {
          return <h1 key={i} className="text-xl font-bold mb-2">{line.slice(2)}</h1>;
        }
        if (line.startsWith('## ')) {
          return <h2 key={i} className="text-lg font-semibold mb-2">{line.slice(3)}</h2>;
        }
        if (line.startsWith('### ')) {
          return <h3 key={i} className="text-base font-medium mb-1">{line.slice(4)}</h3>;
        }
        // Code block
        if (line.startsWith('```')) {
          return null; // Handle code blocks separately
        }
        if (line.startsWith('`') && line.endsWith('`')) {
          return (
            <code key={i} className="px-1.5 py-0.5 bg-muted rounded text-sm font-mono">
              {line.slice(1, -1)}
            </code>
          );
        }
        // List
        if (line.startsWith('- ') || line.startsWith('* ')) {
          return <li key={i} className="ml-4">{line.slice(2)}</li>;
        }
        // Empty line
        if (line.trim() === '') {
          return <div key={i} className="h-2" />;
        }
        // Quote
        if (line.startsWith('> ')) {
          return (
            <blockquote key={i} className="border-l-2 border-primary pl-3 italic text-muted-foreground">
              {line.slice(2)}
            </blockquote>
          );
        }
        // Default paragraph
        return <p key={i} className="mb-2 leading-relaxed">{line}</p>;
      });
    }
    
    return displayContent.split('\n').map((line, i) => (
      <p key={i} className="mb-2 leading-relaxed">{line}</p>
    ));
  };

  return (
    <Card className="overflow-hidden">
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between">
          <CardTitle className="text-base font-semibold">{title}</CardTitle>
          {timestamp && (
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Calendar className="h-3 w-3" />
              {timestamp}
            </div>
          )}
        </div>
        {tags && tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-2">
            {tags.map((tag, i) => (
              <Badge key={i} variant="secondary" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        )}
      </CardHeader>
      <CardContent>
        <div className="text-sm">
          {renderContent()}
        </div>
        
        {shouldTruncate && (
          <Button
            variant="ghost"
            size="sm"
            className="mt-2 h-8"
            onClick={() => setExpanded(!expanded)}
          >
            {expanded ? (
              <>
                <ChevronUp className="h-4 w-4 mr-1" />
                收起
              </>
            ) : (
              <>
                <ChevronDown className="h-4 w-4 mr-1" />
                展开
              </>
            )}
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
