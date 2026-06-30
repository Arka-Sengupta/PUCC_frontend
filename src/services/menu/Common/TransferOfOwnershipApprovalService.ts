// TransferOfOwnershipApprovalService — submit action + data fetching
// When real API is ready, replace mock data with API calls

export interface ContactInfo {
  MobileNumber: string;
  OfficeNumber: string;
  ApplicantMobileNumber: string;
  EmailId: string;
}

export interface SurrenderUserRecord {
  ApplicationNumber: string;
  PucCentreCode: string;
  PucCentreName: string;
  Address1: string;
  RequestDate: string;
  PuccApprovalStatus: string;
  ApplicantName: string;
  NewApplicantName: string;
  OldContact: ContactInfo;
  NewContact: ContactInfo;
  Address2: string;
  PinCode: string;
}

export const getTransferOfOwnershipRecords = async (): Promise<SurrenderUserRecord[]> => {
  // TODO: Replace with API call: return await apiClient.get('/rto/transfer-of-ownership')
  return [
    {
      ApplicationNumber: "WB240101U0000012", PucCentreCode: "WB0310244", PucCentreName: "CONTAI EMISSION TESTING",
      Address1: "CONTAI BYPASS", RequestDate: "2024-01-01 10:30:00", PuccApprovalStatus: "Pending",
      ApplicantName: "RAMESH DAS", NewApplicantName: "SURESH DAS",
      OldContact: { MobileNumber: "9876543210", OfficeNumber: "03220-255444", ApplicantMobileNumber: "9876543210", EmailId: "ramesh.contai@gmail.com" },
      NewContact: { MobileNumber: "9123456789", OfficeNumber: "03220-255445", ApplicantMobileNumber: "9123456789", EmailId: "suresh.contai@gmail.com" },
      Address2: "WARD NO 5", PinCode: "721401",
    },
    {
      ApplicationNumber: "WB240215U0000008", PucCentreCode: "WB0310199", PucCentreName: "DIGHA AUTO CHECK",
      Address1: "NEW DIGHA SEA BEACH ROAD", RequestDate: "2024-02-15 14:45:22", PuccApprovalStatus: "Pending",
      ApplicantName: "AMIT BOSE", NewApplicantName: "BIKASH ROY",
      OldContact: { MobileNumber: "9933001122", OfficeNumber: "03220-266111", ApplicantMobileNumber: "9933001122", EmailId: "amit.digha@yahoo.com" },
      NewContact: { MobileNumber: "8844002233", OfficeNumber: "03220-266222", ApplicantMobileNumber: "8844002233", EmailId: "bikash.roy99@gmail.com" },
      Address2: "NEAR STATION", PinCode: "721428",
    },
  ];
};

const TransferOfOwnershipApprovalService = (data: any, remark: string) => {
  console.log(data, remark);
};
export default TransferOfOwnershipApprovalService;