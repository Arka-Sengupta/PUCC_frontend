export const saveManufacturedModel = async (payload: any): Promise<boolean> => {
  await new Promise((resolve) => setTimeout(resolve, 500));
  console.log("Saving new manufactured model:", payload);
  return true;
};
