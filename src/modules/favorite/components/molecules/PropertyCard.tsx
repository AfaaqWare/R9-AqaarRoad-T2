"use client";
import Text from "@/shared/components/atoms/Text";
import { Bath, MapPin, BedDouble, Ruler, HeartIcon } from "lucide-react";
import Image from "next/image";

import { FavoriteProperty } from "@/modules/favorite/types/favoite.types";
import { favairte1 } from "@/assets/images/images";

interface Props {
  property: FavoriteProperty;
  onRemoveFavorite: (id: string) => void;
}

function PropertyCard({ property, onRemoveFavorite }: Props) {
  return (
    <div className="ds-bg-primary-200 ds-radius-md overflow-hidden">
      <div className="relative h-64 w-full">
        <Image
          src={property.primaryImage || favairte1}
          alt={property.title}
          fill
          className="object-cover"
        />

        {property.state && (
          <div className="ds-bg-stats-green ds-radius-lg absolute top-3 left-3 px-3 py-1">
            <Text size="sm" color="white">
              {property.status}
            </Text>
          </div>
        )}

        <div className="ds-bg-stats-blue-soft ds-radius-md ds-border-secondary absolute right-3 bottom-3 border px-3 py-1">
          <Text size="sm">
            {property.price.toLocaleString()}
            {property.currency}
          </Text>
        </div>

        <button
          onClick={() => onRemoveFavorite(property.propertyId)}
          aria-label="Remove from favorites"
          className="ds-bg-primary-200 ds-radius-full absolute top-3 right-3 p-2"
        >
          <HeartIcon size={20} className="fill-red-500 text-red-500" />
        </button>
      </div>

      <div className="space-y-3 p-5">
        <Text size="md">{property.title}</Text>

        <div className="flex items-center gap-1">
          <MapPin size={18} />
          <Text size="sm">{property.city}</Text>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1">
            <Bath size={18} />
            <Text size="sm">{property.bathroomsCount} حمام</Text>
          </div>

          <div className="flex items-center gap-1">
            <BedDouble size={18} />
            <Text size="sm">{property.bedroomsCount} غرف</Text>
          </div>

          <div className="flex items-center gap-1">
            <Ruler size={18} />
            <Text size="sm">{property.areaSize} م²</Text>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PropertyCard;
