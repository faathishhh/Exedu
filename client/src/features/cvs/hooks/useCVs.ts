import { useQuery } from "@tanstack/react-query";
import { cvService } from "../services/cv.service";

export function useCVs() {
  return useQuery({
    queryKey: ["cvs"],
    queryFn: cvService.getCVs,
    staleTime: 60 * 1000,
  });
}

export function useCV(id: number) {
  return useQuery({
    queryKey: ["cv", id],
    queryFn: () => cvService.getCVById(id),
    enabled: Number.isInteger(id) && id > 0,
  });
}