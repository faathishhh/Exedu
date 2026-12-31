
import api from "../../../lib/axios";
import type { PublicCV } from "../types/public-cv.types";

export const publicCVService = {
  getPublicCV: async (slug: string): Promise<PublicCV> => {
    const response = await api.get<PublicCV>(
      `/cvs/public/${slug}/`
    );

    return response.data;
  },
};
