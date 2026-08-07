import { useQuery } from "@tanstack/react-query"
import { getTechnologiesService } from "@/services/client/catalog.service"

export const useGetTechnologies = () => {
  return useQuery({
    queryKey: ["technologies"],
    queryFn: getTechnologiesService,
    staleTime: 1000 * 60 * 60 * 12, // 12h (catálogo)
    gcTime: 1000 * 60 * 60 * 24, // el gc nunca debe ser menor al stale o el caché se descarta antes de vencer
    retry: false
  })
}