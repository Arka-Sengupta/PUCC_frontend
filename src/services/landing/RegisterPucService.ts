// src/services/RegisterPucService.ts

import axios from "axios";
import { BASE_URL } from "../../api/base";


export interface RegisterPucPayload {
  sateCode: string;
  rtoCode: string;
  centerName: string;
  mobileNo: string;
  emailId: string;
  authorisedPersonName: string;
  machineType: string;
  address1: string;
  address2: string;
  password: string;
  pincode: string;
  username: string;
  registrationAmount: number;
}

export const postPucCenterCreate = async (
  data: RegisterPucPayload
) => {
  try {
    const response = await axios.post(
      `${BASE_URL}/puc-center/registration`,
      data,
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    return response.data;
  } catch (error: unknown) {
    console.error(
      "PUC Registration API Error:",
      error
    );

    // throw error?.response?.data || error.message;
  }
};