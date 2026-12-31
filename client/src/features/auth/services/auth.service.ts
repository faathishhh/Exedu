
import api from "../../../lib/axios";

import type {
  AuthResponse,
  LoginCredentials,
  RegisterData,
  User,
  AccountSettingsData,
  AccountSettingsResponse,
  ChangePasswordData,
  ChangePasswordResponse,
  UserPreferences,
  DeleteAccountResponse,
} from "../types/auth.types";

export const authService = {
  // LOGIN
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>(
      "/auth/login/",
      credentials
    );

    return response.data;
  },

  // REGISTER
  async register(data: RegisterData): Promise<User> {
    const response = await api.post<User>(
      "/auth/register/",
      data
    );

    return response.data;
  },

  // CURRENT USER
  async getCurrentUser(): Promise<User> {
    const response = await api.get<User>("/auth/me/");
    return response.data;
  },

  // LOGOUT
  async logout(): Promise<void> {
    await api.post("/auth/logout/");
  },

  // GET ACCOUNT SETTINGS
  async getAccountSettings(): Promise<User> {
    const response = await api.get<User>("/auth/settings/");
    return response.data;
  },

  // UPDATE ACCOUNT SETTINGS
  async updateAccountSettings(
    data: AccountSettingsData
  ): Promise<AccountSettingsResponse> {
    const response = await api.patch<AccountSettingsResponse>(
      "/auth/settings/",
      data
    );

    return response.data;
  },

  // CHANGE PASSWORD
  async changePassword(
    data: ChangePasswordData
  ): Promise<ChangePasswordResponse> {
    const response = await api.post<ChangePasswordResponse>(
      "/auth/change-password/",
      data
    );

    return response.data;
  },

  // GET PREFERENCES
  async getPreferences(): Promise<UserPreferences> {
    const response = await api.get<UserPreferences>(
      "/auth/preferences/"
    );

    return response.data;
  },

  // UPDATE PREFERENCES
  async updatePreferences(
    data: Partial<UserPreferences>
  ): Promise<UserPreferences> {
    const response = await api.patch<UserPreferences>(
      "/auth/preferences/",
      data
    );

    return response.data;
  },

  // DELETE ACCOUNT
  async deleteAccount(
    password: string
  ): Promise<DeleteAccountResponse> {
    const response = await api.delete<DeleteAccountResponse>(
      "/auth/delete-account/",
      {
        data: { password },
      }
    );

    return response.data;
  },
};
