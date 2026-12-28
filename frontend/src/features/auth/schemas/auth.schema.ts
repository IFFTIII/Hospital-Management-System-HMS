
import type {
  ChangePasswordCredentials,
  ForgotPasswordCredentials,
  InitialSetupCredentials,
  LoginCredentials,
  PatientSignupCredentials,
  ResetPasswordCredentials,
} from "../types/auth.types";

export type LoginValidationErrors = Partial<
  Record<keyof LoginCredentials, string>
>;

export type InitialSetupValidationErrors = Partial<
  Record<keyof InitialSetupCredentials, string>
>;

export type PatientSignupValidationErrors = Partial<
  Record<keyof PatientSignupCredentials, string>
>;

export type ChangePasswordValidationErrors = Partial<
  Record<keyof ChangePasswordCredentials, string>
>;

export type ForgotPasswordValidationErrors = Partial<
  Record<keyof ForgotPasswordCredentials, string>
>;

export type ResetPasswordValidationErrors = Partial<
  Record<keyof ResetPasswordCredentials, string>
>;

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateLoginCredentials(
  credentials: LoginCredentials,
): LoginValidationErrors {
  const errors: LoginValidationErrors = {};
  const email = credentials.email.trim();

  if (!email) {
    errors.email = "Email address is required.";
  } else if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
    errors.email = "Enter a valid email address.";
  }

  if (!credentials.password) {
    errors.password = "Password is required.";
  }

  return errors;
}

export function validateInitialSetupCredentials(
  credentials: InitialSetupCredentials,
): InitialSetupValidationErrors {
  const errors: InitialSetupValidationErrors = {};
  const firstName = credentials.first_name.trim();
  const lastName = credentials.last_name.trim();
  const email = credentials.email.trim();

  if (!firstName) {
    errors.first_name = "First name is required.";
  } else if (firstName.length > 150) {
    errors.first_name = "First name cannot exceed 150 characters.";
  }

  if (!lastName) {
    errors.last_name = "Last name is required.";
  } else if (lastName.length > 150) {
    errors.last_name = "Last name cannot exceed 150 characters.";
  }

  if (!email) {
    errors.email = "Email address is required.";
  } else if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
    errors.email = "Enter a valid email address.";
  }

  if (!credentials.bootstrap_secret) {
    errors.bootstrap_secret = "Bootstrap secret is required.";
  }

  if (!credentials.password) {
    errors.password = "Password is required.";
  }

  if (!credentials.confirm_password) {
    errors.confirm_password = "Please confirm your password.";
  } else if (credentials.password !== credentials.confirm_password) {
    errors.confirm_password = "Passwords do not match.";
  }

  return errors;
}

export function validatePatientSignupCredentials(
  credentials: PatientSignupCredentials,
): PatientSignupValidationErrors {
  const errors: PatientSignupValidationErrors = {};
  const firstName = credentials.first_name.trim();
  const lastName = credentials.last_name.trim();
  const email = credentials.email.trim();

  if (!firstName) {
    errors.first_name = "First name is required.";
  } else if (firstName.length > 150) {
    errors.first_name = "First name cannot exceed 150 characters.";
  }

  if (!lastName) {
    errors.last_name = "Last name is required.";
  } else if (lastName.length > 150) {
    errors.last_name = "Last name cannot exceed 150 characters.";
  }

  if (!email) {
    errors.email = "Email address is required.";
  } else if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
    errors.email = "Enter a valid email address.";
  }

  if (!credentials.password) {
    errors.password = "Password is required.";
  }

  if (!credentials.confirm_password) {
    errors.confirm_password = "Please confirm your password.";
  } else if (credentials.password !== credentials.confirm_password) {
    errors.confirm_password = "Passwords do not match.";
  }

  return errors;
}

export function validateChangePasswordCredentials(
  credentials: ChangePasswordCredentials,
): ChangePasswordValidationErrors {
  const errors: ChangePasswordValidationErrors = {};

  if (!credentials.current_password) {
    errors.current_password = "Current password is required.";
  }

  if (!credentials.new_password) {
    errors.new_password = "New password is required.";
  }

  if (!credentials.confirm_password) {
    errors.confirm_password = "Please confirm your new password.";
  } else if (credentials.new_password !== credentials.confirm_password) {
    errors.confirm_password = "Passwords do not match.";
  }

  return errors;
}

export function validateForgotPasswordCredentials(
  credentials: ForgotPasswordCredentials,
): ForgotPasswordValidationErrors {
  const errors: ForgotPasswordValidationErrors = {};
  const email = credentials.email.trim();

  if (!email) {
    errors.email = "Email address is required.";
  } else if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
    errors.email = "Enter a valid email address.";
  }

  return errors;
}

export function validateResetPasswordCredentials(
  credentials: ResetPasswordCredentials,
): ResetPasswordValidationErrors {
  const errors: ResetPasswordValidationErrors = {};

  if (!credentials.uid.trim()) {
    errors.uid = "The password-reset link is invalid.";
  }

  if (!credentials.token.trim()) {
    errors.token = "The password-reset link is invalid or incomplete.";
  }

  if (!credentials.new_password) {
    errors.new_password = "New password is required.";
  }

  if (!credentials.confirm_password) {
    errors.confirm_password = "Please confirm your new password.";
  } else if (
    credentials.new_password !== credentials.confirm_password
  ) {
    errors.confirm_password = "Passwords do not match.";
  }

  return errors;
}
