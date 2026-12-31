
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import Sidebar from "../components/layout/Sidebar";
import Header from "../components/layout/Header";
import { useCVs } from "../features/cvs/hooks/useCVs";
import { formatDate } from "../utils/formatters";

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

export default function CVListPage() {
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState<"all" | "published" | "draft">("all");

  const {
    data: cvs = [],
    isLoading,
    isError,
    refetch,
    isFetching,
  } = useCVs();

  const getPublicCVUrl = (slug: string) =>
    `${window.location.origin}/cv/${slug}`;

  const handleCopyLink = async (slug: string) => {
    try {
      await navigator.clipboard.writeText(getPublicCVUrl(slug));
      toast.success("Public CV link copied!");
    } catch {
      toast.error("Unable to copy the link. Please copy it manually.");
    }
  };

  const handleOpenPublicCV = (slug: string) => {
    window.open(getPublicCVUrl(slug), "_blank", "noopener,noreferrer");
  };

  const filteredCVs = cvs.filter((cv) => {
    const matchesSearch =
      cv.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (cv.template_details?.name || "")
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

    const matchesFilter = filter === "all" || cv.status === filter;

    return matchesSearch && matchesFilter;
  });

  const totalCVs = cvs.length;

  const publishedCVs = cvs.filter(
    (cv) => cv.status === "published"
  ).length;

  const draftCVs = cvs.filter(
    (cv) => cv.status === "draft"
  ).length;

  const publicCVs = cvs.filter(
    (cv) => cv.status === "published" && cv.is_public
  ).length;

  const statistics = [
    {
      label: "Total CVs",
      value: totalCVs,
      mark: "CV",
      description: "All documents",
      markColor: "text-[#6255E7]",
      numberColor: "text-[#17182B]",
    },
    {
      label: "Published",
      value: publishedCVs,
      mark: "✓",
      description: "Ready to share",
      markColor: "text-[#39784A]",
      numberColor: "text-[#39784A]",
    },
    {
      label: "Drafts",
      value: draftCVs,
      mark: "D",
      description: "Still in progress",
      markColor: "text-[#A4772F]",
      numberColor: "text-[#A4772F]",
    },
    {
      label: "Public CVs",
      value: publicCVs,
      mark: "↗",
      description: "Visible online",
      markColor: "text-[#426DA8]",
      numberColor: "text-[#426DA8]",
    },
  ];

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F7F6F2]">
      <Sidebar />

      <main className="min-h-screen min-w-0 md:ml-[260px]">
        <Header />

        <div className="mx-auto max-w-[1600px] space-y-7 p-4 sm:p-6 lg:p-10">
          {/* Editorial hero */}
          <section className="relative overflow-hidden rounded-[28px] border border-[#EAE7DF] bg-[#FBFAF7]">
            <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full border-[34px] border-[#EDEAFF]/80" />
            <div className="pointer-events-none absolute -bottom-24 right-44 h-52 w-52 rounded-full bg-[#F0EDFF] blur-2xl" />

            <div className="relative z-10 grid gap-8 p-6 sm:p-9 lg:grid-cols-[1fr_auto] lg:items-end lg:p-11">
              <div className="max-w-2xl">
                <div className="mb-5 flex flex-wrap items-center gap-3">
                  <span className="rounded-md bg-[#EDEAFF] px-2.5 py-1.5 text-[9px] font-black tracking-[0.18em] text-[#6255E7]">
                    YOUR CAREER WORKSPACE
                  </span>
                  <span className="text-[11px] font-medium text-[#A5A19A]">
                    Your documents, all in one place
                  </span>
                </div>

                <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#A5A19A]">
                  Your professional collection
                </p>

                <h1 className="text-4xl font-black leading-[1.05] tracking-[-0.05em] text-[#17182B] sm:text-5xl lg:text-6xl">
                  My CVs<span className="text-[#6255E7]">.</span>
                </h1>

                <p className="mt-4 max-w-lg text-sm leading-7 text-[#777783] sm:text-base">
                  Manage your professional identity, create impressive
                  resumes, and share your achievements with the world.
                </p>
              </div>

              <div className="relative flex flex-col items-start gap-4 lg:items-end">
                <div className="hidden text-right lg:block">
                  <p className="text-5xl font-black tracking-[-0.06em] text-[#E4E0F8]">
                    EX<span className="text-[#6255E7]">.</span>
                  </p>
                  <p className="text-[9px] font-black tracking-[0.2em] text-[#A5A19A]">
                    YOUR NEXT CHAPTER
                  </p>
                </div>

                <button
                  onClick={() => navigate("/templates")}
                  className="inline-flex shrink-0 items-center justify-center gap-3 rounded-xl bg-[#17182B] px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#17182B]/10 transition hover:-translate-y-0.5 hover:bg-[#6255E7]"
                >
                  <span className="text-lg leading-none">+</span>
                  Create New CV
                </button>
              </div>
            </div>

            <div className="grid h-1 grid-cols-5">
              <div className="bg-[#6255E7]" />
              <div className="bg-[#8A80EA]" />
              <div className="bg-[#B2ABEF]" />
              <div className="bg-[#D4D0F5]" />
              <div className="bg-[#EDEAFF]" />
            </div>
          </section>

          {/* Bento statistics */}
          <section className="grid grid-cols-2 gap-3 xl:grid-cols-4">
            {statistics.map((item, index) => (
              <article
                key={item.label}
                className="group relative overflow-hidden rounded-[22px] border border-[#EAE7DF] bg-white p-4 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#17182B]/5 sm:p-5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div
                    className={`flex h-10 items-center text-xl ${item.markColor}`}
                  >
                    {item.mark}
                  </div>

                  <span className="text-[9px] font-black tracking-[0.16em] text-[#C0BDC5]">
                    0{index + 1}
                  </span>
                </div>

                <p
                  className={`mt-5 text-3xl font-black tracking-[-0.05em] sm:text-4xl ${item.numberColor}`}
                >
                  {String(item.value).padStart(2, "0")}
                </p>

                <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-bold text-[#17182B]">
                    {item.label}
                  </p>
                  <p className="text-[10px] text-[#A5A19A]">
                    {item.description}
                  </p>
                </div>

                <div className="absolute -bottom-7 -right-5 h-20 w-20 rounded-full border-[12px] border-[#F3F1EC] opacity-30 transition-transform duration-500 group-hover:scale-125" />
              </article>
            ))}
          </section>

          {/* CV collection */}
          <section className="space-y-5">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-[9px] font-black uppercase tracking-[0.2em] text-[#6255E7]">
                  Your library / 01
                </p>
                <h2 className="mt-2 text-2xl font-black tracking-tight text-[#17182B]">
                  Your Resumes
                </h2>
                <p className="mt-1 text-sm text-[#9998A0]">
                  All your created CVs in one place.
                </p>
              </div>

              <button
                onClick={() => refetch()}
                disabled={isFetching}
                className="inline-flex items-center justify-center gap-2 self-start rounded-xl border border-[#EAE7DF] bg-white px-4 py-2.5 text-xs font-bold text-[#777783] transition hover:border-[#D7D0FF] hover:text-[#6255E7] disabled:opacity-50 sm:self-auto"
              >
                <span className={isFetching ? "animate-spin" : ""}>↻</span>
                Refresh
              </button>
            </div>

            {/* Search and filters */}
            <div className="grid gap-4 rounded-[22px] border border-[#EAE7DF] bg-[#FBFAF7] p-4 sm:p-5 lg:grid-cols-[1fr_auto] lg:items-center">
              <label className="relative block w-full sm:max-w-md">
                <span className="sr-only">Search your CVs</span>
                <span
                  aria-hidden="true"
                  className="absolute left-4 top-1/2 h-3.5 w-3.5 -translate-y-[60%] rounded-full border-2 border-[#A5A19A] after:absolute after:-bottom-1 after:-right-1 after:h-1.5 after:w-1.5 after:rotate-45 after:bg-[#A5A19A]"
                />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search by CV title or template..."
                  className="w-full rounded-xl border border-[#EAE7DF] bg-white py-3.5 pl-11 pr-4 text-sm text-[#17182B] outline-none transition placeholder:text-[#B0ADB5] focus:border-[#BDB5F5] focus:ring-4 focus:ring-[#F0EDFF]"
                />
              </label>

              <div className="flex flex-wrap gap-2">
                {(["all", "published", "draft"] as const).map((item) => (
                  <button
                    key={item}
                    onClick={() => setFilter(item)}
                    className={`rounded-xl px-4 py-2.5 text-[11px] font-bold capitalize transition ${
                      filter === item
                        ? "bg-[#17182B] text-white shadow-sm"
                        : "border border-[#EAE7DF] bg-white text-[#777783] hover:border-[#D7D0FF] hover:text-[#6255E7]"
                    }`}
                  >
                    {item === "all" ? "All CVs" : item}
                  </button>
                ))}
              </div>
            </div>

            {/* Loading */}
            {isLoading && (
              <div className="rounded-[24px] border border-[#EAE7DF] bg-white py-20 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center text-[#6255E7]">
                  <LoadingMark />
                </div>
                <p className="mt-5 text-sm font-bold text-[#17182B]">
                  Loading your CVs...
                </p>
                <p className="mt-1 text-xs text-[#A5A19A]">
                  Getting your documents ready.
                </p>
              </div>
            )}

            {/* Error */}
            {isError && (
              <div className="rounded-[24px] border border-[#F4D8D5] bg-white px-5 py-16 text-center">
                <EditorialMark className="mx-auto h-14 w-14 text-3xl text-[#C45B55]">
                  !
                </EditorialMark>
                <h3 className="mt-5 font-black text-[#17182B]">
                  Unable to load your CVs
                </h3>
                <p className="mt-2 text-sm text-[#9998A0]">
                  Please check your connection and try again.
                </p>
                <button
                  onClick={() => refetch()}
                  className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#6255E7] px-5 py-3 text-xs font-bold text-white transition hover:bg-[#5144D5]"
                >
                  <span>↻</span>
                  Try Again
                </button>
              </div>
            )}

            {/* Empty state */}
            {!isLoading && !isError && cvs.length === 0 && (
              <div className="overflow-hidden rounded-[26px] border border-[#EAE7DF] bg-[#FBFAF7] px-5 py-20 text-center">
                <EditorialMark className="mx-auto h-20 w-20 text-4xl text-[#6255E7]">
                  CV
                </EditorialMark>

                <p className="mt-6 text-[9px] font-black uppercase tracking-[0.2em] text-[#6255E7]">
                  A blank page is a beginning
                </p>
                <h3 className="mt-2 text-2xl font-black tracking-tight text-[#17182B]">
                  Your journey starts here.
                </h3>
                <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-[#9998A0]">
                  You haven't created a CV yet. Choose a professional
                  template and build your first resume.
                </p>

                <button
                  onClick={() => navigate("/templates")}
                  className="mt-7 inline-flex items-center gap-3 rounded-xl bg-[#17182B] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#6255E7]"
                >
                  <span className="text-lg">+</span>
                  Explore Templates
                </button>
              </div>
            )}

            {/* No search results */}
            {!isLoading &&
              !isError &&
              cvs.length > 0 &&
              filteredCVs.length === 0 && (
                <div className="rounded-[24px] border border-[#EAE7DF] bg-white px-5 py-16 text-center">
                  <EditorialMark className="mx-auto h-12 w-12 text-2xl text-[#9998A0]">
                    ?
                  </EditorialMark>
                  <h3 className="mt-4 font-black text-[#17182B]">
                    No matching CVs found
                  </h3>
                  <p className="mt-2 text-sm text-[#9998A0]">
                    Try another search term or filter.
                  </p>
                  <button
                    onClick={() => {
                      setSearchTerm("");
                      setFilter("all");
                    }}
                    className="mt-4 text-xs font-bold text-[#6255E7] hover:underline"
                  >
                    Clear filters
                  </button>
                </div>
              )}

            {/* CV cards */}
            {!isLoading && !isError && filteredCVs.length > 0 && (
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {filteredCVs.map((cv, index) => (
                  <article
                    key={cv.id}
                    className="group overflow-hidden rounded-[24px] border border-[#EAE7DF] bg-white shadow-[0_5px_20px_rgba(23,24,43,0.025)] transition duration-300 hover:-translate-y-1 hover:border-[#D7D0FF] hover:shadow-xl hover:shadow-[#6255E7]/[0.07]"
                  >
                    {/* Card cover */}
                    <div className="relative min-h-[145px] overflow-hidden border-b border-[#EAE7DF] bg-[#FBFAF7] p-5">
                      <div className="pointer-events-none absolute -right-8 -top-10 h-36 w-36 rounded-full border-[20px] border-[#EDEAFF] transition-transform duration-500 group-hover:scale-110" />
                      <div className="pointer-events-none absolute bottom-0 right-20 h-20 w-20 rounded-full bg-[#F0EDFF]/80 blur-2xl" />

                      <div className="relative z-10 flex items-start justify-between gap-3">
                        <div>
                          <p className="text-[9px] font-black uppercase tracking-[0.2em] text-[#A5A19A]">
                            EXEDU DOCUMENT
                          </p>
                          <p className="mt-3 text-3xl font-black tracking-[-0.06em] text-[#17182B]">
                            CV<span className="text-[#6255E7]">.</span>
                          </p>
                          <p className="mt-1 text-[9px] font-bold tracking-[0.12em] text-[#A5A19A]">
                            {String(index + 1).padStart(2, "0")} / RESUME
                          </p>
                        </div>

                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[9px] font-black uppercase tracking-wider ${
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
                      </div>
                    </div>

                    {/* Card details */}
                    <div className="p-5">
                      <h3 className="truncate text-base font-black tracking-tight text-[#17182B]">
                        {cv.title}
                      </h3>

                      <p className="mt-2 flex items-center gap-2 text-[11px] text-[#9998A0]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#A99FF0]" />
                        {cv.template_details?.name || "CV Template"}
                      </p>

                      <div className="mt-5 flex items-end justify-between gap-3 border-t border-[#F0EEE8] pt-4">
                        <div>
                          <p className="text-[9px] font-black uppercase tracking-[0.16em] text-[#A5A19A]">
                            Last updated
                          </p>
                          <p className="mt-1.5 text-xs font-bold text-[#555563]">
                            {formatDate(cv.updated_at)}
                          </p>
                        </div>

                        {cv.status === "published" && cv.is_public ? (
                          <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#EFF8F0] px-2.5 py-1.5 text-[9px] font-black uppercase tracking-wide text-[#39784A]">
                            <span>↗</span>
                            Public
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#F3F1EC] px-2.5 py-1.5 text-[9px] font-black uppercase tracking-wide text-[#777783]">
                            <span>•</span>
                            Private
                          </span>
                        )}
                      </div>

                      <button
                        onClick={() => navigate(`/cv-builder/${cv.id}`)}
                        className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#17182B] py-3 text-xs font-bold text-white transition hover:bg-[#6255E7]"
                      >
                        Open CV Editor
                        <span className="text-base">→</span>
                      </button>

                      {cv.status === "published" && cv.is_public && cv.slug && (
                        <div className="mt-4 rounded-2xl border border-[#D6EBDD] bg-[#F5FAF5] p-3.5">
                          <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.12em] text-[#39784A]">
                            <span>↗</span>
                            Public CV Link
                          </div>

                          <p className="mt-2 break-all text-[10px] leading-5 text-[#777783]">
                            {getPublicCVUrl(cv.slug)}
                          </p>

                          <div className="mt-3 grid grid-cols-2 gap-2">
                            <button
                              onClick={() => handleCopyLink(cv.slug)}
                              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#D6EBDD] bg-white px-2 py-2.5 text-[10px] font-bold text-[#39784A] transition hover:bg-[#EFF8F0]"
                            >
                              <span>▣</span>
                              Copy Link
                            </button>

                            <button
                              onClick={() => handleOpenPublicCV(cv.slug)}
                              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#D6EBDD] bg-white px-2 py-2.5 text-[10px] font-bold text-[#39784A] transition hover:bg-[#EFF8F0]"
                            >
                              <span>↗</span>
                              View CV
                            </button>
                          </div>
                        </div>
                      )}

                      {cv.status === "published" && !cv.is_public && (
                        <p className="mt-4 flex items-start gap-2 rounded-xl border border-[#F0E4C9] bg-[#FBF5E8] p-3 text-[10px] leading-5 text-[#A4772F]">
                          <span className="mt-0.5 shrink-0 font-black">!</span>
                          Published, but public visibility is disabled.
                        </p>
                      )}

                      {cv.status === "draft" && (
                        <p className="mt-4 flex items-start gap-2 rounded-xl bg-[#F7F6F2] p-3 text-[10px] leading-5 text-[#777783]">
                          <span className="mt-0.5 shrink-0 font-black text-[#A4772F]">
                            •
                          </span>
                          Continue editing and publish this CV when ready.
                        </p>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>

          {/* Footer */}
          <footer className="border-t border-[#EAE7DF] py-7 text-center">
            <p className="text-[9px] font-black uppercase tracking-[0.2em] text-[#A5A19A]">
              Made for your next opportunity
            </p>
            <p className="mt-2 text-xs text-[#777783]">
              © {new Date().getFullYear()}{" "}
              <span className="font-black tracking-[0.14em] text-[#17182B]">
                EXEDU
              </span>
              . Build your future.
            </p>
          </footer>
        </div>
      </main>
    </div>
  );
}