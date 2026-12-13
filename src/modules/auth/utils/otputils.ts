
import type { OtpFormValues } from "../types/otptypes";

// Update OTP value
export const handleTokenChange = (
    value: string,
    setValue: (name: "token", value: string, options?: object) => void
  ) => {
    setValue("token", value, {
      shouldValidate: true,
      shouldDirty: true,
    });
};

// Backspace navigation
export const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number,
    token: string,
    inputRefs: React.MutableRefObject<(HTMLInputElement | null)[]>
  ) => {
    if (
      e.key === "Backspace" &&
      !token[index]?.trim() &&
      index > 0
    ) {
      inputRefs.current[index - 1]?.focus();
    }
};

// Paste OTP
export const handlePaste = (
    e: React.ClipboardEvent<HTMLInputElement>,
    updateToken: (value: string) => void,
    inputRefs: React.MutableRefObject<
      (HTMLInputElement | null)[]
    >
  ) => {
    e.preventDefault();

    const pastedValue = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 5);

    updateToken(pastedValue);

    inputRefs.current[
      Math.min(pastedValue.length, 4)
    ]?.focus();
};

// Submit OTP
export const onSubmit = (
    data: OtpFormValues,
    email: string,
    router: { push: (url: string) => void }
  ) => {
    if (!email) return;

    sessionStorage.setItem(
      "resetPasswordData",
      JSON.stringify({
        email,
        token: data.token,
      })
    );

    router.push("/new-password");
};

export const handleOtpInputChange = (
    value: string,
    index: number,
    token: string,
    onTokenChange: (value: string) => void,
    inputRefs: React.MutableRefObject<
      (HTMLInputElement | null)[]
    >
  ) => {
    const digit = value.replace(/\D/g, "").slice(-1);

    const updated = Array.from(
      { length: 5 },
      (_, i) => token[i] || ""
    );

    updated[index] = digit;

    onTokenChange(updated.join(""));

    if (digit && index < 4) {
      inputRefs.current[index + 1]?.focus();
}};


export const formatTime = (time: number): string => {
    return `00:${String(time).padStart(2, "0")}`;
  };

  export const handleResend = (
    setSeconds: (seconds: number) => void,
    onResend?: () => void
  ) => {
    setSeconds(59);
    onResend?.();
};