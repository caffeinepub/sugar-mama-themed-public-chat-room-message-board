export const MAX_MESSAGE_LENGTH = 500;
export const MIN_MESSAGE_LENGTH = 1;
export const CLIENT_COOLDOWN_MS = 2000; // 2 seconds client-side cooldown

let lastMessageTime = 0;

export function validateMessage(content: string): { valid: boolean; error?: string } {
  const trimmed = content.trim();

  if (trimmed.length === 0) {
    return { valid: false, error: 'Message cannot be empty' };
  }

  if (trimmed.length < MIN_MESSAGE_LENGTH) {
    return { valid: false, error: 'Message is too short' };
  }

  if (trimmed.length > MAX_MESSAGE_LENGTH) {
    return { valid: false, error: `Message cannot exceed ${MAX_MESSAGE_LENGTH} characters` };
  }

  // Check for obvious spam patterns
  const repeatedChars = /(.)\1{10,}/;
  if (repeatedChars.test(trimmed)) {
    return { valid: false, error: 'Message contains too many repeated characters' };
  }

  return { valid: true };
}

export function checkClientCooldown(): { allowed: boolean; error?: string } {
  const now = Date.now();
  const timeSinceLastMessage = now - lastMessageTime;

  if (timeSinceLastMessage < CLIENT_COOLDOWN_MS) {
    const remainingSeconds = Math.ceil((CLIENT_COOLDOWN_MS - timeSinceLastMessage) / 1000);
    return {
      allowed: false,
      error: `Please wait ${remainingSeconds} second${remainingSeconds > 1 ? 's' : ''} before sending another message`,
    };
  }

  return { allowed: true };
}

export function updateLastMessageTime() {
  lastMessageTime = Date.now();
}

export function formatBackendError(error: unknown): string {
  if (error instanceof Error) {
    const message = error.message;
    
    // Handle rate limit errors
    if (message.includes('too quickly')) {
      return 'You are sending messages too quickly. Please wait a few seconds.';
    }
    
    // Handle empty message errors
    if (message.includes('empty')) {
      return 'Cannot send an empty message';
    }
    
    return message;
  }
  
  return 'Failed to send message. Please try again.';
}

