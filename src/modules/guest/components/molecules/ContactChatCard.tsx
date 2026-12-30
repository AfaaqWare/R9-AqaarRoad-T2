"use client";

import { useEffect, useRef, useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/shared/components/ui/avatar";
import { Card, CardContent, CardFooter, CardHeader } from "@/shared/components/ui/card";
import { Input } from "@/shared/components/ui/input";
import { Button } from "@/shared/components/ui/button";
import { cn } from "@/lib/utils";

import { Camera, Smile, Plus, Play } from "lucide-react";

import type { ContactChatCardProps } from "../../types/messagesTypes";
import { MessageBubble } from "../atoms/MessageBubble";
import { useTranslations } from "next-intl";

export default function ContactChatCard({
  contactName,
  contactAvatarSrc,
  contactAvatarFallback,
  isOnline = false,
  messages = [],
  onSendMessage,
  className,
}: ContactChatCardProps) {
  const t = useTranslations("user.messages");

  const [inputValue, setInputValue] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  // النزول إلى آخر رسالة عند تحديث المحادثة
  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  // إرسال الرسالة
  const handleSendMessage = () => {
    const text = inputValue.trim();

    if (!text || !onSendMessage) return;

    onSendMessage(text);
    setInputValue("");
  };

  // الإرسال باستخدام Enter
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <Card
      className={cn(
        "bg-gold/10 border-gold flex h-full flex-col overflow-hidden rounded-2xl border",
        className
      )}
    >
      {/* معلومات الطرف الآخر */}
      <CardHeader className="flex shrink-0 flex-row items-center gap-3 px-5 py-4">
        <div className="relative shrink-0">
          <Avatar className="size-12">
            <AvatarImage src={contactAvatarSrc} alt={contactName} />

            <AvatarFallback className="bg-gold text-sm font-medium text-white">
              {contactAvatarFallback ?? contactName.slice(0, 2)}
            </AvatarFallback>
          </Avatar>

          {isOnline && (
            <span className="absolute bottom-0 left-0 size-3 rounded-full border-2 border-white bg-green-500" />
          )}
        </div>

        <p className="text-base font-semibold text-[#2C2C2C]">{contactName}</p>
      </CardHeader>

      {/* الرسائل */}
      <CardContent className="flex flex-1 flex-col gap-4 overflow-y-auto scroll-smooth px-5 py-4">
        {messages.length === 0 ? (
          <p className="text-muted-foreground my-auto text-center text-sm">{t("noMessages")}</p>
        ) : (
          messages.map(msg => <MessageBubble key={msg.id} msg={msg} />)
        )}

        <div ref={bottomRef} />
      </CardContent>

      {/* حقل إرسال الرسائل */}
      <CardFooter className="shrink-0 border-t border-[#E0D8C8] bg-[#F5F0E8] px-4 py-3">
        <div className="flex w-full items-center gap-3 rounded-full border border-[#D6C9A8] bg-white/60 px-4 py-2">
          <Button
            type="button"
            disabled
            className="text-blue bg-blue/10 border-blue shrink-0 border"
            aria-label="Attach file"
          >
            <Plus className="size-5" />
          </Button>

          <Input
            value={inputValue}
            onChange={e => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={t("placeholder")}
            className="flex-1 border-none bg-transparent text-right text-sm text-[#2C2C2C] shadow-none placeholder:text-[#9A8F7A] focus-visible:ring-0"
          />

          <Button
            type="button"
            disabled
            className="text-blue shrink-0 bg-transparent"
            aria-label="Send image"
          >
            <Camera className="size-5" />
          </Button>

          <Button
            type="button"
            disabled
            className="text-blue shrink-0 bg-transparent"
            aria-label="Emoji"
          >
            <Smile className="size-5" />
          </Button>

          <Button
            type="button"
            size="icon"
            disabled={!inputValue.trim()}
            onClick={handleSendMessage}
            aria-label={t("send")}
            className="bg-blue/10 border-blue size-9 shrink-0 rounded-full border text-white transition-colors hover:bg-[#2e3a55] disabled:opacity-50"
          >
            <Play className="text-blue size-4" />
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
