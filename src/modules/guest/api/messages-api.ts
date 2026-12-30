import apiClient from "@/services/ApiClient";
import type {
  Conversation,
  ConversationsResponse,
  CreateConversationRequest,
  Message,
  MessagesResponse,
  SendTextMessageRequest,
} from "../types/messages.types";

export const messagesService = {
  // Get all conversations
  getConversations: (page = 1, pageSize = 20) =>
    apiClient.get<ConversationsResponse>("/api/chat/conversations", {
      page,
      pageSize,
    }),

  // Create a new conversation
  createConversation: (data: CreateConversationRequest) =>
    apiClient.post<Conversation>("/api/chat/conversations", data),

  // Get conversation details
  getConversation: (conversationId: string) =>
    apiClient.get<Conversation>(`/api/chat/conversations/${conversationId}`),

  // Get messages of a conversation
  getMessages: (conversationId: string, page = 1, pageSize = 50) =>
    apiClient.get<MessagesResponse>(`/api/chat/conversations/${conversationId}/messages`, {
      page,
      pageSize,
    }),

  // Send a text message
  sendTextMessage: (conversationId: string, data: SendTextMessageRequest) =>
    apiClient.post<Message>(`/api/chat/conversations/${conversationId}/messages`, data),

  // Send image files
  sendImageMessage: (conversationId: string, files: File[]) => {
    const formData = new FormData();

    files.forEach(file => {
      formData.append("file", file);
    });

    return apiClient.post<Message>(
      `/api/chat/conversations/${conversationId}/messages/image`,
      formData
    );
  },

  // Send a video file
  sendVideoMessage: (conversationId: string, file: File) => {
    const formData = new FormData();
    formData.append("file", file);

    return apiClient.post<Message>(
      `/api/chat/conversations/${conversationId}/messages/video`,
      formData
    );
  },

  // Mark conversation messages as read
  markConversationAsRead: (conversationId: string) =>
    apiClient.patch<void>(`/api/chat/conversations/${conversationId}/read`),

  // Get unread messages count
  getUnreadCount: () => apiClient.get<number>("/api/chat/unread-count"),
};
