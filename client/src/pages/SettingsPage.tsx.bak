import ExeduTheme from "./ExeduTheme";
import { useEffect, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import {
  UserRound,
  ShieldCheck,
  Bell,
  Eye,
  Trash2,
  Save,
  LoaderCircle,
  LockKeyhole,
  ChevronRight,
  Mail,
  Sparkles,
  LayoutDashboard,
  AlertTriangle,
  EyeOff,
  Settings2,
  Shield,
  type LucideIcon,
} from "lucide-react";

import Sidebar from "../components/layout/Sidebar";
import Header from "../components/layout/Header";
import { useAuth } from "../features/auth/context/AuthContext";

import {
  useAccountSettings,
  useUpdateAccountSettings,
  useChangePassword,
  usePreferences,
  useUpdatePreferences,
  useDeleteAccount,
} from "../features/auth/hooks/useAuthSettings";

import type { UserPreferences } from "../features/auth/types/auth.types";

// ==========================================
// SETTINGS NAVIGATION
// ==========================================

const settingsSections = [
  { id: "account", label: "Account", icon: UserRound },
  { id: "security", label: "Security", icon: ShieldCheck },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "privacy", label: "Privacy", icon: Eye },
];

// ==========================================
// SHARED SECTION HEADING
// Declared outside SettingsPage to prevent
// input and component remounting.
// ==========================================

function SectionHeading({
  icon: Icon,
  title,
  description,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
}) {
  return (
    <div className="mb-7 flex items-start gap-4">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#F0EEFF] text-[#6255E7]">
        <Icon size={21} />
      </div>

      <div>
        <h2 className="text-base font-bold tracking-tight text-[#17182B]">
          {title}
        </h2>

        <p className="mt-1 text-sm leading-6 text-gray-500">
          {description}
        </p>
      </div>
    </div>
  );
}

// ==========================================
// SHARED INPUT FIELD
// ==========================================

function Field({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
  required = true,
  minLength,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  placeholder?: string;
  required?: boolean;
  minLength?: number;
}) {
  return (
    <div>
      <label className="mb-2 block text-xs font-semibold text-gray-700">
        {label}
      </label>

      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder || label}
        required={required}
        minLength={minLength}
        className="w-full rounded-xl border border-gray-200 bg-[#FAFAFD] px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 hover:border-gray-300 focus:border-[#6255E7] focus:bg-white focus:ring-4 focus:ring-violet-100"
      />
    </div>
  );
}

// ==========================================
// SHARED PASSWORD FIELD
// ==========================================

function PasswordField({
  label,
  value,
  onChange,
  visible,
  onToggle,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  visible: boolean;
  onToggle: () => void;
}) {
  return (
    <div>
      <label className="mb-2 block text-xs font-semibold text-gray-700">
        {label}
      </label>

      <div className="relative">
        <input
          type={visible ? "text" : "password"}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          required
          minLength={label === "Current Password" ? undefined : 8}
          className="w-full rounded-xl border border-gray-200 bg-[#FAFAFD] px-4 py-3 pr-12 text-sm outline-none transition focus:border-[#6255E7] focus:bg-white focus:ring-4 focus:ring-violet-100"
        />

        <button
          type="button"
          onClick={onToggle}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#6255E7]"
          aria-label={visible ? "Hide password" : "Show password"}
        >
          {visible ? <EyeOff size={17} /> : <Eye size={17} />}
        </button>
      </div>
    </div>
  );
}

// ==========================================
// SHARED TOGGLE
// ==========================================

function Toggle({
  label,
  description,
  checked,
  onChange,
  disabled = false,
}: {
  label: string;
  description: string;
  checked: boolean;
  onChange: (value: boolean) => void;
  disabled?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-gray-100 py-5 last:border-0">
      <div>
        <p className="text-sm font-semibold text-gray-800">
          {label}
        </p>

        <p className="mt-1 text-xs leading-5 text-gray-500">
          {description}
        </p>
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 shrink-0 rounded-full transition disabled:opacity-50 ${
          checked ? "bg-[#6255E7]" : "bg-gray-300"
        }`}
      >
        <span
          className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow-sm transition-all ${
            checked ? "left-6" : "left-1"
          }`}
        />
      </button>
    </div>
  );
}

// ==========================================
// SETTINGS PAGE
// ==========================================

