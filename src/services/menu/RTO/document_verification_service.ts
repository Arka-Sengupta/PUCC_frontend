import api from "../../../api/api";
import { BASE_URL } from "../../../api/base";

//This service was made different from common service because there has been no usertype, DOCUMENT_VERIFIER
//in local storage, so this service works same as common Service, it also serves the same API
//just the usertype is different
export const getPucCentersDetailsDoc = async ({
  page,
  size,
  status,
}: {
  page: number;
  size: number;
  status?: string;
}) => {
  try {
    const userType = "DOCUMENT_VERIFIER";

    const response = await api.get(
      `${BASE_URL}/puc-center/all-center-by-usertype`,
      {
        params: {
          userType,
          page,
          size,
          status,
          sortBy: "id",
          ascending: false,
        },
      }
    );

    return response.data;
  } catch (error: any) {
    console.error("API ERROR:", error);
    throw error?.response?.data || error.message;
  }
};