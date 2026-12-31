import { useQuery } from "@tanstack/react-query";
import { analyticsService } from "../services/analytics.service";

export function useAnalytics() {
  return useQuery({
    queryKey: ["dashboard-analytics"],
    queryFn: analyticsService.getDashboardAnalytics,
    staleTime: 60 * 1000,
  });
}