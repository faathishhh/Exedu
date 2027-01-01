
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import StudioTheme from "./StudioTheme";
import ExeduHero from "./ExeduHero";

import api from "../lib/axios";
import { exportCVToPDF } from "../utils/exportCVToPDF";

import { useCV } from "../features/cvs/hooks/useCVs";
import { useCVBuilderSections } from "../features/cvs/hooks/useCVBuilderSections";
import { useAuth } from "../features/auth/context/AuthContext";
import { useProfile } from "../features/profile/hooks/useProfile";

import CVSectionNavigation from "../features/cvs/components/CVSectionNavigation";
import CVPreview from "../features/cvs/components/CVPreview";

import EducationList from "../features/cvs/components/education/EducationList";
import ExperienceList from "../features/cvs/components/experience/ExperienceList";
import SkillsList from "../features/cvs/components/skills/SkillsList";
import ProjectsList from "../features/cvs/components/projects/ProjectsList";
import CertificationsList from "../features/cvs/components/certifications/CertificationsList";

import type { SectionType } from "../features/cvs/types/cv-section.types";

function EditorialMark({
  children,
  className = "",
}: {
  children: string;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center font-black ${className}`}
    >
      {children}
    </span>
  );
}

function LoadingMark() {
  return (
    <span
      aria-hidden="true"
      className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-current/20 border-t-current"
    />
  );
}

export default function CVBuilderPage() {
  const { cvId } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { user } = useAuth();
  const id = Number(cvId);

  const [activeSection, setActiveSection] =
    useState<SectionType>("education");

  const [isPublishing, setIsPublishing] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  const [publishError, setPublishError] = useState("");
  const [publishMessage, setPublishMessage] = useState("");
  const [downloadError, setDownloadError] = useState("");

  const {
    data: cv,
    isLoading: isCVLoading,
    isError,
  } = useCV(id);

  const {
    data: profile,
    isLoading: isProfileLoading,
    isError: isProfileError,
  } = useProfile();

  const {
    education,
    experience,
    skills,
    projects,
    certifications,
  } = useCVBuilderSections(id);

  const counts = {
    education: education.sections.length,
    experience: experience.sections.length,
    skills: skills.sections.length,
    projects: projects.sections.length,
    certifications: certifications.sections.length,
  };

  const isSaving =
    education.isCreating ||
    education.isUpdating ||
    education.isDeleting ||
    experience.isCreating ||
    experience.isUpdating ||
    experience.isDeleting ||
    skills.isCreating ||
    skills.isUpdating ||
    skills.isDeleting ||
    projects.isCreating ||
    projects.isUpdating ||
    projects.isDeleting ||
    certifications.isCreating ||
    certifications.isUpdating ||
    certifications.isDeleting;

  const totalSections = Object.values(counts).reduce(
    (total, count) => total + count,
    0
  );

  const publicCVUrl = cv?.slug
    ? `${window.location.origin}/cv/${cv.slug}`
    : "";

  const handleDownloadPDF = async () => {
    setIsDownloading(true);
    setDownloadError("");

    try {
      await exportCVToPDF({
        filename: cv?.title || "EXEDU-CV",
      });
    } catch (error) {
      console.error("PDF export failed:", error);
      setDownloadError("Unable to download your CV. Please try again.");
    } finally {
      setIsDownloading(false);
    }
  };

  const handlePublish = async () => {
    setIsPublishing(true);
    setPublishError("");
    setPublishMessage("");

    try {
      await api.post(`/cvs/${id}/publish/`);

      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["cv", id] }),
        queryClient.invalidateQueries({ queryKey: ["cvs"] }),
        queryClient.invalidateQueries({
          queryKey: ["dashboard-analytics"],
        }),
      ]);

      setPublishMessage("Your CV has been published successfully!");
    } catch (error: any) {
      setPublishError(
        error.response?.data?.detail ||
          error.response?.data?.error ||
          "Unable to publish your CV. Please try again."
      );
    } finally {
      setIsPublishing(false);
    }
  };

  const handleUnpublish = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to unpublish this CV? Its public link will no longer be accessible."
    );

    if (!confirmed) return;

    setIsPublishing(true);
    setPublishError("");
    setPublishMessage("");

    try {
      await api.post(`/cvs/${id}/unpublish/`);

      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["cv", id] }),
        queryClient.invalidateQueries({ queryKey: ["cvs"] }),
        queryClient.invalidateQueries({
          queryKey: ["dashboard-analytics"],
        }),
      ]);

      setPublishMessage("Your CV has been unpublished.");
    } catch (error: any) {
      setPublishError(
        error.response?.data?.detail ||
          error.response?.data?.error ||
          "Unable to unpublish your CV. Please try again."
      );
    } finally {
      setIsPublishing(false);
    }
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(publicCVUrl);
      setPublishMessage("Public CV link copied successfully!");
      setPublishError("");
    } catch {
      setPublishError(
        "Unable to copy the link. Please copy the URL manually."
      );
    }
  };

  const handleOpenPublicCV = () => {
    window.open(publicCVUrl, "_blank", "noopener,noreferrer");
  };

  if (isCVLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F9F9F9] px-5">
        <StudioTheme/>
        <div className="w-full max-w-sm rounded-[28px] border border-[#E4E4E7] bg-white p-10 text-center shadow-sm">
          <div className="mx-auto flex h-16 w-16 items-center justify-center text-[#0B0B0C]">
            <LoadingMark />
          </div>
          <p className="mt-6 text-sm font-bold text-[#0B0B0C]">
            Preparing your workspace
          </p>
          <p className="mt-2 text-xs text-[#62626A]">
            Opening your CV...
          </p>
          <div className="mx-auto mt-7 h-1 w-28 overflow-hidden rounded-full bg-[#F4F4F5]">
            <div className="h-full w-1/2 animate-pulse rounded-full bg-[#0B0B0C]" />
          </div>
        </div>
      </div>
    );
  }

  if (isError || !cv) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F9F9F9] p-5">
        <div className="w-full max-w-md rounded-[28px] border border-[#E4E4E7] bg-white p-9 text-center shadow-sm">
          <EditorialMark className="mx-auto h-16 w-16 text-3xl text-[#D65C55]">
            !
          </EditorialMark>
          <p className="mt-6 text-[10px] font-black uppercase tracking-[0.2em] text-[#D65C55]">
            Workspace unavailable
          </p>
          <h2 className="mt-2 text-2xl font-black tracking-tight text-[#0B0B0C]">
            Unable to open this CV
          </h2>
          <p className="mt-3 text-sm leading-6 text-[#62626A]">
            The CV may not exist or you may not have access to it.
            Please return to your CV library.
          </p>
          <button
            onClick={() => navigate("/cvs")}
            className="mt-7 inline-flex items-center justify-center gap-3 rounded-xl bg-[#0B0B0C] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#0B0B0C]"
          >
            <span aria-hidden="true">←</span>
            Back to My CVs
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F9F9F9] text-[#0B0B0C]">
      {/* Top navigation */}
      <header className="sticky top-0 z-40 border-b border-[#E4E4E7] bg-[#F9F9F9]/95 backdrop-blur-xl">
        <div className="flex h-[72px] items-center justify-between gap-3 px-4 sm:px-7 lg:px-10">
          <button
            onClick={() => navigate("/cvs")}
            className="group flex shrink-0 items-center gap-2 rounded-xl px-2 py-2 text-sm font-bold text-[#62626A] transition hover:bg-white hover:text-[#0B0B0C]"
          >
            <span className="text-lg transition group-hover:-translate-x-1">
              ←
            </span>
            <span className="hidden sm:inline">My CVs</span>
          </button>

          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center text-[13px] font-black tracking-tight text-[#0B0B0C]">
              EX
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-black tracking-[0.16em] text-[#0B0B0C]">
                EXEDU
              </p>
              <p className="hidden text-[10px] font-medium tracking-wide text-[#62626A] sm:block">
                CV BUILDER WORKSPACE
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <span
              className={`hidden items-center gap-2 rounded-full border px-3 py-1.5 text-[10px] font-black uppercase tracking-wider sm:inline-flex ${
                cv.status === "published"
                  ? "border-[#D6EBDD] bg-[#EFF8F0] text-[#39784A]"
                  : "border-[#F0E4C9] bg-[#FBF5E8] text-[#A4772F]"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  cv.status === "published"
                    ? "bg-[#4B9A61]"
                    : "bg-[#C9953D]"
                }`}
              />
              {cv.status}
            </span>

            <button
              onClick={handleDownloadPDF}
              disabled={isDownloading || isSaving || isProfileLoading}
              className="flex items-center gap-2 rounded-xl bg-[#0B0B0C] px-3.5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#323236] disabled:cursor-not-allowed disabled:opacity-50 sm:px-4 sm:text-sm"
            >
              {isDownloading ? <LoadingMark /> : <span>↓</span>}
              <span className="hidden sm:inline">
                {isDownloading ? "Preparing..." : "Download PDF"}
              </span>
              <span className="sm:hidden">PDF</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[2200px] px-4 py-7 sm:px-6 lg:px-8">
        {/* Editorial page heading */}
        <section className="relative isolate mb-7 overflow-hidden rounded-[28px] border border-[#E4E4E7] bg-[#F9F9F9]">
          <ExeduHero />
          <div className="relative z-10 grid gap-6 p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-end lg:p-10">
            <div className="min-w-0">
              <div className="mb-4 flex flex-wrap items-center gap-3">
                <span className="rounded-md bg-[#F4F4F5] px-2.5 py-1.5 text-[9px] font-black tracking-[0.18em] text-[#0B0B0C]">
                  CV WORKSPACE
                </span>
                <span className="text-[11px] font-medium text-[#62626A]">
                  Step-by-step CV creation
                </span>
              </div>

              <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#62626A]">
                Your career document
              </p>
              <h1 className="max-w-3xl break-words text-3xl font-black leading-tight tracking-[-0.045em] text-[#0B0B0C] sm:text-4xl lg:text-5xl">
                {cv.title}
                <span className="text-[#0B0B0C]">.</span>
              </h1>

              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#62626A]">
                <span className="inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#0B0B0C]" />
                  {cv.template_details?.name || "No template selected"}
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="h-1 w-5 rounded-full bg-[#D4D4D8]" />
                  Edit your information
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 lg:min-w-[250px]">
              <div className="rounded-2xl border border-[#E4E4E7] bg-white p-4">
                <p className="text-[9px] font-black uppercase tracking-[0.16em] text-[#62626A]">
                  Added sections
                </p>
                <p className="mt-2 text-3xl font-black tracking-tight text-[#0B0B0C]">
                  {String(totalSections).padStart(2, "0")}
                </p>
                <p className="mt-1 text-[10px] text-[#62626A]">
                  Content entries
                </p>
              </div>
              <div className="rounded-2xl border border-[#E4E4E7] bg-white p-4">
                <p className="text-[9px] font-black uppercase tracking-[0.16em] text-[#62626A]">
                  CV status
                </p>
                <p
                  className={`mt-2 text-lg font-black capitalize ${
                    cv.status === "published"
                      ? "text-[#39784A]"
                      : "text-[#A4772F]"
                  }`}
                >
                  {cv.status}
                </p>
                <p className="mt-1 text-[10px] text-[#62626A]">
                  Current visibility
                </p>
              </div>
            </div>
          </div>
          <div className="grid h-1 grid-cols-5">
            <div className="bg-[#0B0B0C]" />
            <div className="bg-[#52525B]" />
            <div className="bg-[#A1A1AA]" />
            <div className="bg-[#D4D4D8]" />
            <div className="bg-[#F4F4F5]" />
          </div>
        </section>

        {/* Main workspace */}
        <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[200px_minmax(320px,0.85fr)_minmax(420px,1.15fr)]">
          {/* Section navigation */}
          <aside className="h-fit rounded-[24px] border border-[#E4E4E7] bg-[#F9F9F9] p-4 xl:sticky xl:top-24">
            <div className="mb-5 px-2">
              <p className="text-[9px] font-black uppercase tracking-[0.2em] text-[#62626A]">
                Your CV / 01
              </p>
              <h3 className="mt-2 text-base font-black tracking-tight text-[#0B0B0C]">
                Build your profile
              </h3>
              <p className="mt-1 text-[11px] leading-5 text-[#62626A]">
                Complete each part of your story.
              </p>
            </div>

            <CVSectionNavigation
              activeSection={activeSection}
              onSectionChange={setActiveSection}
              counts={counts}
            />

            <div className="mt-5 rounded-2xl border border-[#E4E4E7] bg-[#F4F4F5] p-4">
              <div className="flex items-center gap-2 text-[#0B0B0C]">
                <EditorialMark className="h-6 w-6 text-xs">
                  i
                </EditorialMark>
                <span className="text-[10px] font-black uppercase tracking-[0.14em]">
                  Quick tip
                </span>
              </div>
              <p className="mt-3 text-[11px] leading-5 text-[#62626A]">
                Use clear details and strong action words to make
                your experience easy for recruiters to understand.
              </p>
            </div>
          </aside>

          {/* Section editor */}
          <section className="min-w-0 overflow-hidden rounded-[24px] border border-[#E4E4E7] bg-white shadow-[0_8px_30px_rgba(0,0,0,0.03)]">
            <div className="border-b border-[#E4E4E7] px-5 py-5 sm:px-7">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-[9px] font-black uppercase tracking-[0.2em] text-[#0B0B0C]">
                    CV Editor / 02
                  </p>
                  <h2 className="mt-2 text-xl font-black tracking-tight text-[#0B0B0C]">
                    Add your information
                  </h2>
                  <p className="mt-1 text-xs leading-5 text-[#62626A]">
                    Your changes are saved as you edit.
                  </p>
                </div>
                <EditorialMark className="h-12 w-12 text-2xl text-[#0B0B0C]">
                  ✎
                </EditorialMark>
              </div>
            </div>

            <div className="p-5 sm:p-7">
              {isSaving && (
                <div className="mb-5 flex items-center gap-3 rounded-xl border border-[#E4E4E7] bg-[#F4F4F5] px-4 py-3 text-xs font-semibold text-[#0B0B0C]">
                  <LoadingMark />
                  Saving your changes...
                </div>
              )}

              {activeSection === "education" && (
                <EducationList
                  education={education.sections}
                  onAdd={education.createSection}
                  onUpdate={(sectionId, data) =>
                    education.updateSection({ id: sectionId, data })
                  }
                  onDelete={education.deleteSection}
                  isSaving={isSaving}
                />
              )}

              {activeSection === "experience" && (
                <ExperienceList
                  experiences={experience.sections}
                  onAdd={experience.createSection}
                  onUpdate={(sectionId, data) =>
                    experience.updateSection({ id: sectionId, data })
                  }
                  onDelete={experience.deleteSection}
                  isSaving={isSaving}
                />
              )}

              {activeSection === "skills" && (
                <SkillsList
                  skills={skills.sections}
                  onAdd={skills.createSection}
                  onUpdate={(sectionId, data) =>
                    skills.updateSection({ id: sectionId, data })
                  }
                  onDelete={skills.deleteSection}
                  isSaving={isSaving}
                />
              )}

              {activeSection === "projects" && (
                <ProjectsList
                  projects={projects.sections}
                  onAdd={projects.createSection}
                  onUpdate={(sectionId, data) =>
                    projects.updateSection({ id: sectionId, data })
                  }
                  onDelete={projects.deleteSection}
                  isSaving={isSaving}
                />
              )}

              {activeSection === "certifications" && (
                <CertificationsList
                  certifications={certifications.sections}
                  onAdd={certifications.createSection}
                  onUpdate={(sectionId, data) =>
                    certifications.updateSection({ id: sectionId, data })
                  }
                  onDelete={certifications.deleteSection}
                  isSaving={isSaving}
                />
              )}
            </div>

            <div className="border-t border-[#E4E4E7] bg-[#F9F9F9] px-5 py-4 sm:px-7">
              <div className="flex items-center gap-2 text-[10px] font-medium text-[#62626A]">
                <span className="font-black text-[#4B9A61]">✓</span>
                Your information is saved to your EXEDU account.
              </div>
            </div>
          </section>

          {/* Live preview */}
          <section className="min-w-0 w-full xl:sticky xl:top-24 xl:self-start">
            <div className="mb-3 flex items-end justify-between gap-3">
              <div>
                <p className="text-[9px] font-black uppercase tracking-[0.2em] text-[#0B0B0C]">
                  Preview / 03
                </p>
                <h2 className="mt-1 text-lg font-black tracking-tight text-[#0B0B0C]">
                  Your CV design
                </h2>
              </div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#D6EBDD] bg-[#EFF8F0] px-3 py-1.5 text-[9px] font-black uppercase tracking-wider text-[#39784A]">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#4B9A61]" />
                Live
              </span>
            </div>

            <div className="overflow-hidden rounded-[24px] border border-[#E4E4E7] bg-white p-2 shadow-[0_8px_30px_rgba(0,0,0,0.04)] sm:p-3">
              <CVPreview
                cv={cv}
                user={user}
                profile={profile ?? null}
                education={education.sections}
                experience={experience.sections}
                skills={skills.sections}
                projects={projects.sections}
                certifications={certifications.sections}
              />
            </div>

            {isProfileLoading && (
              <div className="mt-3 flex items-center justify-center gap-2 text-xs text-[#62626A]">
                <LoadingMark />
                Loading profile information...
              </div>
            )}

            {isProfileError && (
              <p className="mt-3 rounded-xl border border-[#F4D8D5] bg-[#FFF5F4] p-3 text-center text-xs text-[#C45B55]">
                Could not load profile information. Please refresh the page.
              </p>
            )}

            <div className="mt-4 rounded-2xl border border-[#E4E4E7] bg-[#F9F9F9] p-4">
              <div className="flex items-start gap-3">
                <EditorialMark className="h-9 w-9 text-xl text-[#0B0B0C]">
                  *
                </EditorialMark>
                <div>
                  <p className="text-xs font-black text-[#0B0B0C]">
                    Make a great first impression
                  </p>
                  <p className="mt-1 text-[11px] leading-5 text-[#62626A]">
                    Keep your information accurate, highlight your
                    strongest skills, and review your CV before downloading.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Publishing area */}
        <section className="mt-7 overflow-hidden rounded-[26px] border border-[#E4E4E7] bg-[#F9F9F9]">
          <div className="grid gap-6 p-5 sm:p-7 lg:grid-cols-[1fr_auto] lg:items-center">
            <div className="flex items-start gap-4">
              <EditorialMark className="h-12 w-12 text-2xl text-[#0B0B0C]">
                ↗
              </EditorialMark>
              <div>
                <p className="text-[9px] font-black uppercase tracking-[0.2em] text-[#0B0B0C]">
                  Share your work / 04
                </p>
                <h3 className="mt-1 text-lg font-black tracking-tight text-[#0B0B0C]">
                  Share your professional CV
                </h3>
                <p className="mt-2 max-w-xl text-xs leading-5 text-[#62626A]">
                  Publish your CV to create a public link that you can
                  share with recruiters and potential employers.
                </p>
              </div>
            </div>

            <div className="w-full lg:max-w-sm">
              {cv.status === "draft" && (
                <button
                  onClick={handlePublish}
                  disabled={isPublishing || isSaving}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0B0B0C] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#323236] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isPublishing ? <LoadingMark /> : <span>↗</span>}
                  {isPublishing ? "Publishing..." : "Publish CV"}
                </button>
              )}

              {cv.status === "published" && !cv.is_public && (
                <button
                  onClick={handlePublish}
                  disabled={isPublishing}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0B0B0C] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#323236] disabled:opacity-50"
                >
                  {isPublishing ? <LoadingMark /> : <span>↗</span>}
                  Make CV Public
                </button>
              )}

              {cv.status === "published" && cv.is_public && (
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={handleCopyLink}
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#E4E4E7] bg-white px-4 py-3 text-xs font-bold text-[#0B0B0C] transition hover:bg-[#F4F4F5]"
                  >
                    <span>▣</span>
                    Copy Link
                  </button>
                  <button
                    onClick={handleOpenPublicCV}
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#0B0B0C] px-4 py-3 text-xs font-bold text-white transition hover:bg-[#0B0B0C]"
                  >
                    <span>↗</span>
                    View CV
                  </button>
                </div>
              )}
            </div>
          </div>

          {cv.status === "published" && cv.is_public && (
            <div className="border-t border-[#D6EBDD] bg-[#EFF8F0] p-4 sm:px-7">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div className="min-w-0">
                  <p className="flex items-center gap-2 text-xs font-black text-[#39784A]">
                    <span>✓</span>
                    Your CV is publicly accessible
                  </p>
                  <p className="mt-2 break-all text-xs text-[#5C8A67]">
                    {publicCVUrl}
                  </p>
                </div>
                <button
                  onClick={handleUnpublish}
                  disabled={isPublishing}
                  className="flex shrink-0 items-center justify-center gap-2 rounded-lg border border-[#F0D7D5] bg-white px-4 py-2.5 text-xs font-bold text-[#C45B55] transition hover:bg-[#FFF5F4] disabled:opacity-50"
                >
                  {isPublishing ? <LoadingMark /> : <span>×</span>}
                  Unpublish
                </button>
              </div>
            </div>
          )}

          {publishMessage && (
            <div className="m-4 flex items-center gap-2 rounded-xl border border-[#D6EBDD] bg-[#EFF8F0] p-3 text-xs font-semibold text-[#39784A]">
              <span>✓</span>
              {publishMessage}
            </div>
          )}

          {publishError && (
            <div className="m-4 flex items-center gap-2 rounded-xl border border-[#F4D8D5] bg-[#FFF5F4] p-3 text-xs font-semibold text-[#C45B55]">
              <span>!</span>
              {publishError}
            </div>
          )}

          {downloadError && (
            <div className="m-4 flex items-center gap-2 rounded-xl border border-[#F4D8D5] bg-[#FFF5F4] p-3 text-xs font-semibold text-[#C45B55]">
              <span>!</span>
              {downloadError}
            </div>
          )}
        </section>

        <footer className="py-8 text-center">
          <p className="text-[10px] font-medium tracking-wide text-[#62626A]">
            MADE FOR YOUR NEXT OPPORTUNITY
          </p>
          <p className="mt-1 text-xs text-[#62626A]">
            <span className="font-black tracking-[0.14em] text-[#0B0B0C]">
              EXEDU
            </span>
            {" "}· Build your career story.
          </p>
        </footer>
      </main>
    </div>
  );
}