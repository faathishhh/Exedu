
import { useEffect, useState } from "react";
import type { Project } from "../../types/cv-section.types";

type ProjectFormData = {
  name: string;
  role: string;
  description: string;
  technologies: string;
  project_url: string;
  start_date: string | null;
  end_date: string | null;
};

interface ProjectFormProps {
  initialData?: Project | null;
  onSubmit: (data: ProjectFormData) => Promise<unknown>;
  onCancel?: () => void;
  isSaving?: boolean;
}

const emptyForm = {
  name: "",
  role: "",
  description: "",
  technologies: "",
  project_url: "",
  start_date: "",
  end_date: "",
};

export default function ProjectForm({
  initialData,
  onSubmit,
  onCancel,
  isSaving = false,
}: ProjectFormProps) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    setForm(
      initialData
        ? {
            name: initialData.name,
            role: initialData.role,
            description: initialData.description,
            technologies: initialData.technologies,
            project_url: initialData.project_url,
            start_date: initialData.start_date ?? "",
            end_date: initialData.end_date ?? "",
          }
        : emptyForm
    );
  }, [initialData]);

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    await onSubmit({
      ...form,
      start_date: form.start_date || null,
      end_date: form.end_date || null,
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm"
    >
      <div>
        <h3 className="text-lg font-bold text-[#17182B]">
          {initialData ? "Edit Project" : "Add Project"}
        </h3>
        <p className="mt-1 text-sm text-gray-500">
          Showcase your personal, academic or professional projects.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Project Name *
          </label>
          <input
            value={form.name}
            onChange={(event) =>
              setForm({ ...form, name: event.target.value })
            }
            required
            placeholder="Project name"
            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-violet-500"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Your Role
          </label>
          <input
            value={form.role}
            onChange={(event) =>
              setForm({ ...form, role: event.target.value })
            }
            placeholder="e.g. Full Stack Developer"
            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-violet-500"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Technologies Used
          </label>
          <input
            value={form.technologies}
            onChange={(event) =>
              setForm({ ...form, technologies: event.target.value })
            }
            placeholder="React, Node.js, MongoDB..."
            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-violet-500"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Start Date
          </label>
          <input
            type="date"
            value={form.start_date}
            onChange={(event) =>
              setForm({ ...form, start_date: event.target.value })
            }
            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-violet-500"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            End Date
          </label>
          <input
            type="date"
            value={form.end_date}
            onChange={(event) =>
              setForm({ ...form, end_date: event.target.value })
            }
            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-violet-500"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Project URL
          </label>
          <input
            type="url"
            value={form.project_url}
            onChange={(event) =>
              setForm({ ...form, project_url: event.target.value })
            }
            placeholder="https://github.com/username/project"
            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-violet-500"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Description
          </label>
          <textarea
            value={form.description}
            onChange={(event) =>
              setForm({ ...form, description: event.target.value })
            }
            rows={5}
            placeholder="Describe the project, its features and your contributions..."
            className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-violet-500"
          />
        </div>
      </div>

      <div className="flex justify-end gap-3">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="rounded-xl border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-50"
          >
            Cancel
          </button>
        )}

        <button
          type="submit"
          disabled={isSaving}
          className="rounded-xl bg-[#6255E7] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#5144d3] disabled:opacity-60"
        >
          {isSaving
            ? "Saving..."
            : initialData
              ? "Update Project"
              : "Save Project"}
        </button>
      </div>
    </form>
  );
}
