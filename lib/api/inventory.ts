import { API_ENDPOINTS } from "@/lib/constants/endpoint"
import { handleApiPaginationResponse, setQueryParam } from "./apiHelper"

export const inventoryService = {
  get: async (param: object, token: string) => {
      const query = setQueryParam(param);
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL + API_ENDPOINTS.INVENTORY.INDEX}?${query}`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    })
    return handleApiPaginationResponse(response)
  }
}