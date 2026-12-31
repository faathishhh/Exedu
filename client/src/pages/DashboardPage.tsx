
import type { ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock3,
  Eye,
  FileText,
  Globe2,
  Pencil,
  Plus,
  RefreshCw,
  TrendingUp,
  UserRound,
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
import { useAuth } from "../features/auth/context/AuthContext";

const activityIcons: Record<string, ReactNode> = {
  cv_created: <Plus size={18} strokeWidth={1.7} />,
  cv_updated: <Pencil size={17} strokeWidth={1.7} />,
  cv_published: <Check size={18} strokeWidth={1.8} />,
  cv_downloaded: <ArrowDownIcon />,
};

function ArrowDownIcon() {
  return <span className="text-base font-semibold">↓</span>;
}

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
    <OutlineIcon className="h-10 w-10">
      {activityIcons[type] ?? <Activity size={18} strokeWidth={1.7} />}
    </OutlineIcon>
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

  const completionPercentage = Math.min(
    Math.max(completion?.percentage ?? 0, 0),
    100
  );

  const dailyViews = data?.daily_views ?? [];

  const maxViews = Math.max(
    ...dailyViews.map((day) => day.views),
    1
  );

  return (
    <div className="min-h-screen bg-[#F7F8FC]">
      <Sidebar />

      <main className="min-h-screen md:ml-[260px]">
        <Header />

        <div className="mx-auto max-w-[1600px] space-y-7 p-4 sm:p-6 lg:p-9">

          {/* Editorial Welcome */}
          <section className="relative isolate overflow-hidden rounded-[28px] bg-[#211B55] p-6 text-white sm:p-9 lg:p-10">
            <div className="pointer-events-none absolute -right-16 -top-24 -z-10 h-80 w-80 rounded-full border-[45px] border-white/[0.055]" />
            <div className="pointer-events-none absolute -bottom-32 right-32 -z-10 h-72 w-72 rounded-full bg-[#8B7CF6]/20 blur-3xl" />
            <div className="pointer-events-none absolute right-8 top-8 -z-10 hidden text-[180px] font-black leading-none text-white/[0.035] lg:block">
              E
            </div>

            <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <div className="mb-6 flex flex-wrap items-center gap-3">
                  <span className="rounded-md border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-bold tracking-[0.18em] text-violet-100">
                    YOUR PERSONAL WORKSPACE
                  </span>
                  <span className="text-[10px] tracking-[0.12em] text-violet-200/60">
                    EXEDU / 01
                  </span>
                </div>

                <p className="text-sm font-medium text-violet-200/80">
                  Your professional journey continues here.
                </p>

                <h2 className="mt-2 text-3xl font-bold leading-tight tracking-[-0.045em] sm:text-4xl lg:text-5xl">
                  Welcome back,
                  <br />
                  <span className="text-[#C5BAFF]">
                    {user?.full_name?.split(" ")[0] || "there"}.
                  </span>
                </h2>

                <p className="mt-5 max-w-lg text-sm leading-7 text-violet-100/75 sm:text-base">
                  Your next opportunity starts with a great CV.
                  Keep building, improving, and showcasing your
                  professional story.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => navigate("/templates")}
                    className="group inline-flex items-center gap-4 rounded-xl bg-white px-5 py-3.5 text-sm font-bold text-[#5144D5] shadow-lg transition duration-200 hover:-translate-y-0.5 hover:bg-violet-50"
                  >
                    Create New CV
                    <Plus
                      size={18}
                      className="transition-transform group-hover:rotate-90"
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => navigate("/cvs")}
                    className="inline-flex items-center gap-3 rounded-xl border border-white/20 bg-transparent px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
                  >
                    Explore My CVs
                    <ArrowUpRight size={16} />
                  </button>
                </div>
              </div>

              <div className="hidden shrink-0 items-center justify-center lg:flex">
                <div className="relative flex h-48 w-48 items-center justify-center rounded-full border border-white/15 bg-transparent">
                  <div className="flex h-36 w-36 flex-col items-center justify-center rounded-full border border-white/20 bg-transparent">
                    <span className="text-5xl font-black tracking-[-0.08em] text-white">
                      EX
                    </span>
                    <span className="mt-2 text-[9px] font-bold tracking-[0.2em] text-violet-200">
                      BUILD YOUR FUTURE
                    </span>
                  </div>
                  <span className="absolute -right-1 top-7 flex h-11 w-11 items-center justify-center rounded-xl border border-white/30 bg-[#211B55] text-white shadow-lg">
                    <Plus size={20} />
                  </span>
                  <span className="absolute -bottom-1 left-1 flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-[#211B55] text-sm font-bold text-white shadow-lg">
                    01
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* Loading */}
          {isLoading && (
            <div className="flex min-h-[280px] items-center justify-center rounded-3xl border border-[#ECECF3] bg-white">
              <div className="text-center">
                <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-violet-100 border-t-[#6255E7]" />
                <p className="mt-4 text-sm font-medium text-gray-500">
                  Loading your dashboard...
                </p>
              </div>
            </div>
          )}

          {/* Error */}
          {isError && (
            <div className="rounded-3xl border border-red-100 bg-white p-8 text-center">
              <OutlineIcon className="mx-auto h-14 w-14 text-red-500">
                <Activity size={22} strokeWidth={1.7} />
              </OutlineIcon>

              <h3 className="mt-4 font-bold text-gray-800">
                Unable to load dashboard data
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

          {/* Dashboard Content */}
          {!isLoading && !isError && data && (
            <>
              {/* Overview Heading */}
              <section className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <SectionLabel number="01">YOUR WORKSPACE</SectionLabel>
                  <h3 className="mt-3 text-2xl font-bold tracking-[-0.04em] text-[#17182B]">
                    Overview
                  </h3>
                  <p className="mt-1 text-sm text-gray-400">
                    Track your CV progress and performance.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => refetch()}
                  disabled={isFetching}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#E6E5EF] bg-white px-4 py-2.5 text-xs font-semibold text-gray-500 transition hover:border-violet-200 hover:text-[#6255E7] disabled:opacity-50"
                >
                  <RefreshCw
                    size={14}
                    className={isFetching ? "animate-spin" : ""}
                  />
                  Refresh
                </button>
              </section>

              {/* Bento Statistics */}
              <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                <StatCard
                  title="Total CVs"
                  value={formatNumber(statistics?.total_cvs ?? 0)}
                  description={`${statistics?.draft_cvs ?? 0} drafts in progress`}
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
              </section>

              {/* Recent CVs + Profile Strength */}
              <section className="grid gap-6 xl:grid-cols-3">

                {/* Recent CVs */}
                <div className="overflow-hidden rounded-[24px] border border-[#ECECF3] bg-white shadow-sm xl:col-span-2">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F0F0F5] px-5 py-5 sm:px-7">
                    <div>
                      <SectionLabel number="02">YOUR DOCUMENTS</SectionLabel>

                      <div className="mt-2 flex items-center gap-3">
                        <OutlineIcon>
                          <FileText size={19} strokeWidth={1.7} />
                        </OutlineIcon>
                        <h3 className="text-lg font-bold tracking-tight text-[#17182B]">
                          Your Recent CVs
                        </h3>
                      </div>

                      <p className="mt-2 text-xs text-gray-400">
                        Keep track of your latest resumes.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => navigate("/cvs")}
                      className="inline-flex items-center gap-2 text-xs font-bold text-[#6255E7] transition hover:gap-3"
                    >
                      View all
                      <ArrowRight size={15} />
                    </button>
                  </div>

                  <div className="p-5 sm:p-7">
                    {cvs.length === 0 ? (
                      <div className="rounded-2xl border border-dashed border-violet-200 bg-[#FBFAFF] px-5 py-12 text-center">
                        <OutlineIcon className="mx-auto h-16 w-16">
                          <FileText size={24} strokeWidth={1.6} />
                        </OutlineIcon>

                        <h4 className="mt-4 font-bold text-gray-800">
                          Your CV journey starts here
                        </h4>

                        <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-gray-400">
                          Create your first professional CV and
                          take the next step in your career.
                        </p>

                        <button
                          type="button"
                          onClick={() => navigate("/templates")}
                          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#6255E7] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#5144D5]"
                        >
                          Explore Templates
                          <ArrowUpRight size={15} />
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {cvs.slice(0, 5).map((cv, index) => (
                          <button
                            key={cv.id}
                            type="button"
                            onClick={() =>
                              navigate(`/cv-builder/${cv.id}`)
                            }
                            className="group flex w-full flex-col justify-between gap-4 rounded-2xl border border-[#EEEEF4] p-4 text-left transition hover:border-violet-200 hover:bg-[#FBFAFF] sm:flex-row sm:items-center"
                          >
                            <div className="flex min-w-0 items-center gap-3">
                              <OutlineIcon className="h-12 w-12 rounded-xl">
                                <FileText size={19} strokeWidth={1.6} />
                              </OutlineIcon>

                              <div className="min-w-0">
                                <h4 className="truncate text-sm font-bold text-gray-800">
                                  {cv.title}
                                </h4>
                                <p className="mt-1 text-xs text-gray-400">
                                  Updated {formatDate(cv.updated_at)}
                                </p>
                              </div>
                            </div>

                            <div className="flex items-center justify-between gap-3 sm:justify-end">
                              <span
                                className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[10px] font-bold ${
                                  cv.status === "published"
                                    ? "bg-emerald-50 text-emerald-600"
                                    : "bg-amber-50 text-amber-600"
                                }`}
                              >
                                <span className="h-1.5 w-1.5 rounded-full bg-current" />
                                {cv.status === "published"
                                  ? "Published"
                                  : "Draft"}
                              </span>

                              <span className="flex items-center gap-1.5 text-xs text-gray-400">
                                <Eye size={14} />
                                {formatNumber(cv.total_views)}
                                <span className="hidden sm:inline">
                                  views
                                </span>
                              </span>

                              <ArrowUpRight
                                size={17}
                                className="text-gray-300 transition group-hover:translate-x-1 group-hover:text-[#6255E7]"
                              />
                            </div>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Profile Completion */}
                <div className="rounded-[24px] border border-[#ECECF3] bg-white p-6 shadow-sm sm:p-7">
                  <SectionLabel number="03">YOUR PROFILE</SectionLabel>

                  <div className="mt-3 flex items-center gap-3">
                    <OutlineIcon>
                      <UserRound size={19} strokeWidth={1.7} />
                    </OutlineIcon>
                    <h3 className="font-bold text-[#17182B]">
                      Profile Strength
                    </h3>
                  </div>

                  <p className="mt-2 text-xs leading-5 text-gray-400">
                    Build a stronger professional profile.
                  </p>

                  <div className="my-8 flex justify-center">
                    <div
                      className="relative flex h-40 w-40 items-center justify-center rounded-full"
                      style={{
                        background: `conic-gradient(#6255E7 ${completionPercentage}%, #F0EEFF 0)`,
                      }}
                    >
                      <div className="flex h-[126px] w-[126px] flex-col items-center justify-center rounded-full bg-white">
                        <span className="text-4xl font-bold tracking-tight text-[#17182B]">
                          {completionPercentage}%
                        </span>
                        <span className="mt-1 text-[10px] font-medium text-gray-400">
                          Completed
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-[#ECEAF5] bg-transparent p-4">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-gray-500">
                        Completed fields
                      </span>
                      <span className="font-bold text-[#6255E7]">
                        {completion?.completed_fields ?? 0}/
                        {completion?.total_fields ?? 0}
                      </span>
                    </div>

                    <div className="mt-3 h-2 overflow-hidden rounded-full bg-violet-100">
                      <div
                        className="h-full rounded-full bg-[#6255E7] transition-all duration-700"
                        style={{
                          width: `${completionPercentage}%`,
                        }}
                      />
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => navigate("/profile")}
                    className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-[#E7E5EF] py-3 text-xs font-bold text-[#6255E7] transition hover:border-[#6255E7] hover:bg-[#6255E7] hover:text-white"
                  >
                    Improve Your Profile
                    <ArrowRight size={15} />
                  </button>
                </div>
              </section>

              {/* Performance + Activity */}
              <section className="grid gap-6 xl:grid-cols-2">

                {/* CV Views */}
                <div className="rounded-[24px] border border-[#ECECF3] bg-white p-5 shadow-sm sm:p-7">
                  <SectionLabel number="04">AUDIENCE</SectionLabel>

                  <div className="mt-3 flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-3">
                        <OutlineIcon>
                          <TrendingUp size={19} strokeWidth={1.7} />
                        </OutlineIcon>
                        <h3 className="font-bold text-[#17182B]">
                          CV Performance
                        </h3>
                      </div>
                      <p className="mt-2 text-xs text-gray-400">
                        Your CV views over the last 7 days.
                      </p>
                    </div>

                    <span className="rounded-lg border border-[#E7E5EF] px-3 py-2 text-[10px] font-bold tracking-wide text-[#6255E7]">
                      7 DAYS
                    </span>
                  </div>

                  {dailyViews.length === 0 ? (
                    <div className="flex h-48 flex-col items-center justify-center text-sm text-gray-400">
                      <OutlineIcon>
                        <Eye size={19} />
                      </OutlineIcon>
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
                              <span className="text-[10px] font-bold text-gray-500">
                                {formatNumber(item.views)}
                              </span>

                              <div className="flex h-[125px] w-full items-end justify-center">
                                <div
                                  className="w-full max-w-10 rounded-t-xl bg-gradient-to-t from-[#6255E7] to-[#A78BFA] transition-all duration-500 group-hover:from-[#5144D5] group-hover:to-[#8B7CF6]"
                                  style={{
                                    height: `${height}%`,
                                    minHeight: item.views > 0 ? "5px" : "0",
                                  }}
                                />
                              </div>

                              <span className="text-[10px] font-medium text-gray-400">
                                {new Date(
                                  `${item.date}T00:00:00`
                                ).toLocaleDateString("en-IN", {
                                  weekday: "short",
                                })}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  <div className="mt-5 flex items-center gap-2 border-t border-gray-100 pt-4">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#6255E7]" />
                    <span className="text-[11px] text-gray-400">
                      Daily CV views
                    </span>
                  </div>
                </div>

                {/* Recent Activity */}
                <div className="rounded-[24px] border border-[#ECECF3] bg-white p-5 shadow-sm sm:p-7">
                  <SectionLabel number="05">TIMELINE</SectionLabel>

                  <div className="mt-3">
                    <div className="flex items-center gap-3">
                      <OutlineIcon>
                        <Activity size={19} strokeWidth={1.7} />
                      </OutlineIcon>
                      <h3 className="font-bold text-[#17182B]">
                        Recent Activity
                      </h3>
                    </div>
                    <p className="mt-2 text-xs text-gray-400">
                      Your latest account activities.
                    </p>
                  </div>

                  {activities.length === 0 ? (
                    <div className="flex h-48 flex-col items-center justify-center text-sm text-gray-400">
                      <OutlineIcon>
                        <Clock3 size={19} />
                      </OutlineIcon>
                      <p className="mt-3">No recent activity yet.</p>
                    </div>
                  ) : (
                    <div className="mt-7 space-y-5">
                      {activities.slice(0, 5).map((activity, index) => (
                        <div
                          key={activity.id}
                          className="relative flex items-start gap-3"
                        >
                          {index !== activities.slice(0, 5).length - 1 && (
                            <div className="absolute left-[19px] top-10 h-7 w-px bg-gray-100" />
                          )}

                          <ActivityMarker type={activity.activity_type} />

                          <div className="min-w-0 flex-1 pt-0.5">
                            <p className="text-xs font-bold text-gray-800">
                              {activity.activity_label}
                            </p>

                            <p className="mt-1 break-words text-xs leading-5 text-gray-400">
                              {activity.description}
                            </p>

                            <p className="mt-2 flex items-center gap-2 text-[10px] font-medium text-gray-400">
                              <Clock3 size={12} />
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
          <footer className="flex flex-col items-center justify-between gap-2 border-t border-gray-200 pt-6 text-center text-[11px] text-gray-400 sm:flex-row sm:text-left">
            <p>
              © {new Date().getFullYear()} EXEDU. All rights reserved.
            </p>
            <p className="font-medium tracking-wide">
              MADE FOR YOUR NEXT OPPORTUNITY
            </p>
          </footer>
        </div>
      </main>
    </div>
  );
}
