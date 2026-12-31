
import { Link, Navigate } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  FileText,
  Sparkles,
  LayoutTemplate,
  Download,
  Globe,
  ShieldCheck,
  Zap,
  ChevronRight,
} from "lucide-react";

import { useAuth } from "../features/auth/hooks/useAuth";
import exeduLogo from "../assets/exedu-logo.png";

export default function HomePage() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F7F8FC]">
        <div className="text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-violet-100">
            <FileText
              size={23}
              className="animate-pulse text-[#6255E7]"
            />
          </div>

          <p className="mt-4 text-sm font-semibold text-gray-500">
            Loading EXEDU...
          </p>
        </div>
      </div>
    );
  }

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#F8F9FD] text-[#17182B]">
      {/* Navigation */}
      <header className="relative z-20 border-b border-gray-100 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[78px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
          <Link to="/" className="flex items-center">
            <img
              src={exeduLogo}
              alt="EXEDU"
              className="h-12 w-auto object-contain sm:h-14"
            />
          </Link>

          <nav className="flex items-center gap-3">
            <Link
              to="/login"
              className="hidden rounded-xl px-4 py-2.5 text-sm font-semibold text-gray-600 transition hover:bg-gray-50 hover:text-[#6255E7] sm:inline-flex"
            >
              Sign in
            </Link>

            <Link
              to="/register"
              className="inline-flex items-center gap-2 rounded-xl bg-[#6255E7] px-4 py-2.5 text-xs font-bold text-white shadow-lg shadow-violet-200 transition hover:-translate-y-0.5 hover:bg-[#5144D5] sm:px-5 sm:text-sm"
            >
              Get started
              <ArrowRight size={16} />
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="relative isolate">
        {/* Background decorations */}
        <div className="pointer-events-none absolute -right-40 -top-32 h-[500px] w-[500px] rounded-full bg-violet-200/30 blur-3xl" />
        <div className="pointer-events-none absolute -left-40 top-72 h-[400px] w-[400px] rounded-full bg-indigo-100/50 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 pt-16 sm:px-8 sm:pt-24 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:px-10 lg:pb-28 lg:pt-24">
          {/* Hero Content */}
          <div className="max-w-2xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-violet-100 bg-white px-4 py-2 shadow-sm">
              <Sparkles
                size={15}
                className="text-[#6255E7]"
              />

              <span className="text-[11px] font-bold tracking-wide text-[#6255E7] sm:text-xs">
                YOUR CAREER, PRESENTED BETTER
              </span>

              <ChevronRight
                size={14}
                className="text-violet-400"
              />
            </div>

            <h1 className="text-[42px] font-extrabold leading-[1.12] tracking-[-0.045em] text-[#17182B] sm:text-5xl lg:text-[64px]">
              Your next opportunity starts with a{" "}
              <span className="relative inline-block text-[#6255E7]">
                better CV.
                <span className="absolute -bottom-1 left-0 h-2 w-full rounded-full bg-violet-200/70" />
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-sm leading-7 text-gray-500 sm:text-base sm:leading-8">
              Create a professional CV that tells your story.
              Choose a design, add your experience, showcase your
              skills, and share your profile with confidence.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/register"
                className="group inline-flex items-center justify-center gap-3 rounded-xl bg-[#6255E7] px-7 py-4 text-sm font-bold text-white shadow-xl shadow-violet-200 transition hover:-translate-y-1 hover:bg-[#5144D5]"
              >
                Create your CV for free
                <ArrowRight
                  size={18}
                  className="transition group-hover:translate-x-1"
                />
              </Link>

              <Link
                to="/login"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-7 py-4 text-sm font-bold text-[#17182B] transition hover:border-violet-200 hover:bg-violet-50"
              >
                Sign in to EXEDU
              </Link>
            </div>

            {/* Benefits */}
            <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3">
              <div className="flex items-center gap-2 text-xs font-medium text-gray-500">
                <CheckCircle2
                  size={15}
                  className="text-emerald-500"
                />
                Easy to build
              </div>

              <div className="flex items-center gap-2 text-xs font-medium text-gray-500">
                <CheckCircle2
                  size={15}
                  className="text-emerald-500"
                />
                Professional designs
              </div>

              <div className="flex items-center gap-2 text-xs font-medium text-gray-500">
                <CheckCircle2
                  size={15}
                  className="text-emerald-500"
                />
                Download as PDF
              </div>
            </div>
          </div>

          {/* Hero Visual */}
          <div className="relative mx-auto w-full max-w-[530px] lg:ml-auto">
            <div className="absolute -inset-5 rounded-[40px] bg-gradient-to-br from-violet-200/60 via-indigo-100/40 to-purple-100/50 blur-2xl" />

            <div className="relative rounded-[28px] border border-white bg-white p-3 shadow-2xl shadow-violet-200/50 sm:p-5">
              {/* Window Header */}
              <div className="flex items-center justify-between border-b border-gray-100 px-2 pb-4">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#6255E7] text-white">
                    <FileText size={16} />
                  </div>

                  <div>
                    <p className="text-xs font-extrabold text-[#17182B]">
                      EXEDU Builder
                    </p>
                    <p className="text-[9px] text-gray-400">
                      Your CV workspace
                    </p>
                  </div>
                </div>

                <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-[9px] font-bold text-emerald-600">
                  LIVE PREVIEW
                </span>
              </div>

              {/* CV Mockup */}
              <div className="mt-4 grid min-h-[340px] grid-cols-[0.78fr_1.22fr] overflow-hidden rounded-xl border border-gray-100 bg-white sm:min-h-[390px]">
                {/* CV Sidebar */}
                <div className="bg-[#24233F] p-4 text-white sm:p-5">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border-4 border-white/10 bg-white/10 sm:h-20 sm:w-20">
                    <span className="text-xl font-extrabold text-white sm:text-2xl">
                      JD
                    </span>
                  </div>

                  <div className="mt-5 text-center">
                    <p className="text-[11px] font-extrabold sm:text-sm">
                      John Doe
                    </p>
                    <p className="mt-1 text-[8px] text-violet-200 sm:text-[10px]">
                      UI/UX Designer
                    </p>
                  </div>

                  <div className="mt-7 space-y-5">
                    <div>
                      <p className="border-b border-white/20 pb-2 text-[8px] font-extrabold uppercase tracking-widest text-violet-200 sm:text-[9px]">
                        Contact
                      </p>

                      <div className="mt-3 space-y-2">
                        <div className="h-1.5 w-full rounded-full bg-white/30" />
                        <div className="h-1.5 w-4/5 rounded-full bg-white/20" />
                        <div className="h-1.5 w-3/4 rounded-full bg-white/20" />
                      </div>
                    </div>

                    <div>
                      <p className="border-b border-white/20 pb-2 text-[8px] font-extrabold uppercase tracking-widest text-violet-200 sm:text-[9px]">
                        Skills
                      </p>

                      <div className="mt-3 space-y-3">
                        {[
                          "UI Design",
                          "Figma",
                          "Prototyping",
                          "Research",
                        ].map((skill) => (
                          <div key={skill}>
                            <p className="mb-1 text-[8px] text-white/80 sm:text-[9px]">
                              {skill}
                            </p>
                            <div className="h-1 rounded-full bg-white/20">
                              <div className="h-1 w-4/5 rounded-full bg-violet-300" />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* CV Main Content */}
                <div className="p-4 sm:p-6">
                  <div>
                    <p className="text-base font-extrabold tracking-tight text-[#24233F] sm:text-xl">
                      John Doe
                    </p>

                    <p className="mt-1 text-[8px] font-semibold uppercase tracking-wider text-[#6255E7] sm:text-[10px]">
                      Creative Professional
                    </p>

                    <div className="mt-3 h-1 w-12 rounded-full bg-[#6255E7]" />
                  </div>

                  <div className="mt-6">
                    <p className="text-[9px] font-extrabold uppercase tracking-wider text-[#24233F] sm:text-[10px]">
                      Profile
                    </p>

                    <div className="mt-2 space-y-2">
                      <div className="h-1.5 w-full rounded-full bg-gray-200" />
                      <div className="h-1.5 w-full rounded-full bg-gray-200" />
                      <div className="h-1.5 w-4/5 rounded-full bg-gray-200" />
                    </div>
                  </div>

                  <div className="mt-6">
                    <p className="text-[9px] font-extrabold uppercase tracking-wider text-[#24233F] sm:text-[10px]">
                      Experience
                    </p>

                    <div className="mt-3 border-l-2 border-violet-200 pl-3">
                      <p className="text-[9px] font-bold text-[#24233F] sm:text-[10px]">
                        Senior Designer
                      </p>

                      <p className="mt-1 text-[8px] text-[#6255E7]">
                        Creative Studio · 2023 - Present
                      </p>

                      <div className="mt-2 space-y-2">
                        <div className="h-1.5 w-full rounded-full bg-gray-200" />
                        <div className="h-1.5 w-4/5 rounded-full bg-gray-200" />
                      </div>
                    </div>

                    <div className="mt-4 border-l-2 border-violet-200 pl-3">
                      <p className="text-[9px] font-bold text-[#24233F] sm:text-[10px]">
                        Junior Designer
                      </p>

                      <p className="mt-1 text-[8px] text-[#6255E7]">
                        Design Agency · 2021 - 2023
                      </p>

                      <div className="mt-2 space-y-2">
                        <div className="h-1.5 w-full rounded-full bg-gray-200" />
                        <div className="h-1.5 w-3/4 rounded-full bg-gray-200" />
                      </div>
                    </div>
                  </div>

                  <div className="mt-6">
                    <p className="text-[9px] font-extrabold uppercase tracking-wider text-[#24233F] sm:text-[10px]">
                      Education
                    </p>

                    <div className="mt-3">
                      <p className="text-[9px] font-bold text-[#24233F] sm:text-[10px]">
                        Bachelor of Design
                      </p>
                      <p className="mt-1 text-[8px] text-gray-400">
                        University · 2017 - 2021
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating PDF Badge */}
              <div className="absolute -right-3 top-24 flex items-center gap-2 rounded-xl border border-gray-100 bg-white p-3 shadow-xl sm:-right-8">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-50 text-red-500">
                  <Download size={17} />
                </div>

                <div>
                  <p className="text-[10px] font-extrabold text-[#17182B]">
                    PDF Ready
                  </p>
                  <p className="text-[9px] text-gray-400">
                    Download your CV
                  </p>
                </div>
              </div>

              {/* Floating Completion Badge */}
              <div className="absolute -bottom-5 -left-3 flex items-center gap-3 rounded-xl border border-gray-100 bg-white px-4 py-3 shadow-xl sm:-left-8">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                  <CheckCircle2 size={19} />
                </div>

                <div>
                  <p className="text-[10px] font-extrabold text-[#17182B]">
                    Professional CV
                  </p>
                  <p className="text-[9px] text-gray-400">
                    Ready to share
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Strip */}
      <section className="relative border-y border-gray-100 bg-white py-8">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-7 px-5 sm:px-8 md:grid-cols-4 lg:px-10">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-[#6255E7]">
              <LayoutTemplate size={19} />
            </div>

            <div>
              <p className="text-xs font-extrabold text-[#17182B]">
                Beautiful templates
              </p>
              <p className="mt-1 text-[10px] text-gray-400">
                Professional designs
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Zap size={19} />
            </div>

            <div>
              <p className="text-xs font-extrabold text-[#17182B]">
                Easy editing
              </p>
              <p className="mt-1 text-[10px] text-gray-400">
                Simple CV builder
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <Download size={19} />
            </div>

            <div>
              <p className="text-xs font-extrabold text-[#17182B]">
                PDF export
              </p>
              <p className="mt-1 text-[10px] text-gray-400">
                Download your CV
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-500">
              <Globe size={19} />
            </div>

            <div>
              <p className="text-xs font-extrabold text-[#17182B]">
                Public sharing
              </p>
              <p className="mt-1 text-[10px] text-gray-400">
                Share your profile
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="px-5 py-20 sm:px-8 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#6255E7]">
              Simple process
            </span>

            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#17182B] sm:text-4xl">
              From your experience to your next opportunity.
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-500">
              Create a CV that reflects your strengths in just a few
              simple steps.
            </p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            <div className="rounded-2xl border border-gray-100 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-violet-100/50">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-50 text-[#6255E7]">
                <LayoutTemplate size={22} />
              </div>

              <p className="mt-6 text-[10px] font-extrabold uppercase tracking-widest text-[#6255E7]">
                Step 01
              </p>

              <h3 className="mt-2 text-lg font-extrabold text-[#17182B]">
                Choose your design
              </h3>

              <p className="mt-3 text-sm leading-6 text-gray-500">
                Explore professional CV templates and select a
                design that matches your career goals.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-violet-100/50">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <FileText size={22} />
              </div>

              <p className="mt-6 text-[10px] font-extrabold uppercase tracking-widest text-blue-600">
                Step 02
              </p>

              <h3 className="mt-2 text-lg font-extrabold text-[#17182B]">
                Add your details
              </h3>

              <p className="mt-3 text-sm leading-6 text-gray-500">
                Add your education, work experience, projects,
                skills, and certifications.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-violet-100/50">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <Globe size={22} />
              </div>

              <p className="mt-6 text-[10px] font-extrabold uppercase tracking-widest text-emerald-600">
                Step 03
              </p>

              <h3 className="mt-2 text-lg font-extrabold text-[#17182B]">
                Download and share
              </h3>

              <p className="mt-3 text-sm leading-6 text-gray-500">
                Download your CV as a PDF or publish it to share
                your professional profile online.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="px-5 pb-20 sm:px-8 lg:px-10">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[28px] bg-[#24233F] px-7 py-14 text-center sm:px-12 sm:py-16">
          <div className="pointer-events-none absolute -right-24 -top-36 h-80 w-80 rounded-full bg-violet-500/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-36 -left-20 h-80 w-80 rounded-full bg-indigo-500/20 blur-3xl" />

          <div className="relative">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-violet-200">
              <ShieldCheck size={24} />
            </div>

            <h2 className="mx-auto mt-6 max-w-2xl text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Your skills deserve to be seen.
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/60">
              Start building your professional story with EXEDU.
              Create a CV that helps you move towards your next
              career opportunity.
            </p>

            <Link
              to="/register"
              className="group mt-8 inline-flex items-center justify-center gap-3 rounded-xl bg-white px-7 py-4 text-sm font-extrabold text-[#6255E7] transition hover:-translate-y-1 hover:bg-violet-50"
            >
              Get started today
              <ArrowRight
                size={17}
                className="transition group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 bg-white px-5 py-7 sm:px-8 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
          <Link to="/">
            <img
              src={exeduLogo}
              alt="EXEDU"
              className="h-10 w-auto object-contain"
            />
          </Link>

          <p className="text-center text-[11px] text-gray-400">
            © {new Date().getFullYear()} EXEDU. Build your career story.
          </p>

          <div className="flex items-center gap-5">
            <Link
              to="/login"
              className="text-xs font-semibold text-gray-500 transition hover:text-[#6255E7]"
            >
              Sign in
            </Link>

            <Link
              to="/register"
              className="text-xs font-semibold text-[#6255E7] transition hover:text-[#5144D5]"
            >
              Create account
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
