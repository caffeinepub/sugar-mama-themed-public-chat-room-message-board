import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Info } from 'lucide-react';

export function CommunityGuidelines() {
  return (
    <Alert className="border-primary/20 bg-card/50 backdrop-blur-sm">
      <Info className="h-4 w-4 text-primary" />
      <AlertTitle className="text-sm font-semibold">Community Guidelines</AlertTitle>
      <AlertDescription className="text-xs text-muted-foreground">
        Welcome to the Luxury Lounge. Please be respectful, keep conversations tasteful, and enjoy connecting with others. 
        Messages are public and visible to all visitors.
      </AlertDescription>
    </Alert>
  );
}

