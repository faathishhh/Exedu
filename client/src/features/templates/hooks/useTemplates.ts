import { useQuery } from "@tanstack/react-query";
import { templateService } from "../services/template.service";

export function useTemplates() {
  return useQuery({
    queryKey: ["templates"],
    queryFn: templateService.getTemplates,
    staleTime: 5 * 60 * 1000,
  });
}