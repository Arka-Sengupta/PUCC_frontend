// CalibrationApproveService — submit action + data fetching
// When real API is ready, replace mock data with API calls

export interface CalibrationRecord {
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
  AmcDate: string;
  AmcExpireDate: string;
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
  ExistingCalibFrom: string;
  ExistingCalibTo: string;
  NewCalibFrom: string;
  NewCalibTo: string;
  siteRemark: string;
}

export const getCalibrationRecords = async (): Promise<CalibrationRecord[]> => {
  // TODO: Replace with API call: return await apiClient.get('/machine/calibration-approval')
  return [
    {
      PucApplicationId: "WB230802U0000002", PucCentreName: "TEST", Address1: "CGHFDHFDHFH",
      ApplicationDate: "2023-08-02 10:58:06.84204", PuCCentreCode: "WB0310155", ApplicantName: "PUCC TEST",
      MobileNo: "9836799639", EmailId: "AVC@gmail.com", ValidFrom: "12/08/2024", ValidUpto: "11/08/2027",
      AmcDate: "26/03/2025", AmcExpireDate: "01/01/2027", ManufacturerName: "Netel (India) Limited.",
      ModelName: "", TypeApprovalCertNo: "abc/llk/098", SerialNumber: "QWEEEEEEE", TypeApprovalAgency: "Arai",
      TypeApprovalValidFrom: "Fri Mar 29 00:00:00 IST 2019", TypeApprovalValidUpto: "Wed Mar 18 00:00:00 IST 2026",
      ManufacturingYear: "2011", LambdaTestCapability: "false", RectificationDetails: "AAAAAAAA",
      RectificationTypeAppNo: "", BsNorms: "BS-IV", BsNormsUptoDate: "", ExistingCalibFrom: "01/06/2020",
      ExistingCalibTo: "01/01/2027", NewCalibFrom: "29/05/2024", NewCalibTo: "25/09/2024", siteRemark: "",
    },
    {
      PucApplicationId: "WB260619U0000412", PucCentreName: "SREERAM AUTO CHECK", Address1: "55, RASHBEHARI AVENUE, KOLKATA",
      ApplicationDate: "2026-06-19 10:30:15.12455", PuCCentreCode: "WB0211452", ApplicantName: "PRADIP CHATTERJEE",
      MobileNo: "9831234567", EmailId: "sreeramauto@gmail.com", ValidFrom: "25/06/2026", ValidUpto: "24/06/2029",
      AmcDate: "15/03/2026", AmcExpireDate: "14/03/2027", ManufacturerName: "AVL India Software Pvt. Ltd.",
      ModelName: "DIGAS 444", TypeApprovalCertNo: "AVL/TA/2022/99", SerialNumber: "AVL8877112", TypeApprovalAgency: "ARAI",
      TypeApprovalValidFrom: "Tue Feb 15 00:00:00 IST 2022", TypeApprovalValidUpto: "Mon Feb 15 00:00:00 IST 2032",
      ManufacturingYear: "2022", LambdaTestCapability: "true", RectificationDetails: "N/A",
      RectificationTypeAppNo: "", BsNorms: "BS-VI", BsNormsUptoDate: "", ExistingCalibFrom: "18/12/2025",
      ExistingCalibTo: "17/06/2026", NewCalibFrom: "19/06/2026", NewCalibTo: "18/12/2026", siteRemark: "",
    },
  ];
};

const CalibrationApproveService = (data: any) => {
  console.log(data);
};
export default CalibrationApproveService;