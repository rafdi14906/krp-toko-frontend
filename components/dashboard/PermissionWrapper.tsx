'use client';

import { ReactNode } from 'react';
import { usePermissions } from '@/hooks/usePermissions';

interface PermissionWrapperProps {
  children: ReactNode;
  permission: string;
  action: 'view' | 'create' | 'update' | 'delete' | 'any';
  permissionsList?: string[]; // For 'any' action
}

export const PermissionWrapper = ({
  children,
  permission,
  action,
  permissionsList = []
}: PermissionWrapperProps) => {
  const { 
    canView, 
    canCreate, 
    canUpdate, 
    canDelete,
    hasAnyPermission
  } = usePermissions();

  const getPermissionCheck = () => {
    switch (action) {
      case 'view': return canView(permission);
      case 'create': return canCreate(permission);
      case 'update': return canUpdate(permission);
      case 'delete': return canDelete(permission);
      case 'any': return hasAnyPermission(permissionsList);
      default: return false;
    }
  };

  return getPermissionCheck() ? <>{children}</> : null;
};