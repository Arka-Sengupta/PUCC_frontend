export const fetchMachineCalibrationOEMDetails = async (applicationId: string): Promise<any> => {
  await new Promise((resolve) => setTimeout(resolve, 500));
  if (!applicationId) return null;
  
  return {
    applicationId,
    stateCode: "MH",
    rtoCode: "MH01",
    puccCentreCode: "MH01003",
    opDate: "2023-03-10",
    pcbVerifiedBy: "Admin PCB",
    pcbVerificationRemark: "OEM Calibration Approved",
    rtoVerificationStatus: "VERIFIED",
    rtoVerifiedBy: "RTO Officer",
    rtoVerificationRemark: "Valid OEM."
  };
};

export const saveMachineCalibrationOEM = async (payload: any): Promise<boolean> => {
  await new Promise((resolve) => setTimeout(resolve, 500));
  console.log("Saving Machine Calibration OEM:", payload);
  return true;
};
