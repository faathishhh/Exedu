import api from "../../../lib/axios";
import type { CVTemplate } from "../types/template.types";

export const templateService = {
  async getTemplates(): Promise<CVTemplate[]> {
    const response = await api.get<CVTemplate[]>("/templates/");
    return response.data;
  },

  async getTemplateById(id: number): Promise<CVTemplate> {
    const response = await api.get<CVTemplate>(`/templates/${id}/`);
    return response.data;
  },
};