export default function SettingsPage() {
  const { user, updateUser, logout } = useAuth();
  const navigate = useNavigate();

  // API QUERIES
  const accountQuery = useAccountSettings();
  const preferencesQuery = usePreferences();

  // API MUTATIONS
  const updateAccount = useUpdateAccountSettings();
  const changePassword = useChangePassword();
  const updatePreferences = useUpdatePreferences();
  const deleteAccount = useDeleteAccount();

  // ACCOUNT STATE
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  // PASSWORD STATE
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // DELETE ACCOUNT STATE
  const [deletePassword, setDeletePassword] = useState("");
  const [showDeleteConfirmation, setShowDeleteConfirmation] =
    useState(false);

  // NAVIGATION STATE
  const [activeSection, setActiveSection] = useState("account");

  // ==========================================
  // LOAD ACCOUNT INFORMATION
  // ==========================================

  useEffect(() => {
    if (accountQuery.data) {
      setName(accountQuery.data.full_name);
      setEmail(accountQuery.data.email);
    }
  }, [accountQuery.data]);

  const preferences = preferencesQuery.data;

  // ==========================================
  // ACCOUNT UPDATE
  // ==========================================

  const handleAccountUpdate = async (event: FormEvent) => {
    event.preventDefault();

    if (!name.trim() || !email.trim()) {
      toast.error("Please complete all account fields.");
      return;
    }

    const toastId = toast.loading("Updating account details...");

    try {
      const response = await updateAccount.mutateAsync({
        full_name: name.trim(),
        email: email.trim(),
      });

      updateUser(response.user);

      toast.success("Account details updated successfully!", {
        id: toastId,
      });
    } catch {
      toast.error(
        "Unable to update account details. Please check your information.",
        { id: toastId }
      );
    }
  };

  // ==========================================
  // PASSWORD UPDATE
  // ==========================================

  const handlePasswordUpdate = async (event: FormEvent) => {
    event.preventDefault();

    if (!currentPassword || !newPassword || !confirmPassword) {
      toast.error("Please complete all password fields.");
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error("Your new passwords do not match.");
      return;
    }

    if (newPassword.length < 8) {
      toast.error("Your new password must contain at least 8 characters.");
      return;
    }

    if (currentPassword === newPassword) {
      toast.error(
        "Your new password must be different from your current password."
      );
      return;
    }

    const toastId = toast.loading("Updating your password...");

    try {
      await changePassword.mutateAsync({
        current_password: currentPassword,
        new_password: newPassword,
        confirm_password: confirmPassword,
      });

      toast.success(
        "Password changed successfully. Please log in again.",
        {
          id: toastId,
          duration: 3500,
        }
      );

      logout();
      navigate("/login", { replace: true });
    } catch {
      toast.error(
        "Password update failed. Check your current password.",
        { id: toastId }
      );
    }
  };

  // ==========================================
  // PREFERENCES UPDATE
  // ==========================================

  const handlePreferenceChange = async (
    data: Partial<UserPreferences>
  ) => {
    const toastId = toast.loading("Saving your preferences...");

    try {
      await updatePreferences.mutateAsync(data);

      toast.success("Preferences saved successfully!", {
        id: toastId,
      });
    } catch {
      toast.error("Unable to save preferences. Please try again.", {
        id: toastId,
      });
    }
  };

  // ==========================================
  // ACCOUNT DELETION
  // ==========================================

  const handleDeleteAccount = async (event: FormEvent) => {
    event.preventDefault();

    if (!deletePassword.trim()) {
      toast.error("Please enter your password to continue.");
      return;
    }

    const toastId = toast.loading("Deleting your account...");

    try {
      await deleteAccount.mutateAsync(deletePassword);

      toast.success("Your account has been deleted successfully.", {
        id: toastId,
        duration: 3000,
      });

      logout();
      navigate("/register", { replace: true });
    } catch {
      toast.error(
        "Account deletion failed. Please check your password.",
        { id: toastId }
      );
    }
  };

  // ==========================================
  // SETTINGS NAVIGATION
  // ==========================================

  const goToSection = (id: string) => {
    setActiveSection(id);

    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  // ==========================================
  // SHARED BUTTON STYLE
  // ==========================================

  const saveButtonClass =
    "inline-flex items-center justify-center gap-2 rounded-xl bg-[#6255E7] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-200 transition hover:-translate-y-0.5 hover:bg-[#5144D5] disabled:cursor-not-allowed disabled:opacity-50";

  // ==========================================
  // LOADING STATE
  // ==========================================

  if (accountQuery.isLoading || preferencesQuery.isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F7F8FC]">
        <LoaderCircle
          className="animate-spin text-[#6255E7]"
          size={32}
        />
      </div>
    );
  }

  // ==========================================
  // ERROR STATE
  // ==========================================

  if (
    accountQuery.isError ||
    preferencesQuery.isError ||
    !preferences
  ) {
    return (
      <div className="min-h-screen bg-[#F7F8FC]">
        <Sidebar />

        <div className="p-4 md:ml-[260px] md:p-8">
          <Header />

          <div className="mt-10 rounded-2xl border border-red-100 bg-white p-8 text-center">
            <AlertTriangle
              className="mx-auto mb-3 text-red-500"
              size={30}
            />

            <h2 className="font-bold text-gray-800">
              Unable to load settings
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Please check your connection and try again.
            </p>

            <button
              onClick={() => {
                accountQuery.refetch();
                preferencesQuery.refetch();
              }}
              className="mt-5 rounded-xl bg-[#6255E7] px-5 py-3 text-sm font-semibold text-white"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ==========================================
  // MAIN PAGE
  // ==========================================

  return (
    <div className="min-h-screen bg-[#F7F8FC]">
      <Sidebar />

      <div className="min-h-screen min-w-0 md:ml-[260px]">
        <Header />

        <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-9 lg:py-9">

          {/* HERO */}
          <section className="relative mb-8 overflow-hidden rounded-[28px] bg-gradient-to-br from-[#211B4B] via-[#30236E] to-[#6255E7] p-6 text-white shadow-xl shadow-violet-200 sm:p-9">
            <ExeduTheme />
            <div className="pointer-events-none absolute -right-20 -top-28 h-72 w-72 rounded-full border-[35px] border-white/5" />

            <div className="pointer-events-none absolute -bottom-32 right-28 h-64 w-64 rounded-full bg-violet-300/10 blur-3xl" />

            <div className="relative z-10 max-w-xl">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-violet-100">
                <Sparkles size={13} />
                Workspace preferences
              </div>

              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Your space.
                <br />
                Your preferences.
              </h1>

              <p className="mt-4 max-w-md text-sm leading-7 text-violet-100/80">
                Make EXEDU feel like yours. Manage your identity, protect
                your account and personalize your workspace.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/20 bg-white/15 text-lg font-bold">
                  {user?.full_name?.charAt(0)?.toUpperCase() || "U"}
                </div>

                <div>
                  <p className="text-sm font-semibold">
                    {user?.full_name || "EXEDU User"}
                  </p>

                  <p className="mt-0.5 text-xs text-violet-200">
                    {user?.email || ""}
                  </p>
                </div>
              </div>
            </div>

            <div className="absolute bottom-8 right-9 hidden h-36 w-36 items-center justify-center rounded-full border border-white/10 bg-white/5 lg:flex">
              <Settings2
                size={68}
                strokeWidth={1}
                className="text-white/40"
              />
            </div>
          </section>

          <div className="grid items-start gap-7 lg:grid-cols-[235px_minmax(0,1fr)]">

            {/* SETTINGS NAVIGATION */}
            <aside className="lg:sticky lg:top-6">
              <div className="rounded-2xl border border-gray-100 bg-white p-3 shadow-sm">
                <p className="px-3 pb-3 pt-2 text-[10px] font-bold uppercase tracking-[0.18em] text-gray-400">
                  Settings menu
                </p>

                <div className="grid grid-cols-2 gap-1 lg:grid-cols-1">
                  {settingsSections.map((section) => {
                    const Icon = section.icon;
                    const active = activeSection === section.id;

                    return (
                      <button
                        key={section.id}
                        onClick={() => goToSection(section.id)}
                        className={`flex items-center justify-between rounded-xl px-3 py-3 text-left text-sm font-semibold transition ${
                          active
                            ? "bg-[#F0EEFF] text-[#6255E7]"
                            : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <Icon size={17} />
                          {section.label}
                        </span>

                        {active && <ChevronRight size={15} />}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-4 rounded-xl bg-[#F8F7FF] p-4">
                  <Shield size={19} className="text-[#6255E7]" />

                  <p className="mt-3 text-xs font-bold text-gray-800">
                    Your account matters
                  </p>

                  <p className="mt-1 text-[11px] leading-5 text-gray-500">
                    Keep your information accurate and your account secure.
                  </p>
                </div>
              </div>
            </aside>

            {/* MAIN SETTINGS */}
            <div className="min-w-0 space-y-6">

              {/* ACCOUNT */}
              <section
                id="account"
                className="scroll-mt-6 rounded-[24px] border border-gray-100 bg-white p-5 shadow-sm sm:p-8"
              >
                <SectionHeading
                  icon={UserRound}
                  title="Personal information"
                  description="Update the details associated with your EXEDU account."
                />

                <form onSubmit={handleAccountUpdate} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field
                      label="Full Name"
                      value={name}
                      onChange={setName}
                      placeholder="Your full name"
                    />

                    <Field
                      label="Email Address"
                      value={email}
                      onChange={setEmail}
                      type="email"
                      placeholder="you@example.com"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-5">
                    <p className="text-xs text-gray-400">
                      Your account information is private.
                    </p>

                    <button
                      type="submit"
                      disabled={updateAccount.isPending}
                      className={saveButtonClass}
                    >
                      {updateAccount.isPending ? (
                        <LoaderCircle size={16} className="animate-spin" />
                      ) : (
                        <Save size={16} />
                      )}

                      Save Changes
                    </button>
                  </div>
                </form>
              </section>

              {/* SECURITY */}
              <section
                id="security"
                className="scroll-mt-6 rounded-[24px] border border-gray-100 bg-white p-5 shadow-sm sm:p-8"
              >
                <SectionHeading
                  icon={ShieldCheck}
                  title="Security center"
                  description="Change your password to keep your account protected."
                />

                <form onSubmit={handlePasswordUpdate} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <PasswordField
                      label="Current Password"
                      value={currentPassword}
                      onChange={setCurrentPassword}
                      visible={showCurrentPassword}
                      onToggle={() =>
                        setShowCurrentPassword(!showCurrentPassword)
                      }
                    />

                    <div className="hidden sm:block" />

                    <PasswordField
                      label="New Password"
                      value={newPassword}
                      onChange={setNewPassword}
                      visible={showNewPassword}
                      onToggle={() =>
                        setShowNewPassword(!showNewPassword)
                      }
                    />

                    <PasswordField
                      label="Confirm New Password"
                      value={confirmPassword}
                      onChange={setConfirmPassword}
                      visible={showConfirmPassword}
                      onToggle={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                    />
                  </div>

                  <div className="flex items-start gap-2 rounded-xl bg-[#F8F7FF] p-4 text-xs leading-5 text-gray-500">
                    <LockKeyhole
                      size={16}
                      className="mt-0.5 shrink-0 text-[#6255E7]"
                    />

                    Use at least 8 characters. You will be logged out
                    after a successful password change.
                  </div>

                  <button
                    type="submit"
                    disabled={changePassword.isPending}
                    className={saveButtonClass}
                  >
                    {changePassword.isPending ? (
                      <LoaderCircle size={16} className="animate-spin" />
                    ) : (
                      <LockKeyhole size={16} />
                    )}

                    Update Password
                  </button>
                </form>
              </section>

              {/* NOTIFICATIONS */}
              <section
                id="notifications"
                className="scroll-mt-6 rounded-[24px] border border-gray-100 bg-white p-5 shadow-sm sm:p-8"
              >
                <SectionHeading
                  icon={Bell}
                  title="Notification preferences"
                  description="Choose how and when EXEDU communicates with you."
                />

                <div className="space-y-1">
                  <Toggle
                    label="Email Notifications"
                    description="Receive important account and activity notifications."
                    checked={preferences.email_notifications}
                    disabled={updatePreferences.isPending}
                    onChange={(value) =>
                      handlePreferenceChange({
                        email_notifications: value,
                      })
                    }
                  />

                  <Toggle
                    label="Weekly Summary"
                    description="Get a summary of your CV activity every week."
                    checked={preferences.weekly_summary_emails}
                    disabled={updatePreferences.isPending}
                    onChange={(value) =>
                      handlePreferenceChange({
                        weekly_summary_emails: value,
                      })
                    }
                  />

                  <Toggle
                    label="Product Updates"
                    description="Hear about new features and improvements to EXEDU."
                    checked={preferences.product_updates}
                    disabled={updatePreferences.isPending}
                    onChange={(value) =>
                      handlePreferenceChange({
                        product_updates: value,
                      })
                    }
                  />
                </div>
              </section>

              {/* PRIVACY */}
              <section
                id="privacy"
                className="scroll-mt-6 rounded-[24px] border border-gray-100 bg-white p-5 shadow-sm sm:p-8"
              >
                <SectionHeading
                  icon={Eye}
                  title="Privacy & workspace"
                  description="Customize your visibility and preferred starting page."
                />

                <div className="space-y-5">

                  {/* PROFILE VISIBILITY */}
                  <div className="rounded-2xl border border-gray-100 p-4">
                    <div className="mb-3 flex items-center gap-3">
                      <div className="rounded-xl bg-[#F0EEFF] p-2.5 text-[#6255E7]">
                        <Eye size={18} />
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-gray-800">
                          Profile Visibility
                        </p>

                        <p className="mt-1 text-xs text-gray-500">
                          Choose your preferred profile privacy setting.
                        </p>
                      </div>
                    </div>

                    <select
                      value={preferences.profile_visibility}
                      disabled={updatePreferences.isPending}
                      onChange={(event) =>
                        handlePreferenceChange({
                          profile_visibility: event.target.value as
                            | "public"
                            | "private",
                        })
                      }
                      className="w-full rounded-xl border border-gray-200 bg-[#FAFAFD] px-4 py-3 text-sm outline-none focus:border-[#6255E7] disabled:opacity-50"
                    >
                      <option value="private">Private</option>
                      <option value="public">Public</option>
                    </select>
                  </div>

                  {/* DEFAULT DASHBOARD */}
                  <div className="rounded-2xl border border-gray-100 p-4">
                    <div className="mb-3 flex items-center gap-3">
                      <div className="rounded-xl bg-[#F0EEFF] p-2.5 text-[#6255E7]">
                        <LayoutDashboard size={18} />
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-gray-800">
                          Default Dashboard
                        </p>

                        <p className="mt-1 text-xs text-gray-500">
                          Select which section you prefer to open.
                        </p>
                      </div>
                    </div>

                    <select
                      value={preferences.default_dashboard_view}
                      disabled={updatePreferences.isPending}
                      onChange={(event) =>
                        handlePreferenceChange({
                          default_dashboard_view: event.target.value as
                            UserPreferences["default_dashboard_view"],
                        })
                      }
                      className="w-full rounded-xl border border-gray-200 bg-[#FAFAFD] px-4 py-3 text-sm outline-none focus:border-[#6255E7] disabled:opacity-50"
                    >
                      <option value="overview">Overview</option>
                      <option value="my_cvs">My CVs</option>
                      <option value="analytics">Analytics</option>
                    </select>
                  </div>
                </div>
              </section>

              {/* DANGER ZONE */}
              <section className="overflow-hidden rounded-[24px] border border-red-100 bg-white shadow-sm">
                <div className="border-b border-red-100 bg-red-50/70 px-5 py-5 sm:px-8">
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-red-100 p-2.5 text-red-600">
                      <Trash2 size={20} />
                    </div>

                    <div>
                      <h2 className="text-base font-bold text-red-700">
                        Danger zone
                      </h2>

                      <p className="mt-1 text-xs text-red-500">
                        Actions here can permanently affect your account.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-5 sm:p-8">
                  <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                    <div>
                      <p className="text-sm font-bold text-gray-800">
                        Delete your account
                      </p>

                      <p className="mt-1 max-w-md text-xs leading-6 text-gray-500">
                        Permanently delete your EXEDU account and associated
                        information. This action cannot be undone.
                      </p>
                    </div>

                    {!showDeleteConfirmation && (
                      <button
                        type="button"
                        onClick={() =>
                          setShowDeleteConfirmation(true)
                        }
                        className="shrink-0 rounded-xl border border-red-200 px-5 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                      >
                        Delete Account
                      </button>
                    )}
                  </div>

                  {showDeleteConfirmation && (
                    <form
                      onSubmit={handleDeleteAccount}
                      className="mt-6 rounded-2xl border border-red-100 bg-red-50/50 p-5"
                    >
                      <div className="mb-4 flex items-start gap-3">
                        <AlertTriangle
                          className="mt-0.5 shrink-0 text-red-600"
                          size={19}
                        />

                        <div>
                          <p className="text-sm font-bold text-red-700">
                            Confirm permanent deletion
                          </p>

                          <p className="mt-1 text-xs leading-5 text-red-600">
                            Enter your password to confirm. Your account
                            will be permanently deleted.
                          </p>
                        </div>
                      </div>

                      <Field
                        label="Account Password"
                        value={deletePassword}
                        onChange={setDeletePassword}
                        type="password"
                        placeholder="Enter your current password"
                      />

                      <div className="mt-5 flex flex-wrap gap-3">
                        <button
                          type="submit"
                          disabled={deleteAccount.isPending}
                          className="rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-700 disabled:opacity-50"
                        >
                          {deleteAccount.isPending ? (
                            <span className="flex items-center gap-2">
                              <LoaderCircle
                                size={16}
                                className="animate-spin"
                              />
                              Deleting...
                            </span>
                          ) : (
                            "Permanently Delete"
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setShowDeleteConfirmation(false);
                            setDeletePassword("");
                          }}
                          className="rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50"
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </section>

              {/* FOOTER */}
              <div className="flex flex-col items-center justify-between gap-2 pb-5 text-center text-[11px] text-gray-400 sm:flex-row sm:text-left">
                <p className="flex items-center gap-2">
                  <Mail size={13} />
                  EXEDU Workspace Settings
                </p>

                <p>Build your future, one step at a time.</p>
              </div>

            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
