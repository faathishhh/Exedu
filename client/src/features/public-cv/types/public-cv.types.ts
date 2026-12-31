
export interface PublicCVProfile {
  full_name: string;
  email: string;
  profile_photo: string | null;
  phone: string;
  location: string;
  professional_title: string;
  bio: string;
  linkedin_url: string;
  portfolio_url: string;
}

export interface PublicCVEducation {
  id: number;
  institution: string;
  degree: string;
  field_of_study?: string;
  start_date?: string;
  end_date?: string;
  description?: string;
}

export interface PublicCVExperience {
  id: number;
  company: string;
  position: string;
  location?: string;
  start_date?: string;
  end_date?: string;
  description?: string;
  is_current?: boolean;
}

export interface PublicCVSkill {
  id: number;
  name: string;
  category?: string;
  proficiency?: string;
}

export interface PublicCVProject {
  id: number;
  name: string;
  description?: string;
  technologies?: string;
  project_url?: string;
  start_date?: string;
  end_date?: string;
}

export interface PublicCVCertification {
  id: number;
  name: string;
  issuing_organization?: string;
  issue_date?: string;
  credential_url?: string;
}

export interface PublicCVTemplate {
  id: number;
  name: string;
  description?: string;
  design_config?: {
    layout?: string;
    colors?: {
      primary?: string;
      secondary?: string;
    };
    font?: string;
    columns?: number;
    sidebar?: boolean;
  };
}

export interface PublicCV {
  id: number;
  title: string;
  professional_title: string;
  slug: string;
  full_name: string;
  profile?: PublicCVProfile;
  template_details: PublicCVTemplate | null;
  education: PublicCVEducation[];
  experience: PublicCVExperience[];
  skills: PublicCVSkill[];
  projects: PublicCVProject[];
  certifications: PublicCVCertification[];
}
