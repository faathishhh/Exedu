
import { useState } from "react";
import {
  BriefcaseBusiness,
  Pencil,
  Plus,
  Trash2,
} from "lucide-react";

import type { Experience } from "../../types/cv-section.types";
import ExperienceForm from "./ExperienceForm";

type ExperienceFormData = Parameters<
  React.ComponentProps<typeof ExperienceForm>["onSubmit"]
>[0];

interface ExperienceListProps {
  experiences: Experience[];
  onAdd: (data: ExperienceFormData) => Promise<unknown>;
  onUpdate: (
    id: number,
    data: ExperienceFormData
  ) => Promise<unknown>;
  onDelete: (id: number) => Promise<unknown>;
  isSaving?: boolean;
}

export default function ExperienceList({
  experiences,
  onAdd,
  onUpdate,
  onDelete,
  isSaving = false,
}: ExperienceListProps) {
  const [showForm, setShowForm] = useState(false);
  const [editingExperience, setEditingExperience] =
    useState<Experience | null>(null);

  const handleSubmit = async (data: ExperienceFormData) => {
    if (editingExperience) {
      await onUpdate(editingExperience.id, data);
    } else {
      await onAdd(data);
    }

    setShowForm(false);
    setEditingExperience(null);
  };

  const handleDelete = async (id: number) => {
    if (
      !window.confirm(
        "Are you sure you want to delete this experience?"
      )
    ) {
      return;
    }

    await onDelete(id);
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-[#17182B]">
            Experience
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Add your professional work history.
          </p>
        </div>

        {!showForm && (
          <button
            type="button"
            onClick={() => {
              setEditingExperience(null);
              setShowForm(true);
            }}
            className="flex items-center gap-2 rounded-xl bg-[#6255E7] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#5144d3]"
          >
            <Plus size={17} />
            Add Experience
          </button>
        )}
      </div>

      {showForm && (
        <ExperienceForm
          initialData={editingExperience}
          onSubmit={handleSubmit}
          onCancel={() => {
            setShowForm(false);
            setEditingExperience(null);
          }}
          isSaving={isSaving}
        />
      )}

      {!showForm && experiences.length === 0 && (
        <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-10 text-center">
          <BriefcaseBusiness
            size={36}
            className="mx-auto text-gray-300"
          />
          <h3 className="mt-3 font-semibold text-gray-700">
            No experience added yet
          </h3>
          <p className="mt-1 text-sm text-gray-400">
            Add your previous jobs, internships or freelance work.
          </p>
        </div>
      )}

      {!showForm && experiences.length > 0 && (
        <div className="space-y-3">
          {experiences.map((item) => (
            <div
              key={item.id}
              className="flex flex-col gap-4 rounded-2xl border border-gray-100 bg-white p-5 sm:flex-row sm:items-start sm:justify-between"
            >
              <div className="flex gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-[#6255E7]">
                  <BriefcaseBusiness size={20} />
                </div>

                <div>
                  <h3 className="font-semibold text-[#17182B]">
                    {item.job_title}
                  </h3>

                  <p className="mt-1 text-sm text-gray-600">
                    {item.company}
                    {item.location ? ` · ${item.location}` : ""}
                  </p>

                  {item.employment_type && (
                    <span className="mt-2 inline-block rounded-full bg-violet-50 px-2.5 py-1 text-xs font-medium text-[#6255E7]">
                      {item.employment_type}
                    </span>
                  )}

                  <p className="mt-2 text-xs text-gray-400">
                    {item.start_date || "Start date not specified"}
                    {" — "}
                    {item.currently_working
                      ? "Present"
                      : item.end_date || "End date not specified"}
                  </p>

                  {item.description && (
                    <p className="mt-3 whitespace-pre-wrap text-sm text-gray-500">
                      {item.description}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex gap-2 self-end sm:self-start">
                <button
                  type="button"
                  onClick={() => {
                    setEditingExperience(item);
                    setShowForm(true);
                  }}
                  aria-label="Edit experience"
                  className="rounded-lg p-2 text-gray-500 hover:bg-violet-50 hover:text-[#6255E7]"
                >
                  <Pencil size={17} />
                </button>

                <button
                  type="button"
                  onClick={() => handleDelete(item.id)}
                  aria-label="Delete experience"
                  className="rounded-lg p-2 text-gray-500 hover:bg-red-50 hover:text-red-600"
                >
                  <Trash2 size={17} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
