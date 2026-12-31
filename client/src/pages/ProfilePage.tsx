import ExeduTheme from "./ExeduTheme";
import {
  useEffect,
  useState,
  useRef,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { isAxiosError } from "axios";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Briefcase,
  FileText,
  Camera,
  Save,
  LoaderCircle,
  CheckCircle,
  Link as LinkIcon,
  Globe,
  Sparkles,
  ShieldCheck,
  ImagePlus,
  AlertCircle,
  ExternalLink,
} from "lucide-react";

import Sidebar from "../components/layout/Sidebar";
import Header from "../components/layout/Header";

import { useProfile } from "../features/profile/hooks/useProfile";
import { useUpdateProfile } from "../features/profile/hooks/useUpdateProfile";

import type { ProfileUpdateData } from "../features/profile/types/profile.types";

export default function ProfilePage() {
  const { data: profile, isLoading, isError } = useProfile();
  const updateProfile = useUpdateProfile();

  const [formData, setFormData] = useState({
    phone: "",
    location: "",
    professional_title: "",
    bio: "",
    linkedin_url: "",
    portfolio_url: "",
  });

  const [photo, setPhoto] = useState<File | undefined>();
  const [photoPreview, setPhotoPreview] = useState("");
  const [imageFailed, setImageFailed] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const objectUrlRef = useRef<string | null>(null);

  // Clean up temporary image URLs when the component unmounts.
  useEffect(() => {
    return () => {
      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current);
      }
    };
  }, []);

  // Load profile information from the API.
  useEffect(() => {
    if (!profile) return;

    setFormData({
      phone: profile.phone || "",
      location: profile.location || "",
      professional_title: profile.professional_title || "",
      bio: profile.bio || "",
      linkedin_url: profile.linkedin_url || "",
      portfolio_url: profile.portfolio_url || "",
    });

    // Use the original server image URL without modifying its query string.
    setPhotoPreview(profile.profile_photo || "");
    setImageFailed(false);
  }, [profile]);

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setSuccessMessage("");
    setErrorMessage("");
  };

  const handlePhotoChange = (
    event: ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (!file) return;

    setSuccessMessage("");
    setErrorMessage("");

    if (!file.type.startsWith("image/")) {
      setErrorMessage("Please select a valid image file.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setErrorMessage("Image size must be less than 5 MB.");
      event.target.value = "";
      return;
    }

    // Revoke the previous temporary image URL.
    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
    }

    const previewUrl = URL.createObjectURL(file);

    objectUrlRef.current = previewUrl;

    setPhoto(file);
    setPhotoPreview(previewUrl);
    setImageFailed(false);
  };

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    setSuccessMessage("");
    setErrorMessage("");

    const payload: ProfileUpdateData = {
      ...formData,
    };

    if (photo) {
      payload.profile_photo = photo;
    }

    try {
      await updateProfile.mutateAsync(payload);

      setPhoto(undefined);

      // The updated profile query should provide the saved server URL.
      setSuccessMessage(
        "Your profile has been updated successfully."
      );

      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current);
        objectUrlRef.current = null;
      }
    } catch (error) {
      if (isAxiosError(error)) {
        const responseData = error.response?.data;

        if (
          responseData &&
          typeof responseData === "object"
        ) {
          const messages = Object.entries(responseData).map(
            ([field, value]) => {
              const detail = Array.isArray(value)
                ? value.join(", ")
                : typeof value === "string"
                  ? value
                  : JSON.stringify(value);

              return `${field}: ${detail}`;
            }
          );

          setErrorMessage(
            messages.join(" | ") ||
              "Unable to update your profile. Please try again."
          );
        } else {
          setErrorMessage(
            error.message || "Unable to update your profile."
          );
        }
      } else {
        setErrorMessage("Something went wrong. Please try again.");
      }
    }
  };

  const handleImageError = () => {
    setImageFailed(true);
  };

  const completedFields = [
    profile?.full_name,
    profile?.email,
    formData.phone,
    formData.location,
    formData.professional_title,
    formData.bio,
    formData.linkedin_url,
    formData.portfolio_url,
  ].filter((field) => Boolean(field)).length;

  const completionPercentage = Math.round(
    (completedFields / 8) * 100
  );

  const inputClass =
    "w-full rounded-xl border border-gray-200 bg-white py-3.5 pl-11 pr-4 text-sm text-[#17182B] outline-none transition placeholder:text-gray-400 hover:border-gray-300 focus:border-[#6255E7] focus:ring-4 focus:ring-violet-100";

  const readOnlyClass =
    "w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-11 pr-4 text-sm text-gray-500 outline-none";

  const sectionClass =
    "rounded-2xl border border-gray-200/80 bg-white p-5 shadow-sm sm:p-7";

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#F7F8FC]">
        <Sidebar />

        <main className="ml-0 min-h-screen min-w-0 md:ml-[260px]">
          <Header />

          <div className="flex min-h-[70vh] items-center justify-center">
            <div className="text-center">
              <LoaderCircle
                size={34}
                className="mx-auto animate-spin text-[#6255E7]"
              />
              <p className="mt-4 text-sm text-gray-500">
                Loading your profile...
              </p>
            </div>
          </div>
        </main>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen bg-[#F7F8FC]">
        <Sidebar />

        <main className="ml-0 min-h-screen min-w-0 md:ml-[260px]">
          <Header />

          <div className="p-5 sm:p-8">
            <div className="rounded-2xl border border-red-200 bg-red-50 p-6">
              <div className="flex items-center gap-3 text-red-600">
                <AlertCircle size={22} />
                <h2 className="font-bold">
                  Unable to load your profile
                </h2>
              </div>

              <p className="mt-2 text-sm text-red-500">
                Please refresh the page and try again.
              </p>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F6F7FB]">
      <Sidebar />

      <main className="ml-0 min-h-screen min-w-0 md:ml-[260px]">
        <Header />

        <div className="mx-auto w-full max-w-6xl space-y-7 px-4 py-7 sm:px-6 lg:px-8">
          {/* Page Heading */}
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="mb-2 flex items-center gap-2">
                <span className="rounded-md bg-violet-100 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#6255E7]">
                  Account
                </span>

                <span className="text-xs text-gray-400">
                  Personal workspace
                </span>
              </div>

              <h1 className="text-2xl font-extrabold tracking-tight text-[#17182B] sm:text-3xl">
                My Profile
              </h1>

              <p className="mt-2 text-sm text-gray-500">
                Manage your personal information and professional identity.
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5">
              <ShieldCheck size={17} className="text-emerald-500" />
              <span className="text-xs font-semibold text-gray-600">
                Account information
              </span>
            </div>
          </div>

          {/* Profile Overview */}
          <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#29264B] via-[#39316E] to-[#6255E7] p-6 shadow-lg shadow-violet-200/40 sm:p-8">
          <ExeduTheme />
            <div className="pointer-events-none absolute -right-20 -top-28 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-28 left-1/3 h-64 w-64 rounded-full bg-violet-300/10 blur-3xl" />

            <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center">
              <div className="relative h-24 w-24 shrink-0">
                {photoPreview && !imageFailed ? (
                  <img
                    src={photoPreview}
                    alt="Profile"
                    onError={handleImageError}
                    className="h-24 w-24 rounded-2xl border-4 border-white/20 object-cover shadow-lg"
                  />
                ) : (
                  <div className="flex h-24 w-24 items-center justify-center rounded-2xl border-4 border-white/20 bg-white/10 text-white">
                    <User size={40} />
                  </div>
                )}

                <div className="absolute -bottom-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#39316E] bg-white text-[#6255E7]">
                  <Sparkles size={15} />
                </div>
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-violet-200">
                  Your professional identity
                </p>

                <h2 className="mt-2 break-words text-2xl font-extrabold text-white">
                  {profile?.full_name || "Your Name"}
                </h2>

                <p className="mt-1 break-all text-sm text-white/65">
                  {profile?.email || ""}
                </p>

                <p className="mt-3 text-xs text-white/50">
                  {formData.professional_title ||
                    "Add your professional title below"}
                </p>
              </div>

              <div className="rounded-xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm sm:min-w-[155px]">
                <p className="text-[10px] font-bold uppercase tracking-wider text-white/60">
                  Profile strength
                </p>

                <p className="mt-1 text-3xl font-extrabold text-white">
                  {completionPercentage}%
                </p>

                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/20">
                  <div
                    className="h-full rounded-full bg-white transition-all duration-500"
                    style={{
                      width: `${completionPercentage}%`,
                    }}
                  />
                </div>

                <p className="mt-2 text-[10px] text-white/60">
                  {completedFields} of 8 fields completed
                </p>
              </div>
            </div>
          </section>

          {/* Completion Details */}
          <section className="rounded-2xl border border-gray-200/80 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-sm font-extrabold text-[#17182B]">
                  Complete your profile
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  Add the missing details to make your CV more informative.
                </p>
              </div>

              <span className="text-sm font-extrabold text-[#6255E7]">
                {completionPercentage}% complete
              </span>
            </div>

            <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-gray-100">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#6255E7] to-[#A78BFA] transition-all duration-500"
                style={{
                  width: `${completionPercentage}%`,
                }}
              />
            </div>
          </section>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Profile Photo */}
            <section className={sectionClass}>
              <div className="mb-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-[#6255E7]">
                    <Camera size={19} />
                  </div>

                  <div>
                    <h2 className="text-base font-extrabold text-[#17182B]">
                      Profile Photo
                    </h2>

                    <p className="mt-0.5 text-xs text-gray-400">
                      Upload a professional photo for your CV.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-5 rounded-xl border border-dashed border-gray-200 bg-gray-50/70 p-5 sm:flex-row sm:items-center">
                <div className="relative h-24 w-24 shrink-0">
                  {photoPreview && !imageFailed ? (
                    <img
                      src={photoPreview}
                      alt="Profile preview"
                      onError={handleImageError}
                      className="h-24 w-24 rounded-2xl border-4 border-white object-cover shadow-md"
                    />
                  ) : (
                    <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-violet-100 text-[#6255E7]">
                      <User size={38} />
                    </div>
                  )}

                  <label
                    htmlFor="profile-photo"
                    className="absolute -bottom-2 -right-2 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-2 border-white bg-[#6255E7] text-white shadow-md transition hover:bg-[#5144D5]"
                    title="Change profile photo"
                  >
                    <Camera size={16} />
                  </label>
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-bold text-[#17182B]">
                    Choose your profile image
                  </h3>

                  <p className="mt-1 text-xs leading-5 text-gray-500">
                    Use a clear and professional photo. This image may
                    appear in your CV.
                  </p>

                  <label
                    htmlFor="profile-photo"
                    className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-xs font-bold text-gray-700 transition hover:border-violet-200 hover:bg-violet-50 hover:text-[#6255E7]"
                  >
                    <ImagePlus size={16} />
                    Choose Photo
                  </label>

                  <input
                    id="profile-photo"
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handlePhotoChange}
                  />

                  <p className="mt-3 text-[10px] text-gray-400">
                    JPG, PNG or other image formats · Maximum 5 MB
                  </p>

                  {photo && (
                    <p className="mt-2 break-all text-xs font-semibold text-[#6255E7]">
                      Selected: {photo.name}
                    </p>
                  )}
                </div>
              </div>
            </section>

            {/* Personal Information */}
            <section className={sectionClass}>
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <User size={19} />
                </div>

                <div>
                  <h2 className="text-base font-extrabold text-[#17182B]">
                    Personal Information
                  </h2>

                  <p className="mt-0.5 text-xs text-gray-400">
                    Your account information and contact details.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div>
                  <label
                    htmlFor="profile-name"
                    className="mb-2 block text-xs font-bold text-gray-700"
                  >
                    Full Name
                  </label>

                  <div className="relative">
                    <User
                      size={17}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                      id="profile-name"
                      type="text"
                      value={profile?.full_name || ""}
                      readOnly
                      className={readOnlyClass}
                    />
                  </div>

                  <p className="mt-1.5 text-[10px] text-gray-400">
                    Managed through your account settings.
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="profile-email"
                    className="mb-2 block text-xs font-bold text-gray-700"
                  >
                    Email Address
                  </label>

                  <div className="relative">
                    <Mail
                      size={17}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                      id="profile-email"
                      type="email"
                      value={profile?.email || ""}
                      readOnly
                      className={readOnlyClass}
                    />
                  </div>

                  <p className="mt-1.5 text-[10px] text-gray-400">
                    Your registered email address.
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="profile-phone"
                    className="mb-2 block text-xs font-bold text-gray-700"
                  >
                    Phone Number
                  </label>

                  <div className="relative">
                    <Phone
                      size={17}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                      id="profile-phone"
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Enter your phone number"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="profile-location"
                    className="mb-2 block text-xs font-bold text-gray-700"
                  >
                    Location
                  </label>

                  <div className="relative">
                    <MapPin
                      size={17}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                      id="profile-location"
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      placeholder="City, Country"
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* Professional Information */}
            <section className={sectionClass}>
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                  <Briefcase size={19} />
                </div>

                <div>
                  <h2 className="text-base font-extrabold text-[#17182B]">
                    Professional Information
                  </h2>

                  <p className="mt-0.5 text-xs text-gray-400">
                    Tell employers about your experience and strengths.
                  </p>
                </div>
              </div>

              <div className="space-y-5">
                <div>
                  <label
                    htmlFor="profile-title"
                    className="mb-2 block text-xs font-bold text-gray-700"
                  >
                    Professional Title
                  </label>

                  <div className="relative">
                    <Briefcase
                      size={17}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                      id="profile-title"
                      type="text"
                      name="professional_title"
                      value={formData.professional_title}
                      onChange={handleChange}
                      placeholder="e.g. MERN Stack Developer"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="profile-bio"
                    className="mb-2 block text-xs font-bold text-gray-700"
                  >
                    Professional Summary / Bio
                  </label>

                  <div className="relative">
                    <FileText
                      size={17}
                      className="absolute left-4 top-4 text-gray-400"
                    />

                    <textarea
                      id="profile-bio"
                      name="bio"
                      value={formData.bio}
                      onChange={handleChange}
                      rows={6}
                      placeholder="Write a short professional summary about yourself..."
                      className="w-full resize-y rounded-xl border border-gray-200 bg-white py-3.5 pl-11 pr-4 text-sm text-[#17182B] outline-none transition placeholder:text-gray-400 hover:border-gray-300 focus:border-[#6255E7] focus:ring-4 focus:ring-violet-100"
                    />
                  </div>

                  <p className="mt-2 text-[10px] text-gray-400">
                    This summary can appear in your CV.
                  </p>
                </div>
              </div>
            </section>

            {/* Social Links */}
            <section className={sectionClass}>
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <Globe size={19} />
                </div>

                <div>
                  <h2 className="text-base font-extrabold text-[#17182B]">
                    Social & Portfolio Links
                  </h2>

                  <p className="mt-0.5 text-xs text-gray-400">
                    Let people explore your professional presence.
                  </p>
                </div>
              </div>

              <div className="space-y-5">
                <div>
                  <label
                    htmlFor="profile-linkedin"
                    className="mb-2 block text-xs font-bold text-gray-700"
                  >
                    LinkedIn URL
                  </label>

                  <div className="relative">
                    <LinkIcon
                      size={17}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                      id="profile-linkedin"
                      type="url"
                      name="linkedin_url"
                      value={formData.linkedin_url}
                      onChange={handleChange}
                      placeholder="https://linkedin.com/in/your-profile"
                      className={inputClass}
                    />

                    {formData.linkedin_url && (
                      <a
                        href={formData.linkedin_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-[#6255E7]"
                        aria-label="Open LinkedIn URL"
                      >
                        <ExternalLink size={16} />
                      </a>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="profile-portfolio"
                    className="mb-2 block text-xs font-bold text-gray-700"
                  >
                    Portfolio Website
                  </label>

                  <div className="relative">
                    <Globe
                      size={17}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                      id="profile-portfolio"
                      type="url"
                      name="portfolio_url"
                      value={formData.portfolio_url}
                      onChange={handleChange}
                      placeholder="https://yourportfolio.com"
                      className={inputClass}
                    />

                    {formData.portfolio_url && (
                      <a
                        href={formData.portfolio_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-[#6255E7]"
                        aria-label="Open portfolio URL"
                      >
                        <ExternalLink size={16} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </section>

            {/* Success Message */}
            {successMessage && (
              <div
                role="status"
                className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700"
              >
                <CheckCircle
                  size={19}
                  className="mt-0.5 shrink-0"
                />
                <p>{successMessage}</p>
              </div>
            )}

            {/* Error Message */}
            {errorMessage && (
              <div
                role="alert"
                className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600"
              >
                <AlertCircle
                  size={19}
                  className="mt-0.5 shrink-0"
                />

                <div className="min-w-0">
                  <p className="font-bold">
                    Unable to update your profile
                  </p>

                  <p className="mt-1 break-words">
                    {errorMessage}
                  </p>
                </div>
              </div>
            )}

            {/* Save Actions */}
            <div className="flex flex-col-reverse justify-between gap-3 rounded-2xl border border-gray-200/80 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:px-7">
              <div>
                <p className="text-xs font-bold text-[#17182B]">
                  Keep your profile up to date
                </p>

                <p className="mt-1 text-[10px] text-gray-400">
                  Your changes will be saved to your EXEDU account.
                </p>
              </div>

              <button
                type="submit"
                disabled={updateProfile.isPending}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#6255E7] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-violet-200 transition hover:-translate-y-0.5 hover:bg-[#5144D5] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {updateProfile.isPending ? (
                  <>
                    <LoaderCircle
                      size={17}
                      className="animate-spin"
                    />
                    Saving Changes...
                  </>
                ) : (
                  <>
                    <Save size={17} />
                    Save Changes
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Footer */}
          <div className="pb-5 text-center">
            <p className="text-[11px] text-gray-400">
              Your professional journey, powered by{" "}
              <span className="font-bold text-[#6255E7]">
                EXEDU
              </span>.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
