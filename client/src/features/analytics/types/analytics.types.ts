export interface CVStatistics {
  total_cvs: number;
  draft_cvs: number;
  published_cvs: number;
  private_published_cvs: number;
}

export interface CVAnalytics {
  id: number;
  title: string;
  slug: string;
  status: "draft" | "published";
  is_public: boolean;
  total_views: number;
  created_at: string;
  updated_at: string;
}

export interface DailyView {
  date: string;
  views: number;
}

export interface ProfileCompletion {
  percentage: number;
  completed_fields: number;
  total_fields: number;
}

export interface RecentActivity {
  id: number;
  activity_type:
    | "cv_created"
    | "cv_updated"
    | "cv_published"
    | "cv_downloaded";
  activity_label: string;
  description: string;
  created_at: string;
}

export interface DashboardAnalytics {
  cv_statistics: CVStatistics;
  total_views: number;
  cv_analytics: CVAnalytics[];
  daily_views: DailyView[];
  profile_completion: ProfileCompletion;
  recent_activities: RecentActivity[];
}