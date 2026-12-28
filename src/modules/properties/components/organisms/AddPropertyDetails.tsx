"use client";
import PropertyDetailsInputBox from "../molecules/AddPropertyDetailsInputBox";
import PropertyDetailsSelectBox from "../molecules/AddPropertyDetailsSelectBox";
import { Label } from "@/shared/components/ui/label";
import { Textarea } from "@/shared/components/ui/textarea";
import { Button } from "@/shared/components/ui/button";
import { ArrowLeft, ArrowRight } from "@/assets/icons/icons";
import { useTranslations, useLocale } from "next-intl";
import { useForm } from "react-hook-form";
import { AddPropertyDetailsPayload } from "../../types/add-property-details.types";
import { governorates } from "../../utils/property-governorates";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function PropertyDetails() {
  const t = useTranslations("add-property.propertyDetails");
  const locale = useLocale();
  const isArabic = locale === "ar";

  const governorateOptions = governorates.map((governorate) => {
  return {
    label: t(`governorates.${governorate.key}`),
    value: governorate.key,
  };
});

  const {register,handleSubmit,control, formState: { errors }, reset}=
    useForm<AddPropertyDetailsPayload>({
      defaultValues: {
        country: "Egypt",
        areaUnit: "SquareMeter",
      },
    })

  useEffect(() => {
    const savedData = sessionStorage.getItem("propertyDetails");

    if (savedData) {
      reset(JSON.parse(savedData));
    }
  }, [reset]);

  const onsubmit=(data:AddPropertyDetailsPayload)=>{
   sessionStorage.setItem("propertyDetails", JSON.stringify(data));
   router.push("#");
  }

 const router = useRouter();

  return (
    <div className="ds-bg-field-opacity ds-container">

      <form className="m-auto flex w-full max-w-3xl flex-col justify-between gap-5 p-5 sm:p-6"
        onSubmit={handleSubmit(onsubmit)}
      >

        {/* Title */}
        <PropertyDetailsInputBox
          labeltxt={t("adTitle")}
          inputplaceholder={t("adTitlePlaceholder")}
          inputclassname="placeholder:ds-text-primary-500"
          register={register("title",{
            required: t("validation.titleRequired"),
          })}
          error={errors.title?.message}
        />

        {/* City & Area */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-7 gap-x-3">
          <PropertyDetailsInputBox
            labeltxt={t("country")}
            inputplaceholder={t("countryPlaceholder")}
            inputclassname="placeholder:ds-text-placeholder"
            register={register("country")}
            readOnly
          />
          <PropertyDetailsSelectBox
            labeltxt={t("state")}
            selectplaceholder={t("statePlaceholder")}
            options={governorateOptions}
            control={control}
            name="state"
            rules={{
              required: t("validation.stateRequired"),
            }}
          />
          <PropertyDetailsInputBox
            labeltxt={t("city")}
            inputplaceholder={t("cityPlaceholder")}
            inputclassname="placeholder:ds-text-placeholder"
            register={register("city",{
              required: t("validation.cityRequired"),
            })}
            error={errors.city?.message}
          />
          <PropertyDetailsInputBox
            labeltxt={t("address")}
            inputplaceholder={t("addressPlaceholder")}
            className="sm:col-span-2 lg:col-span-2"
            inputclassname="placeholder:ds-text-placeholder"
            register={register("address",{
              required: t("validation.addressRequired"),
            })}
            error={errors.address?.message}
          />
          <PropertyDetailsInputBox
            labeltxt={t("postalCode")}
            inputplaceholder={t("postalCodePlaceholder")}
            inputclassname="placeholder:ds-text-placeholder"
            register={register("postalCode", {
              setValueAs: (value) => value === "" ? null : value,
            })}
          />
        </div>

        {/* Property Information */}
        <div className="flex flex-col sm:flex-row justify-between gap-3">
          <PropertyDetailsInputBox
            labeltxt={t("size")}
            inputplaceholder="150"
            className="w-full sm:w-[33%]"
            inputclassname="placeholder:ds-text-placeholder"
            register={register("areaSize" ,{
              required: t("validation.areaSizeRequired"),
              setValueAs: (value) => value === "" ? undefined : Number(value),
              validate: (value) =>
                (Number.isFinite(value) && value > 0 && value <= 100000) ||
                t("validation.areaSizeInvalid"),
              } )}
            error={errors.areaSize?.message}
            type="number"
            min={0}
            max={100000}
            step="any"
          />

          <PropertyDetailsInputBox
            labeltxt={t("bedrooms")}
            inputplaceholder="3"
            className="w-full sm:w-[33%]"
            inputclassname="placeholder:ds-text-placeholder"
            register={register("bedroomsCount", {
              setValueAs: (value) => value === "" ? null : Number(value),
              validate: (value) =>
                value == null ||
                (Number.isInteger(value) && value >= 0 && value <= 100) ||
                t("validation.bedroomsInvalid"),
              })}
            type="number"
            min={0}
            max={100}
            step={1}
            error={errors.bedroomsCount?.message}
          />

          <PropertyDetailsInputBox
            labeltxt={t("bathrooms")}
            inputplaceholder="2"
            className="w-full sm:w-[33%]"
            inputclassname="placeholder:ds-text-placeholder"
            register={register("bathroomsCount"  , {
              setValueAs: (value) => value === "" ? null : Number(value),
              validate: (value) =>
                value == null ||
                (Number.isInteger(value) && value >= 0 && value <= 100) ||
                t("validation.bathroomsInvalid"),
            })}
            type="number"
            min={0}
            max={100}
            step={1}
            error={errors.bathroomsCount?.message}
          />
        </div>

        {/* Description */}
        <div className="flex flex-col gap-4 w-full">
          <Label className="ds-text-bold ds-text-md">
            {t("description")}
          </Label>
          <Textarea
            className="px-4.5 ds-bg resize-none min-h-[100px]"
            placeholder={t("descriptionPlaceholder")}
            {...register("description",{
              required: t("validation.descriptionRequired")
            } )}
          />
          {errors.description?.message && (
            <p className="text-sm ds-text-error">
              {errors.description.message}
            </p>
          )}
        </div>

        {/* Navigation Buttons */}
        <div className="flex flex-col-reverse sm:flex-row justify-between gap-3">
          <Button
            onClick={() => router.back()}
            type="button"
            size="lg"
            className="ds-bg-field ds-text-primary-500 border ds-border-primary font-semibold ds-text-md px-7 py-6 hover:ds-bg-disabled transition-colors duration-200"
          >
            {isArabic ? (
              <ArrowRight className="size-5" />
            ) : (
              <ArrowLeft className="size-5" />
            )}
            {t("previous")}
          </Button>

          <Button
            type="submit"
            size="lg"
            className="ds-text-blue-light ds-bg-blue-dark border ds-border-primary ds-text-medium ds-text-md px-7 py-6 flex items-center hover:bg-blue-dark-hover transition-colors duration-200"
          >
            {t("next")}
            {isArabic ? (
              <ArrowLeft className="size-5" />
            ) : (
              <ArrowRight className="size-5" />
            )}
          </Button>
        </div>

      </form>
       
    </div>
  );
}