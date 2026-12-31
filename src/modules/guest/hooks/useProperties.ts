import { useApiQuery } from "@/shared/hooks/useApiQuery";
import { Properties } from "../types/specialPropertyTypes";
import { listProperties } from "../api/listProperties";

export function useProperties() {
  return useApiQuery<Properties>({
    queryKey: ["properties"],
    queryFn: listProperties,
  });
}
