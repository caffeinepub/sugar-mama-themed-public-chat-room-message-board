import { Card, CardContent } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Skeleton } from '@/components/ui/skeleton';
import type { Message } from '../../backend';
import { formatDistanceToNow } from 'date-fns';
import { MessageCircle } from 'lucide-react';

interface MessageListProps {
  messages: Message[];
  isLoading: boolean;
}

export function MessageList({ messages, isLoading }: MessageListProps) {
  if (isLoading) {
    return (
      <div className="space-y-3">
        {[1, 2, 3, 4, 5].map((i) => (
          <Card key={i} className="border-primary/10">
            <CardContent className="p-4 space-y-2">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-16 w-full" />
              <Skeleton className="h-3 w-24" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (messages.length === 0) {
    return (
      <Card className="border-primary/10 shadow-luxury">
        <CardContent className="p-12 text-center">
          <MessageCircle className="h-12 w-12 mx-auto mb-4 text-muted-foreground/50" />
          <h3 className="text-lg font-semibold mb-2">No messages yet</h3>
          <p className="text-sm text-muted-foreground">
            Be the first to start a conversation in the lounge!
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <ScrollArea className="h-[600px] pr-4">
      <div className="space-y-3">
        {messages.map((message) => (
          <MessageCard key={message.id.toString()} message={message} />
        ))}
      </div>
    </ScrollArea>
  );
}

function MessageCard({ message }: { message: Message }) {
  const timestamp = Number(message.timestamp) / 1_000_000; // Convert nanoseconds to milliseconds
  const timeAgo = formatDistanceToNow(new Date(timestamp), { addSuffix: true });

  return (
    <Card className="border-primary/10 shadow-sm hover:shadow-md transition-shadow animate-fade-in bg-card/80 backdrop-blur-sm">
      <CardContent className="p-4 space-y-2">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <p className="text-sm text-foreground whitespace-pre-wrap break-words leading-relaxed">
              {message.content}
            </p>
          </div>
        </div>
        <div className="flex items-center justify-between text-xs text-muted-foreground pt-1 border-t border-border/50">
          <span className="font-mono text-[10px] truncate max-w-[200px]">
            {message.sender.toString().slice(0, 8)}...
          </span>
          <span>{timeAgo}</span>
        </div>
      </CardContent>
    </Card>
  );
}

