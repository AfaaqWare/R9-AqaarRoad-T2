import emailjs from "@emailjs/browser";
import type { EmailParams, QueuedMessage } from "@/modules/guest/types/contactTypes";

export const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ?? "";
export const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ?? "";
export const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ?? "";
export const QUEUE_KEY = "contact-form-queue";

export function readQueue(): QueuedMessage[] {
    try {
        return JSON.parse(localStorage.getItem(QUEUE_KEY) ?? "[]");
    } catch {
        return [];
    }
}

export function writeQueue(items: QueuedMessage[]) {
    localStorage.setItem(QUEUE_KEY, JSON.stringify(items));
}

export function createId() {
    if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
        return crypto.randomUUID();
    }
    return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export function isNetworkError(error: unknown) {
    if (typeof navigator !== "undefined" && !navigator.onLine) return true;
    if (error instanceof TypeError) return true;
    return (
        typeof error === "object" &&
        error !== null &&
        "status" in error &&
        (error as { status: number }).status === 0
    );
}

export function sendEmail(params: EmailParams) {
    return emailjs.send(SERVICE_ID, TEMPLATE_ID, params, {
        publicKey: PUBLIC_KEY,
    });
}