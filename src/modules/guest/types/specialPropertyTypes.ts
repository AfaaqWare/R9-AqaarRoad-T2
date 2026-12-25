import { StaticImport } from "next/dist/shared/lib/get-img-props";

export interface Properties {
    items:      PropertiesResponse[];
    page:       number;
    pageSize:   number;
    totalCount: number;
    totalPages: number;
}

export interface PropertiesResponse {
    id:             string;
    title:          string;
    purpose:        Purpose;
    status:         Status;
    propertyType:   string;
    price:          number;
    currency:       Currency;
    areaSize:       number;
    areaUnit:       AreaUnit;
    rentPeriod:     null | string;
    bedroomsCount:  number;
    bathroomsCount: number;
    primaryImage:   string | StaticImport;
    city:           string;
    state:          string;
    publishedAtUtc: Date;
    isFavorited:    null;
}

export type AreaUnit = "SquareMeter" | "SquareFoot";

export type Currency = "EGP" | "SAR";

export type Purpose = "Sale" | "Rent";

export type Status = "Available";


export interface CarouselPropertyProps {
  header?: React.ReactNode;
}

export interface SpecialPropertyCardProps {
  property: PropertiesResponse;
}

export interface HeartButtonProps {
  propertyId: number | string;
  isFavorited: boolean | null; 
}

export interface HeartResponse {
    propertyId:     string;
    favoritedAtUtc: Date;
}
