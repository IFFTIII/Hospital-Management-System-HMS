
import { apiRequest } from "@/lib/api/api-client";

import type {
  CurrentUserResponse,
  InitialSetupAvailabilityResponse,
  InitialSetupCredentials,
  InitialSetupResponse,
  LoginCredentials,
  LoginResponse,
  LogoutResponse,
  PatientSignupCredentials,
  PatientSignupResponse,
} from "../types/auth.types";

export class AuthService {
  private static readonly BASE_PATH = "/auth";

  static async login(
    credentials: LoginCredentials,
  ): Promise<LoginResponse> {
    return apiRequest<LoginResponse>(
      `${this.BASE_PATH}/login/`,
      {
        method: "POST",
        body: JSON.stringify(credentials),
      },
    );
  }

  static async signup(
    credentials: PatientSignupCredentials,
  ): Promise<PatientSignupResponse> {
    return apiRequest<PatientSignupResponse>(
      `${this.BASE_PATH}/signup/`,
      {
        method: "POST",
        body: JSON.stringify(credentials),
      },
    );
  }

  static async getCurrentUser(): Promise<CurrentUserResponse> {
    return apiRequest<CurrentUserResponse>(
      `${this.BASE_PATH}/me/`,
      {
        method: "GET",
      },
    );
  }

  static async logout(): Promise<LogoutResponse> {
    return apiRequest<LogoutResponse>(
      `${this.BASE_PATH}/logout/`,
      {
        method: "POST",
      },
    );
  }

  static async getInitialSetupAvailability(): Promise<InitialSetupAvailabilityResponse> {
    return apiRequest<InitialSetupAvailabilityResponse>(
      `${this.BASE_PATH}/initial-setup/`,
      {
        method: "GET",
      },
    );
  }

  static async createInitialAdministrator(
    credentials: InitialSetupCredentials,
  ): Promise<InitialSetupResponse> {
    return apiRequest<InitialSetupResponse>(
      `${this.BASE_PATH}/initial-setup/`,
      {
        method: "POST",
        body: JSON.stringify(credentials),
      },
    );
  }
}
