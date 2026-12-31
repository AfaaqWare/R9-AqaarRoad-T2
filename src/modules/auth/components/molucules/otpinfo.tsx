
import Text from "@/shared/components/atoms/Text";
import Title from "@/shared/components/atoms/Title";
import { useTranslations } from "next-intl";
import { OTP_LENGTH, handleOtpInputChange } from "../../utils/otputils";
import type { OtpinfoProps } from "../../types/otptypes";


export default function Otpinfo({ token, onTokenChange, onKeyDown, onPaste,inputRefs, translationNamespace = "auth.signIn.otp"}: OtpinfoProps) {
    
  const t = useTranslations(translationNamespace);

  return (
    <div className="flex flex-col gap-6 items-center">
      <Title variant="blue" className="ds-text-bold">
        {t("title")}
      </Title>

      <Text color="blue" size="sm">
        {t("description")}
      </Text>

      <div className="flex justify-center gap-2 sm:gap-3 mt-3 w-full">

            {Array.from({ length: OTP_LENGTH }, (_, index) => (
                <input key={index} ref={(el) => {inputRefs.current[index] = el; }}
                    type="text" inputMode="numeric" maxLength={1} value={token[index] ?? ""}
                    onChange={(e) => handleOtpInputChange(  e.target.value, index, token,onTokenChange,inputRefs)
                    }
                    onKeyDown={(e) => onKeyDown(e, index)}
                    onPaste={onPaste}
                    className="w-11 h-12 sm:w-12 sm:h-14 md:w-[58px] md:h-[64px]  shrink-0 text-center ds-border-gold ds-radius-lg ds-border-width-md"
                />
            ))}
        </div>
    </div>
  );
}
