import axios from "axios";
import { BASE_URL } from "../../../api/base";
export const payPuc = async (vehicleNo: string,id:number) => {
  try {
    const token = sessionStorage.getItem("token");
    const payload = {
      paymentStatus: "SUCCESS",
      amount: 118,
      paymentMode: "CASH",
    };
    const response = await axios.put(
      `${BASE_URL}/certificate/${vehicleNo}/payment/${id}`,
      payload,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );
    return response.data;
  } catch (error) {
    console.error("Payment API error:", error);
    throw error;
  }
};