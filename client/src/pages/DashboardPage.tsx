import ExeduHero from "./ExeduHero";
import type { ReactNode } from "react";
import { useNavigate } from "react-router-dom";

import Sidebar from "../components/layout/Sidebar";
import Header from "../components/layout/Header";
import StatCard from "../features/dashboard/components/StatCard";
import { useAnalytics } from "../features/analytics/hooks/useAnalytics";
import {
  formatDate,
  formatNumber,
  formatRelativeDate,
} from "../utils/formatters";
import { useAuth } from "../features/auth/context/AuthContext";

const activityMarks: Record<string, string> = {
  cv_created: "+",
  cv_updated: "↗",
  cv_published: "✓",
  cv_downloaded: "↓",
};

function SectionLabel({
  number,
  children,
}: {
  number: string;
  children: ReactNode;
}) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-[10px] font-black tracking-[0.2em] text-[#0B0B0C]">
        {number}
      </span>
      <span className="h-px w-8 bg-gradient-to-r from-[#0B0B0C] to-[#0B0B0C]" />
      <span className="text-[9px] font-bold tracking-[0.2em] text-[#62626A]">
        {children}
      </span>
    </div>
  );
}

function EditorialMark({
  children,
  className = "",
}: {
  children: ReactNode;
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

function ActivityMarker({ type }: { type: string }) {
  return (
    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#E4E4E7] bg-gradient-to-br from-[#F4F4F5] to-[#F4F4F5] text-lg font-black text-[#0B0B0C]">
      {activityMarks[type] ?? "•"}
    </div>
  );
}

export default function DashboardPage() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const { data, isLoading, isError, refetch, isFetching } =
    useAnalytics();

  const statistics = data?.cv_statistics;
  const activities = data?.recent_activities ?? [];
  const cvs = data?.cv_analytics ?? [];
  const completion = data?.profile_completion;
  const dailyViews = data?.daily_views ?? [];

  const completionPercentage = Math.min(
    Math.max(completion?.percentage ?? 0, 0),
    100
  );

  const maxViews = Math.max(
    ...dailyViews.map((day) => day.views),
    1
  );

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F9F9F9]">
      <Sidebar />

      <main className="min-h-screen min-w-0 md:ml-[268px]">
        <Header />

        <div className="ex-page mx-auto max-w-[1600px] space-y-8 p-4 sm:p-6 lg:p-10">

          {/* Welcome Hero */}
          <section className="relative isolate overflow-hidden rounded-[30px] border border-black/10 bg-[#F9F9F9] shadow-2xl shadow-[#0B0B0C]/10">
            <ExeduHero />
            <div className="pointer-events-none absolute right-16 top-8 h-64 w-64 rounded-full border border-black/15" />
            <div className="pointer-events-none absolute right-28 top-20 h-40 w-40 rounded-full border border-black/15" />

            <div className="relative z-10 grid gap-10 p-7 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center lg:p-12">
              <div className="max-w-2xl">
                <div className="mb-7 flex flex-wrap items-center gap-3">
                  <span className="rounded-full border border-black/15 bg-white/80 px-4 py-2 text-[9px] font-black tracking-[0.18em] text-[#0B0B0C]">
                    YOUR PERSONAL WORKSPACE
                  </span>

                  <span className="text-[10px] font-semibold tracking-[0.14em] text-[#45454B]">
                    EXEDU / 01
                  </span>
                </div>

                <p className="text-xs font-medium text-[#45454B]">
                  Your professional journey continues here.
                </p>

                <h2 className="mt-4 text-4xl font-black leading-[1.08] tracking-[-0.06em] text-[#0B0B0C] sm:text-5xl lg:text-6xl">
                  Welcome back,
                  <br />
                  <span className="bg-gradient-to-r from-[#0B0B0C] via-[#0B0B0C] to-[#0B0B0C] bg-clip-text text-transparent">
                    {user?.full_name?.split(" ")[0] || "there"}.
                  </span>
                </h2>

                <p className="mt-6 max-w-lg text-sm leading-7 text-[#45454B] sm:text-base">
                  Your next opportunity starts with a great CV.
                  Keep building, improving, and showcasing your
                  professional story.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => navigate("/templates")}
                    className="group inline-flex items-center gap-5 rounded-xl bg-[#0B0B0C] px-6 py-4 text-sm font-bold !text-white shadow-xl shadow-[#0B0B0C]/25 transition duration-300 hover:-translate-y-1 hover:shadow-[#0B0B0C]/40"
                  >
                    Create New CV
                    <span className="text-xl font-light transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => navigate("/cvs")}
                    className="inline-flex items-center gap-4 rounded-xl border border-black/15 bg-white/80 px-6 py-4 text-sm font-bold text-[#0B0B0C] transition hover:border-black/15 hover:bg-white/80"
                  >
                    Explore My CVs <span>↗</span>
                  </button>
                </div>
              </div>

              <div className="relative hidden h-64 w-64 items-center justify-center lg:flex">
                <div className="absolute inset-0 animate-[spin_35s_linear_infinite] rounded-full border border-dashed border-black/15" />
                <div className="absolute inset-7 rounded-full border border-black/15" />
                <div className="absolute inset-14 rounded-full bg-gradient-to-br from-[#0B0B0C]/30 to-[#0B0B0C]/20 blur-xl" />

                <div className="relative flex h-36 w-36 flex-col items-center justify-center rounded-[32px] border border-black/15 bg-white/80 shadow-2xl backdrop-blur-xl">
                  <span className="bg-gradient-to-r from-[#0B0B0C] to-[#0B0B0C] bg-clip-text text-6xl font-black tracking-[-0.1em] text-transparent">
                    EX.
                  </span>
                  <span className="mt-2 text-[8px] font-black tracking-[0.22em] text-[#45454B]">
                    BUILD YOUR FUTURE
                  </span>
                </div>

                <span className="absolute right-0 top-10 flex h-12 w-12 items-center justify-center rounded-2xl border border-black/15 bg-white/80 text-xl text-[#0B0B0C] backdrop-blur-xl">
                  +
                </span>

                <span className="absolute bottom-7 left-0 flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0B0B0C] to-[#0B0B0C] text-xs font-black !text-white shadow-lg">
                  01
                </span>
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

          {/* Loading */}
          {isLoading && (
            <div className="flex min-h-[280px] items-center justify-center rounded-3xl border border-[#E4E4E7] bg-white">
              <div className="text-center">
                <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-[#E4E4E7] border-t-[#0B0B0C]" />
                <p className="mt-4 text-sm font-semibold text-[#62626A]">
                  Loading your dashboard...
                </p>
              </div>
            </div>
          )}

          {/* Error */}
          {isError && (
            <div className="rounded-3xl border border-red-100 bg-white p-8 text-center">
              <EditorialMark className="mx-auto h-14 w-14 rounded-2xl border border-red-100 bg-red-50 text-2xl text-red-500">
                !
              </EditorialMark>

              <h3 className="mt-4 font-black text-[#0B0B0C]">
                Unable to load dashboard data
              </h3>

              <p className="mt-2 text-sm text-[#62626A]">
                Please check your connection and try again.
              </p>

              <button
                type="button"
                onClick={() => refetch()}
                className="mt-5 rounded-xl bg-[#0B0B0C] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#0B0B0C]"
              >
                ↻ Try Again
              </button>
            </div>
          )}

          {/* Dashboard Content */}
          {!isLoading && !isError && data && (
            <>
              {/* Overview */}
              <section className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <SectionLabel number="01">YOUR WORKSPACE</SectionLabel>

                  <h3 className="mt-3 text-3xl font-black tracking-[-0.055em] text-[#0B0B0C]">
                    Overview<span className="text-[#0B0B0C]">.</span>
                  </h3>

                  <p className="mt-2 text-sm text-[#62626A]">
                    Track your CV progress and performance.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => refetch()}
                  disabled={isFetching}
                  className="inline-flex items-center gap-3 rounded-xl border border-[#E4E4E7] bg-white px-4 py-3 text-xs font-bold text-[#62626A] shadow-sm transition hover:border-[#A1A1AA] hover:text-[#0B0B0C] disabled:opacity-50"
                >
                  <span className={isFetching ? "animate-spin" : ""}>↻</span>
                  Refresh
                </button>
              </section>

              {/* Statistics */}
              <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                <StatCard
                  title="Total CVs"
                  value={formatNumber(statistics?.total_cvs ?? 0)}
                  description={`${statistics?.draft_cvs ?? 0} drafts in progress`}
                  icon={<span className="text-xl font-black">CV</span>}
                  iconBackground="bg-transparent border border-[#E4E4E7]"
                  iconColor="text-[#0B0B0C]"
                />

                <StatCard
                  title="Published CVs"
                  value={formatNumber(statistics?.published_cvs ?? 0)}
                  description={`${statistics?.private_published_cvs ?? 0} private published CVs`}
                  icon={<span className="text-xl font-black">↗</span>}
                  iconBackground="bg-transparent border border-[#E4E4E7]"
                  iconColor="text-[#0B0B0C]"
                />

                <StatCard
                  title="Total Views"
                  value={formatNumber(data.total_views)}
                  description="Views across your published CVs"
                  icon={<span className="text-xl font-black">◉</span>}
                  iconBackground="bg-transparent border border-[#E4E4E7]"
                  iconColor="text-[#0B0B0C]"
                />
              </section>

              {/* Recent CVs and Profile */}
              <section className="grid gap-6 xl:grid-cols-3">
                {/* Recent CVs */}
                <div className="overflow-hidden rounded-[26px] border border-[#E4E4E7] bg-white shadow-sm xl:col-span-2">
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E4E4E7] px-5 py-6 sm:px-7">
                    <div>
                      <SectionLabel number="02">YOUR DOCUMENTS</SectionLabel>

                      <h3 className="mt-3 text-xl font-black tracking-tight text-[#0B0B0C]">
                        Your Recent CVs
                      </h3>

                      <p className="mt-1 text-xs text-[#62626A]">
                        Keep track of your latest resumes.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => navigate("/cvs")}
                      className="inline-flex items-center gap-3 text-xs font-black text-[#0B0B0C] transition hover:gap-4"
                    >
                      View all <span>→</span>
                    </button>
                  </div>

                  <div className="p-5 sm:p-7">
                    {cvs.length === 0 ? (
                      <div className="rounded-2xl border border-dashed border-[#A1A1AA] bg-[#F4F4F5] px-5 py-12 text-center">
                        <EditorialMark className="mx-auto h-14 w-14 rounded-2xl border border-[#E4E4E7] bg-white text-xl text-[#0B0B0C]">
                          CV
                        </EditorialMark>

                        <h4 className="mt-4 font-black text-[#0B0B0C]">
                          Your CV journey starts here
                        </h4>

                        <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-[#62626A]">
                          Create your first professional CV and
                          take the next step in your career.
                        </p>

                        <button
                          type="button"
                          onClick={() => navigate("/templates")}
                          className="mt-5 rounded-xl bg-[#0B0B0C] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#0B0B0C]"
                        >
                          Explore Templates ↗
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {cvs.slice(0, 5).map((cv, index) => (
                          <button
                            key={cv.id}
                            type="button"
                            onClick={() => navigate(`/cv-builder/${cv.id}`)}
                            className="group flex w-full flex-col justify-between gap-4 rounded-2xl border border-[#E4E4E7] p-4 text-left transition duration-300 hover:-translate-y-0.5 hover:border-[#A1A1AA] hover:bg-[#F4F4F5] sm:flex-row sm:items-center"
                          >
                            <div className="flex min-w-0 items-center gap-4">
                              <EditorialMark className="h-12 w-12 rounded-xl border border-[#E4E4E7] bg-gradient-to-br from-[#F4F4F5] to-[#F4F4F5] text-sm text-[#0B0B0C]">
                                {String(index + 1).padStart(2, "0")}
                              </EditorialMark>

                              <div className="min-w-0">
                                <h4 className="truncate text-sm font-black text-[#0B0B0C]">
                                  {cv.title}
                                </h4>
                                <p className="mt-1 text-xs text-[#62626A]">
                                  Updated {formatDate(cv.updated_at)}
                                </p>
                              </div>
                            </div>

                            <div className="flex items-center justify-between gap-3 sm:justify-end">
                              <span
                                className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[9px] font-black uppercase tracking-wider ${cv.status === "published"
                                    ? "border-emerald-100 bg-emerald-50 text-emerald-700"
                                    : "border-amber-100 bg-amber-50 text-amber-700"
                                  }`}
                              >
                                <span className="h-1.5 w-1.5 rounded-full bg-current" />
                                {cv.status === "published" ? "Published" : "Draft"}
                              </span>

                              <span className="text-xs text-[#62626A]">
                                ◉ {formatNumber(cv.total_views)} views
                              </span>

                              <span className="text-[#0B0B0C] transition-transform group-hover:translate-x-1">
                                ↗
                              </span>
                            </div>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Profile Completion */}
                <div className="rounded-[26px] border border-[#E4E4E7] bg-white p-6 shadow-sm sm:p-7">
                  <SectionLabel number="03">YOUR PROFILE</SectionLabel>

                  <h3 className="mt-3 text-xl font-black text-[#0B0B0C]">
                    Profile Strength
                  </h3>

                  <p className="mt-2 text-xs leading-5 text-[#62626A]">
                    Build a stronger professional profile.
                  </p>

                  <div className="my-8 flex justify-center">
                    <div
                      className="relative flex h-40 w-40 items-center justify-center rounded-full"
                      style={{
                        background: `conic-gradient(#0B0B0C ${completionPercentage}%, #E4E4E7 0)`,
                      }}
                    >
                      <div className="flex h-[126px] w-[126px] flex-col items-center justify-center rounded-full bg-white">
                        <span className="text-4xl font-black tracking-tight text-[#0B0B0C]">
                          {completionPercentage}%
                        </span>
                        <span className="mt-1 text-[9px] font-bold uppercase tracking-widest text-[#62626A]">
                          Completed
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-[#E4E4E7] bg-[#F4F4F5] p-4">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-[#62626A]">
                        Completed fields
                      </span>
                      <span className="font-black text-[#0B0B0C]">
                        {completion?.completed_fields ?? 0}/
                        {completion?.total_fields ?? 0}
                      </span>
                    </div>

                    <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#E4E4E7]">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#0B0B0C] to-[#0B0B0C] transition-all duration-700"
                        style={{ width: `${completionPercentage}%` }}
                      />
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => navigate("/profile")}
                    className="mt-5 flex w-full items-center justify-center gap-3 rounded-xl border border-[#E4E4E7] py-3 text-xs font-black text-[#0B0B0C] transition hover:border-[#0B0B0C] hover:bg-gradient-to-r hover:from-[#0B0B0C] hover:to-[#0B0B0C] hover:text-white"
                  >
                    Improve Your Profile <span>→</span>
                  </button>
                </div>
              </section>

              {/* Performance and Activity */}
              <section className="grid gap-6 xl:grid-cols-2">
                {/* CV Performance */}
                <div className="rounded-[26px] border border-[#E4E4E7] bg-white p-5 shadow-sm sm:p-7">
                  <SectionLabel number="04">AUDIENCE</SectionLabel>

                  <div className="mt-3 flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-xl font-black text-[#0B0B0C]">
                        CV Performance
                      </h3>
                      <p className="mt-2 text-xs text-[#62626A]">
                        Your CV views over the last 7 days.
                      </p>
                    </div>

                    <span className="rounded-full border border-[#E4E4E7] bg-[#F4F4F5] px-3 py-2 text-[9px] font-black tracking-widest text-[#0B0B0C]">
                      7 DAYS
                    </span>
                  </div>

                  {dailyViews.length === 0 ? (
                    <div className="flex h-48 flex-col items-center justify-center text-sm text-[#62626A]">
                      <EditorialMark className="h-12 w-12 rounded-2xl border border-[#E4E4E7] bg-[#F4F4F5] text-xl text-[#0B0B0C]">
                        ◉
                      </EditorialMark>
                      <p className="mt-3">No view data available yet.</p>
                    </div>
                  ) : (
                    <div className="mt-8">
                      <div className="flex h-48 items-end justify-between gap-2 sm:gap-4">
                        {dailyViews.map((item) => {
                          const height = Math.max(
                            (item.views / maxViews) * 100,
                            item.views > 0 ? 5 : 0
                          );

                          return (
                            <div
                              key={item.date}
                              className="group flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-3"
                            >
                              <span className="text-[10px] font-bold text-[#62626A]">
                                {formatNumber(item.views)}
                              </span>

                              <div className="flex h-[125px] w-full items-end justify-center">
                                <div
                                  className="w-full max-w-10 rounded-t-lg bg-gradient-to-t from-[#0B0B0C] to-[#0B0B0C] transition-all duration-500 group-hover:from-[#0B0B0C] group-hover:to-[#323236]"
                                  style={{
                                    height: `${height}%`,
                                    minHeight: item.views > 0 ? "5px" : "0",
                                  }}
                                />
                              </div>

                              <span className="text-[10px] font-semibold text-[#62626A]">
                                {new Date(`${item.date}T00:00:00`).toLocaleDateString(
                                  "en-IN",
                                  { weekday: "short" }
                                )}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  <div className="mt-5 flex items-center gap-3 border-t border-[#E4E4E7] pt-4">
                    <span className="h-2 w-2 rounded-full bg-gradient-to-r from-[#0B0B0C] to-[#0B0B0C]" />
                    <span className="text-[10px] font-semibold text-[#62626A]">
                      Daily CV views
                    </span>
                  </div>
                </div>

                {/* Recent Activity */}
                <div className="rounded-[26px] border border-[#E4E4E7] bg-white p-5 shadow-sm sm:p-7">
                  <SectionLabel number="05">TIMELINE</SectionLabel>

                  <h3 className="mt-3 text-xl font-black text-[#0B0B0C]">
                    Recent Activity
                  </h3>

                  <p className="mt-2 text-xs text-[#62626A]">
                    Your latest account activities.
                  </p>

                  {activities.length === 0 ? (
                    <div className="flex h-48 flex-col items-center justify-center text-sm text-[#62626A]">
                      <EditorialMark className="h-12 w-12 rounded-2xl border border-[#E4E4E7] bg-[#F4F4F5] text-xl text-[#0B0B0C]">
                        •
                      </EditorialMark>
                      <p className="mt-3">No recent activity yet.</p>
                    </div>
                  ) : (
                    <div className="mt-7 space-y-5">
                      {activities.slice(0, 5).map((activity, index) => (
                        <div
                          key={activity.id}
                          className="relative flex items-start gap-4"
                        >
                          {index !== activities.slice(0, 5).length - 1 && (
                            <div className="absolute left-[22px] top-11 h-7 w-px bg-[#E4E4E7]" />
                          )}

                          <ActivityMarker type={activity.activity_type} />

                          <div className="min-w-0 flex-1 pt-0.5">
                            <p className="text-xs font-black text-[#0B0B0C]">
                              {activity.activity_label}
                            </p>

                            <p className="mt-1 break-words text-xs leading-5 text-[#62626A]">
                              {activity.description}
                            </p>

                            <p className="mt-2 flex items-center gap-2 text-[9px] font-semibold text-[#62626A]">
                              <span>◷</span>
                              {formatRelativeDate(activity.created_at)}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </section>
            </>
          )}

          {/* Footer */}
          <footer className="flex flex-col items-center justify-between gap-3 border-t border-[#E4E4E7] pt-6 text-center sm:flex-row sm:text-left">
            <p className="text-[10px] text-[#62626A]">
              © {new Date().getFullYear()} EXEDU. All rights reserved.
            </p>

            <p className="text-[9px] font-black tracking-[0.18em] text-[#62626A]">
              MADE FOR YOUR NEXT OPPORTUNITY
            </p>
          </footer>
        </div>
      </main>
    </div>
  );
}
