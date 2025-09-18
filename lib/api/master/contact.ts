import { API_ENDPOINTS } from "@/lib/constants/endpoint"
import { handleApiPaginationResponse, handleApiResponse, setQueryParam } from "../apiHelper"

export const contactService = {
  get: async (param: object, token: string) => {
    const query = setQueryParam(param);
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL + API_ENDPOINTS.MASTER.CONTACT.INDEX}?${query}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    })
    return handleApiPaginationResponse(response)
  },
  store: async (data: any, token: string) => {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL + API_ENDPOINTS.MASTER.CONTACT.STORE}`, {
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
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL + API_ENDPOINTS.MASTER.CONTACT.SHOW(id)}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    })
    return handleApiResponse(response)
  },
  update: async (id: number | string, data: any, token: string) => {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL + API_ENDPOINTS.MASTER.CONTACT.UPDATE(id)}`, {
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
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL + API_ENDPOINTS.MASTER.CONTACT.DELETE(id)}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    })
    return handleApiResponse(response)
  },
  getSuppliers: async (token: string) => {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL + API_ENDPOINTS.MASTER.CONTACT.INDEX}`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    })
    return handleApiResponse(response)
  }
}