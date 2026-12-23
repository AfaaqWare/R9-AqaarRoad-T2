import { useApiMutation } from "@/shared/hooks/useApiMutation";
import { AddPropertyDetailsPayload, AddPropertyDetailsResponse } from "../types/AddPropertyDetails-types";
import { AddPropertyDetails } from "../api/AddPropertyDetails";


export  function useAddPropertyDetails() {
  return useApiMutation <AddPropertyDetailsPayload,AddPropertyDetailsResponse>({
    mutationFn : AddPropertyDetails,
  })
}
