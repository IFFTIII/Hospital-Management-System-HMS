
import type {
  InitialSetupCredentials,
  LoginCredentials,
  PatientSignupCredentials,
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

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateLoginCredentials(
  credentials: LoginCredentials,
): LoginValidationErrors {
  const errors: LoginValidationErrors = {};

  const email = credentials.email.trim();

  if (!email) {
    errors.email = "Email address is required.";
  } else if (!EMAIL_PATTERN.test(email)) {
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
  } else if (email.length > 254) {
    errors.email = "Email address cannot exceed 254 characters.";
  } else if (!EMAIL_PATTERN.test(email)) {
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
  } else if (
    credentials.password !== credentials.confirm_password
  ) {
    errors.confirm_password = "The passwords do not match.";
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
  } else if (email.length > 254) {
    errors.email = "Email address cannot exceed 254 characters.";
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = "Enter a valid email address.";
  }

  if (!credentials.password) {
    errors.password = "Password is required.";
  }

  if (!credentials.confirm_password) {
    errors.confirm_password = "Please confirm your password.";
  } else if (
    credentials.password !== credentials.confirm_password
  ) {
    errors.confirm_password = "The passwords do not match.";
  }

  return errors;
}
