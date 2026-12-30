"use client";

import { useQueryClient } from "@tanstack/react-query";
import { useApiQuery } from "@/shared/hooks/useApiQuery";
import { useApiMutation } from "@/shared/hooks/useApiMutation";

import { messagesService } from "../api/messages-api";

import type {
  Conversation,
  ConversationsResponse,
  CreateConversationRequest,
  Message,
  MessagesResponse,
  SendTextMessageRequest,
} from "../types/messages.types";

export const messagesKeys = {
  all: ["messages"] as const,
  conversations: () => [...messagesKeys.all, "conversations"] as const,
  conversation: (id: string) => [...messagesKeys.all, "conversation", id] as const,
  messages: (id: string) => [...messagesKeys.all, "conversation", id, "messages"] as const,
  unreadCount: () => [...messagesKeys.all, "unread-count"] as const,
};

export function useConversations(page = 1, pageSize = 20) {
  return useApiQuery<ConversationsResponse>({
    queryKey: [...messagesKeys.conversations(), page, pageSize],
    queryFn: () => messagesService.getConversations(page, pageSize),
  });
}

export function useConversation(conversationId: string) {
  return useApiQuery<Conversation>({
    queryKey: messagesKeys.conversation(conversationId),
    queryFn: () => messagesService.getConversation(conversationId),
    options: {
      enabled: Boolean(conversationId),
    },
  });
}

export function useConversationMessages(conversationId: string, page = 1, pageSize = 50) {
  return useApiQuery<MessagesResponse>({
    queryKey: [...messagesKeys.messages(conversationId), page, pageSize],
    queryFn: () => messagesService.getMessages(conversationId, page, pageSize),
    options: {
      enabled: Boolean(conversationId),
    },
  });
}

export function useUnreadCount() {
  return useApiQuery<number>({
    queryKey: messagesKeys.unreadCount(),
    queryFn: () => messagesService.getUnreadCount(),
  });
}

export function useCreateConversation() {
  const queryClient = useQueryClient();

  return useApiMutation<CreateConversationRequest, Conversation>({
    mutationFn: data => messagesService.createConversation(data),
    options: {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: messagesKeys.conversations(),
        });
      },
    },
  });
}

export function useSendTextMessage() {
  const queryClient = useQueryClient();

  return useApiMutation<{ conversationId: string } & SendTextMessageRequest, Message>({
    mutationFn: ({ conversationId, text }) =>
      messagesService.sendTextMessage(conversationId, { text }),
    options: {
      onSuccess: (_, variables) => {
        queryClient.invalidateQueries({
          queryKey: messagesKeys.messages(variables.conversationId),
        });

        queryClient.invalidateQueries({
          queryKey: messagesKeys.conversations(),
        });
      },
    },
  });
}

export function useSendImageMessage() {
  const queryClient = useQueryClient();

  return useApiMutation<{ conversationId: string; files: File[] }, Message>({
    mutationFn: ({ conversationId, files }) =>
      messagesService.sendImageMessage(conversationId, files),
    options: {
      onSuccess: (_, variables) => {
        queryClient.invalidateQueries({
          queryKey: messagesKeys.messages(variables.conversationId),
        });
        queryClient.invalidateQueries({
          queryKey: messagesKeys.conversations(),
        });
      },
    },
  });
}

export function useSendVideoMessage() {
  const queryClient = useQueryClient();

  return useApiMutation<{ conversationId: string; file: File }, Message>({
    mutationFn: ({ conversationId, file }) =>
      messagesService.sendVideoMessage(conversationId, file),
    options: {
      onSuccess: (_, variables) => {
        queryClient.invalidateQueries({
          queryKey: messagesKeys.messages(variables.conversationId),
        });
        queryClient.invalidateQueries({
          queryKey: messagesKeys.conversations(),
        });
      },
    },
  });
}

export function useMarkConversationAsRead() {
  const queryClient = useQueryClient();

  return useApiMutation<string, void>({
    mutationFn: conversationId => messagesService.markConversationAsRead(conversationId),
    options: {
      onSuccess: (_, conversationId) => {
        queryClient.invalidateQueries({
          queryKey: messagesKeys.conversations(),
        });

        queryClient.invalidateQueries({
          queryKey: messagesKeys.unreadCount(),
        });

        queryClient.invalidateQueries({
          queryKey: messagesKeys.messages(conversationId),
        });
      },
    },
  });
}
