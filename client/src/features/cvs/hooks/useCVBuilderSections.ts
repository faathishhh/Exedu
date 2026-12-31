
import { useCVSections } from "./useCVSections";
import type {
  Education,
  Experience,
  Skill,
  Project,
  Certification,
} from "../types/cv-section.types";

export function useCVBuilderSections(cvId: number) {
  const education = useCVSections<Education>("education", cvId);
  const experience = useCVSections<Experience>("experience", cvId);
  const skills = useCVSections<Skill>("skills", cvId);
  const projects = useCVSections<Project>("projects", cvId);
  const certifications = useCVSections<Certification>(
    "certifications",
    cvId
  );

  return {
    education,
    experience,
    skills,
    projects,
    certifications,
  };
}
