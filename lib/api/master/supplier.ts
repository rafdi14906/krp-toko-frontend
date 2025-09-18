import { handleApiResponse, setQueryParam } from "../apiHelper";
import { API_ENDPOINTS } from "@/lib/constants/endpoint";

export const supplierService = {
  getHasOutstandingPO: async (param: object, token: string) => {
    const query = setQueryParam(param);
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL + API_ENDPOINTS.MASTER.CONTACT.INDEX}?${query}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    })
    return handleApiResponse(response)
  }
}