// MergePucCentreApprovalService — submit action + data fetching
// When real API is ready, replace mock data with API calls

export interface CenterMachine {
  MachineType: string;
  MachineStatus: string;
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
}

export interface CenterDetails {
  PucAppId: string;
  PuccCode: string;
  CenterName: string;
  ApplicantName: string;
  Address1: string;
  Address2: string;
  PinCode: string;
  MobileNo: string;
  EmailId: string;
  Machines: CenterMachine[];
}

export interface MergeApprovalRecord {
  ApplicationId: string;
  RequestedCenterCode: string;
  MergedCenterCode: string;
  RequestedDetails: CenterDetails;
  MergedDetails: CenterDetails;
  ApprovedBy: string;
}

const mockMachinesList: CenterMachine[] = [
  { MachineType: "Opacity Meter", MachineStatus: "Active", ManufacturerName: "Netel (India) Limited.", ModelName: "", SerialNumber: "43", TypeApprovalAgencyName: "Arai", TypeApprovalCertNo: "abc/llk/099", TypeApprovalValidFrom: "12-Aug-2020", TypeApprovalValidUpto: "11-Aug-2021", AmcDate: "23-Jul-2020", AmcExpireDate: "22-Jul-2021", MachineCalibFromDate: "01-Jun-2021", MachineCalibToDate: "28-Sep-2021" },
  { MachineType: "Opacity Meter", MachineStatus: "Active", ManufacturerName: "Netel (India) Limited.", ModelName: "", SerialNumber: "44", TypeApprovalAgencyName: "Arai", TypeApprovalCertNo: "abc/llk/098", TypeApprovalValidFrom: "29-Mar-2019", TypeApprovalValidUpto: "18-Mar-2020", AmcDate: "08-Jul-2020", AmcExpireDate: "07-Jul-2021", MachineCalibFromDate: "01-Jun-2021", MachineCalibToDate: "28-Sep-2021" },
];

export const getMergeApprovalRecords = async (): Promise<MergeApprovalRecord[]> => {
  // TODO: Replace with API call: return await apiClient.get('/pucc-center/merge-approval')
  return [
    {
      ApplicationId: "WB210615U0000007", RequestedCenterCode: "WB0310170", MergedCenterCode: "WB0310171", ApprovedBy: "TEST",
      RequestedDetails: { PucAppId: "WB200723U0000003", PuccCode: "WB0310170", CenterName: "SAM 23072020", ApplicantName: "SAM23072020", Address1: "CCBCBCBCVCVB", Address2: "CBVCBCBCBV", PinCode: "798779", MobileNo: "9330963672", EmailId: "sam_adin@yahoo.co.in", Machines: mockMachinesList },
      MergedDetails: { PucAppId: "WB200723U0000007", PuccCode: "WB0310171", CenterName: "SAM 23072020 EX", ApplicantName: "SAM EX 23072020", Address1: "GHGHGJHGGH", Address2: "JHGHGJGGJ", PinCode: "789797", MobileNo: "9330963672", EmailId: "sam_adin@yahoo.co.in", Machines: mockMachinesList },
    },
    {
      ApplicationId: "WB211002U0000008", RequestedCenterCode: "WB0310255", MergedCenterCode: "WB0310238", ApprovedBy: "ADMIN_KOLKATA",
      RequestedDetails: { PucAppId: "WB210810U0000012", PuccCode: "WB0310255", CenterName: "KOLKATA AUTO CHECK", ApplicantName: "Namit DAS", Address1: "SALT LAKE SEC 5", Address2: "NEAR SDF", PinCode: "700091", MobileNo: "9876543210", EmailId: "Naman.das@test.com", Machines: mockMachinesList },
      MergedDetails: { PucAppId: "WB210810U0000015", PuccCode: "WB0310238", CenterName: "KOLKATA AUTO CHECK MAIN", ApplicantName: "Naman DAS MAIN", Address1: "SALT LAKE SEC 1", Address2: "CITY CENTER", PinCode: "700064", MobileNo: "9876543210", EmailId: "Naman.das@test.com", Machines: mockMachinesList },
    },
    {
      ApplicationId: "WB211109U0000010", RequestedCenterCode: "WB0310259", MergedCenterCode: "WB0310258", ApprovedBy: "SUPER_ADMIN",
      RequestedDetails: { PucAppId: "WB210905U0000044", PuccCode: "WB0310259", CenterName: "ECO EMISSION TEST", ApplicantName: "AMIT SHARMA", Address1: "NEW TOWN ACTION AREA 1", Address2: "DLF 1", PinCode: "700156", MobileNo: "9123456789", EmailId: "amit.eco@mail.com", Machines: mockMachinesList },
      MergedDetails: { PucAppId: "WB210905U0000045", PuccCode: "WB0310258", CenterName: "ECO EMISSION TEST HUB", ApplicantName: "AMIT SHARMA", Address1: "NEW TOWN ACTION AREA 2", Address2: "ECO PARK", PinCode: "700157", MobileNo: "9123456789", EmailId: "amit.eco@mail.com", Machines: mockMachinesList },
    },
  ];
};

const MergePucCentreApprovalService = (data: any) => {
  console.log(data);
};
export default MergePucCentreApprovalService;