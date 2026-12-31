"use client";

import OtpVerify from "@/modules/auth/components/organisms/otpverify";
import { useConfirmEmail } from "@/modules/auth/hooks/useConfirmEmail";

export default function Page() {
  const { isReady, handleConfirmSubmit, handleResend } = useConfirmEmail();

  if (!isReady) return null;

  return (
    <>
      <OtpVerify
        translationNamespace="auth.register.otp"
        showStepper={false}
        backHref="/register"
        onCustomSubmit={handleConfirmSubmit}
        onCustomResend={handleResend}
      />
    </>
  );
}
