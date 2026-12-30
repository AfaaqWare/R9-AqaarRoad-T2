export interface PaginatedResponse<T> {
  items: T[];
  pageNumber: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
}

export interface PropertySummary {
  id: string;
  sellerId: string;
  title: string;
  purpose: string;
  status: string;
  propertyType: string;
  price: number;
  currency: string;
  areaSize: number;
  areaUnit: string;
  rentPeriod: string | null;
  bedroomsCount: number;
  bathroomsCount: number;
  primaryImage: string | null;
  city: string;
  state: string;
  publishedAtUtc: string;
  isFavorited: boolean | null;
}

export interface ConversationParticipant {
  id: string;
  firstName: string;
  lastName: string;
  profileImageStorageKey: string | null;
}

export interface Conversation {
  id: string;
  property: PropertySummary;
  otherParticipant: ConversationParticipant;
  lastActivityAtUtc: string;
  unreadMessageCount: number;
}

export interface CreateConversationRequest {
  propertyId: string | null;
  participantId: string;
}

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  type: string;
  text: string | null;
  mediaUrl: string | null;
  mediaContentType: string | null;
  mediaSizeBytes: number | null;
  sentAtUtc: string;
  updatedAtUtc: string | null;
  isDeleted: boolean;
}

export interface SendTextMessageRequest {
  text: string;
}

export type ConversationsResponse = PaginatedResponse<Conversation>;
export type MessagesResponse = PaginatedResponse<Message>;
