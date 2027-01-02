import {
  ArrowUpRight,
  Check,
  Crown,
  FileText,
} from "lucide-react";

import type { CVTemplate } from "../types/template.types";

interface TemplateCardProps {
  template: CVTemplate;
  onSelect: (template: CVTemplate) => void;
}

export default function TemplateCard({
  template,
  onSelect,
}: TemplateCardProps) {
  const colors = template.design_config?.colors;
  const primaryColor = colors?.primary || "#6255E7";
  const secondaryColor = colors?.secondary || "#A78BFA";

  const layout = template.design_config?.layout || "modern";

  return (
    <article className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-xl hover:shadow-violet-100/50">

      {/* Preview */}
      <div className="relative flex h-[270px] items-center justify-center overflow-hidden bg-[#F3F3F8] p-5">

        {template.preview_image ? (
          <img
            src={template.preview_image}
            alt={`${template.name} preview`}
            className="h-full w-full rounded-lg bg-white object-contain shadow-lg"
          />
        ) : (
          <div className="relative h-full w-[190px] overflow-hidden rounded-md bg-white p-4 shadow-lg transition duration-300 group-hover:scale-[1.03]">

            {/* Preview header */}
            <div
              className="mb-4 h-2 w-16 rounded-full"
              style={{ backgroundColor: primaryColor }}
            />

            <div className="flex gap-3">
              {template.design_config?.sidebar && (
                <div
                  className="w-[35%] space-y-2 rounded-sm p-2"
                  style={{
                    backgroundColor: `${primaryColor}12`,
                  }}
                >
                  <div
                    className="h-1 w-full rounded"
                    style={{ backgroundColor: secondaryColor }}
                  />
                  <div className="h-1 w-4/5 rounded bg-gray-200" />
                  <div className="h-1 w-full rounded bg-gray-200" />
                  <div className="h-1 w-3/4 rounded bg-gray-200" />
                </div>
              )}

              <div className="flex-1 space-y-3">
                <div>
                  <div
                    className="h-1.5 w-full rounded"
                    style={{ backgroundColor: primaryColor }}
                  />
                  <div className="mt-1 h-1 w-3/4 rounded bg-gray-200" />
                </div>

                <div>
                  <div
                    className="mb-2 h-1 w-1/2 rounded"
                    style={{ backgroundColor: secondaryColor }}
                  />
                  <div className="space-y-1.5">
                    <div className="h-1 w-full rounded bg-gray-200" />
                    <div className="h-1 w-full rounded bg-gray-200" />
                    <div className="h-1 w-4/5 rounded bg-gray-200" />
                  </div>
                </div>

                <div>
                  <div
                    className="mb-2 h-1 w-2/3 rounded"
                    style={{ backgroundColor: primaryColor }}
                  />
                  <div className="space-y-1.5">
                    <div className="h-1 w-full rounded bg-gray-200" />
                    <div className="h-1 w-5/6 rounded bg-gray-200" />
                  </div>
                </div>

                <div>
                  <div
                    className="mb-2 h-1 w-1/2 rounded"
                    style={{ backgroundColor: secondaryColor }}
                  />
                  <div className="h-1 w-full rounded bg-gray-200" />
                  <div className="mt-1 h-1 w-4/5 rounded bg-gray-200" />
                </div>
              </div>
            </div>

            <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
              <div className="h-1 w-12 rounded bg-gray-200" />
              <div className="h-1 w-8 rounded bg-gray-200" />
            </div>
          </div>
        )}

        {/* Badges */}
        <div className="absolute left-4 top-4 flex items-center gap-2">
          <span className="rounded-full bg-white/95 px-3 py-1 text-[10px] font-semibold capitalize text-gray-600 shadow-sm">
            {layout}
          </span>

          {template.is_premium && (
            <span className="flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-1 text-[10px] font-semibold text-amber-700">
              <Crown size={11} />
              Premium
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => onSelect(template)}
          aria-label={`Choose ${template.name} template`}
          title="Choose this template"
          className="absolute bottom-4 right-4 flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-[#0B0B0C] bg-[#D4D4D8] text-[#0B0B0C] opacity-0 shadow-[2px_2px_0_#0B0B0C] transition-all hover:rotate-45 hover:bg-[#0B0B0C] hover:text-white focus-visible:opacity-100 group-hover:opacity-100 [@media(hover:none)]:opacity-100"
        >
          <ArrowUpRight size={19} />
        </button>
      </div>

      {/* Information */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="truncate text-base font-bold text-[#17182B]">
              {template.name}
            </h3>

            <p className="mt-1 text-xs capitalize text-gray-400">
              {template.category || "Professional"}
            </p>
          </div>

          <div
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
            style={{
              backgroundColor: `${primaryColor}15`,
              color: primaryColor,
            }}
          >
            <FileText size={17} />
          </div>
        </div>

        <p className="mt-3 min-h-[36px] text-xs leading-5 text-gray-500">
          {template.description || "A professional CV template designed to help you stand out."}
        </p>

        {/* Color palette */}
        <div className="mt-4 flex items-center gap-2">
          <span
            className="h-4 w-4 rounded-full border border-gray-100"
            style={{ backgroundColor: primaryColor }}
          />
          <span
            className="h-4 w-4 rounded-full border border-gray-100"
            style={{ backgroundColor: secondaryColor }}
          />

          <span className="ml-auto text-[10px] text-gray-400">
            {template.design_config?.font || "Inter"}
          </span>
        </div>

        {/* Action */}
        <button
          type="button"
          onClick={() => onSelect(template)}
          className="group/btn mt-5 flex w-full items-center justify-between rounded-2xl border border-[#0B0B0C] bg-[#D4D4D8] p-1.5 pl-4 text-xs font-extrabold text-[#0B0B0C] shadow-[1px_1px_0_#0B0B0C] transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:bg-[#0B0B0C] hover:text-white hover:shadow-[2px_2px_0_#0B0B0C]"
        >
          Choose Template

          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0B0B0C] text-white transition group-hover/btn:bg-white group-hover/btn:text-[#0B0B0C]">
            <Check size={16} />
          </span>
        </button>
      </div>
    </article>
  );
}