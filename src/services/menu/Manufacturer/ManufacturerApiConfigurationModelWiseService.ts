export interface ApiConfigurationModelWise {
  id: string;
  machineType: string;
  companyName: string;
  modelName: string;
  testUrl: string;
  productionUrl: string;
}

export const fetchApiConfigurationModelWise = async (machineType: string, companyName: string, modelName: string): Promise<ApiConfigurationModelWise | null> => {
  await new Promise((resolve) => setTimeout(resolve, 500));
  
  if (!machineType || !companyName || !modelName) return null;
  
  if (machineType === "DIESEL" && companyName === "COMP1" && modelName === "MOD1") {
    return {
      id: "API-MOD-001",
      machineType,
      companyName,
      modelName,
      testUrl: "https://test.autotest.com/api/mod1",
      productionUrl: "https://prod.autotest.com/api/mod1"
    };
  }
  
  return null;
};

export const saveApiConfigurationModelWise = async (payload: Omit<ApiConfigurationModelWise, "id">): Promise<boolean> => {
  await new Promise((resolve) => setTimeout(resolve, 500));
  console.log("Saving new API config (Model Wise):", payload);
  return true;
};

export const updateApiConfigurationModelWise = async (payload: ApiConfigurationModelWise): Promise<boolean> => {
  await new Promise((resolve) => setTimeout(resolve, 500));
  console.log("Updating API config (Model Wise):", payload);
  return true;
};
