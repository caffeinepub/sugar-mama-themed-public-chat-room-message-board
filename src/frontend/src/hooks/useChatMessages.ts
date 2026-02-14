import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Message } from '../backend';

const MESSAGES_QUERY_KEY = ['chat-messages'];
const POLL_INTERVAL = 3000; // 3 seconds

export function useChatMessages(limit: number = 50) {
  const { actor, isFetching: isActorFetching } = useActor();

  return useQuery<Message[]>({
    queryKey: MESSAGES_QUERY_KEY,
    queryFn: async () => {
      if (!actor) return [];
      const messages = await actor.getLatestMessages(BigInt(limit));
      return messages;
    },
    enabled: !!actor && !isActorFetching,
    refetchInterval: POLL_INTERVAL,
    staleTime: 2000,
  });
}

export function useSendMessage() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (content: string) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.sendMessage(content);
    },
    onSuccess: () => {
      // Immediately refetch messages after successful post
      queryClient.invalidateQueries({ queryKey: MESSAGES_QUERY_KEY });
    },
  });
}

