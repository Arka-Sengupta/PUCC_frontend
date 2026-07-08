export const getReportData = async (): Promise<any[]> => {
  return [
    {
      officeName: "Mumbai RTO",
      applicationPurpose: "New",
      totalAppReceived: 200,
      siteVerifyApprove: 150,
      siteVerifyPending: 50,
      pcbVerifyApprove: 140,
      pcbVerifyPending: 10,
      pucApprove: 130,
      pucPending: 10,
      totalPending: 70,
      rejectedCancelled: 20
    },
    {
      officeName: "Pune RTO",
      applicationPurpose: "Renewal",
      totalAppReceived: 100,
      siteVerifyApprove: 90,
      siteVerifyPending: 10,
      pcbVerifyApprove: 85,
      pcbVerifyPending: 5,
      pucApprove: 80,
      pucPending: 5,
      totalPending: 20,
      rejectedCancelled: 5
    }
  ];
};
