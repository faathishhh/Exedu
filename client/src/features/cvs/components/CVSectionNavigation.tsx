
import {
  GraduationCap,
  BriefcaseBusiness,
  Code2,
  FolderKanban,
  Award,
} from "lucide-react";

import type { SectionType } from "../types/cv-section.types";

interface CVSectionNavigationProps {
  activeSection: SectionType;
  onSectionChange: (section: SectionType) => void;
  counts?: Partial<Record<SectionType, number>>;
}

const sections: {
  id: SectionType;
  label: string;
  description: string;
  icon: typeof GraduationCap;
}[] = [
  {
    id: "education",
    label: "Education",
    description: "Your academic background",
    icon: GraduationCap,
  },
  {
    id: "experience",
    label: "Experience",
    description: "Your work history",
    icon: BriefcaseBusiness,
  },
  {
    id: "skills",
    label: "Skills",
    description: "Your professional skills",
    icon: Code2,
  },
  {
    id: "projects",
    label: "Projects",
    description: "Your best work",
    icon: FolderKanban,
  },
  {
    id: "certifications",
    label: "Certifications",
    description: "Your achievements",
    icon: Award,
  },
];

export default function CVSectionNavigation({
  activeSection,
  onSectionChange,
  counts = {},
}: CVSectionNavigationProps) {
  return (
    <nav className="space-y-2">
      {sections.map((section) => {
        const Icon = section.icon;
        const isActive = activeSection === section.id;
        const count = counts[section.id] ?? 0;

        return (
          <button
            key={section.id}
            type="button"
            onClick={() => onSectionChange(section.id)}
            className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left transition ${
              isActive
                ? "border-violet-100 bg-violet-50 text-[#6255E7]"
                : "border-transparent bg-white text-gray-600 hover:border-gray-100 hover:bg-gray-50"
            }`}
          >
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                isActive
                  ? "bg-white text-[#6255E7]"
                  : "bg-gray-100 text-gray-500"
              }`}
            >
              <Icon size={19} />
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold">
                {section.label}
              </p>

              <p className="mt-0.5 text-xs text-gray-400">
                {section.description}
              </p>
            </div>

            <span
              className={`rounded-full px-2 py-1 text-xs font-semibold ${
                isActive
                  ? "bg-white text-[#6255E7]"
                  : "bg-gray-100 text-gray-500"
              }`}
            >
              {count}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
