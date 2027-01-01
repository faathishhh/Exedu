import ExeduHero from "./ExeduHero";
import type { ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import {
  Activity,
  ArrowUpRight,
  BarChart3,
  Check,
  Clock3,
  Download,
  Eye,
  FileText,
  Globe2,
  Pencil,
  Plus,
  RefreshCw,
  TrendingUp,
} from "lucide-react";

import Sidebar from "../components/layout/Sidebar";
import Header from "../components/layout/Header";
import StatCard from "../features/dashboard/components/StatCard";
import { useAnalytics } from "../features/analytics/hooks/useAnalytics";

import {
  formatDate,
  formatNumber,
  formatRelativeDate,
} from "../utils/formatters";

const activityIcons: Record<string, ReactNode> = {
  cv_created: <Plus size={19} strokeWidth={1.7} />,
  cv_updated: <Pencil size={17} strokeWidth={1.7} />,
  cv_published: <Check size={19} strokeWidth={1.8} />,
  cv_downloaded: <Download size={18} strokeWidth={1.7} />,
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
      <span className="text-[10px] font-bold tracking-[0.16em] text-[#A5A2B8]">
        {number}
      </span>
      <span className="h-px w-6 bg-[#C9C2FA]" />
      <span className="text-[10px] font-bold tracking-[0.16em] text-[#858397]">
        {children}
      </span>
    </div>
  );
}

function OutlineIcon({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E7E5EF] bg-transparent text-[#6255E7] ${className}`}
    >
      {children}
    </div>
  );
}

function ActivityMarker({ type }: { type: string }) {
  return (
    <OutlineIcon className="h-11 w-11">
      {activityIcons[type] ?? <Activity size={18} strokeWidth={1.7} />}
    </OutlineIcon>
  );
}

