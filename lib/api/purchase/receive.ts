import { ReceiveForm } from "@/types/purcase/receive";
import { handleApiResponse } from "../apiHelper";
import { API_ENDPOINTS } from "@/lib/constants/endpoint";

export const receiveService = {
  store: async (data: ReceiveForm, token: string) => {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL + API_ENDPOINTS.PURCHASE.RECEIVE.STORE}`, {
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