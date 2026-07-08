export const getReportData = async (): Promise<any[]> => {
  return [
    {
      stateCode: "MH",
      officeCode: "MH01",
      puccCentreCode: "MUM-01",
      puccAuthorisedName: "ABC Center",
      certificateIssueCount: 150,
      certificatFees: 50,
      certificatFeesTotal: 7500,
      transactionId: "TXN12345678",
      applicationDt: "2023-03-01",
      rtoVerificationBy: "John Doe",
      rtoVerificationDt: "2023-03-05"
    },
    {
      stateCode: "MH",
      officeCode: "MH12",
      puccCentreCode: "PUN-02",
      puccAuthorisedName: "XYZ Center",
      certificateIssueCount: 120,
      certificatFees: 50,
      certificatFeesTotal: 6000,
      transactionId: "TXN87654321",
      applicationDt: "2023-04-10",
      rtoVerificationBy: "Jane Smith",
      rtoVerificationDt: "2023-04-12"
    }
  ];
};
