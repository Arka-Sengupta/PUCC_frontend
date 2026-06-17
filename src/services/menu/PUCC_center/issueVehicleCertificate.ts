import api from "../../../api/api";
import { BASE_URL } from "../../../api/base";
export const issueVehicleCertificate = async (
  payload: {
    username: string;
    vehicleNumber: string;
    mobileNumber: string;
    category: string;
    norms: string;
    manufacturingYear: number;
    make: string;
    model: string;
    registrationDate: string;
    fuel: string;
    manufacturingMonth: string;
    validFrom: string;
    validTo: string;
    centerId: string;
    pucCenterCode: string;
  },
  id: number
) => {
  try {
    const response = await api.post(`${BASE_URL}/certificate/issue/${id}`, payload);
    return response.data;
  } catch (error) {
    console.error("Error", error);
    throw error;
  }
};


export const downloadPucCertificate = async (vehicleNo: string, id: number) => {
  try {
    const response = await api.get(
      `${BASE_URL}/certificate/${vehicleNo}/download-puc-certificate/${id}`,
      {
        responseType: "blob",
      }
    );
    return response;
  } catch (error) {
    console.error("Error downloading certificate:", error);
    throw error;
  }
};