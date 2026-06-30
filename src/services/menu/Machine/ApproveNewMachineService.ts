// ApproveNewMachineService — submit action + data fetching
// When real API is ready, replace mock data with API calls

export interface MachineApprovalRecord {
  CenterCode: string;
  ApplicationId: string;
  PuccCentreName: string;
  ApplicantName: string;
  PucCenterApplicationType: string;
  UserName: string;
  Address1: string;
  Address2: string;
  PinCode: string;
  MobileNo: string;
  EmailId: string;
  RequestDate: string;
  SiteVerificationRemark: string;
}

export const getMachineApprovalRecords = async (): Promise<MachineApprovalRecord[]> => {
  // TODO: Replace with API call: return await apiClient.get('/machine/approve-new')
  return [
    {
      CenterCode: "WB0310388",
      ApplicationId: "WB231226U0000004",
      PuccCentreName: "UUFNDR",
      Address1: "UHIUFGUFGINF",
      RequestDate: "26-Dec-2023 18:33",
      ApplicantName: "USDHGDHRUHG",
      PucCenterApplicationType: "New",
      UserName: "NIC@0009",
      Address2: "FGUFBNFIUGN",
      PinCode: "515161",
      MobileNo: "7022859957",
      EmailId: "ygyvhxd@gmail.com",
      SiteVerificationRemark: '<SCRIPT>alert("Hello");</SCRIPT>',
    },
    {
      CenterCode: "WB0310155",
      ApplicationId: "WB230105U0000001",
      PuccCentreName: "NIC TEST FOR ADDRESS CHANGE..",
      Address1: "PVD",
      RequestDate: "05-Jan-2023 14:31",
      ApplicantName: "TEST APPLICANT",
      PucCenterApplicationType: "New",
      UserName: "NIC@0010",
      Address2: "TEST ADD 2",
      PinCode: "700001",
      MobileNo: "9999999999",
      EmailId: "test@gmail.com",
      SiteVerificationRemark: "",
    },
  ];
};

const ApproveNewMachineService = (data: MachineApprovalRecord | null) => {
  console.log(data);
};
export default ApproveNewMachineService;