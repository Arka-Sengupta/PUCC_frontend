// MachineModificationApprovalService — submit action + data fetching
// When real API is ready, replace mock data with API calls

export interface MachineInfo {
  MachineType: string;
  ManufacturerName: string;
  ModelName: string;
  SerialNumber: string;
  TypeApprovalAgencyName: string;
  TypeApprovalCertNo: string;
  TypeApprovalValidFrom: string;
  TypeApprovalValidUpto: string;
  AmcDate: string;
  AmcExpireDate: string;
  MachineCalibFromDate: string;
  MachineCalibToDate: string;
  ManufacturingYear: string;
  LambdaTestCapability: string;
  RectificationDetails: string;
  RectificationTypeAppNo: string;
  BsNorms: string;
  BsNormsUptoDate: string;
}

export interface MachineVerificationRecord {
  PucApplicationId: string;
  PucCentreName: string;
  Address1: string;
  ApplicationDate: string;
  ApplicationPurpose: string;
  ApplicantName: string;
  Address2: string;
  PinCode: string;
  MobileNo: string;
  EmailId: string;
  OldMachine: MachineInfo;
  NewMachine: MachineInfo;
}

export const getMachineVerificationRecords = async (): Promise<MachineVerificationRecord[]> => {
  // TODO: Replace with API call: return await apiClient.get('/machine/modification-approval')
  return [
    {
      PucApplicationId: "WB231012U0000009", PucCentreName: "KOLKATA PUCC", Address1: "PARK STREET",
      ApplicationDate: "2023-10-12 11:48:05.500737", ApplicationPurpose: "Machine Details Altration",
      ApplicantName: "AMIT KUMAR", Address2: "PARK STREET 2", PinCode: "700017",
      MobileNo: "9934417853", EmailId: "parkeramit00@gmail.com",
      OldMachine: { MachineType: "Multi Gas Analyser", ManufacturerName: "AIRSON ELECTRONICS", ModelName: "test3", SerialNumber: "12352", TypeApprovalAgencyName: "Arai", TypeApprovalCertNo: "aetqewt", TypeApprovalValidFrom: "10-Dec-2018", TypeApprovalValidUpto: "31-Dec-2026", AmcDate: "01-Sep-2023", AmcExpireDate: "30-Aug-2024", MachineCalibFromDate: "01-Sep-2023", MachineCalibToDate: "29-Dec-2023", ManufacturingYear: "2023", LambdaTestCapability: "true", RectificationDetails: "02", RectificationTypeAppNo: "", BsNorms: "BS-VI", BsNormsUptoDate: "" },
      NewMachine: { MachineType: "Multi Gas Analyser", ManufacturerName: "Netel (India) Limited.", ModelName: "bbbbbbbbb", SerialNumber: "12352", TypeApprovalAgencyName: "Arai", TypeApprovalCertNo: "abc/llk/098", TypeApprovalValidFrom: "29-Mar-2019", TypeApprovalValidUpto: "31-Dec-2026", AmcDate: "01-Sep-2023", AmcExpireDate: "30-Aug-2024", MachineCalibFromDate: "01-Sep-2023", MachineCalibToDate: "29-Dec-2023", ManufacturingYear: "2023", LambdaTestCapability: "true", RectificationDetails: "02", RectificationTypeAppNo: "", BsNorms: "BS-VI", BsNormsUptoDate: "" },
    },
    {
      PucApplicationId: "WB231016U0000001", PucCentreName: "KOLKATA EMISSION CENTRE", Address1: "KOLKATA",
      ApplicationDate: "2023-10-16 12:11:08.155892", ApplicationPurpose: "Machine Details Altration",
      ApplicantName: "RAHUL DAS", Address2: "SECTOR 5", PinCode: "700091", MobileNo: "9876543210", EmailId: "rahul@test.com",
      OldMachine: { MachineType: "Smoke Meter", ManufacturerName: "AVL", ModelName: "437C", SerialNumber: "AVL123", TypeApprovalAgencyName: "ARAI", TypeApprovalCertNo: "AVL/123", TypeApprovalValidFrom: "01-Jan-2020", TypeApprovalValidUpto: "31-Dec-2025", AmcDate: "15-May-2023", AmcExpireDate: "14-May-2024", MachineCalibFromDate: "10-Jun-2023", MachineCalibToDate: "09-Dec-2023", ManufacturingYear: "2019", LambdaTestCapability: "false", RectificationDetails: "", RectificationTypeAppNo: "", BsNorms: "BS-IV", BsNormsUptoDate: "" },
      NewMachine: { MachineType: "Smoke Meter", ManufacturerName: "AVL", ModelName: "437C", SerialNumber: "AVL123", TypeApprovalAgencyName: "ARAI", TypeApprovalCertNo: "AVL/123", TypeApprovalValidFrom: "01-Jan-2020", TypeApprovalValidUpto: "31-Dec-2025", AmcDate: "15-May-2024", AmcExpireDate: "14-May-2025", MachineCalibFromDate: "10-Dec-2023", MachineCalibToDate: "09-Jun-2024", ManufacturingYear: "2019", LambdaTestCapability: "false", RectificationDetails: "", RectificationTypeAppNo: "", BsNorms: "BS-IV", BsNormsUptoDate: "" },
    },
    {
      PucApplicationId: "WB240219U0000004", PucCentreName: "TTTT", Address1: "TT6",
      ApplicationDate: "2024-02-19 13:21:07.538676", ApplicationPurpose: "Machine Details Altration",
      ApplicantName: "TEST USER", Address2: "", PinCode: "700001", MobileNo: "9000000000", EmailId: "test@test.com",
      OldMachine: { MachineType: "Multi Gas Analyser", ManufacturerName: "TEST", ModelName: "T1", SerialNumber: "111", TypeApprovalAgencyName: "Arai", TypeApprovalCertNo: "T/111", TypeApprovalValidFrom: "01-Jan-2021", TypeApprovalValidUpto: "31-Dec-2026", AmcDate: "01-Jan-2023", AmcExpireDate: "31-Dec-2023", MachineCalibFromDate: "01-Jan-2023", MachineCalibToDate: "30-Jun-2023", ManufacturingYear: "2020", LambdaTestCapability: "true", RectificationDetails: "", RectificationTypeAppNo: "", BsNorms: "BS-VI", BsNormsUptoDate: "" },
      NewMachine: { MachineType: "Multi Gas Analyser", ManufacturerName: "TEST", ModelName: "T1", SerialNumber: "111", TypeApprovalAgencyName: "Arai", TypeApprovalCertNo: "T/111", TypeApprovalValidFrom: "01-Jan-2021", TypeApprovalValidUpto: "31-Dec-2026", AmcDate: "01-Jan-2024", AmcExpireDate: "31-Dec-2024", MachineCalibFromDate: "01-Jul-2023", MachineCalibToDate: "31-Dec-2023", ManufacturingYear: "2020", LambdaTestCapability: "true", RectificationDetails: "", RectificationTypeAppNo: "", BsNorms: "BS-VI", BsNormsUptoDate: "" },
    },
  ];
};

const MachineModificationApprovalService = (data: any) => {
  console.log(data);
};
export default MachineModificationApprovalService;