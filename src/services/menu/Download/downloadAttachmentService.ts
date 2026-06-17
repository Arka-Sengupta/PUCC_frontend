import api from "../../../api/api";
import { BASE_URL } from "../../../api/base";
export const downloadAttachment = async (id: number) => {
  try {
    const res = await api.get(
      `${BASE_URL}/puc-center/download-attachment/${id}`,
      {
        responseType: "blob",
      }
    );

    return res;
  } catch (error) {
    console.error("Error downloading attachment:", error);
    throw error;
  }
};