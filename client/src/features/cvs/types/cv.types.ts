
import type { CVTemplate } from "../../templates/types/template.types";

export type CVStatus = "draft" | "published";

export interface CV {
  id: number;
  title: string;
  professional_title: string;
  slug: string;
  status: CVStatus;
  is_public: boolean;
  template: number | null;
  template_details?: CVTemplate | null;
  created_at: string;
  updated_at: string;
}

export interface CreateCVData {
  title: string;
  professional_title?: string;
  template: number;
}
