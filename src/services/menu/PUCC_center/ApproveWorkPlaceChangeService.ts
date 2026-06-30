// ApproveWorkPlaceChangeService — submit action + data fetching
// When real API is ready, replace mock data with API calls

export interface AddressInfo {
  address1: string;
  address2: string;
  pin: string;
}

export interface WorkPlaceChangeUserRecord {
  ApplicationNumber: string;
  PucCentreCode: string;
  PucCentreName: string;
  ApplicationPurpose: string;
  RequestDate: string;
  PuccApprovalStatus: string;
  ApplicantName: string;
  OldAddress: AddressInfo;
  NewAddress: AddressInfo;
  mobno: string;
  email: string;
  district: string;
}

export const getWorkPlaceChangeRecords = async (): Promise<WorkPlaceChangeUserRecord[]> => {
  // TODO: Replace with API call: return await apiClient.get('/pucc-center/workplace-change')
  return [
    {
      ApplicationNumber: "WB240101U0000012", PucCentreCode: "WB0310244", PucCentreName: "CONTAI EMISSION TESTING",
      ApplicationPurpose: "Work Place Change", RequestDate: "2024-01-01 10:30:00", PuccApprovalStatus: "Approved",
      ApplicantName: "RAMESH DAS",
      OldAddress: { address1: "ABC DEF", address2: "GHI JKL", pin: "700126" },
      NewAddress: { address1: "ABC DEF", address2: "GHI JKL", pin: "700126" },
      mobno: "9999999999", email: "abc@mail.com", district: "N. 24 Pgs",
    },
    {
      ApplicationNumber: "WB240101U0000013", PucCentreCode: "WB0310245", PucCentreName: "CONTAI EMISSION TESTING",
      ApplicationPurpose: "Work Place Change", RequestDate: "2024-01-01 10:30:00", PuccApprovalStatus: "Approved",
      ApplicantName: "DEBAL DAS",
      OldAddress: { address1: "ABC DEF", address2: "GHI JKL", pin: "700126" },
      NewAddress: { address1: "ABC DEF", address2: "GHI JKL", pin: "700126" },
      mobno: "8888888888", email: "xyz@mail.com", district: "Hoogly",
    },
  ];
};

const ApproveWorkPlaceChangeService = (data: any, remark: string) => {
  console.log(data, remark);
};
export default ApproveWorkPlaceChangeService;