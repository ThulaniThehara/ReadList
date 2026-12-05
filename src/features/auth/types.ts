// Shared auth types, kept separate so the slice and the API do not import each other.
export interface AuthUser {
  id: number;
  username: string;
  firstName: string;
  lastName: string;
  email?: string;
  image?: string;
}

export type AuthStatus = 'loading' | 'authenticated' | 'unauthenticated';

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse extends AuthUser {
  accessToken: string;
  refreshToken: string;
}

export interface RegisterRequest {
  firstName: string;
  lastName: string;
  username: string;
  password: string;
}

export interface RegisterResponse {
  id: number;
  firstName: string;
  lastName: string;
  username: string;
}
