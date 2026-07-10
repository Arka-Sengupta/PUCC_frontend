import api from "../../../api/api";
import { BASE_URL } from "../../../api/base";

// this service was       made different   from   common   service because there has been no usertype, document_verifier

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