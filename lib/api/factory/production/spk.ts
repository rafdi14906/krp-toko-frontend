import { API_ENDPOINTS } from "@/lib/constants/endpoint";
import { SPKCardList } from "@/types/factory/production/spk";
import { handleApiPaginationResponse, handleApiResponse } from "../../apiHelper";

export const spkService = {
  getCardList: async (query: SPKCardList, token: string) => {
    const params = new URLSearchParams(
      Object.entries(query).reduce((acc, [key, value]) => {
        acc[key] = String(value)
        return acc;
      }, {} as Record<string, string>)
    ).toString()
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL + API_ENDPOINTS.WORK_ORDER.INDEX}?${params}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    })

    return handleApiPaginationResponse(response);
  }
}