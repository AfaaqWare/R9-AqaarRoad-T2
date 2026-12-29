
export type MeasurementUnit = "SquareMeter" | "SquareFoot";
export interface AddPropertyDetailsPayload{
    title : string,
    description : string,
    country: string,
    city: string,
    state: string,
    address: string,
    postalCode: string | null,
    areaSize: number,
    areaUnit: MeasurementUnit,
    bedroomsCount: number | null,
    bathroomsCount: number | null,
}

export interface AddPropertyDetailsResponse {
    id: string;
    title: string;
    city: string;
    state: string;
    description: string;
}
