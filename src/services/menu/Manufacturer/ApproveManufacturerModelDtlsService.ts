export interface ManufacturerModelApproval {
  id: string;
  machineType: string;
  companyName: string;
  modelName: string;
  status: string;
  requestDate: string;
}

export const fetchPendingModelApprovals = async (machineType: string, companyName: string): Promise<ManufacturerModelApproval[]> => {
  await new Promise((resolve) => setTimeout(resolve, 500));
  
  if (!machineType || !companyName) return [];
  
  return [
    {
      id: "MOD-001",
      machineType,
      companyName,
      modelName: "Alpha Series 1",
      status: "PENDING",
      requestDate: "2023-01-20"
    },
    {
      id: "MOD-002",
      machineType,
      companyName,
      modelName: "Beta Series X",
      status: "PENDING",
      requestDate: "2023-02-15"
    }
  ];
};

export const approveManufacturerModel = async (id: string, remark: string): Promise<boolean> => {
  await new Promise((resolve) => setTimeout(resolve, 500));
  console.log(`Approving model ${id} with remark: ${remark}`);
  return true;
};

export const rejectManufacturerModel = async (id: string, remark: string): Promise<boolean> => {
  await new Promise((resolve) => setTimeout(resolve, 500));
  console.log(`Rejecting model ${id} with remark: ${remark}`);
  return true;
};
