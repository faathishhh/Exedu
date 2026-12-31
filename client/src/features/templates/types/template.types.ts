export interface CVTemplate {
  id: number;
  name: string;
  slug: string;
  description: string;
  category: string;
  preview_image: string | null;
  design_config: {
    layout?: string;
    colors?: {
      primary?: string;
      secondary?: string;
    };
    font?: string;
    columns?: number;
    sidebar?: boolean;
  };
  is_premium: boolean;
  is_active: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface TemplateFilters {
  search?: string;
  category?: string;
}