import { OrderStore } from "@/types/purcase/order";
import { handleApiPaginationResponse, handleApiResponse, setQueryParam } from "../apiHelper";
import { API_ENDPOINTS } from "@/lib/constants/endpoint";

export const orderService = {
  get: async (param: object, token: string) => {
    const query = setQueryParam(param);
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL + API_ENDPOINTS.PURCHASE.ORDER.INDEX}?${query}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    })
    return handleApiPaginationResponse(response)
  },
  store: async (data: OrderStore, token: string) => {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL + API_ENDPOINTS.PURCHASE.ORDER.STORE}`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data)
    })
    return handleApiResponse(response)
  },
  show: async (id: string | number, token: string) => {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL + API_ENDPOINTS.PURCHASE.ORDER.SHOW(id)}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    })
    return handleApiResponse(response)
  },
  update: async (id: number | string, data: OrderStore, token: string) => {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL + API_ENDPOINTS.PURCHASE.ORDER.UPDATE(id)}`, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data)
    })
    return handleApiResponse(response)
  },
  delete: async (id: number | string, token: string) => {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL + API_ENDPOINTS.PURCHASE.ORDER.DELETE(id)}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    })
    return handleApiResponse(response)
  }
}