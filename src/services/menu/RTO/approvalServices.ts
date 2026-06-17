import api from "../../../api/api";
import { BASE_URL } from "../../../api/base";
export const approveUsers = async (
  centerId: number,
  payload: {
    approveStatus: string;
    approvedRemark: string;
    approvedBy: number;
  }
  
) => {
  try {
    const response = await api.put(
      `${BASE_URL}/puc-center/${centerId}/approval`,
      payload
    );
    return response.data;
  } catch (error) {
    console.error("Error verifying documents:", error);
    throw error;
  }
};