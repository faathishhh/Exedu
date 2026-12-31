
import api from "../../../lib/axios";
import type {
  UserProfile,
  ProfileUpdateData,
} from "../types/profile.types";

export const profileService = {
  async getProfile(): Promise<UserProfile> {
    const response = await api.get<UserProfile>("/profile/");
    return response.data;
  },

  async updateProfile(data: ProfileUpdateData): Promise<UserProfile> {
    if (data.profile_photo) {
      const formData = new FormData();

      Object.entries(data).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          if (value instanceof File) {
            formData.append(key, value);
          } else {
            formData.append(key, String(value));
          }
        }
      });

      const response = await api.patch<UserProfile>(
        "/profile/",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      return response.data;
    }

    const response = await api.patch<UserProfile>("/profile/", data);
    return response.data;
  },
};
