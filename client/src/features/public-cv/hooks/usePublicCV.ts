
import { useQuery } from "@tanstack/react-query";

import { publicCVService } from "../services/public-cv.service";

export function usePublicCV(slug: string) {
  return useQuery({
    queryKey: ["public-cv", slug],
    queryFn: () => publicCVService.getPublicCV(slug),
    enabled: Boolean(slug),
    retry: 1,
    staleTime: 60 * 1000,
  });
}
