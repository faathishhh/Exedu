
import { Navigate, Route, Routes } from "react-router-dom";

import HomePage from "../pages/HomePage";
import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";
import DashboardPage from "../pages/DashboardPage";
import CVListPage from "../pages/CVListPage";
import TemplateGalleryPage from "../pages/TemplateGalleryPage";
import CVBuilderPage from "../pages/CVBuilderPage";
import ProfilePage from "../pages/ProfilePage";
import PublicCVPage from "../pages/PublicCVPage";
import AnalyticsPage from "../pages/AnalyticsPage";
import SettingsPage from "../pages/SettingsPage";
import UserGuidePage from "../pages/UserGuidePage";

import ProtectedRoute from "../components/auth/ProtectedRoute";

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* Public CV Route - No Login Required */}
      <Route path="/cv/:slug" element={<PublicCVPage />} />

      {/* Protected Routes */}
      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/cvs" element={<CVListPage />} />
        <Route path="/templates" element={<TemplateGalleryPage />} />
        <Route path="/cv-builder/:cvId" element={<CVBuilderPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/analytics" element={<AnalyticsPage />} />
        <Route path="/settings" element={<SettingsPage />} />

        {/* User Documentation */}
        <Route path="/user-guide" element={<UserGuidePage />} />
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
