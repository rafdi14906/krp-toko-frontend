import { handleApiResponse } from "../apiHelper";
import { API_ENDPOINTS } from "@/lib/constants/endpoint";
import { OrderItemForm } from "@/types/purcase/order-item";

export const orderItemService = {
  store: async (purchaseOrderId: string|number, data: OrderItemForm, token: string) => {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL + API_ENDPOINTS.PURCHASE.ORDER.ITEM.STORE(purchaseOrderId)}`, {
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