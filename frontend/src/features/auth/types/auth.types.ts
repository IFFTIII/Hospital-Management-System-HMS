export type AuthStatus =
  "loading" | "authenticated" | "unauthenticated" | "unavailable";

export interface AuthUser {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  is_active: boolean;
  is_staff: boolean;
  is_superuser: boolean;
  groups: string[];
  permissions: string[];
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface LoginResponse {
  user: AuthUser;
  csrfToken: string;
}

export interface CurrentUserResponse {
  user: AuthUser;
}

export interface LogoutResponse {
  detail: string;
}

export interface ChangePasswordCredentials {
  current_password: string;
  new_password: string;
  confirm_password: string;
}

export interface ChangePasswordResponse {
  detail: string;
}

export interface PatientSignupCredentials {
  first_name: string;
  last_name: string;
  email: string;
  password: string;
  confirm_password: string;
}

export interface PatientSignupResponse {
  detail: string;
}

export interface InitialSetupAvailabilityResponse {
  available: boolean;
}

export interface InitialSetupCredentials {
  first_name: string;
  last_name: string;
  email: string;
  bootstrap_secret: string;
  password: string;
  confirm_password: string;
}

export interface InitialSetupResponse {
  detail: string;
}

export interface ForgotPasswordCredentials {
  email: string;
}

export interface ForgotPasswordResponse {
  detail: string;
}

export interface ResetPasswordCredentials {
  uid: string;
  token: string;
  new_password: string;
  confirm_password: string;
}

export interface ResetPasswordResponse {
  detail: string;
}

export interface AuthContextValue {
  user: AuthUser | null;
  authStatus: AuthStatus;
  authError: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => Promise<void>;
  clearAuthentication: () => void;
  refreshUser: () => Promise<void>;
}
