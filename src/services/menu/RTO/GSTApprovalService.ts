// GSTApprovalService — submit action + data fetching
// When real API is ready, replace mock data with API calls

export interface GSTApprovalRecord {
  PuCCenterCode: string;
  PucCenterName: string;
  AppType: string;
  ApplicantName: string;
  UserName: string;
  Add1: string;
  Add2: string;
  PinCode: string;
  MobileNo: string;
  Email: string;
  Remark: string;
  RequestDate: string;
  GSTNo: string;
}

export const getGSTApprovalRecords = async (): Promise<GSTApprovalRecord[]> => {
  // TODO: Replace with API call: return await apiClient.get('/rto/gst-approvals')
  return [
    { PuCCenterCode: "WB0310439", PucCenterName: "TESTING CENTER", AppType: "New", ApplicantName: "DEMO PUC CENTER", UserName: "TEST_CENTER", Add1: "TEST ADDR 1", Add2: "TEST ADDR 2", PinCode: "700030", MobileNo: "9898989898", Email: "demo@gmail.com", Remark: "", RequestDate: "15/08/2026", GSTNo: "ABCD1234" },
    { PuCCenterCode: "WB02-0045", PucCenterName: "Green Check PUC", AppType: "Renewal", ApplicantName: "Rohan Das", UserName: "GREEN_CHK", Add1: "New Town Action Area 1", Add2: "Near DLF 1", PinCode: "700156", MobileNo: "9123456780", Email: "greenpuc@gmail.com", Remark: "Machine calibration pending.", RequestDate: "10/12/2026", GSTNo: "XYZA1234" },
    { PuCCenterCode: "WB0310439", PucCenterName: "TESTING CENTER", AppType: "New", ApplicantName: "DEMO PUC CENTER", UserName: "TEST_CENTER", Add1: "TEST ADDR 1", Add2: "TEST ADDR 2", PinCode: "700030", MobileNo: "9898989898", Email: "demo@gmail.com", Remark: "", RequestDate: "15/08/2026", GSTNo: "SDFG1234" },
    { PuCCenterCode: "WB02-0045", PucCenterName: "Green Check PUC", AppType: "Renewal", ApplicantName: "Rohan Das", UserName: "GREEN_CHK", Add1: "New Town Action Area 1", Add2: "Near DLF 1", PinCode: "700156", MobileNo: "9123456780", Email: "greenpuc@gmail.com", Remark: "Machine calibration pending.", RequestDate: "10/12/2026", GSTNo: "GHIJ6743" },
    { PuCCenterCode: "WB0310439", PucCenterName: "TESTING CENTER", AppType: "New", ApplicantName: "DEMO PUC CENTER", UserName: "TEST_CENTER", Add1: "TEST ADDR 1", Add2: "TEST ADDR 2", PinCode: "700030", MobileNo: "9898989898", Email: "demo@gmail.com", Remark: "", RequestDate: "15/08/2026", GSTNo: "PQRS1234" },
    { PuCCenterCode: "WB02-0045", PucCenterName: "Green Check PUC", AppType: "Renewal", ApplicantName: "Rohan Das", UserName: "GREEN_CHK", Add1: "New Town Action Area 1", Add2: "Near DLF 1", PinCode: "700156", MobileNo: "9123456780", Email: "greenpuc@gmail.com", Remark: "Machine calibration pending.", RequestDate: "10/12/2026", GSTNo: "KLMN5678" },
  ];
};

const GSTApprovalService = (data: any) => {
  console.log(data);
};
export default GSTApprovalService;