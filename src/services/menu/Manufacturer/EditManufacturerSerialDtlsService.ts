export interface ManufacturerSerialEdit {
  id: string;
  machineModelCode: string;
  machineSerialNo: string;
}

export const fetchSerialsForEdit = async (machineType: string, companyName: string): Promise<ManufacturerSerialEdit[]> => {
  await new Promise((resolve) => setTimeout(resolve, 500));
  
  if (!machineType || !companyName) return [];
  
  return [
    {
      id: "SER-100",
      machineModelCode: "ALPH-1",
      machineSerialNo: "SN-9901-AX"
    },
    {
      id: "SER-101",
      machineModelCode: "BET-X",
      machineSerialNo: "SN-4433-BY"
    }
  ];
};

export const updateManufacturerSerial = async (id: string, serialNo: string): Promise<boolean> => {
  await new Promise((resolve) => setTimeout(resolve, 500));
  console.log(`Updating serial ${id} with Serial No: ${serialNo}`);
  return true;
};
