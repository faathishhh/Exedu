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
      className="inline-block h-5 w-5 animate-spin rounded-full border-2 border-[#EDE5FF] border-t-[#7541FF]"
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
      markColor: "text-[#7541FF]",
      numberColor: "text-[#21152F]",
      accent: "from-[#7541FF] to-[#9630FF]",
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
      markColor: "text-[#9630FF]",
      numberColor: "text-[#9630FF]",
      accent: "from-[#9630FF] to-[#C11AFF]",
    },
  ];

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F8F6FC]">
      <Sidebar />

      <main className="min-h-screen min-w-0 md:ml-[268px]">
        <Header />

        <div className="ex-page mx-auto max-w-[1600px] space-y-8 p-4 sm:p-6 lg:p-10">

          {/* Hero */}
          <section className="relative isolate overflow-hidden rounded-[30px] bg-[#21152F] shadow-xl shadow-[#7541FF]/10">
           <ExeduHero />
            <div className="pointer-events-none absolute -right-20 -top-28 h-80 w-80 rounded-full bg-[#9630FF]/25 blur-[90px]" />
            <div className="pointer-events-none absolute -bottom-36 left-1/3 h-72 w-72 rounded-full bg-[#C11AFF]/20 blur-[90px]" />

            <div className="pointer-events-none absolute right-16 top-8 hidden h-52 w-52 rounded-full border border-white/10 lg:block" />
            <div className="pointer-events-none absolute right-28 top-20 hidden h-32 w-32 rounded-full border border-white/10 lg:block" />

            <div className="relative z-10 grid gap-8 p-6 sm:p-9 lg:grid-cols-[1fr_auto] lg:items-end lg:p-11">
              <div className="max-w-2xl">
                <div className="mb-6 flex flex-wrap items-center gap-3">
                  <span className="rounded-full border border-white/15 bg-white/[0.08] px-4 py-2 text-[9px] font-black tracking-[0.18em] text-[#D9BFFF]">
                    YOUR CAREER WORKSPACE
                  </span>

                  <span className="text-[10px] font-semibold text-white/45">
                    Your documents, all in one place
                  </span>
                </div>

                <p className="mb-2 text-[9px] font-black uppercase tracking-[0.2em] text-white/45">
                  Your professional collection
                </p>

                <h1 className="text-4xl font-black leading-[1.05] tracking-[-0.065em] text-white sm:text-5xl lg:text-6xl">
                  My CVs<span className="bg-gradient-to-r from-[#BFA3FF] to-[#FFB6E9] bg-clip-text text-transparent">.</span>
                </h1>

                <p className="mt-5 max-w-lg text-sm leading-7 text-white/55 sm:text-base">
                  Manage your professional identity, create impressive
                  resumes, and share your achievements with the world.
                </p>
              </div>

              <div className="relative flex flex-col items-start gap-4 lg:items-end">
                <div className="hidden text-right lg:block">
                  <p className="text-5xl font-black tracking-[-0.08em] text-white/15">
                    EX<span className="text-[#C11AFF]">.</span>
                  </p>
                  <p className="text-[9px] font-black tracking-[0.2em] text-white/45">
                    YOUR NEXT CHAPTER
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => navigate("/templates")}
                  className="group inline-flex items-center justify-center gap-4 rounded-xl bg-gradient-to-r from-[#7541FF] to-[#C11AFF] px-6 py-4 text-sm font-bold text-white shadow-lg shadow-[#9630FF]/25 transition duration-300 hover:-translate-y-1 hover:shadow-[#9630FF]/40"
                >
                  Create New CV
                  <span className="text-xl font-light transition-transform group-hover:translate-x-1">
                    +
                  </span>
                </button>
              </div>
            </div>

            <div className="relative z-10 grid h-1 grid-cols-5">
              <div className="bg-[#7541FF]" />
              <div className="bg-[#9630FF]" />
              <div className="bg-[#B34AFF]" />
              <div className="bg-[#D56DFF]" />
              <div className="bg-[#C11AFF]" />
            </div>
          </section>

          {/* Statistics */}
          <section className="grid grid-cols-2 gap-3 xl:grid-cols-4">
            {statistics.map((item, index) => (
              <article
                key={item.label}
                className="group relative overflow-hidden rounded-[22px] border border-[#EDE5F7] bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#DCCBFF] hover:shadow-xl hover:shadow-[#7541FF]/[0.07]"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className={`text-xl font-black ${item.markColor}`}>
                    {item.mark}
                  </span>

                  <span className="text-[9px] font-black tracking-[0.16em] text-[#C0B8CA]">
                    0{index + 1}
                  </span>
                </div>

                <p
                  className={`mt-6 text-3xl font-black tracking-[-0.06em] sm:text-4xl ${item.numberColor}`}
                >
                  {String(item.value).padStart(2, "0")}
                </p>

                <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-black text-[#21152F]">
                    {item.label}
                  </p>

                  <p className="text-[10px] text-[#A59DAF]">
                    {item.description}
                  </p>
                </div>

                <div className={`absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r ${item.accent}`} />
                <div className="pointer-events-none absolute -bottom-7 -right-5 h-20 w-20 rounded-full border-[12px] border-[#F4EFFB] opacity-60 transition-transform duration-500 group-hover:scale-125" />
              </article>
            ))}
          </section>

          {/* Collection */}
          <section className="space-y-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-[9px] font-black uppercase tracking-[0.2em] text-[#9630FF]">
                  Your library / 01
                </p>

                <h2 className="mt-2 text-3xl font-black tracking-[-0.055em] text-[#21152F]">
                  Your Resumes<span className="text-[#9630FF]">.</span>
                </h2>

                <p className="mt-2 text-sm text-[#9891A3]">
                  All your created CVs in one place.
                </p>
              </div>

              <button
                type="button"
                onClick={() => refetch()}
                disabled={isFetching}
                className="inline-flex items-center justify-center gap-3 self-start rounded-xl border border-[#EDE5F7] bg-white px-4 py-3 text-xs font-bold text-[#81798D] shadow-sm transition hover:border-[#CDB6FF] hover:text-[#7541FF] disabled:opacity-50 sm:self-auto"
              >
                <span className={isFetching ? "animate-spin" : ""}>↻</span>
                Refresh
              </button>
            </div>

            {/* Search and Filters */}
            <div className="grid gap-4 rounded-[22px] border border-[#EDE5F7] bg-white p-4 shadow-sm sm:p-5 lg:grid-cols-[1fr_auto] lg:items-center">
              <label className="relative block w-full sm:max-w-md">
                <span className="sr-only">Search your CVs</span>

                <span
                  aria-hidden="true"
                  className="absolute left-4 top-1/2 h-3.5 w-3.5 -translate-y-[60%] rounded-full border-2 border-[#A59DAF] after:absolute after:-bottom-1 after:-right-1 after:h-1.5 after:w-1.5 after:rotate-45 after:bg-[#A59DAF]"
                />

                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search by CV title or template..."
                  className="w-full rounded-xl border border-[#EDE5F7] bg-[#FBF9FF] py-3.5 pl-11 pr-4 text-sm text-[#21152F] outline-none transition placeholder:text-[#B0A9B8] focus:border-[#B99AFF] focus:bg-white focus:ring-4 focus:ring-[#7541FF]/10"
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
                        ? "bg-gradient-to-r from-[#7541FF] to-[#9630FF] text-white shadow-lg shadow-[#7541FF]/20"
                        : "border border-[#EDE5F7] bg-[#FBF9FF] text-[#81798D] hover:border-[#CDB6FF] hover:text-[#7541FF]"
                    }`}
                  >
                    {item === "all" ? "All CVs" : item}
                  </button>
                ))}
              </div>
            </div>

            {/* Loading */}
            {isLoading && (
              <div className="rounded-[22px] border border-[#EDE5F7] bg-white py-20 text-center">
                <LoadingMark />

                <p className="mt-5 text-sm font-black text-[#21152F]">
                  Loading your CVs...
                </p>

                <p className="mt-1 text-xs text-[#A59DAF]">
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

                <h3 className="mt-5 font-black text-[#21152F]">
                  Unable to load your CVs
                </h3>

                <p className="mt-2 text-sm text-[#9891A3]">
                  Please check your connection and try again.
                </p>

                <button
                  type="button"
                  onClick={() => refetch()}
                  className="mt-5 rounded-xl bg-[#21152F] px-5 py-3 text-xs font-black text-white transition hover:bg-[#7541FF]"
                >
                  Try Again ↻
                </button>
              </div>
            )}

            {/* Empty State */}
            {!isLoading && !isError && cvs.length === 0 && (
              <div className="overflow-hidden rounded-[26px] border border-[#EDE5F7] bg-white px-5 py-20 text-center">
                <EditorialMark className="mx-auto h-20 w-20 rounded-[26px] border border-[#EDE5F7] bg-gradient-to-br from-[#F5EEFF] to-[#FCEEFF] text-2xl text-[#7541FF]">
                  CV
                </EditorialMark>

                <p className="mt-6 text-[9px] font-black uppercase tracking-[0.2em] text-[#9630FF]">
                  A blank page is a beginning
                </p>

                <h3 className="mt-2 text-2xl font-black tracking-tight text-[#21152F]">
                  Your journey starts here.
                </h3>

                <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-[#9891A3]">
                  You haven't created a CV yet. Choose a professional
                  template and build your first resume.
                </p>

                <button
                  type="button"
                  onClick={() => navigate("/templates")}
                  className="mt-7 inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-[#7541FF] to-[#C11AFF] px-6 py-4 text-sm font-bold text-white shadow-lg shadow-[#7541FF]/20 transition hover:-translate-y-1"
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
                <div className="rounded-[22px] border border-[#EDE5F7] bg-white px-5 py-16 text-center">
                  <EditorialMark className="mx-auto h-12 w-12 rounded-xl border border-[#EDE5F7] bg-[#FBF9FF] text-2xl text-[#9891A3]">
                    ?
                  </EditorialMark>

                  <h3 className="mt-4 font-black text-[#21152F]">
                    No matching CVs found
                  </h3>

                  <p className="mt-2 text-sm text-[#9891A3]">
                    Try another search term or filter.
                  </p>

                  <button
                    type="button"
                    onClick={() => {
                      setSearchTerm("");
                      setFilter("all");
                    }}
                    className="mt-4 text-xs font-black text-[#7541FF] hover:underline"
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
                    className="group overflow-hidden rounded-[24px] border border-[#EDE5F7] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#D7C3FF] hover:shadow-xl hover:shadow-[#7541FF]/[0.09]"
                  >
                    {/* Card Cover */}
                    <div className="relative min-h-[155px] overflow-hidden border-b border-[#EDE5F7] bg-gradient-to-br from-[#F5EEFF] via-[#FBF9FF] to-[#FCEEFF] p-5">
                      <div className="pointer-events-none absolute -right-8 -top-10 h-36 w-36 rounded-full border-[20px] border-[#E5D8FF] transition-transform duration-500 group-hover:scale-110" />

                      <div className="pointer-events-none absolute bottom-0 right-20 h-20 w-20 rounded-full bg-[#E6D5FF]/80 blur-2xl" />

                      <div className="relative z-10 flex items-start justify-between gap-3">
                        <div>
                          <p className="text-[9px] font-black uppercase tracking-[0.2em] text-[#9B8DAE]">
                            EXEDU DOCUMENT
                          </p>

                          <p className="mt-3 text-4xl font-black tracking-[-0.08em] text-[#21152F]">
                            CV<span className="text-[#9630FF]">.</span>
                          </p>

                          <p className="mt-1 text-[9px] font-black tracking-[0.12em] text-[#9B8DAE]">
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
                      <h3 className="truncate text-base font-black tracking-tight text-[#21152F]">
                        {cv.title}
                      </h3>

                      <p className="mt-2 flex items-center gap-2 text-[11px] text-[#9891A3]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#A98AFF]" />
                        {cv.template_details?.name || "CV Template"}
                      </p>

                      <div className="mt-5 flex items-end justify-between gap-3 border-t border-[#F1ECF6] pt-4">
                        <div>
                          <p className="text-[9px] font-black uppercase tracking-[0.16em] text-[#A59DAF]">
                            Last updated
                          </p>

                          <p className="mt-1.5 text-xs font-bold text-[#555064]">
                            {formatDate(cv.updated_at)}
                          </p>
                        </div>

                        {cv.status === "published" && cv.is_public ? (
                          <span className="rounded-full border border-emerald-100 bg-emerald-50 px-3 py-2 text-[9px] font-black uppercase tracking-wide text-emerald-700">
                            ↗ Public
                          </span>
                        ) : (
                          <span className="rounded-full border border-[#EDE5F7] bg-[#F8F6FC] px-3 py-2 text-[9px] font-black uppercase tracking-wide text-[#81798D]">
                            • Private
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => navigate(`/cv-builder/${cv.id}`)}
                        className="group/button mt-5 flex w-full items-center justify-center gap-3 rounded-xl bg-[#21152F] py-3.5 text-xs font-black text-white transition duration-300 hover:bg-gradient-to-r hover:from-[#7541FF] hover:to-[#9630FF]"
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

                          <p className="mt-2 break-all text-[10px] leading-5 text-[#777783]">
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
                        <p className="mt-4 rounded-xl border border-[#EDE5F7] bg-[#F8F6FC] p-3 text-[10px] leading-5 text-[#81798D]">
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
          <footer className="border-t border-[#EDE5F7] py-7 text-center">
            <p className="text-[9px] font-black uppercase tracking-[0.2em] text-[#A59DAF]">
              Made for your next opportunity
            </p>

            <p className="mt-2 text-xs text-[#81798D]">
              © {new Date().getFullYear()}{" "}
              <span className="font-black tracking-[0.14em] text-[#21152F]">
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
