"use client";
import { Pentagon } from "@/assets/icons/icons";
import Text from "@/shared/components/atoms/Text";
import { useTranslations } from "next-intl";

interface OtpheaderProps {
  translationNamespace?: string;
  showStepper?: boolean;
}

export default function Otpheader({
  translationNamespace = "auth.signIn.otp",
  showStepper = true,
}: OtpheaderProps) {
  const t = useTranslations(translationNamespace);
  return (
    <div className="flex flex-col items-center gap-6">
      <div className="ds-color-bg-icon rounded-full p-5">
        <Pentagon size={50} fill="var(--color-bg-gold-icon)" stroke="none" />
      </div>
      {showStepper && (
        <>
          <div className="flex w-full items-center gap-2">
            <div className="ds-bg-blue h-5 w-5 shrink-0 rounded-full sm:h-6 sm:w-6" />
            <div className="ds-bg-gold-icon h-0.5 w-[100px] rounded-2xl"></div>
            <div className="ds-bg-blue h-5 w-5 shrink-0 rounded-full sm:h-6 sm:w-6" />
            <div className="ds-bg-dev h-0.5 w-[100px] rounded-2xl"></div>
            <div className="ds-bg-dev h-5 w-5 shrink-0 rounded-full sm:h-6 sm:w-6" />
          </div>
          <Text color="gold" size="xs">
            {t("step")}
          </Text>
        </>
      )}
    </div>
  );
}
