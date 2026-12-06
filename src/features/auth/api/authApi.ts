import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

import { DUMMYJSON_URL } from '../../../shared/constants/config';
import type {
  AuthUser,
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  RegisterResponse,
} from '../types';

// DummyJSON auth API (RTK Query). Registration is simulated: /users/add does not persist users.
export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: fetchBaseQuery({ baseUrl: DUMMYJSON_URL }),
  endpoints: (builder) => ({
    login: builder.mutation<LoginResponse, LoginRequest>({
      query: (body) => ({ url: '/auth/login', method: 'POST', body }),
    }),
    register: builder.mutation<RegisterResponse, RegisterRequest>({
      query: (body) => ({ url: '/users/add', method: 'POST', body }),
    }),
    getMe: builder.query<AuthUser, string>({
      query: (token) => ({
        url: '/auth/me',
        headers: { Authorization: `Bearer ${token}` },
      }),
    }),
  }),
});

// Login and getMe are called from thunks (authSlice); only register is used as a hook.
export const { useRegisterMutation } = authApi;
