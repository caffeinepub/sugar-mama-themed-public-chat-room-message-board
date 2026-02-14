import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Send, Loader2 } from 'lucide-react';
import { useSendMessage } from '@/hooks/useChatMessages';
import { 
  validateMessage, 
  checkClientCooldown, 
  updateLastMessageTime,
  formatBackendError,
  MAX_MESSAGE_LENGTH 
} from '@/lib/safety';
import { toast } from 'sonner';

export function MessageComposer() {
  const [alias, setAlias] = useState('');
  const [message, setMessage] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);
  
  const sendMessageMutation = useSendMessage();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);

    // Client-side validation
    const validation = validateMessage(message);
    if (!validation.valid) {
      setValidationError(validation.error || 'Invalid message');
      return;
    }

    // Client-side cooldown check
    const cooldownCheck = checkClientCooldown();
    if (!cooldownCheck.allowed) {
      setValidationError(cooldownCheck.error || 'Please wait before sending');
      return;
    }

    // Format message with alias if provided
    const formattedMessage = alias.trim() 
      ? `[${alias.trim()}]: ${message.trim()}`
      : message.trim();

    try {
      await sendMessageMutation.mutateAsync(formattedMessage);
      updateLastMessageTime();
      setMessage('');
      setAlias('');
      toast.success('Message sent!');
    } catch (error) {
      const errorMessage = formatBackendError(error);
      setValidationError(errorMessage);
      toast.error(errorMessage);
    }
  };

  const isLoading = sendMessageMutation.isPending;
  const charCount = message.length;
  const isOverLimit = charCount > MAX_MESSAGE_LENGTH;

  return (
    <Card className="border-primary/10 shadow-luxury">
      <CardContent className="p-4 space-y-4">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="alias" className="text-sm font-medium">
              Display Name (Optional)
            </Label>
            <Input
              id="alias"
              type="text"
              placeholder="Enter your name or alias..."
              value={alias}
              onChange={(e) => setAlias(e.target.value)}
              maxLength={30}
              disabled={isLoading}
              className="bg-background/50"
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="message" className="text-sm font-medium">
                Your Message
              </Label>
              <span 
                className={`text-xs ${isOverLimit ? 'text-destructive' : 'text-muted-foreground'}`}
              >
                {charCount}/{MAX_MESSAGE_LENGTH}
              </span>
            </div>
            <Textarea
              id="message"
              placeholder="Share your thoughts with the lounge..."
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                setValidationError(null);
              }}
              disabled={isLoading}
              className="min-h-[100px] bg-background/50 resize-none"
              maxLength={MAX_MESSAGE_LENGTH + 50}
            />
          </div>

          {validationError && (
            <div className="text-sm text-destructive bg-destructive/10 px-3 py-2 rounded-md">
              {validationError}
            </div>
          )}

          <Button
            type="submit"
            disabled={isLoading || !message.trim() || isOverLimit}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold shadow-md"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Sending...
              </>
            ) : (
              <>
                <Send className="mr-2 h-4 w-4" />
                Send Message
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

