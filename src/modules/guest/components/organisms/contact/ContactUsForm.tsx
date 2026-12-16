"use client";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";
import { useLocale, useTranslations } from "next-intl";
import { Input } from "@/shared/components/ui/input";
import { Textarea } from "@/shared/components/ui/textarea";
import { Button } from "@/shared/components/ui/button";
import {
  MESSAGE_TYPES,
  type EmailParams,
  type MessageType,
  type Status,
} from "@/modules/guest/types/contactTypes";
import {
  createId,
  isNetworkError,
  readQueue,
  sendEmail,
  writeQueue,
} from "@/modules/guest/utils/contact-us";

const fieldClass =
  "h-[42px] w-full rounded-xl border border-border bg-(--gold-light-hover) px-4 text-sm text-foreground shadow-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring";

const labelClass = "block text-start text-base font-bold text-blue-dark";

export default function ContactUsForm() {
  const t = useTranslations("guest.contact.form");
  const locale = useLocale();
  const [status, setStatus] = useState<Status>("idle");
  const flushingRef = useRef(false);

  const flushQueue = useCallback(async () => {
    if (flushingRef.current) return;
    if (typeof navigator !== "undefined" && !navigator.onLine) return;

    flushingRef.current = true;
    let sent = 0;

    try {
      let next = readQueue();
      while (next.length > 0) {
        const current = next[0];
        try {
          await sendEmail(current.params);
        } catch {
          break;
        }
        writeQueue(readQueue().filter((item) => item.id !== current.id));
        sent += 1;
        next = readQueue();
      }
    } finally {
      flushingRef.current = false;
    }

    if (sent > 0) setStatus("success");
  }, []);

  useEffect(() => {
    flushQueue();
    window.addEventListener("online", flushQueue);
    return () => window.removeEventListener("online", flushQueue);
  }, [flushQueue]);

  useEffect(() => {
    if (status !== "success" && status !== "queued" && status !== "error")
      return;

    const timer = setTimeout(() => setStatus("idle"), 4000);
    return () => clearTimeout(timer);
  }, [status]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const email = String(data.get("email") ?? "");
    const messageType = String(data.get("messageType") ?? "") as MessageType;
    const params: EmailParams = {
      from_name: String(data.get("name") ?? ""),
      from_email: email,
      reply_to: email,
      phone: String(data.get("phone") ?? ""),
      message_type: t(messageType),
      message: String(data.get("message") ?? ""),
    };

    setStatus("sending");

    try {
      await sendEmail(params);
      form.reset();
      setStatus("success");
      flushQueue();
    } catch (error) {
      if (isNetworkError(error)) {
        writeQueue([...readQueue(), {
          id: createId(), params,
          attempts: 0,
          createdAt: 0
        }]);
        form.reset();
        setStatus("queued");
      } else {
        setStatus("error");
      }
    }
  }

  const isSending = status === "sending";

  return (
    <section
      className="bg-(--gold-light) px-4 py-16 md:px-6"
      dir={locale === "ar" ? "rtl" : "ltr"}
    >
      <div className="mx-auto w-full max-w-211 lg:max-w-225">
        <h2 className="mb-5 text-start font-extrabold text-blue-dark">
          {t("title")}
        </h2>

        <form className="space-y-10" onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 gap-9 md:grid-cols-2">
            <div className="space-y-3">
              <label htmlFor="name" className={labelClass}>
                {t("name")}
              </label>
              <Input
                id="name"
                name="name"
                type="text"
                placeholder={t("namePlaceholder")}
                required
                className={`${fieldClass} text-start`}
              />
            </div>

            <div className="space-y-3">
              <label htmlFor="phone" className={labelClass}>
                {t("phone")}
              </label>
              <Input
                id="phone"
                name="phone"
                type="tel"
                dir="auto"
                placeholder={t("phonePlaceholder")}
                required
                className={`${fieldClass} text-start`}
              />
            </div>
          </div>

          <div className="space-y-3">
            <label htmlFor="email" className={labelClass}>
              {t("email")}
            </label>
            <Input
              id="email"
              name="email"
              type="email"
              dir="auto"
              placeholder={t("emailPlaceholder")}
              required
              className={`${fieldClass} text-start`}
            />
          </div>

          <fieldset className="space-y-4">
            <legend className={`${labelClass} mb-4`}>{t("messageType")}</legend>

            {/* Mobile: 2-column grid so every chip is visible without scrolling.
                sm and up: centered wrapping row. */}
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:flex lg:flex-wrap lg:justify-center lg:gap-4">
              {MESSAGE_TYPES.map((type) => (
                <label key={type} className="cursor-pointer">
                  <input
                    type="radio"
                    name="messageType"
                    value={type}
                    defaultChecked={type === "suggestion"}
                    className="peer sr-only"
                  />
                  <span className="flex min-h-11 w-full items-center justify-center rounded-full border border-border bg-bg-gold px-3 py-2 text-center text-sm leading-tight text-foreground transition-colors peer-checked:border-gold peer-checked:font-bold peer-checked:text-blue-dark peer-focus-visible:ring-2 peer-focus-visible:ring-ring lg:h-9 lg:min-h-0 lg:w-auto lg:px-4 lg:py-0 lg:whitespace-nowrap">
                    {t(type)}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="space-y-3">
            <label htmlFor="message" className={labelClass}>
              {t("message")}
            </label>
            <Textarea
              id="message"
              name="message"
              placeholder={t("messagePlaceholder")}
              required
              className={`${fieldClass} h-39.5 resize-none py-3 text-start`}
            />
          </div>

          <div className="flex flex-col items-center justify-center gap-3 pt-6">
            <Button
              type="submit"
              disabled={isSending}
              className="h-12 w-63 max-w-full rounded-xl border-0 bg-blue-light hover:bg-bg-blue-light-hover text-base font-bold text-foreground shadow-none disabled:opacity-60"
            >
              {isSending ? t("sending") : t("submit")}
            </Button>

            {status === "success" && (
              <p role="status" className="text-sm font-bold ds-text-success">
                {t("success")}
              </p>
            )}
            {status === "queued" && (
              <p role="status" className="text-center text-sm font-bold text-blue-dark">
                {t("queued")}
              </p>
            )}
            {status === "error" && (
              <p role="alert" className="text-sm font-bold ds-text-destructive">
                {t("error")}
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}