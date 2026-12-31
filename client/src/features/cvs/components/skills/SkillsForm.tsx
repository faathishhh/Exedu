
import { useEffect, useState } from "react";
import type { Skill } from "../../types/cv-section.types";

type SkillFormData = {
  name: string;
  level: "beginner" | "intermediate" | "advanced" | "expert";
};

interface SkillsFormProps {
  initialData?: Skill | null;
  onSubmit: (data: SkillFormData) => Promise<unknown>;
  onCancel?: () => void;
  isSaving?: boolean;
}

const emptyForm: SkillFormData = {
  name: "",
  level: "intermediate",
};

export default function SkillsForm({
  initialData,
  onSubmit,
  onCancel,
  isSaving = false,
}: SkillsFormProps) {
  const [form, setForm] = useState<SkillFormData>(emptyForm);

  useEffect(() => {
    setForm(
      initialData
        ? {
            name: initialData.name,
            level: initialData.level,
          }
        : emptyForm
    );
  }, [initialData]);

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();
    await onSubmit(form);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm"
    >
      <div>
        <h3 className="text-lg font-bold text-[#17182B]">
          {initialData ? "Edit Skill" : "Add Skill"}
        </h3>
        <p className="mt-1 text-sm text-gray-500">
          Add a skill and select your proficiency level.
        </p>
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700">
          Skill Name *
        </label>
        <input
          value={form.name}
          onChange={(event) =>
            setForm({ ...form, name: event.target.value })
          }
          required
          placeholder="e.g. React, JavaScript, Communication"
          className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-violet-500"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700">
          Proficiency Level
        </label>
        <select
          value={form.level}
          onChange={(event) =>
            setForm({
              ...form,
              level: event.target.value as SkillFormData["level"],
            })
          }
          className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-violet-500"
        >
          <option value="beginner">Beginner</option>
          <option value="intermediate">Intermediate</option>
          <option value="advanced">Advanced</option>
          <option value="expert">Expert</option>
        </select>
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
              ? "Update Skill"
              : "Save Skill"}
        </button>
      </div>
    </form>
  );
}
