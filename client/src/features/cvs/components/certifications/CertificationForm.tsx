
import { useEffect, useState } from "react";
import {  Save, X } from "lucide-react";
import type { Certification } from "../../types/cv-section.types";

interface CertificationFormProps {
  initialData?: Certification | null;
  onSubmit: (data: Omit<
    Certification,
    "id" | "cv" | "display_order" | "created_at" | "updated_at"
  >) => Promise<unknown>;
  onCancel?: () => void;
  isSaving?: boolean;
}

function CertificationForm({
  initialData,
  onSubmit,
  onCancel,
  isSaving = false,
}: CertificationFormProps) {
  const [name, setName] = useState("");
  const [issuingOrganization, setIssuingOrganization] = useState("");
  const [issueDate, setIssueDate] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [credentialId, setCredentialId] = useState("");
  const [credentialUrl, setCredentialUrl] = useState("");

  useEffect(() => {
    setName(initialData?.name ?? "");
    setIssuingOrganization(initialData?.issuing_organization ?? "");
    setIssueDate(initialData?.issue_date ?? "");
    setExpiryDate(initialData?.expiry_date ?? "");
    setCredentialId(initialData?.credential_id ?? "");
    setCredentialUrl(initialData?.credential_url ?? "");
  }, [initialData]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    await onSubmit({
      name: name.trim(),
      issuing_organization: issuingOrganization.trim(),
      issue_date: issueDate || null,
      expiry_date: expiryDate || null,
      credential_id: credentialId.trim(),
      credential_url: credentialUrl.trim(),
    });
  };

  const inputClass =
    "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700">
          Certification Name *
        </label>
        <input
          required
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="e.g. AWS Certified Developer"
          className={inputClass}
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700">
          Issuing Organization *
        </label>
        <input
          required
          value={issuingOrganization}
          onChange={(event) => setIssuingOrganization(event.target.value)}
          placeholder="e.g. Amazon Web Services"
          className={inputClass}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Issue Date
          </label>
          <input
            type="date"
            value={issueDate}
            onChange={(event) => setIssueDate(event.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Expiry Date
          </label>
          <input
            type="date"
            value={expiryDate}
            onChange={(event) => setExpiryDate(event.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700">
          Credential ID
        </label>
        <input
          value={credentialId}
          onChange={(event) => setCredentialId(event.target.value)}
          placeholder="e.g. ABC123XYZ"
          className={inputClass}
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700">
          Credential URL
        </label>
        <input
          type="url"
          value={credentialUrl}
          onChange={(event) => setCredentialUrl(event.target.value)}
          placeholder="https://..."
          className={inputClass}
        />
      </div>

      <div className="flex justify-end gap-3 border-t border-gray-100 pt-4">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            disabled={isSaving}
            className="inline-flex items-center gap-2 rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-50"
          >
            <X size={16} />
            Cancel
          </button>
        )}

        <button
          type="submit"
          disabled={isSaving}
          className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-violet-700 disabled:opacity-60"
        >
          <Save size={16} />
          {isSaving ? "Saving..." : initialData ? "Update Certification" : "Add Certification"}
        </button>
      </div>
    </form>
  );
}

export default CertificationForm;
