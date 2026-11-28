export type UserRole = 'Customer' | 'Merchant' | 'Affiliate' | 'PlatformPartner' | 'SuperAdmin';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  fullName: string;
  email: string;
  password: string;
}

export interface AuthUser {
  userId: string;
  fullName: string;
  email: string;
  role: UserRole;
  accessToken: string;
}