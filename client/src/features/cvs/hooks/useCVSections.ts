
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { cvSectionService } from "../services/cv-section.service";
import type {
  CVSectionRecord,
  SectionPayload,
  SectionType,
} from "../types/cv-section.types";

export function useCVSections<T extends CVSectionRecord>(
  section: SectionType,
  cvId: number,
) {
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ["cv-sections", section],
    queryFn: () => cvSectionService.getAll<T>(section),
    select: (items) => items.filter((item) => item.cv === cvId),
  });

  const refreshSections = async () => {
    await queryClient.invalidateQueries({
      queryKey: ["cv-sections", section],
    });
  };

  const createMutation = useMutation({
    mutationFn: (data: SectionPayload<T>) =>
      cvSectionService.create<T>(section, {
        ...data,
        cv: cvId,
      }),
    onSuccess: refreshSections,
  });

  const updateMutation = useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: number;
      data: Partial<SectionPayload<T>>;
    }) => cvSectionService.update<T>(section, id, data),
    onSuccess: refreshSections,
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => cvSectionService.delete(section, id),
    onSuccess: refreshSections,
  });

  return {
    sections: query.data ?? [],
    isLoading: query.isLoading,
    error: query.error,
    createSection: createMutation.mutateAsync,
    updateSection: updateMutation.mutateAsync,
    deleteSection: deleteMutation.mutateAsync,
    isCreating: createMutation.isPending,
    isUpdating: updateMutation.isPending,
    isDeleting: deleteMutation.isPending,
  };
}
