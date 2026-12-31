
import { useEffect, useState } from "react";
import type { Education } from "../../types/cv-section.types";

interface EducationFormProps {
  initialData?: Education | null;
  onSubmit: (data: {
    institution: string;
    degree: string;
    field_of_study: string;
    start_date: string | null;
    end_date: string | null;
    currently_studying: boolean;
    description: string;
  }) => Promise<unknown>;
  onCancel?: () => void;
  isSaving?: boolean;
}

const emptyForm = {
  institution: "",
  degree: "",
  field_of_study: "",
  start_date: "",
  end_date: "",
  currently_studying: false,
  description: "",
};

export default function EducationForm({
  initialData,
  onSubmit,
  onCancel,
  isSaving = false,
}: EducationFormProps) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (initialData) {
      setForm({
        institution: initialData.institution,
        degree: initialData.degree,
        field_of_study: initialData.field_of_study,
        start_date: initialData.start_date ?? "",
        end_date: initialData.end_date ?? "",
        currently_studying: initialData.currently_studying,
        description: initialData.description,
      });
    } else {
      setForm(emptyForm);
    }
  }, [initialData]);

  const handleChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value, type } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]:
        type === "checkbox"
          ? (event.target as HTMLInputElement).checked
          : value,
    }));
  };

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    await onSubmit({
      ...form,
      start_date: form.start_date || null,
      end_date: form.currently_studying
        ? null
        : form.end_date || null,
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm"
    >
      <div>
        <h3 className="text-lg font-bold text-[#17182B]">
          {initialData ? "Edit Education" : "Add Education"}
        </h3>
        <p className="mt-1 text-sm text-gray-500">
          Add your academic qualifications and achievements.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Institution *
          </label>
          <input
            name="institution"
            value={form.institution}
            onChange={handleChange}
            required
            placeholder="University or college name"
            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-violet-500"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Degree
          </label>
          <input
            name="degree"
            value={form.degree}
            onChange={handleChange}
            placeholder="e.g. Bachelor's Degree"
            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-violet-500"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Field of Study
          </label>
          <input
            name="field_of_study"
            value={form.field_of_study}
            onChange={handleChange}
            placeholder="e.g. Computer Applications"
            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-violet-500"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Start Date
          </label>
          <input
            type="date"
            name="start_date"
            value={form.start_date}
            onChange={handleChange}
            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-violet-500"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            End Date
          </label>
          <input
            type="date"
            name="end_date"
            value={form.end_date}
            onChange={handleChange}
            disabled={form.currently_studying}
            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-violet-500 disabled:bg-gray-100"
          />
        </div>
      </div>

      <label className="flex items-center gap-2 text-sm text-gray-600">
        <input
          type="checkbox"
          name="currently_studying"
          checked={form.currently_studying}
          onChange={handleChange}
          className="h-4 w-4 accent-violet-600"
        />
        I am currently studying here
      </label>

      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700">
          Description
        </label>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          rows={4}
          placeholder="Describe your studies, achievements or activities..."
          className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-violet-500"
        />
      </div>

      <div className="flex flex-wrap justify-end gap-3">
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
          className="rounded-xl bg-[#6255E7] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#5144d3] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSaving
            ? "Saving..."
            : initialData
              ? "Update Education"
              : "Save Education"}
        </button>
      </div>
    </form>
  );
}
