import api from "../../../api/api";
import { BASE_URL } from "../../../api/base";
export const approvePcb = async (
  centerId: number,
  payload: {
    pcbApprovedStatus: string;
    pcbVerifyBy: number;
    pcbVerificationRemark: string;
  }
  
) => {
  try {
    const response = await api.put(
      `${BASE_URL}/puc-center/${centerId}/pcb-verification`,
      payload
    );
    return response.data;
  } catch (error) {
    console.error("Error verifying documents:", error);
    throw error;
  }
};