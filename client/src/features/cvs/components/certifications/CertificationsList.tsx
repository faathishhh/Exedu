
import { useState } from "react";
import { Award, ExternalLink, Pencil, Plus, Trash2 } from "lucide-react";
import type { Certification } from "../../types/cv-section.types";
import CertificationForm from "./CertificationForm";

interface CertificationsListProps {
  certifications: Certification[];
  onAdd: (data: Omit<
    Certification,
    "id" | "cv" | "display_order" | "created_at" | "updated_at"
  >) => Promise<unknown>;
  onUpdate: (
    id: number,
    data: Partial<Omit<
      Certification,
      "id" | "cv" | "display_order" | "created_at" | "updated_at"
    >>
  ) => Promise<unknown>;
  onDelete: (id: number) => Promise<unknown>;
  isSaving?: boolean;
}

function CertificationsList({
  certifications,
  onAdd,
  onUpdate,
  onDelete,
  isSaving = false,
}: CertificationsListProps) {
  const [showForm, setShowForm] = useState(false);
  const [editingCertification, setEditingCertification] =
    useState<Certification | null>(null);

  const handleSubmit = async (data: Omit<
    Certification,
    "id" | "cv" | "display_order" | "created_at" | "updated_at"
  >) => {
    if (editingCertification) {
      await onUpdate(editingCertification.id, data);
      setEditingCertification(null);
    } else {
      await onAdd(data);
    }

    setShowForm(false);
  };

  const handleDelete = async (id: number) => {
    if (window.confirm("Are you sure you want to delete this certification?")) {
      await onDelete(id);
    }
  };

  const formatDate = (date: string | null) => {
    if (!date) return "";
    return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">
            Certifications
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            Add professional certificates and achievements.
          </p>
        </div>

        {!showForm && (
          <button
            onClick={() => {
              setEditingCertification(null);
              setShowForm(true);
            }}
            className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-violet-700"
          >
            <Plus size={16} />
            Add
          </button>
        )}
      </div>

      {showForm && (
        <div className="rounded-2xl border border-violet-100 bg-violet-50/40 p-5">
          <CertificationForm
            initialData={editingCertification}
            onSubmit={handleSubmit}
            onCancel={() => {
              setShowForm(false);
              setEditingCertification(null);
            }}
            isSaving={isSaving}
          />
        </div>
      )}

      {certifications.length === 0 && !showForm ? (
        <div className="rounded-2xl border border-dashed border-gray-300 px-6 py-12 text-center">
          <Award className="mx-auto text-gray-400" size={32} />
          <p className="mt-3 font-medium text-gray-700">
            No certifications added yet
          </p>
          <p className="mt-1 text-sm text-gray-500">
            Add your certificates to strengthen your CV.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {certifications.map((certification) => (
            <div
              key={certification.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-gray-200 bg-white p-5 sm:flex-row sm:items-center"
            >
              <div className="flex gap-3">
                <div className="rounded-xl bg-violet-50 p-3 text-violet-600">
                  <Award size={20} />
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900">
                    {certification.name}
                  </h4>
                  <p className="mt-1 text-sm text-gray-600">
                    {certification.issuing_organization}
                  </p>

                  {(certification.issue_date || certification.expiry_date) && (
                    <p className="mt-1 text-xs text-gray-500">
                      {formatDate(certification.issue_date)}
                      {certification.expiry_date &&
                        ` – ${formatDate(certification.expiry_date)}`}
                    </p>
                  )}

                  {certification.credential_id && (
                    <p className="mt-1 text-xs text-gray-500">
                      ID: {certification.credential_id}
                    </p>
                  )}

                  {certification.credential_url && (
                    <a
                      href={certification.credential_url}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-violet-600 hover:underline"
                    >
                      View credential <ExternalLink size={12} />
                    </a>
                  )}
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setEditingCertification(certification);
                    setShowForm(true);
                  }}
                  className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-50"
                  aria-label="Edit certification"
                >
                  <Pencil size={16} />
                </button>

                <button
                  onClick={() => handleDelete(certification.id)}
                  className="rounded-lg border border-red-100 p-2 text-red-500 hover:bg-red-50"
                  aria-label="Delete certification"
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

export default CertificationsList;
