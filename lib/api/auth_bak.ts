import { API_ENDPOINTS } from "../constants/endpoint";

interface LoginData {
  email: string;
  password: string;
}

// Perbaiki tipe data sesuai response backend
export interface TokenData {
  access_token: string;
  token_type: string;
  expires_in: number;
}

export interface UserData {
  id: number;
  name: string;
  email: string;
  email_verified_at: string;
  created_at: string;
  updated_at: string;
  permissions: any[];
  roles: {
    id: number;
    name: string;
    guard_name: string;
    created_at: string;
    updated_at: string;
    pivot: {
      model_type: string;
      model_id: number;
      role_id: number;
    };
  }[];
}

export interface MenuItem {
  name: string;
  icon: string;
  route: string;
  sub_menus: {
    name: string;
    route: string;
  }[];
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
};