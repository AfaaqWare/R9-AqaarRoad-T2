"use client";
import { useTranslations } from "next-intl";
import { FormValues } from "@/modules/guest/types/projects/types";
import { FilterField } from "../../molecules/projects/FilterField";
import { Button } from "@/shared/components/ui/button";
import { useForm } from 'react-hook-form';

const initialValues: FormValues = {
    city: "",
    priceRange: "",
    developer: "",
    projectStatus: "",
};

export function SelectsPanel() {
    const t = useTranslations("guest.projects.selectPanel");
    const { register, handleSubmit } = useForm();
    return (
        <div className=" mx-auto w-full max-w-5xl rounded-xl border bg-bg-gold p-7 ">

            <form onSubmit={handleSubmit((data) => console.log(data))}>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-5 items-center">
                    <FilterField
                        label={t("city")}
                        placeholder={t("allCities")}
                        value={initialValues.city}
                        {...register("city")}
                        options={[
                            { value: "all", label: t("allCities") },
                        ]}
                    />
                    <FilterField
                        label={t("priceRange")}
                        placeholder={t("anyPrice")}
                        value={initialValues.priceRange}
                        {...register("priceRange")}
                        options={[{ value: "any", label: t("anyPrice") }]}
                    />
                    <FilterField
                        label={t("developer")}
                        placeholder={t("allDevelopers")}
                        value={initialValues.developer}
                        {...register("developer")}
                        options={[{ value: "all", label: t("allDevelopers") }]}
                    />
                    <FilterField
                        label={t("projectStatus")}
                        placeholder={t("all")}
                        value={initialValues.projectStatus}
                        {...register("projectStatus")}
                        options={[{ value: "all", label: t("all") }]}
                    />
                    <Button type="submit" className="mt-8 rounded-md py-5  text-white text-md font-bold bg-primary ">
                        {t("search")}
                    </Button>
                </div>
            </form>
        </div>
    );
}