import type { Role } from '@constants/index';
import { ROLES } from '@constants/index';


export const hasRole = (userRole: Role | null | undefined, requiredRoles: Role[]) => {
  if (!userRole) return false;
  
  // SuperAdmin has access to everything
  if (userRole === ROLES.SUPER_ADMIN) return true;
  
  return requiredRoles.includes(userRole);
};

export const canManageUsers = (role: Role) => {
  return role === ROLES.SUPER_ADMIN || role === ROLES.ADMIN;
};

export const canManageSystem = (role: Role) => {
  return role === ROLES.SUPER_ADMIN;
};
