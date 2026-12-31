
export interface CVSectionBase {
  id: number;
  cv: number;
  display_order: number;
  created_at: string;
  updated_at: string;
}

export interface Education extends CVSectionBase {
  institution: string;
  degree: string;
  field_of_study: string;
  start_date: string | null;
  end_date: string | null;
  currently_studying: boolean;
  description: string;
}

export interface Experience extends CVSectionBase {
  company: string;
  job_title: string;
  employment_type: string;
  location: string;
  start_date: string | null;
  end_date: string | null;
  currently_working: boolean;
  description: string;
}

export interface Skill extends CVSectionBase {
  name: string;
  level: "beginner" | "intermediate" | "advanced" | "expert";
}

export interface Project extends CVSectionBase {
  name: string;
  role: string;
  description: string;
  technologies: string;
  project_url: string;
  start_date: string | null;
  end_date: string | null;
}

export interface Certification extends CVSectionBase {
  name: string;
  issuing_organization: string;
  issue_date: string | null;
  expiry_date: string | null;
  credential_id: string;
  credential_url: string;
}

export type CVSectionRecord =
  | Education
  | Experience
  | Skill
  | Project
  | Certification;

export type SectionType =
  | "education"
  | "experience"
  | "skills"
  | "projects"
  | "certifications";

export type SectionPayload<T extends CVSectionRecord> = Omit<
  T,
  "id" | "cv" | "display_order" | "created_at" | "updated_at"
>;
