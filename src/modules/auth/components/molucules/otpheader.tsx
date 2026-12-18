"use client"
import {Pentagon} from "@/assets/icons/icons"
import Text from "@/shared/components/atoms/Text";
import { useTranslations } from "next-intl";

export default function Otpheader() {

    const t= useTranslations("auth.signIn.otp")
  return (
    <div className="flex flex-col gap-6 items-center">
        <div className="ds-color-bg-icon p-5 rounded-full ">
            <Pentagon
                size={50}
                fill="var(--color-bg-gold-icon)"
                stroke="none"
            />
        </div>
       <div className="flex w-full items-center gap-2">
            <div className="ds-bg-blue w-5 h-5 sm:w-6 sm:h-6 rounded-full shrink-0" />
            <div className="ds-bg-gold-icon w-[100px] h-0.5 rounded-2xl"></div>
            <div className="ds-bg-blue w-5 h-5 sm:w-6 sm:h-6 rounded-full shrink-0" />
            <div className="ds-bg-dev w-[100px] h-0.5 rounded-2xl" ></div>
            <div className="ds-bg-dev w-5 h-5 sm:w-6 sm:h-6 rounded-full shrink-0" />
        </div>
        <Text color="gold" size="xs">{t("step")}</Text>
    </div>
  )
}
