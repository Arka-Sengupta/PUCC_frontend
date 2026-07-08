export interface ManufacturerModelEdit {
  id: string;
  machineModelCode: string;
  modelName: string;
  productionStopRemark: string;
}

export const fetchModelsForEdit = async (machineType: string, companyName: string): Promise<ManufacturerModelEdit[]> => {
  await new Promise((resolve) => setTimeout(resolve, 500));
  
  if (!machineType || !companyName) return [];
  
  return [
    {
      id: "MOD-001",
      machineModelCode: "ALPH-1",
      modelName: "Alpha Series 1",
      productionStopRemark: ""
    },
    {
      id: "MOD-002",
      machineModelCode: "BET-X",
      modelName: "Beta Series X",
      productionStopRemark: "Discontinued 2022"
    }
  ];
};

export const updateManufacturerModel = async (id: string, modelName: string, remark: string): Promise<boolean> => {
  await new Promise((resolve) => setTimeout(resolve, 500));
  console.log(`Updating model ${id} with Name: ${modelName}, Remark: ${remark}`);
  return true;
};
