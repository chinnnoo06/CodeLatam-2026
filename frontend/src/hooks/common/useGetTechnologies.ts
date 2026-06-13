import { useQuery } from "@tanstack/react-query"
import { getTechnologiesService } from "@/services/client/catalog.service"

export const useGetTechnologies = () => {
  return useQuery({
    queryKey: ["technologies"],
    queryFn: getTechnologiesService,
    staleTime: 1000 * 60 * 60 * 12, // 12h (catálogo)
    retry: false
  })
}