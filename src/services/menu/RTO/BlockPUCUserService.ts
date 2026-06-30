// BlockPUCUserService — submit action + data fetching
// When real API is ready, replace mock data with API calls

export interface PucCenterBlockRecord {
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
  ValidUpto: string;
}

export const getPucCenterBlockRecords = async (): Promise<PucCenterBlockRecord[]> => {
  // TODO: Replace with API call: return await apiClient.get('/rto/block-puc-users')
  return [
    { PuCCenterCode: "WB0310439", PucCenterName: "TESTING CENTER", AppType: "New", ApplicantName: "DEMO PUC CENTER", UserName: "TEST_CENTER", Add1: "TEST ADDR 1", Add2: "TEST ADDR 2", PinCode: "700030", MobileNo: "9898989898", Email: "demo@gmail.com", Remark: "", ValidUpto: "15/08/2026" },
    { PuCCenterCode: "WB02-0045", PucCenterName: "Green Check PUC", AppType: "Renewal", ApplicantName: "Rohan Das", UserName: "GREEN_CHK", Add1: "New Town Action Area 1", Add2: "Near DLF 1", PinCode: "700156", MobileNo: "9123456780", Email: "greenpuc@gmail.com", Remark: "Machine calibration pending.", ValidUpto: "10/12/2026" },
    { PuCCenterCode: "WB0310439", PucCenterName: "TESTING CENTER", AppType: "New", ApplicantName: "DEMO PUC CENTER", UserName: "TEST_CENTER", Add1: "TEST ADDR 1", Add2: "TEST ADDR 2", PinCode: "700030", MobileNo: "9898989898", Email: "demo@gmail.com", Remark: "", ValidUpto: "15/08/2026" },
    { PuCCenterCode: "WB02-0045", PucCenterName: "Green Check PUC", AppType: "Renewal", ApplicantName: "Rohan Das", UserName: "GREEN_CHK", Add1: "New Town Action Area 1", Add2: "Near DLF 1", PinCode: "700156", MobileNo: "9123456780", Email: "greenpuc@gmail.com", Remark: "Machine calibration pending.", ValidUpto: "10/12/2026" },
    { PuCCenterCode: "WB0310439", PucCenterName: "TESTING CENTER", AppType: "New", ApplicantName: "DEMO PUC CENTER", UserName: "TEST_CENTER", Add1: "TEST ADDR 1", Add2: "TEST ADDR 2", PinCode: "700030", MobileNo: "9898989898", Email: "demo@gmail.com", Remark: "", ValidUpto: "15/08/2026" },
  ];
};

const BlockPucUserService = (data: any) => {
  console.log(data);
};
export default BlockPucUserService;