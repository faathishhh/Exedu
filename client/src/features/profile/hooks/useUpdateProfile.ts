
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { profileService } from "../services/profile.service";
import type { ProfileUpdateData } from "../types/profile.types";

export function useUpdateProfile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: ProfileUpdateData) =>
      profileService.updateProfile(data),

    onSuccess: (updatedProfile) => {
      queryClient.setQueryData(["profile"], updatedProfile);
      queryClient.invalidateQueries({
        queryKey: ["dashboard-analytics"],
      });
    },
  });
}
