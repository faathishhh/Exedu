import api from "../../../lib/axios";

import type {
  DashboardAnalytics,
} from "../types/analytics.types";

export const analyticsService = {
  async getDashboardAnalytics(): Promise<DashboardAnalytics> {
    const response = await api.get<DashboardAnalytics>(
      "/analytics/dashboard/"
    );

    return response.data;
  },
};