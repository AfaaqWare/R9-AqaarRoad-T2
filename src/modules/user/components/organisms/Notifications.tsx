"use client";
import { cn } from "@/lib/utils";
import NotificationInfo from "@/modules/user/components/molecules/NotificationInfo";
import { NotificationData, NotificationsLinks } from "@/modules/user/utils/NotificationLinks";
import { useState } from "react";
import NotificationBox from "../molecules/NotificationBox";
import Title from "@/shared/components/atoms/Title";
import { useTranslations } from "next-intl";
import MessagesSection from "@/modules/guest/components/organisms/MessagesSection";

export default function Notification() {
  const t = useTranslations("user.notifications");

  const [active, setActive] = useState("notifications");
  const [notification, setNotification] = useState(NotificationData);

  return (
    <div className="ds-bg-main py-6 sm:py-8 md:py-10">
      <div className="ds-container">
        <NotificationInfo title="محمد  عبدالله العمري"></NotificationInfo>

        <div className="ds-bg ds-border-primary ds-radius-md m-auto my-6 flex w-[50%] items-center justify-between border px-1.5 py-1.5 sm:my-8 sm:px-2 sm:py-2 md:my-10 md:w-[60%] md:px-3 lg:w-[25%]">
          {NotificationsLinks.map(item => (
            <button
              key={item.id}
              onClick={() => setActive(item.id)}
              className={cn(
                "ds-text-gold-dark ds-font-bold flex cursor-pointer items-center justify-center gap-1 px-4 py-1.5 text-[10px] whitespace-nowrap sm:gap-2 sm:py-2 sm:text-xs md:px-4 md:text-sm lg:px-5 lg:text-base",
                active === item.id && "ds-bg-secondary !ds-text-panel ds-radius-md"
              )}
            >
              {item.id === "notifications" &&
                notification.filter(notification => !notification.isRead).length > 0 && (
                  <div
                    className={cn(
                      "ds-bg-blue-dark flex size-5 shrink-0 items-center justify-center rounded-full sm:size-6 md:size-7",
                      active === item.id && "!ds-bg-primary"
                    )}
                  >
                    <Title
                      variant="white"
                      size="sm"
                      className={cn(active === item.id && "ds-text-blue-dark")}
                    >
                      {notification.filter(notification => !notification.isRead).length}
                    </Title>
                  </div>
                )}

              {t(item.label)}
            </button>
          ))}
        </div>

        {active === "notifications" && (
          <div className="flex flex-col gap-3 sm:gap-4 md:gap-5">
            {notification.map((data, id) => (
              <NotificationBox
                key={id}
                src={data.src}
                alt={data.alt}
                title={t(`items.${data.id}.title`)}
                text={t(`items.${data.id}.text`)}
                texttime={t(`items.${data.id}.time`)}
              ></NotificationBox>
            ))}
          </div>
        )}
        {active === "messages" && <MessagesSection />}
      </div>
    </div>
  );
}
