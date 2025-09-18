import { API_ENDPOINTS } from "@/lib/constants/endpoint"
import { handleApiResponse } from "../../apiHelper"

export const dashboardPurchaseOrderService = {
  summary: async (token: string) => {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL + API_ENDPOINTS.DASHBOARD.PURCHASE.ORDER.SUMMARY}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    })
    return handleApiResponse(response)
  }
}