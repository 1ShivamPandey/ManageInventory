import { useMutation, useQuery } from '@tanstack/react-query';
import { authAPI } from '@api/auth.api';
import { LoginInput, RegisterInput, ChangePasswordInput } from '@schemas/index';
import { QUERY_KEYS } from '@constants/index';
import { useAuthStore } from '@store/auth.store';

export const useLogin = () => {
  const { login } = useAuthStore();
  return useMutation({
    mutationFn: (data: LoginInput) => authAPI.login(data),
    onSuccess: (data) => {
      if (data.data) {
        login(data.data.user, data.data.accessToken, data.data.refreshToken);
      }
    },
  });
};

export const useRegister = () => {
  return useMutation({
    mutationFn: (data: RegisterInput) => authAPI.register(data),
  });
};

export const useLogout = () => {
  const { logout } = useAuthStore();
  return useMutation({
    mutationFn: () => authAPI.logout(),
    onSuccess: () => {
      logout();
    },
  });
};

export const useChangePassword = () => {
  return useMutation({
    mutationFn: (data: ChangePasswordInput) => authAPI.changePassword(data),
  });
};

export const useForgotPassword = () => {
  return useMutation({
    mutationFn: (email: string) => authAPI.forgotPassword(email),
  });
};

export const useCurrentUser = () => {
  return useQuery({
    queryKey: [QUERY_KEYS.CURRENT_USER],
    queryFn: () => authAPI.currentUser(),
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
};
