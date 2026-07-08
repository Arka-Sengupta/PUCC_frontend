export const fetchMachineCalibrationDetails = async (applicationId: string): Promise<any> => {
  await new Promise((resolve) => setTimeout(resolve, 500));
  if (!applicationId) return null;
  
  return {
    applicationId,
    stateCode: "MH",
    rtoCode: "MH01",
    puccCentreCode: "MH01002",
    opDate: "2023-02-20",
    pcbVerifiedBy: "Admin PCB",
    pcbVerificationRemark: "Calibration Approved",
    rtoVerificationStatus: "VERIFIED",
    rtoVerifiedBy: "RTO Officer",
    rtoVerificationRemark: "Valid."
  };
};

export const saveMachineCalibration = async (payload: any): Promise<boolean> => {
  await new Promise((resolve) => setTimeout(resolve, 500));
  console.log("Saving Machine Calibration:", payload);
  return true;
};
