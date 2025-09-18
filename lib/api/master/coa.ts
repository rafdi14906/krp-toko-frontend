import { API_ENDPOINTS } from "@/lib/constants/endpoint"
import { handleApiResponse } from "../apiHelper"

export const coaService = {
  getPurchasePaymentCoA: async (token: string) => {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL + API_ENDPOINTS.MASTER.COA.INDEX}?is_purchase_payment_account=true`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    })
    return handleApiResponse(response)
  }
}