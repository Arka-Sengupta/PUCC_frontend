// AraiEquipmentService — ARAI Approved Equipment List data
// When real API is ready, replace the return values with API calls

export interface AraiEquipmentRecord {
  ManufacturerName: string;
  PucMachineType: string;
  MachineModelName: string;
}

export const getMachineTypes = async (): Promise<string[]> => {
  // TODO: Replace with API call: return await apiClient.get('/equipment/machine-types')
  return [
    "Opacity Meter(Diesel)",
    "Multi Gas Analyser(Diesel/CNG/LPG)",
    "All",
  ];
};

export const getAraiEquipmentList = async (): Promise<AraiEquipmentRecord[]> => {
  // TODO: Replace with API call: return await apiClient.get('/equipment/arai-approved')
  return [
    { ManufacturerName: "AIRSON ELECTRONICS", PucMachineType: "Multi Gas Analyser(Diesel/CNG/LPG)", MachineModelName: "ABC" },
    { ManufacturerName: "AIRVISOR TECHNOLOGIES PVT. LTD.", PucMachineType: "Opacity Meter(Diesel)", MachineModelName: "CDE" },
    { ManufacturerName: "NETEL (INDIA) LTD.", PucMachineType: "Opacity Meter(Diesel)", MachineModelName: "EFG" },
    { ManufacturerName: "AIRSON ELECTRONICS", PucMachineType: "Opacity Meter(Diesel)", MachineModelName: "HIJ" },
    { ManufacturerName: "AIRVISOR TECHNOLOGIES PVT. LTD.", PucMachineType: "Multi Gas Analyser(Diesel/CNG/LPG)", MachineModelName: "KLM" },
    { ManufacturerName: "NETEL (INDIA) LTD.", PucMachineType: "Multi Gas Analyser(Diesel/CNG/LPG)", MachineModelName: "NOP" },
    { ManufacturerName: "AIRSON ELECTRONICS", PucMachineType: "Multi Gas Analyser(Diesel/CNG/LPG)", MachineModelName: "QRS" },
    { ManufacturerName: "AIRVISOR TECHNOLOGIES PVT. LTD.", PucMachineType: "Opacity Meter(Diesel)", MachineModelName: "TUV" },
    { ManufacturerName: "NETEL (INDIA) LTD.", PucMachineType: "Opacity Meter(Diesel)", MachineModelName: "WZY" },
    { ManufacturerName: "AIRSON ELECTRONICS", PucMachineType: "Opacity Meter(Diesel)", MachineModelName: "ZAB" },
    { ManufacturerName: "AIRVISOR TECHNOLOGIES PVT. LTD.", PucMachineType: "Multi Gas Analyser(Diesel/CNG/LPG)", MachineModelName: "DEF" },
    { ManufacturerName: "NETEL (INDIA) LTD.", PucMachineType: "Multi Gas Analyser(Diesel/CNG/LPG)", MachineModelName: "FGH" },
    { ManufacturerName: "AIRSON ELECTRONICS", PucMachineType: "Multi Gas Analyser(Diesel/CNG/LPG)", MachineModelName: "GHI" },
    { ManufacturerName: "AIRVISOR TECHNOLOGIES PVT. LTD.", PucMachineType: "Opacity Meter(Diesel)", MachineModelName: "JKL" },
    { ManufacturerName: "NETEL (INDIA) LTD.", PucMachineType: "Opacity Meter(Diesel)", MachineModelName: "LMN" },
    { ManufacturerName: "AIRSON ELECTRONICS", PucMachineType: "Opacity Meter(Diesel)", MachineModelName: "MNO" },
    { ManufacturerName: "AIRVISOR TECHNOLOGIES PVT. LTD.", PucMachineType: "Multi Gas Analyser(Diesel/CNG/LPG)", MachineModelName: "OPQ" },
    { ManufacturerName: "NETEL (INDIA) LTD.", PucMachineType: "Multi Gas Analyser(Diesel/CNG/LPG)", MachineModelName: "PQR" },
    { ManufacturerName: "AIRSON ELECTRONICS", PucMachineType: "Multi Gas Analyser(Diesel/CNG/LPG)", MachineModelName: "STU" },
    { ManufacturerName: "AIRVISOR TECHNOLOGIES PVT. LTD.", PucMachineType: "Opacity Meter(Diesel)", MachineModelName: "VWX" },
    { ManufacturerName: "NETEL (INDIA) LTD.", PucMachineType: "Opacity Meter(Diesel)", MachineModelName: "YZA" },
  ];
};
