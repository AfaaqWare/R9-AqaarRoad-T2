"use client";

import { useEffect } from "react";
import { useLocale, useTranslations } from "next-intl";

import type { MessageChatInfoProps, Message as UIMessage } from "../../types/messagesTypes";

import MessagesChatContacts from "../molecules/MessagesChatContacts";
import ContactChatCard from "../molecules/ContactChatCard";

import {
  useConversations,
  useConversationMessages,
  useSendTextMessage,
} from "../../hooks/useMessages";

import LoadingState from "@/core/ui-states/LoadingState";
import ErrorState from "@/core/ui-states/ErrorState";
import EmptyState from "@/core/ui-states/EmptyState";

export default function MessagesSection() {
  const t = useTranslations("user.messages");
  const locale = useLocale();

  // جلب المحادثات
  const { data, isLoading, isError, refetch } = useConversations();

  const conversations = data?.items ?? [];

  // المحادثة المختارة
  const [selectedConversationId, setSelectedConversationId] = useState<string | null>(null);

  const activeConversationId =
    conversations.find(conversation => conversation.id === selectedConversationId)?.id ??
    conversations[0]?.id ??
    null;

  // المحادثة الحالية
  const activeConversation = conversations.find(
    conversation => conversation.id === activeConversationId
  );

  // جلب رسائل المحادثة الحالية
  const {
    data: messagesData,
    isLoading: isMessagesLoading,
    isError: isMessagesError,
    refetch: refetchMessages,
  } = useConversationMessages(activeConversationId ?? "");

  // إرسال رسالة
  const sendMessage = useSendTextMessage();

  // تحويل المحادثات إلى الشكل المطلوب للواجهة
  const contacts: MessageChatInfoProps[] = conversations.map(conversation => ({
    id: conversation.id,
    senderName: `${conversation.otherParticipant.firstName} ${conversation.otherParticipant.lastName}`,
    lastMessage: t("title"),
    time: new Date(conversation.lastActivityAtUtc).toLocaleDateString(locale),
    avatarFallback: `${conversation.otherParticipant.firstName?.[0] ?? ""}${conversation.otherParticipant.lastName?.[0] ?? ""}`,
    unreadCount: conversation.unreadMessageCount,
    isActive: conversation.id === activeConversationId,
  }));

  // تحويل رسائل API إلى الشكل المطلوب للواجهة
  const messages: UIMessage[] = (messagesData?.items ?? []).map(message => ({
    id: message.id,
    content: message.isDeleted ? t("deletedMessage") : (message.text ?? t("mediaMessage")),
    time: new Date(message.sentAtUtc).toLocaleTimeString(locale, {
      hour: "2-digit",
      minute: "2-digit",
    }),

    // نفترض أن أطراف المحادثة هما المستخدم الحالي والطرف الآخر.
    isSent: message.senderId !== activeConversation?.otherParticipant.id,

    type: "text",
  }));

  // إرسال رسالة نصية
  const handleSendMessage = (text: string) => {
    if (!activeConversationId || !text.trim()) return;

    sendMessage.mutate({
      conversationId: activeConversationId,
      text: text.trim(),
    });
  };

  // حالة تحميل المحادثات
  if (isLoading) {
    return (
      <section className="container">
        <LoadingState message={t("loading")} />
      </section>
    );
  }

  // حالة الخطأ في تحميل المحادثات
  if (isError) {
    return (
      <section className="container">
        <ErrorState message={t("error")} onRetry={() => refetch()} />
      </section>
    );
  }

  // لا توجد محادثات
  if (conversations.length === 0) {
    return (
      <section className="container">
        <EmptyState message={t("empty")} />
      </section>
    );
  }

  return (
    <section className="container">
      <div className="mx-auto grid grid-cols-1 items-start gap-7 md:grid-cols-2">
        <MessagesChatContacts
          contacts={contacts}
          activeContactId={activeConversationId ?? undefined}
          onSelectContact={contact => setSelectedConversationId(contact.id)}
        />

        {activeConversation &&
          (isMessagesLoading ? (
            <LoadingState message={t("messagesLoading")} />
          ) : isMessagesError ? (
            <ErrorState message={t("error")} onRetry={() => refetchMessages()} />
          ) : (
            <ContactChatCard
              contactName={`${activeConversation.otherParticipant.firstName} ${activeConversation.otherParticipant.lastName}`}
              contactAvatarFallback={`${activeConversation.otherParticipant.firstName?.[0] ?? ""}${activeConversation.otherParticipant.lastName?.[0] ?? ""}`}
              messages={messages}
              onSendMessage={handleSendMessage}
            />
          ))}
      </div>
    </section>
  );
}
