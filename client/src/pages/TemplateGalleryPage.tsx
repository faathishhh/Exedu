import ExeduTheme from "./ExeduTheme";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import Sidebar from "../components/layout/Sidebar";
import Header from "../components/layout/Header";

import { useTemplates } from "../features/templates/hooks/useTemplates";
import TemplateCard from "../features/templates/components/TemplateCard";
import TemplateFilters from "../features/templates/components/TemplateFilters";

import { cvService } from "../features/cvs/services/cv.service";
import type { CVTemplate } from "../features/templates/types/template.types";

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
      className="inline-block h-5 w-5 animate-spin rounded-full border-2 border-current/20 border-t-current"
    />
  );
}

export default function TemplateGalleryPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [errorMessage, setErrorMessage] = useState("");

  const {
    data: templates = [],
    isLoading,
    isError,
    refetch,
    isFetching,
  } = useTemplates();

  const createMutation = useMutation({
    mutationFn: cvService.createCV,

    onSuccess: async (cv) => {
      await queryClient.invalidateQueries({
        queryKey: ["cvs"],
      });

      await queryClient.invalidateQueries({
        queryKey: ["dashboard-analytics"],
      });

      navigate(`/cv-builder/${cv.id}`);
    },

    onError: (error: any) => {
      const message =
        error.response?.data?.detail ||
        error.response?.data?.message ||
        "Unable to create your CV. Please try again.";

      setErrorMessage(
        typeof message === "string"
          ? message
          : "Please check your CV details and try again."
      );
    },
  });

  const categories = useMemo(() => {
    return Array.from(
      new Set(
        templates
          .map((template) => template.category)
          .filter(Boolean)
      )
    );
  }, [templates]);

  const filteredTemplates = useMemo(() => {
    return templates.filter((template) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        template.name.toLowerCase().includes(searchValue) ||
        template.description?.toLowerCase().includes(searchValue);

      const matchesCategory =
        category === "All" || template.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [templates, search, category]);

  const freeTemplates = templates.filter(
    (template) => !template.is_premium
  ).length;

  const premiumTemplates = templates.filter(
    (template) => template.is_premium
  ).length;

  const handleSelectTemplate = (template: CVTemplate) => {
    setErrorMessage("");

    createMutation.mutate({
      title: `${template.name} CV`,
      professional_title: "",
      template: template.id,
    });
  };

  const statistics = [
    {
      label: "Available Templates",
      value: templates.length,
      mark: "01",
      description: "Complete collection",
      color: "text-[#0B0B0C]",
    },
    {
      label: "Free Templates",
      value: freeTemplates,
      mark: "02",
      description: "Ready to use",
      color: "text-[#39784A]",
    },
    {
      label: "Premium Templates",
      value: premiumTemplates,
      mark: "03",
      description: "Premium designs",
      color: "text-[#A4772F]",
    },
  ];

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F9F9F9]">
      <Sidebar />

      <main className="min-h-screen min-w-0 md:ml-[268px]">
        <Header />

        <div className="mx-auto max-w-[1600px] space-y-8 p-4 sm:p-6 lg:p-10">

          {/* Editorial hero */}
          <section className="relative overflow-hidden rounded-[28px] border border-[#E4E4E7] bg-[#F9F9F9]">
            <ExeduTheme />
            <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full border-[34px] border-[#F4F4F5]/80" />

            <div className="pointer-events-none absolute -bottom-24 right-40 h-52 w-52 rounded-full bg-[#F4F4F5] blur-2xl" />

            <div className="relative z-10 grid gap-8 p-6 sm:p-9 lg:grid-cols-[1fr_auto] lg:items-end lg:p-11">
              <div className="max-w-2xl">
                <div className="mb-5 flex flex-wrap items-center gap-3">
                  <span className="rounded-md bg-[#F4F4F5] px-2.5 py-1.5 text-[9px] font-black tracking-[0.18em] text-[#0B0B0C]">
                    DESIGN YOUR FUTURE
                  </span>

                  <span className="text-[11px] font-medium text-[#62626A]">
                    Your professional journey starts here
                  </span>
                </div>

                <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#62626A]">
                  The EXEDU collection / 01
                </p>

                <h1 className="text-4xl font-black leading-[1.05] tracking-[-0.05em] text-[#0B0B0C] sm:text-5xl lg:text-6xl">
                  Choose your
                  <br />
                  next design
                  <span className="text-[#0B0B0C]">.</span>
                </h1>

                <p className="mt-5 max-w-lg text-sm leading-7 text-[#62626A] sm:text-base">
                  Build a professional CV that represents your skills,
                  experience, and ambitions. Choose a design, add your
                  details, and take the next step in your career.
                </p>

                <div className="mt-7 flex flex-wrap gap-x-7 gap-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#62626A]">
                    <span className="font-black text-[#0B0B0C]">✓</span>
                    Professional designs
                  </div>

                  <div className="flex items-center gap-2 text-xs font-bold text-[#62626A]">
                    <span className="font-black text-[#0B0B0C]">✓</span>
                    Easy customization
                  </div>
                </div>
              </div>

              <div className="hidden min-w-[190px] text-right lg:block">
                <p className="text-7xl font-black tracking-[-0.09em] text-[#E4E4E7]">
                  EX<span className="text-[#0B0B0C]">.</span>
                </p>

                <p className="mt-1 text-[9px] font-black tracking-[0.2em] text-[#62626A]">
                  SHAPE YOUR STORY
                </p>

                <div className="ml-auto mt-5 h-1 w-20 bg-[#0B0B0C]" />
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

          {/* Bento statistics */}
          <section className="grid gap-4 sm:grid-cols-3">
            {statistics.map((item, index) => (
              <article
                key={item.label}
                className="group relative overflow-hidden rounded-[22px] border border-[#E4E4E7] bg-white p-5 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#0B0B0C]/5 sm:p-6"
              >
                <div className="flex items-start justify-between">
                  <span className={`text-sm font-black tracking-[0.12em] ${item.color}`}>
                    {item.mark}
                  </span>

                  <span className="text-[9px] font-black tracking-[0.16em] text-[#62626A]">
                    COLLECTION / 0{index + 1}
                  </span>
                </div>

                <p className="mt-6 text-4xl font-black tracking-[-0.06em] text-[#0B0B0C]">
                  {String(item.value).padStart(2, "0")}
                </p>

                <p className="mt-2 text-sm font-bold text-[#0B0B0C]">
                  {item.label}
                </p>

                <p className="mt-1 text-[11px] text-[#62626A]">
                  {item.description}
                </p>

                <div className="absolute -bottom-10 -right-8 h-24 w-24 rounded-full border-[14px] border-[#F4F4F5] opacity-50 transition-transform duration-500 group-hover:scale-125" />
              </article>
            ))}
          </section>

          {/* Search and filters */}
          {!isLoading && !isError && (
            <section className="rounded-[22px] border border-[#E4E4E7] bg-[#F9F9F9] p-5 sm:p-6">
              <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                <div>
                  <p className="text-[9px] font-black uppercase tracking-[0.2em] text-[#0B0B0C]">
                    Find your style / 02
                  </p>

                  <h2 className="mt-2 text-xl font-black tracking-tight text-[#0B0B0C]">
                    Find Your Perfect Design
                  </h2>

                  <p className="mt-1 text-xs text-[#62626A]">
                    Search templates or filter them by category.
                  </p>
                </div>

                <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#62626A]">
                  {templates.length} designs available
                </span>
              </div>

              <TemplateFilters
                search={search}
                category={category}
                categories={categories}
                onSearchChange={setSearch}
                onCategoryChange={setCategory}
              />
            </section>
          )}

          {/* Creation error */}
          {errorMessage && (
            <div className="flex items-start gap-3 rounded-[20px] border border-[#F4D8D5] bg-white p-5">
              <EditorialMark className="text-xl text-[#C45B55]">
                !
              </EditorialMark>

              <div>
                <p className="text-sm font-black text-[#0B0B0C]">
                  Unable to create CV
                </p>

                <p className="mt-1 text-xs leading-5 text-[#C45B55]">
                  {errorMessage}
                </p>
              </div>
            </div>
          )}

          {/* Loading */}
          {isLoading && (
            <div className="flex min-h-[350px] flex-col items-center justify-center rounded-[26px] border border-[#E4E4E7] bg-white">
              <div className="text-[#0B0B0C]">
                <LoadingMark />
              </div>

              <h3 className="mt-5 text-sm font-black text-[#0B0B0C]">
                Loading Templates
              </h3>

              <p className="mt-2 text-xs text-[#62626A]">
                Preparing your designs...
              </p>
            </div>
          )}

          {/* API error */}
          {isError && (
            <div className="rounded-[26px] border border-[#E4E4E7] bg-white px-5 py-16 text-center">
              <EditorialMark className="mx-auto text-4xl text-[#0B0B0C]">
                CV
              </EditorialMark>

              <h3 className="mt-5 text-lg font-black text-[#0B0B0C]">
                Couldn't load templates
              </h3>

              <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#62626A]">
                Something went wrong while loading your templates.
                Please check your internet connection and try again.
              </p>

              <button
                type="button"
                onClick={() => refetch()}
                className="mt-6 inline-flex items-center gap-3 rounded-xl bg-[#0B0B0C] px-6 py-3 text-xs font-bold text-white transition hover:bg-[#0B0B0C]"
              >
                <span className="text-base">↻</span>
                Try Again
              </button>
            </div>
          )}

          {/* Template grid */}
          {!isLoading && !isError && (
            <section>
              <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-[9px] font-black uppercase tracking-[0.2em] text-[#0B0B0C]">
                    Explore the collection / 03
                  </p>

                  <h2 className="mt-2 text-2xl font-black tracking-tight text-[#0B0B0C]">
                    Explore Templates
                  </h2>

                  <p className="mt-2 text-sm text-[#62626A]">
                    Showing{" "}
                    <span className="font-black text-[#0B0B0C]">
                      {filteredTemplates.length}
                    </span>{" "}
                    {filteredTemplates.length === 1
                      ? "template"
                      : "templates"}
                  </p>
                </div>

                {isFetching && (
                  <div className="flex items-center gap-2 text-xs font-bold text-[#0B0B0C]">
                    <LoadingMark />
                    Updating...
                  </div>
                )}
              </div>

              {filteredTemplates.length === 0 ? (
                <div className="rounded-[26px] border border-[#E4E4E7] bg-white px-5 py-16 text-center">
                  <EditorialMark className="mx-auto text-3xl text-[#62626A]">
                    ?
                  </EditorialMark>

                  <h3 className="mt-5 font-black text-[#0B0B0C]">
                    No templates found
                  </h3>

                  <p className="mt-2 text-sm text-[#62626A]">
                    Try changing your search or selected category.
                  </p>

                  <button
                    type="button"
                    onClick={() => {
                      setSearch("");
                      setCategory("All");
                    }}
                    className="mt-5 inline-flex items-center gap-2 text-xs font-black text-[#0B0B0C] hover:underline"
                  >
                    Clear Filters
                    <span className="text-base">→</span>
                  </button>
                </div>
              ) : (
               <div className="grid gap-6 grayscale contrast-125 sm:grid-cols-2 xl:grid-cols-3">
                  {filteredTemplates.map((template) => (
                    <TemplateCard
                      key={template.id}
                      template={template}
                      onSelect={handleSelectTemplate}
                    />
                  ))}
                </div>
              )}
            </section>
          )}

          {/* Footer */}
          <footer className="border-t border-[#E4E4E7] pt-7 text-center">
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

      {/* Creating CV overlay */}
      {createMutation.isPending && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0B0C]/50 p-5 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-[26px] border border-[#E4E4E7] bg-[#F9F9F9] p-8 text-center shadow-2xl">
            <div className="flex justify-center text-[#0B0B0C]">
              <LoadingMark />
            </div>

            <p className="mt-5 text-[9px] font-black uppercase tracking-[0.2em] text-[#0B0B0C]">
              EXEDU / Creating document
            </p>

            <h3 className="mt-2 text-xl font-black text-[#0B0B0C]">
              Creating Your CV
            </h3>

            <p className="mt-2 text-sm leading-6 text-[#62626A]">
              Preparing your selected template. You'll be redirected
              to the CV builder shortly.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
