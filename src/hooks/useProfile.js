import { useAuthStore } from '../store/authStore';

export function useProfile() {
  const { profile, user, loading, updateTheme } = useAuthStore();
  
  return {
    profile,
    user,
    loading,
    updateTheme
  };
}
