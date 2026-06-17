import api from "../../../api/api";
import { BASE_URL } from "../../../api/base";
export const approveSite = async (
  centerId: number,
  payload: {
    siteApprovedStatus: string;
    siteVerifiedBy: number;
    siteVerificationRemark: string;
  }
  
) => {
  try {
    const response = await api.put(
      `${BASE_URL}/puc-center/${centerId}/site-verification`,
      payload
    );
    return response.data;
  } catch (error) {
    console.error("Error verifying documents:", error);
    throw error;
  }
};