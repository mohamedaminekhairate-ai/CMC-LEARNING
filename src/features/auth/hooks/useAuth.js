import { useSelector } from 'react-redux';

export const useAuth = () => {
  const { user, isAuthenticated, isLoading } = useSelector((state) => state.auth);
  
  return {
    user,
    isAuthenticated,
    isLoading,
    isAdmin: user?.role === 'Admin',
    isTeacher: user?.role === 'Formateur',
    isStudent: user?.role === 'Stagiaire',
  };
};
