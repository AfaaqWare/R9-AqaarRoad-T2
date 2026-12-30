"use client";
import { useTranslations } from "next-intl";
import { FilterField } from "../../molecules/projects/FilterField";
import { Button } from "@/shared/components/ui/button";
import { useSearch } from "@/modules/guest/hooks/projects/use-search";

export function SelectsPanel() {
    const t = useTranslations("guest.projects.selectPanel");
    const { handleSearch, city, setCity, cityOptions } = useSearch();

    return (
        <div className=" mx-auto w-full max-w-5xl rounded-xl border bg-bg-gold p-7 ">

            <form onSubmit={handleSearch}>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-5 items-center">
                    <FilterField
                        label={t("city")}
                        name="city"
                        placeholder={t("allCities")}
                        value={city}
                        onValueChange={(value) => setCity(value ?? "")}
                        options={cityOptions}
                    />
                    <FilterField
                        label={t("priceRange")}
                        name="priceRange"
                        placeholder={t("anyPrice")}
                        value=""
                        options={[{ value: "any", label: t("anyPrice") }]}
                    />
                    <FilterField
                        label={t("developer")}
                        name="developer"
                        placeholder={t("allDevelopers")}
                        value=""
                        options={[{ value: "all", label: t("allDevelopers") }]}
                    />
                    <FilterField
                        label={t("projectStatus")}
                        name="projectStatus"
                        placeholder={t("all")}
                        value=""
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
