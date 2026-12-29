import { useApiMutation } from "@/shared/hooks/useApiMutation";
import { AddPropertyDetailsPayload, AddPropertyDetailsResponse } from "../types/add-property-details.types";
import { AddPropertyDetails } from "../api/add-property-details";


export  function useAddPropertyDetails() {
  return useApiMutation <AddPropertyDetailsPayload,AddPropertyDetailsResponse>({
    mutationFn : AddPropertyDetails,
  })
}
