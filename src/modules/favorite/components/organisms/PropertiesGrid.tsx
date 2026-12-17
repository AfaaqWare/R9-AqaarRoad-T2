import PropertyCard from "../molecules/PropertyCard";
import { FavoriteProperty } from "@/modules/favorite/types/favoite.types";
import Emptystatefavoite from "./Emptystatefavoite";

interface Props {
  properties: FavoriteProperty[];
  onRemoveFavorite: (id: string) => void;
}

export default function PropertiesGrid({ properties, onRemoveFavorite }: Props) {
  if (properties.length === 0) {
    return <Emptystatefavoite />;
  }

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {properties.map(property => (
        <PropertyCard
          key={property.propertyId}
          property={property}
          onRemoveFavorite={onRemoveFavorite}
        />
      ))}
    </div>
  );
}
