export const APP_NAME = 'Logic Panda';

export const ROLES = {
  SUPER_ADMIN: 'SuperAdmin',
  ADMIN: 'Admin',
  USER: 'User',
} as const;

export type Role = typeof ROLES[keyof typeof ROLES];

export const ROUTES = {
  LOGIN: '/login',
  REGISTER: '/register',
  DASHBOARD: '/dashboard',
  HOME: '/',
  UNAUTHORIZED: '/unauthorized',
  ADMIN_PANEL: '/admin-panel',
  SUPER_ADMIN: '/super-admin',
  SUPER_ADMIN_CLIENTS: '/super-admin/registration',
  SUPER_ADMIN_FORMS: '/super-admin/form',
  SUPER_ADMIN_REGISTRATION_FORM: '/super-admin/form/registration',
  SUPER_ADMIN_TEAM_FORM: '/super-admin/form/team',
  APPS: '/apps',
  TEAM: '/team',
  TRAINING: '/training',
};




export const AUTH_MESSAGES = {
  LOGIN_SUCCESS: 'Successfully logged in!',
  REGISTER_SUCCESS: 'Account created successfully!',
  LOGOUT_SUCCESS: 'Logged out successfully!',
  GENERIC_ERROR: 'Something went wrong. Please try again.',
};


