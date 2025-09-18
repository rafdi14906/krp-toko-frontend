import { API_ENDPOINTS } from "@/lib/constants/endpoint"
import { handleApiPaginationResponse, handleApiResponse, setQueryParam } from "../apiHelper"
import { StoreItemReq } from "@/types/master/item";

export const itemService = {
  get: async (param: object, token: string) => {
    const query = setQueryParam(param);
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL + API_ENDPOINTS.MASTER.ITEM.INDEX}?${query}`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    })
    return handleApiPaginationResponse(response)
  },
  getItems: async (token: string) => {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL + API_ENDPOINTS.MASTER.ITEM.INDEX}?has_price=true`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    })
    return handleApiResponse(response)
  },
  store: async (data: StoreItemReq, token: string) => {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL + API_ENDPOINTS.MASTER.ITEM.STORE}`, {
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
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL + API_ENDPOINTS.MASTER.ITEM.SHOW(id)}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    })
    return handleApiResponse(response)
  },
  update: async (id: number | string, data: StoreItemReq, token: string) => {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL + API_ENDPOINTS.MASTER.ITEM.UPDATE(id)}`, {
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
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL + API_ENDPOINTS.MASTER.ITEM.DELETE(id)}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    })
    return handleApiResponse(response)
  },
}