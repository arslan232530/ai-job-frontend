import { updateUserDetails } from '@/app/services/users-services';
import { useMutation } from '@tanstack/react-query';

export const useUpdateUserDetails = () => {
  return useMutation({
    mutationFn: async ({
      resume,
      firstName,
      lastName,
      documentId,
      token,
    }: any) => {
      const response = await updateUserDetails({
        resume,
        firstName,
        lastName,
        documentId,
        token,
      });
      return response.data;
    },
  });
};