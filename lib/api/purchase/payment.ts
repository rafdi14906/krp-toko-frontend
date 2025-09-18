import { handleApiResponse } from "../apiHelper";
import { API_ENDPOINTS } from "@/lib/constants/endpoint";
import { PaymentForm } from "@/types/purcase/payment";

export const paymentService = {
  store: async (data: PaymentForm, token: string) => {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL + API_ENDPOINTS.PURCHASE.PAYMENT.STORE}`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data)
    })
    return handleApiResponse(response)
  }
}