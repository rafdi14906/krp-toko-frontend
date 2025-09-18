import { useAuth } from "@/context/AuthContext";
import { API_ENDPOINTS } from "../constants/endpoint";
import { handleApiResponse } from "./apiHelper";

interface LoginData {
  email: string;
  password: string;
}

interface LogoutData {
  access_token: string;
}

// Perbaiki tipe data sesuai response backend
export interface TokenData {
  access_token: string;
  token_type: string;
  expires_in: number;
}

export interface Permission {
  id: number;
  name: string;
}

export interface Role {
  id: number;
  name: string;
  permissions: Permission[];
}

export interface UserData {
  id: number;
  name: string;
  email: string;
  email_verified_at: string;
  created_at: string;
  updated_at: string;
  permissions: any[];
  roles: Role[];
}

export interface SubMenuItem {
  name: string;
  url: string;
  route: string;
}

export interface MenuItem {
  name: string;
  icon: string;
  url: string;
  route: string;
  sub_menus: SubMenuItem[];
}

export interface LoginResponse {
  token: TokenData;
  user: UserData;
  menus: MenuItem[];
}

export const authService = {
  login: async (data: LoginData): Promise<LoginResponse> => {
    const response = await fetch(process.env.NEXT_PUBLIC_API_URL + API_ENDPOINTS.LOGIN, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    const responseData = await response.json();

    if (!response.ok) {
      const errorMessage = responseData.message || 'Login failed';
      throw new Error(errorMessage);
    }

    // Pastikan respons sesuai dengan struktur yang diharapkan
    if (responseData.status !== "OK" || !responseData.data) {
      throw new Error('Invalid response structure');
    }

    return responseData.data;
  },
  logout: async (token: string) => {
    await fetch(process.env.NEXT_PUBLIC_API_URL + API_ENDPOINTS.LOGOUT, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
  },
  refresh: async (token: string) => {
    const response = await fetch(process.env.NEXT_PUBLIC_API_URL + API_ENDPOINTS.REFRESH_TOKEN, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
    });

    return handleApiResponse(response);
  }
};