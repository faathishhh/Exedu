import ExeduHero from "./ExeduHero";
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
      className="inline-block h-5 w-5 animate-spin rounded-full border-2 border-[#E4E4E7] border-t-[#0B0B0C]"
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
      markColor: "text-[#0B0B0C]",
      numberColor: "text-[#0B0B0C]",
      accent: "from-[#0B0B0C] to-[#0B0B0C]",
    },
    {
      label: "Published",
      value: publishedCVs,
      mark: "✓",
      description: "Ready to share",
      markColor: "text-emerald-600",
      numberColor: "text-emerald-700",
      accent: "from-emerald-400 to-teal-500",
    },
    {
      label: "Drafts",
      value: draftCVs,
      mark: "D",
      description: "Still in progress",
      markColor: "text-amber-600",
      numberColor: "text-amber-700",
      accent: "from-amber-400 to-orange-400",
    },
    {
      label: "Public CVs",
      value: publicCVs,
      mark: "↗",
      description: "Visible online",
      markColor: "text-[#0B0B0C]",
      numberColor: "text-[#0B0B0C]",
      accent: "from-[#0B0B0C] to-[#0B0B0C]",
    },
  ];

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F9F9F9]">
      <Sidebar />

      <main className="min-h-screen min-w-0 md:ml-[268px]">
        <Header />

        <div className="ex-page mx-auto max-w-[1600px] space-y-8 p-4 sm:p-6 lg:p-10">

          {/* Hero */}
          <section className="relative isolate overflow-hidden rounded-[30px] border border-black/10 bg-[#F9F9F9] shadow-xl shadow-[#0B0B0C]/10">
           <ExeduHero />

            <div className="pointer-events-none absolute right-16 top-8 hidden h-52 w-52 rounded-full border border-black/15 lg:block" />
            <div className="pointer-events-none absolute right-28 top-20 hidden h-32 w-32 rounded-full border border-black/15 lg:block" />

            <div className="relative z-10 grid gap-8 p-6 sm:p-9 lg:grid-cols-[1fr_auto] lg:items-end lg:p-11">
              <div className="max-w-2xl">
                <div className="mb-6 flex flex-wrap items-center gap-3">
                  <span className="rounded-full border border-black/15 bg-white/80 px-4 py-2 text-[9px] font-black tracking-[0.18em] text-[#0B0B0C]">
                    YOUR CAREER WORKSPACE
                  </span>

                  <span className="text-[10px] font-semibold text-[#45454B]">
                    Your documents, all in one place
                  </span>
                </div>

                <p className="mb-2 text-[9px] font-black uppercase tracking-[0.2em] text-[#45454B]">
                  Your professional collection
                </p>

                <h1 className="text-4xl font-black leading-[1.05] tracking-[-0.065em] text-[#0B0B0C] sm:text-5xl lg:text-6xl">
                  My CVs<span className="bg-gradient-to-r from-[#0B0B0C] to-[#0B0B0C] bg-clip-text text-transparent">.</span>
                </h1>

                <p className="mt-5 max-w-lg text-sm leading-7 text-[#45454B] sm:text-base">
                  Manage your professional identity, create impressive
                  resumes, and share your achievements with the world.
                </p>
              </div>

              <div className="relative flex flex-col items-start gap-4 lg:items-end">
                <div className="hidden text-right lg:block">
                  <p className="text-5xl font-black tracking-[-0.08em] text-[#45454B]">
                    EX<span className="text-[#0B0B0C]">.</span>
                  </p>
                  <p className="text-[9px] font-black tracking-[0.2em] text-[#45454B]">
                    YOUR NEXT CHAPTER
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => navigate("/templates")}
                  className="group inline-flex items-center justify-center gap-4 rounded-xl bg-gradient-to-r from-[#0B0B0C] to-[#0B0B0C] px-6 py-4 text-sm font-bold !text-white shadow-lg shadow-[#0B0B0C]/25 transition duration-300 hover:-translate-y-1 hover:shadow-[#0B0B0C]/40"
                >
                  Create New CV
                  <span className="text-xl font-light transition-transform group-hover:translate-x-1">
                    +
                  </span>
                </button>
              </div>
            </div>

            <div className="relative z-10 grid h-1 grid-cols-5">
              <div className="bg-[#0B0B0C]" />
              <div className="bg-[#0B0B0C]" />
              <div className="bg-[#0B0B0C]" />
              <div className="bg-[#0B0B0C]" />
              <div className="bg-[#0B0B0C]" />
            </div>
          </section>

          {/* Statistics */}
          <section className="grid grid-cols-2 gap-3 xl:grid-cols-4">
            {statistics.map((item, index) => (
              <article
                key={item.label}
                className="group relative overflow-hidden rounded-[22px] border border-[#E4E4E7] bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#A1A1AA] hover:shadow-xl hover:shadow-[#0B0B0C]/[0.07]"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className={`text-xl font-black ${item.markColor}`}>
                    {item.mark}
                  </span>

                  <span className="text-[9px] font-black tracking-[0.16em] text-[#62626A]">
                    0{index + 1}
                  </span>
                </div>

                <p
                  className={`mt-6 text-3xl font-black tracking-[-0.06em] sm:text-4xl ${item.numberColor}`}
                >
                  {String(item.value).padStart(2, "0")}
                </p>

                <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-black text-[#0B0B0C]">
                    {item.label}
                  </p>

                  <p className="text-[10px] text-[#62626A]">
                    {item.description}
                  </p>
                </div>

                <div className={`absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r ${item.accent}`} />
                <div className="pointer-events-none absolute -bottom-7 -right-5 h-20 w-20 rounded-full border-[12px] border-[#F4F4F5] opacity-60 transition-transform duration-500 group-hover:scale-125" />
              </article>
            ))}
          </section>

          {/* Collection */}
          <section className="space-y-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-[9px] font-black uppercase tracking-[0.2em] text-[#0B0B0C]">
                  Your library / 01
                </p>

                <h2 className="mt-2 text-3xl font-black tracking-[-0.055em] text-[#0B0B0C]">
                  Your Resumes<span className="text-[#0B0B0C]">.</span>
                </h2>

                <p className="mt-2 text-sm text-[#62626A]">
                  All your created CVs in one place.
                </p>
              </div>

              <button
                type="button"
                onClick={() => refetch()}
                disabled={isFetching}
                className="inline-flex items-center justify-center gap-3 self-start rounded-xl border border-[#E4E4E7] bg-white px-4 py-3 text-xs font-bold text-[#62626A] shadow-sm transition hover:border-[#A1A1AA] hover:text-[#0B0B0C] disabled:opacity-50 sm:self-auto"
              >
                <span className={isFetching ? "animate-spin" : ""}>↻</span>
                Refresh
              </button>
            </div>

            {/* Search and Filters */}
            <div className="grid gap-4 rounded-[22px] border border-[#E4E4E7] bg-white p-4 shadow-sm sm:p-5 lg:grid-cols-[1fr_auto] lg:items-center">
              <label className="relative block w-full sm:max-w-md">
                <span className="sr-only">Search your CVs</span>

                <span
                  aria-hidden="true"
                  className="absolute left-4 top-1/2 h-3.5 w-3.5 -translate-y-[60%] rounded-full border-2 border-[#62626A] after:absolute after:-bottom-1 after:-right-1 after:h-1.5 after:w-1.5 after:rotate-45 after:bg-[#62626A]"
                />

                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search by CV title or template..."
                  className="w-full rounded-xl border border-[#E4E4E7] bg-[#F4F4F5] py-3.5 pl-11 pr-4 text-sm text-[#0B0B0C] outline-none transition placeholder:text-[#62626A] focus:border-[#0B0B0C] focus:bg-white focus:ring-4 focus:ring-[#0B0B0C]/10"
                />
              </label>

              <div className="flex flex-wrap gap-2">
                {(["all", "published", "draft"] as const).map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setFilter(item)}
                    className={`rounded-xl px-4 py-3 text-[10px] font-black uppercase tracking-wider transition ${
                      filter === item
                        ? "bg-gradient-to-r from-[#0B0B0C] to-[#0B0B0C] text-white shadow-lg shadow-[#0B0B0C]/20"
                        : "border border-[#E4E4E7] bg-[#F4F4F5] text-[#62626A] hover:border-[#A1A1AA] hover:text-[#0B0B0C]"
                    }`}
                  >
                    {item === "all" ? "All CVs" : item}
                  </button>
                ))}
              </div>
            </div>

            {/* Loading */}
            {isLoading && (
              <div className="rounded-[22px] border border-[#E4E4E7] bg-white py-20 text-center">
                <LoadingMark />

                <p className="mt-5 text-sm font-black text-[#0B0B0C]">
                  Loading your CVs...
                </p>

                <p className="mt-1 text-xs text-[#62626A]">
                  Getting your documents ready.
                </p>
              </div>
            )}

            {/* Error */}
            {isError && (
              <div className="rounded-[22px] border border-red-100 bg-white px-5 py-16 text-center">
                <EditorialMark className="mx-auto h-14 w-14 rounded-2xl border border-red-100 bg-red-50 text-3xl text-red-500">
                  !
                </EditorialMark>

                <h3 className="mt-5 font-black text-[#0B0B0C]">
                  Unable to load your CVs
                </h3>

                <p className="mt-2 text-sm text-[#62626A]">
                  Please check your connection and try again.
                </p>

                <button
                  type="button"
                  onClick={() => refetch()}
                  className="mt-5 rounded-xl bg-[#0B0B0C] px-5 py-3 text-xs font-black text-white transition hover:bg-[#0B0B0C]"
                >
                  Try Again ↻
                </button>
              </div>
            )}

            {/* Empty State */}
            {!isLoading && !isError && cvs.length === 0 && (
              <div className="overflow-hidden rounded-[26px] border border-[#E4E4E7] bg-white px-5 py-20 text-center">
                <EditorialMark className="mx-auto h-20 w-20 rounded-[26px] border border-[#E4E4E7] bg-gradient-to-br from-[#F4F4F5] to-[#F4F4F5] text-2xl text-[#0B0B0C]">
                  CV
                </EditorialMark>

                <p className="mt-6 text-[9px] font-black uppercase tracking-[0.2em] text-[#0B0B0C]">
                  A blank page is a beginning
                </p>

                <h3 className="mt-2 text-2xl font-black tracking-tight text-[#0B0B0C]">
                  Your journey starts here.
                </h3>

                <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-[#62626A]">
                  You haven't created a CV yet. Choose a professional
                  template and build your first resume.
                </p>

                <button
                  type="button"
                  onClick={() => navigate("/templates")}
                  className="mt-7 inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-[#0B0B0C] to-[#0B0B0C] px-6 py-4 text-sm font-bold text-white shadow-lg shadow-[#0B0B0C]/20 transition hover:-translate-y-1"
                >
                  Explore Templates <span>↗</span>
                </button>
              </div>
            )}

            {/* No Search Results */}
            {!isLoading &&
              !isError &&
              cvs.length > 0 &&
              filteredCVs.length === 0 && (
                <div className="rounded-[22px] border border-[#E4E4E7] bg-white px-5 py-16 text-center">
                  <EditorialMark className="mx-auto h-12 w-12 rounded-xl border border-[#E4E4E7] bg-[#F4F4F5] text-2xl text-[#62626A]">
                    ?
                  </EditorialMark>

                  <h3 className="mt-4 font-black text-[#0B0B0C]">
                    No matching CVs found
                  </h3>

                  <p className="mt-2 text-sm text-[#62626A]">
                    Try another search term or filter.
                  </p>

                  <button
                    type="button"
                    onClick={() => {
                      setSearchTerm("");
                      setFilter("all");
                    }}
                    className="mt-4 text-xs font-black text-[#0B0B0C] hover:underline"
                  >
                    Clear filters
                  </button>
                </div>
              )}

            {/* CV Cards */}
            {!isLoading && !isError && filteredCVs.length > 0 && (
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {filteredCVs.map((cv, index) => (
                  <article
                    key={cv.id}
                    className="group overflow-hidden rounded-[24px] border border-[#E4E4E7] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#A1A1AA] hover:shadow-xl hover:shadow-[#0B0B0C]/[0.09]"
                  >
                    {/* Card Cover */}
                    <div className="relative min-h-[155px] overflow-hidden border-b border-[#E4E4E7] bg-gradient-to-br from-[#F4F4F5] via-[#F4F4F5] to-[#F4F4F5] p-5">
                      <div className="pointer-events-none absolute -right-8 -top-10 h-36 w-36 rounded-full border-[20px] border-[#E4E4E7] transition-transform duration-500 group-hover:scale-110" />

                      <div className="pointer-events-none absolute bottom-0 right-20 h-20 w-20 rounded-full bg-[#E4E4E7]/80 blur-2xl" />

                      <div className="relative z-10 flex items-start justify-between gap-3">
                        <div>
                          <p className="text-[9px] font-black uppercase tracking-[0.2em] text-[#62626A]">
                            EXEDU DOCUMENT
                          </p>

                          <p className="mt-3 text-4xl font-black tracking-[-0.08em] text-[#0B0B0C]">
                            CV<span className="text-[#0B0B0C]">.</span>
                          </p>

                          <p className="mt-1 text-[9px] font-black tracking-[0.12em] text-[#62626A]">
                            {String(index + 1).padStart(2, "0")} / RESUME
                          </p>
                        </div>

                        <span
                          className={`inline-flex items-center gap-2 rounded-full border px-3 py-2 text-[9px] font-black uppercase tracking-wider ${
                            cv.status === "published"
                              ? "border-emerald-100 bg-emerald-50 text-emerald-700"
                              : "border-amber-100 bg-amber-50 text-amber-700"
                          }`}
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-current" />
                          {cv.status}
                        </span>
                      </div>
                    </div>

                    {/* Card Details */}
                    <div className="p-5">
                      <h3 className="truncate text-base font-black tracking-tight text-[#0B0B0C]">
                        {cv.title}
                      </h3>

                      <p className="mt-2 flex items-center gap-2 text-[11px] text-[#62626A]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#52525B]" />
                        {cv.template_details?.name || "CV Template"}
                      </p>

                      <div className="mt-5 flex items-end justify-between gap-3 border-t border-[#E4E4E7] pt-4">
                        <div>
                          <p className="text-[9px] font-black uppercase tracking-[0.16em] text-[#62626A]">
                            Last updated
                          </p>

                          <p className="mt-1.5 text-xs font-bold text-[#62626A]">
                            {formatDate(cv.updated_at)}
                          </p>
                        </div>

                        {cv.status === "published" && cv.is_public ? (
                          <span className="rounded-full border border-emerald-100 bg-emerald-50 px-3 py-2 text-[9px] font-black uppercase tracking-wide text-emerald-700">
                            ↗ Public
                          </span>
                        ) : (
                          <span className="rounded-full border border-[#E4E4E7] bg-[#F9F9F9] px-3 py-2 text-[9px] font-black uppercase tracking-wide text-[#62626A]">
                            • Private
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => navigate(`/cv-builder/${cv.id}`)}
                        className="group/button mt-5 flex w-full items-center justify-center gap-3 rounded-xl bg-[#0B0B0C] py-3.5 text-xs font-black text-white transition duration-300 hover:bg-gradient-to-r hover:from-[#0B0B0C] hover:to-[#0B0B0C]"
                      >
                        Open CV Editor
                        <span className="text-base transition-transform group-hover/button:translate-x-1">
                          →
                        </span>
                      </button>

                      {cv.status === "published" && cv.is_public && cv.slug && (
                        <div className="mt-4 rounded-2xl border border-emerald-100 bg-[#F5FAF6] p-3.5">
                          <div className="flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.12em] text-emerald-700">
                            <span>↗</span>
                            Public CV Link
                          </div>

                          <p className="mt-2 break-all text-[10px] leading-5 text-[#62626A]">
                            {getPublicCVUrl(cv.slug)}
                          </p>

                          <div className="mt-3 grid grid-cols-2 gap-2">
                            <button
                              type="button"
                              onClick={() => handleCopyLink(cv.slug)}
                              className="rounded-lg border border-emerald-100 bg-white px-2 py-3 text-[10px] font-black text-emerald-700 transition hover:bg-emerald-50"
                            >
                              ▣ Copy Link
                            </button>

                            <button
                              type="button"
                              onClick={() => handleOpenPublicCV(cv.slug)}
                              className="rounded-lg border border-emerald-100 bg-white px-2 py-3 text-[10px] font-black text-emerald-700 transition hover:bg-emerald-50"
                            >
                              ↗ View CV
                            </button>
                          </div>
                        </div>
                      )}

                      {cv.status === "published" && !cv.is_public && (
                        <p className="mt-4 rounded-xl border border-amber-100 bg-amber-50 p-3 text-[10px] leading-5 text-amber-800">
                          Published, but public visibility is disabled.
                        </p>
                      )}

                      {cv.status === "draft" && (
                        <p className="mt-4 rounded-xl border border-[#E4E4E7] bg-[#F9F9F9] p-3 text-[10px] leading-5 text-[#62626A]">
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
          <footer className="border-t border-[#E4E4E7] py-7 text-center">
            <p className="text-[9px] font-black uppercase tracking-[0.2em] text-[#62626A]">
              Made for your next opportunity
            </p>

            <p className="mt-2 text-xs text-[#62626A]">
              © {new Date().getFullYear()}{" "}
              <span className="font-black tracking-[0.14em] text-[#0B0B0C]">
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
