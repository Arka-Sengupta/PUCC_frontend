import api from "../../../api/api";
import { BASE_URL } from "../../../api/base";
export const verifyDocuments = async (
  centerId: number,
  payload: {
    documentsVerifiedBy: number;
    documentsVerifiedStatus: string;
    documentsVerificationRemark: string;
  }
  
) => {
  try {
    const response = await api.patch(
      `${BASE_URL}/puc-center/verify-documents/${centerId}`,
      payload
    );
    return response.data;
  } catch (error) {
    console.error("Error verifying documents:", error);
    throw error;
  }
};