
import { useState } from "react";
import { Code2, Pencil, Plus, Trash2 } from "lucide-react";
import type { Skill } from "../../types/cv-section.types";
import SkillsForm from "./SkillsForm";

type SkillFormData = Parameters<
  React.ComponentProps<typeof SkillsForm>["onSubmit"]
>[0];

interface SkillsListProps {
  skills: Skill[];
  onAdd: (data: SkillFormData) => Promise<unknown>;
  onUpdate: (id: number, data: SkillFormData) => Promise<unknown>;
  onDelete: (id: number) => Promise<unknown>;
  isSaving?: boolean;
}

export default function SkillsList({
  skills,
  onAdd,
  onUpdate,
  onDelete,
  isSaving = false,
}: SkillsListProps) {
  const [showForm, setShowForm] = useState(false);
  const [editingSkill, setEditingSkill] = useState<Skill | null>(null);

  const handleSubmit = async (data: SkillFormData) => {
    if (editingSkill) {
      await onUpdate(editingSkill.id, data);
    } else {
      await onAdd(data);
    }

    setShowForm(false);
    setEditingSkill(null);
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this skill?")) {
      return;
    }

    await onDelete(id);
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-[#17182B]">Skills</h2>
          <p className="mt-1 text-sm text-gray-500">
            Highlight your technical and professional skills.
          </p>
        </div>

        {!showForm && (
          <button
            type="button"
            onClick={() => {
              setEditingSkill(null);
              setShowForm(true);
            }}
            className="flex items-center gap-2 rounded-xl bg-[#6255E7] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#5144d3]"
          >
            <Plus size={17} />
            Add Skill
          </button>
        )}
      </div>

      {showForm && (
        <SkillsForm
          initialData={editingSkill}
          onSubmit={handleSubmit}
          onCancel={() => {
            setShowForm(false);
            setEditingSkill(null);
          }}
          isSaving={isSaving}
        />
      )}

      {!showForm && skills.length === 0 && (
        <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-10 text-center">
          <Code2 size={36} className="mx-auto text-gray-300" />
          <h3 className="mt-3 font-semibold text-gray-700">
            No skills added yet
          </h3>
          <p className="mt-1 text-sm text-gray-400">
            Add your technical and professional skills.
          </p>
        </div>
      )}

      {!showForm && skills.length > 0 && (
        <div className="grid gap-3 sm:grid-cols-2">
          {skills.map((skill) => (
            <div
              key={skill.id}
              className="flex items-center justify-between rounded-xl border border-gray-100 bg-white p-4"
            >
              <div className="min-w-0">
                <p className="font-semibold text-[#17182B]">
                  {skill.name}
                </p>
                <p className="mt-1 text-xs capitalize text-gray-400">
                  {skill.level}
                </p>
              </div>

              <div className="flex shrink-0 gap-1">
                <button
                  type="button"
                  onClick={() => {
                    setEditingSkill(skill);
                    setShowForm(true);
                  }}
                  aria-label="Edit skill"
                  className="rounded-lg p-2 text-gray-500 hover:bg-violet-50 hover:text-[#6255E7]"
                >
                  <Pencil size={16} />
                </button>

                <button
                  type="button"
                  onClick={() => handleDelete(skill.id)}
                  aria-label="Delete skill"
                  className="rounded-lg p-2 text-gray-500 hover:bg-red-50 hover:text-red-600"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
