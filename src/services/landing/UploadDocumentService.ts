import axios from "axios";
import { BASE_URL } from "../../api/base";
export const uploadDocuments = async (
  centerID: string,
  formData: FormData
) => {
  return axios.post(
    `${BASE_URL}/puc-center/documents-upload/${centerID}`,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );
};