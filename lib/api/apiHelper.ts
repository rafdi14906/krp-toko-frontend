import { useAuth } from '@/context/AuthContext';
import { toastDanger, toastWarning } from '../sweetAlert';

export const getAuthHeaders = () => {
  const token = localStorage.getItem('token');

  if (!token) return {};

  try {
    const parsedToken = JSON.parse(token);
    return {
      'Authorization': `Bearer ${parsedToken.access_token}`,
      'Content-Type': 'application/json'
    };
  } catch (e) {
    console.error('Failed to parse token', e);
    return {};
  }
};

// Alternatif: Hook untuk mendapatkan headers
export const useAuthHeaders = () => {
  const { token } = useAuth();

  return {
    'Authorization': token ? `Bearer ${token.access_token}` : '',
    'Content-Type': 'application/json'
  };
};

export const setQueryParam = (param: object) => {
  const params = new URLSearchParams();
  
  Object.entries(param).forEach(([key, value]) => {
    if (Array.isArray(value)) {
      // Handle array: tambahkan bracket notation untuk setiap elemen
      value.forEach(v => params.append(`${key}[]`, String(v)));
    } else {
      // Handle single value
      params.append(key, String(value));
    }
  });

  return params;
}

export const handleApiResponse = async (response: Response) => {
  if (response.status === 204) {
    return;
  }

  const responseData = await response.json();

  if (!response.ok) {
    const errorMessage =
      responseData.message ||
      responseData.errors?.[0] ||
      'Failed to fetch data';
    if (response.status >= 400 && response.status < 500 && errorMessage !== 'Token Expired') {
      // alert(errorMessage);
      toastWarning({ title: errorMessage });
      // return;
      throw new Error(errorMessage);
    }

    if (errorMessage === 'Token Expired') {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      localStorage.removeItem('menus');
      window.location.reload();
    }
    toastDanger({ title: errorMessage });
    // return;
    throw new Error(errorMessage);
  }

  if (!responseData.data) {
    throw new Error('Invalid response structure');
  }

  return responseData.data;
}

export const handleApiPaginationResponse = async (response: Response) => {
  const responseData = await response.json();

  if (!response.ok) {
    const errorMessage =
      responseData.message ||
      responseData.errors?.[0] ||
      'Failed to fetch data';

    if (response.status >= 400 && response.status < 500 && errorMessage !== 'Token Expired') {
      // alert(errorMessage);
      toastWarning({ title: errorMessage });
      // return;
      throw new Error(errorMessage);
    }
    if (errorMessage === 'Token Expired') {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      localStorage.removeItem('menus');
     window.location.reload();
    }
    console.error('failed hit', response.url)
    toastDanger({ title: errorMessage });
    // return;
    throw new Error(errorMessage);
  }

  if (!responseData.data && !responseData.meta) {
    throw new Error('Invalid response structure');
  }

  return {
    data: responseData.data,
    meta: responseData.meta
  };
}