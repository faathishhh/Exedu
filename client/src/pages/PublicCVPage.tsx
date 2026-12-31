import { useState } from "react";
import { useParams } from "react-router-dom";
import {
  LoaderCircle,
  FileX,
  Download,
  FileText,
  ShieldCheck,
  AlertCircle,
} from "lucide-react";

import { usePublicCV } from "../features/public-cv/hooks/usePublicCV";
import { exportCVToPDF } from "../utils/exportCVToPDF";

import CVPreview from "../features/cvs/components/CVPreview";

import type { CV } from "../features/cvs/types/cv.types";
import type {
  Education,
  Experience,
  Skill,
  Project,
  Certification,
} from "../features/cvs/types/cv-section.types";
import type { User } from "../features/auth/types/auth.types";
import type { UserProfile } from "../features/profile/types/profile.types";
import type { CVTemplate } from "../features/templates/types/template.types";

export default function PublicCVPage() {
  const { slug = "" } = useParams();

  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState("");

  const {
    data: cv,
    isLoading,
    isError,
  } = usePublicCV(slug);

  const handleDownloadPDF = async () => {
    setIsDownloading(true);
    setDownloadError("");

    try {
      await exportCVToPDF({
        filename: cv?.title || cv?.full_name || "EXEDU-CV",
      });
    } catch (error) {
      console.error("Public CV PDF download failed:", error);

      setDownloadError(
        "Unable to download the CV PDF. Please try again."
      );
    } finally {
      setIsDownloading(false);
    }
  };

  // Loading state
  if (isLoading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#F7F8FC]">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-lg shadow-violet-100">
          <LoaderCircle
            size={30}
            className="animate-spin text-[#6255E7]"
          />
        </div>

        <p className="mt-5 text-sm font-medium text-gray-500">
          Loading CV...
        </p>
      </div>
    );
  }

  // Error state
  if (isError || !cv) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#F7F8FC] px-5 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-white text-gray-400 shadow-lg shadow-gray-100">
          <FileX size={36} />
        </div>

        <h1 className="mt-6 text-2xl font-bold text-[#17182B]">
          CV Not Available
        </h1>

        <p className="mt-3 max-w-sm text-sm leading-7 text-gray-500">
          This CV may have been unpublished, deleted, or the link
          you are trying to access may be invalid.
        </p>

        <div className="mt-6 flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-xs text-gray-400 shadow-sm">
          <ShieldCheck size={16} />
          EXEDU Public CV
        </div>
      </div>
    );
  }

  const profileData = cv.profile;

  const displayName =
    profileData?.full_name || cv.full_name || "Professional";

  // Convert public profile data into UserProfile structure.
  const previewProfile: UserProfile | null = profileData
    ? {
        id: cv.id,
        email: profileData.email || "",
        full_name: displayName,
        profile_photo: profileData.profile_photo || null,
        phone: profileData.phone || "",
        location: profileData.location || "",
        professional_title:
          profileData.professional_title ||
          cv.professional_title ||
          "",
        bio: profileData.bio || "",
        linkedin_url: profileData.linkedin_url || "",
        portfolio_url: profileData.portfolio_url || "",
        created_at: "",
        updated_at: "",
      }
    : null;

  // Convert public user data into User structure.
  const previewUser: User = {
    id: cv.id,
    email: profileData?.email || "",
    full_name: displayName,
    is_verified: true,
  };

  // Convert public template data into CVTemplate structure.
  const previewTemplate: CVTemplate | null =
    cv.template_details
      ? {
          id: cv.template_details.id,
          name: cv.template_details.name,
          slug: "",
          description: cv.template_details.description || "",
          category:
            cv.template_details.design_config?.layout || "modern",
          preview_image: null,
          design_config: {
            layout:
              cv.template_details.design_config?.layout || "modern",
            colors: {
              primary:
                cv.template_details.design_config?.colors?.primary ||
                "#6255E7",
              secondary:
                cv.template_details.design_config?.colors?.secondary ||
                "#A78BFA",
            },
            font:
              cv.template_details.design_config?.font || "Inter",
            columns:
              cv.template_details.design_config?.columns || 2,
            sidebar:
              cv.template_details.design_config?.sidebar ?? true,
          },
          is_premium: false,
          is_active: true,
        }
      : null;

  // Convert public CV data into CV structure.
  const previewCV: CV = {
    id: cv.id,
    title: cv.title,
    professional_title:
      cv.professional_title ||
      profileData?.professional_title ||
      "",
    slug: cv.slug,
    status: "published",
    is_public: true,
    template: previewTemplate?.id ?? null,
    template_details: previewTemplate,
    created_at: "",
    updated_at: "",
  };

  // Convert education records.
  const previewEducation: Education[] = cv.education.map(
    (item, index) => ({
      id: item.id,
      cv: cv.id,
      display_order: index,
      institution: item.institution,
      degree: item.degree,
      field_of_study: item.field_of_study || "",
      start_date: item.start_date || null,
      end_date: item.end_date || null,
      currently_studying: false,
      description: item.description || "",
      created_at: "",
      updated_at: "",
    })
  );

  // Convert experience records.
  const previewExperience: Experience[] = cv.experience.map(
    (item, index) => ({
      id: item.id,
      cv: cv.id,
      display_order: index,
      company: item.company,
      job_title: item.position,
      employment_type: "",
      location: item.location || "",
      start_date: item.start_date || null,
      end_date: item.end_date || null,
      currently_working: item.is_current || false,
      description: item.description || "",
      created_at: "",
      updated_at: "",
    })
  );

  // Convert skills.
  const previewSkills: Skill[] = cv.skills.map(
    (item, index) => {
      const proficiency =
        item.proficiency?.toLowerCase() || "";

      let level: Skill["level"] = "intermediate";

      if (
        proficiency === "beginner" ||
        proficiency === "intermediate" ||
        proficiency === "advanced" ||
        proficiency === "expert"
      ) {
        level = proficiency;
      }

      return {
        id: item.id,
        cv: cv.id,
        display_order: index,
        name: item.name,
        level,
        created_at: "",
        updated_at: "",
      };
    }
  );

  // Convert projects.
  const previewProjects: Project[] = cv.projects.map(
    (item, index) => ({
      id: item.id,
      cv: cv.id,
      display_order: index,
      name: item.name,
      role: "",
      description: item.description || "",
      technologies: item.technologies || "",
      project_url: item.project_url || "",
      start_date: item.start_date || null,
      end_date: item.end_date || null,
      created_at: "",
      updated_at: "",
    })
  );

  // Convert certifications.
  const previewCertifications: Certification[] =
    cv.certifications.map((item, index) => ({
      id: item.id,
      cv: cv.id,
      display_order: index,
      name: item.name,
      issuing_organization:
        item.issuing_organization || "",
      issue_date: item.issue_date || null,
      expiry_date: null,
      credential_id: "",
      credential_url: item.credential_url || "",
      created_at: "",
      updated_at: "",
    }));

  return (
    <main className="min-h-screen bg-[#F7F8FC]">

      {/* Public page header */}
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-[#6255E7]">
              <FileText size={21} />
            </div>

            <div>
              <h1 className="text-lg font-bold tracking-tight text-[#17182B]">
                EXEDU
              </h1>

              <p className="text-[11px] text-gray-400">
                Professional CV
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-2">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />

            <span className="text-xs font-semibold text-emerald-700">
              Public CV
            </span>
          </div>
        </div>
      </header>

      {/* Main content */}
      <div className="mx-auto max-w-[1200px] px-3 py-6 sm:px-6 sm:py-9 lg:px-8">

        {/* Page actions */}
        <section className="mb-6 flex flex-col justify-between gap-5 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:p-6">

          <div>
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#6255E7]">
              <ShieldCheck size={15} />
              VERIFIED PUBLIC PROFILE
            </div>

            <h2 className="mt-2 text-xl font-bold text-[#17182B] sm:text-2xl">
              {displayName}
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              {cv.professional_title ||
                profileData?.professional_title ||
                "Professional CV"}
            </p>
          </div>

          <button
            type="button"
            onClick={handleDownloadPDF}
            disabled={isDownloading}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#6255E7] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-200/50 transition hover:-translate-y-0.5 hover:bg-[#5144D5] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
          >
            {isDownloading ? (
              <LoaderCircle
                size={18}
                className="animate-spin"
              />
            ) : (
              <Download size={18} />
            )}

            {isDownloading
              ? "Generating PDF..."
              : "Download PDF"}
          </button>
        </section>

        {/* Download error */}
        {downloadError && (
          <div
            role="alert"
            className="mb-6 flex items-start gap-3 rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-600"
          >
            <AlertCircle size={18} className="mt-0.5 shrink-0" />

            <p>{downloadError}</p>
          </div>
        )}

        {/* CV preview */}
        <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white p-2 shadow-sm sm:p-5 lg:p-8">
          <div className="mx-auto max-w-[1000px] overflow-x-auto">
            <CVPreview
              cv={previewCV}
              user={previewUser}
              profile={previewProfile}
              education={previewEducation}
              experience={previewExperience}
              skills={previewSkills}
              projects={previewProjects}
              certifications={previewCertifications}
            />
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-8 border-t border-gray-200 py-6 text-center">
          <div className="flex items-center justify-center gap-2">
            <FileText size={15} className="text-[#6255E7]" />

            <span className="text-sm font-bold text-[#17182B]">
              EXEDU
            </span>
          </div>

          <p className="mt-2 text-xs text-gray-400">
            Created with EXEDU. Build your future.
          </p>
        </footer>
      </div>
    </main>
  );
}