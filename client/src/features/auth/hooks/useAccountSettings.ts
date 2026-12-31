
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { authService } from "../services/auth.service";
import type {
  AccountSettingsData,
  ChangePasswordData,
  UserPreferences,
} from "../types/auth.types";

export function useAccountSettings() {
  return useQuery({
    queryKey: ["account-settings"],
    queryFn: authService.getAccountSettings,
    staleTime: 60 * 1000,
  });
}

export function useUpdateAccountSettings() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: AccountSettingsData) =>
      authService.updateAccountSettings(data),

    onSuccess: (response) => {
      queryClient.setQueryData(["account-settings"], response.user);
      queryClient.setQueryData(["current-user"], response.user);
      queryClient.invalidateQueries({ queryKey: ["dashboard-analytics"] });
    },
  });
}

export function useChangePassword() {
  return useMutation({
    mutationFn: (data: ChangePasswordData) =>
      authService.changePassword(data),
  });
}

export function usePreferences() {
  return useQuery({
    queryKey: ["account-preferences"],
    queryFn: authService.getPreferences,
    staleTime: 60 * 1000,
  });
}

export function useUpdatePreferences() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: Partial<UserPreferences>) =>
      authService.updatePreferences(data),

    onSuccess: (preferences) => {
      queryClient.setQueryData(["account-preferences"], preferences);
    },
  });
}

export function useDeleteAccount() {
  return useMutation({
    mutationFn: (password: string) =>
      authService.deleteAccount(password),
  });
}
