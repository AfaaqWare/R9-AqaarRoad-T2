export const MESSAGE_TYPES = [
    "suggestion",
    "advertisement",
    "technicalIssue",
    "generalInquiry",
    "partnership",
    "complaint",
] as const;

export type MessageType = (typeof MESSAGE_TYPES)[number];
export type Status = "idle" | "sending" | "success" | "queued" | "error" | "failed";
export type EmailParams = Record<string, string>;
export type QueuedMessage = { id: string; params: EmailParams; attempts: number; createdAt: number };
export type FieldError = { email?: string; name?: string; phone?: string; message?: string };
export type ContactValues = { name: string; phone: string; email: string; message: string };
