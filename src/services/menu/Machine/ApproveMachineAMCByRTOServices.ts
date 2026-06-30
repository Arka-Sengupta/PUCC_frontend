// ApproveMachineAMCByRTO service — submit action + data fetching
// When real API is ready, replace mock data with API calls

export interface CalibrationRecordRTO {
  PucApplicationId: string;
  PucCentreName: string;
  Address1: string;
  ApplicationDate: string;
  PuCCentreCode: string;
  ApplicantName: string;
  MobileNo: string;
  EmailId: string;
  ValidFrom: string;
  ValidUpto: string;
  CallibValidFrom: string;
  CallibValidUpto: string;
  ManufacturerName: string;
  ModelName: string;
  TypeApprovalCertNo: string;
  SerialNumber: string;
  TypeApprovalAgency: string;
  TypeApprovalValidFrom: string;
  TypeApprovalValidUpto: string;
  ManufacturingYear: string;
  LambdaTestCapability: string;
  RectificationDetails: string;
  RectificationTypeAppNo: string;
  BsNorms: string;
  BsNormsUptoDate: string;
  ExistingAMCFrom: string;
  ExistingAMCTo: string;
  NewAMCFrom: string;
  NewAMCTo: string;
  siteRemark: string;
}

export const getCalibrationRecordsRTO = async (): Promise<CalibrationRecordRTO[]> => {
  // TODO: Replace with API call: return await apiClient.get('/machine/amc/rto-approval')
  return [
    {
      PucApplicationId: "WB230802U0000002", PucCentreName: "TEST", Address1: "CGHFDHFDHFH",
      ApplicationDate: "2023-08-02 10:58:06.84204", PuCCentreCode: "WB0310155", ApplicantName: "PUCC TEST",
      MobileNo: "9836799639", EmailId: "AVC@gmail.com", ValidFrom: "12/08/2024", ValidUpto: "11/08/2027",
      CallibValidFrom: "26/03/2025", CallibValidUpto: "01/01/2027", ManufacturerName: "Netel (India) Limited.",
      ModelName: "", TypeApprovalCertNo: "abc/llk/098", SerialNumber: "QWEEEEEEE", TypeApprovalAgency: "Arai",
      TypeApprovalValidFrom: "Fri Mar 29 00:00:00 IST 2019", TypeApprovalValidUpto: "Wed Mar 18 00:00:00 IST 2026",
      ManufacturingYear: "2011", LambdaTestCapability: "false", RectificationDetails: "AAAAAAAA",
      RectificationTypeAppNo: "", BsNorms: "BS-IV", BsNormsUptoDate: "", ExistingAMCFrom: "01/06/2020",
      ExistingAMCTo: "01/01/2027", NewAMCFrom: "29/05/2024", NewAMCTo: "25/09/2024", siteRemark: "",
    },
    {
      PucApplicationId: "WB260619U0000412", PucCentreName: "SREERAM AUTO CHECK", Address1: "55, RASHBEHARI AVENUE, KOLKATA",
      ApplicationDate: "2026-06-19 10:30:15.12455", PuCCentreCode: "WB0211452", ApplicantName: "PRADIP CHATTERJEE",
      MobileNo: "9831234567", EmailId: "sreeramauto@gmail.com", ValidFrom: "25/06/2026", ValidUpto: "24/06/2029",
      CallibValidFrom: "15/03/2026", CallibValidUpto: "14/03/2027", ManufacturerName: "AVL India Software Pvt. Ltd.",
      ModelName: "DIGAS 444", TypeApprovalCertNo: "AVL/TA/2022/99", SerialNumber: "AVL8877112", TypeApprovalAgency: "ARAI",
      TypeApprovalValidFrom: "Tue Feb 15 00:00:00 IST 2022", TypeApprovalValidUpto: "Mon Feb 15 00:00:00 IST 2032",
      ManufacturingYear: "2022", LambdaTestCapability: "true", RectificationDetails: "N/A",
      RectificationTypeAppNo: "", BsNorms: "BS-VI", BsNormsUptoDate: "", ExistingAMCFrom: "18/12/2025",
      ExistingAMCTo: "17/06/2026", NewAMCFrom: "19/06/2026", NewAMCTo: "18/12/2026", siteRemark: "",
    },
  ];
};

const ApproveMachineAMCByRTOService = (data: any) => {
  console.log(data);
};
export default ApproveMachineAMCByRTOService;