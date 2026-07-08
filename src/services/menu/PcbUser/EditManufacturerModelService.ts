export interface ManufacturerModelData {
  id: string;
  manufacturerName: string;
  pucMachineType: string;
  modelCode: string;
  machineModelName: string;
  status: boolean;
  productionStop: boolean;
  productionStopRemark: string;
  productionStopDate: string;
  createdBy: string;
}

const mockModels: ManufacturerModelData[] = [
  { id: "1", manufacturerName: "AIRSON ELECTRONICS", pucMachineType: "Multi Gas Analyser(Petrol/CNG/LPG)", modelCode: "mul2", machineModelName: "test4", status: true, productionStop: false, productionStopRemark: "", productionStopDate: "", createdBy: "" },
  { id: "2", manufacturerName: "Airvisor Technologies Pvt. Ltd.", pucMachineType: "Opacity Meter(Diesel)", modelCode: "opa1", machineModelName: "test1", status: true, productionStop: false, productionStopRemark: "", productionStopDate: "", createdBy: "" },
  { id: "3", manufacturerName: "Airvisor Technologies Pvt. Ltd.", pucMachineType: "Opacity Meter(Diesel)", modelCode: "opa2", machineModelName: "test2", status: true, productionStop: false, productionStopRemark: "", productionStopDate: "", createdBy: "" },
  { id: "4", manufacturerName: "Airvisor Technologies Pvt. Ltd.", pucMachineType: "Multi Gas Analyser(Petrol/CNG/LPG)", modelCode: "mul1", machineModelName: "test234234", status: true, productionStop: false, productionStopRemark: "", productionStopDate: "", createdBy: "" },
  { id: "5", manufacturerName: "Airvisor Technologies Pvt. Ltd.", pucMachineType: "Multi Gas Analyser(Petrol/CNG/LPG)", modelCode: "mul2", machineModelName: "test23", status: true, productionStop: false, productionStopRemark: "", productionStopDate: "", createdBy: "" },
  { id: "6", manufacturerName: "Netel (India) Limited.", pucMachineType: "Multi Gas Analyser(Petrol/CNG/LPG)", modelCode: "mul2", machineModelName: "test mul2", status: true, productionStop: false, productionStopRemark: "", productionStopDate: "", createdBy: "" },
  { id: "7", manufacturerName: "Netel (India) Limited.", pucMachineType: "Multi Gas Analyser(Petrol/CNG/LPG)", modelCode: "mul1", machineModelName: "npm", status: true, productionStop: false, productionStopRemark: "", productionStopDate: "", createdBy: "" },
  { id: "8", manufacturerName: "Netel (India) Limited.", pucMachineType: "Opacity Meter(Diesel)", modelCode: "aaaa", machineModelName: "aaaaaaaaa", status: true, productionStop: false, productionStopRemark: "", productionStopDate: "", createdBy: "" },
  { id: "9", manufacturerName: "Netel (India) Limited.", pucMachineType: "Multi Gas Analyser(Petrol/CNG/LPG)", modelCode: "bbbb", machineModelName: "bbbbbbbbb", status: true, productionStop: false, productionStopRemark: "", productionStopDate: "", createdBy: "" },
  { id: "10", manufacturerName: "Netel (India) Limited.", pucMachineType: "Opacity Meter(Diesel)", modelCode: "saaf", machineModelName: "asffffffffffff", status: true, productionStop: false, productionStopRemark: "", productionStopDate: "", createdBy: "" }
];

export const getEditManufacturerModelData = async (): Promise<ManufacturerModelData[]> => {
  // Simulate an API call
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockModels);
    }, 500);
  });
};
