
import { useEffect, useState } from "react";
import type { Experience } from "../../types/cv-section.types";

type ExperienceFormData = {
  company: string;
  job_title: string;
  employment_type: string;
  location: string;
  start_date: string | null;
  end_date: string | null;
  currently_working: boolean;
  description: string;
};

interface ExperienceFormProps {
  initialData?: Experience | null;
  onSubmit: (data: ExperienceFormData) => Promise<unknown>;
  onCancel?: () => void;
  isSaving?: boolean;
}

const emptyForm = {
  company: "",
  job_title: "",
  employment_type: "",
  location: "",
  start_date: "",
  end_date: "",
  currently_working: false,
  description: "",
};

export default function ExperienceForm({
  initialData,
  onSubmit,
  onCancel,
  isSaving = false,
}: ExperienceFormProps) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (initialData) {
      setForm({
        company: initialData.company,
        job_title: initialData.job_title,
        employment_type: initialData.employment_type,
        location: initialData.location,
        start_date: initialData.start_date ?? "",
        end_date: initialData.end_date ?? "",
        currently_working: initialData.currently_working,
        description: initialData.description,
      });
    } else {
      setForm(emptyForm);
    }
  }, [initialData]);

  const handleChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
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
      end_date: form.currently_working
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
          {initialData ? "Edit Experience" : "Add Experience"}
        </h3>
        <p className="mt-1 text-sm text-gray-500">
          Add your professional work experience.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Job Title *
          </label>
          <input
            name="job_title"
            value={form.job_title}
            onChange={handleChange}
            required
            placeholder="e.g. Frontend Developer"
            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-violet-500"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Company *
          </label>
          <input
            name="company"
            value={form.company}
            onChange={handleChange}
            required
            placeholder="Company name"
            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-violet-500"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Employment Type
          </label>
          <select
            name="employment_type"
            value={form.employment_type}
            onChange={handleChange}
            className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-violet-500"
          >
            <option value="">Select employment type</option>
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
            <option value="Internship">Internship</option>
            <option value="Freelance">Freelance</option>
            <option value="Contract">Contract</option>
            <option value="Self-employed">Self-employed</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Location
          </label>
          <input
            name="location"
            value={form.location}
            onChange={handleChange}
            placeholder="e.g. Kozhikode, India"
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
            disabled={form.currently_working}
            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-violet-500 disabled:bg-gray-100"
          />
        </div>
      </div>

      <label className="flex items-center gap-2 text-sm text-gray-600">
        <input
          type="checkbox"
          name="currently_working"
          checked={form.currently_working}
          onChange={handleChange}
          className="h-4 w-4 accent-violet-600"
        />
        I currently work here
      </label>

      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700">
          Job Description
        </label>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          rows={5}
          placeholder="Describe your responsibilities, achievements and contributions..."
          className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-violet-500"
        />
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
              ? "Update Experience"
              : "Save Experience"}
        </button>
      </div>
    </form>
  );
}
