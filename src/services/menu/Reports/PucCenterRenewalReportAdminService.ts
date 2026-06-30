// Report service: PucCenterRenewalReport Admin
// When real API is ready, replace the return values with API calls

export interface RenewalStatusRecord {
  ApplicationId: string;
  PuccCentreCode: string;
  AuthorisedName: string;
  ApplicationDate: string;
  Status: string;
  DocumentUploadStatus: string;
  SiteVerificationStatus: string;
  VerificationStatus: string;
  CertificateFeesPaymentStatus: string;
  FinalApprovalStatus: string;
}

export const getPucCenterRenewalReportData = async (): Promise<RenewalStatusRecord[]> => {
  // TODO: Replace with API call: return await apiClient.get('/reports/admin/puc-center-renewal')
  return [
    {
      ApplicationId: "WB230224U0000006",
      PuccCentreCode: "WB0310315",
      AuthorisedName: "TEST",
      ApplicationDate: "2023-02-24",
      Status: "A",
      DocumentUploadStatus: "Approve",
      SiteVerificationStatus: "Approve",
      VerificationStatus: "Approve",
      CertificateFeesPaymentStatus: "Success Amount Is Rs.1040",
      FinalApprovalStatus: "Approved",
    },
  ];
};
