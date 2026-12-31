import api from "../../../lib/axios";
import type { CV, CreateCVData } from "../types/cv.types";

export const cvService = {
  async getCVs(): Promise<CV[]> {
    const response = await api.get<CV[]>("/cvs/");
    return response.data;
  },

  async getCVById(id: number): Promise<CV> {
    const response = await api.get<CV>(`/cvs/${id}/`);
    return response.data;
  },

  async createCV(data: CreateCVData): Promise<CV> {
    const response = await api.post<CV>("/cvs/", data);
    return response.data;
  },

  async updateCV(
    id: number,
    data: Partial<CreateCVData>
  ): Promise<CV> {
    const response = await api.patch<CV>(`/cvs/${id}/`, data);
    return response.data;
  },

  async deleteCV(id: number): Promise<void> {
    await api.delete(`/cvs/${id}/`);
  },
};