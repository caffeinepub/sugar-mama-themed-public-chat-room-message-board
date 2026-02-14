import { useChatMessages } from '@/hooks/useChatMessages';
import { MessageList } from '@/components/chat/MessageList';
import { MessageComposer } from '@/components/chat/MessageComposer';
import { CommunityGuidelines } from '@/components/chat/CommunityGuidelines';
import { Button } from '@/components/ui/button';
import { Moon, Sun, Heart } from 'lucide-react';
import { useTheme } from 'next-themes';

export default function ChatRoomPage() {
  const { data: messages = [], isLoading } = useChatMessages(50);
  const { theme, setTheme } = useTheme();

  const currentYear = new Date().getFullYear();
  const appIdentifier = encodeURIComponent(
    typeof window !== 'undefined' ? window.location.hostname : 'luxury-lounge'
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header with background image */}
      <header 
        className="relative bg-cover bg-center border-b border-primary/20 shadow-luxury-lg overflow-hidden"
        style={{
          backgroundImage: 'url(/assets/generated/lounge-header-bg.dim_1600x600.png)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background backdrop-blur-sm" />
        
        <div className="relative container mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <img 
                src="/assets/generated/luxe-chat-mark.dim_512x512.png" 
                alt="Luxury Lounge"
                className="h-12 w-12 object-contain drop-shadow-lg"
              />
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-foreground drop-shadow-md">
                  Luxury Lounge
                </h1>
                <p className="text-sm text-muted-foreground">
                  Where sophistication meets conversation
                </p>
              </div>
            </div>
            
            <Button
              variant="outline"
              size="icon"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="bg-background/50 backdrop-blur-sm border-primary/20 hover:bg-background/80"
            >
              {theme === 'dark' ? (
                <Sun className="h-5 w-5" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
            </Button>
          </div>

          <p className="text-base md:text-lg text-foreground/90 max-w-2xl drop-shadow-sm">
            Welcome to an exclusive space for meaningful connections. Share your thoughts, 
            engage in elegant conversation, and connect with like-minded individuals.
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {/* Message List - Takes up 2 columns on large screens */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-foreground">
                Lounge Conversations
              </h2>
              <span className="text-sm text-muted-foreground">
                {messages.length} {messages.length === 1 ? 'message' : 'messages'}
              </span>
            </div>
            <MessageList messages={messages} isLoading={isLoading} />
          </div>

          {/* Composer and Guidelines - Takes up 1 column */}
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold text-foreground mb-4">
                Join the Conversation
              </h2>
              <MessageComposer />
            </div>
            
            <CommunityGuidelines />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-primary/20 mt-16 py-8 bg-card/30 backdrop-blur-sm">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm text-muted-foreground">
            © {currentYear} Luxury Lounge. Built with{' '}
            <Heart className="inline h-4 w-4 text-primary fill-primary" />{' '}
            using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appIdentifier}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline font-medium"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}

