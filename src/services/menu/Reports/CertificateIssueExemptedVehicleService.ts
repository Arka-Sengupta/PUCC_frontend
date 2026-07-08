export const fetchVehicleDetails = async (regnNo: string): Promise<any> => {

  await new Promise((resolve) => setTimeout(resolve, 500));


  if (!regnNo || regnNo.length < 5) {
    return null;
  }

  // Mock data response
  return {
    stateName: "Maharashtra",
    regnNo: regnNo.toUpperCase(),
    ownerName: "ABCD",
    vchCatg: "Two Wheeler",
    makerDescr: "Honda Motorcycle",
    makerModelDesc: "Activa 6G",
    normsDesc: "BHARAT STAGE VI",
    otpExempted: false,
    vehicleAgeExempted: false,
    orderNo: "",
    orderDate: ""
  };
};

export const saveExemption = async (payload: any) => {
  console.log("Saving Exemption:", payload);
  return true;
};
