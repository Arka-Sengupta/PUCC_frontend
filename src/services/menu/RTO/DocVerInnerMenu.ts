import api from "../../../api/api";
import { BASE_URL } from "../../../api/base";


export const getDocumentsByCenterId = async (centerId: string) => {
  try {
    const response = await api.get(
      `${BASE_URL}/puc-center/${centerId}/documents`
    );

    return response.data;
  } catch (error) {
    console.error("Error fetching documents:", error);
    throw error;
  }
};