
import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

import type { CV } from "../types/cv.types";
import type {
  Education,
  Experience,
  Skill,
  Project,
  Certification,
} from "../types/cv-section.types";

import type { User } from "../../auth/types/auth.types";
import type { UserProfile } from "../../profile/types/profile.types";

interface CVPreviewProps {
  cv: CV;
  user: User | null;
  profile: UserProfile | null;
  education: Education[];
  experience: Experience[];
  skills: Skill[];
  projects: Project[];
  certifications: Certification[];
}

function formatDate(date: string | null) {
  if (!date) return "";

  return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });
}

function SectionTitle({
  children,
  color,
  minimal,
}: {
  children: ReactNode;
  color: string;
  minimal?: boolean;
}) {
  return (
    <h2
      className={`mb-3 border-b pb-2 text-sm font-bold uppercase tracking-widest ${minimal ? "tracking-wide" : ""
        }`}
      style={{ color, borderColor: color }}
    >
      {children}
    </h2>
  );
}

export default function CVPreview({
  cv,
  user,
  profile,
  education,
  experience,
  skills,
  projects,
  certifications,
}: CVPreviewProps) {
  // Responsive preview scaling
  const previewContainerRef = useRef<HTMLDivElement>(null);
  const paperRef = useRef<HTMLElement>(null);

  const [previewScale, setPreviewScale] = useState(1);
  const [paperHeight, setPaperHeight] = useState(1123);

  useEffect(() => {
    const container = previewContainerRef.current;
    const paper = paperRef.current;

    if (!container || !paper) return;

    const updatePreviewSize = () => {
      const availableWidth = container.clientWidth;
      const actualHeight = paper.scrollHeight;

      if (!availableWidth) return;

      const scale = Math.min(1, availableWidth / 794);

      setPreviewScale(scale);
      setPaperHeight(actualHeight);
    };

    const observer = new ResizeObserver(updatePreviewSize);

    observer.observe(container);
    observer.observe(paper);

    updatePreviewSize();

    return () => observer.disconnect();
  }, []);

  const design = cv.template_details?.design_config;

  const primary = design?.colors?.primary || "#6255E7";
  const secondary = design?.colors?.secondary || "#A78BFA";
  const font = design?.font || "Inter, sans-serif";

  const layout = (
    design?.layout ||
    cv.template_details?.category ||
    "modern"
  ).toLowerCase();

  const sidebarEnabled = design?.sidebar ?? false;

  const isMinimal = layout.includes("minimal");
  const isCreative = layout.includes("creative");
  const isExecutive = layout.includes("executive");
  const isAcademic = layout.includes("academic");

  const fullName =
    profile?.full_name || user?.full_name || "Your Name";

  const professionalTitle =
    profile?.professional_title ||
    cv.professional_title ||
    "Your Professional Title";

  const email = profile?.email || user?.email || "";
  const phone = profile?.phone || "";
  const location = profile?.location || "";
  const summary = profile?.bio || "";

  const profilePhoto = profile?.profile_photo
    ? `${profile.profile_photo}${profile.profile_photo.includes("?") ? "&" : "?"
    }v=${encodeURIComponent(profile.updated_at)}`
    : "";

  const linkedinUrl = profile?.linkedin_url || "";
  const portfolioUrl = profile?.portfolio_url || "";

  const sectionColor = isMinimal ? "#333333" : primary;

  const dateRange = (
    start: string | null,
    end: string | null,
    current: boolean
  ) => {
    const first = formatDate(start);
    const last = current ? "Present" : formatDate(end);

    if (!first) return last;
    if (!last) return first;

    return `${first} – ${last}`;
  };

  const skillsContent = (inSidebar = false) => (
    <section className="mb-6">
      <h2
        className="mb-3 border-b pb-2 text-sm font-bold uppercase tracking-widest"
        style={{
          color: inSidebar ? "#FFFFFF" : sectionColor,
          borderColor: inSidebar ? "#FFFFFF80" : sectionColor,
        }}
      >
        Skills
      </h2>

      {skills.length > 0 ? (
        <div className="flex flex-wrap gap-2">
          {skills.map((item) => (
            <span
              key={item.id}
              className="rounded px-2.5 py-1 text-xs font-medium"
              style={{
                backgroundColor: inSidebar
                  ? "rgba(255,255,255,0.18)"
                  : `${secondary}25`,
                color: inSidebar ? "#FFFFFF" : sectionColor,
                border: inSidebar
                  ? "1px solid rgba(255,255,255,0.3)"
                  : "none",
              }}
            >
              {item.name}
            </span>
          ))}
        </div>
      ) : (
        <p className="text-xs text-gray-400">
          No skills added yet.
        </p>
      )}
    </section>
  );

  const mainContent = (
    <>
      {experience.length > 0 && (
        <section className="mb-7">
          <SectionTitle color={sectionColor} minimal={isMinimal}>
            Work Experience
          </SectionTitle>

          <div className="space-y-5">
            {experience.map((item) => (
              <div key={item.id}>
                <h3 className="text-sm font-bold text-gray-800">
                  {item.job_title}
                </h3>

                <p className="mt-1 text-sm font-medium text-gray-700">
                  {item.company}
                  {item.location ? ` · ${item.location}` : ""}
                </p>

                <p className="mt-1 text-xs text-gray-500">
                  {dateRange(
                    item.start_date,
                    item.end_date,
                    item.currently_working
                  )}
                </p>

                {item.description && (
                  <p className="mt-2 whitespace-pre-line text-sm leading-6 text-gray-600">
                    {item.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {education.length > 0 && (
        <section className="mb-7">
          <SectionTitle color={sectionColor} minimal={isMinimal}>
            Education
          </SectionTitle>

          <div className="space-y-4">
            {education.map((item) => (
              <div key={item.id}>
                <h3 className="text-sm font-bold text-gray-800">
                  {item.degree}
                  {item.field_of_study
                    ? ` in ${item.field_of_study}`
                    : ""}
                </h3>

                <p className="mt-1 text-sm text-gray-700">
                  {item.institution}
                </p>

                <p className="mt-1 text-xs text-gray-500">
                  {dateRange(
                    item.start_date,
                    item.end_date,
                    item.currently_studying
                  )}
                </p>

                {item.description && (
                  <p className="mt-2 whitespace-pre-line text-sm leading-6 text-gray-600">
                    {item.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {!sidebarEnabled && skillsContent()}

      {projects.length > 0 && (
        <section className="mb-7">
          <SectionTitle color={sectionColor} minimal={isMinimal}>
            Projects
          </SectionTitle>

          <div className="space-y-4">
            {projects.map((item) => (
              <div key={item.id}>
                <h3 className="text-sm font-bold text-gray-800">
                  {item.name}
                </h3>

                {item.role && (
                  <p className="mt-1 text-xs font-medium text-gray-500">
                    {item.role}
                  </p>
                )}

                {item.description && (
                  <p className="mt-2 whitespace-pre-line text-sm leading-6 text-gray-600">
                    {item.description}
                  </p>
                )}

                {item.technologies && (
                  <p className="mt-2 text-xs text-gray-500">
                    <strong>Technologies:</strong> {item.technologies}
                  </p>
                )}

                {item.project_url && (
                  <p
                    className="mt-1 break-all text-xs"
                    style={{ color: primary }}
                  >
                    {item.project_url}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {certifications.length > 0 && (
        <section className="mb-7">
          <SectionTitle color={sectionColor} minimal={isMinimal}>
            Certifications
          </SectionTitle>

          <div className="space-y-4">
            {certifications.map((item) => (
              <div key={item.id}>
                <h3 className="text-sm font-bold text-gray-800">
                  {item.name}
                </h3>

                <p className="mt-1 text-sm text-gray-700">
                  {item.issuing_organization}
                </p>

                {item.issue_date && (
                  <p className="mt-1 text-xs text-gray-500">
                    Issued: {formatDate(item.issue_date)}
                  </p>
                )}

                {item.credential_url && (
                  <p
                    className="mt-1 break-all text-xs"
                    style={{ color: primary }}
                  >
                    {item.credential_url}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}
    </>
  );

  return (
    <div
      className="w-full min-w-0 rounded-2xl border border-gray-200 bg-gray-100 p-3 sm:p-5"
      data-cv-preview-wrapper
    >
      {/* Preview Heading */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="font-bold text-[#17182B]">
            Live Preview
          </h2>

          <p className="text-xs text-gray-500">
            {cv.template_details?.name || "Default Template"}
          </p>
        </div>

        <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-semibold text-violet-700">
          A4 Preview
        </span>
      </div>

      {/* Responsive A4 Preview */}
      <div
        ref={previewContainerRef}
        className="flex w-full justify-center overflow-hidden"
      >
        {/* Scaled preview wrapper */}
        <div
          className="relative mx-auto shrink-0"
          style={{
            width: `${794 * previewScale}px`,
            height: `${paperHeight * previewScale}px`,
          }}
        >
          {/* Original A4 document */}
          <article
            ref={paperRef}
            id="exedu-cv-paper"
            data-cv-paper
            className="absolute left-0 top-0 flex w-[794px] shrink-0 flex-col overflow-visible bg-white shadow-lg"
            style={{
              fontFamily: font,
              width: "794px",
              minHeight: "1123px",
              boxSizing: "border-box",
              color: "#17182B",
              backgroundColor: "#FFFFFF",
              transform: `scale(${previewScale})`,
              transformOrigin: "top left",
            }}
          >
            {/* Header */}
            <header
              className={`p-6 sm:p-9 ${sidebarEnabled ? "border-b-4" : ""
                } ${isAcademic ? "text-center" : ""} ${isCreative ? "border-l-8" : ""
                }`}
              style={{
                backgroundColor: isCreative ? `${primary}12` : "#FFFFFF",
                borderColor: isCreative ? secondary : primary,
                borderBottomColor: sidebarEnabled ? primary : undefined,
              }}
            >
              <div
                className={`flex items-center gap-4 ${isAcademic ? "flex-col" : ""
                  }`}
              >
                {profilePhoto && (
                  <img
                    src={profilePhoto}
                    alt={fullName}
                    className="h-20 w-20 shrink-0 rounded-full border-2 border-gray-200 object-cover"
                    onError={() =>
                      console.error(
                        "CV profile photo failed to load:",
                        profilePhoto
                      )
                    }
                  />
                )}

                <div className={isAcademic ? "text-center" : "min-w-0"}>
                  <h1
                    className={`break-words text-2xl font-bold sm:text-3xl ${isExecutive ? "uppercase tracking-widest" : ""
                      } ${isAcademic ? "font-serif" : ""}`}
                    style={{
                      color: isExecutive ? primary : "#17182B",
                    }}
                  >
                    {fullName}
                  </h1>

                  <p
                    className="mt-2 text-base font-semibold"
                    style={{ color: primary }}
                  >
                    {professionalTitle}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs text-gray-500">
                {email && <span className="break-all">{email}</span>}
                {phone && <span>{phone}</span>}
                {location && <span>{location}</span>}
              </div>

              {isExecutive && (
                <div
                  className="mx-auto mt-4 h-1 w-20"
                  style={{ backgroundColor: secondary }}
                />
              )}
            </header>

            {/* CV Body */}
            <div
              className={
                sidebarEnabled
                  ? "grid flex-1 grid-cols-[minmax(0,34fr)_minmax(0,66fr)] items-stretch"
                  : "block"
              }
            >
              {/* Sidebar */}
              {sidebarEnabled && (
                <aside
                  className="h-full p-5 sm:p-7"
                  style={{
                    backgroundColor: primary,
                    color: "#FFFFFF",
                  }}
                >
                  <section className="mb-6">
                    <h2
                      className="mb-3 border-b pb-2 text-sm font-bold uppercase tracking-widest"
                      style={{ borderColor: secondary }}
                    >
                      Contact
                    </h2>

                    <div className="space-y-3 break-words text-xs leading-5">
                      {email && <p>{email}</p>}
                      {phone && <p>{phone}</p>}
                      {location && <p>{location}</p>}

                      {linkedinUrl && (
                        <a
                          href={linkedinUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="block break-all underline"
                        >
                          LinkedIn Profile
                        </a>
                      )}

                      {portfolioUrl && (
                        <a
                          href={portfolioUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="block break-all underline"
                        >
                          Portfolio
                        </a>
                      )}

                      {!email &&
                        !phone &&
                        !location &&
                        !linkedinUrl &&
                        !portfolioUrl && (
                          <p>Contact details will appear here.</p>
                        )}
                    </div>
                  </section>

                  <div className="text-white">
                    {skillsContent(true)}
                  </div>
                </aside>
              )}

              {/* Main Content */}
              <main className="min-w-0 p-6 sm:p-9">
                {summary && (
                  <section className="mb-7">
                    <SectionTitle
                      color={sectionColor}
                      minimal={isMinimal}
                    >
                      Professional Summary
                    </SectionTitle>

                    <p className="whitespace-pre-line text-sm leading-6 text-gray-600">
                      {summary}
                    </p>
                  </section>
                )}

                {mainContent}

                {!summary &&
                  education.length === 0 &&
                  experience.length === 0 &&
                  skills.length === 0 &&
                  projects.length === 0 &&
                  certifications.length === 0 && (
                    <p className="mt-16 text-center text-sm text-gray-400">
                      Your CV sections will appear here as you add information.
                    </p>
                  )}
              </main>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
