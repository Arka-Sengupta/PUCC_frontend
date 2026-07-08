export const fetchMachineAmcDetails = async (applicationId: string): Promise<any> => {
  await new Promise((resolve) => setTimeout(resolve, 500));
  if (!applicationId) return null;
  
  return {
    applicationId,
    stateCode: "MH",
    rtoCode: "MH01",
    puccCentreCode: "MH01001",
    opDate: "2023-01-15",
    pcbVerifiedBy: "Admin PCB",
    pcbVerificationRemark: "Approved by PCB",
    rtoVerificationStatus: "VERIFIED",
    rtoVerifiedBy: "RTO Officer",
    rtoVerificationRemark: "All documents clear."
  };
};

export const saveMachineAmc = async (payload: any): Promise<boolean> => {
  await new Promise((resolve) => setTimeout(resolve, 500));
  console.log("Saving Machine AMC (OEM):", payload);
  return true;
};
