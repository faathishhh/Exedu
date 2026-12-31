
import api from "../../../lib/axios";

import type {
  CVSectionRecord,
  SectionPayload,
  SectionType,
} from "../types/cv-section.types";

const sectionEndpoints: Record<SectionType, string> = {
  education: "/cvs/education/",
  experience: "/cvs/experience/",
  skills: "/cvs/skills/",
  projects: "/cvs/projects/",
  certifications: "/cvs/certifications/",
};

export const cvSectionService = {
  async getAll<T extends CVSectionRecord>(
    section: SectionType
  ): Promise<T[]> {
    const response = await api.get<T[]>(
      sectionEndpoints[section]
    );

    return response.data;
  },

  async create<T extends CVSectionRecord>(
    section: SectionType,
    data: SectionPayload<T> & { cv: number }
  ): Promise<T> {
    const response = await api.post<T>(
      sectionEndpoints[section],
      data
    );

    return response.data;
  },

  async update<T extends CVSectionRecord>(
    section: SectionType,
    id: number,
    data: Partial<SectionPayload<T>>
  ): Promise<T> {
    const response = await api.patch<T>(
      `${sectionEndpoints[section]}${id}/`,
      data
    );

    return response.data;
  },

  async delete(
    section: SectionType,
    id: number
  ): Promise<void> {
    await api.delete(
      `${sectionEndpoints[section]}${id}/`
    );
  },
};