export default function AnalyticsPage() {
  const navigate = useNavigate();

  const {
    data,
    isLoading,
    isError,
    refetch,
    isFetching,
  } = useAnalytics();

  const statistics = data?.cv_statistics;
  const cvs = data?.cv_analytics ?? [];
  const activities = data?.recent_activities ?? [];
  const dailyViews = data?.daily_views ?? [];

  const maxViews = Math.max(
    ...dailyViews.map((item) => item.views),
    1
  );

  const publicCVs = cvs.filter((cv) => cv.is_public).length;

  const averageViews = cvs.length
    ? Math.round(data?.total_views ? data.total_views / cvs.length : 0)
    : 0;

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F7F8FC]">
      <Sidebar />

      <main className="min-h-screen min-w-0 md:ml-[260px]">
        <Header />

        <div className="ex-page mx-auto max-w-[1600px] space-y-8 p-4 sm:p-6 lg:p-10">

          {/* Editorial Hero */}
          <section className="relative isolate overflow-hidden rounded-[28px] bg-[#211B55] p-6 text-white sm:p-9 lg:p-10">
             <ExeduHero />
            <div className="pointer-events-none absolute -right-16 -top-24 -z-10 h-80 w-80 rounded-full border-[45px] border-white/[0.055]" />
            <div className="pointer-events-none absolute bottom-0 right-36 -z-10 h-56 w-56 rounded-full bg-[#8B7CF6]/20 blur-3xl" />
            <div className="pointer-events-none absolute right-8 top-4 -z-10 hidden text-[180px] font-black leading-none text-white/[0.035] lg:block">
              A
            </div>

            <div className="relative flex flex-col justify-between gap-7 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <div className="mb-6 flex flex-wrap items-center gap-3">
                  <span className="rounded-md border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-bold tracking-[0.18em] text-violet-100">
                    PERFORMANCE INSIGHTS
                  </span>
                  <span className="text-[10px] tracking-[0.12em] text-violet-200/60">
                    EXEDU / 02
                  </span>
                </div>

                <p className="text-sm font-medium text-violet-200/80">
                  Measure your professional growth.
                </p>

                <h1 className="mt-2 text-4xl font-bold tracking-[-0.05em] sm:text-5xl">
                  Analytics<span className="text-[#A78BFA]">.</span>
                </h1>

                <p className="mt-4 max-w-lg text-sm leading-7 text-violet-100/75 sm:text-base">
                  Understand your CV performance, monitor your audience,
                  and discover how your professional profile is growing.
                </p>
              </div>

              <button
                type="button"
                onClick={() => refetch()}
                disabled={isFetching}
                className="inline-flex shrink-0 items-center justify-center gap-3 rounded-xl border border-white/20 bg-transparent px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10 disabled:opacity-50"
              >
                <RefreshCw
                  size={17}
                  strokeWidth={1.8}
                  className={isFetching ? "animate-spin" : ""}
                />
                Refresh Analytics
              </button>
            </div>
          </section>

          {/* Loading */}
          {isLoading && (
            <div className="flex min-h-[300px] items-center justify-center rounded-2xl border border-[#ECECF3] bg-white">
              <div className="text-center">
                <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-violet-100 border-t-[#6255E7]" />
                <p className="mt-4 text-sm text-gray-500">
                  Loading analytics...
                </p>
              </div>
            </div>
          )}

          {/* Error */}
          {isError && (
            <div className="rounded-2xl border border-red-100 bg-white p-10 text-center">
              <OutlineIcon className="mx-auto h-14 w-14 text-red-500">
                <Activity size={22} strokeWidth={1.7} />
              </OutlineIcon>

              <h3 className="mt-4 font-bold text-gray-800">
                Unable to load analytics
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                Please check your connection and try again.
              </p>

              <button
                type="button"
                onClick={() => refetch()}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#6255E7] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#5144D5]"
              >
                <RefreshCw size={15} />
                Try Again
              </button>
            </div>
          )}

          {/* Analytics Content */}
          {!isLoading && !isError && data && (
            <>
              {/* Statistics */}
              <section>
                <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                  <div>
                    <SectionLabel number="01">
                      PERFORMANCE OVERVIEW
                    </SectionLabel>

                    <h2 className="mt-3 text-2xl font-bold tracking-[-0.04em] text-[#17182B]">
                      Your numbers
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                      A quick snapshot of your CV activity.
                    </p>
                  </div>

                  <span className="text-[10px] font-semibold tracking-[0.12em] text-gray-400">
                    LIVE ACCOUNT DATA
                  </span>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  <StatCard
                    title="Total CVs"
                    value={formatNumber(statistics?.total_cvs ?? 0)}
                    description="All your created CVs"
                    icon={<FileText size={21} strokeWidth={1.6} />}
                    iconBackground="bg-transparent border border-[#E7E5EF]"
                    iconColor="text-[#6255E7]"
                  />

                  <StatCard
                    title="Published CVs"
                    value={formatNumber(statistics?.published_cvs ?? 0)}
                    description={`${statistics?.private_published_cvs ?? 0} private published CVs`}
                    icon={<Globe2 size={21} strokeWidth={1.6} />}
                    iconBackground="bg-transparent border border-[#E7E5EF]"
                    iconColor="text-[#6255E7]"
                  />

                  <StatCard
                    title="Total Views"
                    value={formatNumber(data.total_views)}
                    description="Views across your published CVs"
                    icon={<Eye size={21} strokeWidth={1.6} />}
                    iconBackground="bg-transparent border border-[#E7E5EF]"
                    iconColor="text-[#6255E7]"
                  />

                  <StatCard
                    title="Draft CVs"
                    value={formatNumber(statistics?.draft_cvs ?? 0)}
                    description="CVs waiting to be published"
                    icon={<FileText size={21} strokeWidth={1.6} />}
                    iconBackground="bg-transparent border border-[#E7E5EF]"
                    iconColor="text-[#6255E7]"
                  />

                  <StatCard
                    title="Public CVs"
                    value={formatNumber(publicCVs)}
                    description="CVs available through public links"
                    icon={<ArrowUpRight size={21} strokeWidth={1.6} />}
                    iconBackground="bg-transparent border border-[#E7E5EF]"
                    iconColor="text-[#6255E7]"
                  />

                  <StatCard
                    title="Average Views"
                    value={formatNumber(averageViews)}
                    description="Average views per CV"
                    icon={<TrendingUp size={21} strokeWidth={1.6} />}
                    iconBackground="bg-transparent border border-[#E7E5EF]"
                    iconColor="text-[#6255E7]"
                  />
                </div>
              </section>

              {/* CV Views Chart */}
              <section className="overflow-hidden rounded-[24px] border border-[#ECECF3] bg-white shadow-sm">
                <div className="flex flex-col justify-between gap-4 border-b border-[#F0F0F5] p-5 sm:flex-row sm:items-center sm:p-7">
                  <div>
                    <SectionLabel number="02">
                      AUDIENCE ACTIVITY
                    </SectionLabel>

                    <div className="mt-3 flex items-center gap-3">
                      <OutlineIcon>
                        <BarChart3 size={19} strokeWidth={1.7} />
                      </OutlineIcon>
                      <h2 className="text-lg font-bold text-[#17182B]">
                        CV Views
                      </h2>
                    </div>

                    <p className="mt-2 text-xs text-gray-400">
                      Daily audience activity over the last 7 days.
                    </p>
                  </div>

                  <span className="w-fit rounded-lg border border-[#E7E5EF] px-3 py-2 text-[10px] font-bold tracking-[0.12em] text-[#6255E7]">
                    LAST 7 DAYS
                  </span>
                </div>

                <div className="p-5 sm:p-8">
                  {dailyViews.length === 0 ? (
                    <div className="flex h-52 flex-col items-center justify-center text-center">
                      <OutlineIcon className="h-14 w-14">
                        <Eye size={22} strokeWidth={1.6} />
                      </OutlineIcon>

                      <p className="mt-4 text-sm font-semibold text-gray-600">
                        No view data available yet
                      </p>

                      <p className="mt-1 text-xs text-gray-400">
                        Views will appear here when people visit your public CVs.
                      </p>
                    </div>
                  ) : (
                    <div className="flex h-64 items-end justify-between gap-2 sm:gap-6">
                      {dailyViews.map((item, index) => {
                        const height = Math.max(
                          (item.views / maxViews) * 100,
                          item.views > 0 ? 5 : 0
                        );

                        return (
                          <div
                            key={item.date}
                            className="group flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-3"
                          >
                            <span className="text-xs font-bold text-gray-500">
                              {formatNumber(item.views)}
                            </span>

                            <div className="flex h-[165px] w-full items-end justify-center">
                              <div
                                className={`w-full max-w-12 rounded-t-xl transition-all duration-500 ${
                                  index === dailyViews.length - 1
                                    ? "bg-[#6255E7]"
                                    : "bg-gradient-to-t from-[#6255E7] to-[#A78BFA]"
                                } group-hover:from-[#5144D5] group-hover:to-[#8B7CF6]`}
                                style={{
                                  height: `${height}%`,
                                  minHeight: item.views > 0 ? "6px" : "0",
                                }}
                              />
                            </div>

                            <span className="text-[10px] font-medium text-gray-400 sm:text-xs">
                              {new Date(
                                `${item.date}T00:00:00`
                              ).toLocaleDateString("en-IN", {
                                weekday: "short",
                                day: "numeric",
                              })}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  <div className="mt-6 flex items-center gap-2 border-t border-gray-100 pt-4">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#6255E7]" />
                    <span className="text-[11px] text-gray-400">
                      Daily CV views
                    </span>
                  </div>
                </div>
              </section>

              {/* CV Performance Table */}
              <section className="overflow-hidden rounded-[24px] border border-[#ECECF3] bg-white shadow-sm">
                <div className="flex flex-col justify-between gap-3 border-b border-[#F0F0F5] p-5 sm:flex-row sm:items-center sm:p-7">
                  <div>
                    <SectionLabel number="03">
                      DOCUMENT BREAKDOWN
                    </SectionLabel>

                    <div className="mt-3 flex items-center gap-3">
                      <OutlineIcon>
                        <FileText size={19} strokeWidth={1.7} />
                      </OutlineIcon>
                      <h2 className="text-lg font-bold text-[#17182B]">
                        CV Performance
                      </h2>
                    </div>

                    <p className="mt-2 text-xs text-gray-400">
                      Monitor the performance of each resume.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => navigate("/cvs")}
                    className="inline-flex items-center gap-2 self-start text-xs font-semibold text-[#6255E7] transition hover:gap-3 hover:text-[#5144D5]"
                  >
                    View all CVs
                    <ArrowUpRight size={15} />
                  </button>
                </div>

                {cvs.length === 0 ? (
                  <div className="px-5 py-14 text-center">
                    <OutlineIcon className="mx-auto h-14 w-14">
                      <FileText size={22} strokeWidth={1.6} />
                    </OutlineIcon>

                    <h3 className="mt-4 font-bold text-gray-800">
                      No CV performance data
                    </h3>

                    <p className="mt-2 text-sm text-gray-500">
                      Create your first CV to start tracking performance.
                    </p>

                    <button
                      type="button"
                      onClick={() => navigate("/templates")}
                      className="mt-5 rounded-xl bg-[#6255E7] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#5144D5]"
                    >
                      Explore Templates
                    </button>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[680px] text-left">
                      <thead>
                        <tr className="bg-[#FAFAFD] text-[10px] font-bold uppercase tracking-[0.14em] text-gray-400">
                          <th className="px-6 py-4">CV Name</th>
                          <th className="px-5 py-4">Status</th>
                          <th className="px-5 py-4">Views</th>
                          <th className="px-5 py-4">Created</th>
                          <th className="px-6 py-4 text-right">Action</th>
                        </tr>
                      </thead>

                      <tbody>
                        {cvs.map((cv, index) => (
                          <tr
                            key={cv.id}
                            className="border-b border-gray-50 transition last:border-0 hover:bg-violet-50/30"
                          >
                            <td className="px-6 py-5">
                              <div className="flex items-center gap-3">
                                <OutlineIcon className="h-10 w-10 rounded-lg">
                                  <FileText size={17} strokeWidth={1.6} />
                                </OutlineIcon>

                                <div>
                                  <p className="text-sm font-bold text-gray-800">
                                    {cv.title}
                                  </p>
                                  <p className="mt-1 text-[11px] text-gray-400">
                                    {cv.is_public
                                      ? "Public link active"
                                      : "Private CV"}
                                  </p>
                                </div>
                              </div>
                            </td>

                            <td className="px-5 py-5">
                              <span
                                className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[10px] font-bold capitalize ${
                                  cv.status === "published"
                                    ? "bg-emerald-50 text-emerald-700"
                                    : "bg-amber-50 text-amber-700"
                                }`}
                              >
                                <span className="h-1.5 w-1.5 rounded-full bg-current" />
                                {cv.status}
                              </span>
                            </td>

                            <td className="px-5 py-5">
                              <span className="inline-flex items-center gap-2 text-sm font-semibold text-gray-700">
                                <Eye size={15} className="text-gray-400" />
                                {formatNumber(cv.total_views)}
                              </span>
                            </td>

                            <td className="px-5 py-5 text-xs font-medium text-gray-500">
                              {formatDate(cv.created_at)}
                            </td>

                            <td className="px-6 py-5 text-right">
                              <button
                                type="button"
                                onClick={() =>
                                  navigate(`/cv-builder/${cv.id}`)
                                }
                                className="rounded-lg border border-[#E7E5EF] px-4 py-2.5 text-xs font-bold text-[#6255E7] transition hover:border-[#6255E7] hover:bg-[#6255E7] hover:text-white"
                              >
                                Open CV
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>

              {/* Recent Activity */}
              <section className="overflow-hidden rounded-[24px] border border-[#ECECF3] bg-white shadow-sm">
                <div className="border-b border-[#F0F0F5] p-5 sm:p-7">
                  <SectionLabel number="04">
                    ACCOUNT TIMELINE
                  </SectionLabel>

                  <div className="mt-3 flex items-center gap-3">
                    <OutlineIcon>
                      <Activity size={19} strokeWidth={1.7} />
                    </OutlineIcon>
                    <h2 className="text-lg font-bold text-[#17182B]">
                      Recent Activity
                    </h2>
                  </div>

                  <p className="mt-2 text-xs text-gray-400">
                    Your latest CV-related activities.
                  </p>
                </div>

                {activities.length === 0 ? (
                  <div className="flex min-h-40 flex-col items-center justify-center px-5 text-center">
                    <OutlineIcon className="h-12 w-12">
                      <Clock3 size={20} strokeWidth={1.7} />
                    </OutlineIcon>

                    <p className="mt-3 text-sm font-semibold text-gray-600">
                      No recent activity yet
                    </p>

                    <p className="mt-1 text-xs text-gray-400">
                      Your CV activities will appear here.
                    </p>
                  </div>
                ) : (
                  <div className="divide-y divide-gray-50 px-5 sm:px-7">
                    {activities.map((activity, index) => (
                      <div
                        key={activity.id}
                        className="flex items-start gap-4 py-5"
                      >
                        <ActivityMarker type={activity.activity_type} />

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="text-sm font-bold text-gray-800">
                              {activity.activity_label}
                            </p>

                            {index === 0 && (
                              <span className="rounded-md border border-[#E7E5EF] px-2 py-1 text-[9px] font-bold tracking-wider text-[#6255E7]">
                                LATEST
                              </span>
                            )}
                          </div>

                          <p className="mt-1 break-words text-sm leading-6 text-gray-500">
                            {activity.description}
                          </p>

                          <p className="mt-2 inline-flex items-center gap-2 text-[11px] font-medium text-gray-400">
                            <Clock3 size={12} />
                            {formatRelativeDate(activity.created_at)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            </>
          )}

          {/* Footer */}
          <footer className="border-t border-gray-200 py-6 text-center text-xs text-gray-400">
            © {new Date().getFullYear()} EXEDU. Build your future.
          </footer>
        </div>
      </main>
    </div>
  );
}
