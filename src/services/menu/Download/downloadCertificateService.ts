import api from "../../../api/api";
import { BASE_URL } from "../../../api/base";
export const downloadCenterCertificate = async (centerCode: string) => {
  console.log("Certificate Download Initiated!");
  try {
    const res = await api.get(
      `${BASE_URL}/puc-center/download-center-certificate/${centerCode}`,
      {
        responseType: "blob", 
      }
    );

    return res; 
  } catch (error) {
    console.error("Error downloading certificate:", error);
    throw error;
  }
};
export const downloadCenterCertificateDetails = () =>{
  return[
    {centerName:"ABC Center"}
  ]
};