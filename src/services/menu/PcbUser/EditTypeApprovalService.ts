export interface TypeApprovalData {
  id: string;
  pucMachineType: string;
  manufacturerName: string;
  modelName: string;
  typeApprovalNo: string;
  typeApprovalAgency: string;
  typeApprovalValidFrom: string;
  typeApprovalValidUpto: string;
  copValidUpto: string;
  status: boolean;
  createdBy: string;
}

const mockTypeApprovals: TypeApprovalData[] = [
  { id: "1", pucMachineType: "Opacity Meter(Diesel)", manufacturerName: "Naman Electronics and Naman Automotive Solutions", modelName: "test", typeApprovalNo: "test/001", typeApprovalAgency: "t222", typeApprovalValidFrom: "2023-07-14", typeApprovalValidUpto: "2024-07-31", copValidUpto: "2024-07-31", status: true, createdBy: "NIC TEST" },
  { id: "2", pucMachineType: "Multi Gas Analyser(Petrol/CNG/LPG)", manufacturerName: "Digilin Devices", modelName: "567-NM", typeApprovalNo: "ARAI/TEST/1", typeApprovalAgency: "t222", typeApprovalValidFrom: "2023-12-06", typeApprovalValidUpto: "2024-12-05", copValidUpto: "2024-12-05", status: true, createdBy: "NIC TEST" },
  { id: "3", pucMachineType: "Opacity Meter(Diesel)", manufacturerName: "Digilin Devices", modelName: "567-NM", typeApprovalNo: "ARAI/TEST/1", typeApprovalAgency: "t222", typeApprovalValidFrom: "2023-12-06", typeApprovalValidUpto: "2024-12-05", copValidUpto: "2024-12-05", status: true, createdBy: "NIC TEST" },
  { id: "4", pucMachineType: "Opacity Meter(Diesel)", manufacturerName: "AVL India Pvt Ltd", modelName: "AVL437", typeApprovalNo: "test/avl/001", typeApprovalAgency: "t222", typeApprovalValidFrom: "2024-05-06", typeApprovalValidUpto: "2025-05-05", copValidUpto: "2025-05-05", status: true, createdBy: "NIC TEST" },
  { id: "5", pucMachineType: "Opacity Meter(Diesel)", manufacturerName: "Biva Engineer India (OPC) Pvt. Ltd.", modelName: "BESB002", typeApprovalNo: "ARAI/Test/Biva/001", typeApprovalAgency: "t222", typeApprovalValidFrom: "2024-07-10", typeApprovalValidUpto: "2025-07-09", copValidUpto: "2025-07-09", status: true, createdBy: "NIC TEST" },
  { id: "6", pucMachineType: "Multi Gas Analyser(Petrol/CNG/LPG)", manufacturerName: "Biva Engineer India (OPC) Pvt. Ltd.", modelName: "BEGB001", typeApprovalNo: "ARAI/TEST/Biva/002", typeApprovalAgency: "t222", typeApprovalValidFrom: "2024-07-10", typeApprovalValidUpto: "2025-07-09", copValidUpto: "2025-07-09", status: true, createdBy: "NIC TEST" },
  { id: "7", pucMachineType: "Opacity Meter(Diesel)", manufacturerName: "Godawari advance technology", modelName: "GATS200", typeApprovalNo: "ARAItest/GATS/1", typeApprovalAgency: "t222", typeApprovalValidFrom: "2033-02-02", typeApprovalValidUpto: "2015-02-01", copValidUpto: "2019-02-13", status: true, createdBy: "NIC AUDIT" },
  { id: "8", pucMachineType: "Multi Gas Analyser(Petrol/CNG/LPG)", manufacturerName: "Godawari advance technology", modelName: "GATG200", typeApprovalNo: "ARAItest/GATG/1", typeApprovalAgency: "t222", typeApprovalValidFrom: "2033-02-01", typeApprovalValidUpto: "2014-02-01", copValidUpto: "2024-02-21", status: true, createdBy: "NIC AUDIT" },
  { id: "9", pucMachineType: "Opacity Meter(Diesel)", manufacturerName: "PS INSTRUMENT Pvt.Ltd", modelName: "PSS-22", typeApprovalNo: "ARAI/TEST/PSIN/01", typeApprovalAgency: "t222", typeApprovalValidFrom: "2033-04-01", typeApprovalValidUpto: "2024-04-23", copValidUpto: "2024-04-03", status: true, createdBy: "NIC AUDIT" },
  { id: "10", pucMachineType: "Opacity Meter(Diesel)", manufacturerName: "Prozone Engineers", modelName: "ZONE-2", typeApprovalNo: "Test/Arai/PROZ", typeApprovalAgency: "t222", typeApprovalValidFrom: "2033-04-06", typeApprovalValidUpto: "2015-04-01", copValidUpto: "2024-04-27", status: true, createdBy: "NIC AUDIT" }
];

export const getEditTypeApprovalData = async (): Promise<TypeApprovalData[]> => {
  // Simulate an API call
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockTypeApprovals);
    }, 500);
  });
};
