import { useAuth } from '@/context/AuthContext';

export const usePermissions = () => {
  const { hasPermission } = useAuth();
  
  return {
    canView: (permission: string) => hasPermission(`${permission}.view`),
    canCreate: (permission: string) => hasPermission(`${permission}.create`),
    canUpdate: (permission: string) => hasPermission(`${permission}.update`),
    canDelete: (permission: string) => hasPermission(`${permission}.delete`),
    hasAnyPermission: (permissions: string[]) => 
      permissions.some(permission => hasPermission(permission))
  };
};