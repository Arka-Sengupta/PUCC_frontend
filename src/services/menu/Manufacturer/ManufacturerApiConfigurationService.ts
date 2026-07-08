export interface ApiConfiguration {
  id: string;
  machineType: string;
  companyName: string;
  testUrl: string;
  productionUrl: string;
}

export const fetchApiConfiguration = async (machineType: string, companyName: string): Promise<ApiConfiguration | null> => {
  await new Promise((resolve) => setTimeout(resolve, 500));
  
  if (!machineType || !companyName) return null;
  
  // Return dummy data if found, or null if it's a new config
  if (machineType === "DIESEL" && companyName === "COMP1") {
    return {
      id: "API-001",
      machineType,
      companyName,
      testUrl: "https://test.autotest.com/api/v1",
      productionUrl: "https://prod.autotest.com/api/v1"
    };
  }
  
  return null;
};

export const saveApiConfiguration = async (payload: Omit<ApiConfiguration, "id">): Promise<boolean> => {
  await new Promise((resolve) => setTimeout(resolve, 500));
  console.log("Saving new API config:", payload);
  return true;
};

export const updateApiConfiguration = async (payload: ApiConfiguration): Promise<boolean> => {
  await new Promise((resolve) => setTimeout(resolve, 500));
  console.log("Updating API config:", payload);
  return true;
};
