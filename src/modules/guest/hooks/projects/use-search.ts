"use client";

import { useState, type FormEvent } from "react";
import { useLocale } from "next-intl";
import { useRouter, useSearchParams } from "next/navigation";
import { CITY_LABELS, cityLabel } from "@/modules/properties/utils/constants";

export function useSearch() {
    const locale = useLocale();
    const router = useRouter();
    const searchParams = useSearchParams();
    const [city, setCity] = useState(searchParams.get("city") ?? "");

    const cityOptions = Object.keys(CITY_LABELS).map((value) => ({
        value,
        label: cityLabel(value, locale === "en" ? "en" : "ar"),
    }));

    function handleSearch(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const params = new URLSearchParams(searchParams.toString());
        if (city) params.set("city", city);
        else params.delete("city");
        params.delete("page");
        const query = params.toString();
        router.push(query ? `/projects?${query}` : "/projects");
    }

    return { handleSearch, city, setCity, cityOptions };
}
