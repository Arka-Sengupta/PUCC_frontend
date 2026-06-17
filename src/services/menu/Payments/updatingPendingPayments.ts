import api from "../../../api/api";
import { BASE_URL } from "../../../api/base";
export interface PaymentPayload {
  payment1Status: string;
  amount1: number;
  paymentMode1: string;
}

export const updatePaymentStatus = async (
  centerID: string,
  payload: PaymentPayload
) => {
  try {
    const response = await api.put(
      `${BASE_URL}/puc-center/${centerID}/payments`,
      payload,
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    return response.data;
  } catch (error: any) {
    console.error("Payment Update Error:", error);

    throw error?.response?.data || error.message;
  }
};