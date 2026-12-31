
import { useState } from "react";
import { GraduationCap, Pencil, Plus, Trash2 } from "lucide-react";
import type { Education } from "../../types/cv-section.types";
import EducationForm from "./EducationForm";

interface EducationListProps {
  education: Education[];
  onAdd: (data: Parameters<
    React.ComponentProps<typeof EducationForm>["onSubmit"]
  >[0]) => Promise<unknown>;
  onUpdate: (
    id: number,
    data: Parameters<
      React.ComponentProps<typeof EducationForm>["onSubmit"]
    >[0]
  ) => Promise<unknown>;
  onDelete: (id: number) => Promise<unknown>;
  isSaving?: boolean;
}

export default function EducationList({
  education,
  onAdd,
  onUpdate,
  onDelete,
  isSaving = false,
}: EducationListProps) {
  const [showForm, setShowForm] = useState(false);
  const [editingEducation, setEditingEducation] =
    useState<Education | null>(null);

  const handleSubmit = async (
    data: Parameters<
      React.ComponentProps<typeof EducationForm>["onSubmit"]
    >[0]
  ) => {
    if (editingEducation) {
      await onUpdate(editingEducation.id, data);
    } else {
      await onAdd(data);
    }

    setShowForm(false);
    setEditingEducation(null);
  };

  const handleEdit = (item: Education) => {
    setEditingEducation(item);
    setShowForm(true);
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this education entry?")) {
      return;
    }

    await onDelete(id);
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-[#17182B]">
            Education
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Add your academic background.
          </p>
        </div>

        {!showForm && (
          <button
            type="button"
            onClick={() => {
              setEditingEducation(null);
              setShowForm(true);
            }}
            className="flex items-center gap-2 rounded-xl bg-[#6255E7] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#5144d3]"
          >
            <Plus size={17} />
            Add Education
          </button>
        )}
      </div>

      {showForm && (
        <EducationForm
          initialData={editingEducation}
          onSubmit={handleSubmit}
          onCancel={() => {
            setShowForm(false);
            setEditingEducation(null);
          }}
          isSaving={isSaving}
        />
      )}

      {!showForm && education.length === 0 && (
        <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-10 text-center">
          <GraduationCap
            size={36}
            className="mx-auto text-gray-300"
          />
          <h3 className="mt-3 font-semibold text-gray-700">
            No education added yet
          </h3>
          <p className="mt-1 text-sm text-gray-400">
            Add your college, university or academic qualifications.
          </p>
        </div>
      )}

      {!showForm && education.length > 0 && (
        <div className="space-y-3">
          {education.map((item) => (
            <div
              key={item.id}
              className="flex flex-col gap-4 rounded-2xl border border-gray-100 bg-white p-5 sm:flex-row sm:items-start sm:justify-between"
            >
              <div className="flex gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-[#6255E7]">
                  <GraduationCap size={21} />
                </div>

                <div>
                  <h3 className="font-semibold text-[#17182B]">
                    {item.degree || "Education"}
                    {item.field_of_study
                      ? ` in ${item.field_of_study}`
                      : ""}
                  </h3>

                  <p className="mt-1 text-sm text-gray-600">
                    {item.institution}
                  </p>

                  <p className="mt-1 text-xs text-gray-400">
                    {item.start_date || "Start date not specified"}
                    {" — "}
                    {item.currently_studying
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
                  onClick={() => handleEdit(item)}
                  aria-label="Edit education"
                  className="rounded-lg p-2 text-gray-500 hover:bg-violet-50 hover:text-[#6255E7]"
                >
                  <Pencil size={17} />
                </button>

                <button
                  type="button"
                  onClick={() => handleDelete(item.id)}
                  aria-label="Delete education"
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
