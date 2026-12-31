
import { useState } from "react";
import {
  FolderKanban,
  Pencil,
  Plus,
  Trash2,
  ExternalLink,
} from "lucide-react";

import type { Project } from "../../types/cv-section.types";
import ProjectForm from "./ProjectForm";

type ProjectFormData = Parameters<
  React.ComponentProps<typeof ProjectForm>["onSubmit"]
>[0];

interface ProjectsListProps {
  projects: Project[];
  onAdd: (data: ProjectFormData) => Promise<unknown>;
  onUpdate: (id: number, data: ProjectFormData) => Promise<unknown>;
  onDelete: (id: number) => Promise<unknown>;
  isSaving?: boolean;
}

export default function ProjectsList({
  projects,
  onAdd,
  onUpdate,
  onDelete,
  isSaving = false,
}: ProjectsListProps) {
  const [showForm, setShowForm] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);

  const handleSubmit = async (data: ProjectFormData) => {
    if (editingProject) {
      await onUpdate(editingProject.id, data);
    } else {
      await onAdd(data);
    }

    setShowForm(false);
    setEditingProject(null);
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this project?")) {
      return;
    }

    await onDelete(id);
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-[#17182B]">Projects</h2>
          <p className="mt-1 text-sm text-gray-500">
            Showcase your best work and personal projects.
          </p>
        </div>

        {!showForm && (
          <button
            type="button"
            onClick={() => {
              setEditingProject(null);
              setShowForm(true);
            }}
            className="flex items-center gap-2 rounded-xl bg-[#6255E7] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#5144d3]"
          >
            <Plus size={17} />
            Add Project
          </button>
        )}
      </div>

      {showForm && (
        <ProjectForm
          initialData={editingProject}
          onSubmit={handleSubmit}
          onCancel={() => {
            setShowForm(false);
            setEditingProject(null);
          }}
          isSaving={isSaving}
        />
      )}

      {!showForm && projects.length === 0 && (
        <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-10 text-center">
          <FolderKanban size={36} className="mx-auto text-gray-300" />
          <h3 className="mt-3 font-semibold text-gray-700">
            No projects added yet
          </h3>
          <p className="mt-1 text-sm text-gray-400">
            Add projects to highlight your practical experience.
          </p>
        </div>
      )}

      {!showForm && projects.length > 0 && (
        <div className="space-y-3">
          {projects.map((project) => (
            <div
              key={project.id}
              className="rounded-2xl border border-gray-100 bg-white p-5"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex min-w-0 gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-[#6255E7]">
                    <FolderKanban size={20} />
                  </div>

                  <div className="min-w-0">
                    <h3 className="font-semibold text-[#17182B]">
                      {project.name}
                    </h3>

                    {project.role && (
                      <p className="mt-1 text-sm text-gray-500">
                        {project.role}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex shrink-0 gap-1">
                  <button
                    type="button"
                    onClick={() => {
                      setEditingProject(project);
                      setShowForm(true);
                    }}
                    aria-label="Edit project"
                    className="rounded-lg p-2 text-gray-500 hover:bg-violet-50 hover:text-[#6255E7]"
                  >
                    <Pencil size={16} />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(project.id)}
                    aria-label="Delete project"
                    className="rounded-lg p-2 text-gray-500 hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>

              {project.description && (
                <p className="mt-4 whitespace-pre-wrap text-sm leading-6 text-gray-600">
                  {project.description}
                </p>
              )}

              {project.technologies && (
                <p className="mt-3 text-xs text-gray-500">
                  <span className="font-semibold">Technologies: </span>
                  {project.technologies}
                </p>
              )}

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-gray-400">
                  {project.start_date || "Start date not specified"}
                  {" — "}
                  {project.end_date || "Present"}
                </p>

                {project.project_url && (
                  <a
                    href={project.project_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-medium text-[#6255E7] hover:underline"
                  >
                    View Project
                    <ExternalLink size={14} />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
