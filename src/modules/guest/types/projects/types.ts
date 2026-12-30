import { UseFormRegisterReturn } from "react-hook-form";

export type Option = { value: string; label: string };

export interface FilterSelectProps {
    value: string;
    placeholder: string;
    options: Option[];
    name: string;
    registration?: UseFormRegisterReturn;
    onValueChange?: (value: string | null) => void;
}

export interface FilterFieldProps {
    label: string;
    name: string;
    value: string;
    placeholder: string;
    options: { value: string; label: string }[]; 
    registration?: UseFormRegisterReturn;
    onValueChange?: (value: string | null) => void;
}


export interface FormValues {
    city: string;
    priceRange: string;
    developer: string;
    projectStatus: string;
}

export interface ProjectPagination {
    page: number;
    pageSize: number;
    totalCount: number;
    totalPages: number;
}

export interface ProjectCardProps {
    id: string
    primaryImage: string
    price: number
    currency: string
    title: string
    location: string
    bathroomsCount: number
    bedroomsCount: number
    areaSize: number
    status: string
}


