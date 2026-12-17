"use client";
import { useState } from "react";
import { PropertyFilterType } from "@/modules/favorite/types/property.types";
import { useFavorites } from "@/modules/favorite/hooks/useFavorites";

import PropertyFilters from "@/modules/favorite/components/molecules/PropertyFilters";
import PropertiesGrid from "@/modules/favorite/components/organisms/PropertiesGrid";

import Text from "@/shared/components/atoms/Text";

import { useRemoveFavorite } from "@/modules/favorite/hooks/useRemoveFavorite";
import { useTranslations } from "next-intl";

function FavoritesPage() {
  const t = useTranslations("user.favorites.property-filters");

  const [selectedFilter, setSelectedFilter] = useState<PropertyFilterType>("all");

  const { data, isLoading, isError, error } = useFavorites();

  const favoriteProperties = data?.items ?? [];

  const filteredProperties =
    selectedFilter === "all"
      ? favoriteProperties
      : favoriteProperties.filter(
          property => property.propertyType.toLowerCase() === selectedFilter
        );

  const removeFavorite = useRemoveFavorite();

  const handleRemoveFavorite = (propertyId: string) => {
    removeFavorite.mutate(propertyId);
  };

  if (isLoading) {
    return (
      <div className="container py-10">
        <Text>{t("loading")}</Text>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="container py-10">
        <Text color="error">{error.message || t("error")}</Text>
      </div>
    );
  }

  return (
    <div className="container space-y-10">
      <PropertyFilters
        selectedFilter={selectedFilter}
        onFilterChange={setSelectedFilter}
        resultsCount={filteredProperties.length}
      />
      {removeFavorite.isError && <Text color="error">{t("removeFavoriteError")}</Text>}

      <PropertiesGrid properties={filteredProperties} onRemoveFavorite={handleRemoveFavorite} />
    </div>
  );
}

export default FavoritesPage;
