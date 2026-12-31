
export interface UserProfile {
  id: number;
  email: string;
  full_name: string;
  profile_photo: string | null;
  phone: string;
  location: string;
  professional_title: string;
  bio: string;
  linkedin_url: string;
  portfolio_url: string;
  created_at: string;
  updated_at: string;
}

export interface ProfileUpdateData {
  profile_photo?: File;
  phone?: string;
  location?: string;
  professional_title?: string;
  bio?: string;
  linkedin_url?: string;
  portfolio_url?: string;
}
